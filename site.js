(()=>{var nf=0,Hc=1,sf=2;var Eu=1,ac=2,ei=3,yi=0,nn=1,ht=2;var kn=0,Ds=1,Gn=2,Wc=3,Xc=4,lc=5,ti=100,rf=101,of=102,qc=103,Yc=104,af=200,ha=201,lf=202,cf=203,gl=204,xl=205,hf=206,uf=207,df=208,ff=209,pf=210,mf=211,gf=212,xf=213,vf=214,_f=0,yf=1,Mf=2,Do=3,bf=4,Sf=5,wf=6,Tf=7,Au=0,Ef=1,Af=2,vi=0,Cf=1,Rf=2,Pf=3,If=4,cc=5,Lf=6;var Cu=300,Fs=301,Os=302,vl=303,_l=304,ua=306,_r=1e3,Dn=1001,yl=1002,cn=1003,Zc=1004;var Da=1005;var hn=1006,Df=1007;var yr=1008;var _i=1009,Uf=1010,Nf=1011,hc=1012,Ru=1013,zn=1014,xi=1015,ri=1016,Pu=1017,Iu=1018,Hi=1020,Ff=1021,Un=1023,Of=1024,Bf=1025,Wi=1026,Bs=1027,zf=1028,Lu=1029,kf=1030,Du=1031,Uu=1033,Ua=33776,Na=33777,Fa=33778,Oa=33779,$c=35840,Jc=35841,Kc=35842,jc=35843,Nu=36196,Qc=37492,eh=37496,th=37808,nh=37809,ih=37810,sh=37811,rh=37812,oh=37813,ah=37814,lh=37815,ch=37816,hh=37817,uh=37818,dh=37819,fh=37820,ph=37821,Ba=36492,mh=36494,gh=36495,Gf=36283,xh=36284,vh=36285,_h=36286;var Uo=2300,No=2301,za=2302,yh=2400,Mh=2401,bh=2402;var Fu=3e3,Xi=3001,Vf=3200,uc=3201,Ou=0,Hf=1,Mn="",Ct="srgb",oi="srgb-linear",dc="display-p3",da="display-p3-linear",Fo="linear",bt="srgb",Oo="rec709",Bo="p3";var cs=7680;var Sh=519,Wf=512,Xf=513,qf=514,Bu=515,Yf=516,Zf=517,$f=518,Jf=519,Ml=35044;var wh="300 es",bl=1035,ii=2e3,zo=2001,Mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ka=Math.PI/180,ko=180/Math.PI;function si(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]).toLowerCase()}function Xt(n,e,t){return Math.max(e,Math.min(t,n))}function Kf(n,e){return(n%e+e)%e}function Ga(n,e,t){return(1-t)*n+t*e}function Th(n){return(n&n-1)===0&&n!==0}function Sl(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ni(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function dt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var se=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qe=class n{constructor(e,t,i,s,r,o,a,l,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,h)}set(e,t,i,s,r,o,a,l,h){let c=this.elements;return c[0]=e,c[1]=s,c[2]=a,c[3]=t,c[4]=r,c[5]=l,c[6]=i,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],h=i[1],c=i[4],d=i[7],u=i[2],f=i[5],g=i[8],x=s[0],p=s[3],m=s[6],y=s[1],v=s[4],b=s[7],A=s[2],w=s[5],E=s[8];return r[0]=o*x+a*y+l*A,r[3]=o*p+a*v+l*w,r[6]=o*m+a*b+l*E,r[1]=h*x+c*y+d*A,r[4]=h*p+c*v+d*w,r[7]=h*m+c*b+d*E,r[2]=u*x+f*y+g*A,r[5]=u*p+f*v+g*w,r[8]=u*m+f*b+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],c=e[8];return t*o*c-t*a*h-i*r*c+i*a*l+s*r*h-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],c=e[8],d=c*o-a*h,u=a*l-c*r,f=h*r-o*l,g=t*d+i*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(s*h-c*i)*x,e[2]=(a*i-s*o)*x,e[3]=u*x,e[4]=(c*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(i*l-h*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*o+h*a)+o+e,-s*h,s*l,-s*(-h*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Va.makeScale(e,t)),this}rotate(e){return this.premultiply(Va.makeRotation(-e)),this}translate(e,t){return this.premultiply(Va.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Va=new Qe;function zu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Go(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function jf(){let n=Go("canvas");return n.style.display="block",n}var Eh={};function pr(n){n in Eh||(Eh[n]=!0,console.warn(n))}var Ah=new Qe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Ch=new Qe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Qr={[oi]:{transfer:Fo,primaries:Oo,toReference:n=>n,fromReference:n=>n},[Ct]:{transfer:bt,primaries:Oo,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[da]:{transfer:Fo,primaries:Bo,toReference:n=>n.applyMatrix3(Ch),fromReference:n=>n.applyMatrix3(Ah)},[dc]:{transfer:bt,primaries:Bo,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Ch),fromReference:n=>n.applyMatrix3(Ah).convertLinearToSRGB()}},Qf=new Set([oi,da]),ct={enabled:!0,_workingColorSpace:oi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Qf.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=Qr[e].toReference,s=Qr[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Qr[n].primaries},getTransfer:function(n){return n===Mn?Fo:Qr[n].transfer}};function Us(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ha(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var hs,Vo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{hs===void 0&&(hs=Go("canvas")),hs.width=e.width,hs.height=e.height;let i=hs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=hs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Go("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Us(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Us(t[i]/255)*255):t[i]=Us(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ep=0,Ho=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=si(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wa(s[o].image)):r.push(Wa(s[o]))}else r=Wa(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Wa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Vo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var tp=0,bn=class n extends Mi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Dn,s=Dn,r=hn,o=yr,a=Un,l=_i,h=n.DEFAULT_ANISOTROPY,c=Mn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=si(),this.name="",this.source=new Ho(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof c=="string"?this.colorSpace=c:(pr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=c===Xi?Ct:Mn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Cu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _r:e.x=e.x-Math.floor(e.x);break;case Dn:e.x=e.x<0?0:1;break;case yl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _r:e.y=e.y-Math.floor(e.y);break;case Dn:e.y=e.y<0?0:1;break;case yl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return pr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ct?Xi:Fu}set encoding(e){pr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Xi?Ct:Mn}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=Cu;bn.DEFAULT_ANISOTROPY=1;var Dt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,h=l[0],c=l[4],d=l[8],u=l[1],f=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(c-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(c+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+p)<.1&&Math.abs(h+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(h+1)/2,b=(f+1)/2,A=(m+1)/2,w=(c+u)/4,E=(d+x)/4,D=(g+p)/4;return v>b&&v>A?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=w/i,r=E/i):b>A?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=w/s,r=D/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=E/r,s=D/r),this.set(i,s,r,t),this}let y=Math.sqrt((p-g)*(p-g)+(d-x)*(d-x)+(u-c)*(u-c));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(d-x)/y,this.z=(u-c)/y,this.w=Math.acos((h+f+m-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wl=class extends Mi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t);let s={width:e,height:t,depth:1};i.encoding!==void 0&&(pr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Xi?Ct:Mn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new bn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ho(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends wl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Wo=class extends bn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tl=class extends bn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],h=i[s+1],c=i[s+2],d=i[s+3],u=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=h,e[t+2]=c,e[t+3]=d;return}if(a===1){e[t+0]=u,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(d!==x||l!==u||h!==f||c!==g){let p=1-a,m=l*u+h*f+c*g+d*x,y=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let A=Math.sqrt(v),w=Math.atan2(A,m*y);p=Math.sin(p*w)/A,a=Math.sin(a*w)/A}let b=a*y;if(l=l*p+u*b,h=h*p+f*b,c=c*p+g*b,d=d*p+x*b,p===1-a){let A=1/Math.sqrt(l*l+h*h+c*c+d*d);l*=A,h*=A,c*=A,d*=A}}e[t]=l,e[t+1]=h,e[t+2]=c,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],h=i[s+2],c=i[s+3],d=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+c*d+l*f-h*u,e[t+1]=l*g+c*u+h*d-a*f,e[t+2]=h*g+c*f+a*u-l*d,e[t+3]=c*g-a*d-l*u-h*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,h=a(i/2),c=a(s/2),d=a(r/2),u=l(i/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*c*d+h*f*g,this._y=h*f*d-u*c*g,this._z=h*c*g+u*f*d,this._w=h*c*d-u*f*g;break;case"YXZ":this._x=u*c*d+h*f*g,this._y=h*f*d-u*c*g,this._z=h*c*g-u*f*d,this._w=h*c*d+u*f*g;break;case"ZXY":this._x=u*c*d-h*f*g,this._y=h*f*d+u*c*g,this._z=h*c*g+u*f*d,this._w=h*c*d-u*f*g;break;case"ZYX":this._x=u*c*d-h*f*g,this._y=h*f*d+u*c*g,this._z=h*c*g-u*f*d,this._w=h*c*d+u*f*g;break;case"YZX":this._x=u*c*d+h*f*g,this._y=h*f*d+u*c*g,this._z=h*c*g-u*f*d,this._w=h*c*d-u*f*g;break;case"XZY":this._x=u*c*d-h*f*g,this._y=h*f*d-u*c*g,this._z=h*c*g+u*f*d,this._w=h*c*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],h=t[2],c=t[6],d=t[10],u=i+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-h)*f,this._z=(o-s)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(c-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+h)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(r-h)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,h=t._z,c=t._w;return this._x=i*c+o*a+s*h-r*l,this._y=s*c+o*l+r*a-i*h,this._z=r*c+o*h+i*l-s*a,this._w=o*c-i*a-s*l-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,a),d=Math.sin((1-t)*c)/h,u=Math.sin(t*c)/h;return this._w=o*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),i*Math.sin(r),i*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,h=2*(o*s-a*i),c=2*(a*t-r*s),d=2*(r*i-o*t);return this.x=t+l*h+o*d-a*c,this.y=i+l*c+a*h-r*d,this.z=s+l*d+r*c-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Xa.copy(this).projectOnVector(e),this.sub(Xa)}reflect(e){return this.sub(Xa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xa=new I,Rh=new Vn,ai=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Rn):Rn.fromBufferAttribute(r,o),Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),eo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),eo.copy(i.boundingBox)),eo.applyMatrix4(e.matrixWorld),this.union(eo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(rr),to.subVectors(this.max,rr),us.subVectors(e.a,rr),ds.subVectors(e.b,rr),fs.subVectors(e.c,rr),di.subVectors(ds,us),fi.subVectors(fs,ds),Fi.subVectors(us,fs);let t=[0,-di.z,di.y,0,-fi.z,fi.y,0,-Fi.z,Fi.y,di.z,0,-di.x,fi.z,0,-fi.x,Fi.z,0,-Fi.x,-di.y,di.x,0,-fi.y,fi.x,0,-Fi.y,Fi.x,0];return!qa(t,us,ds,fs,to)||(t=[1,0,0,0,1,0,0,0,1],!qa(t,us,ds,fs,to))?!1:(no.crossVectors(di,fi),t=[no.x,no.y,no.z],qa(t,us,ds,fs,to))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($n),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},$n=[new I,new I,new I,new I,new I,new I,new I,new I],Rn=new I,eo=new ai,us=new I,ds=new I,fs=new I,di=new I,fi=new I,Fi=new I,rr=new I,to=new I,no=new I,Oi=new I;function qa(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Oi.fromArray(n,r);let a=s.x*Math.abs(Oi.x)+s.y*Math.abs(Oi.y)+s.z*Math.abs(Oi.z),l=e.dot(Oi),h=t.dot(Oi),c=i.dot(Oi);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>a)return!1}return!0}var np=new ai,or=new I,Ya=new I,li=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):np.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;or.subVectors(e,this.center);let t=or.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(or,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ya.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(or.copy(e.center).add(Ya)),this.expandByPoint(or.copy(e.center).sub(Ya))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Jn=new I,Za=new I,io=new I,pi=new I,$a=new I,so=new I,Ja=new I,Mr=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Jn.copy(this.origin).addScaledVector(this.direction,t),Jn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Za.copy(e).add(t).multiplyScalar(.5),io.copy(t).sub(e).normalize(),pi.copy(this.origin).sub(Za);let r=e.distanceTo(t)*.5,o=-this.direction.dot(io),a=pi.dot(this.direction),l=-pi.dot(io),h=pi.lengthSq(),c=Math.abs(1-o*o),d,u,f,g;if(c>0)if(d=o*l-a,u=o*a-l,g=r*c,d>=0)if(u>=-g)if(u<=g){let x=1/c;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+h}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+h;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+h;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+h):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+h):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+h);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Za).addScaledVector(io,u),f}intersectSphere(e,t){Jn.subVectors(e.center,this.origin);let i=Jn.dot(this.direction),s=Jn.dot(Jn)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,h=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,u=this.origin;return h>=0?(i=(e.min.x-u.x)*h,s=(e.max.x-u.x)*h):(i=(e.max.x-u.x)*h,s=(e.min.x-u.x)*h),c>=0?(r=(e.min.y-u.y)*c,o=(e.max.y-u.y)*c):(r=(e.max.y-u.y)*c,o=(e.min.y-u.y)*c),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Jn)!==null}intersectTriangle(e,t,i,s,r){$a.subVectors(t,e),so.subVectors(i,e),Ja.crossVectors($a,so);let o=this.direction.dot(Ja),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;pi.subVectors(this.origin,e);let l=a*this.direction.dot(so.crossVectors(pi,so));if(l<0)return null;let h=a*this.direction.dot($a.cross(pi));if(h<0||l+h>o)return null;let c=-a*pi.dot(Ja);return c<0?null:this.at(c/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ve=class n{constructor(e,t,i,s,r,o,a,l,h,c,d,u,f,g,x,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,h,c,d,u,f,g,x,p)}set(e,t,i,s,r,o,a,l,h,c,d,u,f,g,x,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=h,m[6]=c,m[10]=d,m[14]=u,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/ps.setFromMatrixColumn(e,0).length(),r=1/ps.setFromMatrixColumn(e,1).length(),o=1/ps.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=o*c,f=o*d,g=a*c,x=a*d;t[0]=l*c,t[4]=-l*d,t[8]=h,t[1]=f+g*h,t[5]=u-x*h,t[9]=-a*l,t[2]=x-u*h,t[6]=g+f*h,t[10]=o*l}else if(e.order==="YXZ"){let u=l*c,f=l*d,g=h*c,x=h*d;t[0]=u+x*a,t[4]=g*a-f,t[8]=o*h,t[1]=o*d,t[5]=o*c,t[9]=-a,t[2]=f*a-g,t[6]=x+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*c,f=l*d,g=h*c,x=h*d;t[0]=u-x*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*c,t[9]=x-u*a,t[2]=-o*h,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*c,f=o*d,g=a*c,x=a*d;t[0]=l*c,t[4]=g*h-f,t[8]=u*h+x,t[1]=l*d,t[5]=x*h+u,t[9]=f*h-g,t[2]=-h,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,f=o*h,g=a*l,x=a*h;t[0]=l*c,t[4]=x-u*d,t[8]=g*d+f,t[1]=d,t[5]=o*c,t[9]=-a*c,t[2]=-h*c,t[6]=f*d+g,t[10]=u-x*d}else if(e.order==="XZY"){let u=o*l,f=o*h,g=a*l,x=a*h;t[0]=l*c,t[4]=-d,t[8]=h*c,t[1]=u*d+x,t[5]=o*c,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*c,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ip,e,sp)}lookAt(e,t,i){let s=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),mi.crossVectors(i,mn),mi.lengthSq()===0&&(Math.abs(i.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),mi.crossVectors(i,mn)),mi.normalize(),ro.crossVectors(mn,mi),s[0]=mi.x,s[4]=ro.x,s[8]=mn.x,s[1]=mi.y,s[5]=ro.y,s[9]=mn.y,s[2]=mi.z,s[6]=ro.z,s[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],h=i[12],c=i[1],d=i[5],u=i[9],f=i[13],g=i[2],x=i[6],p=i[10],m=i[14],y=i[3],v=i[7],b=i[11],A=i[15],w=s[0],E=s[4],D=s[8],_=s[12],M=s[1],L=s[5],F=s[9],k=s[13],P=s[2],U=s[6],H=s[10],$=s[14],J=s[3],j=s[7],ne=s[11],ie=s[15];return r[0]=o*w+a*M+l*P+h*J,r[4]=o*E+a*L+l*U+h*j,r[8]=o*D+a*F+l*H+h*ne,r[12]=o*_+a*k+l*$+h*ie,r[1]=c*w+d*M+u*P+f*J,r[5]=c*E+d*L+u*U+f*j,r[9]=c*D+d*F+u*H+f*ne,r[13]=c*_+d*k+u*$+f*ie,r[2]=g*w+x*M+p*P+m*J,r[6]=g*E+x*L+p*U+m*j,r[10]=g*D+x*F+p*H+m*ne,r[14]=g*_+x*k+p*$+m*ie,r[3]=y*w+v*M+b*P+A*J,r[7]=y*E+v*L+b*U+A*j,r[11]=y*D+v*F+b*H+A*ne,r[15]=y*_+v*k+b*$+A*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],h=e[13],c=e[2],d=e[6],u=e[10],f=e[14],g=e[3],x=e[7],p=e[11],m=e[15];return g*(+r*l*d-s*h*d-r*a*u+i*h*u+s*a*f-i*l*f)+x*(+t*l*f-t*h*u+r*o*u-s*o*f+s*h*c-r*l*c)+p*(+t*h*d-t*a*f-r*o*d+i*o*f+r*a*c-i*h*c)+m*(-s*a*c-t*l*d+t*a*u+s*o*d-i*o*u+i*l*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],c=e[8],d=e[9],u=e[10],f=e[11],g=e[12],x=e[13],p=e[14],m=e[15],y=d*p*h-x*u*h+x*l*f-a*p*f-d*l*m+a*u*m,v=g*u*h-c*p*h-g*l*f+o*p*f+c*l*m-o*u*m,b=c*x*h-g*d*h+g*a*f-o*x*f-c*a*m+o*d*m,A=g*d*l-c*x*l-g*a*u+o*x*u+c*a*p-o*d*p,w=t*y+i*v+s*b+r*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/w;return e[0]=y*E,e[1]=(x*u*r-d*p*r-x*s*f+i*p*f+d*s*m-i*u*m)*E,e[2]=(a*p*r-x*l*r+x*s*h-i*p*h-a*s*m+i*l*m)*E,e[3]=(d*l*r-a*u*r-d*s*h+i*u*h+a*s*f-i*l*f)*E,e[4]=v*E,e[5]=(c*p*r-g*u*r+g*s*f-t*p*f-c*s*m+t*u*m)*E,e[6]=(g*l*r-o*p*r-g*s*h+t*p*h+o*s*m-t*l*m)*E,e[7]=(o*u*r-c*l*r+c*s*h-t*u*h-o*s*f+t*l*f)*E,e[8]=b*E,e[9]=(g*d*r-c*x*r-g*i*f+t*x*f+c*i*m-t*d*m)*E,e[10]=(o*x*r-g*a*r+g*i*h-t*x*h-o*i*m+t*a*m)*E,e[11]=(c*a*r-o*d*r-c*i*h+t*d*h+o*i*f-t*a*f)*E,e[12]=A*E,e[13]=(c*x*s-g*d*s+g*i*u-t*x*u-c*i*p+t*d*p)*E,e[14]=(g*a*s-o*x*s-g*i*l+t*x*l+o*i*p-t*a*p)*E,e[15]=(o*d*s-c*a*s+c*i*l-t*d*l-o*i*u+t*a*u)*E,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,h=r*o,c=r*a;return this.set(h*o+i,h*a-s*l,h*l+s*a,0,h*a+s*l,c*a+i,c*l-s*o,0,h*l-s*a,c*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,h=r+r,c=o+o,d=a+a,u=r*h,f=r*c,g=r*d,x=o*c,p=o*d,m=a*d,y=l*h,v=l*c,b=l*d,A=i.x,w=i.y,E=i.z;return s[0]=(1-(x+m))*A,s[1]=(f+b)*A,s[2]=(g-v)*A,s[3]=0,s[4]=(f-b)*w,s[5]=(1-(u+m))*w,s[6]=(p+y)*w,s[7]=0,s[8]=(g+v)*E,s[9]=(p-y)*E,s[10]=(1-(u+x))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=ps.set(s[0],s[1],s[2]).length(),o=ps.set(s[4],s[5],s[6]).length(),a=ps.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Pn.copy(this);let h=1/r,c=1/o,d=1/a;return Pn.elements[0]*=h,Pn.elements[1]*=h,Pn.elements[2]*=h,Pn.elements[4]*=c,Pn.elements[5]*=c,Pn.elements[6]*=c,Pn.elements[8]*=d,Pn.elements[9]*=d,Pn.elements[10]*=d,t.setFromRotationMatrix(Pn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=ii){let l=this.elements,h=2*r/(t-e),c=2*r/(i-s),d=(t+e)/(t-e),u=(i+s)/(i-s),f,g;if(a===ii)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===zo)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=c,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=ii){let l=this.elements,h=1/(t-e),c=1/(i-s),d=1/(o-r),u=(t+e)*h,f=(i+s)*c,g,x;if(a===ii)g=(o+r)*d,x=-2*d;else if(a===zo)g=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ps=new I,Pn=new Ve,ip=new I(0,0,0),sp=new I(1,1,1),mi=new I,ro=new I,mn=new I,Ph=new Ve,Ih=new Vn,zs=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],c=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ph.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ph,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ih.setFromEuler(this),this.setFromQuaternion(Ih,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zs.DEFAULT_ORDER="XYZ";var Xo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},rp=0,Lh=new I,ms=new Vn,Kn=new Ve,oo=new I,ar=new I,op=new I,ap=new Vn,Dh=new I(1,0,0),Uh=new I(0,1,0),Nh=new I(0,0,1),lp={type:"added"},cp={type:"removed"},Ft=class n extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new I,t=new zs,i=new Vn,s=new I(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ve},normalMatrix:{value:new Qe}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.multiply(ms),this}rotateOnWorldAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.premultiply(ms),this}rotateX(e){return this.rotateOnAxis(Dh,e)}rotateY(e){return this.rotateOnAxis(Uh,e)}rotateZ(e){return this.rotateOnAxis(Nh,e)}translateOnAxis(e,t){return Lh.copy(e).applyQuaternion(this.quaternion),this.position.add(Lh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Dh,e)}translateY(e){return this.translateOnAxis(Uh,e)}translateZ(e){return this.translateOnAxis(Nh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?oo.copy(e):oo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(ar,oo,this.up):Kn.lookAt(oo,ar,this.up),this.quaternion.setFromRotationMatrix(Kn),s&&(Kn.extractRotation(s.matrixWorld),ms.setFromRotationMatrix(Kn),this.quaternion.premultiply(ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(lp)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cp)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Kn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,e,op),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,ap,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++){let r=t[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let d=l[h];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),h=o(e.textures),c=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let h in a){let c=a[h];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Ft.DEFAULT_UP=new I(0,1,0);Ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var In=new I,jn=new I,Ka=new I,Qn=new I,gs=new I,xs=new I,Fh=new I,ja=new I,Qa=new I,el=new I,ao=!1,Vi=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),In.subVectors(e,t),s.cross(In);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){In.subVectors(s,t),jn.subVectors(i,t),Ka.subVectors(e,t);let o=In.dot(In),a=In.dot(jn),l=In.dot(Ka),h=jn.dot(jn),c=jn.dot(Ka),d=o*h-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(h*l-a*c)*u,g=(o*c-a*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getUV(e,t,i,s,r,o,a,l){return ao===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ao=!0),this.getInterpolation(e,t,i,s,r,o,a,l)}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qn.x),l.addScaledVector(o,Qn.y),l.addScaledVector(a,Qn.z),l)}static isFrontFacing(e,t,i,s){return In.subVectors(i,t),jn.subVectors(e,t),In.cross(jn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return In.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),In.cross(jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,s,r){return ao===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ao=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;gs.subVectors(s,i),xs.subVectors(r,i),ja.subVectors(e,i);let l=gs.dot(ja),h=xs.dot(ja);if(l<=0&&h<=0)return t.copy(i);Qa.subVectors(e,s);let c=gs.dot(Qa),d=xs.dot(Qa);if(c>=0&&d<=c)return t.copy(s);let u=l*d-c*h;if(u<=0&&l>=0&&c<=0)return o=l/(l-c),t.copy(i).addScaledVector(gs,o);el.subVectors(e,r);let f=gs.dot(el),g=xs.dot(el);if(g>=0&&f<=g)return t.copy(r);let x=f*h-l*g;if(x<=0&&h>=0&&g<=0)return a=h/(h-g),t.copy(i).addScaledVector(xs,a);let p=c*g-f*d;if(p<=0&&d-c>=0&&f-g>=0)return Fh.subVectors(r,s),a=(d-c)/(d-c+(f-g)),t.copy(s).addScaledVector(Fh,a);let m=1/(p+x+u);return o=x*m,a=u*m,t.copy(i).addScaledVector(gs,o).addScaledVector(xs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ku={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},lo={h:0,s:0,l:0};function tl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ae=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,ct.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=ct.workingColorSpace){if(e=Kf(e,1),t=Xt(t,0,1),i=Xt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=tl(o,r,e+1/3),this.g=tl(o,r,e),this.b=tl(o,r,e-1/3)}return ct.toWorkingColorSpace(this,s),this}setStyle(e,t=Ct){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){let i=ku[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Us(e.r),this.g=Us(e.g),this.b=Us(e.b),this}copyLinearToSRGB(e){return this.r=Ha(e.r),this.g=Ha(e.g),this.b=Ha(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return ct.fromWorkingColorSpace(tn.copy(this),e),Math.round(Xt(tn.r*255,0,255))*65536+Math.round(Xt(tn.g*255,0,255))*256+Math.round(Xt(tn.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.fromWorkingColorSpace(tn.copy(this),t);let i=tn.r,s=tn.g,r=tn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,h,c=(a+o)/2;if(a===o)l=0,h=0;else{let d=o-a;switch(h=c<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=h,e.l=c,e}getRGB(e,t=ct.workingColorSpace){return ct.fromWorkingColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=Ct){ct.fromWorkingColorSpace(tn.copy(this),e);let t=tn.r,i=tn.g,s=tn.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(lo);let i=Ga(gi.h,lo.h,t),s=Ga(gi.s,lo.s,t),r=Ga(gi.l,lo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new Ae;Ae.NAMES=ku;var hp=0,Hn=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=si(),this.name="",this.type="Material",this.blending=Ds,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gl,this.blendDst=xl,this.blendEquation=ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=Do,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cs,this.stencilZFail=cs,this.stencilZPass=cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ds&&(i.blending=this.blending),this.side!==yi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==gl&&(i.blendSrc=this.blendSrc),this.blendDst!==xl&&(i.blendDst=this.blendDst),this.blendEquation!==ti&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Do&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==cs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==cs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},sn=class extends Hn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Au,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ut=new I,co=new se,Nt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ml,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=xi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)co.fromBufferAttribute(this,t),co.applyMatrix3(e),this.setXY(t,co.x,co.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ni(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=dt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ni(t,this.array)),t}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ni(t,this.array)),t}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ni(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ni(t,this.array)),t}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array),s=dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array),s=dt(s,this.array),r=dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ml&&(e.usage=this.usage),e}};var qo=class extends Nt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Yo=class extends Nt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var be=class extends Nt{constructor(e,t,i){super(new Float32Array(e),t,i)}};var up=0,yn=new Ve,nl=new Ft,vs=new I,gn=new ai,lr=new ai,Wt=new I,Je=class n extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=si(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zu(e)?Yo:qo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return yn.makeRotationFromQuaternion(e),this.applyMatrix4(yn),this}rotateX(e){return yn.makeRotationX(e),this.applyMatrix4(yn),this}rotateY(e){return yn.makeRotationY(e),this.applyMatrix4(yn),this}rotateZ(e){return yn.makeRotationZ(e),this.applyMatrix4(yn),this}translate(e,t,i){return yn.makeTranslation(e,t,i),this.applyMatrix4(yn),this}scale(e,t,i){return yn.makeScale(e,t,i),this.applyMatrix4(yn),this}lookAt(e){return nl.lookAt(e),nl.updateMatrix(),this.applyMatrix4(nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(e){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new be(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new I,1/0);return}if(e){let i=this.boundingSphere.center;if(gn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];lr.setFromBufferAttribute(a),this.morphTargetsRelative?(Wt.addVectors(gn.min,lr.min),gn.expandByPoint(Wt),Wt.addVectors(gn.max,lr.max),gn.expandByPoint(Wt)):(gn.expandByPoint(lr.min),gn.expandByPoint(lr.max))}gn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Wt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Wt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let h=0,c=a.count;h<c;h++)Wt.fromBufferAttribute(a,h),l&&(vs.fromBufferAttribute(e,h),Wt.add(vs)),s=Math.max(s,i.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,s=t.position.array,r=t.normal.array,o=t.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Nt(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,h=[],c=[];for(let M=0;M<a;M++)h[M]=new I,c[M]=new I;let d=new I,u=new I,f=new I,g=new se,x=new se,p=new se,m=new I,y=new I;function v(M,L,F){d.fromArray(s,M*3),u.fromArray(s,L*3),f.fromArray(s,F*3),g.fromArray(o,M*2),x.fromArray(o,L*2),p.fromArray(o,F*2),u.sub(d),f.sub(d),x.sub(g),p.sub(g);let k=1/(x.x*p.y-p.x*x.y);isFinite(k)&&(m.copy(u).multiplyScalar(p.y).addScaledVector(f,-x.y).multiplyScalar(k),y.copy(f).multiplyScalar(x.x).addScaledVector(u,-p.x).multiplyScalar(k),h[M].add(m),h[L].add(m),h[F].add(m),c[M].add(y),c[L].add(y),c[F].add(y))}let b=this.groups;b.length===0&&(b=[{start:0,count:i.length}]);for(let M=0,L=b.length;M<L;++M){let F=b[M],k=F.start,P=F.count;for(let U=k,H=k+P;U<H;U+=3)v(i[U+0],i[U+1],i[U+2])}let A=new I,w=new I,E=new I,D=new I;function _(M){E.fromArray(r,M*3),D.copy(E);let L=h[M];A.copy(L),A.sub(E.multiplyScalar(E.dot(L))).normalize(),w.crossVectors(D,L);let k=w.dot(c[M])<0?-1:1;l[M*4]=A.x,l[M*4+1]=A.y,l[M*4+2]=A.z,l[M*4+3]=k}for(let M=0,L=b.length;M<L;++M){let F=b[M],k=F.start,P=F.count;for(let U=k,H=k+P;U<H;U+=3)_(i[U+0]),_(i[U+1]),_(i[U+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new I,r=new I,o=new I,a=new I,l=new I,h=new I,c=new I,d=new I;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),x=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),c.subVectors(o,r),d.subVectors(s,r),c.cross(d),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),h.fromBufferAttribute(i,p),a.add(c),l.add(c),h.add(c),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,h.x,h.y,h.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),c.subVectors(o,r),d.subVectors(s,r),c.cross(d),i.setXYZ(u+0,c.x,c.y,c.z),i.setXYZ(u+1,c.x,c.y,c.z),i.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(a,l){let h=a.array,c=a.itemSize,d=a.normalized,u=new h.constructor(l.length*c),f=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*c;for(let m=0;m<c;m++)u[g++]=h[f++]}return new Nt(u,c,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=e(l,i);t.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let c=0,d=h.length;c<d;c++){let u=h[c],f=e(u,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let h=i[l];e.data.attributes[l]=h.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let d=0,u=h.length;d<u;d++){let f=h[d];c.push(f.toJSON(e.data))}c.length>0&&(s[l]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(t))}let r=e.morphAttributes;for(let h in r){let c=[],d=r[h];for(let u=0,f=d.length;u<f;u++)c.push(d[u].clone(t));this.morphAttributes[h]=c}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,c=o.length;h<c;h++){let d=o[h];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oh=new Ve,Bi=new Mr,ho=new li,Bh=new I,_s=new I,ys=new I,Ms=new I,il=new I,uo=new I,fo=new se,po=new se,mo=new se,zh=new I,kh=new I,Gh=new I,go=new I,xo=new I,qe=class extends Ft{constructor(e=new Je,t=new sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){uo.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=a[l],d=r[l];c!==0&&(il.fromBufferAttribute(d,e),o?uo.addScaledVector(il,c):uo.addScaledVector(il.sub(t),c))}t.add(uo)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ho.copy(i.boundingSphere),ho.applyMatrix4(r),Bi.copy(e.ray).recast(e.near),!(ho.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(ho,Bh)===null||Bi.origin.distanceToSquared(Bh)>(e.far-e.near)**2))&&(Oh.copy(r).invert(),Bi.copy(e.ray).applyMatrix4(Oh),!(i.boundingBox!==null&&Bi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Bi)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let p=u[g],m=o[p.materialIndex],y=Math.max(p.start,f.start),v=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let b=y,A=v;b<A;b+=3){let w=a.getX(b),E=a.getX(b+1),D=a.getX(b+2);s=vo(this,m,e,i,h,c,d,w,E,D),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let y=a.getX(p),v=a.getX(p+1),b=a.getX(p+2);s=vo(this,o,e,i,h,c,d,y,v,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let p=u[g],m=o[p.materialIndex],y=Math.max(p.start,f.start),v=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let b=y,A=v;b<A;b+=3){let w=b,E=b+1,D=b+2;s=vo(this,m,e,i,h,c,d,w,E,D),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let y=p,v=p+1,b=p+2;s=vo(this,o,e,i,h,c,d,y,v,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function dp(n,e,t,i,s,r,o,a){let l;if(e.side===nn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===yi,a),l===null)return null;xo.copy(a),xo.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(xo);return h<t.near||h>t.far?null:{distance:h,point:xo.clone(),object:n}}function vo(n,e,t,i,s,r,o,a,l,h){n.getVertexPosition(a,_s),n.getVertexPosition(l,ys),n.getVertexPosition(h,Ms);let c=dp(n,e,t,i,_s,ys,Ms,go);if(c){s&&(fo.fromBufferAttribute(s,a),po.fromBufferAttribute(s,l),mo.fromBufferAttribute(s,h),c.uv=Vi.getInterpolation(go,_s,ys,Ms,fo,po,mo,new se)),r&&(fo.fromBufferAttribute(r,a),po.fromBufferAttribute(r,l),mo.fromBufferAttribute(r,h),c.uv1=Vi.getInterpolation(go,_s,ys,Ms,fo,po,mo,new se),c.uv2=c.uv1),o&&(zh.fromBufferAttribute(o,a),kh.fromBufferAttribute(o,l),Gh.fromBufferAttribute(o,h),c.normal=Vi.getInterpolation(go,_s,ys,Ms,zh,kh,Gh,new I),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let d={a,b:l,c:h,normal:new I,materialIndex:0};Vi.getNormal(_s,ys,Ms,d.normal),c.face=d}return c}var Nn=class n extends Je{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],c=[],d=[],u=0,f=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new be(h,3)),this.setAttribute("normal",new be(c,3)),this.setAttribute("uv",new be(d,2));function g(x,p,m,y,v,b,A,w,E,D,_){let M=b/E,L=A/D,F=b/2,k=A/2,P=w/2,U=E+1,H=D+1,$=0,J=0,j=new I;for(let ne=0;ne<H;ne++){let ie=ne*L-k;for(let ue=0;ue<U;ue++){let V=ue*M-F;j[x]=V*y,j[p]=ie*v,j[m]=P,h.push(j.x,j.y,j.z),j[x]=0,j[p]=0,j[m]=w>0?1:-1,c.push(j.x,j.y,j.z),d.push(ue/E),d.push(1-ne/D),$+=1}}for(let ne=0;ne<D;ne++)for(let ie=0;ie<E;ie++){let ue=u+ie+U*ne,V=u+ie+U*(ne+1),ee=u+(ie+1)+U*(ne+1),fe=u+(ie+1)+U*ne;l.push(ue,V,fe),l.push(V,ee,fe),J+=6}a.addGroup(f,J,_),f+=J,u+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ks(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function ln(n){let e={};for(let t=0;t<n.length;t++){let i=ks(n[t]);for(let s in i)e[s]=i[s]}return e}function fp(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Gu(n){return n.getRenderTarget()===null?n.outputColorSpace:ct.workingColorSpace}var fc={clone:ks,merge:ln},pp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ut=class extends Hn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pp,this.fragmentShader=mp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ks(e.uniforms),this.uniformsGroups=fp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Zo=class extends Ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=ii}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},qt=class extends Zo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ko*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ka*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ko*2*Math.atan(Math.tan(ka*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ka*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/h,s*=o.width/l,i*=o.height/h}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},bs=-90,Ss=1,El=class extends Ft{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qt(bs,Ss,e,t);s.layers=this.layers,this.add(s);let r=new qt(bs,Ss,e,t);r.layers=this.layers,this.add(r);let o=new qt(bs,Ss,e,t);o.layers=this.layers,this.add(o);let a=new qt(bs,Ss,e,t);a.layers=this.layers,this.add(a);let l=new qt(bs,Ss,e,t);l.layers=this.layers,this.add(l);let h=new qt(bs,Ss,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let h of t)this.remove(h);if(e===ii)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===zo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,c]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,h),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,c),e.setRenderTarget(d,u,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},$o=class extends bn{constructor(e,t,i,s,r,o,a,l,h,c){e=e!==void 0?e:[],t=t!==void 0?t:Fs,super(e,t,i,s,r,o,a,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Al=class extends xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];t.encoding!==void 0&&(pr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Xi?Ct:Mn),this.texture=new $o(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:hn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Nn(5,5,5),r=new ut({name:"CubemapFromEquirect",uniforms:ks(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:nn,blending:kn});r.uniforms.tEquirect.value=t;let o=new qe(s,r),a=t.minFilter;return t.minFilter===yr&&(t.minFilter=hn),new El(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},sl=new I,gp=new I,xp=new Qe,Ln=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=sl.subVectors(i,t).cross(gp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(sl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||xp.getNormalMatrix(e),s=this.coplanarPoint(sl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},zi=new li,_o=new I,br=class{constructor(e=new Ln,t=new Ln,i=new Ln,s=new Ln,r=new Ln,o=new Ln){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ii){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],h=s[4],c=s[5],d=s[6],u=s[7],f=s[8],g=s[9],x=s[10],p=s[11],m=s[12],y=s[13],v=s[14],b=s[15];if(i[0].setComponents(l-r,u-h,p-f,b-m).normalize(),i[1].setComponents(l+r,u+h,p+f,b+m).normalize(),i[2].setComponents(l+o,u+c,p+g,b+y).normalize(),i[3].setComponents(l-o,u-c,p-g,b-y).normalize(),i[4].setComponents(l-a,u-d,p-x,b-v).normalize(),t===ii)i[5].setComponents(l+a,u+d,p+x,b+v).normalize();else if(t===zo)i[5].setComponents(a,d,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(e){return zi.center.set(0,0,0),zi.radius=.7071067811865476,zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(_o.x=s.normal.x>0?e.max.x:e.min.x,_o.y=s.normal.y>0?e.max.y:e.min.y,_o.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(_o)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Vu(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function vp(n,e){let t=e.isWebGL2,i=new WeakMap;function s(h,c){let d=h.array,u=h.usage,f=d.byteLength,g=n.createBuffer();n.bindBuffer(c,g),n.bufferData(c,d,u),h.onUploadCallback();let x;if(d instanceof Float32Array)x=n.FLOAT;else if(d instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(t)x=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=n.SHORT;else if(d instanceof Uint32Array)x=n.UNSIGNED_INT;else if(d instanceof Int32Array)x=n.INT;else if(d instanceof Int8Array)x=n.BYTE;else if(d instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:h.version,size:f}}function r(h,c,d){let u=c.array,f=c._updateRange,g=c.updateRanges;if(n.bindBuffer(d,h),f.count===-1&&g.length===0&&n.bufferSubData(d,0,u),g.length!==0){for(let x=0,p=g.length;x<p;x++){let m=g[x];t?n.bufferSubData(d,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count):n.bufferSubData(d,m.start*u.BYTES_PER_ELEMENT,u.subarray(m.start,m.start+m.count))}c.clearUpdateRanges()}f.count!==-1&&(t?n.bufferSubData(d,f.offset*u.BYTES_PER_ELEMENT,u,f.offset,f.count):n.bufferSubData(d,f.offset*u.BYTES_PER_ELEMENT,u.subarray(f.offset,f.offset+f.count)),f.count=-1),c.onUploadCallback()}function o(h){return h.isInterleavedBufferAttribute&&(h=h.data),i.get(h)}function a(h){h.isInterleavedBufferAttribute&&(h=h.data);let c=i.get(h);c&&(n.deleteBuffer(c.buffer),i.delete(h))}function l(h,c){if(h.isGLBufferAttribute){let u=i.get(h);(!u||u.version<h.version)&&i.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);let d=i.get(h);if(d===void 0)i.set(h,s(h,c));else if(d.version<h.version){if(d.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,h,c),d.version=h.version}}return{get:o,remove:a,update:l}}var Yt=class n extends Je{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),h=a+1,c=l+1,d=e/a,u=t/l,f=[],g=[],x=[],p=[];for(let m=0;m<c;m++){let y=m*u-o;for(let v=0;v<h;v++){let b=v*d-r;g.push(b,-y,0),x.push(0,0,1),p.push(v/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){let v=y+h*m,b=y+h*(m+1),A=y+1+h*(m+1),w=y+1+h*m;f.push(v,b,w),f.push(b,A,w)}this.setIndex(f),this.setAttribute("position",new be(g,3)),this.setAttribute("normal",new be(x,3)),this.setAttribute("uv",new be(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},_p=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yp=`#ifdef USE_ALPHAHASH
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
#endif`,Mp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sp=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,wp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tp=`#ifdef USE_AOMAP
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
#endif`,Ep=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ap=`#ifdef USE_BATCHING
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
#endif`,Cp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Rp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ip=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lp=`#ifdef USE_IRIDESCENCE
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
#endif`,Dp=`#ifdef USE_BUMPMAP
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
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,kp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Gp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Vp=`#define PI 3.141592653589793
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
} // validated`,Hp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Wp=`vec3 transformedNormal = objectNormal;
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
#endif`,Xp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$p="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jp=`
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
}`,Kp=`#ifdef USE_ENVMAP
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
#endif`,jp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qp=`#ifdef USE_ENVMAP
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
#endif`,em=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tm=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,im=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,om=`#ifdef USE_GRADIENTMAP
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
}`,am=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,lm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,um=`uniform bool receiveShadow;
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
#endif`,dm=`#ifdef USE_ENVMAP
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
#endif`,fm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xm=`PhysicalMaterial material;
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
#endif`,vm=`struct PhysicalMaterial {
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
}`,_m=`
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
#endif`,ym=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Tm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Em=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Am=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rm=`#if defined( USE_POINTS_UV )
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
#endif`,Pm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Im=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lm=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Dm=`#ifdef USE_MORPHNORMALS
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
#endif`,Um=`#ifdef USE_MORPHTARGETS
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
#endif`,Nm=`#ifdef USE_MORPHTARGETS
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
#endif`,Fm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Om=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,km=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gm=`#ifdef USE_NORMALMAP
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
#endif`,Vm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ym=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$m=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Km=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,e0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,i0=`float getShadowMask() {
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
}`,s0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,r0=`#ifdef USE_SKINNING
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
#endif`,o0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,a0=`#ifdef USE_SKINNING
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
#endif`,l0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,c0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,h0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,u0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,d0=`#ifdef USE_TRANSMISSION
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
#endif`,f0=`#ifdef USE_TRANSMISSION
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
#endif`,p0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,v0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_0=`uniform sampler2D t2D;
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
}`,y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`#include <common>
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
}`,T0=`#if DEPTH_PACKING == 3200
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
}`,E0=`#define DISTANCE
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
}`,A0=`#define DISTANCE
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
}`,C0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,R0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P0=`uniform float scale;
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
}`,I0=`uniform vec3 diffuse;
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
}`,L0=`#include <common>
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
}`,D0=`uniform vec3 diffuse;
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
}`,U0=`#define LAMBERT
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
}`,N0=`#define LAMBERT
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
}`,F0=`#define MATCAP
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
}`,O0=`#define MATCAP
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
}`,B0=`#define NORMAL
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
}`,z0=`#define NORMAL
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
}`,k0=`#define PHONG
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
}`,G0=`#define PHONG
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
}`,V0=`#define STANDARD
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
}`,H0=`#define STANDARD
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
}`,W0=`#define TOON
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
}`,X0=`#define TOON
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
}`,q0=`uniform float size;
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
}`,Y0=`uniform vec3 diffuse;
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
}`,Z0=`#include <common>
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
}`,$0=`uniform vec3 color;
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
}`,J0=`uniform float rotation;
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
}`,K0=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:_p,alphahash_pars_fragment:yp,alphamap_fragment:Mp,alphamap_pars_fragment:bp,alphatest_fragment:Sp,alphatest_pars_fragment:wp,aomap_fragment:Tp,aomap_pars_fragment:Ep,batching_pars_vertex:Ap,batching_vertex:Cp,begin_vertex:Rp,beginnormal_vertex:Pp,bsdfs:Ip,iridescence_fragment:Lp,bumpmap_pars_fragment:Dp,clipping_planes_fragment:Up,clipping_planes_pars_fragment:Np,clipping_planes_pars_vertex:Fp,clipping_planes_vertex:Op,color_fragment:Bp,color_pars_fragment:zp,color_pars_vertex:kp,color_vertex:Gp,common:Vp,cube_uv_reflection_fragment:Hp,defaultnormal_vertex:Wp,displacementmap_pars_vertex:Xp,displacementmap_vertex:qp,emissivemap_fragment:Yp,emissivemap_pars_fragment:Zp,colorspace_fragment:$p,colorspace_pars_fragment:Jp,envmap_fragment:Kp,envmap_common_pars_fragment:jp,envmap_pars_fragment:Qp,envmap_pars_vertex:em,envmap_physical_pars_fragment:dm,envmap_vertex:tm,fog_vertex:nm,fog_pars_vertex:im,fog_fragment:sm,fog_pars_fragment:rm,gradientmap_pars_fragment:om,lightmap_fragment:am,lightmap_pars_fragment:lm,lights_lambert_fragment:cm,lights_lambert_pars_fragment:hm,lights_pars_begin:um,lights_toon_fragment:fm,lights_toon_pars_fragment:pm,lights_phong_fragment:mm,lights_phong_pars_fragment:gm,lights_physical_fragment:xm,lights_physical_pars_fragment:vm,lights_fragment_begin:_m,lights_fragment_maps:ym,lights_fragment_end:Mm,logdepthbuf_fragment:bm,logdepthbuf_pars_fragment:Sm,logdepthbuf_pars_vertex:wm,logdepthbuf_vertex:Tm,map_fragment:Em,map_pars_fragment:Am,map_particle_fragment:Cm,map_particle_pars_fragment:Rm,metalnessmap_fragment:Pm,metalnessmap_pars_fragment:Im,morphcolor_vertex:Lm,morphnormal_vertex:Dm,morphtarget_pars_vertex:Um,morphtarget_vertex:Nm,normal_fragment_begin:Fm,normal_fragment_maps:Om,normal_pars_fragment:Bm,normal_pars_vertex:zm,normal_vertex:km,normalmap_pars_fragment:Gm,clearcoat_normal_fragment_begin:Vm,clearcoat_normal_fragment_maps:Hm,clearcoat_pars_fragment:Wm,iridescence_pars_fragment:Xm,opaque_fragment:qm,packing:Ym,premultiplied_alpha_fragment:Zm,project_vertex:$m,dithering_fragment:Jm,dithering_pars_fragment:Km,roughnessmap_fragment:jm,roughnessmap_pars_fragment:Qm,shadowmap_pars_fragment:e0,shadowmap_pars_vertex:t0,shadowmap_vertex:n0,shadowmask_pars_fragment:i0,skinbase_vertex:s0,skinning_pars_vertex:r0,skinning_vertex:o0,skinnormal_vertex:a0,specularmap_fragment:l0,specularmap_pars_fragment:c0,tonemapping_fragment:h0,tonemapping_pars_fragment:u0,transmission_fragment:d0,transmission_pars_fragment:f0,uv_pars_fragment:p0,uv_pars_vertex:m0,uv_vertex:g0,worldpos_vertex:x0,background_vert:v0,background_frag:_0,backgroundCube_vert:y0,backgroundCube_frag:M0,cube_vert:b0,cube_frag:S0,depth_vert:w0,depth_frag:T0,distanceRGBA_vert:E0,distanceRGBA_frag:A0,equirect_vert:C0,equirect_frag:R0,linedashed_vert:P0,linedashed_frag:I0,meshbasic_vert:L0,meshbasic_frag:D0,meshlambert_vert:U0,meshlambert_frag:N0,meshmatcap_vert:F0,meshmatcap_frag:O0,meshnormal_vert:B0,meshnormal_frag:z0,meshphong_vert:k0,meshphong_frag:G0,meshphysical_vert:V0,meshphysical_frag:H0,meshtoon_vert:W0,meshtoon_frag:X0,points_vert:q0,points_frag:Y0,shadow_vert:Z0,shadow_frag:$0,sprite_vert:J0,sprite_frag:K0},he={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Bn={basic:{uniforms:ln([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:ln([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Ae(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:ln([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:ln([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:ln([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new Ae(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:ln([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:ln([he.points,he.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:ln([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:ln([he.common,he.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:ln([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:ln([he.sprite,he.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:ln([he.common,he.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:ln([he.lights,he.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};Bn.physical={uniforms:ln([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var yo={r:0,b:0,g:0};function j0(n,e,t,i,s,r,o){let a=new Ae(0),l=r===!0?0:1,h,c,d=null,u=0,f=null;function g(p,m){let y=!1,v=m.isScene===!0?m.background:null;v&&v.isTexture&&(v=(m.backgroundBlurriness>0?t:e).get(v)),v===null?x(a,l):v&&v.isColor&&(x(v,1),y=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),v&&(v.isCubeTexture||v.mapping===ua)?(c===void 0&&(c=new qe(new Nn(1,1,1),new ut({name:"BackgroundCubeMaterial",uniforms:ks(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=ct.getTransfer(v.colorSpace)!==bt,(d!==v||u!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=v,u=v.version,f=n.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(h===void 0&&(h=new qe(new Yt(2,2),new ut({name:"BackgroundMaterial",uniforms:ks(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=v,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=ct.getTransfer(v.colorSpace)!==bt,v.matrixAutoUpdate===!0&&v.updateMatrix(),h.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||u!==v.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,d=v,u=v.version,f=n.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null))}function x(p,m){p.getRGB(yo,Gu(n)),i.buffers.color.setClear(yo.r,yo.g,yo.b,m,o)}return{getClearColor:function(){return a},setClearColor:function(p,m=1){a.set(p),l=m,x(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,x(a,l)},render:g}}function Q0(n,e,t,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},l=p(null),h=l,c=!1;function d(P,U,H,$,J){let j=!1;if(o){let ne=x($,H,U);h!==ne&&(h=ne,f(h.object)),j=m(P,$,H,J),j&&y(P,$,H,J)}else{let ne=U.wireframe===!0;(h.geometry!==$.id||h.program!==H.id||h.wireframe!==ne)&&(h.geometry=$.id,h.program=H.id,h.wireframe=ne,j=!0)}J!==null&&t.update(J,n.ELEMENT_ARRAY_BUFFER),(j||c)&&(c=!1,D(P,U,H,$),J!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function u(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function f(P){return i.isWebGL2?n.bindVertexArray(P):r.bindVertexArrayOES(P)}function g(P){return i.isWebGL2?n.deleteVertexArray(P):r.deleteVertexArrayOES(P)}function x(P,U,H){let $=H.wireframe===!0,J=a[P.id];J===void 0&&(J={},a[P.id]=J);let j=J[U.id];j===void 0&&(j={},J[U.id]=j);let ne=j[$];return ne===void 0&&(ne=p(u()),j[$]=ne),ne}function p(P){let U=[],H=[],$=[];for(let J=0;J<s;J++)U[J]=0,H[J]=0,$[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:H,attributeDivisors:$,object:P,attributes:{},index:null}}function m(P,U,H,$){let J=h.attributes,j=U.attributes,ne=0,ie=H.getAttributes();for(let ue in ie)if(ie[ue].location>=0){let ee=J[ue],fe=j[ue];if(fe===void 0&&(ue==="instanceMatrix"&&P.instanceMatrix&&(fe=P.instanceMatrix),ue==="instanceColor"&&P.instanceColor&&(fe=P.instanceColor)),ee===void 0||ee.attribute!==fe||fe&&ee.data!==fe.data)return!0;ne++}return h.attributesNum!==ne||h.index!==$}function y(P,U,H,$){let J={},j=U.attributes,ne=0,ie=H.getAttributes();for(let ue in ie)if(ie[ue].location>=0){let ee=j[ue];ee===void 0&&(ue==="instanceMatrix"&&P.instanceMatrix&&(ee=P.instanceMatrix),ue==="instanceColor"&&P.instanceColor&&(ee=P.instanceColor));let fe={};fe.attribute=ee,ee&&ee.data&&(fe.data=ee.data),J[ue]=fe,ne++}h.attributes=J,h.attributesNum=ne,h.index=$}function v(){let P=h.newAttributes;for(let U=0,H=P.length;U<H;U++)P[U]=0}function b(P){A(P,0)}function A(P,U){let H=h.newAttributes,$=h.enabledAttributes,J=h.attributeDivisors;H[P]=1,$[P]===0&&(n.enableVertexAttribArray(P),$[P]=1),J[P]!==U&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](P,U),J[P]=U)}function w(){let P=h.newAttributes,U=h.enabledAttributes;for(let H=0,$=U.length;H<$;H++)U[H]!==P[H]&&(n.disableVertexAttribArray(H),U[H]=0)}function E(P,U,H,$,J,j,ne){ne===!0?n.vertexAttribIPointer(P,U,H,J,j):n.vertexAttribPointer(P,U,H,$,J,j)}function D(P,U,H,$){if(i.isWebGL2===!1&&(P.isInstancedMesh||$.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;v();let J=$.attributes,j=H.getAttributes(),ne=U.defaultAttributeValues;for(let ie in j){let ue=j[ie];if(ue.location>=0){let V=J[ie];if(V===void 0&&(ie==="instanceMatrix"&&P.instanceMatrix&&(V=P.instanceMatrix),ie==="instanceColor"&&P.instanceColor&&(V=P.instanceColor)),V!==void 0){let ee=V.normalized,fe=V.itemSize,Te=t.get(V);if(Te===void 0)continue;let _e=Te.buffer,De=Te.type,ke=Te.bytesPerElement,Ee=i.isWebGL2===!0&&(De===n.INT||De===n.UNSIGNED_INT||V.gpuType===Ru);if(V.isInterleavedBufferAttribute){let O=V.data,R=O.stride,Y=V.offset;if(O.isInstancedInterleavedBuffer){for(let G=0;G<ue.locationSize;G++)A(ue.location+G,O.meshPerAttribute);P.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let G=0;G<ue.locationSize;G++)b(ue.location+G);n.bindBuffer(n.ARRAY_BUFFER,_e);for(let G=0;G<ue.locationSize;G++)E(ue.location+G,fe/ue.locationSize,De,ee,R*ke,(Y+fe/ue.locationSize*G)*ke,Ee)}else{if(V.isInstancedBufferAttribute){for(let O=0;O<ue.locationSize;O++)A(ue.location+O,V.meshPerAttribute);P.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let O=0;O<ue.locationSize;O++)b(ue.location+O);n.bindBuffer(n.ARRAY_BUFFER,_e);for(let O=0;O<ue.locationSize;O++)E(ue.location+O,fe/ue.locationSize,De,ee,fe*ke,fe/ue.locationSize*O*ke,Ee)}}else if(ne!==void 0){let ee=ne[ie];if(ee!==void 0)switch(ee.length){case 2:n.vertexAttrib2fv(ue.location,ee);break;case 3:n.vertexAttrib3fv(ue.location,ee);break;case 4:n.vertexAttrib4fv(ue.location,ee);break;default:n.vertexAttrib1fv(ue.location,ee)}}}}w()}function _(){F();for(let P in a){let U=a[P];for(let H in U){let $=U[H];for(let J in $)g($[J].object),delete $[J];delete U[H]}delete a[P]}}function M(P){if(a[P.id]===void 0)return;let U=a[P.id];for(let H in U){let $=U[H];for(let J in $)g($[J].object),delete $[J];delete U[H]}delete a[P.id]}function L(P){for(let U in a){let H=a[U];if(H[P.id]===void 0)continue;let $=H[P.id];for(let J in $)g($[J].object),delete $[J];delete H[P.id]}}function F(){k(),c=!0,h!==l&&(h=l,f(h.object))}function k(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:F,resetDefaultState:k,dispose:_,releaseStatesOfGeometry:M,releaseStatesOfProgram:L,initAttributes:v,enableAttribute:b,disableUnusedAttributes:w}}function eg(n,e,t,i){let s=i.isWebGL2,r;function o(c){r=c}function a(c,d){n.drawArrays(r,c,d),t.update(d,r,1)}function l(c,d,u){if(u===0)return;let f,g;if(s)f=n,g="drawArraysInstanced";else if(f=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](r,c,d,u),t.update(d,r,u)}function h(c,d,u){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<u;g++)this.render(c[g],d[g]);else{f.multiDrawArraysWEBGL(r,c,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=d[x];t.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=h}function tg(n,e,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let h=o||e.has("WEBGL_draw_buffers"),c=t.logarithmicDepthBuffer===!0,d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),p=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),m=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=u>0,b=o||e.has("OES_texture_float"),A=v&&b,w=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:h,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:c,maxTextures:d,maxVertexTextures:u,maxTextureSize:f,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:p,maxVaryings:m,maxFragmentUniforms:y,vertexTextures:v,floatFragmentTextures:b,floatVertexTextures:A,maxSamples:w}}function ng(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Ln,a=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=c(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,m=n.get(d);if(!s||g===null||g.length===0||r&&!p)r?c(null):h();else{let y=r?0:i,v=y*4,b=m.clippingState||null;l.value=b,b=c(g,u,v,f);for(let A=0;A!==v;++A)b[A]=t[A];m.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(d,u,f,g){let x=d!==null?d.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=f+x*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let v=0,b=f;v!==x;++v,b+=4)o.copy(d[v]).applyMatrix4(y,a),o.normal.toArray(p,b),p[b+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function ig(n){let e=new WeakMap;function t(o,a){return a===vl?o.mapping=Fs:a===_l&&(o.mapping=Os),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===vl||a===_l)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let h=new Al(l.height/2);return h.fromEquirectangularTexture(n,o),e.set(o,h),o.addEventListener("dispose",s),t(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Gs=class extends Zo{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ps=4,Vh=[.125,.215,.35,.446,.526,.582],Gi=20,rl=new Gs,Hh=new Ae,ol=null,al=0,ll=0,ki=(1+Math.sqrt(5))/2,ws=1/ki,Wh=[new I(1,1,1),new I(-1,1,1),new I(1,1,-1),new I(-1,1,-1),new I(0,ki,ws),new I(0,ki,-ws),new I(ws,0,ki),new I(-ws,0,ki),new I(ki,ws,0),new I(-ki,ws,0)],Vs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){ol=this._renderer.getRenderTarget(),al=this._renderer.getActiveCubeFace(),ll=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ol,al,ll),e.scissorTest=!1,Mo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Fs||e.mapping===Os?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ol=this._renderer.getRenderTarget(),al=this._renderer.getActiveCubeFace(),ll=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:hn,minFilter:hn,generateMipmaps:!1,type:ri,format:Un,colorSpace:oi,depthBuffer:!1},s=Xh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xh(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sg(r)),this._blurMaterial=rg(r,e,t)}return s}_compileMaterial(e){let t=new qe(this._lodPlanes[0],e);this._renderer.compile(t,rl)}_sceneToCubeUV(e,t,i,s){let a=new qt(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,d=c.autoClear,u=c.toneMapping;c.getClearColor(Hh),c.toneMapping=vi,c.autoClear=!1;let f=new sn({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),g=new qe(new Nn,f),x=!1,p=e.background;p?p.isColor&&(f.color.copy(p),e.background=null,x=!0):(f.color.copy(Hh),x=!0);for(let m=0;m<6;m++){let y=m%3;y===0?(a.up.set(0,l[m],0),a.lookAt(h[m],0,0)):y===1?(a.up.set(0,0,l[m]),a.lookAt(0,h[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,h[m]));let v=this._cubeSize;Mo(s,y*v,m>2?v:0,v,v),c.setRenderTarget(s),x&&c.render(g,a),c.render(e,a)}g.geometry.dispose(),g.material.dispose(),c.toneMapping=u,c.autoClear=d,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Fs||e.mapping===Os;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new qe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Mo(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,rl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Wh[(s-1)%Wh.length];this._blur(e,s-1,s,r,o)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,d=new qe(this._lodPlanes[s],h),u=h.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Gi-1),x=r/g,p=isFinite(r)?1+Math.floor(c*x):Gi;p>Gi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Gi}`);let m=[],y=0;for(let E=0;E<Gi;++E){let D=E/x,_=Math.exp(-D*D/2);m.push(_),E===0?y+=_:E<p&&(y+=2*_)}for(let E=0;E<m.length;E++)m[E]=m[E]/y;u.envMap.value=e.texture,u.samples.value=p,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:v}=this;u.dTheta.value=g,u.mipInt.value=v-i;let b=this._sizeLods[s],A=3*b*(s>v-Ps?s-v+Ps:0),w=4*(this._cubeSize-b);Mo(t,A,w,3*b,2*b),l.setRenderTarget(t),l.render(d,rl)}};function sg(n){let e=[],t=[],i=[],s=n,r=n-Ps+1+Vh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-Ps?l=Vh[o-n+Ps-1]:o===0&&(l=0),i.push(l);let h=1/(a-2),c=-h,d=1+h,u=[c,c,d,c,d,d,c,c,d,d,c,d],f=6,g=6,x=3,p=2,m=1,y=new Float32Array(x*g*f),v=new Float32Array(p*g*f),b=new Float32Array(m*g*f);for(let w=0;w<f;w++){let E=w%3*2/3-1,D=w>2?0:-1,_=[E,D,0,E+2/3,D,0,E+2/3,D+1,0,E,D,0,E+2/3,D+1,0,E,D+1,0];y.set(_,x*g*w),v.set(u,p*g*w);let M=[w,w,w,w,w,w];b.set(M,m*g*w)}let A=new Je;A.setAttribute("position",new Nt(y,x)),A.setAttribute("uv",new Nt(v,p)),A.setAttribute("faceIndex",new Nt(b,m)),e.push(A),s>Ps&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Xh(n,e,t){let i=new xn(n,e,t);return i.texture.mapping=ua,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Mo(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function rg(n,e,t){let i=new Float32Array(Gi),s=new I(0,1,0);return new ut({name:"SphericalGaussianBlur",defines:{n:Gi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:pc(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function qh(){return new ut({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pc(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function Yh(){return new ut({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:kn,depthTest:!1,depthWrite:!1})}function pc(){return`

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
	`}function og(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,h=l===vl||l===_l,c=l===Fs||l===Os;if(h||c)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let d=e.get(a);return t===null&&(t=new Vs(n)),d=h?t.fromEquirectangular(a,d):t.fromCubemap(a,d),e.set(a,d),d.texture}else{if(e.has(a))return e.get(a).texture;{let d=a.image;if(h&&d&&d.height>0||c&&d&&s(d)){t===null&&(t=new Vs(n));let u=h?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,u),a.addEventListener("dispose",r),u.texture}else return null}}}return a}function s(a){let l=0,h=6;for(let c=0;c<h;c++)a[c]!==void 0&&l++;return l===h}function r(a){let l=a.target;l.removeEventListener("dispose",r);let h=e.get(l);h!==void 0&&(e.delete(l),h.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function ag(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let s=t(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function lg(n,e,t,i){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);for(let g in u.morphAttributes){let x=u.morphAttributes[g];for(let p=0,m=x.length;p<m;p++)e.remove(x[p])}u.removeEventListener("dispose",o),delete s[u.id];let f=r.get(u);f&&(e.remove(f),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function l(d){let u=d.attributes;for(let g in u)e.update(u[g],n.ARRAY_BUFFER);let f=d.morphAttributes;for(let g in f){let x=f[g];for(let p=0,m=x.length;p<m;p++)e.update(x[p],n.ARRAY_BUFFER)}}function h(d){let u=[],f=d.index,g=d.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let v=0,b=y.length;v<b;v+=3){let A=y[v+0],w=y[v+1],E=y[v+2];u.push(A,w,w,E,E,A)}}else if(g!==void 0){let y=g.array;x=g.version;for(let v=0,b=y.length/3-1;v<b;v+=3){let A=v+0,w=v+1,E=v+2;u.push(A,w,w,E,E,A)}}else return;let p=new(zu(u)?Yo:qo)(u,1);p.version=x;let m=r.get(d);m&&e.remove(m),r.set(d,p)}function c(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&h(d)}else h(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:c}}function cg(n,e,t,i){let s=i.isWebGL2,r;function o(f){r=f}let a,l;function h(f){a=f.type,l=f.bytesPerElement}function c(f,g){n.drawElements(r,g,a,f*l),t.update(g,r,1)}function d(f,g,x){if(x===0)return;let p,m;if(s)p=n,m="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[m](r,g,a,f*l,x),t.update(g,r,x)}function u(f,g,x){if(x===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<x;m++)this.render(f[m]/l,g[m]);else{p.multiDrawElementsWEBGL(r,g,0,a,f,0,x);let m=0;for(let y=0;y<x;y++)m+=g[y];t.update(m,r,1)}}this.setMode=o,this.setIndex=h,this.render=c,this.renderInstances=d,this.renderMultiDraw=u}function hg(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function ug(n,e){return n[0]-e[0]}function dg(n,e){return Math.abs(e[1])-Math.abs(n[1])}function fg(n,e,t){let i={},s=new Float32Array(8),r=new WeakMap,o=new Dt,a=[];for(let h=0;h<8;h++)a[h]=[h,0];function l(h,c,d){let u=h.morphTargetInfluences;if(e.isWebGL2===!0){let f=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,g=f!==void 0?f.length:0,x=r.get(c);if(x===void 0||x.count!==g){let P=function(){F.dispose(),r.delete(c),c.removeEventListener("dispose",P)};x!==void 0&&x.texture.dispose();let y=c.morphAttributes.position!==void 0,v=c.morphAttributes.normal!==void 0,b=c.morphAttributes.color!==void 0,A=c.morphAttributes.position||[],w=c.morphAttributes.normal||[],E=c.morphAttributes.color||[],D=0;y===!0&&(D=1),v===!0&&(D=2),b===!0&&(D=3);let _=c.attributes.position.count*D,M=1;_>e.maxTextureSize&&(M=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let L=new Float32Array(_*M*4*g),F=new Wo(L,_,M,g);F.type=xi,F.needsUpdate=!0;let k=D*4;for(let U=0;U<g;U++){let H=A[U],$=w[U],J=E[U],j=_*M*4*U;for(let ne=0;ne<H.count;ne++){let ie=ne*k;y===!0&&(o.fromBufferAttribute(H,ne),L[j+ie+0]=o.x,L[j+ie+1]=o.y,L[j+ie+2]=o.z,L[j+ie+3]=0),v===!0&&(o.fromBufferAttribute($,ne),L[j+ie+4]=o.x,L[j+ie+5]=o.y,L[j+ie+6]=o.z,L[j+ie+7]=0),b===!0&&(o.fromBufferAttribute(J,ne),L[j+ie+8]=o.x,L[j+ie+9]=o.y,L[j+ie+10]=o.z,L[j+ie+11]=J.itemSize===4?o.w:1)}}x={count:g,texture:F,size:new se(_,M)},r.set(c,x),c.addEventListener("dispose",P)}let p=0;for(let y=0;y<u.length;y++)p+=u[y];let m=c.morphTargetsRelative?1:1-p;d.getUniforms().setValue(n,"morphTargetBaseInfluence",m),d.getUniforms().setValue(n,"morphTargetInfluences",u),d.getUniforms().setValue(n,"morphTargetsTexture",x.texture,t),d.getUniforms().setValue(n,"morphTargetsTextureSize",x.size)}else{let f=u===void 0?0:u.length,g=i[c.id];if(g===void 0||g.length!==f){g=[];for(let v=0;v<f;v++)g[v]=[v,0];i[c.id]=g}for(let v=0;v<f;v++){let b=g[v];b[0]=v,b[1]=u[v]}g.sort(dg);for(let v=0;v<8;v++)v<f&&g[v][1]?(a[v][0]=g[v][0],a[v][1]=g[v][1]):(a[v][0]=Number.MAX_SAFE_INTEGER,a[v][1]=0);a.sort(ug);let x=c.morphAttributes.position,p=c.morphAttributes.normal,m=0;for(let v=0;v<8;v++){let b=a[v],A=b[0],w=b[1];A!==Number.MAX_SAFE_INTEGER&&w?(x&&c.getAttribute("morphTarget"+v)!==x[A]&&c.setAttribute("morphTarget"+v,x[A]),p&&c.getAttribute("morphNormal"+v)!==p[A]&&c.setAttribute("morphNormal"+v,p[A]),s[v]=w,m+=w):(x&&c.hasAttribute("morphTarget"+v)===!0&&c.deleteAttribute("morphTarget"+v),p&&c.hasAttribute("morphNormal"+v)===!0&&c.deleteAttribute("morphNormal"+v),s[v]=0)}let y=c.morphTargetsRelative?1:1-m;d.getUniforms().setValue(n,"morphTargetBaseInfluence",y),d.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function pg(n,e,t,i){let s=new WeakMap;function r(l){let h=i.render.frame,c=l.geometry,d=e.get(l,c);if(s.get(d)!==h&&(e.update(d),s.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==h&&(u.update(),s.set(u,h))}return d}function o(){s=new WeakMap}function a(l){let h=l.target;h.removeEventListener("dispose",a),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}var Hs=class extends bn{constructor(e,t,i,s,r,o,a,l,h,c){if(c=c!==void 0?c:Wi,c!==Wi&&c!==Bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&c===Wi&&(i=zn),i===void 0&&c===Bs&&(i=Hi),super(null,s,r,o,a,l,c,i,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:cn,this.minFilter=l!==void 0?l:cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Hu=new bn,Wu=new Hs(1,1);Wu.compareFunction=Bu;var Xu=new Wo,qu=new Tl,Yu=new $o,Zh=[],$h=[],Jh=new Float32Array(16),Kh=new Float32Array(9),jh=new Float32Array(4);function Ks(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Zh[s];if(r===void 0&&(r=new Float32Array(s),Zh[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Bt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function zt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function fa(n,e){let t=$h[e];t===void 0&&(t=new Int32Array(e),$h[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function mg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function gg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2fv(this.addr,e),zt(t,e)}}function xg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;n.uniform3fv(this.addr,e),zt(t,e)}}function vg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4fv(this.addr,e),zt(t,e)}}function _g(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,i))return;jh.set(i),n.uniformMatrix2fv(this.addr,!1,jh),zt(t,i)}}function yg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,i))return;Kh.set(i),n.uniformMatrix3fv(this.addr,!1,Kh),zt(t,i)}}function Mg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,i))return;Jh.set(i),n.uniformMatrix4fv(this.addr,!1,Jh),zt(t,i)}}function bg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Sg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2iv(this.addr,e),zt(t,e)}}function wg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;n.uniform3iv(this.addr,e),zt(t,e)}}function Tg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4iv(this.addr,e),zt(t,e)}}function Eg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Ag(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2uiv(this.addr,e),zt(t,e)}}function Cg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;n.uniform3uiv(this.addr,e),zt(t,e)}}function Rg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4uiv(this.addr,e),zt(t,e)}}function Pg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?Wu:Hu;t.setTexture2D(e||r,s)}function Ig(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||qu,s)}function Lg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Yu,s)}function Dg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Xu,s)}function Ug(n){switch(n){case 5126:return mg;case 35664:return gg;case 35665:return xg;case 35666:return vg;case 35674:return _g;case 35675:return yg;case 35676:return Mg;case 5124:case 35670:return bg;case 35667:case 35671:return Sg;case 35668:case 35672:return wg;case 35669:case 35673:return Tg;case 5125:return Eg;case 36294:return Ag;case 36295:return Cg;case 36296:return Rg;case 35678:case 36198:case 36298:case 36306:case 35682:return Pg;case 35679:case 36299:case 36307:return Ig;case 35680:case 36300:case 36308:case 36293:return Lg;case 36289:case 36303:case 36311:case 36292:return Dg}}function Ng(n,e){n.uniform1fv(this.addr,e)}function Fg(n,e){let t=Ks(e,this.size,2);n.uniform2fv(this.addr,t)}function Og(n,e){let t=Ks(e,this.size,3);n.uniform3fv(this.addr,t)}function Bg(n,e){let t=Ks(e,this.size,4);n.uniform4fv(this.addr,t)}function zg(n,e){let t=Ks(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function kg(n,e){let t=Ks(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Gg(n,e){let t=Ks(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Vg(n,e){n.uniform1iv(this.addr,e)}function Hg(n,e){n.uniform2iv(this.addr,e)}function Wg(n,e){n.uniform3iv(this.addr,e)}function Xg(n,e){n.uniform4iv(this.addr,e)}function qg(n,e){n.uniform1uiv(this.addr,e)}function Yg(n,e){n.uniform2uiv(this.addr,e)}function Zg(n,e){n.uniform3uiv(this.addr,e)}function $g(n,e){n.uniform4uiv(this.addr,e)}function Jg(n,e,t){let i=this.cache,s=e.length,r=fa(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Hu,r[o])}function Kg(n,e,t){let i=this.cache,s=e.length,r=fa(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||qu,r[o])}function jg(n,e,t){let i=this.cache,s=e.length,r=fa(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Yu,r[o])}function Qg(n,e,t){let i=this.cache,s=e.length,r=fa(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Xu,r[o])}function ex(n){switch(n){case 5126:return Ng;case 35664:return Fg;case 35665:return Og;case 35666:return Bg;case 35674:return zg;case 35675:return kg;case 35676:return Gg;case 5124:case 35670:return Vg;case 35667:case 35671:return Hg;case 35668:case 35672:return Wg;case 35669:case 35673:return Xg;case 5125:return qg;case 36294:return Yg;case 36295:return Zg;case 36296:return $g;case 35678:case 36198:case 36298:case 36306:case 35682:return Jg;case 35679:case 36299:case 36307:return Kg;case 35680:case 36300:case 36308:case 36293:return jg;case 36289:case 36303:case 36311:case 36292:return Qg}}var Cl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ug(t.type)}},Rl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ex(t.type)}},Pl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},cl=/(\w+)(\])?(\[|\.)?/g;function Qh(n,e){n.seq.push(e),n.map[e.id]=e}function tx(n,e,t){let i=n.name,s=i.length;for(cl.lastIndex=0;;){let r=cl.exec(i),o=cl.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){Qh(t,h===void 0?new Cl(a,n,e):new Rl(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new Pl(a),Qh(t,d)),t=d}}}var Ns=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);tx(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function eu(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var nx=37297,ix=0;function sx(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function rx(n){let e=ct.getPrimaries(ct.workingColorSpace),t=ct.getPrimaries(n),i;switch(e===t?i="":e===Bo&&t===Oo?i="LinearDisplayP3ToLinearSRGB":e===Oo&&t===Bo&&(i="LinearSRGBToLinearDisplayP3"),n){case oi:case da:return[i,"LinearTransferOETF"];case Ct:case dc:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function tu(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+sx(n.getShaderSource(e),o)}else return s}function ox(n,e){let t=rx(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function ax(n,e){let t;switch(e){case Cf:t="Linear";break;case Rf:t="Reinhard";break;case Pf:t="OptimizedCineon";break;case If:t="ACESFilmic";break;case Lf:t="AgX";break;case cc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function lx(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Is).join(`
`)}function cx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Is).join(`
`)}function hx(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function ux(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Is(n){return n!==""}function nu(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function iu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var dx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Il(n){return n.replace(dx,px)}var fx=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function px(n,e){let t=We[e];if(t===void 0){let i=fx.get(e);if(i!==void 0)t=We[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Il(t)}var mx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function su(n){return n.replace(mx,gx)}function gx(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ru(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function xx(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Eu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===ac?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ei&&(e="SHADOWMAP_TYPE_VSM"),e}function vx(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Fs:case Os:e="ENVMAP_TYPE_CUBE";break;case ua:e="ENVMAP_TYPE_CUBE_UV";break}return e}function _x(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Os:e="ENVMAP_MODE_REFRACTION";break}return e}function yx(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Au:e="ENVMAP_BLENDING_MULTIPLY";break;case Ef:e="ENVMAP_BLENDING_MIX";break;case Af:e="ENVMAP_BLENDING_ADD";break}return e}function Mx(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function bx(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=xx(t),h=vx(t),c=_x(t),d=yx(t),u=Mx(t),f=t.isWebGL2?"":lx(t),g=cx(t),x=hx(r),p=s.createProgram(),m,y,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Is).join(`
`),m.length>0&&(m+=`
`),y=[f,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Is).join(`
`),y.length>0&&(y+=`
`)):(m=[ru(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Is).join(`
`),y=[f,ru(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vi?"#define TONE_MAPPING":"",t.toneMapping!==vi?We.tonemapping_pars_fragment:"",t.toneMapping!==vi?ax("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,ox("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Is).join(`
`)),o=Il(o),o=nu(o,t),o=iu(o,t),a=Il(a),a=nu(a,t),a=iu(a,t),o=su(o),a=su(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,y=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let b=v+m+o,A=v+y+a,w=eu(s,s.VERTEX_SHADER,b),E=eu(s,s.FRAGMENT_SHADER,A);s.attachShader(p,w),s.attachShader(p,E),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function D(F){if(n.debug.checkShaderErrors){let k=s.getProgramInfoLog(p).trim(),P=s.getShaderInfoLog(w).trim(),U=s.getShaderInfoLog(E).trim(),H=!0,$=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,w,E);else{let J=tu(s,w,"vertex"),j=tu(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+k+`
`+J+`
`+j)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(P===""||U==="")&&($=!1);$&&(F.diagnostics={runnable:H,programLog:k,vertexShader:{log:P,prefix:m},fragmentShader:{log:U,prefix:y}})}s.deleteShader(w),s.deleteShader(E),_=new Ns(s,p),M=ux(s,p)}let _;this.getUniforms=function(){return _===void 0&&D(this),_};let M;this.getAttributes=function(){return M===void 0&&D(this),M};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,nx)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ix++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=E,this}var Sx=0,Ll=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Dl(e),t.set(e,i)),i}},Dl=class{constructor(e){this.id=Sx++,this.code=e,this.usedTimes=0}};function wx(n,e,t,i,s,r,o){let a=new Xo,l=new Ll,h=[],c=s.isWebGL2,d=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return _===0?"uv":`uv${_}`}function p(_,M,L,F,k){let P=F.fog,U=k.geometry,H=_.isMeshStandardMaterial?F.environment:null,$=(_.isMeshStandardMaterial?t:e).get(_.envMap||H),J=$&&$.mapping===ua?$.image.height:null,j=g[_.type];_.precision!==null&&(f=s.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let ne=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ie=ne!==void 0?ne.length:0,ue=0;U.morphAttributes.position!==void 0&&(ue=1),U.morphAttributes.normal!==void 0&&(ue=2),U.morphAttributes.color!==void 0&&(ue=3);let V,ee,fe,Te;if(j){let rn=Bn[j];V=rn.vertexShader,ee=rn.fragmentShader}else V=_.vertexShader,ee=_.fragmentShader,l.update(_),fe=l.getVertexShaderID(_),Te=l.getFragmentShaderID(_);let _e=n.getRenderTarget(),De=k.isInstancedMesh===!0,ke=k.isBatchedMesh===!0,Ee=!!_.map,O=!!_.matcap,R=!!$,Y=!!_.aoMap,G=!!_.lightMap,Z=!!_.bumpMap,Q=!!_.normalMap,Ce=!!_.displacementMap,pe=!!_.emissiveMap,T=!!_.metalnessMap,S=!!_.roughnessMap,B=_.anisotropy>0,oe=_.clearcoat>0,re=_.iridescence>0,te=_.sheen>0,we=_.transmission>0,de=B&&!!_.anisotropyMap,ve=oe&&!!_.clearcoatMap,Le=oe&&!!_.clearcoatNormalMap,He=oe&&!!_.clearcoatRoughnessMap,ae=re&&!!_.iridescenceMap,it=re&&!!_.iridescenceThicknessMap,Me=te&&!!_.sheenColorMap,Ue=te&&!!_.sheenRoughnessMap,Re=!!_.specularMap,xe=!!_.specularColorMap,Oe=!!_.specularIntensityMap,ot=we&&!!_.transmissionMap,Pt=we&&!!_.thicknessMap,Ke=!!_.gradientMap,ce=!!_.alphaMap,N=_.alphaTest>0,me=!!_.alphaHash,ge=!!_.extensions,ze=!!U.attributes.uv1,Ne=!!U.attributes.uv2,xt=!!U.attributes.uv3,vt=vi;return _.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(vt=n.toneMapping),{isWebGL2:c,shaderID:j,shaderType:_.type,shaderName:_.name,vertexShader:V,fragmentShader:ee,defines:_.defines,customVertexShaderID:fe,customFragmentShaderID:Te,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:ke,instancing:De,instancingColor:De&&k.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:_e===null?n.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:oi,map:Ee,matcap:O,envMap:R,envMapMode:R&&$.mapping,envMapCubeUVHeight:J,aoMap:Y,lightMap:G,bumpMap:Z,normalMap:Q,displacementMap:u&&Ce,emissiveMap:pe,normalMapObjectSpace:Q&&_.normalMapType===Hf,normalMapTangentSpace:Q&&_.normalMapType===Ou,metalnessMap:T,roughnessMap:S,anisotropy:B,anisotropyMap:de,clearcoat:oe,clearcoatMap:ve,clearcoatNormalMap:Le,clearcoatRoughnessMap:He,iridescence:re,iridescenceMap:ae,iridescenceThicknessMap:it,sheen:te,sheenColorMap:Me,sheenRoughnessMap:Ue,specularMap:Re,specularColorMap:xe,specularIntensityMap:Oe,transmission:we,transmissionMap:ot,thicknessMap:Pt,gradientMap:Ke,opaque:_.transparent===!1&&_.blending===Ds,alphaMap:ce,alphaTest:N,alphaHash:me,combine:_.combine,mapUv:Ee&&x(_.map.channel),aoMapUv:Y&&x(_.aoMap.channel),lightMapUv:G&&x(_.lightMap.channel),bumpMapUv:Z&&x(_.bumpMap.channel),normalMapUv:Q&&x(_.normalMap.channel),displacementMapUv:Ce&&x(_.displacementMap.channel),emissiveMapUv:pe&&x(_.emissiveMap.channel),metalnessMapUv:T&&x(_.metalnessMap.channel),roughnessMapUv:S&&x(_.roughnessMap.channel),anisotropyMapUv:de&&x(_.anisotropyMap.channel),clearcoatMapUv:ve&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:Le&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:He&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ae&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:it&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&x(_.sheenRoughnessMap.channel),specularMapUv:Re&&x(_.specularMap.channel),specularColorMapUv:xe&&x(_.specularColorMap.channel),specularIntensityMapUv:Oe&&x(_.specularIntensityMap.channel),transmissionMapUv:ot&&x(_.transmissionMap.channel),thicknessMapUv:Pt&&x(_.thicknessMap.channel),alphaMapUv:ce&&x(_.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Q||B),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,vertexUv1s:ze,vertexUv2s:Ne,vertexUv3s:xt,pointsUvs:k.isPoints===!0&&!!U.attributes.uv&&(Ee||ce),fog:!!P,useFog:_.fog===!0,fogExp2:P&&P.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:k.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:ue,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:vt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Ee&&_.map.isVideoTexture===!0&&ct.getTransfer(_.map.colorSpace)===bt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ht,flipSided:_.side===nn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionDerivatives:ge&&_.extensions.derivatives===!0,extensionFragDepth:ge&&_.extensions.fragDepth===!0,extensionDrawBuffers:ge&&_.extensions.drawBuffers===!0,extensionShaderTextureLOD:ge&&_.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ge&&_.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:c||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:c||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:c||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()}}function m(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let L in _.defines)M.push(L),M.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(y(M,_),v(M,_),M.push(n.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function y(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapCubeUVHeight),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.morphAttributeCount),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function v(_,M){a.disableAll(),M.isWebGL2&&a.enable(0),M.supportsVertexTextures&&a.enable(1),M.instancing&&a.enable(2),M.instancingColor&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.skinning&&a.enable(4),M.morphTargets&&a.enable(5),M.morphNormals&&a.enable(6),M.morphColors&&a.enable(7),M.premultipliedAlpha&&a.enable(8),M.shadowMapEnabled&&a.enable(9),M.useLegacyLights&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),_.push(a.mask)}function b(_){let M=g[_.type],L;if(M){let F=Bn[M];L=fc.clone(F.uniforms)}else L=_.uniforms;return L}function A(_,M){let L;for(let F=0,k=h.length;F<k;F++){let P=h[F];if(P.cacheKey===M){L=P,++L.usedTimes;break}}return L===void 0&&(L=new bx(n,M,_,r),h.push(L)),L}function w(_){if(--_.usedTimes===0){let M=h.indexOf(_);h[M]=h[h.length-1],h.pop(),_.destroy()}}function E(_){l.remove(_)}function D(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:b,acquireProgram:A,releaseProgram:w,releaseShaderCache:E,programs:h,dispose:D}}function Tx(){let n=new WeakMap;function e(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function t(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:s}}function Ex(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function ou(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function au(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d,u,f,g,x,p){let m=n[e];return m===void 0?(m={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:x,group:p},n[e]=m):(m.id=d.id,m.object=d,m.geometry=u,m.material=f,m.groupOrder=g,m.renderOrder=d.renderOrder,m.z=x,m.group=p),e++,m}function a(d,u,f,g,x,p){let m=o(d,u,f,g,x,p);f.transmission>0?i.push(m):f.transparent===!0?s.push(m):t.push(m)}function l(d,u,f,g,x,p){let m=o(d,u,f,g,x,p);f.transmission>0?i.unshift(m):f.transparent===!0?s.unshift(m):t.unshift(m)}function h(d,u){t.length>1&&t.sort(d||Ex),i.length>1&&i.sort(u||ou),s.length>1&&s.sort(u||ou)}function c(){for(let d=e,u=n.length;d<u;d++){let f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:c,sort:h}}function Ax(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new au,n.set(i,[o])):s>=r.length?(o=new au,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Cx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Ae};break;case"SpotLight":t={position:new I,direction:new I,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":t={color:new Ae,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function Rx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Px=0;function Ix(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Lx(n,e){let t=new Cx,i=Rx(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)s.probe.push(new I);let r=new I,o=new Ve,a=new Ve;function l(c,d){let u=0,f=0,g=0;for(let F=0;F<9;F++)s.probe[F].set(0,0,0);let x=0,p=0,m=0,y=0,v=0,b=0,A=0,w=0,E=0,D=0,_=0;c.sort(Ix);let M=d===!0?Math.PI:1;for(let F=0,k=c.length;F<k;F++){let P=c[F],U=P.color,H=P.intensity,$=P.distance,J=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=U.r*H*M,f+=U.g*H*M,g+=U.b*H*M;else if(P.isLightProbe){for(let j=0;j<9;j++)s.probe[j].addScaledVector(P.sh.coefficients[j],H);_++}else if(P.isDirectionalLight){let j=t.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity*M),P.castShadow){let ne=P.shadow,ie=i.get(P);ie.shadowBias=ne.bias,ie.shadowNormalBias=ne.normalBias,ie.shadowRadius=ne.radius,ie.shadowMapSize=ne.mapSize,s.directionalShadow[x]=ie,s.directionalShadowMap[x]=J,s.directionalShadowMatrix[x]=P.shadow.matrix,b++}s.directional[x]=j,x++}else if(P.isSpotLight){let j=t.get(P);j.position.setFromMatrixPosition(P.matrixWorld),j.color.copy(U).multiplyScalar(H*M),j.distance=$,j.coneCos=Math.cos(P.angle),j.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),j.decay=P.decay,s.spot[m]=j;let ne=P.shadow;if(P.map&&(s.spotLightMap[E]=P.map,E++,ne.updateMatrices(P),P.castShadow&&D++),s.spotLightMatrix[m]=ne.matrix,P.castShadow){let ie=i.get(P);ie.shadowBias=ne.bias,ie.shadowNormalBias=ne.normalBias,ie.shadowRadius=ne.radius,ie.shadowMapSize=ne.mapSize,s.spotShadow[m]=ie,s.spotShadowMap[m]=J,w++}m++}else if(P.isRectAreaLight){let j=t.get(P);j.color.copy(U).multiplyScalar(H),j.halfWidth.set(P.width*.5,0,0),j.halfHeight.set(0,P.height*.5,0),s.rectArea[y]=j,y++}else if(P.isPointLight){let j=t.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity*M),j.distance=P.distance,j.decay=P.decay,P.castShadow){let ne=P.shadow,ie=i.get(P);ie.shadowBias=ne.bias,ie.shadowNormalBias=ne.normalBias,ie.shadowRadius=ne.radius,ie.shadowMapSize=ne.mapSize,ie.shadowCameraNear=ne.camera.near,ie.shadowCameraFar=ne.camera.far,s.pointShadow[p]=ie,s.pointShadowMap[p]=J,s.pointShadowMatrix[p]=P.shadow.matrix,A++}s.point[p]=j,p++}else if(P.isHemisphereLight){let j=t.get(P);j.skyColor.copy(P.color).multiplyScalar(H*M),j.groundColor.copy(P.groundColor).multiplyScalar(H*M),s.hemi[v]=j,v++}}y>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=he.LTC_FLOAT_1,s.rectAreaLTC2=he.LTC_FLOAT_2):(s.rectAreaLTC1=he.LTC_HALF_1,s.rectAreaLTC2=he.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=he.LTC_FLOAT_1,s.rectAreaLTC2=he.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=he.LTC_HALF_1,s.rectAreaLTC2=he.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=u,s.ambient[1]=f,s.ambient[2]=g;let L=s.hash;(L.directionalLength!==x||L.pointLength!==p||L.spotLength!==m||L.rectAreaLength!==y||L.hemiLength!==v||L.numDirectionalShadows!==b||L.numPointShadows!==A||L.numSpotShadows!==w||L.numSpotMaps!==E||L.numLightProbes!==_)&&(s.directional.length=x,s.spot.length=m,s.rectArea.length=y,s.point.length=p,s.hemi.length=v,s.directionalShadow.length=b,s.directionalShadowMap.length=b,s.pointShadow.length=A,s.pointShadowMap.length=A,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=b,s.pointShadowMatrix.length=A,s.spotLightMatrix.length=w+E-D,s.spotLightMap.length=E,s.numSpotLightShadowsWithMaps=D,s.numLightProbes=_,L.directionalLength=x,L.pointLength=p,L.spotLength=m,L.rectAreaLength=y,L.hemiLength=v,L.numDirectionalShadows=b,L.numPointShadows=A,L.numSpotShadows=w,L.numSpotMaps=E,L.numLightProbes=_,s.version=Px++)}function h(c,d){let u=0,f=0,g=0,x=0,p=0,m=d.matrixWorldInverse;for(let y=0,v=c.length;y<v;y++){let b=c[y];if(b.isDirectionalLight){let A=s.directional[u];A.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(m),u++}else if(b.isSpotLight){let A=s.spot[g];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(m),g++}else if(b.isRectAreaLight){let A=s.rectArea[x];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(m),a.identity(),o.copy(b.matrixWorld),o.premultiply(m),a.extractRotation(o),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let A=s.point[f];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let A=s.hemi[p];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:l,setupView:h,state:s}}function lu(n,e){let t=new Lx(n,e),i=[],s=[];function r(){i.length=0,s.length=0}function o(d){i.push(d)}function a(d){s.push(d)}function l(d){t.setup(i,d)}function h(d){t.setupView(i,d)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:t},setupLights:l,setupLightsView:h,pushLight:o,pushShadow:a}}function Dx(n,e){let t=new WeakMap;function i(r,o=0){let a=t.get(r),l;return a===void 0?(l=new lu(n,e),t.set(r,[l])):o>=a.length?(l=new lu(n,e),a.push(l)):l=a[o],l}function s(){t=new WeakMap}return{get:i,dispose:s}}var Sr=class extends Hn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ul=class extends Hn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Ux=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nx=`uniform sampler2D shadow_pass;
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
}`;function Fx(n,e,t){let i=new br,s=new se,r=new se,o=new Dt,a=new Sr({depthPacking:uc}),l=new Ul,h={},c=t.maxTextureSize,d={[yi]:nn,[nn]:yi,[ht]:ht},u=new ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:Ux,fragmentShader:Nx}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new Je;g.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new qe(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Eu;let m=this.type;this.render=function(w,E,D){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;let _=n.getRenderTarget(),M=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),F=n.state;F.setBlending(kn),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let k=m!==ei&&this.type===ei,P=m===ei&&this.type!==ei;for(let U=0,H=w.length;U<H;U++){let $=w[U],J=$.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let j=J.getFrameExtents();if(s.multiply(j),r.copy(J.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/j.x),s.x=r.x*j.x,J.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/j.y),s.y=r.y*j.y,J.mapSize.y=r.y)),J.map===null||k===!0||P===!0){let ie=this.type!==ei?{minFilter:cn,magFilter:cn}:{};J.map!==null&&J.map.dispose(),J.map=new xn(s.x,s.y,ie),J.map.texture.name=$.name+".shadowMap",J.camera.updateProjectionMatrix()}n.setRenderTarget(J.map),n.clear();let ne=J.getViewportCount();for(let ie=0;ie<ne;ie++){let ue=J.getViewport(ie);o.set(r.x*ue.x,r.y*ue.y,r.x*ue.z,r.y*ue.w),F.viewport(o),J.updateMatrices($,ie),i=J.getFrustum(),b(E,D,J.camera,$,this.type)}J.isPointLightShadow!==!0&&this.type===ei&&y(J,D),J.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(_,M,L)};function y(w,E){let D=e.update(x);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new xn(s.x,s.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(E,null,D,u,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(E,null,D,f,x,null)}function v(w,E,D,_){let M=null,L=D.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)M=L;else if(M=D.isPointLight===!0?l:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let F=M.uuid,k=E.uuid,P=h[F];P===void 0&&(P={},h[F]=P);let U=P[k];U===void 0&&(U=M.clone(),P[k]=U,E.addEventListener("dispose",A)),M=U}if(M.visible=E.visible,M.wireframe=E.wireframe,_===ei?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:d[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,D.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let F=n.properties.get(M);F.light=D}return M}function b(w,E,D,_,M){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===ei)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,w.matrixWorld);let k=e.update(w),P=w.material;if(Array.isArray(P)){let U=k.groups;for(let H=0,$=U.length;H<$;H++){let J=U[H],j=P[J.materialIndex];if(j&&j.visible){let ne=v(w,j,_,M);w.onBeforeShadow(n,w,E,D,k,ne,J),n.renderBufferDirect(D,null,k,ne,w,J),w.onAfterShadow(n,w,E,D,k,ne,J)}}}else if(P.visible){let U=v(w,P,_,M);w.onBeforeShadow(n,w,E,D,k,U,null),n.renderBufferDirect(D,null,k,U,w,null),w.onAfterShadow(n,w,E,D,k,U,null)}}let F=w.children;for(let k=0,P=F.length;k<P;k++)b(F[k],E,D,_,M)}function A(w){w.target.removeEventListener("dispose",A);for(let D in h){let _=h[D],M=w.target.uuid;M in _&&(_[M].dispose(),delete _[M])}}}function Ox(n,e,t){let i=t.isWebGL2;function s(){let N=!1,me=new Dt,ge=null,ze=new Dt(0,0,0,0);return{setMask:function(Ne){ge!==Ne&&!N&&(n.colorMask(Ne,Ne,Ne,Ne),ge=Ne)},setLocked:function(Ne){N=Ne},setClear:function(Ne,xt,vt,Vt,rn){rn===!0&&(Ne*=Vt,xt*=Vt,vt*=Vt),me.set(Ne,xt,vt,Vt),ze.equals(me)===!1&&(n.clearColor(Ne,xt,vt,Vt),ze.copy(me))},reset:function(){N=!1,ge=null,ze.set(-1,0,0,0)}}}function r(){let N=!1,me=null,ge=null,ze=null;return{setTest:function(Ne){Ne?ke(n.DEPTH_TEST):Ee(n.DEPTH_TEST)},setMask:function(Ne){me!==Ne&&!N&&(n.depthMask(Ne),me=Ne)},setFunc:function(Ne){if(ge!==Ne){switch(Ne){case _f:n.depthFunc(n.NEVER);break;case yf:n.depthFunc(n.ALWAYS);break;case Mf:n.depthFunc(n.LESS);break;case Do:n.depthFunc(n.LEQUAL);break;case bf:n.depthFunc(n.EQUAL);break;case Sf:n.depthFunc(n.GEQUAL);break;case wf:n.depthFunc(n.GREATER);break;case Tf:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ge=Ne}},setLocked:function(Ne){N=Ne},setClear:function(Ne){ze!==Ne&&(n.clearDepth(Ne),ze=Ne)},reset:function(){N=!1,me=null,ge=null,ze=null}}}function o(){let N=!1,me=null,ge=null,ze=null,Ne=null,xt=null,vt=null,Vt=null,rn=null;return{setTest:function(_t){N||(_t?ke(n.STENCIL_TEST):Ee(n.STENCIL_TEST))},setMask:function(_t){me!==_t&&!N&&(n.stencilMask(_t),me=_t)},setFunc:function(_t,on,On){(ge!==_t||ze!==on||Ne!==On)&&(n.stencilFunc(_t,on,On),ge=_t,ze=on,Ne=On)},setOp:function(_t,on,On){(xt!==_t||vt!==on||Vt!==On)&&(n.stencilOp(_t,on,On),xt=_t,vt=on,Vt=On)},setLocked:function(_t){N=_t},setClear:function(_t){rn!==_t&&(n.clearStencil(_t),rn=_t)},reset:function(){N=!1,me=null,ge=null,ze=null,Ne=null,xt=null,vt=null,Vt=null,rn=null}}}let a=new s,l=new r,h=new o,c=new WeakMap,d=new WeakMap,u={},f={},g=new WeakMap,x=[],p=null,m=!1,y=null,v=null,b=null,A=null,w=null,E=null,D=null,_=new Ae(0,0,0),M=0,L=!1,F=null,k=null,P=null,U=null,H=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,j=0,ne=n.getParameter(n.VERSION);ne.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(ne)[1]),J=j>=1):ne.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),J=j>=2);let ie=null,ue={},V=n.getParameter(n.SCISSOR_BOX),ee=n.getParameter(n.VIEWPORT),fe=new Dt().fromArray(V),Te=new Dt().fromArray(ee);function _e(N,me,ge,ze){let Ne=new Uint8Array(4),xt=n.createTexture();n.bindTexture(N,xt),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let vt=0;vt<ge;vt++)i&&(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)?n.texImage3D(me,0,n.RGBA,1,1,ze,0,n.RGBA,n.UNSIGNED_BYTE,Ne):n.texImage2D(me+vt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ne);return xt}let De={};De[n.TEXTURE_2D]=_e(n.TEXTURE_2D,n.TEXTURE_2D,1),De[n.TEXTURE_CUBE_MAP]=_e(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(De[n.TEXTURE_2D_ARRAY]=_e(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),De[n.TEXTURE_3D]=_e(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),h.setClear(0),ke(n.DEPTH_TEST),l.setFunc(Do),pe(!1),T(Hc),ke(n.CULL_FACE),Q(kn);function ke(N){u[N]!==!0&&(n.enable(N),u[N]=!0)}function Ee(N){u[N]!==!1&&(n.disable(N),u[N]=!1)}function O(N,me){return f[N]!==me?(n.bindFramebuffer(N,me),f[N]=me,i&&(N===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=me),N===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=me)),!0):!1}function R(N,me){let ge=x,ze=!1;if(N)if(ge=g.get(me),ge===void 0&&(ge=[],g.set(me,ge)),N.isWebGLMultipleRenderTargets){let Ne=N.texture;if(ge.length!==Ne.length||ge[0]!==n.COLOR_ATTACHMENT0){for(let xt=0,vt=Ne.length;xt<vt;xt++)ge[xt]=n.COLOR_ATTACHMENT0+xt;ge.length=Ne.length,ze=!0}}else ge[0]!==n.COLOR_ATTACHMENT0&&(ge[0]=n.COLOR_ATTACHMENT0,ze=!0);else ge[0]!==n.BACK&&(ge[0]=n.BACK,ze=!0);ze&&(t.isWebGL2?n.drawBuffers(ge):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ge))}function Y(N){return p!==N?(n.useProgram(N),p=N,!0):!1}let G={[ti]:n.FUNC_ADD,[rf]:n.FUNC_SUBTRACT,[of]:n.FUNC_REVERSE_SUBTRACT};if(i)G[qc]=n.MIN,G[Yc]=n.MAX;else{let N=e.get("EXT_blend_minmax");N!==null&&(G[qc]=N.MIN_EXT,G[Yc]=N.MAX_EXT)}let Z={[af]:n.ZERO,[ha]:n.ONE,[lf]:n.SRC_COLOR,[gl]:n.SRC_ALPHA,[pf]:n.SRC_ALPHA_SATURATE,[df]:n.DST_COLOR,[hf]:n.DST_ALPHA,[cf]:n.ONE_MINUS_SRC_COLOR,[xl]:n.ONE_MINUS_SRC_ALPHA,[ff]:n.ONE_MINUS_DST_COLOR,[uf]:n.ONE_MINUS_DST_ALPHA,[mf]:n.CONSTANT_COLOR,[gf]:n.ONE_MINUS_CONSTANT_COLOR,[xf]:n.CONSTANT_ALPHA,[vf]:n.ONE_MINUS_CONSTANT_ALPHA};function Q(N,me,ge,ze,Ne,xt,vt,Vt,rn,_t){if(N===kn){m===!0&&(Ee(n.BLEND),m=!1);return}if(m===!1&&(ke(n.BLEND),m=!0),N!==lc){if(N!==y||_t!==L){if((v!==ti||w!==ti)&&(n.blendEquation(n.FUNC_ADD),v=ti,w=ti),_t)switch(N){case Ds:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gn:n.blendFunc(n.ONE,n.ONE);break;case Wc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Xc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Ds:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Wc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Xc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}b=null,A=null,E=null,D=null,_.set(0,0,0),M=0,y=N,L=_t}return}Ne=Ne||me,xt=xt||ge,vt=vt||ze,(me!==v||Ne!==w)&&(n.blendEquationSeparate(G[me],G[Ne]),v=me,w=Ne),(ge!==b||ze!==A||xt!==E||vt!==D)&&(n.blendFuncSeparate(Z[ge],Z[ze],Z[xt],Z[vt]),b=ge,A=ze,E=xt,D=vt),(Vt.equals(_)===!1||rn!==M)&&(n.blendColor(Vt.r,Vt.g,Vt.b,rn),_.copy(Vt),M=rn),y=N,L=!1}function Ce(N,me){N.side===ht?Ee(n.CULL_FACE):ke(n.CULL_FACE);let ge=N.side===nn;me&&(ge=!ge),pe(ge),N.blending===Ds&&N.transparent===!1?Q(kn):Q(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),l.setFunc(N.depthFunc),l.setTest(N.depthTest),l.setMask(N.depthWrite),a.setMask(N.colorWrite);let ze=N.stencilWrite;h.setTest(ze),ze&&(h.setMask(N.stencilWriteMask),h.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),h.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),B(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ke(n.SAMPLE_ALPHA_TO_COVERAGE):Ee(n.SAMPLE_ALPHA_TO_COVERAGE)}function pe(N){F!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),F=N)}function T(N){N!==nf?(ke(n.CULL_FACE),N!==k&&(N===Hc?n.cullFace(n.BACK):N===sf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ee(n.CULL_FACE),k=N}function S(N){N!==P&&(J&&n.lineWidth(N),P=N)}function B(N,me,ge){N?(ke(n.POLYGON_OFFSET_FILL),(U!==me||H!==ge)&&(n.polygonOffset(me,ge),U=me,H=ge)):Ee(n.POLYGON_OFFSET_FILL)}function oe(N){N?ke(n.SCISSOR_TEST):Ee(n.SCISSOR_TEST)}function re(N){N===void 0&&(N=n.TEXTURE0+$-1),ie!==N&&(n.activeTexture(N),ie=N)}function te(N,me,ge){ge===void 0&&(ie===null?ge=n.TEXTURE0+$-1:ge=ie);let ze=ue[ge];ze===void 0&&(ze={type:void 0,texture:void 0},ue[ge]=ze),(ze.type!==N||ze.texture!==me)&&(ie!==ge&&(n.activeTexture(ge),ie=ge),n.bindTexture(N,me||De[N]),ze.type=N,ze.texture=me)}function we(){let N=ue[ie];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function de(){try{n.compressedTexImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ve(){try{n.compressedTexImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Le(){try{n.texSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function He(){try{n.texSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ae(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function it(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Me(){try{n.texStorage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ue(){try{n.texStorage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Re(){try{n.texImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xe(){try{n.texImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Oe(N){fe.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),fe.copy(N))}function ot(N){Te.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),Te.copy(N))}function Pt(N,me){let ge=d.get(me);ge===void 0&&(ge=new WeakMap,d.set(me,ge));let ze=ge.get(N);ze===void 0&&(ze=n.getUniformBlockIndex(me,N.name),ge.set(N,ze))}function Ke(N,me){let ze=d.get(me).get(N);c.get(me)!==ze&&(n.uniformBlockBinding(me,ze,N.__bindingPointIndex),c.set(me,ze))}function ce(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ie=null,ue={},f={},g=new WeakMap,x=[],p=null,m=!1,y=null,v=null,b=null,A=null,w=null,E=null,D=null,_=new Ae(0,0,0),M=0,L=!1,F=null,k=null,P=null,U=null,H=null,fe.set(0,0,n.canvas.width,n.canvas.height),Te.set(0,0,n.canvas.width,n.canvas.height),a.reset(),l.reset(),h.reset()}return{buffers:{color:a,depth:l,stencil:h},enable:ke,disable:Ee,bindFramebuffer:O,drawBuffers:R,useProgram:Y,setBlending:Q,setMaterial:Ce,setFlipSided:pe,setCullFace:T,setLineWidth:S,setPolygonOffset:B,setScissorTest:oe,activeTexture:re,bindTexture:te,unbindTexture:we,compressedTexImage2D:de,compressedTexImage3D:ve,texImage2D:Re,texImage3D:xe,updateUBOMapping:Pt,uniformBlockBinding:Ke,texStorage2D:Me,texStorage3D:Ue,texSubImage2D:Le,texSubImage3D:He,compressedTexSubImage2D:ae,compressedTexSubImage3D:it,scissor:Oe,viewport:ot,reset:ce}}function Bx(n,e,t,i,s,r,o){let a=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,S){return f?new OffscreenCanvas(T,S):Go("canvas")}function x(T,S,B,oe){let re=1;if((T.width>oe||T.height>oe)&&(re=oe/Math.max(T.width,T.height)),re<1||S===!0)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap){let te=S?Sl:Math.floor,we=te(re*T.width),de=te(re*T.height);d===void 0&&(d=g(we,de));let ve=B?g(we,de):d;return ve.width=we,ve.height=de,ve.getContext("2d").drawImage(T,0,0,we,de),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+we+"x"+de+")."),ve}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T;return T}function p(T){return Th(T.width)&&Th(T.height)}function m(T){return a?!1:T.wrapS!==Dn||T.wrapT!==Dn||T.minFilter!==cn&&T.minFilter!==hn}function y(T,S){return T.generateMipmaps&&S&&T.minFilter!==cn&&T.minFilter!==hn}function v(T){n.generateMipmap(T)}function b(T,S,B,oe,re=!1){if(a===!1)return S;if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let te=S;if(S===n.RED&&(B===n.FLOAT&&(te=n.R32F),B===n.HALF_FLOAT&&(te=n.R16F),B===n.UNSIGNED_BYTE&&(te=n.R8)),S===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(te=n.R8UI),B===n.UNSIGNED_SHORT&&(te=n.R16UI),B===n.UNSIGNED_INT&&(te=n.R32UI),B===n.BYTE&&(te=n.R8I),B===n.SHORT&&(te=n.R16I),B===n.INT&&(te=n.R32I)),S===n.RG&&(B===n.FLOAT&&(te=n.RG32F),B===n.HALF_FLOAT&&(te=n.RG16F),B===n.UNSIGNED_BYTE&&(te=n.RG8)),S===n.RGBA){let we=re?Fo:ct.getTransfer(oe);B===n.FLOAT&&(te=n.RGBA32F),B===n.HALF_FLOAT&&(te=n.RGBA16F),B===n.UNSIGNED_BYTE&&(te=we===bt?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(te=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(te=n.RGB5_A1)}return(te===n.R16F||te===n.R32F||te===n.RG16F||te===n.RG32F||te===n.RGBA16F||te===n.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function A(T,S,B){return y(T,B)===!0||T.isFramebufferTexture&&T.minFilter!==cn&&T.minFilter!==hn?Math.log2(Math.max(S.width,S.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?S.mipmaps.length:1}function w(T){return T===cn||T===Zc||T===Da?n.NEAREST:n.LINEAR}function E(T){let S=T.target;S.removeEventListener("dispose",E),_(S),S.isVideoTexture&&c.delete(S)}function D(T){let S=T.target;S.removeEventListener("dispose",D),L(S)}function _(T){let S=i.get(T);if(S.__webglInit===void 0)return;let B=T.source,oe=u.get(B);if(oe){let re=oe[S.__cacheKey];re.usedTimes--,re.usedTimes===0&&M(T),Object.keys(oe).length===0&&u.delete(B)}i.remove(T)}function M(T){let S=i.get(T);n.deleteTexture(S.__webglTexture);let B=T.source,oe=u.get(B);delete oe[S.__cacheKey],o.memory.textures--}function L(T){let S=T.texture,B=i.get(T),oe=i.get(S);if(oe.__webglTexture!==void 0&&(n.deleteTexture(oe.__webglTexture),o.memory.textures--),T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(B.__webglFramebuffer[re]))for(let te=0;te<B.__webglFramebuffer[re].length;te++)n.deleteFramebuffer(B.__webglFramebuffer[re][te]);else n.deleteFramebuffer(B.__webglFramebuffer[re]);B.__webglDepthbuffer&&n.deleteRenderbuffer(B.__webglDepthbuffer[re])}else{if(Array.isArray(B.__webglFramebuffer))for(let re=0;re<B.__webglFramebuffer.length;re++)n.deleteFramebuffer(B.__webglFramebuffer[re]);else n.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer&&n.deleteRenderbuffer(B.__webglDepthbuffer),B.__webglMultisampledFramebuffer&&n.deleteFramebuffer(B.__webglMultisampledFramebuffer),B.__webglColorRenderbuffer)for(let re=0;re<B.__webglColorRenderbuffer.length;re++)B.__webglColorRenderbuffer[re]&&n.deleteRenderbuffer(B.__webglColorRenderbuffer[re]);B.__webglDepthRenderbuffer&&n.deleteRenderbuffer(B.__webglDepthRenderbuffer)}if(T.isWebGLMultipleRenderTargets)for(let re=0,te=S.length;re<te;re++){let we=i.get(S[re]);we.__webglTexture&&(n.deleteTexture(we.__webglTexture),o.memory.textures--),i.remove(S[re])}i.remove(S),i.remove(T)}let F=0;function k(){F=0}function P(){let T=F;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),F+=1,T}function U(T){let S=[];return S.push(T.wrapS),S.push(T.wrapT),S.push(T.wrapR||0),S.push(T.magFilter),S.push(T.minFilter),S.push(T.anisotropy),S.push(T.internalFormat),S.push(T.format),S.push(T.type),S.push(T.generateMipmaps),S.push(T.premultiplyAlpha),S.push(T.flipY),S.push(T.unpackAlignment),S.push(T.colorSpace),S.join()}function H(T,S){let B=i.get(T);if(T.isVideoTexture&&Ce(T),T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version){let oe=T.image;if(oe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{fe(B,T,S);return}}t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+S)}function $(T,S){let B=i.get(T);if(T.version>0&&B.__version!==T.version){fe(B,T,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+S)}function J(T,S){let B=i.get(T);if(T.version>0&&B.__version!==T.version){fe(B,T,S);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+S)}function j(T,S){let B=i.get(T);if(T.version>0&&B.__version!==T.version){Te(B,T,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+S)}let ne={[_r]:n.REPEAT,[Dn]:n.CLAMP_TO_EDGE,[yl]:n.MIRRORED_REPEAT},ie={[cn]:n.NEAREST,[Zc]:n.NEAREST_MIPMAP_NEAREST,[Da]:n.NEAREST_MIPMAP_LINEAR,[hn]:n.LINEAR,[Df]:n.LINEAR_MIPMAP_NEAREST,[yr]:n.LINEAR_MIPMAP_LINEAR},ue={[Wf]:n.NEVER,[Jf]:n.ALWAYS,[Xf]:n.LESS,[Bu]:n.LEQUAL,[qf]:n.EQUAL,[$f]:n.GEQUAL,[Yf]:n.GREATER,[Zf]:n.NOTEQUAL};function V(T,S,B){if(B?(n.texParameteri(T,n.TEXTURE_WRAP_S,ne[S.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,ne[S.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,ne[S.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,ie[S.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,ie[S.minFilter])):(n.texParameteri(T,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(T,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(S.wrapS!==Dn||S.wrapT!==Dn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(T,n.TEXTURE_MAG_FILTER,w(S.magFilter)),n.texParameteri(T,n.TEXTURE_MIN_FILTER,w(S.minFilter)),S.minFilter!==cn&&S.minFilter!==hn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),S.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,ue[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let oe=e.get("EXT_texture_filter_anisotropic");if(S.magFilter===cn||S.minFilter!==Da&&S.minFilter!==yr||S.type===xi&&e.has("OES_texture_float_linear")===!1||a===!1&&S.type===ri&&e.has("OES_texture_half_float_linear")===!1)return;(S.anisotropy>1||i.get(S).__currentAnisotropy)&&(n.texParameterf(T,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy)}}function ee(T,S){let B=!1;T.__webglInit===void 0&&(T.__webglInit=!0,S.addEventListener("dispose",E));let oe=S.source,re=u.get(oe);re===void 0&&(re={},u.set(oe,re));let te=U(S);if(te!==T.__cacheKey){re[te]===void 0&&(re[te]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,B=!0),re[te].usedTimes++;let we=re[T.__cacheKey];we!==void 0&&(re[T.__cacheKey].usedTimes--,we.usedTimes===0&&M(S)),T.__cacheKey=te,T.__webglTexture=re[te].texture}return B}function fe(T,S,B){let oe=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(oe=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(oe=n.TEXTURE_3D);let re=ee(T,S),te=S.source;t.bindTexture(oe,T.__webglTexture,n.TEXTURE0+B);let we=i.get(te);if(te.version!==we.__version||re===!0){t.activeTexture(n.TEXTURE0+B);let de=ct.getPrimaries(ct.workingColorSpace),ve=S.colorSpace===Mn?null:ct.getPrimaries(S.colorSpace),Le=S.colorSpace===Mn||de===ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let He=m(S)&&p(S.image)===!1,ae=x(S.image,He,!1,s.maxTextureSize);ae=pe(S,ae);let it=p(ae)||a,Me=r.convert(S.format,S.colorSpace),Ue=r.convert(S.type),Re=b(S.internalFormat,Me,Ue,S.colorSpace,S.isVideoTexture);V(oe,S,it);let xe,Oe=S.mipmaps,ot=a&&S.isVideoTexture!==!0&&Re!==Nu,Pt=we.__version===void 0||re===!0,Ke=A(S,ae,it);if(S.isDepthTexture)Re=n.DEPTH_COMPONENT,a?S.type===xi?Re=n.DEPTH_COMPONENT32F:S.type===zn?Re=n.DEPTH_COMPONENT24:S.type===Hi?Re=n.DEPTH24_STENCIL8:Re=n.DEPTH_COMPONENT16:S.type===xi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===Wi&&Re===n.DEPTH_COMPONENT&&S.type!==hc&&S.type!==zn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=zn,Ue=r.convert(S.type)),S.format===Bs&&Re===n.DEPTH_COMPONENT&&(Re=n.DEPTH_STENCIL,S.type!==Hi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=Hi,Ue=r.convert(S.type))),Pt&&(ot?t.texStorage2D(n.TEXTURE_2D,1,Re,ae.width,ae.height):t.texImage2D(n.TEXTURE_2D,0,Re,ae.width,ae.height,0,Me,Ue,null));else if(S.isDataTexture)if(Oe.length>0&&it){ot&&Pt&&t.texStorage2D(n.TEXTURE_2D,Ke,Re,Oe[0].width,Oe[0].height);for(let ce=0,N=Oe.length;ce<N;ce++)xe=Oe[ce],ot?t.texSubImage2D(n.TEXTURE_2D,ce,0,0,xe.width,xe.height,Me,Ue,xe.data):t.texImage2D(n.TEXTURE_2D,ce,Re,xe.width,xe.height,0,Me,Ue,xe.data);S.generateMipmaps=!1}else ot?(Pt&&t.texStorage2D(n.TEXTURE_2D,Ke,Re,ae.width,ae.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,ae.width,ae.height,Me,Ue,ae.data)):t.texImage2D(n.TEXTURE_2D,0,Re,ae.width,ae.height,0,Me,Ue,ae.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ot&&Pt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ke,Re,Oe[0].width,Oe[0].height,ae.depth);for(let ce=0,N=Oe.length;ce<N;ce++)xe=Oe[ce],S.format!==Un?Me!==null?ot?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,xe.width,xe.height,ae.depth,Me,xe.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,Re,xe.width,xe.height,ae.depth,0,xe.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,xe.width,xe.height,ae.depth,Me,Ue,xe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,Re,xe.width,xe.height,ae.depth,0,Me,Ue,xe.data)}else{ot&&Pt&&t.texStorage2D(n.TEXTURE_2D,Ke,Re,Oe[0].width,Oe[0].height);for(let ce=0,N=Oe.length;ce<N;ce++)xe=Oe[ce],S.format!==Un?Me!==null?ot?t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,xe.width,xe.height,Me,xe.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,Re,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?t.texSubImage2D(n.TEXTURE_2D,ce,0,0,xe.width,xe.height,Me,Ue,xe.data):t.texImage2D(n.TEXTURE_2D,ce,Re,xe.width,xe.height,0,Me,Ue,xe.data)}else if(S.isDataArrayTexture)ot?(Pt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ke,Re,ae.width,ae.height,ae.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Me,Ue,ae.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,Re,ae.width,ae.height,ae.depth,0,Me,Ue,ae.data);else if(S.isData3DTexture)ot?(Pt&&t.texStorage3D(n.TEXTURE_3D,Ke,Re,ae.width,ae.height,ae.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Me,Ue,ae.data)):t.texImage3D(n.TEXTURE_3D,0,Re,ae.width,ae.height,ae.depth,0,Me,Ue,ae.data);else if(S.isFramebufferTexture){if(Pt)if(ot)t.texStorage2D(n.TEXTURE_2D,Ke,Re,ae.width,ae.height);else{let ce=ae.width,N=ae.height;for(let me=0;me<Ke;me++)t.texImage2D(n.TEXTURE_2D,me,Re,ce,N,0,Me,Ue,null),ce>>=1,N>>=1}}else if(Oe.length>0&&it){ot&&Pt&&t.texStorage2D(n.TEXTURE_2D,Ke,Re,Oe[0].width,Oe[0].height);for(let ce=0,N=Oe.length;ce<N;ce++)xe=Oe[ce],ot?t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Me,Ue,xe):t.texImage2D(n.TEXTURE_2D,ce,Re,Me,Ue,xe);S.generateMipmaps=!1}else ot?(Pt&&t.texStorage2D(n.TEXTURE_2D,Ke,Re,ae.width,ae.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,Me,Ue,ae)):t.texImage2D(n.TEXTURE_2D,0,Re,Me,Ue,ae);y(S,it)&&v(oe),we.__version=te.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function Te(T,S,B){if(S.image.length!==6)return;let oe=ee(T,S),re=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+B);let te=i.get(re);if(re.version!==te.__version||oe===!0){t.activeTexture(n.TEXTURE0+B);let we=ct.getPrimaries(ct.workingColorSpace),de=S.colorSpace===Mn?null:ct.getPrimaries(S.colorSpace),ve=S.colorSpace===Mn||we===de?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let Le=S.isCompressedTexture||S.image[0].isCompressedTexture,He=S.image[0]&&S.image[0].isDataTexture,ae=[];for(let ce=0;ce<6;ce++)!Le&&!He?ae[ce]=x(S.image[ce],!1,!0,s.maxCubemapSize):ae[ce]=He?S.image[ce].image:S.image[ce],ae[ce]=pe(S,ae[ce]);let it=ae[0],Me=p(it)||a,Ue=r.convert(S.format,S.colorSpace),Re=r.convert(S.type),xe=b(S.internalFormat,Ue,Re,S.colorSpace),Oe=a&&S.isVideoTexture!==!0,ot=te.__version===void 0||oe===!0,Pt=A(S,it,Me);V(n.TEXTURE_CUBE_MAP,S,Me);let Ke;if(Le){Oe&&ot&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Pt,xe,it.width,it.height);for(let ce=0;ce<6;ce++){Ke=ae[ce].mipmaps;for(let N=0;N<Ke.length;N++){let me=Ke[N];S.format!==Un?Ue!==null?Oe?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,N,0,0,me.width,me.height,Ue,me.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,N,xe,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,N,0,0,me.width,me.height,Ue,Re,me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,N,xe,me.width,me.height,0,Ue,Re,me.data)}}}else{Ke=S.mipmaps,Oe&&ot&&(Ke.length>0&&Pt++,t.texStorage2D(n.TEXTURE_CUBE_MAP,Pt,xe,ae[0].width,ae[0].height));for(let ce=0;ce<6;ce++)if(He){Oe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,ae[ce].width,ae[ce].height,Ue,Re,ae[ce].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,xe,ae[ce].width,ae[ce].height,0,Ue,Re,ae[ce].data);for(let N=0;N<Ke.length;N++){let ge=Ke[N].image[ce].image;Oe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,N+1,0,0,ge.width,ge.height,Ue,Re,ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,N+1,xe,ge.width,ge.height,0,Ue,Re,ge.data)}}else{Oe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Ue,Re,ae[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,xe,Ue,Re,ae[ce]);for(let N=0;N<Ke.length;N++){let me=Ke[N];Oe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,N+1,0,0,Ue,Re,me.image[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,N+1,xe,Ue,Re,me.image[ce])}}}y(S,Me)&&v(n.TEXTURE_CUBE_MAP),te.__version=re.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function _e(T,S,B,oe,re,te){let we=r.convert(B.format,B.colorSpace),de=r.convert(B.type),ve=b(B.internalFormat,we,de,B.colorSpace);if(!i.get(S).__hasExternalTextures){let He=Math.max(1,S.width>>te),ae=Math.max(1,S.height>>te);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,te,ve,He,ae,S.depth,0,we,de,null):t.texImage2D(re,te,ve,He,ae,0,we,de,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),Q(S)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,re,i.get(B).__webglTexture,0,Z(S)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,oe,re,i.get(B).__webglTexture,te),t.bindFramebuffer(n.FRAMEBUFFER,null)}function De(T,S,B){if(n.bindRenderbuffer(n.RENDERBUFFER,T),S.depthBuffer&&!S.stencilBuffer){let oe=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(B||Q(S)){let re=S.depthTexture;re&&re.isDepthTexture&&(re.type===xi?oe=n.DEPTH_COMPONENT32F:re.type===zn&&(oe=n.DEPTH_COMPONENT24));let te=Z(S);Q(S)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,te,oe,S.width,S.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,te,oe,S.width,S.height)}else n.renderbufferStorage(n.RENDERBUFFER,oe,S.width,S.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,T)}else if(S.depthBuffer&&S.stencilBuffer){let oe=Z(S);B&&Q(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,n.DEPTH24_STENCIL8,S.width,S.height):Q(S)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,oe,n.DEPTH24_STENCIL8,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,T)}else{let oe=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let re=0;re<oe.length;re++){let te=oe[re],we=r.convert(te.format,te.colorSpace),de=r.convert(te.type),ve=b(te.internalFormat,we,de,te.colorSpace),Le=Z(S);B&&Q(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Le,ve,S.width,S.height):Q(S)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Le,ve,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ve,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ke(T,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),H(S.depthTexture,0);let oe=i.get(S.depthTexture).__webglTexture,re=Z(S);if(S.depthTexture.format===Wi)Q(S)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0);else if(S.depthTexture.format===Bs)Q(S)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function Ee(T){let S=i.get(T),B=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!S.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");ke(S.__webglFramebuffer,T)}else if(B){S.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[oe]),S.__webglDepthbuffer[oe]=n.createRenderbuffer(),De(S.__webglDepthbuffer[oe],T,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=n.createRenderbuffer(),De(S.__webglDepthbuffer,T,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function O(T,S,B){let oe=i.get(T);S!==void 0&&_e(oe.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&Ee(T)}function R(T){let S=T.texture,B=i.get(T),oe=i.get(S);T.addEventListener("dispose",D),T.isWebGLMultipleRenderTargets!==!0&&(oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture()),oe.__version=S.version,o.memory.textures++);let re=T.isWebGLCubeRenderTarget===!0,te=T.isWebGLMultipleRenderTargets===!0,we=p(T)||a;if(re){B.__webglFramebuffer=[];for(let de=0;de<6;de++)if(a&&S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer[de]=[];for(let ve=0;ve<S.mipmaps.length;ve++)B.__webglFramebuffer[de][ve]=n.createFramebuffer()}else B.__webglFramebuffer[de]=n.createFramebuffer()}else{if(a&&S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer=[];for(let de=0;de<S.mipmaps.length;de++)B.__webglFramebuffer[de]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(te)if(s.drawBuffers){let de=T.texture;for(let ve=0,Le=de.length;ve<Le;ve++){let He=i.get(de[ve]);He.__webglTexture===void 0&&(He.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&T.samples>0&&Q(T)===!1){let de=te?S:[S];B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ve=0;ve<de.length;ve++){let Le=de[ve];B.__webglColorRenderbuffer[ve]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[ve]);let He=r.convert(Le.format,Le.colorSpace),ae=r.convert(Le.type),it=b(Le.internalFormat,He,ae,Le.colorSpace,T.isXRRenderTarget===!0),Me=Z(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Me,it,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,B.__webglColorRenderbuffer[ve])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),De(B.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(re){t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture),V(n.TEXTURE_CUBE_MAP,S,we);for(let de=0;de<6;de++)if(a&&S.mipmaps&&S.mipmaps.length>0)for(let ve=0;ve<S.mipmaps.length;ve++)_e(B.__webglFramebuffer[de][ve],T,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,ve);else _e(B.__webglFramebuffer[de],T,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);y(S,we)&&v(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(te){let de=T.texture;for(let ve=0,Le=de.length;ve<Le;ve++){let He=de[ve],ae=i.get(He);t.bindTexture(n.TEXTURE_2D,ae.__webglTexture),V(n.TEXTURE_2D,He,we),_e(B.__webglFramebuffer,T,He,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,0),y(He,we)&&v(n.TEXTURE_2D)}t.unbindTexture()}else{let de=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(a?de=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(de,oe.__webglTexture),V(de,S,we),a&&S.mipmaps&&S.mipmaps.length>0)for(let ve=0;ve<S.mipmaps.length;ve++)_e(B.__webglFramebuffer[ve],T,S,n.COLOR_ATTACHMENT0,de,ve);else _e(B.__webglFramebuffer,T,S,n.COLOR_ATTACHMENT0,de,0);y(S,we)&&v(de),t.unbindTexture()}T.depthBuffer&&Ee(T)}function Y(T){let S=p(T)||a,B=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let oe=0,re=B.length;oe<re;oe++){let te=B[oe];if(y(te,S)){let we=T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,de=i.get(te).__webglTexture;t.bindTexture(we,de),v(we),t.unbindTexture()}}}function G(T){if(a&&T.samples>0&&Q(T)===!1){let S=T.isWebGLMultipleRenderTargets?T.texture:[T.texture],B=T.width,oe=T.height,re=n.COLOR_BUFFER_BIT,te=[],we=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=i.get(T),ve=T.isWebGLMultipleRenderTargets===!0;if(ve)for(let Le=0;Le<S.length;Le++)t.bindFramebuffer(n.FRAMEBUFFER,de.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,de.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let Le=0;Le<S.length;Le++){te.push(n.COLOR_ATTACHMENT0+Le),T.depthBuffer&&te.push(we);let He=de.__ignoreDepthValues!==void 0?de.__ignoreDepthValues:!1;if(He===!1&&(T.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),ve&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,de.__webglColorRenderbuffer[Le]),He===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[we]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[we])),ve){let ae=i.get(S[Le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ae,0)}n.blitFramebuffer(0,0,B,oe,0,0,B,oe,re,n.NEAREST),h&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,te)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ve)for(let Le=0;Le<S.length;Le++){t.bindFramebuffer(n.FRAMEBUFFER,de.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,de.__webglColorRenderbuffer[Le]);let He=i.get(S[Le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,de.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,He,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}}function Z(T){return Math.min(s.maxSamples,T.samples)}function Q(T){let S=i.get(T);return a&&T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ce(T){let S=o.render.frame;c.get(T)!==S&&(c.set(T,S),T.update())}function pe(T,S){let B=T.colorSpace,oe=T.format,re=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===bl||B!==oi&&B!==Mn&&(ct.getTransfer(B)===bt?a===!1?e.has("EXT_sRGB")===!0&&oe===Un?(T.format=bl,T.minFilter=hn,T.generateMipmaps=!1):S=Vo.sRGBToLinear(S):(oe!==Un||re!==_i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),S}this.allocateTextureUnit=P,this.resetTextureUnits=k,this.setTexture2D=H,this.setTexture2DArray=$,this.setTexture3D=J,this.setTextureCube=j,this.rebindTextures=O,this.setupRenderTarget=R,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=G,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Q}function zx(n,e,t){let i=t.isWebGL2;function s(r,o=Mn){let a,l=ct.getTransfer(o);if(r===_i)return n.UNSIGNED_BYTE;if(r===Pu)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Iu)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Uf)return n.BYTE;if(r===Nf)return n.SHORT;if(r===hc)return n.UNSIGNED_SHORT;if(r===Ru)return n.INT;if(r===zn)return n.UNSIGNED_INT;if(r===xi)return n.FLOAT;if(r===ri)return i?n.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Ff)return n.ALPHA;if(r===Un)return n.RGBA;if(r===Of)return n.LUMINANCE;if(r===Bf)return n.LUMINANCE_ALPHA;if(r===Wi)return n.DEPTH_COMPONENT;if(r===Bs)return n.DEPTH_STENCIL;if(r===bl)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===zf)return n.RED;if(r===Lu)return n.RED_INTEGER;if(r===kf)return n.RG;if(r===Du)return n.RG_INTEGER;if(r===Uu)return n.RGBA_INTEGER;if(r===Ua||r===Na||r===Fa||r===Oa)if(l===bt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Ua)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Na)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Fa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Oa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Ua)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Na)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Fa)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Oa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===$c||r===Jc||r===Kc||r===jc)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===$c)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Jc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Kc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===jc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Nu)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Qc||r===eh)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Qc)return l===bt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===eh)return l===bt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===th||r===nh||r===ih||r===sh||r===rh||r===oh||r===ah||r===lh||r===ch||r===hh||r===uh||r===dh||r===fh||r===ph)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===th)return l===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===nh)return l===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===ih)return l===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===sh)return l===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===rh)return l===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===oh)return l===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===ah)return l===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===lh)return l===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===ch)return l===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===hh)return l===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===uh)return l===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===dh)return l===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===fh)return l===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===ph)return l===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ba||r===mh||r===gh)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===Ba)return l===bt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===mh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===gh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Gf||r===xh||r===vh||r===_h)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===Ba)return a.COMPRESSED_RED_RGTC1_EXT;if(r===xh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===vh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===_h)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Hi?i?n.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var Nl=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ze=class extends Ft{constructor(){super(),this.isGroup=!0,this.type="Group"}},kx={type:"move"},mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,i),m=this._getHandJoint(h,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let c=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],u=c.position.distanceTo(d.position),f=.02,g=.005;h.inputState.pinching&&u>f+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&u<=f-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(kx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ze;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Fl=class extends Mi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,h=null,c=null,d=null,u=null,f=null,g=null,x=t.getContextAttributes(),p=null,m=null,y=[],v=[],b=new se,A=null,w=new qt;w.layers.enable(1),w.viewport=new Dt;let E=new qt;E.layers.enable(2),E.viewport=new Dt;let D=[w,E],_=new Nl;_.layers.enable(1),_.layers.enable(2);let M=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let ee=y[V];return ee===void 0&&(ee=new mr,y[V]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(V){let ee=y[V];return ee===void 0&&(ee=new mr,y[V]=ee),ee.getGripSpace()},this.getHand=function(V){let ee=y[V];return ee===void 0&&(ee=new mr,y[V]=ee),ee.getHandSpace()};function F(V){let ee=v.indexOf(V.inputSource);if(ee===-1)return;let fe=y[ee];fe!==void 0&&(fe.update(V.inputSource,V.frame,h||o),fe.dispatchEvent({type:V.type,data:V.inputSource}))}function k(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",P);for(let V=0;V<y.length;V++){let ee=v[V];ee!==null&&(v[V]=null,y[V].disconnect(ee))}M=null,L=null,e.setRenderTarget(p),f=null,u=null,d=null,s=null,m=null,ue.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(V){h=V},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",k),s.addEventListener("inputsourceschange",P),x.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(b),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let ee={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ee),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),m=new xn(f.framebufferWidth,f.framebufferHeight,{format:Un,type:_i,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let ee=null,fe=null,Te=null;x.depth&&(Te=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=x.stencil?Bs:Wi,fe=x.stencil?Hi:zn);let _e={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};d=new XRWebGLBinding(s,t),u=d.createProjectionLayer(_e),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),m=new xn(u.textureWidth,u.textureHeight,{format:Un,type:_i,depthTexture:new Hs(u.textureWidth,u.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let De=e.properties.get(m);De.__ignoreDepthValues=u.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),ue.setContext(s),ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function P(V){for(let ee=0;ee<V.removed.length;ee++){let fe=V.removed[ee],Te=v.indexOf(fe);Te>=0&&(v[Te]=null,y[Te].disconnect(fe))}for(let ee=0;ee<V.added.length;ee++){let fe=V.added[ee],Te=v.indexOf(fe);if(Te===-1){for(let De=0;De<y.length;De++)if(De>=v.length){v.push(fe),Te=De;break}else if(v[De]===null){v[De]=fe,Te=De;break}if(Te===-1)break}let _e=y[Te];_e&&_e.connect(fe)}}let U=new I,H=new I;function $(V,ee,fe){U.setFromMatrixPosition(ee.matrixWorld),H.setFromMatrixPosition(fe.matrixWorld);let Te=U.distanceTo(H),_e=ee.projectionMatrix.elements,De=fe.projectionMatrix.elements,ke=_e[14]/(_e[10]-1),Ee=_e[14]/(_e[10]+1),O=(_e[9]+1)/_e[5],R=(_e[9]-1)/_e[5],Y=(_e[8]-1)/_e[0],G=(De[8]+1)/De[0],Z=ke*Y,Q=ke*G,Ce=Te/(-Y+G),pe=Ce*-Y;ee.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(pe),V.translateZ(Ce),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert();let T=ke+Ce,S=Ee+Ce,B=Z-pe,oe=Q+(Te-pe),re=O*Ee/S*T,te=R*Ee/S*T;V.projectionMatrix.makePerspective(B,oe,re,te,T,S),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}function J(V,ee){ee===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(ee.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;_.near=E.near=w.near=V.near,_.far=E.far=w.far=V.far,(M!==_.near||L!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),M=_.near,L=_.far);let ee=V.parent,fe=_.cameras;J(_,ee);for(let Te=0;Te<fe.length;Te++)J(fe[Te],ee);fe.length===2?$(_,w,E):_.projectionMatrix.copy(w.projectionMatrix),j(V,_,ee)};function j(V,ee,fe){fe===null?V.matrix.copy(ee.matrixWorld):(V.matrix.copy(fe.matrixWorld),V.matrix.invert(),V.matrix.multiply(ee.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(ee.projectionMatrix),V.projectionMatrixInverse.copy(ee.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=ko*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(V){l=V,u!==null&&(u.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)};let ne=null;function ie(V,ee){if(c=ee.getViewerPose(h||o),g=ee,c!==null){let fe=c.views;f!==null&&(e.setRenderTargetFramebuffer(m,f.framebuffer),e.setRenderTarget(m));let Te=!1;fe.length!==_.cameras.length&&(_.cameras.length=0,Te=!0);for(let _e=0;_e<fe.length;_e++){let De=fe[_e],ke=null;if(f!==null)ke=f.getViewport(De);else{let O=d.getViewSubImage(u,De);ke=O.viewport,_e===0&&(e.setRenderTargetTextures(m,O.colorTexture,u.ignoreDepthValues?void 0:O.depthStencilTexture),e.setRenderTarget(m))}let Ee=D[_e];Ee===void 0&&(Ee=new qt,Ee.layers.enable(_e),Ee.viewport=new Dt,D[_e]=Ee),Ee.matrix.fromArray(De.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray(De.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(ke.x,ke.y,ke.width,ke.height),_e===0&&(_.matrix.copy(Ee.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),Te===!0&&_.cameras.push(Ee)}}for(let fe=0;fe<y.length;fe++){let Te=v[fe],_e=y[fe];Te!==null&&_e!==void 0&&_e.update(Te,ee,h||o)}ne&&ne(V,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),g=null}let ue=new Vu;ue.setAnimationLoop(ie),this.setAnimationLoop=function(V){ne=V},this.dispose=function(){}}};function Gx(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Gu(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,y,v,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),c(p,m)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,b)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,y,v):m.isSpriteMaterial?h(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===nn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===nn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=e.get(m).envMap;if(y&&(p.envMap.value=y,p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap){p.lightMap.value=m.lightMap;let v=n._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=m.lightMapIntensity*v,t(m.lightMap,p.lightMapTransform)}m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,v){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=v*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),e.get(m).envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===nn&&p.clearcoatNormalScale.value.negate())),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let y=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Vx(n,e,t,i){let s={},r={},o=[],a=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(y,v){let b=v.program;i.uniformBlockBinding(y,b)}function h(y,v){let b=s[y.id];b===void 0&&(g(y),b=c(y),s[y.id]=b,y.addEventListener("dispose",p));let A=v.program;i.updateUBOMapping(y,A);let w=e.render.frame;r[y.id]!==w&&(u(y),r[y.id]=w)}function c(y){let v=d();y.__bindingPointIndex=v;let b=n.createBuffer(),A=y.__size,w=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,A,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,b),b}function d(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let v=s[y.id],b=y.uniforms,A=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let w=0,E=b.length;w<E;w++){let D=Array.isArray(b[w])?b[w]:[b[w]];for(let _=0,M=D.length;_<M;_++){let L=D[_];if(f(L,w,_,A)===!0){let F=L.__offset,k=Array.isArray(L.value)?L.value:[L.value],P=0;for(let U=0;U<k.length;U++){let H=k[U],$=x(H);typeof H=="number"||typeof H=="boolean"?(L.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,F+P,L.__data)):H.isMatrix3?(L.__data[0]=H.elements[0],L.__data[1]=H.elements[1],L.__data[2]=H.elements[2],L.__data[3]=0,L.__data[4]=H.elements[3],L.__data[5]=H.elements[4],L.__data[6]=H.elements[5],L.__data[7]=0,L.__data[8]=H.elements[6],L.__data[9]=H.elements[7],L.__data[10]=H.elements[8],L.__data[11]=0):(H.toArray(L.__data,P),P+=$.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(y,v,b,A){let w=y.value,E=v+"_"+b;if(A[E]===void 0)return typeof w=="number"||typeof w=="boolean"?A[E]=w:A[E]=w.clone(),!0;{let D=A[E];if(typeof w=="number"||typeof w=="boolean"){if(D!==w)return A[E]=w,!0}else if(D.equals(w)===!1)return D.copy(w),!0}return!1}function g(y){let v=y.uniforms,b=0,A=16;for(let E=0,D=v.length;E<D;E++){let _=Array.isArray(v[E])?v[E]:[v[E]];for(let M=0,L=_.length;M<L;M++){let F=_[M],k=Array.isArray(F.value)?F.value:[F.value];for(let P=0,U=k.length;P<U;P++){let H=k[P],$=x(H),J=b%A;J!==0&&A-J<$.boundary&&(b+=A-J),F.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=b,b+=$.storage}}}let w=b%A;return w>0&&(b+=A-w),y.__size=b,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function p(y){let v=y.target;v.removeEventListener("dispose",p);let b=o.indexOf(v.__bindingPointIndex);o.splice(b,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:h,dispose:m}}var wr=class{constructor(e={}){let{canvas:t=jf(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let u;i!==null?u=i.getContextAttributes().alpha:u=o;let f=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,m=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ct,this._useLegacyLights=!1,this.toneMapping=vi,this.toneMappingExposure=1;let v=this,b=!1,A=0,w=0,E=null,D=-1,_=null,M=new Dt,L=new Dt,F=null,k=new Ae(0),P=0,U=t.width,H=t.height,$=1,J=null,j=null,ne=new Dt(0,0,U,H),ie=new Dt(0,0,U,H),ue=!1,V=new br,ee=!1,fe=!1,Te=null,_e=new Ve,De=new se,ke=new I,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function O(){return E===null?$:1}let R=i;function Y(C,z){for(let X=0;X<C.length;X++){let q=C[X],W=t.getContext(q,z);if(W!==null)return W}return null}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",N,!1),t.addEventListener("webglcontextcreationerror",me,!1),R===null){let z=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&z.shift(),R=Y(z,C),R===null)throw Y(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&R instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),R.getShaderPrecisionFormat===void 0&&(R.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let G,Z,Q,Ce,pe,T,S,B,oe,re,te,we,de,ve,Le,He,ae,it,Me,Ue,Re,xe,Oe,ot;function Pt(){G=new ag(R),Z=new tg(R,G,e),G.init(Z),xe=new zx(R,G,Z),Q=new Ox(R,G,Z),Ce=new hg(R),pe=new Tx,T=new Bx(R,G,Q,pe,Z,xe,Ce),S=new ig(v),B=new og(v),oe=new vp(R,Z),Oe=new Q0(R,G,oe,Z),re=new lg(R,oe,Ce,Oe),te=new pg(R,re,oe,Ce),Me=new fg(R,Z,T),He=new ng(pe),we=new wx(v,S,B,G,Z,Oe,He),de=new Gx(v,pe),ve=new Ax,Le=new Dx(G,Z),it=new j0(v,S,B,Q,te,u,l),ae=new Fx(v,te,Z),ot=new Vx(R,Ce,Z,Q),Ue=new eg(R,G,Ce,Z),Re=new cg(R,G,Ce,Z),Ce.programs=we.programs,v.capabilities=Z,v.extensions=G,v.properties=pe,v.renderLists=ve,v.shadowMap=ae,v.state=Q,v.info=Ce}Pt();let Ke=new Fl(v,R);this.xr=Ke,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let C=G.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=G.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(C){C!==void 0&&($=C,this.setSize(U,H,!1))},this.getSize=function(C){return C.set(U,H)},this.setSize=function(C,z,X=!0){if(Ke.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=C,H=z,t.width=Math.floor(C*$),t.height=Math.floor(z*$),X===!0&&(t.style.width=C+"px",t.style.height=z+"px"),this.setViewport(0,0,C,z)},this.getDrawingBufferSize=function(C){return C.set(U*$,H*$).floor()},this.setDrawingBufferSize=function(C,z,X){U=C,H=z,$=X,t.width=Math.floor(C*X),t.height=Math.floor(z*X),this.setViewport(0,0,C,z)},this.getCurrentViewport=function(C){return C.copy(M)},this.getViewport=function(C){return C.copy(ne)},this.setViewport=function(C,z,X,q){C.isVector4?ne.set(C.x,C.y,C.z,C.w):ne.set(C,z,X,q),Q.viewport(M.copy(ne).multiplyScalar($).floor())},this.getScissor=function(C){return C.copy(ie)},this.setScissor=function(C,z,X,q){C.isVector4?ie.set(C.x,C.y,C.z,C.w):ie.set(C,z,X,q),Q.scissor(L.copy(ie).multiplyScalar($).floor())},this.getScissorTest=function(){return ue},this.setScissorTest=function(C){Q.setScissorTest(ue=C)},this.setOpaqueSort=function(C){J=C},this.setTransparentSort=function(C){j=C},this.getClearColor=function(C){return C.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor.apply(it,arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha.apply(it,arguments)},this.clear=function(C=!0,z=!0,X=!0){let q=0;if(C){let W=!1;if(E!==null){let ye=E.texture.format;W=ye===Uu||ye===Du||ye===Lu}if(W){let ye=E.texture.type,Ie=ye===_i||ye===zn||ye===hc||ye===Hi||ye===Pu||ye===Iu,Be=it.getClearColor(),Ge=it.getClearAlpha(),$e=Be.r,Xe=Be.g,Ye=Be.b;Ie?(f[0]=$e,f[1]=Xe,f[2]=Ye,f[3]=Ge,R.clearBufferuiv(R.COLOR,0,f)):(g[0]=$e,g[1]=Xe,g[2]=Ye,g[3]=Ge,R.clearBufferiv(R.COLOR,0,g))}else q|=R.COLOR_BUFFER_BIT}z&&(q|=R.DEPTH_BUFFER_BIT),X&&(q|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",N,!1),t.removeEventListener("webglcontextcreationerror",me,!1),ve.dispose(),Le.dispose(),pe.dispose(),S.dispose(),B.dispose(),te.dispose(),Oe.dispose(),ot.dispose(),we.dispose(),Ke.dispose(),Ke.removeEventListener("sessionstart",rn),Ke.removeEventListener("sessionend",_t),Te&&(Te.dispose(),Te=null),on.stop()};function ce(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function N(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let C=Ce.autoReset,z=ae.enabled,X=ae.autoUpdate,q=ae.needsUpdate,W=ae.type;Pt(),Ce.autoReset=C,ae.enabled=z,ae.autoUpdate=X,ae.needsUpdate=q,ae.type=W}function me(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ge(C){let z=C.target;z.removeEventListener("dispose",ge),ze(z)}function ze(C){Ne(C),pe.remove(C)}function Ne(C){let z=pe.get(C).programs;z!==void 0&&(z.forEach(function(X){we.releaseProgram(X)}),C.isShaderMaterial&&we.releaseShaderCache(C))}this.renderBufferDirect=function(C,z,X,q,W,ye){z===null&&(z=Ee);let Ie=W.isMesh&&W.matrixWorld.determinant()<0,Be=jd(C,z,X,q,W);Q.setMaterial(q,Ie);let Ge=X.index,$e=1;if(q.wireframe===!0){if(Ge=re.getWireframeAttribute(X),Ge===void 0)return;$e=2}let Xe=X.drawRange,Ye=X.attributes.position,Lt=Xe.start*$e,pn=(Xe.start+Xe.count)*$e;ye!==null&&(Lt=Math.max(Lt,ye.start*$e),pn=Math.min(pn,(ye.start+ye.count)*$e)),Ge!==null?(Lt=Math.max(Lt,0),pn=Math.min(pn,Ge.count)):Ye!=null&&(Lt=Math.max(Lt,0),pn=Math.min(pn,Ye.count));let Ht=pn-Lt;if(Ht<0||Ht===1/0)return;Oe.setup(W,q,Be,X,Ge);let Zn,At=Ue;if(Ge!==null&&(Zn=oe.get(Ge),At=Re,At.setIndex(Zn)),W.isMesh)q.wireframe===!0?(Q.setLineWidth(q.wireframeLinewidth*O()),At.setMode(R.LINES)):At.setMode(R.TRIANGLES);else if(W.isLine){let je=q.linewidth;je===void 0&&(je=1),Q.setLineWidth(je*O()),W.isLineSegments?At.setMode(R.LINES):W.isLineLoop?At.setMode(R.LINE_LOOP):At.setMode(R.LINE_STRIP)}else W.isPoints?At.setMode(R.POINTS):W.isSprite&&At.setMode(R.TRIANGLES);if(W.isBatchedMesh)At.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else if(W.isInstancedMesh)At.renderInstances(Lt,Ht,W.count);else if(X.isInstancedBufferGeometry){let je=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ra=Math.min(X.instanceCount,je);At.renderInstances(Lt,Ht,Ra)}else At.render(Lt,Ht)};function xt(C,z,X){C.transparent===!0&&C.side===ht&&C.forceSinglePass===!1?(C.side=nn,C.needsUpdate=!0,jr(C,z,X),C.side=yi,C.needsUpdate=!0,jr(C,z,X),C.side=ht):jr(C,z,X)}this.compile=function(C,z,X=null){X===null&&(X=C),p=Le.get(X),p.init(),y.push(p),X.traverseVisible(function(W){W.isLight&&W.layers.test(z.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),C!==X&&C.traverseVisible(function(W){W.isLight&&W.layers.test(z.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights(v._useLegacyLights);let q=new Set;return C.traverse(function(W){let ye=W.material;if(ye)if(Array.isArray(ye))for(let Ie=0;Ie<ye.length;Ie++){let Be=ye[Ie];xt(Be,X,W),q.add(Be)}else xt(ye,X,W),q.add(ye)}),y.pop(),p=null,q},this.compileAsync=function(C,z,X=null){let q=this.compile(C,z,X);return new Promise(W=>{function ye(){if(q.forEach(function(Ie){pe.get(Ie).currentProgram.isReady()&&q.delete(Ie)}),q.size===0){W(C);return}setTimeout(ye,10)}G.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let vt=null;function Vt(C){vt&&vt(C)}function rn(){on.stop()}function _t(){on.start()}let on=new Vu;on.setAnimationLoop(Vt),typeof self<"u"&&on.setContext(self),this.setAnimationLoop=function(C){vt=C,Ke.setAnimationLoop(C),C===null?on.stop():on.start()},Ke.addEventListener("sessionstart",rn),Ke.addEventListener("sessionend",_t),this.render=function(C,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Ke.enabled===!0&&Ke.isPresenting===!0&&(Ke.cameraAutoUpdate===!0&&Ke.updateCamera(z),z=Ke.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,z,E),p=Le.get(C,y.length),p.init(),y.push(p),_e.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),V.setFromProjectionMatrix(_e),fe=this.localClippingEnabled,ee=He.init(this.clippingPlanes,fe),x=ve.get(C,m.length),x.init(),m.push(x),On(C,z,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(J,j),this.info.render.frame++,ee===!0&&He.beginShadows();let X=p.state.shadowsArray;if(ae.render(X,C,z),ee===!0&&He.endShadows(),this.info.autoReset===!0&&this.info.reset(),it.render(x,C),p.setupLights(v._useLegacyLights),z.isArrayCamera){let q=z.cameras;for(let W=0,ye=q.length;W<ye;W++){let Ie=q[W];Oc(x,C,Ie,Ie.viewport)}}else Oc(x,C,z);E!==null&&(T.updateMultisampleRenderTarget(E),T.updateRenderTargetMipmap(E)),C.isScene===!0&&C.onAfterRender(v,C,z),Oe.resetDefaultState(),D=-1,_=null,y.pop(),y.length>0?p=y[y.length-1]:p=null,m.pop(),m.length>0?x=m[m.length-1]:x=null};function On(C,z,X,q){if(C.visible===!1)return;if(C.layers.test(z.layers)){if(C.isGroup)X=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(z);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||V.intersectsSprite(C)){q&&ke.setFromMatrixPosition(C.matrixWorld).applyMatrix4(_e);let Ie=te.update(C),Be=C.material;Be.visible&&x.push(C,Ie,Be,X,ke.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||V.intersectsObject(C))){let Ie=te.update(C),Be=C.material;if(q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ke.copy(C.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),ke.copy(Ie.boundingSphere.center)),ke.applyMatrix4(C.matrixWorld).applyMatrix4(_e)),Array.isArray(Be)){let Ge=Ie.groups;for(let $e=0,Xe=Ge.length;$e<Xe;$e++){let Ye=Ge[$e],Lt=Be[Ye.materialIndex];Lt&&Lt.visible&&x.push(C,Ie,Lt,X,ke.z,Ye)}}else Be.visible&&x.push(C,Ie,Be,X,ke.z,null)}}let ye=C.children;for(let Ie=0,Be=ye.length;Ie<Be;Ie++)On(ye[Ie],z,X,q)}function Oc(C,z,X,q){let W=C.opaque,ye=C.transmissive,Ie=C.transparent;p.setupLightsView(X),ee===!0&&He.setGlobalState(v.clippingPlanes,X),ye.length>0&&Kd(W,ye,z,X),q&&Q.viewport(M.copy(q)),W.length>0&&Kr(W,z,X),ye.length>0&&Kr(ye,z,X),Ie.length>0&&Kr(Ie,z,X),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function Kd(C,z,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;let ye=Z.isWebGL2;Te===null&&(Te=new xn(1,1,{generateMipmaps:!0,type:G.has("EXT_color_buffer_half_float")?ri:_i,minFilter:yr,samples:ye?4:0})),v.getDrawingBufferSize(De),ye?Te.setSize(De.x,De.y):Te.setSize(Sl(De.x),Sl(De.y));let Ie=v.getRenderTarget();v.setRenderTarget(Te),v.getClearColor(k),P=v.getClearAlpha(),P<1&&v.setClearColor(16777215,.5),v.clear();let Be=v.toneMapping;v.toneMapping=vi,Kr(C,X,q),T.updateMultisampleRenderTarget(Te),T.updateRenderTargetMipmap(Te);let Ge=!1;for(let $e=0,Xe=z.length;$e<Xe;$e++){let Ye=z[$e],Lt=Ye.object,pn=Ye.geometry,Ht=Ye.material,Zn=Ye.group;if(Ht.side===ht&&Lt.layers.test(q.layers)){let At=Ht.side;Ht.side=nn,Ht.needsUpdate=!0,Bc(Lt,X,q,pn,Ht,Zn),Ht.side=At,Ht.needsUpdate=!0,Ge=!0}}Ge===!0&&(T.updateMultisampleRenderTarget(Te),T.updateRenderTargetMipmap(Te)),v.setRenderTarget(Ie),v.setClearColor(k,P),v.toneMapping=Be}function Kr(C,z,X){let q=z.isScene===!0?z.overrideMaterial:null;for(let W=0,ye=C.length;W<ye;W++){let Ie=C[W],Be=Ie.object,Ge=Ie.geometry,$e=q===null?Ie.material:q,Xe=Ie.group;Be.layers.test(X.layers)&&Bc(Be,z,X,Ge,$e,Xe)}}function Bc(C,z,X,q,W,ye){C.onBeforeRender(v,z,X,q,W,ye),C.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),W.onBeforeRender(v,z,X,q,C,ye),W.transparent===!0&&W.side===ht&&W.forceSinglePass===!1?(W.side=nn,W.needsUpdate=!0,v.renderBufferDirect(X,z,q,W,C,ye),W.side=yi,W.needsUpdate=!0,v.renderBufferDirect(X,z,q,W,C,ye),W.side=ht):v.renderBufferDirect(X,z,q,W,C,ye),C.onAfterRender(v,z,X,q,W,ye)}function jr(C,z,X){z.isScene!==!0&&(z=Ee);let q=pe.get(C),W=p.state.lights,ye=p.state.shadowsArray,Ie=W.state.version,Be=we.getParameters(C,W.state,ye,z,X),Ge=we.getProgramCacheKey(Be),$e=q.programs;q.environment=C.isMeshStandardMaterial?z.environment:null,q.fog=z.fog,q.envMap=(C.isMeshStandardMaterial?B:S).get(C.envMap||q.environment),$e===void 0&&(C.addEventListener("dispose",ge),$e=new Map,q.programs=$e);let Xe=$e.get(Ge);if(Xe!==void 0){if(q.currentProgram===Xe&&q.lightsStateVersion===Ie)return kc(C,Be),Xe}else Be.uniforms=we.getUniforms(C),C.onBuild(X,Be,v),C.onBeforeCompile(Be,v),Xe=we.acquireProgram(Be,Ge),$e.set(Ge,Xe),q.uniforms=Be.uniforms;let Ye=q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ye.clippingPlanes=He.uniform),kc(C,Be),q.needsLights=ef(C),q.lightsStateVersion=Ie,q.needsLights&&(Ye.ambientLightColor.value=W.state.ambient,Ye.lightProbe.value=W.state.probe,Ye.directionalLights.value=W.state.directional,Ye.directionalLightShadows.value=W.state.directionalShadow,Ye.spotLights.value=W.state.spot,Ye.spotLightShadows.value=W.state.spotShadow,Ye.rectAreaLights.value=W.state.rectArea,Ye.ltc_1.value=W.state.rectAreaLTC1,Ye.ltc_2.value=W.state.rectAreaLTC2,Ye.pointLights.value=W.state.point,Ye.pointLightShadows.value=W.state.pointShadow,Ye.hemisphereLights.value=W.state.hemi,Ye.directionalShadowMap.value=W.state.directionalShadowMap,Ye.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ye.spotShadowMap.value=W.state.spotShadowMap,Ye.spotLightMatrix.value=W.state.spotLightMatrix,Ye.spotLightMap.value=W.state.spotLightMap,Ye.pointShadowMap.value=W.state.pointShadowMap,Ye.pointShadowMatrix.value=W.state.pointShadowMatrix),q.currentProgram=Xe,q.uniformsList=null,Xe}function zc(C){if(C.uniformsList===null){let z=C.currentProgram.getUniforms();C.uniformsList=Ns.seqWithValue(z.seq,C.uniforms)}return C.uniformsList}function kc(C,z){let X=pe.get(C);X.outputColorSpace=z.outputColorSpace,X.batching=z.batching,X.instancing=z.instancing,X.instancingColor=z.instancingColor,X.skinning=z.skinning,X.morphTargets=z.morphTargets,X.morphNormals=z.morphNormals,X.morphColors=z.morphColors,X.morphTargetsCount=z.morphTargetsCount,X.numClippingPlanes=z.numClippingPlanes,X.numIntersection=z.numClipIntersection,X.vertexAlphas=z.vertexAlphas,X.vertexTangents=z.vertexTangents,X.toneMapping=z.toneMapping}function jd(C,z,X,q,W){z.isScene!==!0&&(z=Ee),T.resetTextureUnits();let ye=z.fog,Ie=q.isMeshStandardMaterial?z.environment:null,Be=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:oi,Ge=(q.isMeshStandardMaterial?B:S).get(q.envMap||Ie),$e=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Xe=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ye=!!X.morphAttributes.position,Lt=!!X.morphAttributes.normal,pn=!!X.morphAttributes.color,Ht=vi;q.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Ht=v.toneMapping);let Zn=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,At=Zn!==void 0?Zn.length:0,je=pe.get(q),Ra=p.state.lights;if(ee===!0&&(fe===!0||C!==_)){let _n=C===_&&q.id===D;He.setState(q,C,_n)}let It=!1;q.version===je.__version?(je.needsLights&&je.lightsStateVersion!==Ra.state.version||je.outputColorSpace!==Be||W.isBatchedMesh&&je.batching===!1||!W.isBatchedMesh&&je.batching===!0||W.isInstancedMesh&&je.instancing===!1||!W.isInstancedMesh&&je.instancing===!0||W.isSkinnedMesh&&je.skinning===!1||!W.isSkinnedMesh&&je.skinning===!0||W.isInstancedMesh&&je.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&je.instancingColor===!1&&W.instanceColor!==null||je.envMap!==Ge||q.fog===!0&&je.fog!==ye||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==He.numPlanes||je.numIntersection!==He.numIntersection)||je.vertexAlphas!==$e||je.vertexTangents!==Xe||je.morphTargets!==Ye||je.morphNormals!==Lt||je.morphColors!==pn||je.toneMapping!==Ht||Z.isWebGL2===!0&&je.morphTargetsCount!==At)&&(It=!0):(It=!0,je.__version=q.version);let Ui=je.currentProgram;It===!0&&(Ui=jr(q,z,W));let Gc=!1,sr=!1,Pa=!1,Qt=Ui.getUniforms(),Ni=je.uniforms;if(Q.useProgram(Ui.program)&&(Gc=!0,sr=!0,Pa=!0),q.id!==D&&(D=q.id,sr=!0),Gc||_!==C){Qt.setValue(R,"projectionMatrix",C.projectionMatrix),Qt.setValue(R,"viewMatrix",C.matrixWorldInverse);let _n=Qt.map.cameraPosition;_n!==void 0&&_n.setValue(R,ke.setFromMatrixPosition(C.matrixWorld)),Z.logarithmicDepthBuffer&&Qt.setValue(R,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Qt.setValue(R,"isOrthographic",C.isOrthographicCamera===!0),_!==C&&(_=C,sr=!0,Pa=!0)}if(W.isSkinnedMesh){Qt.setOptional(R,W,"bindMatrix"),Qt.setOptional(R,W,"bindMatrixInverse");let _n=W.skeleton;_n&&(Z.floatVertexTextures?(_n.boneTexture===null&&_n.computeBoneTexture(),Qt.setValue(R,"boneTexture",_n.boneTexture,T)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}W.isBatchedMesh&&(Qt.setOptional(R,W,"batchingTexture"),Qt.setValue(R,"batchingTexture",W._matricesTexture,T));let Ia=X.morphAttributes;if((Ia.position!==void 0||Ia.normal!==void 0||Ia.color!==void 0&&Z.isWebGL2===!0)&&Me.update(W,X,Ui),(sr||je.receiveShadow!==W.receiveShadow)&&(je.receiveShadow=W.receiveShadow,Qt.setValue(R,"receiveShadow",W.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Ni.envMap.value=Ge,Ni.flipEnvMap.value=Ge.isCubeTexture&&Ge.isRenderTargetTexture===!1?-1:1),sr&&(Qt.setValue(R,"toneMappingExposure",v.toneMappingExposure),je.needsLights&&Qd(Ni,Pa),ye&&q.fog===!0&&de.refreshFogUniforms(Ni,ye),de.refreshMaterialUniforms(Ni,q,$,H,Te),Ns.upload(R,zc(je),Ni,T)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ns.upload(R,zc(je),Ni,T),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Qt.setValue(R,"center",W.center),Qt.setValue(R,"modelViewMatrix",W.modelViewMatrix),Qt.setValue(R,"normalMatrix",W.normalMatrix),Qt.setValue(R,"modelMatrix",W.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let _n=q.uniformsGroups;for(let La=0,tf=_n.length;La<tf;La++)if(Z.isWebGL2){let Vc=_n[La];ot.update(Vc,Ui),ot.bind(Vc,Ui)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Ui}function Qd(C,z){C.ambientLightColor.needsUpdate=z,C.lightProbe.needsUpdate=z,C.directionalLights.needsUpdate=z,C.directionalLightShadows.needsUpdate=z,C.pointLights.needsUpdate=z,C.pointLightShadows.needsUpdate=z,C.spotLights.needsUpdate=z,C.spotLightShadows.needsUpdate=z,C.rectAreaLights.needsUpdate=z,C.hemisphereLights.needsUpdate=z}function ef(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(C,z,X){pe.get(C.texture).__webglTexture=z,pe.get(C.depthTexture).__webglTexture=X;let q=pe.get(C);q.__hasExternalTextures=!0,q.__hasExternalTextures&&(q.__autoAllocateDepthBuffer=X===void 0,q.__autoAllocateDepthBuffer||G.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(C,z){let X=pe.get(C);X.__webglFramebuffer=z,X.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(C,z=0,X=0){E=C,A=z,w=X;let q=!0,W=null,ye=!1,Ie=!1;if(C){let Ge=pe.get(C);Ge.__useDefaultFramebuffer!==void 0?(Q.bindFramebuffer(R.FRAMEBUFFER,null),q=!1):Ge.__webglFramebuffer===void 0?T.setupRenderTarget(C):Ge.__hasExternalTextures&&T.rebindTextures(C,pe.get(C.texture).__webglTexture,pe.get(C.depthTexture).__webglTexture);let $e=C.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(Ie=!0);let Xe=pe.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Xe[z])?W=Xe[z][X]:W=Xe[z],ye=!0):Z.isWebGL2&&C.samples>0&&T.useMultisampledRTT(C)===!1?W=pe.get(C).__webglMultisampledFramebuffer:Array.isArray(Xe)?W=Xe[X]:W=Xe,M.copy(C.viewport),L.copy(C.scissor),F=C.scissorTest}else M.copy(ne).multiplyScalar($).floor(),L.copy(ie).multiplyScalar($).floor(),F=ue;if(Q.bindFramebuffer(R.FRAMEBUFFER,W)&&Z.drawBuffers&&q&&Q.drawBuffers(C,W),Q.viewport(M),Q.scissor(L),Q.setScissorTest(F),ye){let Ge=pe.get(C.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ge.__webglTexture,X)}else if(Ie){let Ge=pe.get(C.texture),$e=z||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ge.__webglTexture,X||0,$e)}D=-1},this.readRenderTargetPixels=function(C,z,X,q,W,ye,Ie){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=pe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ie!==void 0&&(Be=Be[Ie]),Be){Q.bindFramebuffer(R.FRAMEBUFFER,Be);try{let Ge=C.texture,$e=Ge.format,Xe=Ge.type;if($e!==Un&&xe.convert($e)!==R.getParameter(R.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Ye=Xe===ri&&(G.has("EXT_color_buffer_half_float")||Z.isWebGL2&&G.has("EXT_color_buffer_float"));if(Xe!==_i&&xe.convert(Xe)!==R.getParameter(R.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Xe===xi&&(Z.isWebGL2||G.has("OES_texture_float")||G.has("WEBGL_color_buffer_float")))&&!Ye){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=C.width-q&&X>=0&&X<=C.height-W&&R.readPixels(z,X,q,W,xe.convert($e),xe.convert(Xe),ye)}finally{let Ge=E!==null?pe.get(E).__webglFramebuffer:null;Q.bindFramebuffer(R.FRAMEBUFFER,Ge)}}},this.copyFramebufferToTexture=function(C,z,X=0){let q=Math.pow(2,-X),W=Math.floor(z.image.width*q),ye=Math.floor(z.image.height*q);T.setTexture2D(z,0),R.copyTexSubImage2D(R.TEXTURE_2D,X,0,0,C.x,C.y,W,ye),Q.unbindTexture()},this.copyTextureToTexture=function(C,z,X,q=0){let W=z.image.width,ye=z.image.height,Ie=xe.convert(X.format),Be=xe.convert(X.type);T.setTexture2D(X,0),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,X.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,X.unpackAlignment),z.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,q,C.x,C.y,W,ye,Ie,Be,z.image.data):z.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,q,C.x,C.y,z.mipmaps[0].width,z.mipmaps[0].height,Ie,z.mipmaps[0].data):R.texSubImage2D(R.TEXTURE_2D,q,C.x,C.y,Ie,Be,z.image),q===0&&X.generateMipmaps&&R.generateMipmap(R.TEXTURE_2D),Q.unbindTexture()},this.copyTextureToTexture3D=function(C,z,X,q,W=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let ye=C.max.x-C.min.x+1,Ie=C.max.y-C.min.y+1,Be=C.max.z-C.min.z+1,Ge=xe.convert(q.format),$e=xe.convert(q.type),Xe;if(q.isData3DTexture)T.setTexture3D(q,0),Xe=R.TEXTURE_3D;else if(q.isDataArrayTexture||q.isCompressedArrayTexture)T.setTexture2DArray(q,0),Xe=R.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,q.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,q.unpackAlignment);let Ye=R.getParameter(R.UNPACK_ROW_LENGTH),Lt=R.getParameter(R.UNPACK_IMAGE_HEIGHT),pn=R.getParameter(R.UNPACK_SKIP_PIXELS),Ht=R.getParameter(R.UNPACK_SKIP_ROWS),Zn=R.getParameter(R.UNPACK_SKIP_IMAGES),At=X.isCompressedTexture?X.mipmaps[W]:X.image;R.pixelStorei(R.UNPACK_ROW_LENGTH,At.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,At.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,C.min.x),R.pixelStorei(R.UNPACK_SKIP_ROWS,C.min.y),R.pixelStorei(R.UNPACK_SKIP_IMAGES,C.min.z),X.isDataTexture||X.isData3DTexture?R.texSubImage3D(Xe,W,z.x,z.y,z.z,ye,Ie,Be,Ge,$e,At.data):X.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),R.compressedTexSubImage3D(Xe,W,z.x,z.y,z.z,ye,Ie,Be,Ge,At.data)):R.texSubImage3D(Xe,W,z.x,z.y,z.z,ye,Ie,Be,Ge,$e,At),R.pixelStorei(R.UNPACK_ROW_LENGTH,Ye),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Lt),R.pixelStorei(R.UNPACK_SKIP_PIXELS,pn),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ht),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Zn),W===0&&q.generateMipmaps&&R.generateMipmap(Xe),Q.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?T.setTextureCube(C,0):C.isData3DTexture?T.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?T.setTexture2DArray(C,0):T.setTexture2D(C,0),Q.unbindTexture()},this.resetState=function(){A=0,w=0,E=null,Q.reset(),Oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===dc?"display-p3":"srgb",t.unpackColorSpace=ct.workingColorSpace===da?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ct?Xi:Fu}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Xi?Ct:oi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Ol=class extends wr{};Ol.prototype.isWebGL1Renderer=!0;var Jo=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ae(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var bi=class extends Ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Ko=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ml,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=si()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},an=new I,Tr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ni(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ni(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ni(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ni(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array),s=dt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array),s=dt(s,this.array),r=dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Er=class extends Hn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ts,cr=new I,Es=new I,As=new I,Cs=new se,hr=new se,Zu=new Ve,bo=new I,ur=new I,So=new I,cu=new se,hl=new se,hu=new se,jo=class extends Ft{constructor(e=new Er){if(super(),this.isSprite=!0,this.type="Sprite",Ts===void 0){Ts=new Je;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ko(t,5);Ts.setIndex([0,1,2,0,2,3]),Ts.setAttribute("position",new Tr(i,3,0,!1)),Ts.setAttribute("uv",new Tr(i,2,3,!1))}this.geometry=Ts,this.material=e,this.center=new se(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Es.setFromMatrixScale(this.matrixWorld),Zu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),As.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Es.multiplyScalar(-As.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;wo(bo.set(-.5,-.5,0),As,o,Es,s,r),wo(ur.set(.5,-.5,0),As,o,Es,s,r),wo(So.set(.5,.5,0),As,o,Es,s,r),cu.set(0,0),hl.set(1,0),hu.set(1,1);let a=e.ray.intersectTriangle(bo,ur,So,!1,cr);if(a===null&&(wo(ur.set(-.5,.5,0),As,o,Es,s,r),hl.set(0,1),a=e.ray.intersectTriangle(bo,So,ur,!1,cr),a===null))return;let l=e.ray.origin.distanceTo(cr);l<e.near||l>e.far||t.push({distance:l,point:cr.clone(),uv:Vi.getInterpolation(cr,bo,ur,So,cu,hl,hu,new se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function wo(n,e,t,i,s,r){Cs.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(hr.x=r*Cs.x-s*Cs.y,hr.y=s*Cs.x+r*Cs.y):hr.copy(Cs),n.copy(e),n.x+=hr.x,n.y+=hr.y,n.applyMatrix4(Zu)}var qi=class extends Nt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Rs=new Ve,uu=new Ve,To=[],du=new ai,Hx=new Ve,dr=new qe,fr=new li,Yi=class extends qe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new qi(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Hx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Rs),du.copy(e.boundingBox).applyMatrix4(Rs),this.boundingBox.union(du)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new li),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Rs),fr.copy(e.boundingSphere).applyMatrix4(Rs),this.boundingSphere.union(fr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let i=this.matrixWorld,s=this.count;if(dr.geometry=this.geometry,dr.material=this.material,dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fr.copy(this.boundingSphere),fr.applyMatrix4(i),e.ray.intersectsSphere(fr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rs),uu.multiplyMatrices(i,Rs),dr.matrixWorld=uu,dr.raycast(e,To);for(let o=0,a=To.length;o<a;o++){let l=To[o];l.instanceId=r,l.object=this,t.push(l)}To.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new qi(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Bl=class extends Hn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},fu=new I,pu=new I,mu=new Ve,ul=new Mr,Eo=new li,zl=class extends Ft{constructor(e=new Je,t=new Bl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)fu.fromBufferAttribute(t,s-1),pu.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=fu.distanceTo(pu);e.setAttribute("lineDistance",new be(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Eo.copy(i.boundingSphere),Eo.applyMatrix4(s),Eo.radius+=r,e.ray.intersectsSphere(Eo)===!1)return;mu.copy(s).invert(),ul.copy(e.ray).applyMatrix4(mu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=new I,c=new I,d=new I,u=new I,f=this.isLineSegments?2:1,g=i.index,p=i.attributes.position;if(g!==null){let m=Math.max(0,o.start),y=Math.min(g.count,o.start+o.count);for(let v=m,b=y-1;v<b;v+=f){let A=g.getX(v),w=g.getX(v+1);if(h.fromBufferAttribute(p,A),c.fromBufferAttribute(p,w),ul.distanceSqToSegment(h,c,u,d)>l)continue;u.applyMatrix4(this.matrixWorld);let D=e.ray.origin.distanceTo(u);D<e.near||D>e.far||t.push({distance:D,point:d.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}else{let m=Math.max(0,o.start),y=Math.min(p.count,o.start+o.count);for(let v=m,b=y-1;v<b;v+=f){if(h.fromBufferAttribute(p,v),c.fromBufferAttribute(p,v+1),ul.distanceSqToSegment(h,c,u,d)>l)continue;u.applyMatrix4(this.matrixWorld);let w=e.ray.origin.distanceTo(u);w<e.near||w>e.far||t.push({distance:w,point:d.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},gu=new I,xu=new I,Qo=class extends zl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)gu.fromBufferAttribute(t,s),xu.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+gu.distanceTo(xu);e.setAttribute("lineDistance",new be(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var kl=class extends Hn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vu=new Ve,Gl=new Mr,Ao=new li,Co=new I,Si=class extends Ft{constructor(e=new Je,t=new kl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ao.copy(i.boundingSphere),Ao.applyMatrix4(s),Ao.radius+=r,e.ray.intersectsSphere(Ao)===!1)return;vu.copy(s).invert(),Gl.copy(e.ray).applyMatrix4(vu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=i.index,d=i.attributes.position;if(h!==null){let u=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=u,x=f;g<x;g++){let p=h.getX(g);Co.fromBufferAttribute(d,p),_u(Co,p,l,s,e,t,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=u,x=f;g<x;g++)Co.fromBufferAttribute(d,g),_u(Co,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function _u(n,e,t,i,s,r,o){let a=Gl.distanceSqToPoint(n);if(a<t){let l=new I;Gl.closestPointToPoint(n,l),l.applyMatrix4(i);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}var ci=class extends bn{constructor(e,t,i,s,r,o,a,l,h){super(e,t,i,s,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,h;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),h=i[s]-o,h<0)a=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let c=i[s],u=i[s+1]-c,f=(o-c)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new se:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new I,s=[],r=[],o=[],a=new I,l=new Ve;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new I)}r[0]=new I,o[0]=new I;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);c<=h&&(h=c,i.set(1,0,0)),d<=h&&(h=d,i.set(0,1,0)),u<=h&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Xt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Xt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ar=class extends Sn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t){let i=t||new se,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=h-this.aY;l=u*c-f*d+this.aX,h=u*d+f*c+this.aY}return i.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Vl=class extends Ar{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function mc(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,h){s(o,a,h*(a-r),h*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,h,c,d){let u=(o-r)/h-(a-r)/(h+c)+(a-o)/c,f=(a-o)/c-(l-o)/(c+d)+(l-a)/d;u*=c,f*=c,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Ro=new I,dl=new mc,fl=new mc,pl=new mc,Cr=class extends Sn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new I){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let h,c;this.closed||a>0?h=s[(a-1)%r]:(Ro.subVectors(s[0],s[1]).add(s[0]),h=Ro);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?c=s[(a+2)%r]:(Ro.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=Ro),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(h.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(c),f);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),dl.initNonuniformCatmullRom(h.x,d.x,u.x,c.x,g,x,p),fl.initNonuniformCatmullRom(h.y,d.y,u.y,c.y,g,x,p),pl.initNonuniformCatmullRom(h.z,d.z,u.z,c.z,g,x,p)}else this.curveType==="catmullrom"&&(dl.initCatmullRom(h.x,d.x,u.x,c.x,this.tension),fl.initCatmullRom(h.y,d.y,u.y,c.y,this.tension),pl.initCatmullRom(h.z,d.z,u.z,c.z,this.tension));return i.set(dl.calc(l),fl.calc(l),pl.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function yu(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function Wx(n,e){let t=1-n;return t*t*e}function Xx(n,e){return 2*(1-n)*n*e}function qx(n,e){return n*n*e}function gr(n,e,t,i){return Wx(n,e)+Xx(n,t)+qx(n,i)}function Yx(n,e){let t=1-n;return t*t*t*e}function Zx(n,e){let t=1-n;return 3*t*t*n*e}function $x(n,e){return 3*(1-n)*n*n*e}function Jx(n,e){return n*n*n*e}function xr(n,e,t,i,s){return Yx(n,e)+Zx(n,t)+$x(n,i)+Jx(n,s)}var ea=class extends Sn{constructor(e=new se,t=new se,i=new se,s=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new se){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(xr(e,s.x,r.x,o.x,a.x),xr(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Hl=class extends Sn{constructor(e=new I,t=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new I){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(xr(e,s.x,r.x,o.x,a.x),xr(e,s.y,r.y,o.y,a.y),xr(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ta=class extends Sn{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wl=class extends Sn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},na=class extends Sn{constructor(e=new se,t=new se,i=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new se){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(gr(e,s.x,r.x,o.x),gr(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ws=class extends Sn{constructor(e=new I,t=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new I){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(gr(e,s.x,r.x,o.x),gr(e,s.y,r.y,o.y),gr(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xs=class extends Sn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],h=s[o],c=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(yu(a,l.x,h.x,c.x,d.x),yu(a,l.y,h.y,c.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new se().fromArray(s))}return this}},ia=Object.freeze({__proto__:null,ArcCurve:Vl,CatmullRomCurve3:Cr,CubicBezierCurve:ea,CubicBezierCurve3:Hl,EllipseCurve:Ar,LineCurve:ta,LineCurve3:Wl,QuadraticBezierCurve:na,QuadraticBezierCurve3:Ws,SplineCurve:Xs}),Xl=class extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ia[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),h=l===0?0:1-o/l;return a.getPointAt(h,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let h=0;h<l.length;h++){let c=l[h];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new ia[s.type]().fromJSON(s))}return this}},Rr=class extends Xl{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ta(this.currentPoint.clone(),new se(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new na(this.currentPoint.clone(),new se(e,t),new se(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new ea(this.currentPoint.clone(),new se(e,t),new se(i,s),new se(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Xs(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+h,t+c,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let h=new Ar(e,t,i,s,r,o,a,l);if(this.curves.length>0){let d=h.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},qs=class n extends Je{constructor(e=[new se(0,-.5),new se(.5,0),new se(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Xt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],h=[],c=1/t,d=new I,u=new se,f=new I,g=new I,x=new I,p=0,m=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:p=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,f.x=m*1,f.y=-p,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:p=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let y=0;y<=t;y++){let v=i+y*c*s,b=Math.sin(v),A=Math.cos(v);for(let w=0;w<=e.length-1;w++){d.x=e[w].x*b,d.y=e[w].y,d.z=e[w].x*A,o.push(d.x,d.y,d.z),u.x=y/t,u.y=w/(e.length-1),a.push(u.x,u.y);let E=l[3*w+0]*b,D=l[3*w+1],_=l[3*w+0]*A;h.push(E,D,_)}}for(let y=0;y<t;y++)for(let v=0;v<e.length-1;v++){let b=v+y*e.length,A=b,w=b+e.length,E=b+e.length+1,D=b+1;r.push(A,w,D),r.push(E,D,w)}this.setIndex(r),this.setAttribute("position",new be(o,3)),this.setAttribute("uv",new be(a,2)),this.setAttribute("normal",new be(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},sa=class n extends qs{constructor(e=1,t=1,i=4,s=8){let r=new Rr;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},wi=class n extends Je{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],h=new I,c=new se;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=i+d/t*s;h.x=e*Math.cos(f),h.y=e*Math.sin(f),o.push(h.x,h.y,h.z),a.push(0,0,1),c.x=(o[u]/e+1)/2,c.y=(o[u+1]/e+1)/2,l.push(c.x,c.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new be(o,3)),this.setAttribute("normal",new be(a,3)),this.setAttribute("uv",new be(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},et=class n extends Je{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],d=[],u=[],f=[],g=0,x=[],p=i/2,m=0;y(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(c),this.setAttribute("position",new be(d,3)),this.setAttribute("normal",new be(u,3)),this.setAttribute("uv",new be(f,2));function y(){let b=new I,A=new I,w=0,E=(t-e)/i;for(let D=0;D<=r;D++){let _=[],M=D/r,L=M*(t-e)+e;for(let F=0;F<=s;F++){let k=F/s,P=k*l+a,U=Math.sin(P),H=Math.cos(P);A.x=L*U,A.y=-M*i+p,A.z=L*H,d.push(A.x,A.y,A.z),b.set(U,E,H).normalize(),u.push(b.x,b.y,b.z),f.push(k,1-M),_.push(g++)}x.push(_)}for(let D=0;D<s;D++)for(let _=0;_<r;_++){let M=x[_][D],L=x[_+1][D],F=x[_+1][D+1],k=x[_][D+1];c.push(M,L,k),c.push(L,F,k),w+=6}h.addGroup(m,w,0),m+=w}function v(b){let A=g,w=new se,E=new I,D=0,_=b===!0?e:t,M=b===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,p*M,0),u.push(0,M,0),f.push(.5,.5),g++;let L=g;for(let F=0;F<=s;F++){let P=F/s*l+a,U=Math.cos(P),H=Math.sin(P);E.x=_*H,E.y=p*M,E.z=_*U,d.push(E.x,E.y,E.z),u.push(0,M,0),w.x=U*.5+.5,w.y=H*.5*M+.5,f.push(w.x,w.y),g++}for(let F=0;F<s;F++){let k=A+F,P=L+F;b===!0?c.push(P,P+1,k):c.push(P+1,P,k),D+=3}h.addGroup(m,D,b===!0?1:2),m+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ra=class n extends et{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ql=class n extends Je{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),h(i),c(),this.setAttribute("position",new be(r,3)),this.setAttribute("normal",new be(r.slice(),3)),this.setAttribute("uv",new be(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new I,b=new I,A=new I;for(let w=0;w<t.length;w+=3)f(t[w+0],v),f(t[w+1],b),f(t[w+2],A),l(v,b,A,y)}function l(y,v,b,A){let w=A+1,E=[];for(let D=0;D<=w;D++){E[D]=[];let _=y.clone().lerp(b,D/w),M=v.clone().lerp(b,D/w),L=w-D;for(let F=0;F<=L;F++)F===0&&D===w?E[D][F]=_:E[D][F]=_.clone().lerp(M,F/L)}for(let D=0;D<w;D++)for(let _=0;_<2*(w-D)-1;_++){let M=Math.floor(_/2);_%2===0?(u(E[D][M+1]),u(E[D+1][M]),u(E[D][M])):(u(E[D][M+1]),u(E[D+1][M+1]),u(E[D+1][M]))}}function h(y){let v=new I;for(let b=0;b<r.length;b+=3)v.x=r[b+0],v.y=r[b+1],v.z=r[b+2],v.normalize().multiplyScalar(y),r[b+0]=v.x,r[b+1]=v.y,r[b+2]=v.z}function c(){let y=new I;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let b=p(y)/2/Math.PI+.5,A=m(y)/Math.PI+.5;o.push(b,1-A)}g(),d()}function d(){for(let y=0;y<o.length;y+=6){let v=o[y+0],b=o[y+2],A=o[y+4],w=Math.max(v,b,A),E=Math.min(v,b,A);w>.9&&E<.1&&(v<.2&&(o[y+0]+=1),b<.2&&(o[y+2]+=1),A<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function f(y,v){let b=y*3;v.x=e[b+0],v.y=e[b+1],v.z=e[b+2]}function g(){let y=new I,v=new I,b=new I,A=new I,w=new se,E=new se,D=new se;for(let _=0,M=0;_<r.length;_+=9,M+=6){y.set(r[_+0],r[_+1],r[_+2]),v.set(r[_+3],r[_+4],r[_+5]),b.set(r[_+6],r[_+7],r[_+8]),w.set(o[M+0],o[M+1]),E.set(o[M+2],o[M+3]),D.set(o[M+4],o[M+5]),A.copy(y).add(v).add(b).divideScalar(3);let L=p(A);x(w,M+0,y,L),x(E,M+2,v,L),x(D,M+4,b,L)}}function x(y,v,b,A){A<0&&y.x===1&&(o[v]=y.x-1),b.x===0&&b.z===0&&(o[v]=A/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Ti=class extends Rr{constructor(e){super(e),this.uuid=si(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Rr().fromJSON(s))}return this}},Kx={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=$u(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,h,c,d,u,f;if(i&&(r=nv(n,e,r,t)),n.length>80*t){a=h=n[0],l=c=n[1];for(let g=t;g<s;g+=t)d=n[g],u=n[g+1],d<a&&(a=d),u<l&&(l=u),d>h&&(h=d),u>c&&(c=u);f=Math.max(h-a,c-l),f=f!==0?32767/f:0}return Pr(r,o,t,a,l,f,0),o}};function $u(n,e,t,i,s){let r,o;if(s===fv(n,e,t,i)>0)for(r=e;r<t;r+=i)o=Mu(r,n[r],n[r+1],o);else for(r=t-i;r>=e;r-=i)o=Mu(r,n[r],n[r+1],o);return o&&pa(o,o.next)&&(Lr(o),o=o.next),o}function Zi(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(pa(t,t.next)||Rt(t.prev,t,t.next)===0)){if(Lr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Pr(n,e,t,i,s,r,o){if(!n)return;!o&&r&&av(n,i,s,r);let a=n,l,h;for(;n.prev!==n.next;){if(l=n.prev,h=n.next,r?Qx(n,i,s,r):jx(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(h.i/t|0),Lr(n),n=h.next,a=h.next;continue}if(n=h,n===a){o?o===1?(n=ev(Zi(n),e,t),Pr(n,e,t,i,s,r,2)):o===2&&tv(n,e,t,i,s,r):Pr(Zi(n),e,t,i,s,r,1);break}}}function jx(n){let e=n.prev,t=n,i=n.next;if(Rt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,h=i.y,c=s<r?s<o?s:o:r<o?r:o,d=a<l?a<h?a:h:l<h?l:h,u=s>r?s>o?s:o:r>o?r:o,f=a>l?a>h?a:h:l>h?l:h,g=i.next;for(;g!==e;){if(g.x>=c&&g.x<=u&&g.y>=d&&g.y<=f&&Ls(s,a,r,l,o,h,g.x,g.y)&&Rt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Qx(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Rt(s,r,o)>=0)return!1;let a=s.x,l=r.x,h=o.x,c=s.y,d=r.y,u=o.y,f=a<l?a<h?a:h:l<h?l:h,g=c<d?c<u?c:u:d<u?d:u,x=a>l?a>h?a:h:l>h?l:h,p=c>d?c>u?c:u:d>u?d:u,m=Yl(f,g,e,t,i),y=Yl(x,p,e,t,i),v=n.prevZ,b=n.nextZ;for(;v&&v.z>=m&&b&&b.z<=y;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&Ls(a,c,l,d,h,u,v.x,v.y)&&Rt(v.prev,v,v.next)>=0||(v=v.prevZ,b.x>=f&&b.x<=x&&b.y>=g&&b.y<=p&&b!==s&&b!==o&&Ls(a,c,l,d,h,u,b.x,b.y)&&Rt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;v&&v.z>=m;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&Ls(a,c,l,d,h,u,v.x,v.y)&&Rt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;b&&b.z<=y;){if(b.x>=f&&b.x<=x&&b.y>=g&&b.y<=p&&b!==s&&b!==o&&Ls(a,c,l,d,h,u,b.x,b.y)&&Rt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function ev(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!pa(s,r)&&Ju(s,i,i.next,r)&&Ir(s,r)&&Ir(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),Lr(i),Lr(i.next),i=n=r),i=i.next}while(i!==n);return Zi(i)}function tv(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&hv(o,a)){let l=Ku(o,a);o=Zi(o,o.next),l=Zi(l,l.next),Pr(o,e,t,i,s,r,0),Pr(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function nv(n,e,t,i){let s=[],r,o,a,l,h;for(r=0,o=e.length;r<o;r++)a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,h=$u(n,a,l,i,!1),h===h.next&&(h.steiner=!0),s.push(cv(h));for(s.sort(iv),r=0;r<s.length;r++)t=sv(s[r],t);return t}function iv(n,e){return n.x-e.x}function sv(n,e){let t=rv(n,e);if(!t)return e;let i=Ku(t,n);return Zi(i,i.next),Zi(t,t.next)}function rv(n,e){let t=e,i=-1/0,s,r=n.x,o=n.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let u=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=r&&u>i&&(i=u,s=t.x<t.next.x?t:t.next,u===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,h=s.y,c=1/0,d;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Ls(o<h?r:i,o,l,h,o<h?i:r,o,t.x,t.y)&&(d=Math.abs(o-t.y)/(r-t.x),Ir(t,n)&&(d<c||d===c&&(t.x>s.x||t.x===s.x&&ov(s,t)))&&(s=t,c=d)),t=t.next;while(t!==a);return s}function ov(n,e){return Rt(n.prev,n,e.prev)<0&&Rt(e.next,n,n.next)<0}function av(n,e,t,i){let s=n;do s.z===0&&(s.z=Yl(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,lv(s)}function lv(n){let e,t,i,s,r,o,a,l,h=1;do{for(t=n,n=null,r=null,o=0;t;){for(o++,i=t,a=0,e=0;e<h&&(a++,i=i.nextZ,!!i);e++);for(l=h;a>0||l>0&&i;)a!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,h*=2}while(o>1);return n}function Yl(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function cv(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Ls(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function hv(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!uv(n,e)&&(Ir(n,e)&&Ir(e,n)&&dv(n,e)&&(Rt(n.prev,n,e.prev)||Rt(n,e.prev,e))||pa(n,e)&&Rt(n.prev,n,n.next)>0&&Rt(e.prev,e,e.next)>0)}function Rt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function pa(n,e){return n.x===e.x&&n.y===e.y}function Ju(n,e,t,i){let s=Io(Rt(n,e,t)),r=Io(Rt(n,e,i)),o=Io(Rt(t,i,n)),a=Io(Rt(t,i,e));return!!(s!==r&&o!==a||s===0&&Po(n,t,e)||r===0&&Po(n,i,e)||o===0&&Po(t,n,i)||a===0&&Po(t,e,i))}function Po(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Io(n){return n>0?1:n<0?-1:0}function uv(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Ju(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ir(n,e){return Rt(n.prev,n,n.next)<0?Rt(n,e,n.next)>=0&&Rt(n,n.prev,e)>=0:Rt(n,e,n.prev)<0||Rt(n,n.next,e)<0}function dv(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Ku(n,e){let t=new Zl(n.i,n.x,n.y),i=new Zl(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Mu(n,e,t,i){let s=new Zl(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Lr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Zl(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function fv(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var vr=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];bu(e),Su(i,e);let o=e.length;t.forEach(bu);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Su(i,t[l]);let a=Kx.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function bu(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Su(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var $i=class n extends Je{constructor(e=new Ti([new se(.5,.5),new se(-.5,.5),new se(-.5,-.5),new se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let h=e[a];o(h)}this.setAttribute("position",new be(s,3)),this.setAttribute("uv",new be(r,2)),this.computeVertexNormals();function o(a){let l=[],h=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:pv,v,b=!1,A,w,E,D;m&&(v=m.getSpacedPoints(c),b=!0,u=!1,A=m.computeFrenetFrames(c,!1),w=new I,E=new I,D=new I),u||(p=0,f=0,g=0,x=0);let _=a.extractPoints(h),M=_.shape,L=_.holes;if(!vr.isClockWise(M)){M=M.reverse();for(let R=0,Y=L.length;R<Y;R++){let G=L[R];vr.isClockWise(G)&&(L[R]=G.reverse())}}let k=vr.triangulateShape(M,L),P=M;for(let R=0,Y=L.length;R<Y;R++){let G=L[R];M=M.concat(G)}function U(R,Y,G){return Y||console.error("THREE.ExtrudeGeometry: vec does not exist"),R.clone().addScaledVector(Y,G)}let H=M.length,$=k.length;function J(R,Y,G){let Z,Q,Ce,pe=R.x-Y.x,T=R.y-Y.y,S=G.x-R.x,B=G.y-R.y,oe=pe*pe+T*T,re=pe*B-T*S;if(Math.abs(re)>Number.EPSILON){let te=Math.sqrt(oe),we=Math.sqrt(S*S+B*B),de=Y.x-T/te,ve=Y.y+pe/te,Le=G.x-B/we,He=G.y+S/we,ae=((Le-de)*B-(He-ve)*S)/(pe*B-T*S);Z=de+pe*ae-R.x,Q=ve+T*ae-R.y;let it=Z*Z+Q*Q;if(it<=2)return new se(Z,Q);Ce=Math.sqrt(it/2)}else{let te=!1;pe>Number.EPSILON?S>Number.EPSILON&&(te=!0):pe<-Number.EPSILON?S<-Number.EPSILON&&(te=!0):Math.sign(T)===Math.sign(B)&&(te=!0),te?(Z=-T,Q=pe,Ce=Math.sqrt(oe)):(Z=pe,Q=T,Ce=Math.sqrt(oe/2))}return new se(Z/Ce,Q/Ce)}let j=[];for(let R=0,Y=P.length,G=Y-1,Z=R+1;R<Y;R++,G++,Z++)G===Y&&(G=0),Z===Y&&(Z=0),j[R]=J(P[R],P[G],P[Z]);let ne=[],ie,ue=j.concat();for(let R=0,Y=L.length;R<Y;R++){let G=L[R];ie=[];for(let Z=0,Q=G.length,Ce=Q-1,pe=Z+1;Z<Q;Z++,Ce++,pe++)Ce===Q&&(Ce=0),pe===Q&&(pe=0),ie[Z]=J(G[Z],G[Ce],G[pe]);ne.push(ie),ue=ue.concat(ie)}for(let R=0;R<p;R++){let Y=R/p,G=f*Math.cos(Y*Math.PI/2),Z=g*Math.sin(Y*Math.PI/2)+x;for(let Q=0,Ce=P.length;Q<Ce;Q++){let pe=U(P[Q],j[Q],Z);_e(pe.x,pe.y,-G)}for(let Q=0,Ce=L.length;Q<Ce;Q++){let pe=L[Q];ie=ne[Q];for(let T=0,S=pe.length;T<S;T++){let B=U(pe[T],ie[T],Z);_e(B.x,B.y,-G)}}}let V=g+x;for(let R=0;R<H;R++){let Y=u?U(M[R],ue[R],V):M[R];b?(E.copy(A.normals[0]).multiplyScalar(Y.x),w.copy(A.binormals[0]).multiplyScalar(Y.y),D.copy(v[0]).add(E).add(w),_e(D.x,D.y,D.z)):_e(Y.x,Y.y,0)}for(let R=1;R<=c;R++)for(let Y=0;Y<H;Y++){let G=u?U(M[Y],ue[Y],V):M[Y];b?(E.copy(A.normals[R]).multiplyScalar(G.x),w.copy(A.binormals[R]).multiplyScalar(G.y),D.copy(v[R]).add(E).add(w),_e(D.x,D.y,D.z)):_e(G.x,G.y,d/c*R)}for(let R=p-1;R>=0;R--){let Y=R/p,G=f*Math.cos(Y*Math.PI/2),Z=g*Math.sin(Y*Math.PI/2)+x;for(let Q=0,Ce=P.length;Q<Ce;Q++){let pe=U(P[Q],j[Q],Z);_e(pe.x,pe.y,d+G)}for(let Q=0,Ce=L.length;Q<Ce;Q++){let pe=L[Q];ie=ne[Q];for(let T=0,S=pe.length;T<S;T++){let B=U(pe[T],ie[T],Z);b?_e(B.x,B.y+v[c-1].y,v[c-1].x+G):_e(B.x,B.y,d+G)}}}ee(),fe();function ee(){let R=s.length/3;if(u){let Y=0,G=H*Y;for(let Z=0;Z<$;Z++){let Q=k[Z];De(Q[2]+G,Q[1]+G,Q[0]+G)}Y=c+p*2,G=H*Y;for(let Z=0;Z<$;Z++){let Q=k[Z];De(Q[0]+G,Q[1]+G,Q[2]+G)}}else{for(let Y=0;Y<$;Y++){let G=k[Y];De(G[2],G[1],G[0])}for(let Y=0;Y<$;Y++){let G=k[Y];De(G[0]+H*c,G[1]+H*c,G[2]+H*c)}}i.addGroup(R,s.length/3-R,0)}function fe(){let R=s.length/3,Y=0;Te(P,Y),Y+=P.length;for(let G=0,Z=L.length;G<Z;G++){let Q=L[G];Te(Q,Y),Y+=Q.length}i.addGroup(R,s.length/3-R,1)}function Te(R,Y){let G=R.length;for(;--G>=0;){let Z=G,Q=G-1;Q<0&&(Q=R.length-1);for(let Ce=0,pe=c+p*2;Ce<pe;Ce++){let T=H*Ce,S=H*(Ce+1),B=Y+Z+T,oe=Y+Q+T,re=Y+Q+S,te=Y+Z+S;ke(B,oe,re,te)}}}function _e(R,Y,G){l.push(R),l.push(Y),l.push(G)}function De(R,Y,G){Ee(R),Ee(Y),Ee(G);let Z=s.length/3,Q=y.generateTopUV(i,s,Z-3,Z-2,Z-1);O(Q[0]),O(Q[1]),O(Q[2])}function ke(R,Y,G,Z){Ee(R),Ee(Y),Ee(Z),Ee(Y),Ee(G),Ee(Z);let Q=s.length/3,Ce=y.generateSideWallUV(i,s,Q-6,Q-3,Q-2,Q-1);O(Ce[0]),O(Ce[1]),O(Ce[3]),O(Ce[1]),O(Ce[2]),O(Ce[3])}function Ee(R){s.push(l[R*3+0]),s.push(l[R*3+1]),s.push(l[R*3+2])}function O(R){r.push(R.x),r.push(R.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return mv(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ia[s.type]().fromJSON(s)),new n(i,e.options)}},pv={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],h=e[s*3],c=e[s*3+1];return[new se(r,o),new se(a,l),new se(h,c)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],h=e[i*3],c=e[i*3+1],d=e[i*3+2],u=e[s*3],f=e[s*3+1],g=e[s*3+2],x=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(a-c)<Math.abs(o-h)?[new se(o,1-l),new se(h,1-d),new se(u,1-g),new se(x,1-m)]:[new se(a,1-l),new se(c,1-d),new se(f,1-g),new se(p,1-m)]}};function mv(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ys=class n extends ql{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var un=class n extends Je{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),h=0,c=[],d=new I,u=new I,f=[],g=[],x=[],p=[];for(let m=0;m<=i;m++){let y=[],v=m/i,b=0;m===0&&o===0?b=.5/t:m===i&&l===Math.PI&&(b=-.5/t);for(let A=0;A<=t;A++){let w=A/t;d.x=-e*Math.cos(s+w*r)*Math.sin(o+v*a),d.y=e*Math.cos(o+v*a),d.z=e*Math.sin(s+w*r)*Math.sin(o+v*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),p.push(w+b,1-v),y.push(h++)}c.push(y)}for(let m=0;m<i;m++)for(let y=0;y<t;y++){let v=c[m][y+1],b=c[m][y],A=c[m+1][y],w=c[m+1][y+1];(m!==0||o>0)&&f.push(v,b,w),(m!==i-1||l<Math.PI)&&f.push(b,A,w)}this.setIndex(f),this.setAttribute("position",new be(g,3)),this.setAttribute("normal",new be(x,3)),this.setAttribute("uv",new be(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Dr=class n extends Je{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],h=[],c=new I,d=new I,u=new I;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){let x=g/s*r,p=f/i*Math.PI*2;d.x=(e+t*Math.cos(p))*Math.cos(x),d.y=(e+t*Math.cos(p))*Math.sin(x),d.z=t*Math.sin(p),a.push(d.x,d.y,d.z),c.x=e*Math.cos(x),c.y=e*Math.sin(x),u.subVectors(d,c).normalize(),l.push(u.x,u.y,u.z),h.push(g/s),h.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,p=(s+1)*(f-1)+g-1,m=(s+1)*(f-1)+g,y=(s+1)*f+g;o.push(x,p,y),o.push(p,m,y)}this.setIndex(o),this.setAttribute("position",new be(a,3)),this.setAttribute("normal",new be(l,3)),this.setAttribute("uv",new be(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Zs=class n extends Je{constructor(e=new Ws(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new I,l=new I,h=new se,c=new I,d=[],u=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new be(d,3)),this.setAttribute("normal",new be(u,3)),this.setAttribute("uv",new be(f,2));function x(){for(let v=0;v<t;v++)p(v);p(r===!1?t:0),y(),m()}function p(v){c=e.getPointAt(v/t,c);let b=o.normals[v],A=o.binormals[v];for(let w=0;w<=s;w++){let E=w/s*Math.PI*2,D=Math.sin(E),_=-Math.cos(E);l.x=_*b.x+D*A.x,l.y=_*b.y+D*A.y,l.z=_*b.z+D*A.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=c.x+i*l.x,a.y=c.y+i*l.y,a.z=c.z+i*l.z,d.push(a.x,a.y,a.z)}}function m(){for(let v=1;v<=t;v++)for(let b=1;b<=s;b++){let A=(s+1)*(v-1)+(b-1),w=(s+1)*v+(b-1),E=(s+1)*v+b,D=(s+1)*(v-1)+b;g.push(A,w,D),g.push(w,E,D)}}function y(){for(let v=0;v<=t;v++)for(let b=0;b<=s;b++)h.x=v/t,h.y=b/s,f.push(h.x,h.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new ia[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var st=class extends Hn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ou,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hi=class extends st{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new se(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Lo(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function gv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var $s=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},$l=class extends $s{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yh,endingEnd:yh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Mh:r=e,a=2*t-i;break;case bh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Mh:o=e,l=2*i-t;break;case bh:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let h=(i-t)*.5,c=this.valueSize;this._weightPrev=h/(t-a),this._weightNext=h/(l-i),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,c=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),x=g*g,p=x*g,m=-u*p+2*u*x-u*g,y=(1+u)*p+(-1.5-2*u)*x+(-.5+u)*g+1,v=(-1-f)*p+(1.5+f)*x+.5*g,b=f*p-f*x;for(let A=0;A!==a;++A)r[A]=m*o[c+A]+y*o[h+A]+v*o[l+A]+b*o[d+A];return r}},Jl=class extends $s{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,c=(i-t)/(s-t),d=1-c;for(let u=0;u!==a;++u)r[u]=o[h+u]*d+o[l+u]*c;return r}},Kl=class extends $s{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Fn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Lo(t,this.TimeBufferType),this.values=Lo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Lo(e.times,Array),values:Lo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Jl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $l(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Uo:t=this.InterpolantFactoryMethodDiscrete;break;case No:t=this.InterpolantFactoryMethodLinear;break;case za:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Uo;case this.InterpolantFactoryMethodLinear:return No;case this.InterpolantFactoryMethodSmooth:return za}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&gv(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===za,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=e[a],c=e[a+1];if(h!==c&&(a!==1||h!==e[0]))if(s)l=!0;else{let d=a*i,u=d-i,f=d+i;for(let g=0;g!==i;++g){let x=t[d+g];if(x!==t[u+g]||x!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*i,u=o*i;for(let f=0;f!==i;++f)t[u+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,h=0;h!==i;++h)t[l+h]=t[a+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=No;var Ji=class extends Fn{};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Uo;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var jl=class extends Fn{};jl.prototype.ValueTypeName="color";var Ql=class extends Fn{};Ql.prototype.ValueTypeName="number";var ec=class extends $s{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),h=e*a;for(let c=h+a;h!==c;h+=4)Vn.slerpFlat(r,0,o,h-a,o,h,l);return r}},Ur=class extends Fn{InterpolantFactoryMethodLinear(e){return new ec(this.times,this.values,this.getValueSize(),e)}};Ur.prototype.ValueTypeName="quaternion";Ur.prototype.DefaultInterpolation=No;Ur.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends Fn{};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Uo;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var tc=class extends Fn{};tc.prototype.ValueTypeName="vector";var nc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,d){return h.push(c,d),this},this.removeHandler=function(c){let d=h.indexOf(c);return d!==-1&&h.splice(d,2),this},this.getHandler=function(c){for(let d=0,u=h.length;d<u;d+=2){let f=h[d],g=h[d+1];if(f.global&&(f.lastIndex=0),f.test(c))return g}return null}}},xv=new nc,ic=class{constructor(e){this.manager=e!==void 0?e:xv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ic.DEFAULT_MATERIAL_NAME="__DEFAULT";var Nr=class extends Ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},oa=class extends Nr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ml=new Ve,wu=new I,Tu=new I,aa=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new br,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;wu.setFromMatrixPosition(e.matrixWorld),t.position.copy(wu),Tu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Tu),t.updateMatrixWorld(),ml.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ml),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ml)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},sc=class extends aa{constructor(){super(new qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=ko*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},la=class extends Nr{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new sc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var rc=class extends aa{constructor(){super(new Gs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Js=class extends Nr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.shadow=new rc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ca=class extends Je{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var gc="\\[\\]\\.:\\/",vv=new RegExp("["+gc+"]","g"),xc="[^"+gc+"]",_v="[^"+gc.replace("\\.","")+"]",yv=/((?:WC+[\/:])*)/.source.replace("WC",xc),Mv=/(WCOD+)?/.source.replace("WCOD",_v),bv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xc),Sv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xc),wv=new RegExp("^"+yv+Mv+bv+Sv+"$"),Tv=["material","materials","bones","map"],oc=class{constructor(e,t,i){let s=i||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},wt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(vv,"")}static parseTrackName(e){let t=wv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Tv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===h){h=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[s];if(o===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=oc;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yv=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");function ju(n,e,t,i){let s=e-n;if(Math.abs(s)>i*3||t>=.2)return e;let r=Math.min(Math.abs(s)*Math.exp(-t/.12),i*.75);return r<.5?e:e-Math.sign(s)*r}function Qu(n,e,t){let i=Math.max(0,Math.min(n,t));return i<=e?Math.round(610*i/Math.max(e,1)):610+Math.round(830*(i-e)/Math.max(1,t-e))}function ed(n){let e=Math.floor(n/60)%24,t=String(n%60).padStart(2,"0");return{label:(e%12||12)+":"+t+(e<12?" AM":" PM"),datetime:String(e).padStart(2,"0")+":"+t}}var Fr=new I;function wn(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Fr.copy(e),Fr[i]=0,Fr.normalize();let h=.5*o/(o+a),c=1-Fr.angleTo(n)/l;return Math.sign(Fr[t])===1?c*h:a/(o+a)+h+h*(1-c)}var ji=class extends Nn{constructor(e=1,t=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new I,l=new I,h=new I(e,t,i).divideScalar(2).subScalar(r),c=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,f=c.length/6,g=new I,x=.5/s;for(let p=0,m=0;p<c.length;p+=3,m+=2)switch(a.fromArray(c,p),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),c[p+0]=h.x*Math.sign(a.x)+l.x*r,c[p+1]=h.y*Math.sign(a.y)+l.y*r,c[p+2]=h.z*Math.sign(a.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/f)){case 0:g.set(1,0,0),u[m+0]=wn(g,l,"z","y",r,i),u[m+1]=1-wn(g,l,"y","z",r,t);break;case 1:g.set(-1,0,0),u[m+0]=1-wn(g,l,"z","y",r,i),u[m+1]=1-wn(g,l,"y","z",r,t);break;case 2:g.set(0,1,0),u[m+0]=1-wn(g,l,"x","z",r,e),u[m+1]=wn(g,l,"z","x",r,i);break;case 3:g.set(0,-1,0),u[m+0]=1-wn(g,l,"x","z",r,e),u[m+1]=1-wn(g,l,"z","x",r,i);break;case 4:g.set(0,0,1),u[m+0]=1-wn(g,l,"x","y",r,e),u[m+1]=1-wn(g,l,"y","x",r,t);break;case 5:g.set(0,0,-1),u[m+0]=wn(g,l,"x","y",r,e),u[m+1]=1-wn(g,l,"y","x",r,t);break}}};function Or(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Je,h=0;for(let c=0;c<n.length;++c){let d=n[c],u=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,f,c),h+=f}}if(t){let c=0,d=[];for(let u=0;u<n.length;++u){let f=n[u].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+c);c+=n[u].attributes.position.count}l.setIndex(d)}for(let c in r){let d=td(r[c]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,d)}for(let c in o){let d=o[c][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let u=0;u<d;++u){let f=[];for(let x=0;x<o[c].length;++x)f.push(o[c][x][u]);let g=td(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(g)}}return l}function td(n){let e,t,i,s=-1,r=0;for(let h=0;h<n.length;++h){let c=n[h];if(c.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=c.gpuType),s!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.array.length}let o=new e(r),a=0;for(let h=0;h<n.length;++h)o.set(n[h].array,a),a+=n[h].array.length;let l=new Nt(o,t,i);return s!==void 0&&(l.gpuType=s),l}var K=(n,e,t)=>new I(n,e,t),Se=(n,e=0)=>{let t=Math.sin(n*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function Ev(){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d"),i=t.createImageData(256,256),s=[];for(let o=0;o<150;o++)s.push([Se(o,1)*256,Se(o,2)*256,226+Se(o,3)*13]);for(let o=0;o<256;o++)for(let a=0;a<256;a++){let l=1e9,h=0;for(let u of s){let f=Math.abs(u[0]-a),g=Math.abs(u[1]-o);f=Math.min(f,256-f),g=Math.min(g,256-g);let x=f*f+g*g;x<l&&(l=x,h=u[2])}let c=(o*256+a)*4,d=(Se(a,o)-.5)*12;i.data[c]=i.data[c+1]=i.data[c+2]=h+d,i.data[c+3]=255}t.putImageData(i,0,0);let r=new ci(e);return r.wrapS=r.wrapT=_r,r.repeat.set(4,4),r.anisotropy=8,r}function nd(){let n=Ev();return{red:new hi({color:11867146,roughness:.34,metalness:.08,clearcoat:1,clearcoatRoughness:.07}),steel:new st({color:14080989,roughness:.48,metalness:.8,roughnessMap:n,side:ht}),bar:new st({color:13225937,roughness:.36,metalness:.9}),dark:new st({color:2303786,roughness:.58,metalness:.25}),grille:new st({color:3356989,roughness:.5,metalness:.45}),black:new st({color:723981,roughness:.5,metalness:.1}),rubber:new st({color:1513498,roughness:.93,metalness:0}),rim:new st({color:14015196,roughness:.34,metalness:.72}),blue:new st({color:1525670,roughness:.45,metalness:.2}),amber:new st({color:16751135,emissive:16747026,emissiveIntensity:.7,roughness:.3}),lens:new hi({color:329484,roughness:.04,metalness:.2,clearcoat:1,clearcoatRoughness:.02}),lamp:new st({color:16777215,emissive:16773592,emissiveIntensity:0,roughness:.3}),green:new st({color:1053970,emissive:9429866,emissiveIntensity:1.4}),white:new hi({color:15330540,roughness:.3,clearcoat:.6}),crate:new st({color:3112271,roughness:.6}),crate2:new st({color:14197050,roughness:.65}),brush:new st({color:4161446,roughness:.9}),film:new st({color:16777215,transparent:!0,opacity:.16,roughness:.25,side:ht,depthWrite:!1}),produce:new st({color:13195052,roughness:.55}),carbon:new hi({color:1776928,roughness:.42,metalness:.35,clearcoat:.6,clearcoatRoughness:.2}),shell:new hi({color:15856368,roughness:.26,clearcoat:.9,clearcoatRoughness:.12}),tank:new hi({color:15987951,roughness:.5,clearcoat:.3,emissive:9278088,emissiveIntensity:.16}),blade:new st({color:1711135,roughness:.5,metalness:.2,side:ht,transparent:!0}),blur:new ut({transparent:!0,depthWrite:!1,side:ht,uniforms:{a:{value:.3},c:{value:new Ae(2106410)}},vertexShader:"varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float a;uniform vec3 c;varying vec2 v;void main(){float r=length(v)*2.;gl_FragColor=vec4(c+smoothstep(.93,.98,r)*.35,a*(.45+.55*smoothstep(.1,.9,r))*smoothstep(1.,.985,r));}"}),tip:new st({color:14828314,roughness:.45}),ledR:new st({color:3145728,emissive:16722456,emissiveIntensity:3}),ledG:new st({color:12296,emissive:3538782,emissiveIntensity:2.4})}}var le=(n,e,t,i)=>{let s=new qe(n,e);return t&&s.position.copy(t),s.castShadow=s.receiveShadow=!0,i&&i.add(s),s},nt=(n,e,t,i=.012)=>new ji(n,e,t,3,Math.min(i,n/2.01,e/2.01,t/2.01));function kt(n,e,t,i,s,r,o=.006){let a=e.clone().sub(n),l=le(nt(t,i,a.length(),o),s,n.clone().add(e).multiplyScalar(.5),r);return l.quaternion.setFromRotationMatrix(new Ve().lookAt(a,K(0,0,0),Math.abs(a.y)>a.length()*.99?K(0,0,1):K(0,1,0))),l}function Zt(n,e,t,i,s){let r=e.clone().sub(n),o=le(new et(t,t,r.length(),18),i,n.clone().add(e).multiplyScalar(.5),s);return o.quaternion.setFromUnitVectors(K(0,1,0),r.normalize()),o}function Br(n,e,t,i){let s=n[1].clone().sub(n[0]).cross(n[3].clone().sub(n[0])).normalize().multiplyScalar(e),r=[],o=[],a=n.map(c=>c.clone().add(s)),l=(c,d,u,f)=>{for(let g of[c,d,u,c,u,f])r.push(g.x,g.y,g.z);o.push(0,0,1,0,1,1,0,0,1,1,0,1)};l(...n.slice().reverse()),l(...a);for(let c=0;c<4;c++){let d=(c+1)%4;l(n[c],n[d],a[d],a[c])}let h=new Je;return h.setAttribute("position",new be(r,3)),h.setAttribute("uv",new be(o,2)),h.computeVertexNormals(),le(h,t,null,i)}function vc(n,e,t,i,s){let r=new Ze,o=[],a=n*.57,l=e/2;[[a,-l*.72],[a+.012,-l*.9],[n*.78,-l],[n*.9,-l*.93],[n*.945,-l*.72],[n*.955,0],[n*.945,l*.72],[n*.9,l*.93],[n*.78,l],[a+.012,l*.9],[a,l*.72]].forEach(u=>o.push(new se(u[0],u[1])));let h=new qs(new Xs(o).getPoints(44),64);h.rotateZ(Math.PI/2),le(h,t.rubber,null,r);let c=[],d=15;for(let u=0;u<d;u++)for(let f of[-1,1]){let g=new ji(e*.62,n*.13,n*.105,1,.008),x=new Ve,p=(u+(f>0?.5:0))/d*Math.PI*2;x.makeRotationX(p).multiply(new Ve().makeTranslation(f*e*.235,n*.955,0)).multiply(new Ve().makeRotationY(f*.62)).multiply(new Ve().makeRotationZ(-f*.16)),g.applyMatrix4(x),c.push(g);let m=new ji(e*.1,n*.17,n*.1,1,.006);m.applyMatrix4(new Ve().makeRotationX(p+f*0+.085*1).multiply(new Ve().makeTranslation(f*e*.475,n*.88,0))),c.push(m)}le(Or(c),t.rubber,null,r);for(let u of[-1,1]){let f=[[0,.25],[n*.13,.25],[n*.15,.34],[n*.3,.36],[n*.33,.3],[n*.42,.28],[n*.46,.5],[n*.55,.62],[n*.585,.8],[n*.6,.8]].map(m=>new se(m[0],m[1]*e*.5)),g=new qs(f,48);g.rotateZ(-Math.PI/2*u);let x=le(g,i,null,r);x.material=i,x.material.side=ht;for(let m=0;m<5;m++){let y=le(new et(n*.035,n*.035,.012,6),t.bar,K(u*e*.19,Math.cos(m*1.2566)*n*.225,Math.sin(m*1.2566)*n*.225),r);y.rotation.z=Math.PI/2}let p=le(new et(n*.1,n*.12,e*.12,24),t.bar,K(u*e*.17,0,0),r);p.rotation.z=Math.PI/2}return s.add(r),r}function id(n){let e=new Ze,t=[],i=.3,s=new Ti,r=.385,o=(P,U)=>[P,U];s.moveTo(...o(1.085,.555)),s.lineTo(...o(.93,.66)),s.lineTo(...o(.44,.705)),s.lineTo(...o(-.865,.675)),s.lineTo(...o(-.885,.575)),s.lineTo(...o(-.8,.55)),s.absarc(-.633,.3,.352,2.1,.78,!0),s.lineTo(...o(-.33,.335)),s.lineTo(...o(.24,.335)),s.lineTo(...o(.3,.42)),s.absarc(.633,.3,.352,2.75,.62,!0),s.lineTo(...o(1.02,.37)),s.closePath();let a=new $i(s,{depth:r*2-.03,bevelEnabled:!0,bevelThickness:.015,bevelSize:.014,bevelSegments:4,curveSegments:28});a.translate(0,0,-r+.015),a.rotateY(-Math.PI/2),le(a,n.red,null,e);for(let P of[-1,1]){let U=le(nt(.012,.13,.44,.01),n.red,K(P*(r+.012),.485,-.02),e);U.material=n.red,le(nt(.008,.02,.1,.004),n.dark,K(P*(r+.019),.52,.1),e)}let l=new Ze;l.position.set(0,.452,1.066),l.rotation.x=.19,e.add(l),le(nt(.63,.235,.03,.014),n.grille,null,l);for(let P=0;P<6;P++)le(nt(.024,.125,.012,.01),n.black,K(-.235+P*.094,-.022,.0145),l);le(nt(.14,.024,.012,.011),n.black,K(0,.078,.014),l),le(nt(.11,.011,.01,.005),n.lamp,K(0,.078,.018),l);for(let P of[-1,1]){let U=le(nt(.075,.235,.05,.02),n.red,K(P*.345,0,-.016),l);U.rotation.y=P*.45;for(let H of[-.09,.09]){let $=le(new et(.008,.008,.01,10),n.bar,K(P*.295,H,.016),l);$.rotation.x=Math.PI/2}}le(nt(.5,.15,.62,.02),n.blue,K(0,.33,-.02),e),le(nt(.42,.12,1.5,.02),n.dark,K(0,.4,0),e);for(let P of[.633,-.633]){let U=le(new et(.035,.035,.72,16),n.dark,K(0,i,P),e);U.rotation.z=Math.PI/2;for(let H of[-1,1]){let $=vc(i,.19,n,n.rim,e);$.position.set(H*.395,i,P),t.push($)}}let h=new Ze;h.position.set(0,.735,.9),e.add(h),le(nt(.15,.1,.13,.014),n.dark,K(0,0,0),h),le(nt(.17,.014,.17,.006),n.dark,K(0,.055,.016),h),le(nt(.05,.04,.06,.01),n.dark,K(0,-.055,0),h);let c=le(new Dr(.031,.006,12,36),n.bar,K(0,0,.067),h),d=le(new un(.029,28,18,0,6.3,0,1.25),n.lens,K(0,0,.052),h);d.rotation.x=Math.PI/2,le(new un(.0045,10,8),n.green,K(.052,.03,.067),h);let u=[];for(let P of[-.285,.285]){let U=new Ze;U.position.set(P,.69,.865),e.add(U),le(new et(.043,.05,.03,24),n.black,K(0,.01,0),U),le(new et(.036,.038,.05,24),n.amber,K(0,.05,0),U),le(new et(.0375,.0375,.012,24),n.black,K(0,.05,0),U),le(new et(.03,.038,.032,24),n.black,K(0,.091,0),U),u.push(U)}let f=new Ze;f.position.set(0,.7,-.87),e.add(f);let g=0,x=.455,p=.4,m=1.31,y=1.325,v=0,b=-.235,A=.49,w=P=>K(P*p,g,m),E=P=>K(P*(p+.012),x,y),D=P=>K(P*(p+.012),A,b),_=P=>K(P*p,g,v),M=.006;Br([w(-1),w(1),E(1),E(-1)],M,n.steel,f),Br([_(1),_(-1),D(-1),D(1)],M,n.steel,f),Br([w(1),_(1),D(1),E(1)],M,n.steel,f),Br([_(-1),w(-1),E(-1),D(-1)],M,n.steel,f),Br([_(-1),_(1),w(1),w(-1)],M,n.steel,f);let L=.034;for(let P of[-1,1]){kt(w(P),E(P),L,L,n.bar,f),kt(_(P),D(P),L,L,n.bar,f),kt(E(P),D(P),L,L,n.bar,f),kt(w(P),_(P),L*.9,L*.9,n.bar,f);let U=w(P).lerp(_(P),.47),H=E(P).lerp(D(P),.41);kt(U,H,L*.9,L*.9,n.bar,f);for(let $ of[w(P),E(P),_(P),D(P)])for(let J of[0,1]){let j=le(new et(.005,.005,.006,8),n.dark,$.clone().add(K(P*.019,($.y>.2?-.03:.03)*(1+J),J?-.01:.01)),f);j.rotation.z=Math.PI/2}}kt(E(-1),E(1),L,L,n.bar,f),kt(D(-1),D(1),L,L,n.bar,f),kt(w(-1),w(1),L*.9,L*.9,n.bar,f),kt(_(-1),_(1),L*.9,L*.9,n.bar,f);let F=new Ze;F.position.set(0,.705,-.2),e.add(F),le(nt(.8,.03,1.34,.01),n.grille,null,F);for(let P=0;P<6;P++)le(nt(.74,.008,.02,.003),n.dark,K(0,.018,-.55+P*.22),F);kt(K(0,.56,-.82),K(0,.56,-1.14),.07,.06,n.bar,e);let k=le(new un(.045,20,14),n.dark,K(0,.56,-1.16),e);return{g:e,wheels:t,bed:f,deck:F,beacons:u,cam:h}}function sd(n){let e={},t=i=>e[i]={g:new Ze,spin:[],arms:[]};{let i=t("weeder"),s=i.g,r=-2.34;kt(K(0,.56,-1.16),K(0,.56,-1.75),.06,.055,n.bar,s),kt(K(-.3,.5,-1.72),K(.3,.5,-1.72),.06,.06,n.bar,s);for(let h of[-1,1])kt(K(h*.3,.5,-1.7),K(h*.3,.46,-2.2),.05,.05,n.dark,s);le(nt(.46,.2,.9,.03),n.dark,K(0,.5,-2.16),s);for(let h of[-1,1]){let c=new Ti;c.moveTo(-.32,0),c.lineTo(-.32,.2),c.quadraticCurveTo(-.3,.3,-.16,.33),c.lineTo(.26,.36),c.quadraticCurveTo(.4,.35,.42,.2),c.lineTo(.42,0),c.closePath();let d=new $i(c,{depth:.2,bevelEnabled:!0,bevelThickness:.025,bevelSize:.025,bevelSegments:5,curveSegments:14});d.rotateY(-Math.PI/2);let u=le(d,n.red,K(h*.245+.1,.56,-2.2),s)}le(nt(.2,.5,.62,.03),n.dark,K(0,.78,-2.2),s),le(nt(.16,.46,.2,.016),n.grille,K(0,1.04,-2.42),s),le(nt(.18,.15,.18,.012),n.dark,K(0,1.28,-2.42),s);let o=le(new un(.034,20,14),n.lens,K(0,1.28,-2.505),s);le(new un(.007,8,8),n.green,K(.05,1.32,-2.512),s);for(let h of[-1,1]){let c=vc(.3,.17,n,n.dark,s);c.position.set(h*.5,.3,r),i.spin.push(c)}let a=new Ti;a.moveTo(-.3,0),a.lineTo(-.22,.28),a.lineTo(.22,.24),a.lineTo(.26,0),a.closePath();let l=new $i(a,{depth:.86,bevelEnabled:!0,bevelThickness:.015,bevelSize:.015,bevelSegments:3});l.rotateY(Math.PI/2),le(l,n.grille,K(-.43,.42,-2.86),s),le(new et(.022,.022,.05,16),n.amber,K(.3,.73,-2.8),s);for(let h of[-1,1]){Zt(K(h*.42,.46,-2.62),K(h*.7,.44,-2.9),.026,n.dark,s),Zt(K(h*.7,.44,-2.88),K(h*.7,.44,-3.5),.026,n.dark,s),Zt(K(h*.7,.46,-3.46),K(h*.7,.2,-3.52),.018,n.dark,s);let c=new Ze,d=le(new Dr(.105,.04,14,36),n.rubber,null,c);d.rotation.y=Math.PI/2;let u=le(new et(.07,.07,.04,20),n.bar,null,c);u.rotation.z=Math.PI/2,c.position.set(h*.7,.145,-3.52),s.add(c),i.spin.push(c)}Zt(K(-.72,.44,-3.1),K(.72,.44,-3.1),.024,n.dark,s),Zt(K(-.72,.44,-3.4),K(.72,.44,-3.4),.02,n.dark,s);for(let h=0;h<7;h++){let c=-.54+h*.18;kt(K(c,.45,-3.1),K(c,.2,-3.16),.03,.02,n.red,s);let d=le(new ra(.03,.1,4),n.bar,K(c,.13,-3.17),s);d.rotation.x=Math.PI}}{let i=t("bed");i.fruit=[];let s=new un(.06,18,14);for(let r=0;r<90;r++){let o=le(s,r%5?n.produce:n.crate,K((Se(r,1)-.5)*.66,.05+Se(r,2)*.36+.02,.12+Se(r,3)*1.1));o.scale.setScalar(.85+Se(r,4)*.5),i.fruit.push(o)}}{let i=t("arms"),s=i.g,r=(o,a,l)=>{let h=new Ze;h.position.set(o,.72,a),s.add(h),le(new et(.1,.12,.08,32),n.dark,K(0,.04,0),h);let c=new Ze;c.position.y=.08,h.add(c),le(new et(.075,.085,.13,32),n.white,K(0,.065,0),c);let d=(p,m,y,v)=>{let b=new Ze;b.position.y=m,p.add(b);let A=le(new et(v*1.35,v*1.35,v*3,28),n.dark,null,b);return A.rotation.z=Math.PI/2,le(new sa(v,y-v,8,24),n.white,K(0,y/2,0),b),b},u=d(c,.17,.5,.05),f=d(u,.5,.44,.04),g=new Ze;g.position.y=.44,f.add(g);let x=le(new et(.05,.05,.11,24),n.dark,null,g);x.rotation.z=Math.PI/2,le(new et(.03,.034,.1,20),n.red,K(0,.08,0),g);for(let p of[-1,1])kt(K(p*.028,.12,0),K(p*.04,.19,0),.014,.02,n.dark,g),kt(K(p*.04,.19,0),K(p*.016,.25,0),.012,.018,n.bar,g);i.arms.push({j0:c,j1:u,j2:f,j3:g,side:l})};r(.16,.18,1),r(-.16,-.52,-1),le(nt(.26,.3,.2,.03),n.dark,K(0,.88,-.14),s)}{let i=t("load"),s=i.g;for(let r=0;r<3;r++)for(let o=0;o<3;o++){if(r===2&&o===2)continue;let a=new Ze;a.position.set((Se(r,o)-.5)*.03,.72+r*.29+.14,.2-o*.42),s.add(a);let l=(r+o)%2?n.crate:n.crate2;le(nt(.66,.26,.39,.02),l,null,a);for(let h of[-1,1])le(nt(.68,.03,.41,.01),l,K(0,h*.115,0),a),le(nt(.2,.045,.012,.01),n.black,K(0,.03,h*.196),a);for(let h of[-1,1])le(nt(.012,.045,.14,.01),n.black,K(h*.332,.03,0),a)}}{let i=t("clean"),s=i.g;kt(K(0,.56,-1.16),K(0,.5,-1.7),.06,.055,n.bar,s),le(nt(1.02,.46,.78,.07),n.red,K(0,.62,-2.06),s),le(nt(1.06,.16,.84,.04),n.dark,K(0,.33,-2.06),s),le(nt(.5,.02,.34,.01),n.dark,K(0,.86,-2.02),s),le(new et(.05,.06,.05,20),n.amber,K(.36,.88,-1.8),s);for(let l of[-1,1]){let h=vc(.2,.12,n,n.rim,s);h.position.set(l*.48,.2,-1.86),i.spin.push(h)}let r=[];for(let l=0;l<420;l++){let h=new Nn(.008,.13,.008);h.applyMatrix4(new Ve().makeRotationX(l*2.399).multiply(new Ve().makeTranslation((l/420-.5)*1.2,.12,0))),r.push(h)}let o=new Ze;le(Or(r),n.brush,null,o);let a=le(new et(.075,.075,1.22,24),n.dark,null,o);a.rotation.z=Math.PI/2,o.position.set(0,.19,-2.66),s.add(o),i.brush=o;for(let l of[-1,1])kt(K(l*.56,.4,-2.3),K(l*.63,.2,-2.66),.04,.06,n.dark,s);le(nt(1.24,.03,.34,.012),n.red,K(0,.37,-2.64),s)}return e}function rd(n){let e=new Ze,t=[],i=[],s=[],r=[],o=.76,a=(c,d,u)=>{let f=new Ze;return e.add(f),t.push({o:f,v:K(c,d,u)}),f},l=(c,d,u=.02)=>{let f=new Ti;for(let x=0;x<12;x++){let p=Math.floor(x/2)*Math.PI/3+(x%2?.3:-.3)+Math.PI/6+Math.PI/6,m=Math.cos(p)*c,y=Math.sin(p)*c;x?f.lineTo(m,y):f.moveTo(m,y)}f.closePath();let g=new $i(f,{depth:d,bevelEnabled:!0,bevelThickness:u,bevelSize:u,bevelSegments:4});return g.rotateX(-Math.PI/2),g};{let c=a(0,0,0);le(l(.23,.05,.008),n.dark,K(0,-.03,0),c),le(l(.2,.012,.004),n.carbon,K(0,-.06,0),c),le(nt(.17,.07,.1,.014),n.black,K(0,-.055,.2),c);for(let d of[-.04,.04])le(new un(.013,14,10),n.green,K(d,-.05,.251),c)}{let c=a(0,.42,0),d=.2,u=.235,f=.12,g=(A,w)=>f*Math.pow(Math.max(0,1-Math.pow(Math.abs(A/d),2.7)-Math.pow(Math.abs(w/u),2.7)),.52),x=72,p=22,m=[],y=[];for(let A=0;A<=p;A++)for(let w=0;w<=x;w++){let E=w/x*Math.PI*2,D=Math.cos(E),_=Math.sin(E),M=Math.sin(A/p*Math.PI/2),L=M/Math.pow(Math.pow(Math.abs(D),2.7)+Math.pow(Math.abs(_),2.7),1/2.7),F=D*L*d,k=_*L*u;if(m.push(F,A===p?-.012:g(F*.9995,k*.9995),k),A<p&&w<x){let P=A*(x+1)+w;y.push(P,P+1,P+x+1,P+1,P+x+2,P+x+1)}}let v=new Je;v.setAttribute("position",new be(m,3)),v.setIndex(y),v.computeVertexNormals();let b=le(v,n.shell,K(0,.035,0),c);b.material.side=ht;for(let[A,w]of[[-.034,-.012],[.012,.034]]){let E=[],D=[];for(let L=0;L<=40;L++){let F=(L/40*2-1)*u*.93;for(let k of[A,w])E.push(k,g(k,F)+.0016,F);if(L<40){let k=L*2;D.push(k,k+2,k+1,k+1,k+2,k+3)}}let M=new Je;M.setAttribute("position",new be(E,3)),M.setIndex(D),M.computeVertexNormals(),le(M,n.red,K(0,.035,0),c)}Zt(K(-.15,.02,-.15),K(-.15,.2,-.15),.007,n.black,c),le(new et(.036,.042,.02,28),n.shell,K(-.15,.205,-.15),c)}for(let c=0;c<6;c++){let d=c*Math.PI/3+Math.PI/6,u=Math.cos(d),f=Math.sin(d),g=(w,E)=>K(u*w,E,f*w),x=a(u*.34,.02,f*.34);Zt(g(.2,0),g(o,0),.0165,n.carbon,x),Zt(g(.2,0),g(.3,0),.027,n.black,x),Zt(g(.34,0),g(.4,0),.026,n.black,x),Zt(g(.355,0),g(.365,0),.0275,n.red,x),Zt(g(o-.09,0),g(o+.01,0),.024,n.black,x);let p=new Ze;p.position.copy(g(o,0)),x.add(p),le(new et(.044,.04,.05,28),n.black,K(0,.005,0),p),le(new et(.0455,.0455,.008,28),n.red,K(0,.036,0),p),le(new et(.043,.0445,.026,28),n.dark,K(0,.053,0),p),le(new et(.0455,.0455,.005,28),n.red,K(0,.0685,0),p);let m=f>.3||Math.abs(f)<.1&&0,y=m?n.ledR:n.ledG,v=le(nt(.022,.018,.012,.004),y,K(u*.047,.004,f*.047),p);v.rotation.y=-d+Math.PI/2,s.push({m:p,front:m});let b=new Ze;b.position.set(0,.088,0),p.add(b),le(new et(.018,.018,.02,16),n.black,null,b);for(let w of[0,Math.PI]){let E=new Yt(.335,.05,14,2),D=E.attributes.position;for(let M=0;M<D.count;M++){let L=D.getX(M)/.335+.5,F=D.getY(M)*(.5+1.1*Math.sin(Math.PI*Math.min(.94,.12+L*.8))),k=.42-L*.3;D.setXYZ(M,.012+L*.325,F*Math.sin(k)*1.2+L*L*.012,F*Math.cos(k))}E.computeVertexNormals();let _=le(E,n.blade,null,b);_.rotation.y=w}let A=new qe(new wi(.335,48),n.blur);A.rotation.x=-Math.PI/2,A.position.set(0,.09,0),p.add(A),i.push({o:b,d:c%2?1:-1}),Math.abs(f)>.3&&(Zt(g(o,-.02),g(o,-.215),.0085,n.black,x),le(new et(.015,.015,.03,14),n.black,g(o,-.2),x),le(new et(.018,.012,.036,14),n.tip,g(o,-.236),x),r.push(g(o,-.26)))}{let c=a(0,-.1,0);for(let d of[-1,1]){for(let u of[-.11,.11])Zt(K(d*.15,-.05,u),K(d*.29,-.5,u*1.5),.0125,n.black,c),Zt(K(d*.19,-.165,u*1.14),K(d*.2,-.2,u*1.17),.019,n.dark,c);Zt(K(d*.295,-.505,-.33),K(d*.295,-.505,.33),.0135,n.carbon,c);for(let u of[-1,1])Zt(K(d*.295,-.505,u*.2),K(d*.295,-.505,u*.37),.021,n.rubber,c)}}{let c=a(0,-.52,0),d=new ji(.33,.2,.44,6,.05),u=d.attributes.position;for(let f=0;f<u.count;f++){let g=u.getY(f),x=(g+.1)/.2,p=u.getZ(f);u.setX(f,u.getX(f)*(.74+x*.3)*(1-.05*Math.max(0,Math.sin(p*30)))),u.setZ(f,p*(.86+x*.14))}d.computeVertexNormals(),le(d,n.tank,K(0,-.25,0),c),le(new et(.06,.06,.03,32),n.black,K(0,-.142,-.12),c);for(let f of[-.02,.1])le(nt(.345,.204,.02,.03),n.black,K(0,-.249,f),c);le(nt(.1,.07,.07,.012),n.dark,K(0,-.36,.05),c)}{let c=a(0,.18,-.5);le(nt(.16,.1,.2,.014),n.dark,K(0,-.105,-.03),c),le(nt(.164,.02,.204,.006),n.red,K(0,-.085,-.03),c),Zt(K(.03,-.08,-.13),K(.05,-.05,-.17),.006,n.red,c)}{let c=a(0,-.12,.5);Zt(K(-.09,-.3,.28),K(.09,-.3,.28),.045,n.black,c),kt(K(0,-.2,.2),K(0,-.29,.27),.04,.03,n.dark,c),le(nt(.07,.05,.05,.01),n.dark,K(0,-.2,.235),c);let d=le(new un(.018,20,14),n.lens,K(0,-.2,.257),c)}return{g:e,parts:t,props:i,leds:s,nozzles:r,setEx:c=>{for(let d of t)d.o.position.copy(d.v).multiplyScalar(c)}}}var Ei=1.22,Tn=58.56,ft={uT:{value:0},uTravel:{value:0},uKeep:{value:1},uScan:{value:0},uEye:{value:new I(0,.75,1.1)},uFloor:{value:0},uSee:{value:0},uRow:{value:0},uWeed:{value:0},uLow:{value:0},uWash:{value:new I(0,0,0)},uGrow:{value:1},uBack:{value:0}},od=`uniform float uT,uTravel,uKeep,uScan,uFloor,uSee,uRow,uWeed,uLow,uGrow,uBack;uniform vec3 uEye,uWash;
#define ROW ${Ei}
#define LEN ${Tn}

float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float ridge(vec2 p){return (cos(6.2832*(p.x-ROW*.5)/ROW)*.055+(ns(p*3.1)-.5)*.05+(ns(p*9.)-.5)*.022)*(1.-uFloor);}
`,Av=(n,e="1.")=>`#include <fog_fragment>
 if(uScan>.001){float sd=distance(vW,uEye);float m=smoothstep(uScan,uScan-.25,sd)*uSee;vec3 vc=${n};vc*=exp(-sd*.032);gl_FragColor.rgb=mix(gl_FragColor.rgb,vc,m);float bd=exp(-abs(sd-uScan)*3.2)*step(uScan,44.)*uSee;gl_FragColor.rgb+=bd*vec3(.42,.75,.38);
 float pu=fract(uT*.16)*26.;gl_FragColor.rgb+=m*exp(-abs(sd-pu)*2.6)*vec3(.10,.22,.10)*smoothstep(26.,16.,pu);}`;function zr(n,e,t,i){return n.onBeforeCompile=s=>{Object.assign(s.uniforms,ft),s.vertexShader=od+`varying vec3 vW;varying vec4 vA;
`+(e.head||"")+s.vertexShader;for(let r in e)r!=="head"&&(s.vertexShader=s.vertexShader.replace(`#include <${r}>`,e[r]));e.project_vertex||(s.vertexShader=s.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>

#ifdef USE_INSTANCING
vW=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
#else
vW=(modelMatrix*vec4(transformed,1.)).xyz;
#endif
`)),s.fragmentShader=od+`varying vec3 vW;varying vec4 vA;
`+s.fragmentShader;for(let r in t)s.fragmentShader=s.fragmentShader.replace(`#include <${r}>`,t[r]);i&&(s.fragmentShader=s.fragmentShader.replace("#include <fog_fragment>",Av(i)))},n.customProgramCacheKey=()=>JSON.stringify([e,t,i]),n}function ad(n,e,t,i,s){let r=[],o=[],a=[],l=[],h=0,c=4;for(let u=0;u<n;u++){let f=u*2.399+Se(u,s)*.6,g=e*(.62+Se(u,s+1)*.5),x=i*(.35+Se(u,s+2)*.9)*(u<3?.35:1),p=Math.cos(f),m=Math.sin(f),y=(Se(u,s+3)-.5)*.5;for(let v=0;v<=c;v++){let b=v/c,A=x*g*(b*.35+b*b*.95),w=g*(b*1.18-b*b*(.28+x*.55)),E=t*Math.sin(Math.PI*Math.min(.96,.16+b*.84))*(b>.98?.05:1)*(1-b*.35),D=Math.cos(f+Math.PI/2+y*b),_=Math.sin(f+Math.PI/2+y*b);for(let M of[-1,0,1])r.push(p*A+D*E*M,w-(M?0:E*.42),m*A+_*E*M),o.push(-p*.5+D*M*.55,.8,-m*.5+_*M*.55),a.push(b,u/n);if(v<c){let M=h+v*3;l.push(M,M+1,M+3,M+1,M+4,M+3,M+1,M+2,M+4,M+2,M+5,M+4)}}h+=(c+1)*3}let d=new Je;return d.setAttribute("position",new be(r,3)),d.setAttribute("normal",new be(o,3)),d.setAttribute("aH",new be(a,2)),d.setIndex(l),d}function Cv(){let n=[],e=[],t=[],i=[],s=0;for(let o=0;o<13;o++){let a=o*2.399,l=.035+o*.0085,h=.12-o*.006,c=.062,d=Math.cos(a),u=Math.sin(a),f=(g,x,p)=>{n.push(d*(l+g*c*1.5)-u*x*c,h+p,u*(l+g*c*1.5)+d*x*c),e.push(d*.25,.95,u*.25),t.push(.75,o/13)};f(-.5,0,-.02),f(0,-.55,.012),f(0,.55,.012),f(.45,-.42,.006),f(.45,.42,.006),f(.9,0,-.02),i.push(s,s+2,s+1,s+1,s+2,s+4,s+1,s+4,s+3,s+3,s+4,s+5),s+=6}let r=new Je;return r.setAttribute("position",new be(n,3)),r.setAttribute("normal",new be(e,3)),r.setAttribute("aH",new be(t,2)),r.setIndex(i),r}function _c(n,e,t,i){let s=new ca;s.index=n.index;for(let c in n.attributes)s.setAttribute(c,n.attributes[c]);s.setAttribute("iP",new qi(new Float32Array(e),4)),s.instanceCount=e.length/4;let r=`float iz=mod(iP.y-uTravel+LEN*.5,LEN)-LEN*.5;float id=h1(iP.xz*7.3);vec2 xz=vec2(iP.x,iz);float ew=ns(xz*.7)*2.2-1.1;float lim=LEN*.5*uKeep;float alive=uKeep>.995?1.:smoothstep(lim+.5+ew*.4,lim-.5+ew*.4,max(abs(iP.x),abs(iz)));
   float path=uLow*(1.-smoothstep(.0,.5,abs(iP.x)));alive*=(1.-uFloor)*(1.-path)*smoothstep(.75,1.7,distance(cameraPosition,vec3(xz.x,.15,xz.y)));float sc=iP.w*alive*uGrow;float cr=cos(iP.z),sr=sin(iP.z);mat3 R=mat3(cr,0.,sr,0.,1.,0.,-sr,0.,cr);`,o="vec3 transformed=R*position*sc;float sw=sin(uT*1.7+iP.x*.9+iz*.5)+.6*sin(uT*3.1+iP.x*2.+iz*1.3);transformed.x+=sw*.035*aH.x*aH.x*sc;transformed.z+=sw*.02*aH.x*aH.x*sc;vec2 dw=xz-uWash.xy;float wl=length(dw)+.001;float wf=uWash.z*exp(-wl*wl*.42)*aH.x*aH.x*sc*(.8+.35*sin(uT*17.+wl*9.+iP.x*5.));transformed.xz+=dw/wl*wf*.26;transformed.y-=wf*.13;transformed+=vec3(iP.x,ridge(vec2(iP.x,iz+uTravel))-.005,iz);vA=vec4(aH,id,alive);",a=`attribute vec4 iP;attribute vec2 aH;
`,l=zr(new st({color:16777215,roughness:.62,side:ht}),{head:a,beginnormal_vertex:r+"vec3 objectNormal=normalize(R*normal);",begin_vertex:o},{color_fragment:t?`#include <color_fragment>
diffuseColor.rgb=mix(vec3(.05,.14,.035),vec3(.14,.30,.08),vA.y);`:`#include <color_fragment>
vec3 ca=mix(vec3(.035,.075,.018),vec3(.135,.30,.05),vA.x);ca=mix(ca,vec3(.34,.42,.11),smoothstep(.7,1.,vA.x)*.5);ca*=.78+vA.z*.5;diffuseColor.rgb=ca;`,emissivemap_fragment:`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*.16*vA.x+vec3(.36,.42,.045)*uBack*vA.x*vA.x*(.5+.7*vA.z);`},t?"mix(vec3(.10,.26,.14),vec3(1.,.66,.16),uWeed)*(.75+.35*vA.y)":"mix(vec3(.06,.24,.13),vec3(.74,1.,.62),max(vA.x,0.)*sqrt(max(vA.x,0.)))*(.8+.5*vA.z)*mix(1.,.5,uWeed)"),h=new qe(s,l);return h.frustumCulled=!1,h.receiveShadow=!0,h.castShadow=i,h.customDepthMaterial=zr(new Sr({depthPacking:uc,side:ht}),{head:a,begin_vertex:r+o},{},null),h}function ld(n){let e=new Ze,t=[],i=[],s=[],r=n?.6:.46,o=Math.floor(Tn/Ei);for(let x=0;x<o;x++)for(let p=0;p<Tn;p+=r){let m=x*1e3+p*10,y=(x-o/2+.5)*Ei;(Se(m,5)<.5?t:i).push(y+(Se(m,1)-.5)*.09,p+(Se(m,2)-.5)*.14,Se(m,3)*6.28,.8+Se(m,4)*.5)}for(let x=0;x<(n?260:520);x++){let p=Math.floor(Se(x,61)*o);s.push((p-o/2)*Ei+(Se(x,62)-.5)*.62+(Math.abs(p-o/2)<.5?.34:0),Se(x,63)*Tn,Se(x,64)*6.28,.9+Se(x,65)*.8)}e.add(_c(ad(n?7:11,.37,.0105,1.05,3),t,!1,!n),_c(ad(n?7:10,.33,.0112,1.3,40),i,!1,!n),_c(Cv(),s,!0,!n));let a=new Yt(64,64,320,n?60:80);a.rotateX(-Math.PI/2);let l=`vec2 q=vec2(vW.x,vW.z+uTravel);float n=ns(q*2.2)*.5+ns(q*7.)*.3+ns(q*23.)*.35+ns(q*61.)*.28;vec3 so=mix(vec3(.052,.031,.019),vec3(.185,.118,.074),n*.78);float ry=cos(6.2832*(vW.x-ROW*.5)/ROW);so*=.84+.2*ry;
   float tr=smoothstep(.12,.06,abs(abs(vW.x)-.395))*step(vW.z,.2)*(1.-uFloor);float tc=step(.5,fract(q.y*7.+abs(abs(vW.x)-.395)*9.));so*=1.-tr*(.24+.22*tc);
   float ed=max(abs(vW.x),abs(vW.z));float lim=LEN*.5*uKeep;so=mix(so,so*vec3(1.18,1.1,1.02)+.012,step(lim,ed));
   vec3 fl=vec3(.30,.31,.31)*(.93+.1*ns(q*1.3)+.05*ns(q*40.));vec2 jt=abs(fract(vW.xz/2.6+.5)-.5)*2.6;fl*=1.-.4*smoothstep(.014,.006,min(jt.x,jt.y));float st=smoothstep(.06,.05,abs(abs(vW.x)-1.25));fl=mix(fl,vec3(.78,.52,.06),st*.85);float dc=length(vW-cameraPosition);float rm=abs(fract(vW.x/ROW)-.5)*ROW;float gk=smoothstep(.34,.1,rm)*(.75+.5*ns(q*2.6))*smoothstep(11.,34.,dc)*step(ed,lim+(ns(q*.7)*2.2-1.1)*.4);so=mix(so,vec3(.075,.165,.028)*(.8+.5*ns(q*.35)),clamp(gk,0.,1.)*.92);so=mix(so,fl,uFloor);`,h=new qe(a,zr(new st({roughness:.96}),{beginnormal_vertex:"vec2 q0=vec2(position.x,position.z+uTravel);float e0=.05;float hh=ridge(q0);vec3 objectNormal=normalize(vec3(hh-ridge(q0+vec2(e0,0.)),e0,hh-ridge(q0+vec2(0.,e0))));",begin_vertex:"vec3 transformed=position;transformed.y+=hh;vA=vec4(hh,0.,0.,0.);"},{color_fragment:`#include <color_fragment>
${l}
diffuseColor.rgb=so;`,roughnessmap_fragment:"float roughnessFactor=mix(.97,.42,uFloor);",normal_fragment_maps:"{vec2 q=vec2(vW.x,vW.z+uTravel)*26.;float a=ns(q)+.6*ns(q*2.3);float b=ns(q+vec2(.35,0.))+.6*ns((q+vec2(.35,0.))*2.3);float c=ns(q+vec2(0.,.35))+.6*ns((q+vec2(0.,.35))*2.3);normal=normalize(normal+(viewMatrix*vec4(a-b,0.,a-c,0.)).xyz*(1.-uFloor)*.75*exp(-length(vW-cameraPosition)*.06));}"},"(vec3(.010,.024,.018)+vec3(.05,.13,.075)*smoothstep(.05,.0,abs(fract(vW.x/ROW)-.5)*ROW*.5-.0)*.0+vec3(.07,.17,.10)*smoothstep(.97,1.,cos(6.2832*(vW.z+uTravel)/.61))*.55+vec3(.09,.2,.12)*smoothstep(.965,1.,cos(6.2832*vW.x/(ROW*.5)))*.6+vec3(.5,.95,.5)*uRow*smoothstep(.034,.018,abs(abs(vW.x)-ROW*.5))*step(1.2,vW.z)*.9+vec3(.16,.34,.18)*uRow*step(abs(vW.x),ROW*.5)*step(1.2,vW.z)*.4)"));h.receiveShadow=!0,e.add(h);let c=new qe(new wi(520,64),zr(new st({roughness:1}),{},{color_fragment:`#include <color_fragment>
 vec2 c=vW.xz+vec2(0.,uTravel)*0.+vec2(ns(vW.zx*.011)*26.,ns(vW.xz*.013)*22.);float ba=(h1(floor(c/vec2(210.,170.)))-.5)*.5;c=mat2(cos(ba),-sin(ba),sin(ba),cos(ba))*c;vec2 bs=vec2(54.,40.);vec2 bi=floor(c/bs);float k0=h1(bi+3.1);bool fl=k0>.5;vec2 ff=fract(c/bs);float n=floor(2.+h1(bi+9.7)*4.99);float ac=fl?ff.x:ff.y,al=fl?ff.y:ff.x;float si=floor(ac*n);float k=h1(bi*7.3+si*1.7+.3);float fa=fract(ac*n);
 vec3 fc=k<.2?vec3(.145,.088,.05):k<.36?vec3(.205,.135,.078):k<.56?vec3(.055,.115,.03):k<.72?vec3(.085,.16,.035):k<.84?vec3(.15,.185,.05):k<.93?vec3(.235,.19,.075):vec3(.04,.082,.03);
 float dc=length(vW-cameraPosition),row=sin((fl?c.x:c.y)*(1.6+k*1.5))*exp(-dc*.0052);fc*=.84+.16*row+(ns(c*.16)-.5)*.34+(ns(c*.7)-.5)*.2;float wA=fl?bs.x/n:bs.y/n,bd=min(min(fa,1.-fa)*wA,min(al,1.-al)*(fl?bs.y:bs.x));fc=mix(vec3(.15,.12,.07)*(.8+.4*ns(c*.5)),fc,smoothstep(.35,1.25,bd));
 float tr=smoothstep(.66,.72,ns(c*.62+40.))*smoothstep(3.2,.8,bd)*step(.42,ns(c*.045+9.));fc=mix(fc,vec3(.026,.062,.02)*(.7+.7*ns(c*1.9)),tr);float cs=smoothstep(.42,.66,ns(vW.xz*.0075+uT*.012));fc*=mix(1.06,.62,cs*smoothstep(12.,60.,cameraPosition.y));diffuseColor.rgb=mix(fc,vec3(.30,.31,.31),uFloor);`},"vec3(.010,.024,.018)"));c.rotation.x=-Math.PI/2,c.position.y=-.12,c.receiveShadow=!1,e.add(c);let d=[];for(let x=0;x<4;x++){let p=[],m=x===3;for(let v=0;v<46;v++){let b=Se(v,x)*6.28,A=Se(v,x+6),w=m?1.6+A*4.6:2+A*2.6,E=m?.75*Math.sin(Math.PI*Math.min(1,.2+A*.8)):1.9*Math.sin(Math.PI*(.18+A*.74)),D=Math.sqrt(Se(v,x+9))*E,_=.34+Se(v,x+4)*.42,M=new Ys(_,0),L=M.attributes.position;for(let F=0;F<L.count;F++){let k=1+(Se(Math.round(L.getX(F)*90)+v,Math.round(L.getY(F)*90)+Math.round(L.getZ(F)*90))-.5)*.9;L.setXYZ(F,L.getX(F)*k,L.getY(F)*k*.8,L.getZ(F)*k)}M.computeVertexNormals(),M.translate(Math.cos(b)*D,w,Math.sin(b)*D),p.push(M.index?M.toNonIndexed():M)}let y=new et(.07,.15,2.6,6).toNonIndexed();y.translate(0,1.2,0),p.push(y),d.push(Or(p.map(v=>(v.deleteAttribute("uv"),v))))}let u=zr(new st({color:2569498,roughness:1}),{begin_vertex:"vec3 transformed=position*vec3(1.,1.-uFloor,1.);"},{},"vec3(.05,.12,.08)"),f=new Ze;e.add(f);{let x=u.onBeforeCompile;u.onBeforeCompile=p=>{x(p),p.fragmentShader=p.fragmentShader.replace("#include <fog_fragment>","{float ff=1.-exp(-fogDensity*fogDensity*vFogDepth*vFogDepth);gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,ff*.9);}")}}d.forEach((x,p)=>{let m=n?34:48,y=new Yi(x,u,m),v=new Ve,b=new zs,A=new Vn;for(let w=0;w<m;w++){let E=Se(w,p+70)*6.28,D=74+Se(w,p+80)**1.25*190,_=.75+Se(w,p+90)*.75,M=Math.cos(E)*D,L=Math.sin(E)*D;Math.abs(M)<9&&(M+=14*Math.sign(M||1)),b.set(0,Se(w,p)*6,0),v.compose(new I(M,-.1,L),A.setFromEuler(b),new I(_,_*(.85+Se(w,p+5)*.4),_)),y.setMatrixAt(w,v)}y.frustumCulled=!1,f.add(y)});let g=[];return[[430,41,.9,0],[330,27,1.7,1],[215,8.5,5,2],[150,4.4,26,3]].forEach(([x,p,m,y])=>{let v=y>1?900:360,b=[],A=[],w=[],E=(M,L)=>{let F=Math.floor(M),k=M-F,P=k*k*(3-2*k),U=H=>(H%L+L)%L;return Se(U(F),y+51)*(1-P)+Se(U(F+1),y+51)*P};for(let M=0;M<=v;M++){let L=M/v*Math.PI*2,F=Math.round(m*12),k=M/v*F,P=E(k,F)*.62+E(k*2,F*2)*.26+E(k*5,F*5)*.12;P=y<2?Math.min(.62,Math.max(0,(P-.3)*2.1))*1.5+E(k*9,F*9)*.05:.35+P*.65+(y===3?(E(k*7,F*7)-.5)*.4:0);for(let U of[0,1])b.push(Math.sin(L)*x,U?P*p:-4,Math.cos(L)*x),A.push(U?P:0);if(M<v){let U=M*2;w.push(U,U+2,U+1,U+1,U+2,U+3)}}let D=new Je;D.setAttribute("position",new be(b,3)),D.setAttribute("y",new be(A,1)),D.setIndex(w);let _=new qe(D,new ut({side:ht,depthWrite:!1,uniforms:{c:{value:new Ae},f:{value:new Ae}},vertexShader:"attribute float y;varying float v;void main(){v=y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 c,f;varying float v;void main(){gl_FragColor=vec4(mix(f,c,smoothstep(0.,.55,v)),1.);}"}));_.renderOrder=-9+y,_.frustumCulled=!1,_.k=y,g.push(_),e.add(_)}),{g:e,trees:f,soil:h,hills:g}}var cd=[-1520,4157,-1571,4143,-1610,3999,-1717,3887,-1693,3855,-1755,3821,-1719,3691,-1752,3713,-1758,3766,-1769,3662,-1841,3513,-1816,3478,-1857,3448,-1890,3357,-1889,3317,-1822,3362,-1848,3342,-1829,3321,-1882,3281,-1829,3270,-1884,3235,-1892,3067,-1924,3004,-1906,2896,-1942,2848,-1919,2801,-2002,2574,-1944,2595,-2017,2490,-2008,2402,-2059,2323,-1989,2294,-2063,2254,-2062,2144,-2160,1928,-2144,1888,-2172,1868,-2137,1813,-2169,1841,-2189,1813,-2208,1684,-2246,1656,-2234,1594,-2203,1635,-2129,1653,-2123,1694,-2110,1607,-2182,1596,-2259,1519,-2281,1439,-2264,1356,-2227,1348,-2163,1410,-2215,1325,-2262,1321,-2313,1199,-2316,1110,-2246,1053,-2182,1149,-2162,1066,-2195,1047,-2194,1009,-2228,1022,-2274,986,-2237,933,-2199,932,-2188,916,-2221,909,-2124,865,-2188,881,-2208,717,-2239,846,-2279,888,-2285,854,-2300,869,-2345,977,-2362,922,-2393,932,-2342,826,-2343,711,-2382,720,-2337,628,-2388,675,-2379,566,-2203,586,-2152,674,-2131,662,-2189,579,-2272,573,-2330,532,-2363,548,-2399,500,-2408,398,-2291,348,-2369,353,-2419,299,-2407,361,-2438,344,-2471,155,-2434,174,-2428,100,-2480,133,-2507,28,-2451,-193,-2227,-247,-2180,-160,-2081,-176,-2043,-147,-2021,-235,-1960,-246,-1938,-306,-1823,-300,-1807,-390,-1839,-489,-1747,-658,-1796,-750,-1836,-768,-1770,-836,-1586,-684,-1521,-682,-1434,-726,-1416,-797,-1334,-871,-1330,-1004,-1362,-1095,-1516,-1239,-1582,-1239,-1658,-1315,-1524,-1285,-1458,-1324,-1419,-1406,-1388,-1386,-1315,-1412,-1276,-1514,-1199,-1582,-1137,-1572,-1013,-1606,-956,-1657,-971,-1693,-1059,-1666,-1101,-1691,-1412,-1632,-1472,-1731,-1416,-1755,-1390,-1802,-1423,-1860,-1418,-1956,-1182,-2060,-1005,-2050,-856,-2143,-783,-2066,-758,-1847,-668,-1779,-574,-1731,-427,-1736,-290,-1693,-168,-1549,-8,-1501,523,-1520,716,-1488,772,-1313,740,-1273,795,-1214,907,-1195,1023,-1217,1106,-1300,1226,-1329,1252,-1371,1236,-1469,1367,-1600,1402,-1720,1499,-1738,1685,-1844,1782,-1821,1889,-1894,2022,-1887,2091,-1827,2116,-1668,1982,-1654,2040,-1511,2064,-1538,2110,-1506,2236,-1498,2322,-1545,2431,-1521,2595,-1582,2696,-1671,2859,-1745,2903,-1726,2917,-1628,2982,-1649,3103,-1599,3266,-1609,3376,-1634,3407,-1710,3656,-1775,3696,-1834,3910,-1783,3984,-1659,4073,-1705,4166,-1714,4217,-1700,4251,-1649,4360,-1683,4397,-1668,4567,-1759,4683,-1700,4770,-1600,4763,-1520,4821,-1522,4979,-1446,5029,-1471,5029,-1422,4836,-1277,4802,-1145,4827,-1062,4893,-1058,4913,-1028,4928,-802,4857,-721,4969,-726,4988,-632,4976,-446,4790,-354,4785,-269,4890,-255,4915,-168,4891,-41,4810,-51,4793,-8,4848,25,4776,88,4842,114,4862,69,4897,69,4931,151,5019,191,5050,282,5179,337,5234,411,5208,461,5148,477,5172,546,5068,618,5030,558,4972,561,4933,488,4773,630,4736,763,4647,901,4720,1049,4642,1112,4646,1166,4477,1183,4314,1053,4355,1013,4359,945,4330,827,4265,832,4262,799,4339,711,4325,619,4358,454,4200,286,4144,277,4051,310,3995,372,3703,290,3639,418,3393,282,3337,236,3303,143,3247,103,3016,55,2964,81,2824,-11,2824,41,2894,161,2828,237,2799,397,2714,440,2679,505,2673,616,2563,615,2505,555,2432,550,2389,583,2412,609,2362,753,2282,834,2296,891,2364,933,2433,1045,2364,1070,2310,1176,2245,1191,2223,1305,2142,1323,2101,1372,2048,1498,2095,1534,2094,1572,1987,1598,1978,1564,1902,1528,1881,1431,1825,1427,1792,1481,1790,1558,1687,1626,1659,1683,1483,1723,1448,1976,1426,1996,1333,1982,1347,2054,1300,2088,1273,2173,1194,2109,1129,2103,1005,2243,932,2270,957,2364,935,2406,995,2501,961,2528,836,2491,579,2554,516,2464,422,2503,395,2464,336,2455,319,2413,275,2408,217,2491,283,2638,268,2722,307,2789,288,2903,215,2865,142,2917,48,2896,-60,2921,-73,2978,-144,3012,-254,2927,-334,2926,-373,2991,-445,3019,-434,3122,-492,3114,-593,3167,-634,3228,-614,3274,-720,3328,-746,3256,-831,3233,-907,3336,-943,3315,-964,3352,-1010,3340,-1027,3394,-988,3384,-903,3479,-951,3503,-935,3597,-895,3587,-792,3663,-798,3770,-879,3811,-834,3839,-836,3886,-909,4013,-889,4045,-937,4127,-1029,4154,-1056,4110,-1150,4207,-1144,4240,-1248,4266,-1292,4248,-1325,4159,-1396,4099,-1433,4138],hd=[-4057,-4477,-3977,-4532,-3984,-4556,-4076,-4585,-4097,-4705,-4076,-4760,-4001,-4813,-3846,-4757,-3542,-4808,-3456,-4778,-3338,-4797,-3283,-4756,-3250,-4805,-3177,-4778,-3068,-4828,-3023,-4777,-2954,-4754,-2808,-4762,-2808,-4737,-2882,-4713,-2782,-4645,-2728,-4643,-2687,-4551,-2639,-4626,-2605,-4630,-2489,-4581,-2442,-4510,-2274,-4481,-2220,-4505,-2182,-4610,-2092,-4627,-2086,-4524,-1974,-4489,-1996,-4456,-2049,-4456,-2076,-4412,-2105,-4334,-2082,-4279,-1947,-4136,-1845,-4225,-1780,-4061,-1832,-4020,-1841,-3907,-1791,-3899,-1755,-3840,-1705,-3822,-1704,-3723,-1646,-3755,-1600,-3722,-1589,-3559,-1510,-3535,-1423,-3559,-1346,-3459,-1277,-3479,-1160,-3392,-1124,-3290,-1046,-3292,-950,-3189,-896,-2995,-852,-3e3,-815,-2961,-809,-2924,-901,-2752,-983,-2730,-1108,-2626,-1207,-2630,-1215,-2600,-1147,-2537,-1054,-2535,-1008,-2506,-1054,-2453,-1110,-2441,-1159,-2469,-1183,-2441,-1177,-2326,-1107,-2191,-1118,-2072,-1418,-1956,-1423,-1860,-1390,-1802,-1416,-1755,-1472,-1731,-1407,-1628,-1101,-1691,-1059,-1666,-971,-1693,-957,-1648,-1137,-1572,-1199,-1582,-1276,-1514,-1315,-1412,-1388,-1386,-1419,-1406,-1458,-1324,-1524,-1285,-1658,-1315,-1582,-1239,-1516,-1239,-1362,-1095,-1324,-896,-1416,-797,-1434,-726,-1521,-682,-1586,-684,-1758,-840,-1835,-773,-1758,-704,-1747,-658,-1839,-489,-1807,-390,-1823,-300,-1931,-311,-1954,-251,-1996,-231,-2021,-235,-2032,-298,-2127,-262,-2142,-332,-2062,-398,-2108,-412,-2116,-457,-2212,-415,-2231,-374,-2278,-372,-2227,-247,-2451,-193,-2382,-472,-2288,-512,-2321,-588,-2284,-652,-2272,-852,-2227,-879,-2253,-942,-2285,-927,-2271,-988,-2330,-956,-2304,-1017,-2331,-1050,-2282,-1103,-2334,-1092,-2391,-1144,-2318,-1168,-2356,-1250,-2419,-1243,-2459,-1195,-2446,-1284,-2481,-1274,-2486,-1220,-2539,-1226,-2426,-1319,-2510,-1393,-2535,-1373,-2565,-1461,-2510,-1483,-2586,-1506,-2432,-1586,-2415,-1573,-2423,-1603,-2492,-1577,-2568,-1537,-2534,-1607,-2390,-1701,-2343,-1764,-2281,-1761,-2053,-1878,-2246,-1805,-2614,-1793,-2584,-1969,-2535,-2045,-2468,-2059,-2426,-2107,-2531,-2087,-2606,-2031,-2645,-2096,-2607,-2277,-2539,-2332,-2414,-2284,-2353,-2354,-2274,-2333,-2250,-2375,-2266,-2401,-2406,-2364,-2577,-2408,-2678,-2353,-2680,-2384,-2748,-2373,-2743,-2487,-2808,-2381,-2858,-2380,-2890,-2422,-2920,-2420,-2922,-2394,-2976,-2398,-2937,-2371,-2890,-2408,-2896,-2364,-2828,-2350,-2818,-2305,-2827,-2199,-2874,-2132,-2962,-2093,-3025,-2127,-2996,-2104,-3044,-2100,-3020,-2065,-3089,-2059,-2969,-2046,-2957,-1961,-3061,-2019,-3018,-1956,-3118,-1975,-3114,-1908,-2960,-1914,-2836,-1754,-2888,-1601,-3018,-1435,-3031,-1311,-3507,-1078,-3539,-1071,-3537,-1094,-3620,-1005,-3996,-859,-4071,-858,-4080,-830,-4298,-838,-4485,-928,-4677,-1047,-4942,-1273,-5172,-1586,-5530,-1901,-5564,-1997,-5616,-1982,-5835,-2196,-5937,-2324,-5984,-2438,-5947,-2539,-5862,-2602,-5886,-2552,-5864,-2519,-5742,-2535,-5772,-2448,-5732,-2394,-5481,-2462,-5438,-2512,-5447,-2568,-5417,-2572,-5411,-2498,-5353,-2476,-5303,-2529,-5275,-2524,-5243,-2600,-5185,-2539,-5018,-2661,-4825,-2682,-4641,-3023,-4519,-3100,-4497,-3167,-4521,-3224,-4554,-3250,-4619,-3189,-4624,-3061,-4708,-3058,-4774,-3120,-4784,-3079,-4840,-3069,-4870,-3114,-4890,-3079,-4866,-3050,-5149,-2978,-5259,-2867,-5382,-2881,-5742,-2972,-6057,-3140,-6256,-3278,-6307,-3345,-6285,-3388,-6351,-3380,-6343,-3436,-6300,-3446,-6381,-3489,-6366,-3541,-6424,-3525,-6433,-3566,-6472,-3566,-6414,-3634,-6459,-3669,-6450,-3623,-6483,-3615,-6486,-3741,-6409,-3739,-6429,-3779,-6369,-3799,-6240,-3936,-6099,-3998,-6275,-3953,-6308,-3902,-6468,-3834,-6563,-3707,-6735,-3733,-6684,-3779,-6611,-3786,-6607,-3806,-6674,-3816,-6684,-3895,-6716,-3878,-6698,-3963,-6625,-4016,-6622,-4056,-6588,-4031,-6548,-4089,-6538,-4059,-6465,-4087,-6190,-4085,-6168,-4451,-6120,-4449,-6083,-4356,-6021,-4441,-5949,-4375,-5868,-4408,-5775,-4373,-5668,-4404,-5403,-4397,-5302,-4309,-5210,-4283,-4978,-4294,-4890,-4425,-4504,-4545,-4464,-4544,-4467,-4407,-4410,-4361,-4264,-4357,-4194,-4385,-4204,-4426,-4132,-4482];var ud="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",dd="float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}";function fd(){let n={top:{value:new Ae},mid:{value:new Ae},ho:{value:new Ae},hy:{value:.5},sun:{value:new I(0,0,0)},asp:{value:1},t:{value:0},cl:{value:0},st:{value:0},w:{value:new Ae},inv:{value:new Ve},cw:{value:new Ve}},e=new qe(new Yt(2,2),new ut({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:n,vertexShader:ud,fragmentShader:`varying vec2 v;uniform vec3 top,mid,ho,sun,w;uniform float hy,asp,t,cl,st;uniform mat4 inv,cw;${dd}
  void main(){float y=1.-v.y,d=hy-y;vec3 c=d<0.?ho:d<.34?mix(ho,mid,smoothstep(0.,.34,d)):mix(mid,top,smoothstep(.34,.98,d));vec4 q=inv*vec4(v*2.-1.,1.,1.);vec3 r=normalize((cw*vec4(q.xyz/q.w,0.)).xyz);
   vec2 sd=(vec2(v.x,y)-sun.xy)*vec2(asp,1.);float sl=length(sd);
   if(cl>0.&&r.y>.004){vec2 p=r.xz/(r.y+.11);float warp=fb(p*.55+3.);float n=fb(vec2(p.x*.5+warp*1.5,p.y*1.9)+vec2(t*.006,0.))*.72+fb(vec2(p.x*1.7,p.y*5.2)+warp*2.)*.34;float a=smoothstep(.5,.86,n)*smoothstep(.004,.09,r.y)*smoothstep(.95,.35,r.y)*cl;float lit=exp(-sl*2.1)*step(.001,sun.z);float edge=smoothstep(.5,.62,n)-smoothstep(.62,.9,n);vec3 k=mix(mix(c*.86,mid,.35),w,.28+.62*lit+.2*edge);c=mix(c,k,a*.78);}
   if(st>0.&&r.y>0.){vec2 g=vec2(atan(r.x,r.z)*120.,r.y*150.);vec2 i=floor(g),f=fract(g)-.5;float k=h2(i);vec2 o=(vec2(h2(i+7.),h2(i+13.))-.5)*.7;float s=smoothstep(.11,.0,length(f-o))*step(.86,k);c+=s*st*smoothstep(0.,.25,r.y)*(.35+.65*h2(i+3.))*(.8+.2*sin(t*2.+k*90.))*vec3(.85,.9,1.);}
   if(sun.z>0.){float R=.058;float disc=smoothstep(R,R*.93,sl);c=mix(c,vec3(2.3,2.15,1.8),disc*sun.z);c+=w*sun.z*(.3*exp(-max(0.,sl-R)*15.)+.15*exp(-sl*4.))*(1.-disc);}
   c+=(h2(gl_FragCoord.xy)-.5)/200.;gl_FragColor=vec4(c,1.);}`}));return e.frustumCulled=!1,e.renderOrder=-100,e.u=n,e}function pd(n,e){let t=(F=0,k=!1)=>new xn(4,4,{type:ri,samples:F,depthBuffer:k,minFilter:hn,magFilter:hn}),i=t(e?2:4,!0);i.depthTexture=new Hs(4,4,zn),i.texture.colorSpace=Ct,i.isXRRenderTarget=!0;let s=t(),r=t(),o=t(),a=t(),l=t(),h=t(),c=t(),d=t(),u=new Gs(-1,1,1,-1,0,1),f=new bi,g=new qe(new Yt(2,2));g.frustumCulled=!1,f.add(g);let x=(F,k)=>new ut({depthTest:!1,depthWrite:!1,toneMapped:!1,blending:kn,uniforms:F,vertexShader:ud,fragmentShader:`varying vec2 v;
`+k}),p=()=>({value:null}),m="float dist(float z){z=z*2.-1.;return 2.*.04*3200./(3200.04-z*3199.96);}",y=x({a:p(),z:p(),px:{value:new se},th:{value:.74}},"uniform sampler2D a,z;uniform vec2 px;uniform float th;void main(){vec3 c=vec3(0.);float s=0.;for(int i=0;i<4;i++){vec2 o=(vec2(float(i/2),mod(float(i),2.))-.5)*2.*px;vec3 k=clamp(texture2D(a,v+o).rgb,vec3(0.),vec3(2.5));if(!(k.r+k.g+k.b>=0.))k=vec3(0.);float l=max(k.r,max(k.g,k.b));c+=k*smoothstep(th,th+.3,l);float far=step(.99999,texture2D(z,v+o).r);s+=far*smoothstep(.5,1.02,dot(k,vec3(.4,.45,.15)));}gl_FragColor=vec4(c*.25,s*.25);}"),v=x({a:p(),d:{value:new se}},"uniform sampler2D a;uniform vec2 d;void main(){vec4 c=texture2D(a,v)*.1964;c+=(texture2D(a,v+d*1.411)+texture2D(a,v-d*1.411))*.2969;c+=(texture2D(a,v+d*3.294)+texture2D(a,v-d*3.294))*.0945;c+=(texture2D(a,v+d*5.176)+texture2D(a,v-d*5.176))*.0104;gl_FragColor=c;}"),b=x({a:p(),s:{value:new se},asp:{value:1}},"uniform sampler2D a;uniform vec2 s;uniform float asp;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){vec2 d=(s-v)/34.*.94,p=v+d*h(gl_FragCoord.xy);float k=0.,w=1.;for(int i=0;i<34;i++){k+=texture2D(a,p).a*w;w*=.966;p+=d;}float l=length((v-s)*vec2(asp,1.));gl_FragColor=vec4(vec3(k/25.*exp(-l*1.5)),1.);}"),A=x({a:p(),z:p(),f:{value:1.6}},`uniform sampler2D a,z;uniform float f;${m}void main(){float d=dist(texture2D(z,v).r),c=smoothstep(f,f*.35,d);vec3 k=clamp(texture2D(a,v).rgb,0.,4.);if(!(k.r+k.g+k.b>=0.))k=vec3(0.);gl_FragColor=vec4(k,1.)*(.02+c*.98);}`),w=x({a:p(),d:{value:new se}},"uniform sampler2D a;uniform vec2 d;void main(){vec4 c=vec4(0.);for(int i=0;i<22;i++){float r=sqrt((float(i)+.5)/22.),t=float(i)*2.39996;c+=texture2D(a,v+vec2(cos(t),sin(t))*r*d);}gl_FragColor=c/22.;}"),E=x({a:p(),b:p(),e:p(),r:p(),n:p(),t:{value:0},bl:{value:1},ry:{value:0},rc:{value:new Ae},dof:{value:1},vg:{value:1},gr:{value:1},bk:{value:0},asp:{value:1}},`uniform sampler2D a,b,e,r,n;uniform float t,bl,ry,dof,vg,gr,bk,asp;uniform vec3 rc;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
  void main(){vec3 c=texture2D(a,v).rgb;vec4 q=texture2D(n,v);float k=smoothstep(.06,.62,q.a)*dof;c=mix(c,q.rgb/max(q.a,.001),k);
   vec3 g=texture2D(b,v).rgb*.5+texture2D(e,v).rgb*.85;g*=mix(vec3(1.),vec3(1.,.8,.62),gr);c+=g*bl*max(vec3(0.),1.-c*.55);c+=rc*texture2D(r,v).r*ry*max(vec3(0.),1.-c*.6);c=max(c,0.);float hm=max(c.r,max(c.g,c.b));if(hm>.72){float n=.72+.28*(1.-exp(-(hm-.72)/.28));c=mix(c*n/hm,vec3(n),smoothstep(.95,2.4,hm)*.8);}c=mix(c,c*vec3(1.03,.975,.95),gr);c=clamp(c,0.,1.);
   float l=dot(c,vec3(.3,.59,.11));c=mix(c,c*c*(3.-2.*c),.22*gr);c=mix(c,mix(vec3(l),c,1.12),gr);c+=gr*(vec3(-.008,.002,.014)*(1.-smoothstep(0.,.4,l))+vec3(.014,.004,-.012)*smoothstep(.5,1.,l));
   vec2 p=(v-.5)*vec2(mix(1.,asp,.35),1.);c*=1.-vg*smoothstep(.32,1.02,length(p)*1.15)*.62;c+=(h(v*917.+fract(t)*61.)-.5)*.026*(1.-l*.5);c*=1.-bk;gl_FragColor=vec4(c,texture2D(a,v).a);}`),D=(F,k)=>{g.material=F,n.setRenderTarget(k),n.render(f,u)},_=4,M=4,L={main:i,u:E.uniforms,near:A.uniforms.f,th:y.uniforms.th,sun:new I(.5,.5,0),size(F,k){_=F,M=k,i.setSize(F,k);let P=(U,H)=>U.setSize(Math.max(2,Math.round(F/H)),Math.max(2,Math.round(k/H)));[s,r,l,h].forEach(U=>P(U,4)),[o,a].forEach(U=>P(U,12)),[c,d].forEach(U=>P(U,3))},render(F,k){let P=n.autoClear;n.setRenderTarget(i),n.clear(),n.render(F,k);let U=y.uniforms;U.a.value=i.texture,U.z.value=i.depthTexture,U.px.value.set(1/_,1/M),D(y,s);let H=(J,j,ne,ie)=>{v.uniforms.a.value=J.texture,v.uniforms.d.value.set(ne/J.width,ie/J.height),D(v,j)};L.sun.z>.01&&(b.uniforms.a.value=s.texture,b.uniforms.s.value.set(L.sun.x,1-L.sun.y),b.uniforms.asp.value=_/M,D(b,l),H(l,h,1,0),H(h,l,0,1)),H(s,r,1,0),H(r,s,0,1),H(s,o,1.2,0),H(o,a,0,1.2),L.lite||(H(a,o,2.2,0),H(o,a,0,2.2),H(a,o,3.6,0),H(o,a,0,3.6));let $=E.uniforms;if($.dof.value>.01){A.uniforms.a.value=i.texture,A.uniforms.z.value=i.depthTexture,D(A,c);let J=.021;w.uniforms.a.value=c.texture,w.uniforms.d.value.set(J*M/_,J),D(w,d),w.uniforms.a.value=d.texture,w.uniforms.d.value.set(J*.42*M/_,J*.42),D(w,c)}$.a.value=i.texture,$.b.value=s.texture,$.e.value=a.texture,$.r.value=l.texture,$.n.value=c.texture,$.ry.value=L.sun.z,$.asp.value=_/M,D(E,null),n.autoClear=P}};return L}function Rv(n){let t=n.flatMap(d=>d.filter((u,f)=>f%2===0)),i=n.flatMap(d=>d.filter((u,f)=>f%2)),s=Math.min(...t),r=Math.max(...t),o=Math.min(...i),a=Math.max(...i),l=Math.ceil((r-s)/.5),h=Math.ceil((a-o)/.5),c=new Uint8Array(l*h);for(let d of n)for(let u=0;u<h;u++){let f=o+(u+.5)*.5,g=[];for(let x=0,p=d.length;x<p;x+=2){let m=d[x],y=d[x+1],v=d[(x+2)%p],b=d[(x+3)%p];y>f!=b>f&&g.push(m+(f-y)/(b-y)*(v-m))}g.sort((x,p)=>x-p);for(let x=0;x+1<g.length;x+=2)c.fill(1,u*l+Math.max(0,Math.round((g[x]-s)/.5)),u*l+Math.min(l,Math.round((g[x+1]-s)/.5)))}return Object.assign((d,u)=>{let f=Math.floor((d-s)/.5),g=Math.floor((u-o)/.5);return f>=0&&g>=0&&f<l&&g<h&&c[g*l+f]===1},{x0:s,x1:r,z0:o,z1:a})}var Pv=60;function md(){let n=[cd,hd].map(_=>_.map(M=>M*Pv/1e3)),e=Rv(n),{x0:t,x1:i,z0:s,z1:r}=e,o=125e3,a=new Float32Array(o*3),l=new Float32Array(o),h=new Float32Array(o),c=new Ze,d=[[0,0,6]],u=7,f=()=>(u=u*16807%2147483647,u/2147483647),g=()=>Math.sqrt(-2*Math.log(1-f()*.9999))*Math.cos(6.2832*f()),x=()=>{let _,M;do _=t+f()*(i-t),M=s+f()*(r-s);while(!e(_,M));return[_,M]};for(let _=0;_<1250;_++)d.push([...x(),1.2+Math.pow(f(),3)*9]);let p=d.map((_,M)=>{let L=0,F=1e9;for(let k=0;k<d.length;k++)if(k!==M){let P=(d[k][0]-_[0])**2+(d[k][1]-_[1])**2;P<F&&(k<M||f()<.4)&&(F=P,L=k)}return L}),m=()=>{let _=f();if(_<.46){let M=d[Math.floor(f()*d.length)];return[M[0]+g()*M[2],M[1]+g()*M[2]*.8]}if(_<.66){let M=Math.floor(f()*d.length),L=d[M],F=d[p[M]],k=f(),P=Math.sin(k*3.14)*(M%7-3)*.8;return[L[0]+(F[0]-L[0])*k+P+g()*.4,L[1]+(F[1]-L[1])*k-P*.6+g()*.4]}return x()};for(let _=0;_<o;_++){let M=0,L=0;if(_)do[M,L]=m();while(!e(M,L));a[_*3]=M,a[_*3+1]=_?.5+f()*1.6:.22,a[_*3+2]=L,l[_]=_?Math.hypot(M,L)*(.72+f()*.56)+2:0,h[_]=f()}let y=[...l.keys()].sort((_,M)=>l[_]-l[M]),v=new Float32Array(o);y.forEach((_,M)=>{v[_]=M});let b={n:{value:1},t:{value:0},px:{value:1},a:{value:1},map:{value:0},dim:{value:.3}},A=new Je;A.setAttribute("position",new Nt(a,3)),A.setAttribute("o",new Nt(v,1)),A.setAttribute("s",new Nt(h,1)),A.setIndex(y),c.showFarmers=_=>{A.setDrawRange(0,_),b.n.value=_};let w=new Si(A,new ut({transparent:!0,depthWrite:!1,premultipliedAlpha:!0,blending:Gn,uniforms:b,vertexShader:"attribute float o,s;uniform float n,t,px,map,dim;varying vec3 c;void main(){vec4 m=modelViewMatrix*vec4(position,1.);float on=step(o,n-.5),fresh=on*exp(-max(0.,n-o)/(n*.1+.6))*(1.-map);float d=-m.z;gl_Position=projectionMatrix*m;float z=px*(1.15+s*s*2.1)*560./d;float k=clamp(z/1.5,.0,1.);gl_PointSize=min(max(z,1.7)*(1.+fresh*1.6),px*26.);float f=exp(-d*.0005);c=mix(vec3(1.,.56,.2),vec3(1.,.83,.56),s)*(s>.965?vec3(.72,.95,1.25):vec3(1.))*on*mix(.5,1.,k)*(.72+.28*sin(t*(1.+s*2.6)+s*80.))*(1.+fresh*2.2)*f*2.1*mix(1.,dim,map);}",fragmentShader:"uniform float a;varying vec3 c;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(c*a*(smoothstep(.5,.12,d)*.55+smoothstep(.24,.0,d)*.75),0.);}"}));w.frustumCulled=!1,w.renderOrder=3,c.add(w);let E={hz:{value:new Ae},n:{value:1}},D=new qe(new wi(3e3,96),new ut({uniforms:E,vertexShader:"varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 w;uniform vec3 hz;uniform float n;${dd}void main(){vec2 p=w.xz;float a=.35*sin(floor(p.x/190.)*3.+floor(p.y/150.)*5.);mat2 m=mat2(cos(a),-sin(a),sin(a),cos(a));vec2 q=m*p;vec2 ce=vec2(34.,21.),i=floor(q/ce),f=fract(q/ce);float k=h2(i),dd=distance(w,cameraPosition);float ln=smoothstep(.06,.0,min(min(f.x,1.-f.x)*1.6,min(f.y,1.-f.y)))*exp(-dd*.004);vec3 c=mix(vec3(.010,.014,.026),vec3(.020,.028,.040),k*.8+vn(p*.4)*.4);c=mix(c,vec3(.032,.040,.056),ln*.55);float r=length(p);c+=vec3(1.,.55,.2)*(.17*exp(-r*r*.16)+.05*exp(-r*.4));float far=1.-exp(-dd*dd*.0000011*mix(1.,.12,smoothstep(20.,900.,cameraPosition.y)));c=mix(c,hz,far);gl_FragColor=vec4(c,1.);}`}));D.rotation.x=-Math.PI/2,D.renderOrder=-5,c.add(D),c.u=b,c.gu=E,c.N=o;{let _=[];for(let F of n)for(let k=0,P=F.length;k<P;k+=2)_.push(F[k],1,F[k+1],F[(k+2)%P],1,F[(k+3)%P]);let M=new Je;M.setAttribute("position",new be(_,3));let L=new Qo(M,new ut({transparent:!0,depthWrite:!1,premultipliedAlpha:!0,blending:Gn,uniforms:b,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float map;void main(){gl_FragColor=vec4(vec3(1.,.68,.36)*map*.6,0.);}"}));L.frustumCulled=!1,L.renderOrder=2,c.add(L)}{let M=[],L=[];for(let P=0;P<250;P++){let[U,H]=x();M.push(U,5+f()*9,H),L.push(f(),f())}let F=new Je;F.setAttribute("position",new be(M,3)),F.setAttribute("q",new be(L,2));let k=new Si(F,new ut({transparent:!0,depthWrite:!1,premultipliedAlpha:!0,blending:Gn,uniforms:b,vertexShader:"attribute vec2 q;uniform float t,n,px;varying vec3 c;void main(){vec3 p=position;float a=q.x*6.28;p.xz+=vec2(cos(a),sin(a))*(abs(fract(t*.03*(.6+q.y)+q.y)-.5)*2.-.5)*12.;vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(px*(900./-m.z+1.6),px*9.);c=(fract(q.y*7.)<.5?vec3(1.,.2,.14):vec3(.3,1.,.5))*(.35+1.3*pow(max(0.,sin(t*3.+q.x*40.)),6.))*smoothstep(0.,1.,log(n)/11.-length(position.xz)/760.)*exp(m.z*.0012);}",fragmentShader:"varying vec3 c;void main(){gl_FragColor=vec4(c*smoothstep(.5,.05,length(gl_PointCoord-.5)),0.);}"}));k.frustumCulled=!1,k.renderOrder=4,c.add(k)}return c}function gd(){let n=new Ze;n.position.x=9.5,n.rotation.y=-.5;let e=new Ze,t=new st({color:14606292,roughness:.8,transparent:!0}),i=new st({color:4540481,roughness:.9,transparent:!0}),s=new st({color:2645792,roughness:.9,side:ht,transparent:!0}),r=new st({color:13970456,roughness:.46,transparent:!0}),o=new sn({color:14197801,transparent:!0,depthWrite:!1}),a=new sn({color:7235678,transparent:!0,depthWrite:!1}),l=(f,g,x,p,m)=>{let y=new I().subVectors(x,g),v=new qe(new et(p,p,y.length(),6),m);v.position.copy(g).addScaledVector(y,.5),v.quaternion.setFromUnitVectors(new I(0,1,0),y.normalize()),f.add(v)};for(let f of[-3,-4.1]){l(n,new I(-9.5,1.38,f),new I(9.5,1.38,f),.045,t);for(let g=-9.3;g<=9.3;g+=.68)l(n,new I(g,.13,f),new I(g,1.38,f),.012,t)}for(let f of[-5,-2.5,0]){let g=[];for(let x=0;x<=16;x++){let p=-9.5+19*x/16;g.push(new I(p,1.2+3.5*Math.sqrt(Math.max(0,1-(p/9.5)**2)),f))}n.add(new qe(new Zs(new Cr(g),32,.025,5),i))}let h=new Yi(new Ys(.13,0),s,1200),c=new Yi(new un(.045,6,5),r,280),d=new Ve;for(let f=0;f<h.count;f++){let g=(f%100-50)*.19+Math.sin(f*17.3)*.05,x=Math.floor(f/100),p=-3-x%2*1.1+Math.sin(f*11.7)*.22,m=1.58+Math.floor(x/2)*.17+Math.sin(f*13.1)*.13;d.makeScale(.8+f%4*.16,.35+f%3*.08,1.02+f%5*.06).setPosition(g,m,p),h.setMatrixAt(f,d)}for(let f=0;f<c.count;f++){let g=(f%56-28)*.34+Math.sin(f*9.7)*.06,x=-3-Math.floor(f/56)%2*1.1,p=1.28+Math.floor(f/112)*.18+Math.sin(f*4.1)*.07;d.makeTranslation(g,p,x),c.setMatrixAt(f,d)}n.add(h,c);for(let f=-18;f<=18;f+=4){let g=Math.abs(f)===2?o:a;l(e,new I(f,.035,-30),new I(f,.035,30),g===o?.018:.007,g)}for(let f=-30;f<=30;f+=5)l(e,new I(-25,.036,f),new I(25,.036,f),.008,a);let u=(f,g,x)=>{f.visible=x>.005;for(let p of g)p.opacity=x};return{house:n,yard:e,update(f,g){u(n,[t,i,s,r],f),u(e,[o,a],g)}}}var kr=class n extends qe{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new qt;let i=this,s=t.color!==void 0?new Ae(t.color):new Ae(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||n.ReflectorShader,h=t.multisample!==void 0?t.multisample:4,c=new Ln,d=new I,u=new I,f=new I,g=new Ve,x=new I(0,0,-1),p=new Dt,m=new I,y=new I,v=new Dt,b=new Ve,A=this.camera,w=new xn(r,o,{samples:h,type:ri}),E=new ut({name:l.name!==void 0?l.name:"unspecified",uniforms:fc.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});E.uniforms.tDiffuse.value=w.texture,E.uniforms.color.value=s,E.uniforms.textureMatrix.value=b,this.material=E,this.onBeforeRender=function(D,_,M){if(u.setFromMatrixPosition(i.matrixWorld),f.setFromMatrixPosition(M.matrixWorld),g.extractRotation(i.matrixWorld),d.set(0,0,1),d.applyMatrix4(g),m.subVectors(u,f),m.dot(d)>0)return;m.reflect(d).negate(),m.add(u),g.extractRotation(M.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(f),y.subVectors(u,x),y.reflect(d).negate(),y.add(u),A.position.copy(m),A.up.set(0,1,0),A.up.applyMatrix4(g),A.up.reflect(d),A.lookAt(y),A.far=M.far,A.updateMatrixWorld(),A.projectionMatrix.copy(M.projectionMatrix),b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(A.projectionMatrix),b.multiply(A.matrixWorldInverse),b.multiply(i.matrixWorld),c.setFromNormalAndCoplanarPoint(d,u),c.applyMatrix4(A.matrixWorldInverse),p.set(c.normal.x,c.normal.y,c.normal.z,c.constant);let L=A.projectionMatrix;v.x=(Math.sign(p.x)+L.elements[8])/L.elements[0],v.y=(Math.sign(p.y)+L.elements[9])/L.elements[5],v.z=-1,v.w=(1+L.elements[10])/L.elements[14],p.multiplyScalar(2/p.dot(v)),L.elements[2]=p.x,L.elements[6]=p.y,L.elements[10]=p.z+1-a,L.elements[14]=p.w,i.visible=!1;let F=D.getRenderTarget(),k=D.xr.enabled,P=D.shadowMap.autoUpdate;D.xr.enabled=!1,D.shadowMap.autoUpdate=!1,D.setRenderTarget(w),D.state.buffers.depth.setMask(!0),D.autoClear===!1&&D.clear(),D.render(_,A),D.xr.enabled=k,D.shadowMap.autoUpdate=P,D.setRenderTarget(F);let U=M.viewport;U!==void 0&&D.state.viewport(U),i.visible=!0},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),i.material.dispose()}}};kr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function xd(){We.tonemapping_pars_fragment=We.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`vec3 CustomToneMapping( vec3 color ) {
  if( toneMappingExposure < 10. ) return ACESFilmicToneMapping( color );
  color *= toneMappingExposure - 10.; float x = min( color.r, min( color.g, color.b ) ), o = x < .08 ? x - 6.25 * x * x : .04; color -= o; float p = max( color.r, max( color.g, color.b ) ); if( p < .76 ) return color;
  float d = .24, n = 1. - d * d / ( p + d - .76 ); color *= n / p; float g = 1. - 1. / ( .15 * ( p - n ) + 1. ); return mix( color, vec3( n ), g ); }`)}function yc(n,e){let t=new bi,i=e==="dark",s=new qe(new Nn(20,12,20),new sn({side:nn}));s.position.y=5,s.material.color.setScalar(i?.012:.62),t.add(s);let r=(l,h,c,d,u=[0,1,0])=>{let f=new qe(new Yt(l,h),new sn({side:ht}));f.material.color.setScalar(d),f.position.set(...c),f.lookAt(...u),t.add(f)};if(i)r(1.2,11,[0,8.6,0],5),r(1.1,11,[-4.4,7.4,0],3.4),r(1.1,11,[4.4,7.4,0],3.4),r(1,6.5,[-8.5,3.2,-4],15),r(1,6.5,[8.5,3.2,-4],15),r(9,.7,[0,4.6,9],2.6),r(5,2,[0,5,-9],3);else{r(7,9,[0,10.5,0],2.1),r(3,7,[-9,4,2],2.6),r(3,7,[9,4,2],2.6),r(1.4,8,[-9.2,4,-3],.02),r(1.4,8,[9.2,4,-3],.02),r(14,.9,[0,1.6,9.4],.03);let l=new qe(new Yt(20,20),new sn);l.material.color.setScalar(.5),l.rotation.x=-Math.PI/2,l.position.y=-.98,t.add(l)}let o=new Vs(n),a=o.fromScene(t,i?.012:.02).texture;return o.dispose(),a}function vd(n){let e=new kr(new Yt(30,30),{textureWidth:n?512:1024,textureHeight:n?512:1024,clipBias:.002,multisample:0,shader:{name:"PolishedFloor",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},k:{value:1}},vertexShader:"uniform mat4 textureMatrix;varying vec4 u;varying vec3 w;void main(){u=textureMatrix*vec4(position,1.);w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D tDiffuse;uniform float k;varying vec4 u;varying vec3 w;void main(){vec2 q=u.xy/u.w;vec3 c=vec3(0.);float n=0.;for(int i=0;i<16;i++){float a=float(i)*2.399,r=sqrt(float(i)/16.)*.0075;vec4 t=texture2D(tDiffuse,q+vec2(cos(a)*r,sin(a)*r*1.6));c+=min(t.rgb,vec3(4.));n+=1.;}c/=n;float d=length(w.xz);gl_FragColor=vec4(c*.2*k*smoothstep(6.5,.6,d),0.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor.a=0.;}`}});return e.rotation.x=-Math.PI/2,Object.assign(e.material,{transparent:!0,depthWrite:!1,blending:lc,blendSrc:ha,blendDst:ha,blendEquation:ti}),e}function ma(n,e,t,i,s){let r=document.createElement("canvas"),o=512;r.width=r.height=o;let a=r.getContext("2d");if(a.filter=`blur(${t}px)`,a.fillStyle="#000",s(a,o),!("filter"in a)||a.filter==="none"){a.clearRect(0,0,o,o);let h=a.createRadialGradient(o/2,o/2,0,o/2,o/2,o/2);h.addColorStop(0,"rgba(0,0,0,.6)"),h.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=h,a.fillRect(0,0,o,o)}let l=new qe(new Yt(n,e),new sn({map:new ci(r),transparent:!0,depthWrite:!1,opacity:i,fog:!1,toneMapped:!1}));return l.rotation.x=-Math.PI/2,l.a=i,l}var lt=n=>document.querySelector(n),ir=n=>[...document.querySelectorAll(n)],Zr=document.documentElement,Tc=matchMedia("(prefers-reduced-motion: reduce)"),Jt=Tc.matches,qn=(n,e=0,t=1)=>n<e?e:n>t?t:n,tt=(n,e,t)=>n+(e-n)*t,Pe=(n,e,t)=>qn((n-e)/(t-e)),yt=n=>n*n*(3-2*n),Iv=n=>n*n*n*(n*(n*6-15)+10),Lv=n=>1-(1-n)**3,Ta=n=>[n>>16&255,n>>8&255,n&255],Kt=(n,e,t)=>n.map((i,s)=>i+(e[s]-i)*t),ga=n=>`rgb(${n.map(Math.round).join(",")})`,Wn=(n,e,t,i,s)=>Pe(n,e,t)*(1-Pe(n,i,s)),Et=1,Fe=1,$t=!1,Mt=scrollY,Gt={},xa=[[0,197900,725542,2568266,.18,10335462,1.15,34,292,.2,1.1],[4.5,263697,1317165,3749454,.24,11058402,1.4,15,188,.24,1.08],[5.2,461336,1777720,11821887,.9,16751196,2.2,6,196,.3,1],[6.3,2503516,11563130,16758888,1,16756838,3,9,196,.36,1],[8,3367311,8365245,15127476,.4,16769208,3.3,30,232,.6,1.02],[12,3107485,7973318,13031126,.1,16774110,3.5,56,300,.72,1],[16,3827343,10334388,15519904,.4,16768168,3.6,34,318,.72,1.05],[18.4,2830162,10576234,16030300,1,16750672,2.4,10,300,.34,.98],[20.2,197900,725542,2568266,.2,10335462,1.15,34,292,.2,1.1]],Dv=n=>{let e=0;for(;e<xa.length-2&&n>xa[e+1][0];)e++;let t=xa[e],i=xa[e+1],s=qn((n-t[0])/(i[0]-t[0]));return t.map((r,o)=>[1,2,3,5].includes(o)?Kt(Ta(r),Ta(i[o]),s):tt(r,i[o],s))},_d=[0,0,0];var Uv=16119287;var va=[-45,0,-17],yd=[-45,1150,520],kd=[{id:"top",st:"field",a:0,b:0,k:[[0,[0,.65,5.4],[0,.68,0],32,{h:5.67,fog:.021,go:.45,oy:-.15,wide:1.5,my:-.08,grow:1.4}],[.55,[0,1.1,6.3],[0,.62,0],34,{h:6.1,fog:.019,go:.5,oy:-.08,wide:1.5,grow:1.4}],[1,[1.5,12,15],[0,.2,0],38,{h:6.7,fog:.008,go:.2,wide:1.5}]]},{id:"reach",st:"night",a:0,b:0,k:[[0,[1.2,1.7,8.6],[0,1.35,0],34,{h:20.2,oy:-.16,d:[0,1.5,0,.35,.04],wide:1.5,my:-.04}],[.1,[.6,1.8,8.4],[0,1.35,0],34,{h:20.2,oy:-.16,d:[0,1.6,0,.2,.04],wide:1.5,my:-.04}],[.8,yd,va,42,{h:20.2,oy:-.12,d:[0,8,2,0,.04],wide:1.9,my:-.1}],[1,yd.map((n,e)=>va[e]+(n-va[e])*1.04),va,42,{h:20.2,oy:-.12,d:[0,8,2,0,.04],wide:1.9,my:-.1}]]},{id:"spray",st:"field",w:1,a:0,b:Uv,k:[[0,[-1.5,.66,4.5],[0,1.22,-.4],37,{h:6.55,fog:.022,go:1.7,oy:.05,d:[0,1.98,-.4,.25,.15],sp:1,grow:1.7,wide:1.5,my:.12}],[1,[1.3,.62,4.2],[0,1.22,-.4],37,{h:7,fog:.022,go:1.7,oy:.05,d:[0,1.98,-.4,-.2,.15],sp:1,grow:1.7,wide:1.5,my:.12}]]},{id:"land",st:"field",a:0,b:0,k:[[0,[1.5,12,15],[0,.2,0],38,{h:6.7,fog:.008,wide:1.5}],[.22,[0,98,34],_d,40,{h:7.3,fog:.0022,oy:-.035,ox:.2,wide:2.15,my:.18}],[.61,[0,98,34],_d,40,{h:8,fog:.0022,oy:-.035,ox:.2,wide:2.15,my:.18}],[.83,[-3.5,1.3,5.8],[0,.65,0],32,{h:8.5,fog:.019,go:.4,ox:.17,wide:1.6,grow:1.3}],[1,[-3.5,1.15,5.8],[0,.65,0],32,{h:8.7,fog:.019,go:.4,ox:.17,wide:1.6,grow:1.3}]]},{id:"pehel",st:"field",a:0,b:0,k:[[0,[-3.5,1.15,5.8],[0,.65,0],32,{h:8.7,fog:.019,go:.4,ox:.17,wide:1.6,grow:1.3}],[.45,[-3,1,5.8],[0,.65,0],32,{h:9.5,fog:.019,go:.4,ox:.18,wide:1.7,grow:1.3}],[1,[3.2,1,5.8],[0,.65,0],32,{h:11.4,fog:.017,go:.4,ox:.18,wide:1.7,grow:1.3}]]},{id:"sense",st:"field",a:0,b:0,k:[[0,[3.2,1,5.8],[0,.65,0],32,{h:11.4,fog:.017,go:.4,ox:.18,wide:1.7,grow:1.3}],[.19,[.4,.84,2.4],[0,.735,.9],26,{h:12,fog:.017,wide:1.2}],[.26,[0,.737,1.2],[0,.735,.9],26,{h:12,fog:.017,wide:1}],[.269,[0,.737,1.2],[0,.735,.9],26,{h:12,fog:.017,wide:1}],[.27,[0,.78,1.3],[0,.42,6],54,{h:12,fog:.02,wide:1.05}],[.28,[0,.78,1.3],[0,.42,6],54,{h:12,fog:.02,wide:1.05}],[.68,[0,.78,1.3],[0,.42,6],54,{h:12,fog:.02,go:.25,wide:1.05}],[.8,[.1,.5,1.75],[.61,.3,3.05],30,{h:12,fog:.02,ox:.13,wide:1.2,my:.1}],[.85,[.2,.46,1.95],[.61,.3,3.05],26,{h:12,fog:.02,ox:.13,wide:1.2,my:.1}],[.93,[5,3.8,1],[1.1,.2,1.6],33,{h:12.3,fog:.017,ox:.1,wide:1.6,my:.12,grow:1.25}],[1,[-2.6,3.8,-9.2],[1.1,.2,1.6],33,{h:12.6,fog:.016,go:.7,ox:.1,wide:1.6,my:.12,grow:1.25}]]},{id:"mind",st:"field",a:0,b:0,k:[[0,[-2.6,3.8,-9.2],[1.1,.2,1.6],33,{h:12.6,fog:.016,go:.7,ox:.1,wide:1.6,my:.12,grow:1.25}],[.2,[-2.9,3.45,-8.8],[1.1,.2,1.5],29,{h:12.9,fog:.016,go:.7,ox:.03,wide:1.8,my:.12,grow:1.25}],[.65,[-3.6,3,-8.2],[1.1,.2,1.4],29,{h:13.4,fog:.016,go:.7,ox:.03,wide:1.8,my:.12,grow:1.25}],[1,[-6.8,1.55,3.6],[0,.62,-.8],34,{h:14.3,fog:.016,wide:1.8,oy:-.03}]]},{id:"arms",st:"field",a:0,b:0,k:[[0,[-6.8,1.55,3.6],[0,.62,-.8],34,{h:14.3,fog:.016,wide:1.8,oy:-.03}],[1,[-6.2,1.55,4.6],[0,.62,-.8],34,{h:18.3,fog:.016,wide:1.8,oy:-.03}]]},{id:"contact",st:"field",a:0,b:0,k:[[0,[0,.62,8.6],[0,1.2,0],33,{h:18.75,az:180,fog:.022,go:.5,oy:-.2,d:[1.5,1.35,1.9,-.3,.03],md:[.1,2.15,.6,-.2,.03],grow:1.6,wide:1.5,my:-.22}],[1,[0,.6,8.1],[0,1.2,0],33,{h:19.35,az:180,fog:.022,go:.5,oy:-.2,d:[1.45,1.42,1.9,-.25,.03],md:[.1,2.2,.6,-.2,.03],grow:1.6,wide:1.5,my:-.22}]]}],Dc={h:12,az:0,se:.05,rz:0,fog:0,go:0,ox:0,oy:0,mx:0,my:0,wide:1.3,ex:0,sp:0,rx:0,ry:0,lit:1,grow:1};for(let n of kd)n.k=n.k.map(([e,t,i,s,r])=>({p:e,pos:t,tgt:i,fov:s,d:null,...Dc,...r}));var Gd=[...document.querySelectorAll("main section")],Ri=Gd.map(n=>n.id),Qs=new Map(kd.map(n=>[n.id,n])),rs=1,os=0;function Vd(){os++,Et=Zr.clientWidth,Fe=innerHeight,$t=Et<=820;for(let n of Gd){let e=n.getBoundingClientRect();Gt[n.id]={y:e.top+scrollY,h:e.height}}rs=Math.max(1,Zr.scrollHeight-Fe),qd=Ld.clientWidth,Yd=Ld.clientHeight,Xr=Ii.clientWidth}function Nv(){for(let[n,e]of Ri.entries()){let t=Qs.get(e);if(!t)continue;let i=Gt[e],s=Qs.has(Ri[n-1]),r=Qs.has(Ri[n+1]),o=i.y+i.h;if(Mt<i.y-Fe*(s?.5:1)||Mt>=o-Fe*(r?.5:0))continue;let a=Pe(Mt,i.y,o-Fe),l=e==="reach"||e==="spray"?1-a:a,h=s&&t.st==="field"&&Qs.get(Ri[n-1]).st==="field",c=r&&t.st==="field"&&Qs.get(Ri[n+1]).st==="field",d=s&&!h?yt(Pe(Mt,i.y-Fe*.5,i.y)):1,u=r&&!c?yt(Pe(Mt,o-Fe,o-Fe*.5)):0,f=h?Pe(Mt,i.y-Fe*.5,i.y):1;return{s:t,p:l,previous:h?Qs.get(Ri[n-1]):null,bridge:f,in:d,out:u,open:t.w?d:1}}return null}var _a=lt("#clock"),Md=lt("#story-guide"),Fv=lt("#guide-chapter"),Ov={people:"Drone support",spray:"Safer spraying",story:"Since 2023",reach:"Farmers reached",top:"10:10 AM \xB7 Pehelwan",land:"The changing field",pehel:"Meet Pehelwan",sense:"Pehelwan Sense",mind:"Pehelwan Mind",arms:"Pehelwan Arms",compare:"Built for small farms",farmer:"The farmer decides",contact:"Day done. Field done."},bd="",Sd=NaN,wd=-1;function Bv(){if(Mt===Sd&&os===wd)return;Sd=Mt,wd=os;let n=Math.max(1,Gt.top.y),e=Mt<=n?.5*Mt/n:.5+.5*(Mt-n)/Math.max(1,rs-n);Md.style.setProperty("--guide-progress",`${(qn(e)*100).toFixed(2)}%`);let t=Mt+Fe*.5,i=Ri.find(s=>t<Gt[s].y+Gt[s].h)||"contact";i!==bd&&(bd=i,Md.dataset.section=i,Fv.textContent=Ov[i]||"")}var Td=-1;function zv(n){if(n===Td)return;Td=n;let{label:e,datetime:t}=ed(n);_a.textContent=e,_a.dateTime=t,_a.parentElement.style.setProperty("--hour",n%720/2+"deg"),_a.parentElement.style.setProperty("--minute",n%60*6+"deg")}function Ed(n,e){let t=n.k,i=0;for(;i<t.length-2&&e>=t[i+1].p;)i++;let s=t[i],r=t[i+1],o=Iv(Pe(e,s.p,r.p)),a={},l=o,h=u=>{let f=$t&&u.md||u.d;return typeof f=="function"?f():f};Math.max(s.pos[1],r.pos[1])>20&&s.pos[1]!==r.pos[1]&&(l=(Math.exp(tt(Math.log(s.pos[1]),Math.log(r.pos[1]),o))-s.pos[1])/(r.pos[1]-s.pos[1])),a.pos=s.pos.map((u,f)=>tt(u,r.pos[f],l)),a.tgt=s.tgt.map((u,f)=>tt(u,r.tgt[f],n.st==="night"?l:o)),a.fov=tt(s.fov,r.fov,o);for(let u in Dc)a[u]=tt(s[u],r[u],u==="fog"?l:o);let c=h(s),d=h(r)||c;return a.d=c&&c.map((u,f)=>tt(u,d[f],l)),a}var Ea=lt("#gl"),Mc=lt("#sky"),Ai=lt("#view"),kv=lt("#bg"),St,rt,at,Ot,Pi,Xn,ui,An,vn,mt,jt,Li,Wr,ts,Hd=[],as,En,qr,Sa=[],Cn,Yr=1,dn,Di,er,tr,Ec,nr,Tt,Yn,is,Wd=[],ns={},Aa,fn={},Ad="",Xd=[0,1,2,3].map(()=>new I),wa=!1;async function Gv(){St=new wr({canvas:Ea,antialias:!0,alpha:!0,powerPreference:"high-performance"}),St.setClearColor(0,0),St.shadowMap.enabled=!1,St.shadowMap.type=ac,xd(),St.toneMapping=cc;let n=innerWidth<=820;rt=new bi,rt.fog=new Jo(0,.014),at=new qt(30,1,.04,3200),ns={dark:yc(St,"dark"),light:yc(St,"light")},Ot=new Js(16777215,3),Ot.castShadow=!0,Ot.shadow.mapSize.setScalar(1024),Object.assign(Ot.shadow.camera,{left:-5.5,right:5.5,top:5.5,bottom:-5.5,near:1,far:60}),Ot.shadow.bias=-6e-4,Ot.shadow.normalBias=.012,rt.add(Ot,Ot.target),Pi=new oa(16777215,3811868,.6),rt.add(Pi),Xn=new Js(14674175,0),Xn.position.set(-6,3.4,-5),ui=new Js(16773602,0),ui.position.set(6,3.8,-5),rt.add(Xn,ui),mt=nd(),An=id(mt),jt=sd(mt),vn=new Ze,vn.add(An.g),rt.add(vn);for(let s in jt)jt[s].g.visible=!1,jt[s].a=0,vn.add(jt[s].g);jt.bed.fruit.forEach(s=>{s.home=s.position.clone(),An.bed.add(s),s.visible=!1}),An.deck.visible=!1,Li=ld(n),rt.add(Li.g),Aa=vd(n),rt.add(Aa),Wr=gd(),rt.add(Wr.house,Wr.yard),Wr.update(0,0),Li.g.children.forEach(s=>{s.customDepthMaterial&&(s.castShadow=!1)}),fn.bot=ma(2.3,3.5,13,.62,(s,r)=>{s.globalAlpha=.55,s.fillRect(r*.28,r*.16,r*.44,r*.68),s.globalAlpha=1;for(let o of[.28,.625])for(let a of[.2,.615])s.fillRect(r*o,r*a,r*.095,r*.15)}),fn.tool=ma(2.6,2.6,18,.5,(s,r)=>{s.globalAlpha=.6,s.fillRect(r*.26,r*.2,r*.48,r*.56)}),fn.tool.position.set(0,.003,-2.5),fn.drone=ma(4,4,46,.085,(s,r)=>{s.beginPath(),s.ellipse(r/2,r/2,r*.2,r*.2,0,0,7),s.fill()});for(let s in fn)fn[s].position.y=.003,rt.add(fn[s]);let e=document.createElement("canvas");e.width=e.height=128;{let s=e.getContext("2d"),r=s.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.12,"rgba(255,255,255,.55)"),r.addColorStop(.35,"rgba(255,255,255,.14)"),r.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=r,s.fillRect(0,0,128,128)}let t=new ci(e),i=(s,r,o,a)=>{let l=new jo(new Er({map:t,color:s,blending:Gn,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}));return l.scale.setScalar(r),l.position.copy(o),a.add(l),l};for(let s of An.beacons)Hd.push(i(16751146,.9,new I(0,.05,0),s));Ec=i(16770749,1.5,new I(0,.53,1.14),An.g),dn=rd(mt),dn.g.rotation.order="YXZ",rt.add(dn.g);for(let s of dn.leds)Wd.push(i(s.front?16726562:4063082,.3,new I(0,.004,0),s.m));{let s=n?2400:7500,r=[],o=[];for(let l=0;l<s;l++)r.push(Se(l,1),Se(l,2),Se(l,3)),o.push(l%4,Se(l,4)<.4?1:0);let a=new Je;a.setAttribute("position",new be(r,3)),a.setAttribute("e",new be(o,2)),Di=new Si(a,new ut({transparent:!0,depthWrite:!1,uniforms:{t:ft.uT,n:{value:Xd},on:{value:0},v:{value:0},px:{value:1},c:{value:new Ae}},vertexShader:"attribute vec2 e;uniform float t,on,v,px;uniform vec3 n[4];varying float a;varying float m;void main(){vec3 o=e.x<.5?n[0]:e.x<1.5?n[1]:e.x<2.5?n[2]:n[3];m=e.y;float L=mix(.75,1.7,m),u=fract(t/L+position.x),ag=u*L;float an=position.y*6.2832,r=sqrt(position.z)*mix(.5,.62,m)*pow(u,.62)+.012;vec3 p=o+vec3(cos(an)*r,0.,sin(an)*r);float fall=max(.1,o.y-.45);p.y-=fall*(1.-pow(1.-u,mix(1.5,2.2,m)))*mix(1.,.9,m);p.y+=m*smoothstep(.55,1.,u)*.16*position.x;p.z-=v*ag*mix(.35,.75,m)*u;p.x+=sin(t*.9+position.x*30.)*.06*m*u;vec4 q=modelViewMatrix*vec4(p,1.);a=on*smoothstep(0.,.05,u)*pow(1.-u,mix(.7,1.1,m));gl_Position=projectionMatrix*q;gl_PointSize=px*mix(1.1+position.x*1.5,12.+u*86.,m)/-q.z;}",fragmentShader:"uniform vec3 c;varying float a,m;void main(){float d=length(gl_PointCoord-.5);float k=m>.5?smoothstep(.5,0.,d)*.12:smoothstep(.5,.1,d)*.6;gl_FragColor=vec4(c,a*k);}"})),Di.frustumCulled=!1,rt.add(Di)}{let s={transparent:!0,depthWrite:!1,side:ht,blending:Gn,premultipliedAlpha:!0},r="varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",o=new et(.03,1,1,64,1,!0);o.translate(0,-.5,0),er=new qe(o,new ut({...s,uniforms:{t:ft.uT,a:{value:0}},vertexShader:r,fragmentShader:"uniform float t,a;varying vec2 v;void main(){float b=exp(-abs(fract(v.y+t*.3)-.5)*16.);gl_FragColor=vec4(vec3(1.,.96,.86)*a*(.03+.16*v.y*v.y*v.y+b*.07+smoothstep(.025,.0,v.y)*.34),0.);}"})),rt.add(er),tr=new qe(new Je,new ut({...s,depthTest:!1,uniforms:{t:ft.uT,a:{value:0}},vertexShader:r,fragmentShader:"uniform float t,a;varying vec2 v;void main(){float h=exp(-abs(fract(t*.42)-v.x)*9.);gl_FragColor=vec4(vec3(1.,.97,.9)*a*(.22+h),0.);}"}));let a=innerWidth<=820?[.62,2.2,1.7]:[.72,1.95,1.9];tr.geometry=new Zs(new Ws(new I(a[0],a[1]-.5,a[2]),new I(.1,1.8,1.35),new I(0,.82,.95)),60,.0055,8),tr.renderOrder=6,rt.add(tr)}ts=new la(16771524,0,22,.42,.75,1.3),ts.position.set(0,.62,1.15),ts.target.position.set(0,-.1,9),rt.add(ts,ts.target);{let s=n?120:260,r=[],o=[];for(let l=0;l<s;l++)r.push((Se(l,1)-.5)*13,Se(l,2)**1.6*3,(Se(l,3)-.5)*15),o.push(Se(l,4),Se(l,5));let a=new Je;a.setAttribute("position",new be(r,3)),a.setAttribute("s",new be(o,2)),as=new Si(a,new ut({transparent:!0,depthWrite:!1,premultipliedAlpha:!0,blending:Gn,uniforms:{t:ft.uT,c:{value:new Ae},a:{value:1},px:{value:1}},vertexShader:"attribute vec2 s;uniform float t,px;varying float v;void main(){vec3 p=position;p.x+=sin(t*.21+s.x*40.)*.5;p.y+=sin(t*.17+s.y*30.)*.18;p.z=mod(p.z-t*(.12+s.x*.22)+7.5,15.)-7.5;vec4 m=modelViewMatrix*vec4(p,1.);v=(.25+.75*s.y)*smoothstep(.3,1.6,-m.z)*smoothstep(13.,5.,-m.z);gl_Position=projectionMatrix*m;gl_PointSize=px*(3.+s.x*7.)/-m.z;}",fragmentShader:"uniform vec3 c;uniform float a;varying float v;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(c*v*a*smoothstep(.5,.05,d),0.);}"})),as.frustumCulled=!1,rt.add(as)}for(let s of[Tn/2,Tn/2*.5618]){let r=new Ze,o=new sn({color:16777215,transparent:!0,fog:!1,opacity:0,toneMapped:!1,depthTest:!1});for(let[a,l,h,c]of[[0,s,2*s,.22],[0,-s,2*s,.22],[s,0,.22,2*s],[-s,0,.22,2*s]]){let d=new qe(new Yt(h,c),o);d.rotation.x=-Math.PI/2,d.position.set(a,.7,l),d.renderOrder=5,r.add(d)}r.m=o,rt.add(r),Sa.push(r)}{let s=[];for(let c=1.3;c<17;c+=.25)s.push([0,c]);for(let c=0;c<=1.001;c+=.05)s.push([Ei-Math.cos(c*Math.PI)*Ei,17+Math.sin(c*Math.PI)*1.5]);for(let c=17;c>-12;c-=.25)s.push([2*Ei,c]);let r=[],o=[],a=[],l=0;s.forEach(([c,d],u)=>{let f=s[Math.min(u+1,s.length-1)],g=s[Math.max(u-1,0)],x=f[0]-g[0],p=f[1]-g[1],m=Math.hypot(x,p)||1;u&&(l+=Math.hypot(c-g[0],d-g[1]));for(let y of[-1,1])r.push(c+p/m*y*.2,.2,d-x/m*y*.2),o.push(y,l);if(u){let y=u*2;a.push(y-2,y-1,y,y-1,y+1,y)}});let h=new Je;h.setAttribute("position",new be(r,3)),h.setAttribute("uv",new be(o,2)),h.setIndex(a),qr=new qe(h,new ut({transparent:!0,depthWrite:!1,side:ht,uniforms:{t:ft.uT,p:{value:0},d:{value:l}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float t,p,d;varying vec2 v;void main(){float reveal=smoothstep(p*d,p*d-.6,v.y),edge=smoothstep(.77,.92,abs(v.x)),stripe=1.-smoothstep(.035,.11,abs(fract(v.y*.42+abs(v.x)*.36)-.5)),head=smoothstep(p*d-1.6,p*d,v.y),glow=exp(-abs(v.y-mod(t*5.,d+8.))*.7);float a=reveal*clamp(.12+edge*.76+stripe*.52+head*.3+glow*.15,0.,.98);gl_FragColor=vec4(vec3(1.),a);}"})),qr.frustumCulled=!1,rt.add(qr)}{En=new Ze,En.k=0;let s=new un(.062,18,14);for(let r=0;r<150;r++){let o=Se(r,31)*6.28,a=Math.sqrt(Se(r,32)),l=new qe(s,r%5?mt.produce:mt.crate);l.position.set(Math.cos(o)*a*.62,0,-1.62+Math.sin(o)*a*.5),l.y=.04+(1-a)*.4*Se(r,33)**.4,l.s=.85+Se(r,34)*.5,l.castShadow=l.receiveShadow=!0,En.add(l)}rt.add(En)}{Cn=new Ze,Cn.position.set(.61,.04,3.05);for(let s=0;s<11;s++){let r=s===4,o=[],a=[],l=[],h=r?3.9:s*2.399+.4,c=r?.52:.4+Se(s,4)*.2,d=r?.72:.25+Se(s,8)*.6;for(let g=0;g<=14;g++){let x=g/14,p=d*c*(x*.35+x*x*.95),m=c*(x*1.18-x*x*(.28+d*.5)),y=.017*Math.sin(Math.PI*Math.min(.97,.16+x*.84)),v=Math.cos(h+1.57),b=Math.sin(h+1.57);for(let A of[-1,0,1]){o.push(Math.cos(h)*p+v*y*A,m-(A?0:y*.4),Math.sin(h)*p+b*y*A);let w=r?.35+.65*Se(g,A+5):0,E=tt(.35,1,x*x);a.push(tt(.35*E,1,w),tt(.75*E,.6,w),tt(.36*E,.1,w))}if(g<14){let A=g*3;l.push(A,A+1,A+3,A+1,A+4,A+3,A+1,A+2,A+4,A+2,A+5,A+4)}}let u=new Je;u.setAttribute("position",new be(o,3)),u.setAttribute("color",new be(a,3)),u.setIndex(l);let f=new qe(u,new sn({vertexColors:!0,side:ht,fog:!1,toneMapped:!1}));Cn.add(f)}Cn.glow=i(16753978,.5,new I(-.16,.38,-.15),Cn),rt.add(Cn)}nr=fd(),rt.add(nr),Tt=pd(St,n),Tt.lite=!0,Yn=md(),Yn.visible=!1,rt.add(Yn);{let s=document.createElement("canvas");s.width=256,s.height=64;let r=s.getContext("2d");for(let a=0;a<60;a++){let l=40+Se(a,1)*176,h=26+Se(a,2)*14,c=10+Se(a,3)*24,d=r.createRadialGradient(l,h,0,l,h,c);d.addColorStop(0,"rgba(255,255,255,.11)"),d.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=d,r.fillRect(0,0,256,64)}let o=new ci(s);is=new Ze;for(let a=0;a<18;a++){let l=new qe(new Yt(1,1),new sn({map:o,transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1,opacity:.5})),h=-13-a*4.6,c=26+Se(a,5)*34;l.scale.set(c,1.6+Se(a,6)*2.2,1),l.position.set((Se(a,7)-.5)*80,.9+Se(a,8)*.9,h),l.x0=l.position.x,l.renderOrder=2,is.add(l)}rt.add(is)}n&&(Yr=.88),Uc(),rt.environment=ns.light,await St.compileAsync(rt,at),wa=!0}function Uc(){let n=Math.min(devicePixelRatio||1,1.5,Math.sqrt(12e5/(Et*Fe)))*Yr;St.setPixelRatio(n),St.setSize(Et,Fe,!1),at.aspect=Et/Fe;let e=St.getDrawingBufferSize(new se);Tt.lite||Tt.size(e.x,e.y),Yn.u.px.value=n,as.material.uniforms.px.value=n*Fe/700*3,Di.material.uniforms.px.value=n*Fe/700*4.4}var bc=["weeder","bed","arms","load","clean"],Ac=ir("#toolset button"),Vv=ir("#toolnote p"),Cd=lt("#knob"),Rd=-1,Qi=0,Ci=0,es=[0,0,1],Pd=!1;function Hv(n){let e=Ac[n],t=lt("#toolset");Ac.forEach((i,s)=>i.setAttribute("aria-pressed",s===n)),Vv.forEach((i,s)=>i.classList.toggle("on",s===n)),Cd.style.width=e.offsetWidth+"px",Cd.style.transform=`translateX(${e.offsetLeft}px)`,t.scrollWidth>t.clientWidth&&t.scrollTo({left:e.offsetLeft-(t.clientWidth-e.offsetWidth)/2,behavior:Jt?"auto":"smooth"})}var Id=n=>Math.min(4,Math.floor(Pe(n,.02,.98)*5));Ac.forEach((n,e)=>n.addEventListener("click",()=>{let t=Gt.arms;Nc(t.y+(.02+(e+.5)/5*.96)*(t.h-Fe))}));var gt=new I,Gr=(n,e,t,i,s)=>{if(!s){n.style.opacity!=="0"&&(n.style.opacity="0");return}gt.set(e,t,i).project(at),n.style.opacity=gt.z>1?0:s,n.style.transform=`translate(${((gt.x*.5+.5)*Et).toFixed(1)}px,${((-gt.y*.5+.5)*Fe).toFixed(1)}px)`},Sc=(n,e,t,i,s)=>{if(!s){n.style.opacity="0";return}gt.set(e,t,i).project(at);let r=(gt.x*.5+.5)*Et,o=(-gt.y*.5+.5)*Fe,a=Pe(r,Et*.15,Et*.23)*(1-Pe(r,Et*.73,Et*.83))*Pe(o,Fe*.13,Fe*.2)*(1-Pe(o,Fe*.73,Fe*.84));n.style.opacity=(gt.z>1?0:s*a).toFixed(3),n.style.transform=`translate(${r.toFixed(1)}px,${o.toFixed(1)}px)`},Wv=ir("[data-s]").map(n=>({e:n,s:n.dataset.s,w:n.dataset.w.split(" ").map(Number),o:-1})),Cc=[];ir(".fill").forEach(n=>{let e=n.innerHTML.split(/(<[^>]+>[^<]*<\/[^>]+>|\s+)/).filter(t=>t&&t.trim());n.innerHTML=e.map(t=>`<span>${t}</span>`).join(" "),Cc.push(...n.children)});var Ld=lt(".story-copy"),Ii=lt(".story-craft"),Xv=Ii.getAttribute("src"),qd=0,Yd=0,Xr=0,Dd=0,ya=!1,Ud=null;function qv(n){let{y:e,h:t}=Gt.story,i=Mt>e-Fe&&Mt<e+t&&!document.hidden,s=i&&!Jt;if(s!==ya&&(ya=s,Ii.src=ya?Ii.dataset.flying:Xv,Ii.style.removeProperty("transform"),Ii.style.removeProperty("opacity")),!i)return;let r=Jt?1:1-Pe(Mt,e,e+t-Fe);if(r!==Ud&&(Ud=r,Cc.forEach((y,v)=>{y.style.opacity=tt(.38,1,Pe(r*(Cc.length+6),v,v+6)).toFixed(3)})),!ya)return;Dd+=n;let o=Dd*Math.PI/16+r*Math.PI*1.4-1,a=.5+.43*Math.sin(o),l=Yd*(.08+.74*r+.13*Math.cos(o))-Xr*.42,h=yt(Pe(e+t-Fe-Mt,-Fe*.65,0)),c=yt(Pe(r,.8,1)),d=yt(Pe(e-Mt,0,Fe*.31)),u=tt(a,.5,c*.55),f=tt(-Xr,(qd-Xr)*tt(u,.5,d),h),g=-Xr*.65+8*Math.cos(o),x=tt(tt(l,g,c),-Fe*.55,d),p=4*Math.cos(o)-d*5,m=tt(.78,1,h)*(1-.42*d);Ii.style.transform=`translate3d(${f.toFixed(2)}px,${x.toFixed(2)}px,0) rotate(${p.toFixed(2)}deg) scale(${m.toFixed(3)})`,Ii.style.opacity=(h*(1-d)).toFixed(3)}var pt={};for(let n of["bar","count","lights","fw","scrim","black","nameB","te1","te2","tleaf","t61","t23","cue-drone","cue-pehel","cue-tool","ha","yr"])pt[n]=lt("#"+n);var Nd=0,Rc=0,Pc=0,Vr=0,Hr=0,Ma=0,ba=0;addEventListener("pointermove",n=>{n.pointerType==="mouse"&&(Rc=n.clientX/Et-.5,Pc=n.clientY/Fe-.5)},{passive:!0});var Fd=-1,wc=-1,Od,Bd;function Zd(n){requestAnimationFrame(Zd);let e=Math.min(.4,(n-Nd)/1e3||.016),t=Math.min(.05,e);Nd=n;let i=scrollY;if(Mt=Jt||Jr||ss!==null||wc!==os?i:ju(Mt,i,e,Fe),ss!==null&&Math.abs(i-ss)<=1&&(ss=null),qv(t),Bv(),(Jt||!St)&&Mt===Fd&&os===wc&&St===Od&&wa===Bd)return;Fd=Mt,wc=os,Od=St,Bd=wa;let r=Qu(Mt,Gt.top.y,rs);zv(r);let o=1-Math.exp(-e*5),a=1-Math.exp(-e*2.8),l=Nv();{let O=Mt+24,R=!1;for(let Y of Ri){let G=Gt[Y];O>=G.y&&O<G.y+G.h&&(R=["people","farmer"].includes(Y))}l&&O<Gt[l.s.id].y+Gt[l.s.id].h&&O>=Gt[l.s.id].y-Fe/2&&(R=l.s.st==="light"||l.s.st==="field"&&(l.open<.7&&l.s.a>0||l.out>.3&&l.s.b>0)),pt.bar.classList.toggle("lt",R),pt.bar.classList.toggle("clear",l?.s.id==="top")}for(let O of Wv){let R=0,Y=0;if(l&&l.s.id===O.s){let G=Pe(l.p,O.w[0],O.w[1]),Z=Pe(l.p,O.w[2],O.w[3]);R=(O.w[1]<=0?1:yt(G))*(O.w[2]>=1?1:1-yt(Z))*l.in*(1-l.out)*(l.s.w?Pe(l.open,.55,1):1),Y=((O.w[1]<=0?0:1-Lv(G))*26-(O.w[2]>=1?0:Z)*26)*(Jt?0:1)}R!==O.o&&(O.o=R,O.e.style.opacity=R.toFixed(3),O.e.style.visibility=R<.01?"hidden":"visible"),R>.01&&(O.e.style.transform=Y?`translate3d(0,${Y.toFixed(1)}px,0)`:"")}if(!l){Ai.style.visibility="hidden",lt("#iris").style.display="none";for(let O of[pt["cue-drone"],pt["cue-pehel"],pt["cue-tool"]])O.style.opacity="0";return}Ai.style.visibility="visible";let{s:h,p:c}=l,d=h.id,u=Ed(h,c),f=h.st==="field",g=h.st==="night",x=h.st==="dark",p=h.st==="light",m=l.in*(1-l.out);if(l.previous&&l.bridge<1){let O=Ed(l.previous,1),R=yt(l.bridge);for(let Y of["pos","tgt"])u[Y]=O[Y].map((G,Z)=>tt(G,u[Y][Z],R));for(let Y of["fov",...Object.keys(Dc)])u[Y]=tt(O[Y],u[Y],R)}if(g&&Fe<480&&(u.fov*=tt(1,1.24,Pe(c,.1,.8))),kv.style.background=ga(Kt(Ta(h.a),Ta(h.b),f?Pe(c,.4,.6):0)),h.w){let O=1-l.open,R=l.out,Y=Math.max(O,R*.55),G=Y*($t?5:9),Z=Y*13;Ai.style.clipPath=Y>.001?`inset(${Z}vh ${G}vw ${Z}vh ${G}vw round ${Math.min(36,Y*220).toFixed(1)}px)`:"none"}else Ai.style.clipPath="none";if(Ai.style.opacity=m.toFixed(3),d==="land"){let O=yt(Pe(c,.26,.48));ft.uKeep.value=c>.68?1:tt(1,.5618,O),pt.yr.textContent=Math.round(tt(1961,2023,O)),pt.ha.textContent=(.339*tt(1,.5618,O)**2).toFixed(2)}else ft.uKeep.value=1;if(Ai.dataset.scene!==d){Ai.dataset.scene=d;let O={reach:"card-call.webp",spray:"card-call.webp",duo:"hero.webp",contact:"hero.webp"}[d]||"farmer.jpg";Ai.style.setProperty("--poster","url(assets/"+O+")")}let y=1;if(g){let O=Pe(c,.1,.8);y=Math.round(Math.exp(Math.log(125e3)*(yt(O)*.55+O*.45)));let R=y.toLocaleString("en-IN");pt.count.textContent!==R&&(pt.count.textContent=R,pt.fw.textContent=y===1?"farmer reached.":"farmers reached.")}if(d==="arms"){let O=Id(c);O!==Rd&&(Rd=O,Hv(O))}if(!St||!wa){lt("#iris").style.display="none";for(let O of[pt["cue-drone"],pt["cue-pehel"],pt["cue-tool"]])O.style.opacity="0";return}d==="spray"&&(u.h=r/60),Ad!==h.st&&(Ad=h.st,Li.g.visible=f,Li.trees.visible=f,nr.visible=f||g,Yn.visible=g,Mc.style.background="none",Ea.style.opacity=1,Aa.visible=x,rt.environment=f?ns.light:g?ns.dark:ns[h.st],mt.envK=-1),ft.uT.value+=Jt?0:t;let v=Jt?0:u.go;ft.uTravel.value=(ft.uTravel.value+v*t)%(Tn*8),ft.uGrow.value=u.grow;let b=v*t/.3;for(let O of An.wheels)O.rotation.x+=b;for(let O in jt)for(let R of jt[O].spin)R.rotation.x+=b;let A=1,w=v>0?Math.sin(n*.011)*.004+Math.sin(n*.0173)*.003:0;vn.visible=!(d==="reach"||d==="spray"),vn.position.set(u.rx,w,($t?0:u.rz)-(1-A)*11),vn.rotation.set(0,u.ry,v>0?Math.sin(n*.0052)*.0035:0);let E=d==="arms",D=d==="mind"||d==="duo"||d==="sense"&&c>=.85?"weeder":null;if(E){let O=Id(c);D=bc[O]}if(E!==Pd){Pd=E;for(let O of bc)jt[O].a=O===D?1:0;Ci=D==="arms"||D==="load"?1:0,Qi=0}let _=E?yt(Pe(c,.37,.46))*(1-yt(Pe(c,.58,.66))):0,M=E?yt(Pe(c,.58,.69)):0;Wr.update(_,M),ft.uFloor.value=M;for(let O of bc){let R=jt[O],Y=D===O;if(R.a+=((Y?1:0)-R.a)*(Y?a:o*1.8),R.a<.012&&!Y&&(R.a=0),Y&&!E&&(R.a=1),O!=="bed"){R.g.visible=R.a>0;let G=1-yt(qn(R.a)),Z=O==="arms"||O==="load";R.g.position.set(0,Z?G*.2:0,Z?0:-G*6),R.g.scale.setScalar(Z?.001+.999*yt(qn(R.a)):1)}}Ci+=((E&&(D==="arms"||D==="load")?1:0)-Ci)*o,An.bed.visible=Ci<.97,An.bed.position.y=.7+yt(qn(Ci))*1.7,An.bed.scale.setScalar(1-.999*yt(Pe(Ci,.4,1))),An.deck.visible=Ci>.03,Qi+=((D==="bed"&&jt.bed.a>.75?1:0)-Qi)*a*.6,An.bed.rotation.x=-Qi*.56*(1-Ci);{let O=jt.bed;for(let R=0;R<O.fruit.length;R++){let Y=O.fruit[R],G=Y.home,Z=yt(Pe(Qi,.2+Se(R,9)*.35,.6+Se(R,9)*.4));Y.visible=D==="bed"&&O.a>.05&&Z<.98,Y.position.set(G.x,tt(G.y,.04,Math.min(1,Z*1.6)),tt(G.z,-.22,Z))}En.visible=E&&(D==="bed"&&Qi>.3||En.k>.02),En.k+=((D==="bed"?Pe(Qi,.4,.95):0)-En.k)*o,En.visible&&En.children.forEach((R,Y)=>{let G=yt(qn(En.k*1.5-Y/150*.5));R.scale.setScalar(Math.max(.001,G*R.s)),R.position.y=R.y+(1-G)*.35})}jt.clean.brush&&(jt.clean.brush.rotation.x-=t*7);for(let O of jt.arms.arms){let R=ft.uT.value*.75+(O.side>0?0:2.1),Y=Math.sin(R),G=Math.sin(R*.63+1);O.j0.rotation.y=(O.side>0?1.1:-1.1)+G*.5,O.j1.rotation.x=.34+Y*.2,O.j2.rotation.x=1.15-Y*.26,O.j3.rotation.x=.3+Y*.25}if(dn.g.visible=!!u.d,u.d){let O=dn.g,R=ft.uT.value,Y=u.pos[1]>20?.4:1,G=1-A;if(O.position.set(u.d[0]+Math.sin(R*.7)*.02*Y,u.d[1]+Math.sin(R*1.1)*.025*Y+G*2.4,u.d[2]-G*1.5),O.rotation.set(u.d[4]+Math.sin(R*.9)*.012+G*.12,u.d[3]+G*.25,Math.sin(R*.8+1)*.018),!Jt&&f&&u.pos[1]<20&&!u.ex){let Z=d==="top"||d==="contact"?1:.5;O.position.x+=Vr*.6*Z,O.position.y-=Hr*.16*Z,O.rotation.z-=(Rc-Vr)*.5*Z,O.rotation.x+=(Pc-Hr)*.3*Z}dn.setEx(u.ex);for(let Z of dn.props)Z.o.rotation.y+=Jt?0:Z.d*t*tt(31,.5,Pe(u.ex,0,.25));mt.blur.uniforms.a.value=tt(x?.2:.3,0,Pe(u.ex,0,.3)),mt.blur.uniforms.c.value.setHex(x?10133672:2106410),O.updateMatrixWorld(),Xd.forEach((Z,Q)=>Z.copy(dn.nozzles[Q]).applyMatrix4(O.matrixWorld))}Di.visible=u.sp>.01,Di.material.uniforms.on.value=u.sp,Di.material.uniforms.v.value=v,ft.uWash.value.set(u.d?u.d[0]:0,u.d?u.d[2]:0,u.d&&f&&u.d[1]<4?(1-Pe(u.d[1],1.7,3.4))*1.5:0);{let O=d==="duo"?Pe(c,.1,.34):0;er.visible=tr.visible=O>.01,O&&(er.position.copy(dn.g.position).y-=.5,er.scale.set(.95,dn.g.position.y-.55,.95),er.material.uniforms.a.value=O,tr.material.uniforms.a.value=Pe(c,.34,.5))}fn.bot.visible=(p||f)&&vn.visible,fn.drone.visible=(p||f)&&!!u.d,fn.tool.visible=E;{let O=D==="bed";fn.tool.material.opacity=fn.tool.a*(O?En.k*.7:Math.max(jt.weeder.a,jt.clean.a)),fn.tool.position.z=O?-1.66:-2.5,fn.tool.scale.setScalar(O?.72:1)}fn.drone.scale.setScalar(1+u.ex*.25);let F={weeder:[-.42,0,1.12],bed:[.2,.22,1.34],arms:[.72,.08,.56],load:[.72,.26,.82],clean:[-.14,-.03,1.08]}[D],k={weeder:1.3,arms:1.4,clean:1.3}[D]||1,P=E&&F?$t?[F[0],F[1],F[2]*k]:F:[0,0,1];es=E?es.map((O,R)=>O+(P[R]-O)*a):[0,0,1];let U=1-Math.exp(-t/.16);Vr+=(Rc-Vr)*U,Hr+=(Pc-Hr)*U;let H=Math.hypot(...u.pos.map((O,R)=>O-u.tgt[R])),$=u.tgt[2]+es[0],J=u.tgt[1]+es[1];at.position.set(u.tgt[0]+(u.pos[0]-u.tgt[0])*es[2],J+(u.pos[1]-u.tgt[1])*es[2],$+(u.pos[2]-u.tgt[2])*es[2]),!Jt&&H<40&&(at.position.x+=Vr*H*.04,at.position.y-=Hr*H*.02),at.lookAt(u.tgt[0],J,$);let j=Et/Fe;at.fov=$t?2*Math.atan(Math.tan(u.fov*Math.PI/360)*u.wide)*180/Math.PI:u.fov*(j<1.6?tt(1.4,1,Pe(j,1,1.6)):1);let ne=$t?u.mx:u.ox,ie=$t?u.my:u.oy;at.setViewOffset(Et,Fe,-ne*Et,ie*Fe,Et,Fe),at.updateMatrixWorld();let ue=Pe(c,.28,.85),V=d==="sense"?yt(Pe(c,.28,.39))*(1-yt(Pe(c,.85,1))):0,ee=Dv(u.h),fe=(O,R=1)=>{let Y=O+R*10;if(mt.envK!==Y){mt.envK=Y;for(let G in mt)mt[G].isMaterial&&(mt[G].envMapIntensity=O*(G==="steel"||G==="bar"||G==="rim"?1.15:1));Li.g.traverse(G=>{G.material&&"envMapIntensity"in G.material&&(G.material.envMapIntensity=O*.25)})}};if(f){let O=Kt(ee[3],ee[2],.18);rt.fog.color.setRGB(...O.map(Me=>Me/255),Ct),rt.fog.density=u.fog,Ot.color.setRGB(...ee[5].map(Me=>Me/255),Ct),Ot.intensity=ee[6]*1.08;let R=ee[7]*Math.PI/180,Y=(u.az||ee[8])*Math.PI/180,G=d==="mind"?-1.1:-.2;Ot.target.position.set(0,0,G);let Z=Y+(u.az?.62:0);Ot.position.set(Math.sin(Z)*Math.cos(R)*26,Math.sin(R)*26,G+Math.cos(Z)*Math.cos(R)*26),Pi.intensity=ee[9]*1.6,Pi.color.setRGB(...Kt(ee[1],ee[2],.7).map(Me=>Me/255),Ct),St.toneMappingExposure=ee[10]*(u.pos[1]>20?1.5:1.06),fe(u.h<8||u.h>17?1.15:ee[9]*.6);let Q=u.h<8||u.h>17,Ce=Q&&!V?ns.dark:ns.light;rt.environment!==Ce&&(rt.environment=Ce,mt.envK=-1);let pe=Math.max(1-Pe(u.h,4.4,6),Pe(u.h,18.8,19.8));Xn.color.setHex(pe>.5?10336511:16757865),ui.color.copy(Xn.color),Xn.intensity=ui.intensity=Q&&!V?tt(1.1,.9,pe):0;let T=Q&&!V;mt.red.clearcoat=T?.1:1,mt.red.roughness=T?.62:.34,mt.red.emissive.setHex(10097160),mt.red.emissiveIntensity=T?.62:0,T&&(mt.red.envMapIntensity=.4),ft.uBack.value=Q&&!V?(1-pe)*.5:0;{let Me=Kt(O,[10,14,12],V),Ue=Kt(Kt(ee[1],[26,34,58],.5),[3,9,7],V);Li.hills.forEach((Re,xe)=>{Re.visible=u.pos[1]<20,Re.material.uniforms.f.value.setRGB(...Kt(Me,V?[2,6,5]:Me,1).map(Oe=>Oe/255)),Re.material.uniforms.c.value.setRGB(...Kt(V?[2,6,5]:Me,Ue,V?.5:[.27,.38,.5,.62][xe]).map(Oe=>Oe/255))})}gt.set(0,0,-1).applyQuaternion(at.quaternion),gt.y=0,gt.normalize().multiplyScalar(5e3).add(at.position),gt.y=at.position.y,gt.project(at);let S=at.position.y>20?-Fe:qn((-gt.y*.5+.5)*Fe,-Fe,Fe*1.4),B=[2,6,5],oe=Kt(ee[1],[1,3,3],V),re=Kt(ee[2],B,V),te=Kt(O,B,V),we=ee[4]*(1-V),de=u.h>12;gt.set(Math.sin(Y),u.se,Math.cos(Y)).multiplyScalar(800).add(at.position).project(at);let ve=gt.z<1?(gt.x*.5+.5)*Et:-Et*2,Le=gt.z<1?(-gt.y*.5+.5)*Fe:S,He=we>.25&&gt.z<1&&u.pos[1]<20?A:0,ae=Fe*.062;{let Me=nr.u,Ue=(xe,Oe)=>xe.value.setRGB(...Oe.map(ot=>ot/255));Ue(Me.top,oe),Ue(Me.mid,re),Ue(Me.ho,te),Ue(Me.w,Kt(ee[3],[255,186,138],.6)),Me.hy.value=S/Fe,Me.sun.value.set(ve/Et,Le/Fe,He),Me.asp.value=Et/Fe,Me.t.value=ft.uT.value,Me.cl.value=V||u.pos[1]>20?0:1,Me.st.value=Math.max(1-Pe(u.h,4.4,5.8),Pe(u.h,18.9,19.8))*.8,Me.inv.value.copy(at.projectionMatrixInverse),Me.cw.value.copy(at.matrixWorld);let Re=ve>-Et*.4&&ve<Et*1.4?1:0;Tt.sun.set(ve/Et,Le/Fe,He*Re*($t?.4:d==="top"?.56:.55)),Ue(Tt.u.rc,Kt(ee[5],[255,146,66],.75)),Tt.u.bl.value=V?1.5:u.pos[1]>20?.12:tt(.28,.38,we),Tt.th.value=V?.42:.8,Tt.u.dof.value=Tt.lite||u.pos[1]>20?0:1,Tt.near.value=V?.8:d==="top"?2.3:d==="mind"?2.4:1.9,Tt.u.vg.value=V?.6:1,Tt.u.gr.value=V?.3:1,is.visible=!V&&u.pos[1]<20&&d!=="mind",is.children.forEach((xe,Oe)=>{xe.position.x=xe.x0+Math.sin(ft.uT.value*.05+Oe)*4,xe.material.opacity=(Q?.62:.3)*A,xe.material.color.setRGB(...Kt(te,ee[3],.5).map(ot=>Math.min(1,ot/255*1.04)))})}let it=d==="top"||d==="pehel";nr.visible=!it,Mc.style.background=it?`linear-gradient(to bottom, ${ga(ee[1])}, ${ga(ee[2])} 44%, ${ga(ee[3])} 72%)`:"none",as.material.uniforms.c.value.setRGB(...Kt(ee[3],[255,240,210],.4).map(Me=>Me/255))}else if(g){mt.red.clearcoat=1,mt.red.emissiveIntensity=0,rt.fog.density=0,Ot.color.setHex(16753756),Ot.target.position.set(0,2,0),Ot.position.set(.6,-18,7),Ot.intensity=2.4,Pi.intensity=.3,Pi.color.setHex(9414360),Xn.color.setHex(10336511),ui.color.setHex(16757865),Xn.intensity=4,ui.intensity=3,St.toneMappingExposure=1.1,fe(1,5),is.visible=!1;let O=Pe(c,.1,.8);Yn.showFarmers(y),Yn.u.map.value=Pe(c,.68,.8);let R=Ea.height/(2*Math.tan(at.fov*Math.PI/360)*at.position.distanceTo(gt.set(...u.tgt)));Yn.u.dim.value=qn(.3*(R/.41)**1.5,.15,1.3),pt.lights.style.setProperty("--rise",$t?0:yt(Pe(c,.45,.8)).toFixed(3)),Yn.u.t.value=ft.uT.value;let Y=O**3,G=[tt(.066,.25,Y),tt(.078,.15,Y),tt(.135,.13,Y)];Yn.gu.hz.value.setRGB(...G),gt.set(0,0,-1).applyQuaternion(at.quaternion),gt.y=0,gt.normalize().multiplyScalar(3e3).add(at.position),gt.y=at.position.y-40,gt.project(at);let Z=nr.u;Z.top.value.setRGB(.008,.012,.035),Z.mid.value.setRGB(.028,.038,.085),Z.ho.value.setRGB(...G),Z.hy.value=-gt.y*.5+.5,Z.sun.value.set(0,0,0),Z.asp.value=Et/Fe,Z.t.value=ft.uT.value,Z.cl.value=0,Z.st.value=1,Z.inv.value.copy(at.projectionMatrixInverse),Z.cw.value.copy(at.matrixWorld),Tt.sun.z=0,Tt.u.bl.value=1.5,Tt.th.value=.22,Tt.u.dof.value=0,Tt.u.vg.value=.9,Tt.u.gr.value=.35}else{is.visible=!1,mt.red.clearcoat=1,mt.red.roughness=.34,mt.red.emissiveIntensity=0;let O=x?u.lit*A:1;rt.fog.density=0,Ot.color.set(16777215),Ot.target.position.set(0,0,-.6),Ot.position.set(x?-6:-7,20,x?7:12),Ot.intensity=x?.5*O:1.15,Pi.intensity=x?.03+.1*O:.5,Pi.color.set(16777215),St.toneMappingExposure=10+(x?1:.98),fe(x?.05+.95*O*O:.82,x?2:3);let R=0;Xn.color.setHex(14674175),ui.color.setHex(16773602),Xn.intensity=x?1.6+1.6*O+R:0,ui.intensity=x?(1.3+1.6*O)*tt(1,.3+.7*Pe(O,0,.4),d==="pehel"?1:0):0,Aa.material.uniforms.k.value=.35+.65*O;let Y=50+($t?u.mx:u.ox)*100;Mc.style.background=x?`radial-gradient(ellipse 64vw 46vh at ${Y}% ${$t?58:66}%,rgba(58,62,72,${(.62*O).toFixed(3)}),transparent 72%)`:"radial-gradient(ellipse 62vw 60vh at 50% 56%,#fff 12%,#f5f5f7 78%)"}let Te=f&&!V?Math.max(d==="top"?.75:0,Pe(u.h,18.2,19.4)):0;mt.lamp.emissiveIntensity=x||g?5:f?1.2+Te*9:0,Ec.material.opacity=Te,Ec.scale.set(d==="top"?1.5:2.6,d==="top"?.7:1.3,1),ts.intensity=Te*(d==="top"?3:9),ts.position.z=1.15+vn.position.z;let _e=O=>Jt?.4:Math.max(0,Math.sin(n*.003+O*1.57))**8;Hd.forEach((O,R)=>{O.material.opacity=p?0:_e(R)*(x?.55:.35)}),mt.amber.emissiveIntensity=.3+_e(.5)*(p?.3:.9),Wd.forEach(O=>{O.material.opacity=(p?.12:x?.55:u.pos[1]>20?.2:.4)*(1-u.ex)}),as.visible=f&&!V&&u.pos[1]<20,as.material.uniforms.a.value=.3,Di.material.uniforms.c.value.setRGB(...Kt([255,255,255],ee[5],.25).map(O=>O/255)),ft.uSee.value=V,ft.uScan.value=V?Math.exp(yt(Pe(ue,.02,.24))*6.9)-.8:0,ft.uRow.value=V?Wn(ue,.16,.24,.42,.54):0,ft.uWeed.value=V?yt(Wn(ue,.3,.4,.56,.66)):0,Cn.visible=!!V&&ft.uScan.value>1&&c>.16,Cn.visible&&(Cn.glow.material.opacity=Pe(c,.56,.7)*(.35+.25*Math.sin(n*.004))*V),Gr(pt.tleaf,Cn.position.x-.25,Cn.position.y+.29,Cn.position.z-.235,V&&!$t?Wn(c,.68,.76,.85,.93):0);let De=d==="land"?Wn(c,.18,.26,.56,.62):0;Sa[0].m.opacity=De*.45,Sa[1].m.opacity=De*yt(Pe(c,.26,.48)),Sa.forEach(O=>O.visible=O.m.opacity>.01),Gr(pt.t61,-Tn/2,.7,-Tn/2,De),Gr(pt.t23,-Tn/2*.5618,.7,-Tn/2*.5618,De*Pe(c,.4,.48)),qr.visible=d==="mind",qr.material.uniforms.p.value=yt(Pe(c,.06,.32));{let O=dn.g.position,R=d==="mind"?Wn(c,.1,.2,.7,.85):0;Gr(pt.te1,0,1.2,.8,$t?0:R),Gr(pt.te2,0,1.55,-2.7,$t?0:R)}Sc(pt["cue-drone"],dn.g.position.x,dn.g.position.y,dn.g.position.z,d==="spray"&&!$t?Wn(c,.12,.24,.67,.8)*m:0),Sc(pt["cue-pehel"],vn.position.x+.35,1.15,vn.position.z+.15,d==="pehel"&&!$t?Wn(c,.14,.28,.65,.82)*m:0),Sc(pt["cue-tool"],vn.position.x,.52,vn.position.z-2.25,d==="arms"&&!$t?Wn(c,.08,.17,.27,.34)*m:0),pt.scrim.style.opacity=d==="contact"?0:g?Pe(c,.82,.94)*.42:f&&!V?(d==="land"?tt(0,1,Pe(c,.66,.8)):1)*Pe(l.open,.5,1):0,pt.scrim.className=d==="land"&&c<.62?"side":"",d==="land"&&c<.62&&(pt.scrim.style.opacity=Wn(c,.12,.24,.52,.6)),pt.black.style.opacity=0;let ke=lt("#iris"),Ee=d==="sense"?1-Wn(c,.19,.26,.28,.37):1;if(ke.style.display=Ee<.999&&!Jt?"block":"none",ke.style.setProperty("--aperture",tt(4,80,Ee).toFixed(2)+"vmax"),(f||g)&&!Tt.lite?(Tt.u.t.value=Jt?0:n*.001,Tt.render(rt,at)):(St.setRenderTarget(null),St.render(rt,at)),!Jt&&!document.hidden&&(Ma+=e,ba++,Ma>=1&&ba>=8)){let O=ba/Ma;Ma=ba=0,O<45&&!Tt.lite?(Tt.lite=!0,Li.g.children.forEach(R=>{R.customDepthMaterial&&(R.castShadow=!1)})):O<42&&Yr>.55&&(Yr=Math.max(.55,Yr*.85),Uc())}}var Ic=0,ss=null,Lc=lt("#play-day"),$r=lt("#pause-day"),Jr=!1;function ls(){cancelAnimationFrame(Ic),ss!==null&&(ss=null,scrollTo({top:scrollY,behavior:"instant"})),Jr&&(Jr=!1,$r.hidden=!0,Lc.setAttribute("aria-pressed","false"))}Lc.addEventListener("click",()=>{if(Jt)return;ls(),Jr=!0,Lc.setAttribute("aria-pressed","true"),$r.hidden=!1,$r.focus({preventScroll:!0});let n=scrollY,e=performance.now();function t(i){if(!Jr)return;let s=Math.min(.15,(i-e)/1e3);e=i,n=Math.min(rs,n+s*(rs-Gt.top.y)/100),scrollTo(0,n),n<rs?Ic=requestAnimationFrame(t):ls()}Ic=requestAnimationFrame(t)});$r.addEventListener("click",ls);document.addEventListener("visibilitychange",()=>{document.hidden&&ls()});function Nc(n,e=!1){ls();let t=qn(n,0,rs);if(Jt||e){scrollTo({top:t,behavior:"instant"}),Mt=scrollY;return}ss=t,scrollTo({top:t,behavior:"smooth"})}Tc.addEventListener("change",()=>{Jt=Tc.matches,ls(),Mt=scrollY,os++});for(let n of["wheel","touchstart","pointerdown","keydown"])addEventListener(n,e=>{$r.contains(e.target)||ls()},{passive:!0});function $d(n){let e=Gt[n]||Gt.top;return n==="reach"||n==="spray"?e.y+e.h-Fe:n==="land"||n==="pehel"?e.y+.32*(e.h-Fe):e.y}function Fc(){let n=location.hash.slice(1);Nc($d(n),!0)}ir('a[href^="#"]').forEach(n=>n.addEventListener("click",e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;let t=n.hash.slice(1);if(!Gt[t])return;e.preventDefault(),location.hash!==n.hash&&history.pushState(null,"",n.hash);let i=$d(t);Nc(i);let s=t==="contact"?lt("#who"):document.getElementById(t);!s.hasAttribute("tabindex")&&s.tagName==="SECTION"&&(s.tabIndex=-1),s.focus({preventScroll:!0})}));addEventListener("popstate",Fc);{let n=lt("#who"),e=lt("#need"),t=lt("#place"),i=lt("#send"),s=lt("#sent"),r=lt("#form").dataset.tel,o=lt("#form").dataset.telText,a={farmer:["I farm in","and I want to",[["book a drone spray","Book my spray"],["buy a drone","Buy a drone"],["get my drone repaired","Fix my drone"],["hear first about Pehelwan","Tell me first"]],"your village"],dealer:["My shop is in","and I want to",[["sell Mama drones","Become a dealer"],["repair Mama drones","Become a service centre"]],"your town"],factory:["My site is in","and I need help with",[["moving heavy loads","Put it on my floor"],["cleaning floors and yards","Put it on my floor"]],"your city"],investor:["I am based in","and I want to see",[["the deck","Send me the deck"],["the machines","Show me the machines"]],"your city"],engineer:["I live in","and I build",[["drones","Let me build it"],["robot arms","Let me build it"],["motors and batteries","Let me build it"],["autonomy software","Let me build it"]],"your city"]},l=u=>{let f=document.createElement("span");f.style.cssText="position:absolute;visibility:hidden;white-space:pre;font:inherit;letter-spacing:inherit",f.textContent=u.tagName==="SELECT"?u.options[u.selectedIndex].text:u.value||u.placeholder,u.parentNode.append(f),u.style.width=Math.ceil(f.offsetWidth+(u.tagName==="SELECT"?30:8))+"px",f.remove()},h=()=>{i.textContent=a[n.value][2][e.selectedIndex][1],s.textContent="",l(e)},c=()=>{let u=a[n.value];lt("#j1").textContent=u[0],lt("#j2").textContent=u[1],e.replaceChildren(...u[2].map(f=>new Option(f[0]))),t.placeholder=u[3],h(),[n,t].forEach(l)};n.addEventListener("change",c),e.addEventListener("change",h),t.addEventListener("input",()=>l(t)),c(),e.selectedIndex=3,h(),document.fonts&&document.fonts.ready.then(()=>[n,e,t].forEach(l)),addEventListener("resize",()=>[n,e,t].forEach(l));let d=()=>`Hello Mama Robotics. I am ${n.options[n.selectedIndex].text}. ${lt("#j1").textContent} ${t.value.trim()} ${lt("#j2").textContent} ${e.value}.`;lt("#form").addEventListener("submit",u=>{if(u.preventDefault(),!t.value.trim()){s.textContent="Add your place so we know where to come.",t.focus();return}let f=d(),g=matchMedia("(pointer: coarse)").matches,x=()=>s.textContent=g?`Press send in your messages app, or call ${o}.`:`Message copied. Send it to ${o}, or call the same number.`;(navigator.clipboard?navigator.clipboard.writeText(f):Promise.reject()).then(x,()=>s.textContent=`Send this to ${o}: ${f}`),g&&(location.href=`sms:${r}?&body=${encodeURIComponent(f)}`)}),ir("[data-need]").forEach(u=>u.addEventListener("click",()=>{n.value=u.dataset.who||"farmer",c(),e.selectedIndex=+u.dataset.need,h()}))}history.scrollRestoration="manual";Vd();Fc();Mt=scrollY;var zd=Gt.top.y;function Ca(){let n=Math.abs(scrollY-zd)<=1;Vd(),n&&scrollTo(0,Gt.top.y),zd=Gt.top.y}addEventListener("resize",()=>{Ca(),St&&Uc()});var Jd=!1;for(let n of["wheel","pointerdown","touchstart","keydown"])addEventListener(n,()=>{Jd=!0},{once:!0,passive:!0});addEventListener("load",()=>{Ca(),Jd||Fc()});document.fonts.ready.then(Ca);new ResizeObserver(Ca).observe(document.body);Zr.classList.add("nogl");requestAnimationFrame(Zd);requestAnimationFrame(()=>setTimeout(async()=>{try{await Gv(),St&&Zr.classList.remove("nogl")}catch(n){St=null,console.warn("Using the film stills:",n.message)}},0));Ea.addEventListener("webglcontextlost",()=>{St=null,Zr.classList.add("nogl")});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
