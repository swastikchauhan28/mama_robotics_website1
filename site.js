(()=>{var fd=0,wc=1,pd=2;var nu=1,ql=2,Jn=3,yi=0,tn=1,ct=2;var Gn=0,Cs=1,ti=2,Tc=3,Ec=4,Yl=5,Kn=100,md=101,gd=102,Ac=103,Cc=104,xd=200,ta=201,vd=202,_d=203,il=204,sl=205,yd=206,Md=207,bd=208,Sd=209,wd=210,Td=211,Ed=212,Ad=213,Cd=214,Rd=0,Pd=1,Id=2,wo=3,Ld=4,Dd=5,Ud=6,Nd=7,iu=0,Fd=1,Od=2,vi=0,Bd=1,zd=2,kd=3,Gd=4,Zl=5,Vd=6;var su=300,Is=301,Ls=302,rl=303,ol=304,na=306,pr=1e3,In=1001,al=1002,an=1003,Rc=1004;var Ma=1005;var ln=1006,Hd=1007;var mr=1008;var _i=1009,Wd=1010,Xd=1011,$l=1012,ru=1013,kn=1014,xi=1015,ni=1016,ou=1017,au=1018,Vi=1020,qd=1021,Ln=1023,Yd=1024,Zd=1025,Hi=1026,Ds=1027,$d=1028,lu=1029,Jd=1030,cu=1031,hu=1033,ba=33776,Sa=33777,wa=33778,Ta=33779,Pc=35840,Ic=35841,Lc=35842,Dc=35843,uu=36196,Uc=37492,Nc=37496,Fc=37808,Oc=37809,Bc=37810,zc=37811,kc=37812,Gc=37813,Vc=37814,Hc=37815,Wc=37816,Xc=37817,qc=37818,Yc=37819,Zc=37820,$c=37821,Ea=36492,Jc=36494,Kc=36495,Kd=36283,jc=36284,Qc=36285,eh=36286;var To=2300,Eo=2301,Aa=2302,th=2400,nh=2401,ih=2402;var du=3e3,Wi=3001,jd=3200,Jl=3201,fu=0,Qd=1,_n="",Mt="srgb",ii="srgb-linear",Kl="display-p3",ia="display-p3-linear",Ao="linear",vt="srgb",Co="rec709",Ro="p3";var ss=7680;var sh=519,ef=512,tf=513,nf=514,pu=515,sf=516,rf=517,of=518,af=519,ll=35044;var rh="300 es",cl=1035,Qn=2e3,Po=2001,Mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ca=Math.PI/180,Io=180/Math.PI;function ei(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[i&255]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]).toLowerCase()}function Xt(n,e,t){return Math.max(e,Math.min(t,n))}function lf(n,e){return(n%e+e)%e}function Ra(n,e,t){return(1-t)*n+t*e}function oh(n){return(n&n-1)===0&&n!==0}function hl(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function jn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ht(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var re=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ke=class n{constructor(e,t,i,s,r,o,a,l,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,h)}set(e,t,i,s,r,o,a,l,h){let c=this.elements;return c[0]=e,c[1]=s,c[2]=a,c[3]=t,c[4]=r,c[5]=l,c[6]=i,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],h=i[1],c=i[4],d=i[7],u=i[2],f=i[5],g=i[8],x=s[0],m=s[3],p=s[6],M=s[1],v=s[4],b=s[7],R=s[2],w=s[5],E=s[8];return r[0]=o*x+a*M+l*R,r[3]=o*m+a*v+l*w,r[6]=o*p+a*b+l*E,r[1]=h*x+c*M+d*R,r[4]=h*m+c*v+d*w,r[7]=h*p+c*b+d*E,r[2]=u*x+f*M+g*R,r[5]=u*m+f*v+g*w,r[8]=u*p+f*b+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],c=e[8];return t*o*c-t*a*h-i*r*c+i*a*l+s*r*h-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],c=e[8],d=c*o-a*h,u=a*l-c*r,f=h*r-o*l,g=t*d+i*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(s*h-c*i)*x,e[2]=(a*i-s*o)*x,e[3]=u*x,e[4]=(c*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(i*l-h*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*o+h*a)+o+e,-s*h,s*l,-s*(-h*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Pa.makeScale(e,t)),this}rotate(e){return this.premultiply(Pa.makeRotation(-e)),this}translate(e,t){return this.premultiply(Pa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pa=new Ke;function mu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Lo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function cf(){let n=Lo("canvas");return n.style.display="block",n}var ah={};function cr(n){n in ah||(ah[n]=!0,console.warn(n))}var lh=new Ke().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ch=new Ke().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Xr={[ii]:{transfer:Ao,primaries:Co,toReference:n=>n,fromReference:n=>n},[Mt]:{transfer:vt,primaries:Co,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[ia]:{transfer:Ao,primaries:Ro,toReference:n=>n.applyMatrix3(ch),fromReference:n=>n.applyMatrix3(lh)},[Kl]:{transfer:vt,primaries:Ro,toReference:n=>n.convertSRGBToLinear().applyMatrix3(ch),fromReference:n=>n.applyMatrix3(lh).convertLinearToSRGB()}},hf=new Set([ii,ia]),lt={enabled:!0,_workingColorSpace:ii,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!hf.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=Xr[e].toReference,s=Xr[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Xr[n].primaries},getTransfer:function(n){return n===_n?Ao:Xr[n].transfer}};function Rs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ia(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var rs,Do=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{rs===void 0&&(rs=Lo("canvas")),rs.width=e.width,rs.height=e.height;let i=rs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=rs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Lo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Rs(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Rs(t[i]/255)*255):t[i]=Rs(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},uf=0,Uo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=ei(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(La(s[o].image)):r.push(La(s[o]))}else r=La(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function La(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Do.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var df=0,yn=class n extends Mi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=In,s=In,r=ln,o=mr,a=Ln,l=_i,h=n.DEFAULT_ANISOTROPY,c=_n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=ei(),this.name="",this.source=new Uo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof c=="string"?this.colorSpace=c:(cr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=c===Wi?Mt:_n),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==su)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pr:e.x=e.x-Math.floor(e.x);break;case In:e.x=e.x<0?0:1;break;case al:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pr:e.y=e.y-Math.floor(e.y);break;case In:e.y=e.y<0?0:1;break;case al:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return cr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Mt?Wi:du}set encoding(e){cr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Wi?Mt:_n}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=su;yn.DEFAULT_ANISOTROPY=1;var Ct=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,h=l[0],c=l[4],d=l[8],u=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(c-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(h+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(h+1)/2,b=(f+1)/2,R=(p+1)/2,w=(c+u)/4,E=(d+x)/4,D=(g+m)/4;return v>b&&v>R?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=w/i,r=E/i):b>R?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=w/s,r=D/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=E/r,s=D/r),this.set(i,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(u-c)*(u-c));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(d-x)/M,this.z=(u-c)/M,this.w=Math.acos((h+f+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ul=class extends Mi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t);let s={width:e,height:t,depth:1};i.encoding!==void 0&&(cr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Wi?Mt:_n),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new yn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Uo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends ul{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},No=class extends yn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dl=class extends yn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],h=i[s+1],c=i[s+2],d=i[s+3],u=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=h,e[t+2]=c,e[t+3]=d;return}if(a===1){e[t+0]=u,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(d!==x||l!==u||h!==f||c!==g){let m=1-a,p=l*u+h*f+c*g+d*x,M=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let R=Math.sqrt(v),w=Math.atan2(R,p*M);m=Math.sin(m*w)/R,a=Math.sin(a*w)/R}let b=a*M;if(l=l*m+u*b,h=h*m+f*b,c=c*m+g*b,d=d*m+x*b,m===1-a){let R=1/Math.sqrt(l*l+h*h+c*c+d*d);l*=R,h*=R,c*=R,d*=R}}e[t]=l,e[t+1]=h,e[t+2]=c,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],h=i[s+2],c=i[s+3],d=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+c*d+l*f-h*u,e[t+1]=l*g+c*u+h*d-a*f,e[t+2]=h*g+c*f+a*u-l*d,e[t+3]=c*g-a*d-l*u-h*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,h=a(i/2),c=a(s/2),d=a(r/2),u=l(i/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*c*d+h*f*g,this._y=h*f*d-u*c*g,this._z=h*c*g+u*f*d,this._w=h*c*d-u*f*g;break;case"YXZ":this._x=u*c*d+h*f*g,this._y=h*f*d-u*c*g,this._z=h*c*g-u*f*d,this._w=h*c*d+u*f*g;break;case"ZXY":this._x=u*c*d-h*f*g,this._y=h*f*d+u*c*g,this._z=h*c*g+u*f*d,this._w=h*c*d-u*f*g;break;case"ZYX":this._x=u*c*d-h*f*g,this._y=h*f*d+u*c*g,this._z=h*c*g-u*f*d,this._w=h*c*d+u*f*g;break;case"YZX":this._x=u*c*d+h*f*g,this._y=h*f*d+u*c*g,this._z=h*c*g-u*f*d,this._w=h*c*d-u*f*g;break;case"XZY":this._x=u*c*d-h*f*g,this._y=h*f*d-u*c*g,this._z=h*c*g+u*f*d,this._w=h*c*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],h=t[2],c=t[6],d=t[10],u=i+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-h)*f,this._z=(o-s)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(c-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+h)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(r-h)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,h=t._z,c=t._w;return this._x=i*c+o*a+s*h-r*l,this._y=s*c+o*l+r*a-i*h,this._z=r*c+o*h+i*l-s*a,this._w=o*c-i*a-s*l-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,a),d=Math.sin((1-t)*c)/h,u=Math.sin(t*c)/h;return this._w=o*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),i*Math.sin(r),i*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,h=2*(o*s-a*i),c=2*(a*t-r*s),d=2*(r*i-o*t);return this.x=t+l*h+o*d-a*c,this.y=i+l*c+a*h-r*d,this.z=s+l*d+r*c-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Da.copy(this).projectOnVector(e),this.sub(Da)}reflect(e){return this.sub(Da.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Da=new L,hh=new Vn,si=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(An.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(An.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=An.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,An):An.fromBufferAttribute(r,o),An.applyMatrix4(e.matrixWorld),this.expandByPoint(An);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qr.copy(i.boundingBox)),qr.applyMatrix4(e.matrixWorld),this.union(qr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,An),An.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(er),Yr.subVectors(this.max,er),os.subVectors(e.a,er),as.subVectors(e.b,er),ls.subVectors(e.c,er),di.subVectors(as,os),fi.subVectors(ls,as),Ni.subVectors(os,ls);let t=[0,-di.z,di.y,0,-fi.z,fi.y,0,-Ni.z,Ni.y,di.z,0,-di.x,fi.z,0,-fi.x,Ni.z,0,-Ni.x,-di.y,di.x,0,-fi.y,fi.x,0,-Ni.y,Ni.x,0];return!Ua(t,os,as,ls,Yr)||(t=[1,0,0,0,1,0,0,0,1],!Ua(t,os,as,ls,Yr))?!1:(Zr.crossVectors(di,fi),t=[Zr.x,Zr.y,Zr.z],Ua(t,os,as,ls,Yr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,An).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(An).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Xn=[new L,new L,new L,new L,new L,new L,new L,new L],An=new L,qr=new si,os=new L,as=new L,ls=new L,di=new L,fi=new L,Ni=new L,er=new L,Yr=new L,Zr=new L,Fi=new L;function Ua(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Fi.fromArray(n,r);let a=s.x*Math.abs(Fi.x)+s.y*Math.abs(Fi.y)+s.z*Math.abs(Fi.z),l=e.dot(Fi),h=t.dot(Fi),c=i.dot(Fi);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>a)return!1}return!0}var ff=new si,tr=new L,Na=new L,bi=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):ff.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;tr.subVectors(e,this.center);let t=tr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(tr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Na.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(tr.copy(e.center).add(Na)),this.expandByPoint(tr.copy(e.center).sub(Na))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},qn=new L,Fa=new L,$r=new L,pi=new L,Oa=new L,Jr=new L,Ba=new L,Fo=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qn.copy(this.origin).addScaledVector(this.direction,t),qn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Fa.copy(e).add(t).multiplyScalar(.5),$r.copy(t).sub(e).normalize(),pi.copy(this.origin).sub(Fa);let r=e.distanceTo(t)*.5,o=-this.direction.dot($r),a=pi.dot(this.direction),l=-pi.dot($r),h=pi.lengthSq(),c=Math.abs(1-o*o),d,u,f,g;if(c>0)if(d=o*l-a,u=o*a-l,g=r*c,d>=0)if(u>=-g)if(u<=g){let x=1/c;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+h}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+h;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+h;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+h):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+h):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+h);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Fa).addScaledVector($r,u),f}intersectSphere(e,t){qn.subVectors(e.center,this.origin);let i=qn.dot(this.direction),s=qn.dot(qn)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,h=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,u=this.origin;return h>=0?(i=(e.min.x-u.x)*h,s=(e.max.x-u.x)*h):(i=(e.max.x-u.x)*h,s=(e.min.x-u.x)*h),c>=0?(r=(e.min.y-u.y)*c,o=(e.max.y-u.y)*c):(r=(e.max.y-u.y)*c,o=(e.min.y-u.y)*c),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,qn)!==null}intersectTriangle(e,t,i,s,r){Oa.subVectors(t,e),Jr.subVectors(i,e),Ba.crossVectors(Oa,Jr);let o=this.direction.dot(Ba),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;pi.subVectors(this.origin,e);let l=a*this.direction.dot(Jr.crossVectors(pi,Jr));if(l<0)return null;let h=a*this.direction.dot(Oa.cross(pi));if(h<0||l+h>o)return null;let c=-a*pi.dot(Ba);return c<0?null:this.at(c/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Oe=class n{constructor(e,t,i,s,r,o,a,l,h,c,d,u,f,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,h,c,d,u,f,g,x,m)}set(e,t,i,s,r,o,a,l,h,c,d,u,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=h,p[6]=c,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/cs.setFromMatrixColumn(e,0).length(),r=1/cs.setFromMatrixColumn(e,1).length(),o=1/cs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=o*c,f=o*d,g=a*c,x=a*d;t[0]=l*c,t[4]=-l*d,t[8]=h,t[1]=f+g*h,t[5]=u-x*h,t[9]=-a*l,t[2]=x-u*h,t[6]=g+f*h,t[10]=o*l}else if(e.order==="YXZ"){let u=l*c,f=l*d,g=h*c,x=h*d;t[0]=u+x*a,t[4]=g*a-f,t[8]=o*h,t[1]=o*d,t[5]=o*c,t[9]=-a,t[2]=f*a-g,t[6]=x+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*c,f=l*d,g=h*c,x=h*d;t[0]=u-x*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*c,t[9]=x-u*a,t[2]=-o*h,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*c,f=o*d,g=a*c,x=a*d;t[0]=l*c,t[4]=g*h-f,t[8]=u*h+x,t[1]=l*d,t[5]=x*h+u,t[9]=f*h-g,t[2]=-h,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,f=o*h,g=a*l,x=a*h;t[0]=l*c,t[4]=x-u*d,t[8]=g*d+f,t[1]=d,t[5]=o*c,t[9]=-a*c,t[2]=-h*c,t[6]=f*d+g,t[10]=u-x*d}else if(e.order==="XZY"){let u=o*l,f=o*h,g=a*l,x=a*h;t[0]=l*c,t[4]=-d,t[8]=h*c,t[1]=u*d+x,t[5]=o*c,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*c,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pf,e,mf)}lookAt(e,t,i){let s=this.elements;return pn.subVectors(e,t),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),mi.crossVectors(i,pn),mi.lengthSq()===0&&(Math.abs(i.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),mi.crossVectors(i,pn)),mi.normalize(),Kr.crossVectors(pn,mi),s[0]=mi.x,s[4]=Kr.x,s[8]=pn.x,s[1]=mi.y,s[5]=Kr.y,s[9]=pn.y,s[2]=mi.z,s[6]=Kr.z,s[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],h=i[12],c=i[1],d=i[5],u=i[9],f=i[13],g=i[2],x=i[6],m=i[10],p=i[14],M=i[3],v=i[7],b=i[11],R=i[15],w=s[0],E=s[4],D=s[8],_=s[12],y=s[1],I=s[5],F=s[9],z=s[13],C=s[2],N=s[6],V=s[10],H=s[14],W=s[3],Z=s[7],ne=s[11],ie=s[15];return r[0]=o*w+a*y+l*C+h*W,r[4]=o*E+a*I+l*N+h*Z,r[8]=o*D+a*F+l*V+h*ne,r[12]=o*_+a*z+l*H+h*ie,r[1]=c*w+d*y+u*C+f*W,r[5]=c*E+d*I+u*N+f*Z,r[9]=c*D+d*F+u*V+f*ne,r[13]=c*_+d*z+u*H+f*ie,r[2]=g*w+x*y+m*C+p*W,r[6]=g*E+x*I+m*N+p*Z,r[10]=g*D+x*F+m*V+p*ne,r[14]=g*_+x*z+m*H+p*ie,r[3]=M*w+v*y+b*C+R*W,r[7]=M*E+v*I+b*N+R*Z,r[11]=M*D+v*F+b*V+R*ne,r[15]=M*_+v*z+b*H+R*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],h=e[13],c=e[2],d=e[6],u=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*l*d-s*h*d-r*a*u+i*h*u+s*a*f-i*l*f)+x*(+t*l*f-t*h*u+r*o*u-s*o*f+s*h*c-r*l*c)+m*(+t*h*d-t*a*f-r*o*d+i*o*f+r*a*c-i*h*c)+p*(-s*a*c-t*l*d+t*a*u+s*o*d-i*o*u+i*l*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],c=e[8],d=e[9],u=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],M=d*m*h-x*u*h+x*l*f-a*m*f-d*l*p+a*u*p,v=g*u*h-c*m*h-g*l*f+o*m*f+c*l*p-o*u*p,b=c*x*h-g*d*h+g*a*f-o*x*f-c*a*p+o*d*p,R=g*d*l-c*x*l-g*a*u+o*x*u+c*a*m-o*d*m,w=t*M+i*v+s*b+r*R;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/w;return e[0]=M*E,e[1]=(x*u*r-d*m*r-x*s*f+i*m*f+d*s*p-i*u*p)*E,e[2]=(a*m*r-x*l*r+x*s*h-i*m*h-a*s*p+i*l*p)*E,e[3]=(d*l*r-a*u*r-d*s*h+i*u*h+a*s*f-i*l*f)*E,e[4]=v*E,e[5]=(c*m*r-g*u*r+g*s*f-t*m*f-c*s*p+t*u*p)*E,e[6]=(g*l*r-o*m*r-g*s*h+t*m*h+o*s*p-t*l*p)*E,e[7]=(o*u*r-c*l*r+c*s*h-t*u*h-o*s*f+t*l*f)*E,e[8]=b*E,e[9]=(g*d*r-c*x*r-g*i*f+t*x*f+c*i*p-t*d*p)*E,e[10]=(o*x*r-g*a*r+g*i*h-t*x*h-o*i*p+t*a*p)*E,e[11]=(c*a*r-o*d*r-c*i*h+t*d*h+o*i*f-t*a*f)*E,e[12]=R*E,e[13]=(c*x*s-g*d*s+g*i*u-t*x*u-c*i*m+t*d*m)*E,e[14]=(g*a*s-o*x*s-g*i*l+t*x*l+o*i*m-t*a*m)*E,e[15]=(o*d*s-c*a*s+c*i*l-t*d*l-o*i*u+t*a*u)*E,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,h=r*o,c=r*a;return this.set(h*o+i,h*a-s*l,h*l+s*a,0,h*a+s*l,c*a+i,c*l-s*o,0,h*l-s*a,c*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,h=r+r,c=o+o,d=a+a,u=r*h,f=r*c,g=r*d,x=o*c,m=o*d,p=a*d,M=l*h,v=l*c,b=l*d,R=i.x,w=i.y,E=i.z;return s[0]=(1-(x+p))*R,s[1]=(f+b)*R,s[2]=(g-v)*R,s[3]=0,s[4]=(f-b)*w,s[5]=(1-(u+p))*w,s[6]=(m+M)*w,s[7]=0,s[8]=(g+v)*E,s[9]=(m-M)*E,s[10]=(1-(u+x))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=cs.set(s[0],s[1],s[2]).length(),o=cs.set(s[4],s[5],s[6]).length(),a=cs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Cn.copy(this);let h=1/r,c=1/o,d=1/a;return Cn.elements[0]*=h,Cn.elements[1]*=h,Cn.elements[2]*=h,Cn.elements[4]*=c,Cn.elements[5]*=c,Cn.elements[6]*=c,Cn.elements[8]*=d,Cn.elements[9]*=d,Cn.elements[10]*=d,t.setFromRotationMatrix(Cn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Qn){let l=this.elements,h=2*r/(t-e),c=2*r/(i-s),d=(t+e)/(t-e),u=(i+s)/(i-s),f,g;if(a===Qn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Po)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=c,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Qn){let l=this.elements,h=1/(t-e),c=1/(i-s),d=1/(o-r),u=(t+e)*h,f=(i+s)*c,g,x;if(a===Qn)g=(o+r)*d,x=-2*d;else if(a===Po)g=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},cs=new L,Cn=new Oe,pf=new L(0,0,0),mf=new L(1,1,1),mi=new L,Kr=new L,pn=new L,uh=new Oe,dh=new Vn,Us=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],c=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return uh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dh.setFromEuler(this),this.setFromQuaternion(dh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Us.DEFAULT_ORDER="XYZ";var Oo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},gf=0,fh=new L,hs=new Vn,Yn=new Oe,jr=new L,nr=new L,xf=new L,vf=new Vn,ph=new L(1,0,0),mh=new L(0,1,0),gh=new L(0,0,1),_f={type:"added"},yf={type:"removed"},Nt=class n extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new Us,i=new Vn,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Oe},normalMatrix:{value:new Ke}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hs.setFromAxisAngle(e,t),this.quaternion.multiply(hs),this}rotateOnWorldAxis(e,t){return hs.setFromAxisAngle(e,t),this.quaternion.premultiply(hs),this}rotateX(e){return this.rotateOnAxis(ph,e)}rotateY(e){return this.rotateOnAxis(mh,e)}rotateZ(e){return this.rotateOnAxis(gh,e)}translateOnAxis(e,t){return fh.copy(e).applyQuaternion(this.quaternion),this.position.add(fh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ph,e)}translateY(e){return this.translateOnAxis(mh,e)}translateZ(e){return this.translateOnAxis(gh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?jr.copy(e):jr.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(nr,jr,this.up):Yn.lookAt(jr,nr,this.up),this.quaternion.setFromRotationMatrix(Yn),s&&(Yn.extractRotation(s.matrixWorld),hs.setFromRotationMatrix(Yn),this.quaternion.premultiply(hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(_f)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(yf)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,e,xf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,vf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++){let r=t[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let d=l[h];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),h=o(e.textures),c=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let h in a){let c=a[h];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Nt.DEFAULT_UP=new L(0,1,0);Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=new L,Zn=new L,za=new L,$n=new L,us=new L,ds=new L,xh=new L,ka=new L,Ga=new L,Va=new L,Qr=!1,Gi=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Rn.subVectors(e,t),s.cross(Rn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Rn.subVectors(s,t),Zn.subVectors(i,t),za.subVectors(e,t);let o=Rn.dot(Rn),a=Rn.dot(Zn),l=Rn.dot(za),h=Zn.dot(Zn),c=Zn.dot(za),d=o*h-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(h*l-a*c)*u,g=(o*c-a*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getUV(e,t,i,s,r,o,a,l){return Qr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Qr=!0),this.getInterpolation(e,t,i,s,r,o,a,l)}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,$n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$n.x),l.addScaledVector(o,$n.y),l.addScaledVector(a,$n.z),l)}static isFrontFacing(e,t,i,s){return Rn.subVectors(i,t),Zn.subVectors(e,t),Rn.cross(Zn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),Rn.cross(Zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,s,r){return Qr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Qr=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;us.subVectors(s,i),ds.subVectors(r,i),ka.subVectors(e,i);let l=us.dot(ka),h=ds.dot(ka);if(l<=0&&h<=0)return t.copy(i);Ga.subVectors(e,s);let c=us.dot(Ga),d=ds.dot(Ga);if(c>=0&&d<=c)return t.copy(s);let u=l*d-c*h;if(u<=0&&l>=0&&c<=0)return o=l/(l-c),t.copy(i).addScaledVector(us,o);Va.subVectors(e,r);let f=us.dot(Va),g=ds.dot(Va);if(g>=0&&f<=g)return t.copy(r);let x=f*h-l*g;if(x<=0&&h>=0&&g<=0)return a=h/(h-g),t.copy(i).addScaledVector(ds,a);let m=c*g-f*d;if(m<=0&&d-c>=0&&f-g>=0)return xh.subVectors(r,s),a=(d-c)/(d-c+(f-g)),t.copy(s).addScaledVector(xh,a);let p=1/(m+x+u);return o=x*p,a=u*p,t.copy(i).addScaledVector(us,o).addScaledVector(ds,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},eo={h:0,s:0,l:0};function Ha(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ee=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=i,lt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=lt.workingColorSpace){if(e=lf(e,1),t=Xt(t,0,1),i=Xt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Ha(o,r,e+1/3),this.g=Ha(o,r,e),this.b=Ha(o,r,e-1/3)}return lt.toWorkingColorSpace(this,s),this}setStyle(e,t=Mt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mt){let i=gu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Rs(e.r),this.g=Rs(e.g),this.b=Rs(e.b),this}copyLinearToSRGB(e){return this.r=Ia(e.r),this.g=Ia(e.g),this.b=Ia(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mt){return lt.fromWorkingColorSpace(en.copy(this),e),Math.round(Xt(en.r*255,0,255))*65536+Math.round(Xt(en.g*255,0,255))*256+Math.round(Xt(en.b*255,0,255))}getHexString(e=Mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.fromWorkingColorSpace(en.copy(this),t);let i=en.r,s=en.g,r=en.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,h,c=(a+o)/2;if(a===o)l=0,h=0;else{let d=o-a;switch(h=c<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=h,e.l=c,e}getRGB(e,t=lt.workingColorSpace){return lt.fromWorkingColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=Mt){lt.fromWorkingColorSpace(en.copy(this),e);let t=en.r,i=en.g,s=en.b;return e!==Mt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(eo);let i=Ra(gi.h,eo.h,t),s=Ra(gi.s,eo.s,t),r=Ra(gi.l,eo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new Ee;Ee.NAMES=gu;var Mf=0,ri=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=ei(),this.name="",this.type="Material",this.blending=Cs,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=il,this.blendDst=sl,this.blendEquation=Kn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=wo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ss,this.stencilZFail=ss,this.stencilZPass=ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Cs&&(i.blending=this.blending),this.side!==yi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==il&&(i.blendSrc=this.blendSrc),this.blendDst!==sl&&(i.blendDst=this.blendDst),this.blendEquation!==Kn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==wo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ss&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ss&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ss&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},cn=class extends ri{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=iu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Rt=new L,to=new re,Pt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ll,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=xi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)to.fromBufferAttribute(this,t),to.applyMatrix3(e),this.setXY(t,to.x,to.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=jn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ht(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=jn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=jn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=jn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=jn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array),s=ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array),s=ht(s,this.array),r=ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ll&&(e.usage=this.usage),e}};var Bo=class extends Pt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var zo=class extends Pt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Te=class extends Pt{constructor(e,t,i){super(new Float32Array(e),t,i)}};var bf=0,vn=new Oe,Wa=new Nt,fs=new L,mn=new si,ir=new si,Wt=new L,et=class n extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=ei(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mu(e)?zo:Bo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ke().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return vn.makeRotationFromQuaternion(e),this.applyMatrix4(vn),this}rotateX(e){return vn.makeRotationX(e),this.applyMatrix4(vn),this}rotateY(e){return vn.makeRotationY(e),this.applyMatrix4(vn),this}rotateZ(e){return vn.makeRotationZ(e),this.applyMatrix4(vn),this}translate(e,t,i){return vn.makeTranslation(e,t,i),this.applyMatrix4(vn),this}scale(e,t,i){return vn.makeScale(e,t,i),this.applyMatrix4(vn),this}lookAt(e){return Wa.lookAt(e),Wa.updateMatrix(),this.applyMatrix4(Wa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(e){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Te(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(mn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ir.setFromBufferAttribute(a),this.morphTargetsRelative?(Wt.addVectors(mn.min,ir.min),mn.expandByPoint(Wt),Wt.addVectors(mn.max,ir.max),mn.expandByPoint(Wt)):(mn.expandByPoint(ir.min),mn.expandByPoint(ir.max))}mn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Wt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Wt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let h=0,c=a.count;h<c;h++)Wt.fromBufferAttribute(a,h),l&&(fs.fromBufferAttribute(e,h),Wt.add(fs)),s=Math.max(s,i.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,s=t.position.array,r=t.normal.array,o=t.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pt(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,h=[],c=[];for(let y=0;y<a;y++)h[y]=new L,c[y]=new L;let d=new L,u=new L,f=new L,g=new re,x=new re,m=new re,p=new L,M=new L;function v(y,I,F){d.fromArray(s,y*3),u.fromArray(s,I*3),f.fromArray(s,F*3),g.fromArray(o,y*2),x.fromArray(o,I*2),m.fromArray(o,F*2),u.sub(d),f.sub(d),x.sub(g),m.sub(g);let z=1/(x.x*m.y-m.x*x.y);isFinite(z)&&(p.copy(u).multiplyScalar(m.y).addScaledVector(f,-x.y).multiplyScalar(z),M.copy(f).multiplyScalar(x.x).addScaledVector(u,-m.x).multiplyScalar(z),h[y].add(p),h[I].add(p),h[F].add(p),c[y].add(M),c[I].add(M),c[F].add(M))}let b=this.groups;b.length===0&&(b=[{start:0,count:i.length}]);for(let y=0,I=b.length;y<I;++y){let F=b[y],z=F.start,C=F.count;for(let N=z,V=z+C;N<V;N+=3)v(i[N+0],i[N+1],i[N+2])}let R=new L,w=new L,E=new L,D=new L;function _(y){E.fromArray(r,y*3),D.copy(E);let I=h[y];R.copy(I),R.sub(E.multiplyScalar(E.dot(I))).normalize(),w.crossVectors(D,I);let z=w.dot(c[y])<0?-1:1;l[y*4]=R.x,l[y*4+1]=R.y,l[y*4+2]=R.z,l[y*4+3]=z}for(let y=0,I=b.length;y<I;++y){let F=b[y],z=F.start,C=F.count;for(let N=z,V=z+C;N<V;N+=3)_(i[N+0]),_(i[N+1]),_(i[N+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Pt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,h=new L,c=new L,d=new L;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),x=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),c.subVectors(o,r),d.subVectors(s,r),c.cross(d),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),h.fromBufferAttribute(i,m),a.add(c),l.add(c),h.add(c),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),c.subVectors(o,r),d.subVectors(s,r),c.cross(d),i.setXYZ(u+0,c.x,c.y,c.z),i.setXYZ(u+1,c.x,c.y,c.z),i.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(a,l){let h=a.array,c=a.itemSize,d=a.normalized,u=new h.constructor(l.length*c),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*c;for(let p=0;p<c;p++)u[g++]=h[f++]}return new Pt(u,c,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=e(l,i);t.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let c=0,d=h.length;c<d;c++){let u=h[c],f=e(u,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let h=i[l];e.data.attributes[l]=h.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let d=0,u=h.length;d<u;d++){let f=h[d];c.push(f.toJSON(e.data))}c.length>0&&(s[l]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(t))}let r=e.morphAttributes;for(let h in r){let c=[],d=r[h];for(let u=0,f=d.length;u<f;u++)c.push(d[u].clone(t));this.morphAttributes[h]=c}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,c=o.length;h<c;h++){let d=o[h];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vh=new Oe,Oi=new Fo,no=new bi,_h=new L,ps=new L,ms=new L,gs=new L,Xa=new L,io=new L,so=new re,ro=new re,oo=new re,yh=new L,Mh=new L,bh=new L,ao=new L,lo=new L,He=class extends Nt{constructor(e=new et,t=new cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){io.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=a[l],d=r[l];c!==0&&(Xa.fromBufferAttribute(d,e),o?io.addScaledVector(Xa,c):io.addScaledVector(Xa.sub(t),c))}t.add(io)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),no.copy(i.boundingSphere),no.applyMatrix4(r),Oi.copy(e.ray).recast(e.near),!(no.containsPoint(Oi.origin)===!1&&(Oi.intersectSphere(no,_h)===null||Oi.origin.distanceToSquared(_h)>(e.far-e.near)**2))&&(vh.copy(r).invert(),Oi.copy(e.ray).applyMatrix4(vh),!(i.boundingBox!==null&&Oi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Oi)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let b=M,R=v;b<R;b+=3){let w=a.getX(b),E=a.getX(b+1),D=a.getX(b+2);s=co(this,p,e,i,h,c,d,w,E,D),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let M=a.getX(m),v=a.getX(m+1),b=a.getX(m+2);s=co(this,o,e,i,h,c,d,M,v,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=M,R=v;b<R;b+=3){let w=b,E=b+1,D=b+2;s=co(this,p,e,i,h,c,d,w,E,D),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let M=m,v=m+1,b=m+2;s=co(this,o,e,i,h,c,d,M,v,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Sf(n,e,t,i,s,r,o,a){let l;if(e.side===tn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===yi,a),l===null)return null;lo.copy(a),lo.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(lo);return h<t.near||h>t.far?null:{distance:h,point:lo.clone(),object:n}}function co(n,e,t,i,s,r,o,a,l,h){n.getVertexPosition(a,ps),n.getVertexPosition(l,ms),n.getVertexPosition(h,gs);let c=Sf(n,e,t,i,ps,ms,gs,ao);if(c){s&&(so.fromBufferAttribute(s,a),ro.fromBufferAttribute(s,l),oo.fromBufferAttribute(s,h),c.uv=Gi.getInterpolation(ao,ps,ms,gs,so,ro,oo,new re)),r&&(so.fromBufferAttribute(r,a),ro.fromBufferAttribute(r,l),oo.fromBufferAttribute(r,h),c.uv1=Gi.getInterpolation(ao,ps,ms,gs,so,ro,oo,new re),c.uv2=c.uv1),o&&(yh.fromBufferAttribute(o,a),Mh.fromBufferAttribute(o,l),bh.fromBufferAttribute(o,h),c.normal=Gi.getInterpolation(ao,ps,ms,gs,yh,Mh,bh,new L),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let d={a,b:l,c:h,normal:new L,materialIndex:0};Gi.getNormal(ps,ms,gs,d.normal),c.face=d}return c}var Dn=class n extends et{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],c=[],d=[],u=0,f=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Te(h,3)),this.setAttribute("normal",new Te(c,3)),this.setAttribute("uv",new Te(d,2));function g(x,m,p,M,v,b,R,w,E,D,_){let y=b/E,I=R/D,F=b/2,z=R/2,C=w/2,N=E+1,V=D+1,H=0,W=0,Z=new L;for(let ne=0;ne<V;ne++){let ie=ne*I-z;for(let pe=0;pe<N;pe++){let P=pe*y-F;Z[x]=P*M,Z[m]=ie*v,Z[p]=C,h.push(Z.x,Z.y,Z.z),Z[x]=0,Z[m]=0,Z[p]=w>0?1:-1,c.push(Z.x,Z.y,Z.z),d.push(pe/E),d.push(1-ne/D),H+=1}}for(let ne=0;ne<D;ne++)for(let ie=0;ie<E;ie++){let pe=u+ie+N*ne,P=u+ie+N*(ne+1),B=u+(ie+1)+N*(ne+1),K=u+(ie+1)+N*ne;l.push(pe,P,K),l.push(P,B,K),W+=6}a.addGroup(f,W,_),f+=W,u+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ns(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function on(n){let e={};for(let t=0;t<n.length;t++){let i=Ns(n[t]);for(let s in i)e[s]=i[s]}return e}function wf(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function xu(n){return n.getRenderTarget()===null?n.outputColorSpace:lt.workingColorSpace}var jl={clone:Ns,merge:on},Tf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ef=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ut=class extends ri{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tf,this.fragmentShader=Ef,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ns(e.uniforms),this.uniformsGroups=wf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ko=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=Qn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},qt=class extends ko{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Io*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ca*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Io*2*Math.atan(Math.tan(Ca*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ca*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/h,s*=o.width/l,i*=o.height/h}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},xs=-90,vs=1,fl=class extends Nt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qt(xs,vs,e,t);s.layers=this.layers,this.add(s);let r=new qt(xs,vs,e,t);r.layers=this.layers,this.add(r);let o=new qt(xs,vs,e,t);o.layers=this.layers,this.add(o);let a=new qt(xs,vs,e,t);a.layers=this.layers,this.add(a);let l=new qt(xs,vs,e,t);l.layers=this.layers,this.add(l);let h=new qt(xs,vs,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let h of t)this.remove(h);if(e===Qn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Po)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,c]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,h),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,c),e.setRenderTarget(d,u,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Go=class extends yn{constructor(e,t,i,s,r,o,a,l,h,c){e=e!==void 0?e:[],t=t!==void 0?t:Is,super(e,t,i,s,r,o,a,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},pl=class extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];t.encoding!==void 0&&(cr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Wi?Mt:_n),this.texture=new Go(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ln}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Dn(5,5,5),r=new ut({name:"CubemapFromEquirect",uniforms:Ns(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:tn,blending:Gn});r.uniforms.tEquirect.value=t;let o=new He(s,r),a=t.minFilter;return t.minFilter===mr&&(t.minFilter=ln),new fl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},qa=new L,Af=new L,Cf=new Ke,Pn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=qa.subVectors(i,t).cross(Af.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(qa),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Cf.getNormalMatrix(e),s=this.coplanarPoint(qa).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Bi=new bi,ho=new L,gr=class{constructor(e=new Pn,t=new Pn,i=new Pn,s=new Pn,r=new Pn,o=new Pn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Qn){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],h=s[4],c=s[5],d=s[6],u=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],M=s[13],v=s[14],b=s[15];if(i[0].setComponents(l-r,u-h,m-f,b-p).normalize(),i[1].setComponents(l+r,u+h,m+f,b+p).normalize(),i[2].setComponents(l+o,u+c,m+g,b+M).normalize(),i[3].setComponents(l-o,u-c,m-g,b-M).normalize(),i[4].setComponents(l-a,u-d,m-x,b-v).normalize(),t===Qn)i[5].setComponents(l+a,u+d,m+x,b+v).normalize();else if(t===Po)i[5].setComponents(a,d,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bi)}intersectsSprite(e){return Bi.center.set(0,0,0),Bi.radius=.7071067811865476,Bi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bi)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ho.x=s.normal.x>0?e.max.x:e.min.x,ho.y=s.normal.y>0?e.max.y:e.min.y,ho.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ho)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function vu(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Rf(n,e){let t=e.isWebGL2,i=new WeakMap;function s(h,c){let d=h.array,u=h.usage,f=d.byteLength,g=n.createBuffer();n.bindBuffer(c,g),n.bufferData(c,d,u),h.onUploadCallback();let x;if(d instanceof Float32Array)x=n.FLOAT;else if(d instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(t)x=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=n.SHORT;else if(d instanceof Uint32Array)x=n.UNSIGNED_INT;else if(d instanceof Int32Array)x=n.INT;else if(d instanceof Int8Array)x=n.BYTE;else if(d instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:h.version,size:f}}function r(h,c,d){let u=c.array,f=c._updateRange,g=c.updateRanges;if(n.bindBuffer(d,h),f.count===-1&&g.length===0&&n.bufferSubData(d,0,u),g.length!==0){for(let x=0,m=g.length;x<m;x++){let p=g[x];t?n.bufferSubData(d,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count):n.bufferSubData(d,p.start*u.BYTES_PER_ELEMENT,u.subarray(p.start,p.start+p.count))}c.clearUpdateRanges()}f.count!==-1&&(t?n.bufferSubData(d,f.offset*u.BYTES_PER_ELEMENT,u,f.offset,f.count):n.bufferSubData(d,f.offset*u.BYTES_PER_ELEMENT,u.subarray(f.offset,f.offset+f.count)),f.count=-1),c.onUploadCallback()}function o(h){return h.isInterleavedBufferAttribute&&(h=h.data),i.get(h)}function a(h){h.isInterleavedBufferAttribute&&(h=h.data);let c=i.get(h);c&&(n.deleteBuffer(c.buffer),i.delete(h))}function l(h,c){if(h.isGLBufferAttribute){let u=i.get(h);(!u||u.version<h.version)&&i.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);let d=i.get(h);if(d===void 0)i.set(h,s(h,c));else if(d.version<h.version){if(d.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,h,c),d.version=h.version}}return{get:o,remove:a,update:l}}var Yt=class n extends et{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),h=a+1,c=l+1,d=e/a,u=t/l,f=[],g=[],x=[],m=[];for(let p=0;p<c;p++){let M=p*u-o;for(let v=0;v<h;v++){let b=v*d-r;g.push(b,-M,0),x.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){let v=M+h*p,b=M+h*(p+1),R=M+1+h*(p+1),w=M+1+h*p;f.push(v,b,w),f.push(b,R,w)}this.setIndex(f),this.setAttribute("position",new Te(g,3)),this.setAttribute("normal",new Te(x,3)),this.setAttribute("uv",new Te(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Pf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,If=`#ifdef USE_ALPHAHASH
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
#endif`,Lf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Df=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Uf=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Nf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ff=`#ifdef USE_AOMAP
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
#endif`,Of=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bf=`#ifdef USE_BATCHING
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
#endif`,zf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,kf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hf=`#ifdef USE_IRIDESCENCE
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
#endif`,Wf=`#ifdef USE_BUMPMAP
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
#endif`,Xf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$f=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Kf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,jf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Qf=`#define PI 3.141592653589793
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
} // validated`,ep=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tp=`vec3 transformedNormal = objectNormal;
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
#endif`,np=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ip=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,op="gl_FragColor = linearToOutputTexel( gl_FragColor );",ap=`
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
}`,lp=`#ifdef USE_ENVMAP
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
#endif`,cp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hp=`#ifdef USE_ENVMAP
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
#endif`,up=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dp=`#ifdef USE_ENVMAP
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
#endif`,fp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xp=`#ifdef USE_GRADIENTMAP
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
}`,vp=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,_p=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bp=`uniform bool receiveShadow;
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
#endif`,Sp=`#ifdef USE_ENVMAP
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
#endif`,wp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ep=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cp=`PhysicalMaterial material;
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
#endif`,Rp=`struct PhysicalMaterial {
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
}`,Pp=`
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
#endif`,Ip=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Up=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Np=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Fp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Op=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kp=`#if defined( USE_POINTS_UV )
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
#endif`,Gp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hp=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wp=`#ifdef USE_MORPHNORMALS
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
#endif`,Xp=`#ifdef USE_MORPHTARGETS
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
#endif`,qp=`#ifdef USE_MORPHTARGETS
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
#endif`,Yp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jp=`#ifdef USE_NORMALMAP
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
#endif`,Qp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,em=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,im=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,om=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,am=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,um=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pm=`float getShadowMask() {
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
}`,mm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gm=`#ifdef USE_SKINNING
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
#endif`,xm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vm=`#ifdef USE_SKINNING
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
#endif`,_m=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ym=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sm=`#ifdef USE_TRANSMISSION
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
#endif`,wm=`#ifdef USE_TRANSMISSION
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
#endif`,Tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pm=`uniform sampler2D t2D;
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
}`,Im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Um=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nm=`#include <common>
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
}`,Fm=`#if DEPTH_PACKING == 3200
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
}`,Om=`#define DISTANCE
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
}`,Bm=`#define DISTANCE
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
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,km=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gm=`uniform float scale;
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
}`,Vm=`uniform vec3 diffuse;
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
}`,Hm=`#include <common>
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
}`,Wm=`uniform vec3 diffuse;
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
}`,Xm=`#define LAMBERT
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
}`,qm=`#define LAMBERT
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
}`,Ym=`#define MATCAP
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
}`,Zm=`#define MATCAP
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
}`,$m=`#define NORMAL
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
}`,Jm=`#define NORMAL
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
}`,Km=`#define PHONG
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
}`,jm=`#define PHONG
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
}`,Qm=`#define STANDARD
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
}`,e0=`#define STANDARD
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
}`,t0=`#define TOON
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
}`,n0=`#define TOON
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
}`,i0=`uniform float size;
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
}`,s0=`uniform vec3 diffuse;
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
}`,r0=`#include <common>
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
}`,o0=`uniform vec3 color;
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
}`,a0=`uniform float rotation;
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
}`,l0=`uniform vec3 diffuse;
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
}`,ze={alphahash_fragment:Pf,alphahash_pars_fragment:If,alphamap_fragment:Lf,alphamap_pars_fragment:Df,alphatest_fragment:Uf,alphatest_pars_fragment:Nf,aomap_fragment:Ff,aomap_pars_fragment:Of,batching_pars_vertex:Bf,batching_vertex:zf,begin_vertex:kf,beginnormal_vertex:Gf,bsdfs:Vf,iridescence_fragment:Hf,bumpmap_pars_fragment:Wf,clipping_planes_fragment:Xf,clipping_planes_pars_fragment:qf,clipping_planes_pars_vertex:Yf,clipping_planes_vertex:Zf,color_fragment:$f,color_pars_fragment:Jf,color_pars_vertex:Kf,color_vertex:jf,common:Qf,cube_uv_reflection_fragment:ep,defaultnormal_vertex:tp,displacementmap_pars_vertex:np,displacementmap_vertex:ip,emissivemap_fragment:sp,emissivemap_pars_fragment:rp,colorspace_fragment:op,colorspace_pars_fragment:ap,envmap_fragment:lp,envmap_common_pars_fragment:cp,envmap_pars_fragment:hp,envmap_pars_vertex:up,envmap_physical_pars_fragment:Sp,envmap_vertex:dp,fog_vertex:fp,fog_pars_vertex:pp,fog_fragment:mp,fog_pars_fragment:gp,gradientmap_pars_fragment:xp,lightmap_fragment:vp,lightmap_pars_fragment:_p,lights_lambert_fragment:yp,lights_lambert_pars_fragment:Mp,lights_pars_begin:bp,lights_toon_fragment:wp,lights_toon_pars_fragment:Tp,lights_phong_fragment:Ep,lights_phong_pars_fragment:Ap,lights_physical_fragment:Cp,lights_physical_pars_fragment:Rp,lights_fragment_begin:Pp,lights_fragment_maps:Ip,lights_fragment_end:Lp,logdepthbuf_fragment:Dp,logdepthbuf_pars_fragment:Up,logdepthbuf_pars_vertex:Np,logdepthbuf_vertex:Fp,map_fragment:Op,map_pars_fragment:Bp,map_particle_fragment:zp,map_particle_pars_fragment:kp,metalnessmap_fragment:Gp,metalnessmap_pars_fragment:Vp,morphcolor_vertex:Hp,morphnormal_vertex:Wp,morphtarget_pars_vertex:Xp,morphtarget_vertex:qp,normal_fragment_begin:Yp,normal_fragment_maps:Zp,normal_pars_fragment:$p,normal_pars_vertex:Jp,normal_vertex:Kp,normalmap_pars_fragment:jp,clearcoat_normal_fragment_begin:Qp,clearcoat_normal_fragment_maps:em,clearcoat_pars_fragment:tm,iridescence_pars_fragment:nm,opaque_fragment:im,packing:sm,premultiplied_alpha_fragment:rm,project_vertex:om,dithering_fragment:am,dithering_pars_fragment:lm,roughnessmap_fragment:cm,roughnessmap_pars_fragment:hm,shadowmap_pars_fragment:um,shadowmap_pars_vertex:dm,shadowmap_vertex:fm,shadowmask_pars_fragment:pm,skinbase_vertex:mm,skinning_pars_vertex:gm,skinning_vertex:xm,skinnormal_vertex:vm,specularmap_fragment:_m,specularmap_pars_fragment:ym,tonemapping_fragment:Mm,tonemapping_pars_fragment:bm,transmission_fragment:Sm,transmission_pars_fragment:wm,uv_pars_fragment:Tm,uv_pars_vertex:Em,uv_vertex:Am,worldpos_vertex:Cm,background_vert:Rm,background_frag:Pm,backgroundCube_vert:Im,backgroundCube_frag:Lm,cube_vert:Dm,cube_frag:Um,depth_vert:Nm,depth_frag:Fm,distanceRGBA_vert:Om,distanceRGBA_frag:Bm,equirect_vert:zm,equirect_frag:km,linedashed_vert:Gm,linedashed_frag:Vm,meshbasic_vert:Hm,meshbasic_frag:Wm,meshlambert_vert:Xm,meshlambert_frag:qm,meshmatcap_vert:Ym,meshmatcap_frag:Zm,meshnormal_vert:$m,meshnormal_frag:Jm,meshphong_vert:Km,meshphong_frag:jm,meshphysical_vert:Qm,meshphysical_frag:e0,meshtoon_vert:t0,meshtoon_frag:n0,points_vert:i0,points_frag:s0,shadow_vert:r0,shadow_frag:o0,sprite_vert:a0,sprite_frag:l0},fe={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},zn={basic:{uniforms:on([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:on([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ee(0)}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:on([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:on([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:on([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Ee(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:on([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:on([fe.points,fe.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:on([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:on([fe.common,fe.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:on([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:on([fe.sprite,fe.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distanceRGBA:{uniforms:on([fe.common,fe.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distanceRGBA_vert,fragmentShader:ze.distanceRGBA_frag},shadow:{uniforms:on([fe.lights,fe.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};zn.physical={uniforms:on([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};var uo={r:0,b:0,g:0};function c0(n,e,t,i,s,r,o){let a=new Ee(0),l=r===!0?0:1,h,c,d=null,u=0,f=null;function g(m,p){let M=!1,v=p.isScene===!0?p.background:null;v&&v.isTexture&&(v=(p.backgroundBlurriness>0?t:e).get(v)),v===null?x(a,l):v&&v.isColor&&(x(v,1),M=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),v&&(v.isCubeTexture||v.mapping===na)?(c===void 0&&(c=new He(new Dn(1,1,1),new ut({name:"BackgroundCubeMaterial",uniforms:Ns(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=lt.getTransfer(v.colorSpace)!==vt,(d!==v||u!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=v,u=v.version,f=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(h===void 0&&(h=new He(new Yt(2,2),new ut({name:"BackgroundMaterial",uniforms:Ns(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=v,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=lt.getTransfer(v.colorSpace)!==vt,v.matrixAutoUpdate===!0&&v.updateMatrix(),h.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||u!==v.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,d=v,u=v.version,f=n.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null))}function x(m,p){m.getRGB(uo,xu(n)),i.buffers.color.setClear(uo.r,uo.g,uo.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(m,p=1){a.set(m),l=p,x(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,x(a,l)},render:g}}function h0(n,e,t,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},l=m(null),h=l,c=!1;function d(C,N,V,H,W){let Z=!1;if(o){let ne=x(H,V,N);h!==ne&&(h=ne,f(h.object)),Z=p(C,H,V,W),Z&&M(C,H,V,W)}else{let ne=N.wireframe===!0;(h.geometry!==H.id||h.program!==V.id||h.wireframe!==ne)&&(h.geometry=H.id,h.program=V.id,h.wireframe=ne,Z=!0)}W!==null&&t.update(W,n.ELEMENT_ARRAY_BUFFER),(Z||c)&&(c=!1,D(C,N,V,H),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function u(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function f(C){return i.isWebGL2?n.bindVertexArray(C):r.bindVertexArrayOES(C)}function g(C){return i.isWebGL2?n.deleteVertexArray(C):r.deleteVertexArrayOES(C)}function x(C,N,V){let H=V.wireframe===!0,W=a[C.id];W===void 0&&(W={},a[C.id]=W);let Z=W[N.id];Z===void 0&&(Z={},W[N.id]=Z);let ne=Z[H];return ne===void 0&&(ne=m(u()),Z[H]=ne),ne}function m(C){let N=[],V=[],H=[];for(let W=0;W<s;W++)N[W]=0,V[W]=0,H[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:V,attributeDivisors:H,object:C,attributes:{},index:null}}function p(C,N,V,H){let W=h.attributes,Z=N.attributes,ne=0,ie=V.getAttributes();for(let pe in ie)if(ie[pe].location>=0){let B=W[pe],K=Z[pe];if(K===void 0&&(pe==="instanceMatrix"&&C.instanceMatrix&&(K=C.instanceMatrix),pe==="instanceColor"&&C.instanceColor&&(K=C.instanceColor)),B===void 0||B.attribute!==K||K&&B.data!==K.data)return!0;ne++}return h.attributesNum!==ne||h.index!==H}function M(C,N,V,H){let W={},Z=N.attributes,ne=0,ie=V.getAttributes();for(let pe in ie)if(ie[pe].location>=0){let B=Z[pe];B===void 0&&(pe==="instanceMatrix"&&C.instanceMatrix&&(B=C.instanceMatrix),pe==="instanceColor"&&C.instanceColor&&(B=C.instanceColor));let K={};K.attribute=B,B&&B.data&&(K.data=B.data),W[pe]=K,ne++}h.attributes=W,h.attributesNum=ne,h.index=H}function v(){let C=h.newAttributes;for(let N=0,V=C.length;N<V;N++)C[N]=0}function b(C){R(C,0)}function R(C,N){let V=h.newAttributes,H=h.enabledAttributes,W=h.attributeDivisors;V[C]=1,H[C]===0&&(n.enableVertexAttribArray(C),H[C]=1),W[C]!==N&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](C,N),W[C]=N)}function w(){let C=h.newAttributes,N=h.enabledAttributes;for(let V=0,H=N.length;V<H;V++)N[V]!==C[V]&&(n.disableVertexAttribArray(V),N[V]=0)}function E(C,N,V,H,W,Z,ne){ne===!0?n.vertexAttribIPointer(C,N,V,W,Z):n.vertexAttribPointer(C,N,V,H,W,Z)}function D(C,N,V,H){if(i.isWebGL2===!1&&(C.isInstancedMesh||H.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;v();let W=H.attributes,Z=V.getAttributes(),ne=N.defaultAttributeValues;for(let ie in Z){let pe=Z[ie];if(pe.location>=0){let P=W[ie];if(P===void 0&&(ie==="instanceMatrix"&&C.instanceMatrix&&(P=C.instanceMatrix),ie==="instanceColor"&&C.instanceColor&&(P=C.instanceColor)),P!==void 0){let B=P.normalized,K=P.itemSize,te=t.get(P);if(te===void 0)continue;let se=te.buffer,_e=te.type,Le=te.bytesPerElement,be=i.isWebGL2===!0&&(_e===n.INT||_e===n.UNSIGNED_INT||P.gpuType===ru);if(P.isInterleavedBufferAttribute){let Ie=P.data,U=Ie.stride,he=P.offset;if(Ie.isInstancedInterleavedBuffer){for(let Q=0;Q<pe.locationSize;Q++)R(pe.location+Q,Ie.meshPerAttribute);C.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Ie.meshPerAttribute*Ie.count)}else for(let Q=0;Q<pe.locationSize;Q++)b(pe.location+Q);n.bindBuffer(n.ARRAY_BUFFER,se);for(let Q=0;Q<pe.locationSize;Q++)E(pe.location+Q,K/pe.locationSize,_e,B,U*Le,(he+K/pe.locationSize*Q)*Le,be)}else{if(P.isInstancedBufferAttribute){for(let Ie=0;Ie<pe.locationSize;Ie++)R(pe.location+Ie,P.meshPerAttribute);C.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let Ie=0;Ie<pe.locationSize;Ie++)b(pe.location+Ie);n.bindBuffer(n.ARRAY_BUFFER,se);for(let Ie=0;Ie<pe.locationSize;Ie++)E(pe.location+Ie,K/pe.locationSize,_e,B,K*Le,K/pe.locationSize*Ie*Le,be)}}else if(ne!==void 0){let B=ne[ie];if(B!==void 0)switch(B.length){case 2:n.vertexAttrib2fv(pe.location,B);break;case 3:n.vertexAttrib3fv(pe.location,B);break;case 4:n.vertexAttrib4fv(pe.location,B);break;default:n.vertexAttrib1fv(pe.location,B)}}}}w()}function _(){F();for(let C in a){let N=a[C];for(let V in N){let H=N[V];for(let W in H)g(H[W].object),delete H[W];delete N[V]}delete a[C]}}function y(C){if(a[C.id]===void 0)return;let N=a[C.id];for(let V in N){let H=N[V];for(let W in H)g(H[W].object),delete H[W];delete N[V]}delete a[C.id]}function I(C){for(let N in a){let V=a[N];if(V[C.id]===void 0)continue;let H=V[C.id];for(let W in H)g(H[W].object),delete H[W];delete V[C.id]}}function F(){z(),c=!0,h!==l&&(h=l,f(h.object))}function z(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:F,resetDefaultState:z,dispose:_,releaseStatesOfGeometry:y,releaseStatesOfProgram:I,initAttributes:v,enableAttribute:b,disableUnusedAttributes:w}}function u0(n,e,t,i){let s=i.isWebGL2,r;function o(c){r=c}function a(c,d){n.drawArrays(r,c,d),t.update(d,r,1)}function l(c,d,u){if(u===0)return;let f,g;if(s)f=n,g="drawArraysInstanced";else if(f=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](r,c,d,u),t.update(d,r,u)}function h(c,d,u){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<u;g++)this.render(c[g],d[g]);else{f.multiDrawArraysWEBGL(r,c,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=d[x];t.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=h}function d0(n,e,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let h=o||e.has("WEBGL_draw_buffers"),c=t.logarithmicDepthBuffer===!0,d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),p=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=u>0,b=o||e.has("OES_texture_float"),R=v&&b,w=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:h,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:c,maxTextures:d,maxVertexTextures:u,maxTextureSize:f,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:M,vertexTextures:v,floatFragmentTextures:b,floatVertexTextures:R,maxSamples:w}}function f0(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Pn,a=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=c(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?c(null):h();else{let M=r?0:i,v=M*4,b=p.clippingState||null;l.value=b,b=c(g,u,v,f);for(let R=0;R!==v;++R)b[R]=t[R];p.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(d,u,f,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,b=f;v!==x;++v,b+=4)o.copy(d[v]).applyMatrix4(M,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function p0(n){let e=new WeakMap;function t(o,a){return a===rl?o.mapping=Is:a===ol&&(o.mapping=Ls),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===rl||a===ol)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let h=new pl(l.height/2);return h.fromEquirectangularTexture(n,o),e.set(o,h),o.addEventListener("dispose",s),t(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Fs=class extends ko{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ts=4,Sh=[.125,.215,.35,.446,.526,.582],ki=20,Ya=new Fs,wh=new Ee,Za=null,$a=0,Ja=0,zi=(1+Math.sqrt(5))/2,_s=1/zi,Th=[new L(1,1,1),new L(-1,1,1),new L(1,1,-1),new L(-1,1,-1),new L(0,zi,_s),new L(0,zi,-_s),new L(_s,0,zi),new L(-_s,0,zi),new L(zi,_s,0),new L(-zi,_s,0)],Os=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Za=this._renderer.getRenderTarget(),$a=this._renderer.getActiveCubeFace(),Ja=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ch(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ah(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Za,$a,Ja),e.scissorTest=!1,fo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Is||e.mapping===Ls?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Za=this._renderer.getRenderTarget(),$a=this._renderer.getActiveCubeFace(),Ja=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ln,minFilter:ln,generateMipmaps:!1,type:ni,format:Ln,colorSpace:ii,depthBuffer:!1},s=Eh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Eh(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=m0(r)),this._blurMaterial=g0(r,e,t)}return s}_compileMaterial(e){let t=new He(this._lodPlanes[0],e);this._renderer.compile(t,Ya)}_sceneToCubeUV(e,t,i,s){let a=new qt(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,d=c.autoClear,u=c.toneMapping;c.getClearColor(wh),c.toneMapping=vi,c.autoClear=!1;let f=new cn({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),g=new He(new Dn,f),x=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,x=!0):(f.color.copy(wh),x=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(a.up.set(0,l[p],0),a.lookAt(h[p],0,0)):M===1?(a.up.set(0,0,l[p]),a.lookAt(0,h[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,h[p]));let v=this._cubeSize;fo(s,M*v,p>2?v:0,v,v),c.setRenderTarget(s),x&&c.render(g,a),c.render(e,a)}g.geometry.dispose(),g.material.dispose(),c.toneMapping=u,c.autoClear=d,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Is||e.mapping===Ls;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ch()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ah());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new He(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;fo(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Ya)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Th[(s-1)%Th.length];this._blur(e,s-1,s,r,o)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,d=new He(this._lodPlanes[s],h),u=h.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ki-1),x=r/g,m=isFinite(r)?1+Math.floor(c*x):ki;m>ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ki}`);let p=[],M=0;for(let E=0;E<ki;++E){let D=E/x,_=Math.exp(-D*D/2);p.push(_),E===0?M+=_:E<m&&(M+=2*_)}for(let E=0;E<p.length;E++)p[E]=p[E]/M;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:v}=this;u.dTheta.value=g,u.mipInt.value=v-i;let b=this._sizeLods[s],R=3*b*(s>v-Ts?s-v+Ts:0),w=4*(this._cubeSize-b);fo(t,R,w,3*b,2*b),l.setRenderTarget(t),l.render(d,Ya)}};function m0(n){let e=[],t=[],i=[],s=n,r=n-Ts+1+Sh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-Ts?l=Sh[o-n+Ts-1]:o===0&&(l=0),i.push(l);let h=1/(a-2),c=-h,d=1+h,u=[c,c,d,c,d,d,c,c,d,d,c,d],f=6,g=6,x=3,m=2,p=1,M=new Float32Array(x*g*f),v=new Float32Array(m*g*f),b=new Float32Array(p*g*f);for(let w=0;w<f;w++){let E=w%3*2/3-1,D=w>2?0:-1,_=[E,D,0,E+2/3,D,0,E+2/3,D+1,0,E,D,0,E+2/3,D+1,0,E,D+1,0];M.set(_,x*g*w),v.set(u,m*g*w);let y=[w,w,w,w,w,w];b.set(y,p*g*w)}let R=new et;R.setAttribute("position",new Pt(M,x)),R.setAttribute("uv",new Pt(v,m)),R.setAttribute("faceIndex",new Pt(b,p)),e.push(R),s>Ts&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Eh(n,e,t){let i=new gn(n,e,t);return i.texture.mapping=na,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function fo(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function g0(n,e,t){let i=new Float32Array(ki),s=new L(0,1,0);return new ut({name:"SphericalGaussianBlur",defines:{n:ki,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ql(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Ah(){return new ut({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ql(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Ch(){return new ut({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Ql(){return`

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
	`}function x0(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,h=l===rl||l===ol,c=l===Is||l===Ls;if(h||c)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let d=e.get(a);return t===null&&(t=new Os(n)),d=h?t.fromEquirectangular(a,d):t.fromCubemap(a,d),e.set(a,d),d.texture}else{if(e.has(a))return e.get(a).texture;{let d=a.image;if(h&&d&&d.height>0||c&&d&&s(d)){t===null&&(t=new Os(n));let u=h?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,u),a.addEventListener("dispose",r),u.texture}else return null}}}return a}function s(a){let l=0,h=6;for(let c=0;c<h;c++)a[c]!==void 0&&l++;return l===h}function r(a){let l=a.target;l.removeEventListener("dispose",r);let h=e.get(l);h!==void 0&&(e.delete(l),h.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function v0(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let s=t(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function _0(n,e,t,i){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);for(let g in u.morphAttributes){let x=u.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)e.remove(x[m])}u.removeEventListener("dispose",o),delete s[u.id];let f=r.get(u);f&&(e.remove(f),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function l(d){let u=d.attributes;for(let g in u)e.update(u[g],n.ARRAY_BUFFER);let f=d.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)e.update(x[m],n.ARRAY_BUFFER)}}function h(d){let u=[],f=d.index,g=d.attributes.position,x=0;if(f!==null){let M=f.array;x=f.version;for(let v=0,b=M.length;v<b;v+=3){let R=M[v+0],w=M[v+1],E=M[v+2];u.push(R,w,w,E,E,R)}}else if(g!==void 0){let M=g.array;x=g.version;for(let v=0,b=M.length/3-1;v<b;v+=3){let R=v+0,w=v+1,E=v+2;u.push(R,w,w,E,E,R)}}else return;let m=new(mu(u)?zo:Bo)(u,1);m.version=x;let p=r.get(d);p&&e.remove(p),r.set(d,m)}function c(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&h(d)}else h(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:c}}function y0(n,e,t,i){let s=i.isWebGL2,r;function o(f){r=f}let a,l;function h(f){a=f.type,l=f.bytesPerElement}function c(f,g){n.drawElements(r,g,a,f*l),t.update(g,r,1)}function d(f,g,x){if(x===0)return;let m,p;if(s)m=n,p="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,a,f*l,x),t.update(g,r,x)}function u(f,g,x){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<x;p++)this.render(f[p]/l,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,a,f,0,x);let p=0;for(let M=0;M<x;M++)p+=g[M];t.update(p,r,1)}}this.setMode=o,this.setIndex=h,this.render=c,this.renderInstances=d,this.renderMultiDraw=u}function M0(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function b0(n,e){return n[0]-e[0]}function S0(n,e){return Math.abs(e[1])-Math.abs(n[1])}function w0(n,e,t){let i={},s=new Float32Array(8),r=new WeakMap,o=new Ct,a=[];for(let h=0;h<8;h++)a[h]=[h,0];function l(h,c,d){let u=h.morphTargetInfluences;if(e.isWebGL2===!0){let f=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,g=f!==void 0?f.length:0,x=r.get(c);if(x===void 0||x.count!==g){let C=function(){F.dispose(),r.delete(c),c.removeEventListener("dispose",C)};x!==void 0&&x.texture.dispose();let M=c.morphAttributes.position!==void 0,v=c.morphAttributes.normal!==void 0,b=c.morphAttributes.color!==void 0,R=c.morphAttributes.position||[],w=c.morphAttributes.normal||[],E=c.morphAttributes.color||[],D=0;M===!0&&(D=1),v===!0&&(D=2),b===!0&&(D=3);let _=c.attributes.position.count*D,y=1;_>e.maxTextureSize&&(y=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let I=new Float32Array(_*y*4*g),F=new No(I,_,y,g);F.type=xi,F.needsUpdate=!0;let z=D*4;for(let N=0;N<g;N++){let V=R[N],H=w[N],W=E[N],Z=_*y*4*N;for(let ne=0;ne<V.count;ne++){let ie=ne*z;M===!0&&(o.fromBufferAttribute(V,ne),I[Z+ie+0]=o.x,I[Z+ie+1]=o.y,I[Z+ie+2]=o.z,I[Z+ie+3]=0),v===!0&&(o.fromBufferAttribute(H,ne),I[Z+ie+4]=o.x,I[Z+ie+5]=o.y,I[Z+ie+6]=o.z,I[Z+ie+7]=0),b===!0&&(o.fromBufferAttribute(W,ne),I[Z+ie+8]=o.x,I[Z+ie+9]=o.y,I[Z+ie+10]=o.z,I[Z+ie+11]=W.itemSize===4?o.w:1)}}x={count:g,texture:F,size:new re(_,y)},r.set(c,x),c.addEventListener("dispose",C)}let m=0;for(let M=0;M<u.length;M++)m+=u[M];let p=c.morphTargetsRelative?1:1-m;d.getUniforms().setValue(n,"morphTargetBaseInfluence",p),d.getUniforms().setValue(n,"morphTargetInfluences",u),d.getUniforms().setValue(n,"morphTargetsTexture",x.texture,t),d.getUniforms().setValue(n,"morphTargetsTextureSize",x.size)}else{let f=u===void 0?0:u.length,g=i[c.id];if(g===void 0||g.length!==f){g=[];for(let v=0;v<f;v++)g[v]=[v,0];i[c.id]=g}for(let v=0;v<f;v++){let b=g[v];b[0]=v,b[1]=u[v]}g.sort(S0);for(let v=0;v<8;v++)v<f&&g[v][1]?(a[v][0]=g[v][0],a[v][1]=g[v][1]):(a[v][0]=Number.MAX_SAFE_INTEGER,a[v][1]=0);a.sort(b0);let x=c.morphAttributes.position,m=c.morphAttributes.normal,p=0;for(let v=0;v<8;v++){let b=a[v],R=b[0],w=b[1];R!==Number.MAX_SAFE_INTEGER&&w?(x&&c.getAttribute("morphTarget"+v)!==x[R]&&c.setAttribute("morphTarget"+v,x[R]),m&&c.getAttribute("morphNormal"+v)!==m[R]&&c.setAttribute("morphNormal"+v,m[R]),s[v]=w,p+=w):(x&&c.hasAttribute("morphTarget"+v)===!0&&c.deleteAttribute("morphTarget"+v),m&&c.hasAttribute("morphNormal"+v)===!0&&c.deleteAttribute("morphNormal"+v),s[v]=0)}let M=c.morphTargetsRelative?1:1-p;d.getUniforms().setValue(n,"morphTargetBaseInfluence",M),d.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function T0(n,e,t,i){let s=new WeakMap;function r(l){let h=i.render.frame,c=l.geometry,d=e.get(l,c);if(s.get(d)!==h&&(e.update(d),s.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==h&&(u.update(),s.set(u,h))}return d}function o(){s=new WeakMap}function a(l){let h=l.target;h.removeEventListener("dispose",a),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}var Bs=class extends yn{constructor(e,t,i,s,r,o,a,l,h,c){if(c=c!==void 0?c:Hi,c!==Hi&&c!==Ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&c===Hi&&(i=kn),i===void 0&&c===Ds&&(i=Vi),super(null,s,r,o,a,l,c,i,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:an,this.minFilter=l!==void 0?l:an,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},_u=new yn,yu=new Bs(1,1);yu.compareFunction=pu;var Mu=new No,bu=new dl,Su=new Go,Rh=[],Ph=[],Ih=new Float32Array(16),Lh=new Float32Array(9),Dh=new Float32Array(4);function qs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Rh[s];if(r===void 0&&(r=new Float32Array(s),Rh[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Ft(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ot(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function sa(n,e){let t=Ph[e];t===void 0&&(t=new Int32Array(e),Ph[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function E0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function A0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2fv(this.addr,e),Ot(t,e)}}function C0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;n.uniform3fv(this.addr,e),Ot(t,e)}}function R0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4fv(this.addr,e),Ot(t,e)}}function P0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,i))return;Dh.set(i),n.uniformMatrix2fv(this.addr,!1,Dh),Ot(t,i)}}function I0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,i))return;Lh.set(i),n.uniformMatrix3fv(this.addr,!1,Lh),Ot(t,i)}}function L0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,i))return;Ih.set(i),n.uniformMatrix4fv(this.addr,!1,Ih),Ot(t,i)}}function D0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function U0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2iv(this.addr,e),Ot(t,e)}}function N0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;n.uniform3iv(this.addr,e),Ot(t,e)}}function F0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4iv(this.addr,e),Ot(t,e)}}function O0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function B0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2uiv(this.addr,e),Ot(t,e)}}function z0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;n.uniform3uiv(this.addr,e),Ot(t,e)}}function k0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4uiv(this.addr,e),Ot(t,e)}}function G0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?yu:_u;t.setTexture2D(e||r,s)}function V0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||bu,s)}function H0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Su,s)}function W0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Mu,s)}function X0(n){switch(n){case 5126:return E0;case 35664:return A0;case 35665:return C0;case 35666:return R0;case 35674:return P0;case 35675:return I0;case 35676:return L0;case 5124:case 35670:return D0;case 35667:case 35671:return U0;case 35668:case 35672:return N0;case 35669:case 35673:return F0;case 5125:return O0;case 36294:return B0;case 36295:return z0;case 36296:return k0;case 35678:case 36198:case 36298:case 36306:case 35682:return G0;case 35679:case 36299:case 36307:return V0;case 35680:case 36300:case 36308:case 36293:return H0;case 36289:case 36303:case 36311:case 36292:return W0}}function q0(n,e){n.uniform1fv(this.addr,e)}function Y0(n,e){let t=qs(e,this.size,2);n.uniform2fv(this.addr,t)}function Z0(n,e){let t=qs(e,this.size,3);n.uniform3fv(this.addr,t)}function $0(n,e){let t=qs(e,this.size,4);n.uniform4fv(this.addr,t)}function J0(n,e){let t=qs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function K0(n,e){let t=qs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function j0(n,e){let t=qs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Q0(n,e){n.uniform1iv(this.addr,e)}function eg(n,e){n.uniform2iv(this.addr,e)}function tg(n,e){n.uniform3iv(this.addr,e)}function ng(n,e){n.uniform4iv(this.addr,e)}function ig(n,e){n.uniform1uiv(this.addr,e)}function sg(n,e){n.uniform2uiv(this.addr,e)}function rg(n,e){n.uniform3uiv(this.addr,e)}function og(n,e){n.uniform4uiv(this.addr,e)}function ag(n,e,t){let i=this.cache,s=e.length,r=sa(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),Ot(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||_u,r[o])}function lg(n,e,t){let i=this.cache,s=e.length,r=sa(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),Ot(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||bu,r[o])}function cg(n,e,t){let i=this.cache,s=e.length,r=sa(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),Ot(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Su,r[o])}function hg(n,e,t){let i=this.cache,s=e.length,r=sa(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),Ot(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Mu,r[o])}function ug(n){switch(n){case 5126:return q0;case 35664:return Y0;case 35665:return Z0;case 35666:return $0;case 35674:return J0;case 35675:return K0;case 35676:return j0;case 5124:case 35670:return Q0;case 35667:case 35671:return eg;case 35668:case 35672:return tg;case 35669:case 35673:return ng;case 5125:return ig;case 36294:return sg;case 36295:return rg;case 36296:return og;case 35678:case 36198:case 36298:case 36306:case 35682:return ag;case 35679:case 36299:case 36307:return lg;case 35680:case 36300:case 36308:case 36293:return cg;case 36289:case 36303:case 36311:case 36292:return hg}}var ml=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=X0(t.type)}},gl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ug(t.type)}},xl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Ka=/(\w+)(\])?(\[|\.)?/g;function Uh(n,e){n.seq.push(e),n.map[e.id]=e}function dg(n,e,t){let i=n.name,s=i.length;for(Ka.lastIndex=0;;){let r=Ka.exec(i),o=Ka.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){Uh(t,h===void 0?new ml(a,n,e):new gl(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new xl(a),Uh(t,d)),t=d}}}var Ps=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);dg(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Nh(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var fg=37297,pg=0;function mg(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function gg(n){let e=lt.getPrimaries(lt.workingColorSpace),t=lt.getPrimaries(n),i;switch(e===t?i="":e===Ro&&t===Co?i="LinearDisplayP3ToLinearSRGB":e===Co&&t===Ro&&(i="LinearSRGBToLinearDisplayP3"),n){case ii:case ia:return[i,"LinearTransferOETF"];case Mt:case Kl:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Fh(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+mg(n.getShaderSource(e),o)}else return s}function xg(n,e){let t=gg(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function vg(n,e){let t;switch(e){case Bd:t="Linear";break;case zd:t="Reinhard";break;case kd:t="OptimizedCineon";break;case Gd:t="ACESFilmic";break;case Vd:t="AgX";break;case Zl:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function _g(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Es).join(`
`)}function yg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Es).join(`
`)}function Mg(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function bg(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Es(n){return n!==""}function Oh(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Bh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Sg=/^[ \t]*#include +<([\w\d./]+)>/gm;function vl(n){return n.replace(Sg,Tg)}var wg=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Tg(n,e){let t=ze[e];if(t===void 0){let i=wg.get(e);if(i!==void 0)t=ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return vl(t)}var Eg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zh(n){return n.replace(Eg,Ag)}function Ag(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function kh(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Cg(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===nu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===ql?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Jn&&(e="SHADOWMAP_TYPE_VSM"),e}function Rg(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Is:case Ls:e="ENVMAP_TYPE_CUBE";break;case na:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Pg(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ls&&(e="ENVMAP_MODE_REFRACTION"),e}function Ig(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case iu:e="ENVMAP_BLENDING_MULTIPLY";break;case Fd:e="ENVMAP_BLENDING_MIX";break;case Od:e="ENVMAP_BLENDING_ADD";break}return e}function Lg(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Dg(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Cg(t),h=Rg(t),c=Pg(t),d=Ig(t),u=Lg(t),f=t.isWebGL2?"":_g(t),g=yg(t),x=Mg(r),m=s.createProgram(),p,M,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Es).join(`
`),p.length>0&&(p+=`
`),M=[f,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Es).join(`
`),M.length>0&&(M+=`
`)):(p=[kh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Es).join(`
`),M=[f,kh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vi?"#define TONE_MAPPING":"",t.toneMapping!==vi?ze.tonemapping_pars_fragment:"",t.toneMapping!==vi?vg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,xg("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Es).join(`
`)),o=vl(o),o=Oh(o,t),o=Bh(o,t),a=vl(a),a=Oh(a,t),a=Bh(a,t),o=zh(o),a=zh(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,M=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===rh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);let b=v+p+o,R=v+M+a,w=Nh(s,s.VERTEX_SHADER,b),E=Nh(s,s.FRAGMENT_SHADER,R);s.attachShader(m,w),s.attachShader(m,E),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function D(F){if(n.debug.checkShaderErrors){let z=s.getProgramInfoLog(m).trim(),C=s.getShaderInfoLog(w).trim(),N=s.getShaderInfoLog(E).trim(),V=!0,H=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,w,E);else{let W=Fh(s,w,"vertex"),Z=Fh(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+z+`
`+W+`
`+Z)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(C===""||N==="")&&(H=!1);H&&(F.diagnostics={runnable:V,programLog:z,vertexShader:{log:C,prefix:p},fragmentShader:{log:N,prefix:M}})}s.deleteShader(w),s.deleteShader(E),_=new Ps(s,m),y=bg(s,m)}let _;this.getUniforms=function(){return _===void 0&&D(this),_};let y;this.getAttributes=function(){return y===void 0&&D(this),y};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,fg)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=pg++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=E,this}var Ug=0,_l=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new yl(e),t.set(e,i)),i}},yl=class{constructor(e){this.id=Ug++,this.code=e,this.usedTimes=0}};function Ng(n,e,t,i,s,r,o){let a=new Oo,l=new _l,h=[],c=s.isWebGL2,d=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return _===0?"uv":`uv${_}`}function m(_,y,I,F,z){let C=F.fog,N=z.geometry,V=_.isMeshStandardMaterial?F.environment:null,H=(_.isMeshStandardMaterial?t:e).get(_.envMap||V),W=H&&H.mapping===na?H.image.height:null,Z=g[_.type];_.precision!==null&&(f=s.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let ne=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ie=ne!==void 0?ne.length:0,pe=0;N.morphAttributes.position!==void 0&&(pe=1),N.morphAttributes.normal!==void 0&&(pe=2),N.morphAttributes.color!==void 0&&(pe=3);let P,B,K,te;if(Z){let nn=zn[Z];P=nn.vertexShader,B=nn.fragmentShader}else P=_.vertexShader,B=_.fragmentShader,l.update(_),K=l.getVertexShaderID(_),te=l.getFragmentShaderID(_);let se=n.getRenderTarget(),_e=z.isInstancedMesh===!0,Le=z.isBatchedMesh===!0,be=!!_.map,Ie=!!_.matcap,U=!!H,he=!!_.aoMap,Q=!!_.lightMap,le=!!_.bumpMap,j=!!_.normalMap,Ae=!!_.displacementMap,ve=!!_.emissiveMap,T=!!_.metalnessMap,S=!!_.roughnessMap,k=_.anisotropy>0,oe=_.clearcoat>0,J=_.iridescence>0,ee=_.sheen>0,Me=_.transmission>0,ue=k&&!!_.anisotropyMap,xe=oe&&!!_.clearcoatMap,Re=oe&&!!_.clearcoatNormalMap,We=oe&&!!_.clearcoatRoughnessMap,ae=J&&!!_.iridescenceMap,it=J&&!!_.iridescenceThicknessMap,Qe=ee&&!!_.sheenColorMap,Be=ee&&!!_.sheenRoughnessMap,Pe=!!_.specularMap,we=!!_.specularColorMap,qe=!!_.specularIntensityMap,ot=Me&&!!_.transmissionMap,St=Me&&!!_.thicknessMap,$e=!!_.gradientMap,de=!!_.alphaMap,O=_.alphaTest>0,me=!!_.alphaHash,ge=!!_.extensions,Ne=!!N.attributes.uv1,De=!!N.attributes.uv2,pt=!!N.attributes.uv3,mt=vi;return _.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(mt=n.toneMapping),{isWebGL2:c,shaderID:Z,shaderType:_.type,shaderName:_.name,vertexShader:P,fragmentShader:B,defines:_.defines,customVertexShaderID:K,customFragmentShaderID:te,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:Le,instancing:_e,instancingColor:_e&&z.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:se===null?n.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:ii,map:be,matcap:Ie,envMap:U,envMapMode:U&&H.mapping,envMapCubeUVHeight:W,aoMap:he,lightMap:Q,bumpMap:le,normalMap:j,displacementMap:u&&Ae,emissiveMap:ve,normalMapObjectSpace:j&&_.normalMapType===Qd,normalMapTangentSpace:j&&_.normalMapType===fu,metalnessMap:T,roughnessMap:S,anisotropy:k,anisotropyMap:ue,clearcoat:oe,clearcoatMap:xe,clearcoatNormalMap:Re,clearcoatRoughnessMap:We,iridescence:J,iridescenceMap:ae,iridescenceThicknessMap:it,sheen:ee,sheenColorMap:Qe,sheenRoughnessMap:Be,specularMap:Pe,specularColorMap:we,specularIntensityMap:qe,transmission:Me,transmissionMap:ot,thicknessMap:St,gradientMap:$e,opaque:_.transparent===!1&&_.blending===Cs,alphaMap:de,alphaTest:O,alphaHash:me,combine:_.combine,mapUv:be&&x(_.map.channel),aoMapUv:he&&x(_.aoMap.channel),lightMapUv:Q&&x(_.lightMap.channel),bumpMapUv:le&&x(_.bumpMap.channel),normalMapUv:j&&x(_.normalMap.channel),displacementMapUv:Ae&&x(_.displacementMap.channel),emissiveMapUv:ve&&x(_.emissiveMap.channel),metalnessMapUv:T&&x(_.metalnessMap.channel),roughnessMapUv:S&&x(_.roughnessMap.channel),anisotropyMapUv:ue&&x(_.anisotropyMap.channel),clearcoatMapUv:xe&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:Re&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:We&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ae&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:it&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:Qe&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:Be&&x(_.sheenRoughnessMap.channel),specularMapUv:Pe&&x(_.specularMap.channel),specularColorMapUv:we&&x(_.specularColorMap.channel),specularIntensityMapUv:qe&&x(_.specularIntensityMap.channel),transmissionMapUv:ot&&x(_.transmissionMap.channel),thicknessMapUv:St&&x(_.thicknessMap.channel),alphaMapUv:de&&x(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(j||k),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,vertexUv1s:Ne,vertexUv2s:De,vertexUv3s:pt,pointsUvs:z.isPoints===!0&&!!N.attributes.uv&&(be||de),fog:!!C,useFog:_.fog===!0,fogExp2:C&&C.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:z.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:pe,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:mt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:be&&_.map.isVideoTexture===!0&&lt.getTransfer(_.map.colorSpace)===vt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ct,flipSided:_.side===tn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionDerivatives:ge&&_.extensions.derivatives===!0,extensionFragDepth:ge&&_.extensions.fragDepth===!0,extensionDrawBuffers:ge&&_.extensions.drawBuffers===!0,extensionShaderTextureLOD:ge&&_.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ge&&_.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:c||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:c||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:c||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()}}function p(_){let y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)y.push(I),y.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(M(y,_),v(y,_),y.push(n.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function M(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapCubeUVHeight),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.morphAttributeCount),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function v(_,y){a.disableAll(),y.isWebGL2&&a.enable(0),y.supportsVertexTextures&&a.enable(1),y.instancing&&a.enable(2),y.instancingColor&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),_.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.skinning&&a.enable(4),y.morphTargets&&a.enable(5),y.morphNormals&&a.enable(6),y.morphColors&&a.enable(7),y.premultipliedAlpha&&a.enable(8),y.shadowMapEnabled&&a.enable(9),y.useLegacyLights&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),_.push(a.mask)}function b(_){let y=g[_.type],I;if(y){let F=zn[y];I=jl.clone(F.uniforms)}else I=_.uniforms;return I}function R(_,y){let I;for(let F=0,z=h.length;F<z;F++){let C=h[F];if(C.cacheKey===y){I=C,++I.usedTimes;break}}return I===void 0&&(I=new Dg(n,y,_,r),h.push(I)),I}function w(_){if(--_.usedTimes===0){let y=h.indexOf(_);h[y]=h[h.length-1],h.pop(),_.destroy()}}function E(_){l.remove(_)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:R,releaseProgram:w,releaseShaderCache:E,programs:h,dispose:D}}function Fg(){let n=new WeakMap;function e(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function t(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:s}}function Og(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Gh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Vh(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d,u,f,g,x,m){let p=n[e];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},n[e]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=x,p.group=m),e++,p}function a(d,u,f,g,x,m){let p=o(d,u,f,g,x,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(d,u,f,g,x,m){let p=o(d,u,f,g,x,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function h(d,u){t.length>1&&t.sort(d||Og),i.length>1&&i.sort(u||Gh),s.length>1&&s.sort(u||Gh)}function c(){for(let d=e,u=n.length;d<u;d++){let f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:c,sort:h}}function Bg(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Vh,n.set(i,[o])):s>=r.length?(o=new Vh,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function zg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Ee};break;case"SpotLight":t={position:new L,direction:new L,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":t={color:new Ee,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function kg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Gg=0;function Vg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Hg(n,e){let t=new zg,i=kg(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)s.probe.push(new L);let r=new L,o=new Oe,a=new Oe;function l(c,d){let u=0,f=0,g=0;for(let F=0;F<9;F++)s.probe[F].set(0,0,0);let x=0,m=0,p=0,M=0,v=0,b=0,R=0,w=0,E=0,D=0,_=0;c.sort(Vg);let y=d===!0?Math.PI:1;for(let F=0,z=c.length;F<z;F++){let C=c[F],N=C.color,V=C.intensity,H=C.distance,W=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=N.r*V*y,f+=N.g*V*y,g+=N.b*V*y;else if(C.isLightProbe){for(let Z=0;Z<9;Z++)s.probe[Z].addScaledVector(C.sh.coefficients[Z],V);_++}else if(C.isDirectionalLight){let Z=t.get(C);if(Z.color.copy(C.color).multiplyScalar(C.intensity*y),C.castShadow){let ne=C.shadow,ie=i.get(C);ie.shadowBias=ne.bias,ie.shadowNormalBias=ne.normalBias,ie.shadowRadius=ne.radius,ie.shadowMapSize=ne.mapSize,s.directionalShadow[x]=ie,s.directionalShadowMap[x]=W,s.directionalShadowMatrix[x]=C.shadow.matrix,b++}s.directional[x]=Z,x++}else if(C.isSpotLight){let Z=t.get(C);Z.position.setFromMatrixPosition(C.matrixWorld),Z.color.copy(N).multiplyScalar(V*y),Z.distance=H,Z.coneCos=Math.cos(C.angle),Z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),Z.decay=C.decay,s.spot[p]=Z;let ne=C.shadow;if(C.map&&(s.spotLightMap[E]=C.map,E++,ne.updateMatrices(C),C.castShadow&&D++),s.spotLightMatrix[p]=ne.matrix,C.castShadow){let ie=i.get(C);ie.shadowBias=ne.bias,ie.shadowNormalBias=ne.normalBias,ie.shadowRadius=ne.radius,ie.shadowMapSize=ne.mapSize,s.spotShadow[p]=ie,s.spotShadowMap[p]=W,w++}p++}else if(C.isRectAreaLight){let Z=t.get(C);Z.color.copy(N).multiplyScalar(V),Z.halfWidth.set(C.width*.5,0,0),Z.halfHeight.set(0,C.height*.5,0),s.rectArea[M]=Z,M++}else if(C.isPointLight){let Z=t.get(C);if(Z.color.copy(C.color).multiplyScalar(C.intensity*y),Z.distance=C.distance,Z.decay=C.decay,C.castShadow){let ne=C.shadow,ie=i.get(C);ie.shadowBias=ne.bias,ie.shadowNormalBias=ne.normalBias,ie.shadowRadius=ne.radius,ie.shadowMapSize=ne.mapSize,ie.shadowCameraNear=ne.camera.near,ie.shadowCameraFar=ne.camera.far,s.pointShadow[m]=ie,s.pointShadowMap[m]=W,s.pointShadowMatrix[m]=C.shadow.matrix,R++}s.point[m]=Z,m++}else if(C.isHemisphereLight){let Z=t.get(C);Z.skyColor.copy(C.color).multiplyScalar(V*y),Z.groundColor.copy(C.groundColor).multiplyScalar(V*y),s.hemi[v]=Z,v++}}M>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=fe.LTC_FLOAT_1,s.rectAreaLTC2=fe.LTC_FLOAT_2):(s.rectAreaLTC1=fe.LTC_HALF_1,s.rectAreaLTC2=fe.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=fe.LTC_FLOAT_1,s.rectAreaLTC2=fe.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=fe.LTC_HALF_1,s.rectAreaLTC2=fe.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=u,s.ambient[1]=f,s.ambient[2]=g;let I=s.hash;(I.directionalLength!==x||I.pointLength!==m||I.spotLength!==p||I.rectAreaLength!==M||I.hemiLength!==v||I.numDirectionalShadows!==b||I.numPointShadows!==R||I.numSpotShadows!==w||I.numSpotMaps!==E||I.numLightProbes!==_)&&(s.directional.length=x,s.spot.length=p,s.rectArea.length=M,s.point.length=m,s.hemi.length=v,s.directionalShadow.length=b,s.directionalShadowMap.length=b,s.pointShadow.length=R,s.pointShadowMap.length=R,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=b,s.pointShadowMatrix.length=R,s.spotLightMatrix.length=w+E-D,s.spotLightMap.length=E,s.numSpotLightShadowsWithMaps=D,s.numLightProbes=_,I.directionalLength=x,I.pointLength=m,I.spotLength=p,I.rectAreaLength=M,I.hemiLength=v,I.numDirectionalShadows=b,I.numPointShadows=R,I.numSpotShadows=w,I.numSpotMaps=E,I.numLightProbes=_,s.version=Gg++)}function h(c,d){let u=0,f=0,g=0,x=0,m=0,p=d.matrixWorldInverse;for(let M=0,v=c.length;M<v;M++){let b=c[M];if(b.isDirectionalLight){let R=s.directional[u];R.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(p),u++}else if(b.isSpotLight){let R=s.spot[g];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(p),g++}else if(b.isRectAreaLight){let R=s.rectArea[x];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(p),a.identity(),o.copy(b.matrixWorld),o.premultiply(p),a.extractRotation(o),R.halfWidth.set(b.width*.5,0,0),R.halfHeight.set(0,b.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let R=s.point[f];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(p),f++}else if(b.isHemisphereLight){let R=s.hemi[m];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(p),m++}}}return{setup:l,setupView:h,state:s}}function Hh(n,e){let t=new Hg(n,e),i=[],s=[];function r(){i.length=0,s.length=0}function o(d){i.push(d)}function a(d){s.push(d)}function l(d){t.setup(i,d)}function h(d){t.setupView(i,d)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:t},setupLights:l,setupLightsView:h,pushLight:o,pushShadow:a}}function Wg(n,e){let t=new WeakMap;function i(r,o=0){let a=t.get(r),l;return a===void 0?(l=new Hh(n,e),t.set(r,[l])):o>=a.length?(l=new Hh(n,e),a.push(l)):l=a[o],l}function s(){t=new WeakMap}return{get:i,dispose:s}}var xr=class extends ri{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ml=class extends ri{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Xg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qg=`uniform sampler2D shadow_pass;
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
}`;function Yg(n,e,t){let i=new gr,s=new re,r=new re,o=new Ct,a=new xr({depthPacking:Jl}),l=new Ml,h={},c=t.maxTextureSize,d={[yi]:tn,[tn]:yi,[ct]:ct},u=new ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:Xg,fragmentShader:qg}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new et;g.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new He(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nu;let p=this.type;this.render=function(w,E,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let _=n.getRenderTarget(),y=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Gn),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let z=p!==Jn&&this.type===Jn,C=p===Jn&&this.type!==Jn;for(let N=0,V=w.length;N<V;N++){let H=w[N],W=H.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let Z=W.getFrameExtents();if(s.multiply(Z),r.copy(W.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/Z.x),s.x=r.x*Z.x,W.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/Z.y),s.y=r.y*Z.y,W.mapSize.y=r.y)),W.map===null||z===!0||C===!0){let ie=this.type!==Jn?{minFilter:an,magFilter:an}:{};W.map!==null&&W.map.dispose(),W.map=new gn(s.x,s.y,ie),W.map.texture.name=H.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();let ne=W.getViewportCount();for(let ie=0;ie<ne;ie++){let pe=W.getViewport(ie);o.set(r.x*pe.x,r.y*pe.y,r.x*pe.z,r.y*pe.w),F.viewport(o),W.updateMatrices(H,ie),i=W.getFrustum(),b(E,D,W.camera,H,this.type)}W.isPointLightShadow!==!0&&this.type===Jn&&M(W,D),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(_,y,I)};function M(w,E){let D=e.update(x);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new gn(s.x,s.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(E,null,D,u,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(E,null,D,f,x,null)}function v(w,E,D,_){let y=null,I=D.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)y=I;else if(y=D.isPointLight===!0?l:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let F=y.uuid,z=E.uuid,C=h[F];C===void 0&&(C={},h[F]=C);let N=C[z];N===void 0&&(N=y.clone(),C[z]=N,E.addEventListener("dispose",R)),y=N}if(y.visible=E.visible,y.wireframe=E.wireframe,_===Jn?y.side=E.shadowSide!==null?E.shadowSide:E.side:y.side=E.shadowSide!==null?E.shadowSide:d[E.side],y.alphaMap=E.alphaMap,y.alphaTest=E.alphaTest,y.map=E.map,y.clipShadows=E.clipShadows,y.clippingPlanes=E.clippingPlanes,y.clipIntersection=E.clipIntersection,y.displacementMap=E.displacementMap,y.displacementScale=E.displacementScale,y.displacementBias=E.displacementBias,y.wireframeLinewidth=E.wireframeLinewidth,y.linewidth=E.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let F=n.properties.get(y);F.light=D}return y}function b(w,E,D,_,y){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===Jn)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,w.matrixWorld);let z=e.update(w),C=w.material;if(Array.isArray(C)){let N=z.groups;for(let V=0,H=N.length;V<H;V++){let W=N[V],Z=C[W.materialIndex];if(Z&&Z.visible){let ne=v(w,Z,_,y);w.onBeforeShadow(n,w,E,D,z,ne,W),n.renderBufferDirect(D,null,z,ne,w,W),w.onAfterShadow(n,w,E,D,z,ne,W)}}}else if(C.visible){let N=v(w,C,_,y);w.onBeforeShadow(n,w,E,D,z,N,null),n.renderBufferDirect(D,null,z,N,w,null),w.onAfterShadow(n,w,E,D,z,N,null)}}let F=w.children;for(let z=0,C=F.length;z<C;z++)b(F[z],E,D,_,y)}function R(w){w.target.removeEventListener("dispose",R);for(let D in h){let _=h[D],y=w.target.uuid;y in _&&(_[y].dispose(),delete _[y])}}}function Zg(n,e,t){let i=t.isWebGL2;function s(){let O=!1,me=new Ct,ge=null,Ne=new Ct(0,0,0,0);return{setMask:function(De){ge!==De&&!O&&(n.colorMask(De,De,De,De),ge=De)},setLocked:function(De){O=De},setClear:function(De,pt,mt,Vt,nn){nn===!0&&(De*=Vt,pt*=Vt,mt*=Vt),me.set(De,pt,mt,Vt),Ne.equals(me)===!1&&(n.clearColor(De,pt,mt,Vt),Ne.copy(me))},reset:function(){O=!1,ge=null,Ne.set(-1,0,0,0)}}}function r(){let O=!1,me=null,ge=null,Ne=null;return{setTest:function(De){De?Le(n.DEPTH_TEST):be(n.DEPTH_TEST)},setMask:function(De){me!==De&&!O&&(n.depthMask(De),me=De)},setFunc:function(De){if(ge!==De){switch(De){case Rd:n.depthFunc(n.NEVER);break;case Pd:n.depthFunc(n.ALWAYS);break;case Id:n.depthFunc(n.LESS);break;case wo:n.depthFunc(n.LEQUAL);break;case Ld:n.depthFunc(n.EQUAL);break;case Dd:n.depthFunc(n.GEQUAL);break;case Ud:n.depthFunc(n.GREATER);break;case Nd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ge=De}},setLocked:function(De){O=De},setClear:function(De){Ne!==De&&(n.clearDepth(De),Ne=De)},reset:function(){O=!1,me=null,ge=null,Ne=null}}}function o(){let O=!1,me=null,ge=null,Ne=null,De=null,pt=null,mt=null,Vt=null,nn=null;return{setTest:function(gt){O||(gt?Le(n.STENCIL_TEST):be(n.STENCIL_TEST))},setMask:function(gt){me!==gt&&!O&&(n.stencilMask(gt),me=gt)},setFunc:function(gt,sn,Bn){(ge!==gt||Ne!==sn||De!==Bn)&&(n.stencilFunc(gt,sn,Bn),ge=gt,Ne=sn,De=Bn)},setOp:function(gt,sn,Bn){(pt!==gt||mt!==sn||Vt!==Bn)&&(n.stencilOp(gt,sn,Bn),pt=gt,mt=sn,Vt=Bn)},setLocked:function(gt){O=gt},setClear:function(gt){nn!==gt&&(n.clearStencil(gt),nn=gt)},reset:function(){O=!1,me=null,ge=null,Ne=null,De=null,pt=null,mt=null,Vt=null,nn=null}}}let a=new s,l=new r,h=new o,c=new WeakMap,d=new WeakMap,u={},f={},g=new WeakMap,x=[],m=null,p=!1,M=null,v=null,b=null,R=null,w=null,E=null,D=null,_=new Ee(0,0,0),y=0,I=!1,F=null,z=null,C=null,N=null,V=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,Z=0,ne=n.getParameter(n.VERSION);ne.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(ne)[1]),W=Z>=1):ne.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),W=Z>=2);let ie=null,pe={},P=n.getParameter(n.SCISSOR_BOX),B=n.getParameter(n.VIEWPORT),K=new Ct().fromArray(P),te=new Ct().fromArray(B);function se(O,me,ge,Ne){let De=new Uint8Array(4),pt=n.createTexture();n.bindTexture(O,pt),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let mt=0;mt<ge;mt++)i&&(O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY)?n.texImage3D(me,0,n.RGBA,1,1,Ne,0,n.RGBA,n.UNSIGNED_BYTE,De):n.texImage2D(me+mt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,De);return pt}let _e={};_e[n.TEXTURE_2D]=se(n.TEXTURE_2D,n.TEXTURE_2D,1),_e[n.TEXTURE_CUBE_MAP]=se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(_e[n.TEXTURE_2D_ARRAY]=se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),_e[n.TEXTURE_3D]=se(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),h.setClear(0),Le(n.DEPTH_TEST),l.setFunc(wo),ve(!1),T(wc),Le(n.CULL_FACE),j(Gn);function Le(O){u[O]!==!0&&(n.enable(O),u[O]=!0)}function be(O){u[O]!==!1&&(n.disable(O),u[O]=!1)}function Ie(O,me){return f[O]!==me?(n.bindFramebuffer(O,me),f[O]=me,i&&(O===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=me),O===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=me)),!0):!1}function U(O,me){let ge=x,Ne=!1;if(O)if(ge=g.get(me),ge===void 0&&(ge=[],g.set(me,ge)),O.isWebGLMultipleRenderTargets){let De=O.texture;if(ge.length!==De.length||ge[0]!==n.COLOR_ATTACHMENT0){for(let pt=0,mt=De.length;pt<mt;pt++)ge[pt]=n.COLOR_ATTACHMENT0+pt;ge.length=De.length,Ne=!0}}else ge[0]!==n.COLOR_ATTACHMENT0&&(ge[0]=n.COLOR_ATTACHMENT0,Ne=!0);else ge[0]!==n.BACK&&(ge[0]=n.BACK,Ne=!0);Ne&&(t.isWebGL2?n.drawBuffers(ge):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ge))}function he(O){return m!==O?(n.useProgram(O),m=O,!0):!1}let Q={[Kn]:n.FUNC_ADD,[md]:n.FUNC_SUBTRACT,[gd]:n.FUNC_REVERSE_SUBTRACT};if(i)Q[Ac]=n.MIN,Q[Cc]=n.MAX;else{let O=e.get("EXT_blend_minmax");O!==null&&(Q[Ac]=O.MIN_EXT,Q[Cc]=O.MAX_EXT)}let le={[xd]:n.ZERO,[ta]:n.ONE,[vd]:n.SRC_COLOR,[il]:n.SRC_ALPHA,[wd]:n.SRC_ALPHA_SATURATE,[bd]:n.DST_COLOR,[yd]:n.DST_ALPHA,[_d]:n.ONE_MINUS_SRC_COLOR,[sl]:n.ONE_MINUS_SRC_ALPHA,[Sd]:n.ONE_MINUS_DST_COLOR,[Md]:n.ONE_MINUS_DST_ALPHA,[Td]:n.CONSTANT_COLOR,[Ed]:n.ONE_MINUS_CONSTANT_COLOR,[Ad]:n.CONSTANT_ALPHA,[Cd]:n.ONE_MINUS_CONSTANT_ALPHA};function j(O,me,ge,Ne,De,pt,mt,Vt,nn,gt){if(O===Gn){p===!0&&(be(n.BLEND),p=!1);return}if(p===!1&&(Le(n.BLEND),p=!0),O!==Yl){if(O!==M||gt!==I){if((v!==Kn||w!==Kn)&&(n.blendEquation(n.FUNC_ADD),v=Kn,w=Kn),gt)switch(O){case Cs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ti:n.blendFunc(n.ONE,n.ONE);break;case Tc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ec:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Cs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ti:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Tc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ec:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}b=null,R=null,E=null,D=null,_.set(0,0,0),y=0,M=O,I=gt}return}De=De||me,pt=pt||ge,mt=mt||Ne,(me!==v||De!==w)&&(n.blendEquationSeparate(Q[me],Q[De]),v=me,w=De),(ge!==b||Ne!==R||pt!==E||mt!==D)&&(n.blendFuncSeparate(le[ge],le[Ne],le[pt],le[mt]),b=ge,R=Ne,E=pt,D=mt),(Vt.equals(_)===!1||nn!==y)&&(n.blendColor(Vt.r,Vt.g,Vt.b,nn),_.copy(Vt),y=nn),M=O,I=!1}function Ae(O,me){O.side===ct?be(n.CULL_FACE):Le(n.CULL_FACE);let ge=O.side===tn;me&&(ge=!ge),ve(ge),O.blending===Cs&&O.transparent===!1?j(Gn):j(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),l.setFunc(O.depthFunc),l.setTest(O.depthTest),l.setMask(O.depthWrite),a.setMask(O.colorWrite);let Ne=O.stencilWrite;h.setTest(Ne),Ne&&(h.setMask(O.stencilWriteMask),h.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),h.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),k(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Le(n.SAMPLE_ALPHA_TO_COVERAGE):be(n.SAMPLE_ALPHA_TO_COVERAGE)}function ve(O){F!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),F=O)}function T(O){O!==fd?(Le(n.CULL_FACE),O!==z&&(O===wc?n.cullFace(n.BACK):O===pd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):be(n.CULL_FACE),z=O}function S(O){O!==C&&(W&&n.lineWidth(O),C=O)}function k(O,me,ge){O?(Le(n.POLYGON_OFFSET_FILL),(N!==me||V!==ge)&&(n.polygonOffset(me,ge),N=me,V=ge)):be(n.POLYGON_OFFSET_FILL)}function oe(O){O?Le(n.SCISSOR_TEST):be(n.SCISSOR_TEST)}function J(O){O===void 0&&(O=n.TEXTURE0+H-1),ie!==O&&(n.activeTexture(O),ie=O)}function ee(O,me,ge){ge===void 0&&(ie===null?ge=n.TEXTURE0+H-1:ge=ie);let Ne=pe[ge];Ne===void 0&&(Ne={type:void 0,texture:void 0},pe[ge]=Ne),(Ne.type!==O||Ne.texture!==me)&&(ie!==ge&&(n.activeTexture(ge),ie=ge),n.bindTexture(O,me||_e[O]),Ne.type=O,Ne.texture=me)}function Me(){let O=pe[ie];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function ue(){try{n.compressedTexImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function xe(){try{n.compressedTexImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Re(){try{n.texSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function We(){try{n.texSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ae(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function it(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Qe(){try{n.texStorage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Be(){try{n.texStorage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Pe(){try{n.texImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function we(){try{n.texImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function qe(O){K.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),K.copy(O))}function ot(O){te.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),te.copy(O))}function St(O,me){let ge=d.get(me);ge===void 0&&(ge=new WeakMap,d.set(me,ge));let Ne=ge.get(O);Ne===void 0&&(Ne=n.getUniformBlockIndex(me,O.name),ge.set(O,Ne))}function $e(O,me){let Ne=d.get(me).get(O);c.get(me)!==Ne&&(n.uniformBlockBinding(me,Ne,O.__bindingPointIndex),c.set(me,Ne))}function de(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ie=null,pe={},f={},g=new WeakMap,x=[],m=null,p=!1,M=null,v=null,b=null,R=null,w=null,E=null,D=null,_=new Ee(0,0,0),y=0,I=!1,F=null,z=null,C=null,N=null,V=null,K.set(0,0,n.canvas.width,n.canvas.height),te.set(0,0,n.canvas.width,n.canvas.height),a.reset(),l.reset(),h.reset()}return{buffers:{color:a,depth:l,stencil:h},enable:Le,disable:be,bindFramebuffer:Ie,drawBuffers:U,useProgram:he,setBlending:j,setMaterial:Ae,setFlipSided:ve,setCullFace:T,setLineWidth:S,setPolygonOffset:k,setScissorTest:oe,activeTexture:J,bindTexture:ee,unbindTexture:Me,compressedTexImage2D:ue,compressedTexImage3D:xe,texImage2D:Pe,texImage3D:we,updateUBOMapping:St,uniformBlockBinding:$e,texStorage2D:Qe,texStorage3D:Be,texSubImage2D:Re,texSubImage3D:We,compressedTexSubImage2D:ae,compressedTexSubImage3D:it,scissor:qe,viewport:ot,reset:de}}function $g(n,e,t,i,s,r,o){let a=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,S){return f?new OffscreenCanvas(T,S):Lo("canvas")}function x(T,S,k,oe){let J=1;if((T.width>oe||T.height>oe)&&(J=oe/Math.max(T.width,T.height)),J<1||S===!0)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap){let ee=S?hl:Math.floor,Me=ee(J*T.width),ue=ee(J*T.height);d===void 0&&(d=g(Me,ue));let xe=k?g(Me,ue):d;return xe.width=Me,xe.height=ue,xe.getContext("2d").drawImage(T,0,0,Me,ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+Me+"x"+ue+")."),xe}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T;return T}function m(T){return oh(T.width)&&oh(T.height)}function p(T){return a?!1:T.wrapS!==In||T.wrapT!==In||T.minFilter!==an&&T.minFilter!==ln}function M(T,S){return T.generateMipmaps&&S&&T.minFilter!==an&&T.minFilter!==ln}function v(T){n.generateMipmap(T)}function b(T,S,k,oe,J=!1){if(a===!1)return S;if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ee=S;if(S===n.RED&&(k===n.FLOAT&&(ee=n.R32F),k===n.HALF_FLOAT&&(ee=n.R16F),k===n.UNSIGNED_BYTE&&(ee=n.R8)),S===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(ee=n.R8UI),k===n.UNSIGNED_SHORT&&(ee=n.R16UI),k===n.UNSIGNED_INT&&(ee=n.R32UI),k===n.BYTE&&(ee=n.R8I),k===n.SHORT&&(ee=n.R16I),k===n.INT&&(ee=n.R32I)),S===n.RG&&(k===n.FLOAT&&(ee=n.RG32F),k===n.HALF_FLOAT&&(ee=n.RG16F),k===n.UNSIGNED_BYTE&&(ee=n.RG8)),S===n.RGBA){let Me=J?Ao:lt.getTransfer(oe);k===n.FLOAT&&(ee=n.RGBA32F),k===n.HALF_FLOAT&&(ee=n.RGBA16F),k===n.UNSIGNED_BYTE&&(ee=Me===vt?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function R(T,S,k){return M(T,k)===!0||T.isFramebufferTexture&&T.minFilter!==an&&T.minFilter!==ln?Math.log2(Math.max(S.width,S.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?S.mipmaps.length:1}function w(T){return T===an||T===Rc||T===Ma?n.NEAREST:n.LINEAR}function E(T){let S=T.target;S.removeEventListener("dispose",E),_(S),S.isVideoTexture&&c.delete(S)}function D(T){let S=T.target;S.removeEventListener("dispose",D),I(S)}function _(T){let S=i.get(T);if(S.__webglInit===void 0)return;let k=T.source,oe=u.get(k);if(oe){let J=oe[S.__cacheKey];J.usedTimes--,J.usedTimes===0&&y(T),Object.keys(oe).length===0&&u.delete(k)}i.remove(T)}function y(T){let S=i.get(T);n.deleteTexture(S.__webglTexture);let k=T.source,oe=u.get(k);delete oe[S.__cacheKey],o.memory.textures--}function I(T){let S=T.texture,k=i.get(T),oe=i.get(S);if(oe.__webglTexture!==void 0&&(n.deleteTexture(oe.__webglTexture),o.memory.textures--),T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(k.__webglFramebuffer[J]))for(let ee=0;ee<k.__webglFramebuffer[J].length;ee++)n.deleteFramebuffer(k.__webglFramebuffer[J][ee]);else n.deleteFramebuffer(k.__webglFramebuffer[J]);k.__webglDepthbuffer&&n.deleteRenderbuffer(k.__webglDepthbuffer[J])}else{if(Array.isArray(k.__webglFramebuffer))for(let J=0;J<k.__webglFramebuffer.length;J++)n.deleteFramebuffer(k.__webglFramebuffer[J]);else n.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer&&n.deleteRenderbuffer(k.__webglDepthbuffer),k.__webglMultisampledFramebuffer&&n.deleteFramebuffer(k.__webglMultisampledFramebuffer),k.__webglColorRenderbuffer)for(let J=0;J<k.__webglColorRenderbuffer.length;J++)k.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(k.__webglColorRenderbuffer[J]);k.__webglDepthRenderbuffer&&n.deleteRenderbuffer(k.__webglDepthRenderbuffer)}if(T.isWebGLMultipleRenderTargets)for(let J=0,ee=S.length;J<ee;J++){let Me=i.get(S[J]);Me.__webglTexture&&(n.deleteTexture(Me.__webglTexture),o.memory.textures--),i.remove(S[J])}i.remove(S),i.remove(T)}let F=0;function z(){F=0}function C(){let T=F;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),F+=1,T}function N(T){let S=[];return S.push(T.wrapS),S.push(T.wrapT),S.push(T.wrapR||0),S.push(T.magFilter),S.push(T.minFilter),S.push(T.anisotropy),S.push(T.internalFormat),S.push(T.format),S.push(T.type),S.push(T.generateMipmaps),S.push(T.premultiplyAlpha),S.push(T.flipY),S.push(T.unpackAlignment),S.push(T.colorSpace),S.join()}function V(T,S){let k=i.get(T);if(T.isVideoTexture&&Ae(T),T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){let oe=T.image;if(oe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(k,T,S);return}}t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+S)}function H(T,S){let k=i.get(T);if(T.version>0&&k.__version!==T.version){K(k,T,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+S)}function W(T,S){let k=i.get(T);if(T.version>0&&k.__version!==T.version){K(k,T,S);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+S)}function Z(T,S){let k=i.get(T);if(T.version>0&&k.__version!==T.version){te(k,T,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+S)}let ne={[pr]:n.REPEAT,[In]:n.CLAMP_TO_EDGE,[al]:n.MIRRORED_REPEAT},ie={[an]:n.NEAREST,[Rc]:n.NEAREST_MIPMAP_NEAREST,[Ma]:n.NEAREST_MIPMAP_LINEAR,[ln]:n.LINEAR,[Hd]:n.LINEAR_MIPMAP_NEAREST,[mr]:n.LINEAR_MIPMAP_LINEAR},pe={[ef]:n.NEVER,[af]:n.ALWAYS,[tf]:n.LESS,[pu]:n.LEQUAL,[nf]:n.EQUAL,[of]:n.GEQUAL,[sf]:n.GREATER,[rf]:n.NOTEQUAL};function P(T,S,k){if(k?(n.texParameteri(T,n.TEXTURE_WRAP_S,ne[S.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,ne[S.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,ne[S.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,ie[S.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,ie[S.minFilter])):(n.texParameteri(T,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(T,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(S.wrapS!==In||S.wrapT!==In)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(T,n.TEXTURE_MAG_FILTER,w(S.magFilter)),n.texParameteri(T,n.TEXTURE_MIN_FILTER,w(S.minFilter)),S.minFilter!==an&&S.minFilter!==ln&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),S.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,pe[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let oe=e.get("EXT_texture_filter_anisotropic");if(S.magFilter===an||S.minFilter!==Ma&&S.minFilter!==mr||S.type===xi&&e.has("OES_texture_float_linear")===!1||a===!1&&S.type===ni&&e.has("OES_texture_half_float_linear")===!1)return;(S.anisotropy>1||i.get(S).__currentAnisotropy)&&(n.texParameterf(T,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy)}}function B(T,S){let k=!1;T.__webglInit===void 0&&(T.__webglInit=!0,S.addEventListener("dispose",E));let oe=S.source,J=u.get(oe);J===void 0&&(J={},u.set(oe,J));let ee=N(S);if(ee!==T.__cacheKey){J[ee]===void 0&&(J[ee]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),J[ee].usedTimes++;let Me=J[T.__cacheKey];Me!==void 0&&(J[T.__cacheKey].usedTimes--,Me.usedTimes===0&&y(S)),T.__cacheKey=ee,T.__webglTexture=J[ee].texture}return k}function K(T,S,k){let oe=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(oe=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(oe=n.TEXTURE_3D);let J=B(T,S),ee=S.source;t.bindTexture(oe,T.__webglTexture,n.TEXTURE0+k);let Me=i.get(ee);if(ee.version!==Me.__version||J===!0){t.activeTexture(n.TEXTURE0+k);let ue=lt.getPrimaries(lt.workingColorSpace),xe=S.colorSpace===_n?null:lt.getPrimaries(S.colorSpace),Re=S.colorSpace===_n||ue===xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let We=p(S)&&m(S.image)===!1,ae=x(S.image,We,!1,s.maxTextureSize);ae=ve(S,ae);let it=m(ae)||a,Qe=r.convert(S.format,S.colorSpace),Be=r.convert(S.type),Pe=b(S.internalFormat,Qe,Be,S.colorSpace,S.isVideoTexture);P(oe,S,it);let we,qe=S.mipmaps,ot=a&&S.isVideoTexture!==!0&&Pe!==uu,St=Me.__version===void 0||J===!0,$e=R(S,ae,it);if(S.isDepthTexture)Pe=n.DEPTH_COMPONENT,a?S.type===xi?Pe=n.DEPTH_COMPONENT32F:S.type===kn?Pe=n.DEPTH_COMPONENT24:S.type===Vi?Pe=n.DEPTH24_STENCIL8:Pe=n.DEPTH_COMPONENT16:S.type===xi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===Hi&&Pe===n.DEPTH_COMPONENT&&S.type!==$l&&S.type!==kn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=kn,Be=r.convert(S.type)),S.format===Ds&&Pe===n.DEPTH_COMPONENT&&(Pe=n.DEPTH_STENCIL,S.type!==Vi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=Vi,Be=r.convert(S.type))),St&&(ot?t.texStorage2D(n.TEXTURE_2D,1,Pe,ae.width,ae.height):t.texImage2D(n.TEXTURE_2D,0,Pe,ae.width,ae.height,0,Qe,Be,null));else if(S.isDataTexture)if(qe.length>0&&it){ot&&St&&t.texStorage2D(n.TEXTURE_2D,$e,Pe,qe[0].width,qe[0].height);for(let de=0,O=qe.length;de<O;de++)we=qe[de],ot?t.texSubImage2D(n.TEXTURE_2D,de,0,0,we.width,we.height,Qe,Be,we.data):t.texImage2D(n.TEXTURE_2D,de,Pe,we.width,we.height,0,Qe,Be,we.data);S.generateMipmaps=!1}else ot?(St&&t.texStorage2D(n.TEXTURE_2D,$e,Pe,ae.width,ae.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,ae.width,ae.height,Qe,Be,ae.data)):t.texImage2D(n.TEXTURE_2D,0,Pe,ae.width,ae.height,0,Qe,Be,ae.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ot&&St&&t.texStorage3D(n.TEXTURE_2D_ARRAY,$e,Pe,qe[0].width,qe[0].height,ae.depth);for(let de=0,O=qe.length;de<O;de++)we=qe[de],S.format!==Ln?Qe!==null?ot?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,we.width,we.height,ae.depth,Qe,we.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,de,Pe,we.width,we.height,ae.depth,0,we.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?t.texSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,we.width,we.height,ae.depth,Qe,Be,we.data):t.texImage3D(n.TEXTURE_2D_ARRAY,de,Pe,we.width,we.height,ae.depth,0,Qe,Be,we.data)}else{ot&&St&&t.texStorage2D(n.TEXTURE_2D,$e,Pe,qe[0].width,qe[0].height);for(let de=0,O=qe.length;de<O;de++)we=qe[de],S.format!==Ln?Qe!==null?ot?t.compressedTexSubImage2D(n.TEXTURE_2D,de,0,0,we.width,we.height,Qe,we.data):t.compressedTexImage2D(n.TEXTURE_2D,de,Pe,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?t.texSubImage2D(n.TEXTURE_2D,de,0,0,we.width,we.height,Qe,Be,we.data):t.texImage2D(n.TEXTURE_2D,de,Pe,we.width,we.height,0,Qe,Be,we.data)}else if(S.isDataArrayTexture)ot?(St&&t.texStorage3D(n.TEXTURE_2D_ARRAY,$e,Pe,ae.width,ae.height,ae.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Qe,Be,ae.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,Pe,ae.width,ae.height,ae.depth,0,Qe,Be,ae.data);else if(S.isData3DTexture)ot?(St&&t.texStorage3D(n.TEXTURE_3D,$e,Pe,ae.width,ae.height,ae.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Qe,Be,ae.data)):t.texImage3D(n.TEXTURE_3D,0,Pe,ae.width,ae.height,ae.depth,0,Qe,Be,ae.data);else if(S.isFramebufferTexture){if(St)if(ot)t.texStorage2D(n.TEXTURE_2D,$e,Pe,ae.width,ae.height);else{let de=ae.width,O=ae.height;for(let me=0;me<$e;me++)t.texImage2D(n.TEXTURE_2D,me,Pe,de,O,0,Qe,Be,null),de>>=1,O>>=1}}else if(qe.length>0&&it){ot&&St&&t.texStorage2D(n.TEXTURE_2D,$e,Pe,qe[0].width,qe[0].height);for(let de=0,O=qe.length;de<O;de++)we=qe[de],ot?t.texSubImage2D(n.TEXTURE_2D,de,0,0,Qe,Be,we):t.texImage2D(n.TEXTURE_2D,de,Pe,Qe,Be,we);S.generateMipmaps=!1}else ot?(St&&t.texStorage2D(n.TEXTURE_2D,$e,Pe,ae.width,ae.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,Qe,Be,ae)):t.texImage2D(n.TEXTURE_2D,0,Pe,Qe,Be,ae);M(S,it)&&v(oe),Me.__version=ee.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function te(T,S,k){if(S.image.length!==6)return;let oe=B(T,S),J=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+k);let ee=i.get(J);if(J.version!==ee.__version||oe===!0){t.activeTexture(n.TEXTURE0+k);let Me=lt.getPrimaries(lt.workingColorSpace),ue=S.colorSpace===_n?null:lt.getPrimaries(S.colorSpace),xe=S.colorSpace===_n||Me===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let Re=S.isCompressedTexture||S.image[0].isCompressedTexture,We=S.image[0]&&S.image[0].isDataTexture,ae=[];for(let de=0;de<6;de++)!Re&&!We?ae[de]=x(S.image[de],!1,!0,s.maxCubemapSize):ae[de]=We?S.image[de].image:S.image[de],ae[de]=ve(S,ae[de]);let it=ae[0],Qe=m(it)||a,Be=r.convert(S.format,S.colorSpace),Pe=r.convert(S.type),we=b(S.internalFormat,Be,Pe,S.colorSpace),qe=a&&S.isVideoTexture!==!0,ot=ee.__version===void 0||oe===!0,St=R(S,it,Qe);P(n.TEXTURE_CUBE_MAP,S,Qe);let $e;if(Re){qe&&ot&&t.texStorage2D(n.TEXTURE_CUBE_MAP,St,we,it.width,it.height);for(let de=0;de<6;de++){$e=ae[de].mipmaps;for(let O=0;O<$e.length;O++){let me=$e[O];S.format!==Ln?Be!==null?qe?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,O,0,0,me.width,me.height,Be,me.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,O,we,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,O,0,0,me.width,me.height,Be,Pe,me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,O,we,me.width,me.height,0,Be,Pe,me.data)}}}else{$e=S.mipmaps,qe&&ot&&($e.length>0&&St++,t.texStorage2D(n.TEXTURE_CUBE_MAP,St,we,ae[0].width,ae[0].height));for(let de=0;de<6;de++)if(We){qe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,ae[de].width,ae[de].height,Be,Pe,ae[de].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,we,ae[de].width,ae[de].height,0,Be,Pe,ae[de].data);for(let O=0;O<$e.length;O++){let ge=$e[O].image[de].image;qe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,O+1,0,0,ge.width,ge.height,Be,Pe,ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,O+1,we,ge.width,ge.height,0,Be,Pe,ge.data)}}else{qe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Be,Pe,ae[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,we,Be,Pe,ae[de]);for(let O=0;O<$e.length;O++){let me=$e[O];qe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,O+1,0,0,Be,Pe,me.image[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,O+1,we,Be,Pe,me.image[de])}}}M(S,Qe)&&v(n.TEXTURE_CUBE_MAP),ee.__version=J.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function se(T,S,k,oe,J,ee){let Me=r.convert(k.format,k.colorSpace),ue=r.convert(k.type),xe=b(k.internalFormat,Me,ue,k.colorSpace);if(!i.get(S).__hasExternalTextures){let We=Math.max(1,S.width>>ee),ae=Math.max(1,S.height>>ee);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?t.texImage3D(J,ee,xe,We,ae,S.depth,0,Me,ue,null):t.texImage2D(J,ee,xe,We,ae,0,Me,ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),j(S)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,J,i.get(k).__webglTexture,0,le(S)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,oe,J,i.get(k).__webglTexture,ee),t.bindFramebuffer(n.FRAMEBUFFER,null)}function _e(T,S,k){if(n.bindRenderbuffer(n.RENDERBUFFER,T),S.depthBuffer&&!S.stencilBuffer){let oe=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(k||j(S)){let J=S.depthTexture;J&&J.isDepthTexture&&(J.type===xi?oe=n.DEPTH_COMPONENT32F:J.type===kn&&(oe=n.DEPTH_COMPONENT24));let ee=le(S);j(S)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ee,oe,S.width,S.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,ee,oe,S.width,S.height)}else n.renderbufferStorage(n.RENDERBUFFER,oe,S.width,S.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,T)}else if(S.depthBuffer&&S.stencilBuffer){let oe=le(S);k&&j(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,n.DEPTH24_STENCIL8,S.width,S.height):j(S)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,oe,n.DEPTH24_STENCIL8,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,T)}else{let oe=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let J=0;J<oe.length;J++){let ee=oe[J],Me=r.convert(ee.format,ee.colorSpace),ue=r.convert(ee.type),xe=b(ee.internalFormat,Me,ue,ee.colorSpace),Re=le(S);k&&j(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Re,xe,S.width,S.height):j(S)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Re,xe,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,xe,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Le(T,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),V(S.depthTexture,0);let oe=i.get(S.depthTexture).__webglTexture,J=le(S);if(S.depthTexture.format===Hi)j(S)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0);else if(S.depthTexture.format===Ds)j(S)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function be(T){let S=i.get(T),k=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!S.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Le(S.__webglFramebuffer,T)}else if(k){S.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[oe]),S.__webglDepthbuffer[oe]=n.createRenderbuffer(),_e(S.__webglDepthbuffer[oe],T,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=n.createRenderbuffer(),_e(S.__webglDepthbuffer,T,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ie(T,S,k){let oe=i.get(T);S!==void 0&&se(oe.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&be(T)}function U(T){let S=T.texture,k=i.get(T),oe=i.get(S);T.addEventListener("dispose",D),T.isWebGLMultipleRenderTargets!==!0&&(oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture()),oe.__version=S.version,o.memory.textures++);let J=T.isWebGLCubeRenderTarget===!0,ee=T.isWebGLMultipleRenderTargets===!0,Me=m(T)||a;if(J){k.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(a&&S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer[ue]=[];for(let xe=0;xe<S.mipmaps.length;xe++)k.__webglFramebuffer[ue][xe]=n.createFramebuffer()}else k.__webglFramebuffer[ue]=n.createFramebuffer()}else{if(a&&S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer=[];for(let ue=0;ue<S.mipmaps.length;ue++)k.__webglFramebuffer[ue]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(ee)if(s.drawBuffers){let ue=T.texture;for(let xe=0,Re=ue.length;xe<Re;xe++){let We=i.get(ue[xe]);We.__webglTexture===void 0&&(We.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&T.samples>0&&j(T)===!1){let ue=ee?S:[S];k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let xe=0;xe<ue.length;xe++){let Re=ue[xe];k.__webglColorRenderbuffer[xe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[xe]);let We=r.convert(Re.format,Re.colorSpace),ae=r.convert(Re.type),it=b(Re.internalFormat,We,ae,Re.colorSpace,T.isXRRenderTarget===!0),Qe=le(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Qe,it,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,k.__webglColorRenderbuffer[xe])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),_e(k.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture),P(n.TEXTURE_CUBE_MAP,S,Me);for(let ue=0;ue<6;ue++)if(a&&S.mipmaps&&S.mipmaps.length>0)for(let xe=0;xe<S.mipmaps.length;xe++)se(k.__webglFramebuffer[ue][xe],T,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,xe);else se(k.__webglFramebuffer[ue],T,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);M(S,Me)&&v(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ee){let ue=T.texture;for(let xe=0,Re=ue.length;xe<Re;xe++){let We=ue[xe],ae=i.get(We);t.bindTexture(n.TEXTURE_2D,ae.__webglTexture),P(n.TEXTURE_2D,We,Me),se(k.__webglFramebuffer,T,We,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,0),M(We,Me)&&v(n.TEXTURE_2D)}t.unbindTexture()}else{let ue=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(a?ue=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(ue,oe.__webglTexture),P(ue,S,Me),a&&S.mipmaps&&S.mipmaps.length>0)for(let xe=0;xe<S.mipmaps.length;xe++)se(k.__webglFramebuffer[xe],T,S,n.COLOR_ATTACHMENT0,ue,xe);else se(k.__webglFramebuffer,T,S,n.COLOR_ATTACHMENT0,ue,0);M(S,Me)&&v(ue),t.unbindTexture()}T.depthBuffer&&be(T)}function he(T){let S=m(T)||a,k=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let oe=0,J=k.length;oe<J;oe++){let ee=k[oe];if(M(ee,S)){let Me=T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,ue=i.get(ee).__webglTexture;t.bindTexture(Me,ue),v(Me),t.unbindTexture()}}}function Q(T){if(a&&T.samples>0&&j(T)===!1){let S=T.isWebGLMultipleRenderTargets?T.texture:[T.texture],k=T.width,oe=T.height,J=n.COLOR_BUFFER_BIT,ee=[],Me=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=i.get(T),xe=T.isWebGLMultipleRenderTargets===!0;if(xe)for(let Re=0;Re<S.length;Re++)t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let Re=0;Re<S.length;Re++){ee.push(n.COLOR_ATTACHMENT0+Re),T.depthBuffer&&ee.push(Me);let We=ue.__ignoreDepthValues!==void 0?ue.__ignoreDepthValues:!1;if(We===!1&&(T.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),xe&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ue.__webglColorRenderbuffer[Re]),We===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Me]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Me])),xe){let ae=i.get(S[Re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ae,0)}n.blitFramebuffer(0,0,k,oe,0,0,k,oe,J,n.NEAREST),h&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ee)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),xe)for(let Re=0;Re<S.length;Re++){t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,ue.__webglColorRenderbuffer[Re]);let We=i.get(S[Re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,We,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}}function le(T){return Math.min(s.maxSamples,T.samples)}function j(T){let S=i.get(T);return a&&T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ae(T){let S=o.render.frame;c.get(T)!==S&&(c.set(T,S),T.update())}function ve(T,S){let k=T.colorSpace,oe=T.format,J=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===cl||k!==ii&&k!==_n&&(lt.getTransfer(k)===vt?a===!1?e.has("EXT_sRGB")===!0&&oe===Ln?(T.format=cl,T.minFilter=ln,T.generateMipmaps=!1):S=Do.sRGBToLinear(S):(oe!==Ln||J!==_i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),S}this.allocateTextureUnit=C,this.resetTextureUnits=z,this.setTexture2D=V,this.setTexture2DArray=H,this.setTexture3D=W,this.setTextureCube=Z,this.rebindTextures=Ie,this.setupRenderTarget=U,this.updateRenderTargetMipmap=he,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=se,this.useMultisampledRTT=j}function Jg(n,e,t){let i=t.isWebGL2;function s(r,o=_n){let a,l=lt.getTransfer(o);if(r===_i)return n.UNSIGNED_BYTE;if(r===ou)return n.UNSIGNED_SHORT_4_4_4_4;if(r===au)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Wd)return n.BYTE;if(r===Xd)return n.SHORT;if(r===$l)return n.UNSIGNED_SHORT;if(r===ru)return n.INT;if(r===kn)return n.UNSIGNED_INT;if(r===xi)return n.FLOAT;if(r===ni)return i?n.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===qd)return n.ALPHA;if(r===Ln)return n.RGBA;if(r===Yd)return n.LUMINANCE;if(r===Zd)return n.LUMINANCE_ALPHA;if(r===Hi)return n.DEPTH_COMPONENT;if(r===Ds)return n.DEPTH_STENCIL;if(r===cl)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===$d)return n.RED;if(r===lu)return n.RED_INTEGER;if(r===Jd)return n.RG;if(r===cu)return n.RG_INTEGER;if(r===hu)return n.RGBA_INTEGER;if(r===ba||r===Sa||r===wa||r===Ta)if(l===vt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===ba)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Sa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===wa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ta)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===ba)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Sa)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===wa)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ta)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Pc||r===Ic||r===Lc||r===Dc)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Pc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Ic)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Lc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Dc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===uu)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Uc||r===Nc)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Uc)return l===vt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Nc)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Fc||r===Oc||r===Bc||r===zc||r===kc||r===Gc||r===Vc||r===Hc||r===Wc||r===Xc||r===qc||r===Yc||r===Zc||r===$c)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Fc)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Oc)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Bc)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===zc)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===kc)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Gc)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Vc)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Hc)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Wc)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Xc)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===qc)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Yc)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Zc)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===$c)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ea||r===Jc||r===Kc)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===Ea)return l===vt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Jc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Kc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Kd||r===jc||r===Qc||r===eh)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===Ea)return a.COMPRESSED_RED_RGTC1_EXT;if(r===jc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Qc)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===eh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Vi?i?n.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var bl=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ye=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kg={type:"move"},hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),p=this._getHandJoint(h,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let c=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],u=c.position.distanceTo(d.position),f=.02,g=.005;h.inputState.pinching&&u>f+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&u<=f-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Kg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ye;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Sl=class extends Mi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,h=null,c=null,d=null,u=null,f=null,g=null,x=t.getContextAttributes(),m=null,p=null,M=[],v=[],b=new re,R=null,w=new qt;w.layers.enable(1),w.viewport=new Ct;let E=new qt;E.layers.enable(2),E.viewport=new Ct;let D=[w,E],_=new bl;_.layers.enable(1),_.layers.enable(2);let y=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(P){let B=M[P];return B===void 0&&(B=new hr,M[P]=B),B.getTargetRaySpace()},this.getControllerGrip=function(P){let B=M[P];return B===void 0&&(B=new hr,M[P]=B),B.getGripSpace()},this.getHand=function(P){let B=M[P];return B===void 0&&(B=new hr,M[P]=B),B.getHandSpace()};function F(P){let B=v.indexOf(P.inputSource);if(B===-1)return;let K=M[B];K!==void 0&&(K.update(P.inputSource,P.frame,h||o),K.dispatchEvent({type:P.type,data:P.inputSource}))}function z(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",C);for(let P=0;P<M.length;P++){let B=v[P];B!==null&&(v[P]=null,M[P].disconnect(B))}y=null,I=null,e.setRenderTarget(m),f=null,u=null,d=null,s=null,p=null,pe.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(P){r=P,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(P){a=P,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(P){h=P},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(P){if(s=P,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",z),s.addEventListener("inputsourceschange",C),x.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(b),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let B={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,B),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),p=new gn(f.framebufferWidth,f.framebufferHeight,{format:Ln,type:_i,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let B=null,K=null,te=null;x.depth&&(te=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,B=x.stencil?Ds:Hi,K=x.stencil?Vi:kn);let se={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:r};d=new XRWebGLBinding(s,t),u=d.createProjectionLayer(se),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),p=new gn(u.textureWidth,u.textureHeight,{format:Ln,type:_i,depthTexture:new Bs(u.textureWidth,u.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,B),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let _e=e.properties.get(p);_e.__ignoreDepthValues=u.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),pe.setContext(s),pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function C(P){for(let B=0;B<P.removed.length;B++){let K=P.removed[B],te=v.indexOf(K);te>=0&&(v[te]=null,M[te].disconnect(K))}for(let B=0;B<P.added.length;B++){let K=P.added[B],te=v.indexOf(K);if(te===-1){for(let _e=0;_e<M.length;_e++)if(_e>=v.length){v.push(K),te=_e;break}else if(v[_e]===null){v[_e]=K,te=_e;break}if(te===-1)break}let se=M[te];se&&se.connect(K)}}let N=new L,V=new L;function H(P,B,K){N.setFromMatrixPosition(B.matrixWorld),V.setFromMatrixPosition(K.matrixWorld);let te=N.distanceTo(V),se=B.projectionMatrix.elements,_e=K.projectionMatrix.elements,Le=se[14]/(se[10]-1),be=se[14]/(se[10]+1),Ie=(se[9]+1)/se[5],U=(se[9]-1)/se[5],he=(se[8]-1)/se[0],Q=(_e[8]+1)/_e[0],le=Le*he,j=Le*Q,Ae=te/(-he+Q),ve=Ae*-he;B.matrixWorld.decompose(P.position,P.quaternion,P.scale),P.translateX(ve),P.translateZ(Ae),P.matrixWorld.compose(P.position,P.quaternion,P.scale),P.matrixWorldInverse.copy(P.matrixWorld).invert();let T=Le+Ae,S=be+Ae,k=le-ve,oe=j+(te-ve),J=Ie*be/S*T,ee=U*be/S*T;P.projectionMatrix.makePerspective(k,oe,J,ee,T,S),P.projectionMatrixInverse.copy(P.projectionMatrix).invert()}function W(P,B){B===null?P.matrixWorld.copy(P.matrix):P.matrixWorld.multiplyMatrices(B.matrixWorld,P.matrix),P.matrixWorldInverse.copy(P.matrixWorld).invert()}this.updateCamera=function(P){if(s===null)return;_.near=E.near=w.near=P.near,_.far=E.far=w.far=P.far,(y!==_.near||I!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),y=_.near,I=_.far);let B=P.parent,K=_.cameras;W(_,B);for(let te=0;te<K.length;te++)W(K[te],B);K.length===2?H(_,w,E):_.projectionMatrix.copy(w.projectionMatrix),Z(P,_,B)};function Z(P,B,K){K===null?P.matrix.copy(B.matrixWorld):(P.matrix.copy(K.matrixWorld),P.matrix.invert(),P.matrix.multiply(B.matrixWorld)),P.matrix.decompose(P.position,P.quaternion,P.scale),P.updateMatrixWorld(!0),P.projectionMatrix.copy(B.projectionMatrix),P.projectionMatrixInverse.copy(B.projectionMatrixInverse),P.isPerspectiveCamera&&(P.fov=Io*2*Math.atan(1/P.projectionMatrix.elements[5]),P.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(P){l=P,u!==null&&(u.fixedFoveation=P),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=P)};let ne=null;function ie(P,B){if(c=B.getViewerPose(h||o),g=B,c!==null){let K=c.views;f!==null&&(e.setRenderTargetFramebuffer(p,f.framebuffer),e.setRenderTarget(p));let te=!1;K.length!==_.cameras.length&&(_.cameras.length=0,te=!0);for(let se=0;se<K.length;se++){let _e=K[se],Le=null;if(f!==null)Le=f.getViewport(_e);else{let Ie=d.getViewSubImage(u,_e);Le=Ie.viewport,se===0&&(e.setRenderTargetTextures(p,Ie.colorTexture,u.ignoreDepthValues?void 0:Ie.depthStencilTexture),e.setRenderTarget(p))}let be=D[se];be===void 0&&(be=new qt,be.layers.enable(se),be.viewport=new Ct,D[se]=be),be.matrix.fromArray(_e.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(_e.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(Le.x,Le.y,Le.width,Le.height),se===0&&(_.matrix.copy(be.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),te===!0&&_.cameras.push(be)}}for(let K=0;K<M.length;K++){let te=v[K],se=M[K];te!==null&&se!==void 0&&se.update(te,B,h||o)}ne&&ne(P,B),B.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:B}),g=null}let pe=new vu;pe.setAnimationLoop(ie),this.setAnimationLoop=function(P){ne=P},this.dispose=function(){}}};function jg(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,xu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,v,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),c(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,v):p.isSpriteMaterial?h(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===tn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===tn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p).envMap;if(M&&(m.envMap.value=M,m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let v=n._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*v,t(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),e.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Qg(n,e,t,i){let s={},r={},o=[],a=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(M,v){let b=v.program;i.uniformBlockBinding(M,b)}function h(M,v){let b=s[M.id];b===void 0&&(g(M),b=c(M),s[M.id]=b,M.addEventListener("dispose",m));let R=v.program;i.updateUBOMapping(M,R);let w=e.render.frame;r[M.id]!==w&&(u(M),r[M.id]=w)}function c(M){let v=d();M.__bindingPointIndex=v;let b=n.createBuffer(),R=M.__size,w=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,R,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,b),b}function d(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){let v=s[M.id],b=M.uniforms,R=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let w=0,E=b.length;w<E;w++){let D=Array.isArray(b[w])?b[w]:[b[w]];for(let _=0,y=D.length;_<y;_++){let I=D[_];if(f(I,w,_,R)===!0){let F=I.__offset,z=Array.isArray(I.value)?I.value:[I.value],C=0;for(let N=0;N<z.length;N++){let V=z[N],H=x(V);typeof V=="number"||typeof V=="boolean"?(I.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,F+C,I.__data)):V.isMatrix3?(I.__data[0]=V.elements[0],I.__data[1]=V.elements[1],I.__data[2]=V.elements[2],I.__data[3]=0,I.__data[4]=V.elements[3],I.__data[5]=V.elements[4],I.__data[6]=V.elements[5],I.__data[7]=0,I.__data[8]=V.elements[6],I.__data[9]=V.elements[7],I.__data[10]=V.elements[8],I.__data[11]=0):(V.toArray(I.__data,C),C+=H.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,v,b,R){let w=M.value,E=v+"_"+b;if(R[E]===void 0)return typeof w=="number"||typeof w=="boolean"?R[E]=w:R[E]=w.clone(),!0;{let D=R[E];if(typeof w=="number"||typeof w=="boolean"){if(D!==w)return R[E]=w,!0}else if(D.equals(w)===!1)return D.copy(w),!0}return!1}function g(M){let v=M.uniforms,b=0,R=16;for(let E=0,D=v.length;E<D;E++){let _=Array.isArray(v[E])?v[E]:[v[E]];for(let y=0,I=_.length;y<I;y++){let F=_[y],z=Array.isArray(F.value)?F.value:[F.value];for(let C=0,N=z.length;C<N;C++){let V=z[C],H=x(V),W=b%R;W!==0&&R-W<H.boundary&&(b+=R-W),F.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=b,b+=H.storage}}}let w=b%R;return w>0&&(b+=R-w),M.__size=b,M.__cache={},this}function x(M){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function m(M){let v=M.target;v.removeEventListener("dispose",m);let b=o.indexOf(v.__bindingPointIndex);o.splice(b,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:h,dispose:p}}var vr=class{constructor(e={}){let{canvas:t=cf(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let u;i!==null?u=i.getContextAttributes().alpha:u=o;let f=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,p=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Mt,this._useLegacyLights=!1,this.toneMapping=vi,this.toneMappingExposure=1;let v=this,b=!1,R=0,w=0,E=null,D=-1,_=null,y=new Ct,I=new Ct,F=null,z=new Ee(0),C=0,N=t.width,V=t.height,H=1,W=null,Z=null,ne=new Ct(0,0,N,V),ie=new Ct(0,0,N,V),pe=!1,P=new gr,B=!1,K=!1,te=null,se=new Oe,_e=new re,Le=new L,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ie(){return E===null?H:1}let U=i;function he(A,G){for(let q=0;q<A.length;q++){let Y=A[q],X=t.getContext(Y,G);if(X!==null)return X}return null}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",O,!1),t.addEventListener("webglcontextcreationerror",me,!1),U===null){let G=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&G.shift(),U=he(G,A),U===null)throw he(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&U instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),U.getShaderPrecisionFormat===void 0&&(U.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Q,le,j,Ae,ve,T,S,k,oe,J,ee,Me,ue,xe,Re,We,ae,it,Qe,Be,Pe,we,qe,ot;function St(){Q=new v0(U),le=new d0(U,Q,e),Q.init(le),we=new Jg(U,Q,le),j=new Zg(U,Q,le),Ae=new M0(U),ve=new Fg,T=new $g(U,Q,j,ve,le,we,Ae),S=new p0(v),k=new x0(v),oe=new Rf(U,le),qe=new h0(U,Q,oe,le),J=new _0(U,oe,Ae,qe),ee=new T0(U,J,oe,Ae),Qe=new w0(U,le,T),We=new f0(ve),Me=new Ng(v,S,k,Q,le,qe,We),ue=new jg(v,ve),xe=new Bg,Re=new Wg(Q,le),it=new c0(v,S,k,j,ee,u,l),ae=new Yg(v,ee,le),ot=new Qg(U,Ae,le,j),Be=new u0(U,Q,Ae,le),Pe=new y0(U,Q,Ae,le),Ae.programs=Me.programs,v.capabilities=le,v.extensions=Q,v.properties=ve,v.renderLists=xe,v.shadowMap=ae,v.state=j,v.info=Ae}St();let $e=new Sl(v,U);this.xr=$e,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let A=Q.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Q.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(A){A!==void 0&&(H=A,this.setSize(N,V,!1))},this.getSize=function(A){return A.set(N,V)},this.setSize=function(A,G,q=!0){if($e.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=A,V=G,t.width=Math.floor(A*H),t.height=Math.floor(G*H),q===!0&&(t.style.width=A+"px",t.style.height=G+"px"),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(N*H,V*H).floor()},this.setDrawingBufferSize=function(A,G,q){N=A,V=G,H=q,t.width=Math.floor(A*q),t.height=Math.floor(G*q),this.setViewport(0,0,A,G)},this.getCurrentViewport=function(A){return A.copy(y)},this.getViewport=function(A){return A.copy(ne)},this.setViewport=function(A,G,q,Y){A.isVector4?ne.set(A.x,A.y,A.z,A.w):ne.set(A,G,q,Y),j.viewport(y.copy(ne).multiplyScalar(H).floor())},this.getScissor=function(A){return A.copy(ie)},this.setScissor=function(A,G,q,Y){A.isVector4?ie.set(A.x,A.y,A.z,A.w):ie.set(A,G,q,Y),j.scissor(I.copy(ie).multiplyScalar(H).floor())},this.getScissorTest=function(){return pe},this.setScissorTest=function(A){j.setScissorTest(pe=A)},this.setOpaqueSort=function(A){W=A},this.setTransparentSort=function(A){Z=A},this.getClearColor=function(A){return A.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor.apply(it,arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha.apply(it,arguments)},this.clear=function(A=!0,G=!0,q=!0){let Y=0;if(A){let X=!1;if(E!==null){let ye=E.texture.format;X=ye===hu||ye===cu||ye===lu}if(X){let ye=E.texture.type,Ce=ye===_i||ye===kn||ye===$l||ye===Vi||ye===ou||ye===au,Ue=it.getClearColor(),Fe=it.getClearAlpha(),Ze=Ue.r,Ve=Ue.g,Xe=Ue.b;Ce?(f[0]=Ze,f[1]=Ve,f[2]=Xe,f[3]=Fe,U.clearBufferuiv(U.COLOR,0,f)):(g[0]=Ze,g[1]=Ve,g[2]=Xe,g[3]=Fe,U.clearBufferiv(U.COLOR,0,g))}else Y|=U.COLOR_BUFFER_BIT}G&&(Y|=U.DEPTH_BUFFER_BIT),q&&(Y|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",O,!1),t.removeEventListener("webglcontextcreationerror",me,!1),xe.dispose(),Re.dispose(),ve.dispose(),S.dispose(),k.dispose(),ee.dispose(),qe.dispose(),ot.dispose(),Me.dispose(),$e.dispose(),$e.removeEventListener("sessionstart",nn),$e.removeEventListener("sessionend",gt),te&&(te.dispose(),te=null),sn.stop()};function de(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function O(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let A=Ae.autoReset,G=ae.enabled,q=ae.autoUpdate,Y=ae.needsUpdate,X=ae.type;St(),Ae.autoReset=A,ae.enabled=G,ae.autoUpdate=q,ae.needsUpdate=Y,ae.type=X}function me(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ge(A){let G=A.target;G.removeEventListener("dispose",ge),Ne(G)}function Ne(A){De(A),ve.remove(A)}function De(A){let G=ve.get(A).programs;G!==void 0&&(G.forEach(function(q){Me.releaseProgram(q)}),A.isShaderMaterial&&Me.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,q,Y,X,ye){G===null&&(G=be);let Ce=X.isMesh&&X.matrixWorld.determinant()<0,Ue=cd(A,G,q,Y,X);j.setMaterial(Y,Ce);let Fe=q.index,Ze=1;if(Y.wireframe===!0){if(Fe=J.getWireframeAttribute(q),Fe===void 0)return;Ze=2}let Ve=q.drawRange,Xe=q.attributes.position,At=Ve.start*Ze,fn=(Ve.start+Ve.count)*Ze;ye!==null&&(At=Math.max(At,ye.start*Ze),fn=Math.min(fn,(ye.start+ye.count)*Ze)),Fe!==null?(At=Math.max(At,0),fn=Math.min(fn,Fe.count)):Xe!=null&&(At=Math.max(At,0),fn=Math.min(fn,Xe.count));let Ht=fn-At;if(Ht<0||Ht===1/0)return;qe.setup(X,Y,Ue,q,Fe);let Wn,yt=Be;if(Fe!==null&&(Wn=oe.get(Fe),yt=Pe,yt.setIndex(Wn)),X.isMesh)Y.wireframe===!0?(j.setLineWidth(Y.wireframeLinewidth*Ie()),yt.setMode(U.LINES)):yt.setMode(U.TRIANGLES);else if(X.isLine){let Je=Y.linewidth;Je===void 0&&(Je=1),j.setLineWidth(Je*Ie()),X.isLineSegments?yt.setMode(U.LINES):X.isLineLoop?yt.setMode(U.LINE_LOOP):yt.setMode(U.LINE_STRIP)}else X.isPoints?yt.setMode(U.POINTS):X.isSprite&&yt.setMode(U.TRIANGLES);if(X.isBatchedMesh)yt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else if(X.isInstancedMesh)yt.renderInstances(At,Ht,X.count);else if(q.isInstancedBufferGeometry){let Je=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,xa=Math.min(q.instanceCount,Je);yt.renderInstances(At,Ht,xa)}else yt.render(At,Ht)};function pt(A,G,q){A.transparent===!0&&A.side===ct&&A.forceSinglePass===!1?(A.side=tn,A.needsUpdate=!0,Wr(A,G,q),A.side=yi,A.needsUpdate=!0,Wr(A,G,q),A.side=ct):Wr(A,G,q)}this.compile=function(A,G,q=null){q===null&&(q=A),m=Re.get(q),m.init(),M.push(m),q.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),A!==q&&A.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),m.setupLights(v._useLegacyLights);let Y=new Set;return A.traverse(function(X){let ye=X.material;if(ye)if(Array.isArray(ye))for(let Ce=0;Ce<ye.length;Ce++){let Ue=ye[Ce];pt(Ue,q,X),Y.add(Ue)}else pt(ye,q,X),Y.add(ye)}),M.pop(),m=null,Y},this.compileAsync=function(A,G,q=null){let Y=this.compile(A,G,q);return new Promise(X=>{function ye(){if(Y.forEach(function(Ce){ve.get(Ce).currentProgram.isReady()&&Y.delete(Ce)}),Y.size===0){X(A);return}setTimeout(ye,10)}Q.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let mt=null;function Vt(A){mt&&mt(A)}function nn(){sn.stop()}function gt(){sn.start()}let sn=new vu;sn.setAnimationLoop(Vt),typeof self<"u"&&sn.setContext(self),this.setAnimationLoop=function(A){mt=A,$e.setAnimationLoop(A),A===null?sn.stop():sn.start()},$e.addEventListener("sessionstart",nn),$e.addEventListener("sessionend",gt),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),$e.enabled===!0&&$e.isPresenting===!0&&($e.cameraAutoUpdate===!0&&$e.updateCamera(G),G=$e.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,G,E),m=Re.get(A,M.length),m.init(),M.push(m),se.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),P.setFromProjectionMatrix(se),K=this.localClippingEnabled,B=We.init(this.clippingPlanes,K),x=xe.get(A,p.length),x.init(),p.push(x),Bn(A,G,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(W,Z),this.info.render.frame++,B===!0&&We.beginShadows();let q=m.state.shadowsArray;if(ae.render(q,A,G),B===!0&&We.endShadows(),this.info.autoReset===!0&&this.info.reset(),it.render(x,A),m.setupLights(v._useLegacyLights),G.isArrayCamera){let Y=G.cameras;for(let X=0,ye=Y.length;X<ye;X++){let Ce=Y[X];vc(x,A,Ce,Ce.viewport)}}else vc(x,A,G);E!==null&&(T.updateMultisampleRenderTarget(E),T.updateRenderTargetMipmap(E)),A.isScene===!0&&A.onAfterRender(v,A,G),qe.resetDefaultState(),D=-1,_=null,M.pop(),M.length>0?m=M[M.length-1]:m=null,p.pop(),p.length>0?x=p[p.length-1]:x=null};function Bn(A,G,q,Y){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||P.intersectsSprite(A)){Y&&Le.setFromMatrixPosition(A.matrixWorld).applyMatrix4(se);let Ce=ee.update(A),Ue=A.material;Ue.visible&&x.push(A,Ce,Ue,q,Le.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||P.intersectsObject(A))){let Ce=ee.update(A),Ue=A.material;if(Y&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Le.copy(A.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),Le.copy(Ce.boundingSphere.center)),Le.applyMatrix4(A.matrixWorld).applyMatrix4(se)),Array.isArray(Ue)){let Fe=Ce.groups;for(let Ze=0,Ve=Fe.length;Ze<Ve;Ze++){let Xe=Fe[Ze],At=Ue[Xe.materialIndex];At&&At.visible&&x.push(A,Ce,At,q,Le.z,Xe)}}else Ue.visible&&x.push(A,Ce,Ue,q,Le.z,null)}}let ye=A.children;for(let Ce=0,Ue=ye.length;Ce<Ue;Ce++)Bn(ye[Ce],G,q,Y)}function vc(A,G,q,Y){let X=A.opaque,ye=A.transmissive,Ce=A.transparent;m.setupLightsView(q),B===!0&&We.setGlobalState(v.clippingPlanes,q),ye.length>0&&ld(X,ye,G,q),Y&&j.viewport(y.copy(Y)),X.length>0&&Hr(X,G,q),ye.length>0&&Hr(ye,G,q),Ce.length>0&&Hr(Ce,G,q),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function ld(A,G,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;let ye=le.isWebGL2;te===null&&(te=new gn(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")?ni:_i,minFilter:mr,samples:ye?4:0})),v.getDrawingBufferSize(_e),ye?te.setSize(_e.x,_e.y):te.setSize(hl(_e.x),hl(_e.y));let Ce=v.getRenderTarget();v.setRenderTarget(te),v.getClearColor(z),C=v.getClearAlpha(),C<1&&v.setClearColor(16777215,.5),v.clear();let Ue=v.toneMapping;v.toneMapping=vi,Hr(A,q,Y),T.updateMultisampleRenderTarget(te),T.updateRenderTargetMipmap(te);let Fe=!1;for(let Ze=0,Ve=G.length;Ze<Ve;Ze++){let Xe=G[Ze],At=Xe.object,fn=Xe.geometry,Ht=Xe.material,Wn=Xe.group;if(Ht.side===ct&&At.layers.test(Y.layers)){let yt=Ht.side;Ht.side=tn,Ht.needsUpdate=!0,_c(At,q,Y,fn,Ht,Wn),Ht.side=yt,Ht.needsUpdate=!0,Fe=!0}}Fe===!0&&(T.updateMultisampleRenderTarget(te),T.updateRenderTargetMipmap(te)),v.setRenderTarget(Ce),v.setClearColor(z,C),v.toneMapping=Ue}function Hr(A,G,q){let Y=G.isScene===!0?G.overrideMaterial:null;for(let X=0,ye=A.length;X<ye;X++){let Ce=A[X],Ue=Ce.object,Fe=Ce.geometry,Ze=Y===null?Ce.material:Y,Ve=Ce.group;Ue.layers.test(q.layers)&&_c(Ue,G,q,Fe,Ze,Ve)}}function _c(A,G,q,Y,X,ye){A.onBeforeRender(v,G,q,Y,X,ye),A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(v,G,q,Y,A,ye),X.transparent===!0&&X.side===ct&&X.forceSinglePass===!1?(X.side=tn,X.needsUpdate=!0,v.renderBufferDirect(q,G,Y,X,A,ye),X.side=yi,X.needsUpdate=!0,v.renderBufferDirect(q,G,Y,X,A,ye),X.side=ct):v.renderBufferDirect(q,G,Y,X,A,ye),A.onAfterRender(v,G,q,Y,X,ye)}function Wr(A,G,q){G.isScene!==!0&&(G=be);let Y=ve.get(A),X=m.state.lights,ye=m.state.shadowsArray,Ce=X.state.version,Ue=Me.getParameters(A,X.state,ye,G,q),Fe=Me.getProgramCacheKey(Ue),Ze=Y.programs;Y.environment=A.isMeshStandardMaterial?G.environment:null,Y.fog=G.fog,Y.envMap=(A.isMeshStandardMaterial?k:S).get(A.envMap||Y.environment),Ze===void 0&&(A.addEventListener("dispose",ge),Ze=new Map,Y.programs=Ze);let Ve=Ze.get(Fe);if(Ve!==void 0){if(Y.currentProgram===Ve&&Y.lightsStateVersion===Ce)return Mc(A,Ue),Ve}else Ue.uniforms=Me.getUniforms(A),A.onBuild(q,Ue,v),A.onBeforeCompile(Ue,v),Ve=Me.acquireProgram(Ue,Fe),Ze.set(Fe,Ve),Y.uniforms=Ue.uniforms;let Xe=Y.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Xe.clippingPlanes=We.uniform),Mc(A,Ue),Y.needsLights=ud(A),Y.lightsStateVersion=Ce,Y.needsLights&&(Xe.ambientLightColor.value=X.state.ambient,Xe.lightProbe.value=X.state.probe,Xe.directionalLights.value=X.state.directional,Xe.directionalLightShadows.value=X.state.directionalShadow,Xe.spotLights.value=X.state.spot,Xe.spotLightShadows.value=X.state.spotShadow,Xe.rectAreaLights.value=X.state.rectArea,Xe.ltc_1.value=X.state.rectAreaLTC1,Xe.ltc_2.value=X.state.rectAreaLTC2,Xe.pointLights.value=X.state.point,Xe.pointLightShadows.value=X.state.pointShadow,Xe.hemisphereLights.value=X.state.hemi,Xe.directionalShadowMap.value=X.state.directionalShadowMap,Xe.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Xe.spotShadowMap.value=X.state.spotShadowMap,Xe.spotLightMatrix.value=X.state.spotLightMatrix,Xe.spotLightMap.value=X.state.spotLightMap,Xe.pointShadowMap.value=X.state.pointShadowMap,Xe.pointShadowMatrix.value=X.state.pointShadowMatrix),Y.currentProgram=Ve,Y.uniformsList=null,Ve}function yc(A){if(A.uniformsList===null){let G=A.currentProgram.getUniforms();A.uniformsList=Ps.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function Mc(A,G){let q=ve.get(A);q.outputColorSpace=G.outputColorSpace,q.batching=G.batching,q.instancing=G.instancing,q.instancingColor=G.instancingColor,q.skinning=G.skinning,q.morphTargets=G.morphTargets,q.morphNormals=G.morphNormals,q.morphColors=G.morphColors,q.morphTargetsCount=G.morphTargetsCount,q.numClippingPlanes=G.numClippingPlanes,q.numIntersection=G.numClipIntersection,q.vertexAlphas=G.vertexAlphas,q.vertexTangents=G.vertexTangents,q.toneMapping=G.toneMapping}function cd(A,G,q,Y,X){G.isScene!==!0&&(G=be),T.resetTextureUnits();let ye=G.fog,Ce=Y.isMeshStandardMaterial?G.environment:null,Ue=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:ii,Fe=(Y.isMeshStandardMaterial?k:S).get(Y.envMap||Ce),Ze=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ve=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Xe=!!q.morphAttributes.position,At=!!q.morphAttributes.normal,fn=!!q.morphAttributes.color,Ht=vi;Y.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Ht=v.toneMapping);let Wn=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,yt=Wn!==void 0?Wn.length:0,Je=ve.get(Y),xa=m.state.lights;if(B===!0&&(K===!0||A!==_)){let xn=A===_&&Y.id===D;We.setState(Y,A,xn)}let wt=!1;Y.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==xa.state.version||Je.outputColorSpace!==Ue||X.isBatchedMesh&&Je.batching===!1||!X.isBatchedMesh&&Je.batching===!0||X.isInstancedMesh&&Je.instancing===!1||!X.isInstancedMesh&&Je.instancing===!0||X.isSkinnedMesh&&Je.skinning===!1||!X.isSkinnedMesh&&Je.skinning===!0||X.isInstancedMesh&&Je.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Je.instancingColor===!1&&X.instanceColor!==null||Je.envMap!==Fe||Y.fog===!0&&Je.fog!==ye||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==We.numPlanes||Je.numIntersection!==We.numIntersection)||Je.vertexAlphas!==Ze||Je.vertexTangents!==Ve||Je.morphTargets!==Xe||Je.morphNormals!==At||Je.morphColors!==fn||Je.toneMapping!==Ht||le.isWebGL2===!0&&Je.morphTargetsCount!==yt)&&(wt=!0):(wt=!0,Je.__version=Y.version);let Di=Je.currentProgram;wt===!0&&(Di=Wr(Y,G,X));let bc=!1,Qs=!1,va=!1,jt=Di.getUniforms(),Ui=Je.uniforms;if(j.useProgram(Di.program)&&(bc=!0,Qs=!0,va=!0),Y.id!==D&&(D=Y.id,Qs=!0),bc||_!==A){jt.setValue(U,"projectionMatrix",A.projectionMatrix),jt.setValue(U,"viewMatrix",A.matrixWorldInverse);let xn=jt.map.cameraPosition;xn!==void 0&&xn.setValue(U,Le.setFromMatrixPosition(A.matrixWorld)),le.logarithmicDepthBuffer&&jt.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&jt.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),_!==A&&(_=A,Qs=!0,va=!0)}if(X.isSkinnedMesh){jt.setOptional(U,X,"bindMatrix"),jt.setOptional(U,X,"bindMatrixInverse");let xn=X.skeleton;xn&&(le.floatVertexTextures?(xn.boneTexture===null&&xn.computeBoneTexture(),jt.setValue(U,"boneTexture",xn.boneTexture,T)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}X.isBatchedMesh&&(jt.setOptional(U,X,"batchingTexture"),jt.setValue(U,"batchingTexture",X._matricesTexture,T));let _a=q.morphAttributes;if((_a.position!==void 0||_a.normal!==void 0||_a.color!==void 0&&le.isWebGL2===!0)&&Qe.update(X,q,Di),(Qs||Je.receiveShadow!==X.receiveShadow)&&(Je.receiveShadow=X.receiveShadow,jt.setValue(U,"receiveShadow",X.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Ui.envMap.value=Fe,Ui.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),Qs&&(jt.setValue(U,"toneMappingExposure",v.toneMappingExposure),Je.needsLights&&hd(Ui,va),ye&&Y.fog===!0&&ue.refreshFogUniforms(Ui,ye),ue.refreshMaterialUniforms(Ui,Y,H,V,te),Ps.upload(U,yc(Je),Ui,T)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Ps.upload(U,yc(Je),Ui,T),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&jt.setValue(U,"center",X.center),jt.setValue(U,"modelViewMatrix",X.modelViewMatrix),jt.setValue(U,"normalMatrix",X.normalMatrix),jt.setValue(U,"modelMatrix",X.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let xn=Y.uniformsGroups;for(let ya=0,dd=xn.length;ya<dd;ya++)if(le.isWebGL2){let Sc=xn[ya];ot.update(Sc,Di),ot.bind(Sc,Di)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Di}function hd(A,G){A.ambientLightColor.needsUpdate=G,A.lightProbe.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function ud(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(A,G,q){ve.get(A.texture).__webglTexture=G,ve.get(A.depthTexture).__webglTexture=q;let Y=ve.get(A);Y.__hasExternalTextures=!0,Y.__hasExternalTextures&&(Y.__autoAllocateDepthBuffer=q===void 0,Y.__autoAllocateDepthBuffer||Q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(A,G){let q=ve.get(A);q.__webglFramebuffer=G,q.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(A,G=0,q=0){E=A,R=G,w=q;let Y=!0,X=null,ye=!1,Ce=!1;if(A){let Fe=ve.get(A);Fe.__useDefaultFramebuffer!==void 0?(j.bindFramebuffer(U.FRAMEBUFFER,null),Y=!1):Fe.__webglFramebuffer===void 0?T.setupRenderTarget(A):Fe.__hasExternalTextures&&T.rebindTextures(A,ve.get(A.texture).__webglTexture,ve.get(A.depthTexture).__webglTexture);let Ze=A.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Ce=!0);let Ve=ve.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ve[G])?X=Ve[G][q]:X=Ve[G],ye=!0):le.isWebGL2&&A.samples>0&&T.useMultisampledRTT(A)===!1?X=ve.get(A).__webglMultisampledFramebuffer:Array.isArray(Ve)?X=Ve[q]:X=Ve,y.copy(A.viewport),I.copy(A.scissor),F=A.scissorTest}else y.copy(ne).multiplyScalar(H).floor(),I.copy(ie).multiplyScalar(H).floor(),F=pe;if(j.bindFramebuffer(U.FRAMEBUFFER,X)&&le.drawBuffers&&Y&&j.drawBuffers(A,X),j.viewport(y),j.scissor(I),j.setScissorTest(F),ye){let Fe=ve.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+G,Fe.__webglTexture,q)}else if(Ce){let Fe=ve.get(A.texture),Ze=G||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Fe.__webglTexture,q||0,Ze)}D=-1},this.readRenderTargetPixels=function(A,G,q,Y,X,ye,Ce){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=ve.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ue=Ue[Ce]),Ue){j.bindFramebuffer(U.FRAMEBUFFER,Ue);try{let Fe=A.texture,Ze=Fe.format,Ve=Fe.type;if(Ze!==Ln&&we.convert(Ze)!==U.getParameter(U.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Xe=Ve===ni&&(Q.has("EXT_color_buffer_half_float")||le.isWebGL2&&Q.has("EXT_color_buffer_float"));if(Ve!==_i&&we.convert(Ve)!==U.getParameter(U.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ve===xi&&(le.isWebGL2||Q.has("OES_texture_float")||Q.has("WEBGL_color_buffer_float")))&&!Xe){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-Y&&q>=0&&q<=A.height-X&&U.readPixels(G,q,Y,X,we.convert(Ze),we.convert(Ve),ye)}finally{let Fe=E!==null?ve.get(E).__webglFramebuffer:null;j.bindFramebuffer(U.FRAMEBUFFER,Fe)}}},this.copyFramebufferToTexture=function(A,G,q=0){let Y=Math.pow(2,-q),X=Math.floor(G.image.width*Y),ye=Math.floor(G.image.height*Y);T.setTexture2D(G,0),U.copyTexSubImage2D(U.TEXTURE_2D,q,0,0,A.x,A.y,X,ye),j.unbindTexture()},this.copyTextureToTexture=function(A,G,q,Y=0){let X=G.image.width,ye=G.image.height,Ce=we.convert(q.format),Ue=we.convert(q.type);T.setTexture2D(q,0),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,q.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,q.unpackAlignment),G.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Y,A.x,A.y,X,ye,Ce,Ue,G.image.data):G.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Y,A.x,A.y,G.mipmaps[0].width,G.mipmaps[0].height,Ce,G.mipmaps[0].data):U.texSubImage2D(U.TEXTURE_2D,Y,A.x,A.y,Ce,Ue,G.image),Y===0&&q.generateMipmaps&&U.generateMipmap(U.TEXTURE_2D),j.unbindTexture()},this.copyTextureToTexture3D=function(A,G,q,Y,X=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let ye=A.max.x-A.min.x+1,Ce=A.max.y-A.min.y+1,Ue=A.max.z-A.min.z+1,Fe=we.convert(Y.format),Ze=we.convert(Y.type),Ve;if(Y.isData3DTexture)T.setTexture3D(Y,0),Ve=U.TEXTURE_3D;else if(Y.isDataArrayTexture||Y.isCompressedArrayTexture)T.setTexture2DArray(Y,0),Ve=U.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,Y.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,Y.unpackAlignment);let Xe=U.getParameter(U.UNPACK_ROW_LENGTH),At=U.getParameter(U.UNPACK_IMAGE_HEIGHT),fn=U.getParameter(U.UNPACK_SKIP_PIXELS),Ht=U.getParameter(U.UNPACK_SKIP_ROWS),Wn=U.getParameter(U.UNPACK_SKIP_IMAGES),yt=q.isCompressedTexture?q.mipmaps[X]:q.image;U.pixelStorei(U.UNPACK_ROW_LENGTH,yt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,yt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,A.min.x),U.pixelStorei(U.UNPACK_SKIP_ROWS,A.min.y),U.pixelStorei(U.UNPACK_SKIP_IMAGES,A.min.z),q.isDataTexture||q.isData3DTexture?U.texSubImage3D(Ve,X,G.x,G.y,G.z,ye,Ce,Ue,Fe,Ze,yt.data):q.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),U.compressedTexSubImage3D(Ve,X,G.x,G.y,G.z,ye,Ce,Ue,Fe,yt.data)):U.texSubImage3D(Ve,X,G.x,G.y,G.z,ye,Ce,Ue,Fe,Ze,yt),U.pixelStorei(U.UNPACK_ROW_LENGTH,Xe),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,At),U.pixelStorei(U.UNPACK_SKIP_PIXELS,fn),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ht),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Wn),X===0&&Y.generateMipmaps&&U.generateMipmap(Ve),j.unbindTexture()},this.initTexture=function(A){A.isCubeTexture?T.setTextureCube(A,0):A.isData3DTexture?T.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?T.setTexture2DArray(A,0):T.setTexture2D(A,0),j.unbindTexture()},this.resetState=function(){R=0,w=0,E=null,j.reset(),qe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Kl?"display-p3":"srgb",t.unpackColorSpace=lt.workingColorSpace===ia?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Mt?Wi:du}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Wi?Mt:ii}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},wl=class extends vr{};wl.prototype.isWebGL1Renderer=!0;var Vo=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ee(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Si=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Ho=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ll,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=ei()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ei()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ei()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},rn=new L,_r=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=jn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=jn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=jn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=jn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array),s=ht(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array),s=ht(s,this.array),r=ht(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},yr=class extends ri{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ys,sr=new L,Ms=new L,bs=new L,Ss=new re,rr=new re,wu=new Oe,po=new L,or=new L,mo=new L,Wh=new re,ja=new re,Xh=new re,Wo=class extends Nt{constructor(e=new yr){if(super(),this.isSprite=!0,this.type="Sprite",ys===void 0){ys=new et;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ho(t,5);ys.setIndex([0,1,2,0,2,3]),ys.setAttribute("position",new _r(i,3,0,!1)),ys.setAttribute("uv",new _r(i,2,3,!1))}this.geometry=ys,this.material=e,this.center=new re(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ms.setFromMatrixScale(this.matrixWorld),wu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),bs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ms.multiplyScalar(-bs.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;go(po.set(-.5,-.5,0),bs,o,Ms,s,r),go(or.set(.5,-.5,0),bs,o,Ms,s,r),go(mo.set(.5,.5,0),bs,o,Ms,s,r),Wh.set(0,0),ja.set(1,0),Xh.set(1,1);let a=e.ray.intersectTriangle(po,or,mo,!1,sr);if(a===null&&(go(or.set(-.5,.5,0),bs,o,Ms,s,r),ja.set(0,1),a=e.ray.intersectTriangle(po,mo,or,!1,sr),a===null))return;let l=e.ray.origin.distanceTo(sr);l<e.near||l>e.far||t.push({distance:l,point:sr.clone(),uv:Gi.getInterpolation(sr,po,or,mo,Wh,ja,Xh,new re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function go(n,e,t,i,s,r){Ss.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(rr.x=r*Ss.x-s*Ss.y,rr.y=s*Ss.x+r*Ss.y):rr.copy(Ss),n.copy(e),n.x+=rr.x,n.y+=rr.y,n.applyMatrix4(wu)}var Xi=class extends Pt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ws=new Oe,qh=new Oe,xo=[],Yh=new si,ex=new Oe,ar=new He,lr=new bi,qi=class extends He{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xi(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,ex)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ws),Yh.copy(e.boundingBox).applyMatrix4(ws),this.boundingBox.union(Yh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ws),lr.copy(e.boundingSphere).applyMatrix4(ws),this.boundingSphere.union(lr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let i=this.matrixWorld,s=this.count;if(ar.geometry=this.geometry,ar.material=this.material,ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lr.copy(this.boundingSphere),lr.applyMatrix4(i),e.ray.intersectsSphere(lr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ws),qh.multiplyMatrices(i,ws),ar.matrixWorld=qh,ar.raycast(e,xo);for(let o=0,a=xo.length;o<a;o++){let l=xo[o];l.instanceId=r,l.object=this,t.push(l)}xo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Xi(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Tl=class extends ri{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Zh=new Oe,El=new Fo,vo=new bi,_o=new L,wi=class extends Nt{constructor(e=new et,t=new Tl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),vo.copy(i.boundingSphere),vo.applyMatrix4(s),vo.radius+=r,e.ray.intersectsSphere(vo)===!1)return;Zh.copy(s).invert(),El.copy(e.ray).applyMatrix4(Zh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=i.index,d=i.attributes.position;if(h!==null){let u=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=u,x=f;g<x;g++){let m=h.getX(g);_o.fromBufferAttribute(d,m),$h(_o,m,l,s,e,t,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=u,x=f;g<x;g++)_o.fromBufferAttribute(d,g),$h(_o,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function $h(n,e,t,i,s,r,o){let a=El.distanceSqToPoint(n);if(a<t){let l=new L;El.closestPointToPoint(n,l),l.applyMatrix4(i);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}var oi=class extends yn{constructor(e,t,i,s,r,o,a,l,h){super(e,t,i,s,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,h;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),h=i[s]-o,h<0)a=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let c=i[s],u=i[s+1]-c,f=(o-c)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new re:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new L,s=[],r=[],o=[],a=new L,l=new Oe;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);c<=h&&(h=c,i.set(1,0,0)),d<=h&&(h=d,i.set(0,1,0)),u<=h&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Xt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Xt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Mr=class extends Mn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t){let i=t||new re,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=h-this.aY;l=u*c-f*d+this.aX,h=u*d+f*c+this.aY}return i.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Al=class extends Mr{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ec(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,h){s(o,a,h*(a-r),h*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,h,c,d){let u=(o-r)/h-(a-r)/(h+c)+(a-o)/c,f=(a-o)/c-(l-o)/(c+d)+(l-a)/d;u*=c,f*=c,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var yo=new L,Qa=new ec,el=new ec,tl=new ec,br=class extends Mn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new L){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let h,c;this.closed||a>0?h=s[(a-1)%r]:(yo.subVectors(s[0],s[1]).add(s[0]),h=yo);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?c=s[(a+2)%r]:(yo.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=yo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(h.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(c),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Qa.initNonuniformCatmullRom(h.x,d.x,u.x,c.x,g,x,m),el.initNonuniformCatmullRom(h.y,d.y,u.y,c.y,g,x,m),tl.initNonuniformCatmullRom(h.z,d.z,u.z,c.z,g,x,m)}else this.curveType==="catmullrom"&&(Qa.initCatmullRom(h.x,d.x,u.x,c.x,this.tension),el.initCatmullRom(h.y,d.y,u.y,c.y,this.tension),tl.initCatmullRom(h.z,d.z,u.z,c.z,this.tension));return i.set(Qa.calc(l),el.calc(l),tl.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Jh(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function tx(n,e){let t=1-n;return t*t*e}function nx(n,e){return 2*(1-n)*n*e}function ix(n,e){return n*n*e}function ur(n,e,t,i){return tx(n,e)+nx(n,t)+ix(n,i)}function sx(n,e){let t=1-n;return t*t*t*e}function rx(n,e){let t=1-n;return 3*t*t*n*e}function ox(n,e){return 3*(1-n)*n*n*e}function ax(n,e){return n*n*n*e}function dr(n,e,t,i,s){return sx(n,e)+rx(n,t)+ox(n,i)+ax(n,s)}var Xo=class extends Mn{constructor(e=new re,t=new re,i=new re,s=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new re){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(dr(e,s.x,r.x,o.x,a.x),dr(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cl=class extends Mn{constructor(e=new L,t=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new L){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(dr(e,s.x,r.x,o.x,a.x),dr(e,s.y,r.y,o.y,a.y),dr(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qo=class extends Mn{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rl=class extends Mn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yo=class extends Mn{constructor(e=new re,t=new re,i=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new re){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(ur(e,s.x,r.x,o.x),ur(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zs=class extends Mn{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(ur(e,s.x,r.x,o.x),ur(e,s.y,r.y,o.y),ur(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ks=class extends Mn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],h=s[o],c=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(Jh(a,l.x,h.x,c.x,d.x),Jh(a,l.y,h.y,c.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new re().fromArray(s))}return this}},Zo=Object.freeze({__proto__:null,ArcCurve:Al,CatmullRomCurve3:br,CubicBezierCurve:Xo,CubicBezierCurve3:Cl,EllipseCurve:Mr,LineCurve:qo,LineCurve3:Rl,QuadraticBezierCurve:Yo,QuadraticBezierCurve3:zs,SplineCurve:ks}),Pl=class extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zo[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),h=l===0?0:1-o/l;return a.getPointAt(h,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let h=0;h<l.length;h++){let c=l[h];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Zo[s.type]().fromJSON(s))}return this}},Sr=class extends Pl{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new qo(this.currentPoint.clone(),new re(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Yo(this.currentPoint.clone(),new re(e,t),new re(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Xo(this.currentPoint.clone(),new re(e,t),new re(i,s),new re(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ks(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+h,t+c,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let h=new Mr(e,t,i,s,r,o,a,l);if(this.curves.length>0){let d=h.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Gs=class n extends et{constructor(e=[new re(0,-.5),new re(.5,0),new re(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Xt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],h=[],c=1/t,d=new L,u=new re,f=new L,g=new L,x=new L,m=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let M=0;M<=t;M++){let v=i+M*c*s,b=Math.sin(v),R=Math.cos(v);for(let w=0;w<=e.length-1;w++){d.x=e[w].x*b,d.y=e[w].y,d.z=e[w].x*R,o.push(d.x,d.y,d.z),u.x=M/t,u.y=w/(e.length-1),a.push(u.x,u.y);let E=l[3*w+0]*b,D=l[3*w+1],_=l[3*w+0]*R;h.push(E,D,_)}}for(let M=0;M<t;M++)for(let v=0;v<e.length-1;v++){let b=v+M*e.length,R=b,w=b+e.length,E=b+e.length+1,D=b+1;r.push(R,w,D),r.push(E,D,w)}this.setIndex(r),this.setAttribute("position",new Te(o,3)),this.setAttribute("uv",new Te(a,2)),this.setAttribute("normal",new Te(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},$o=class n extends Gs{constructor(e=1,t=1,i=4,s=8){let r=new Sr;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},Ti=class n extends et{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],h=new L,c=new re;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=i+d/t*s;h.x=e*Math.cos(f),h.y=e*Math.sin(f),o.push(h.x,h.y,h.z),a.push(0,0,1),c.x=(o[u]/e+1)/2,c.y=(o[u+1]/e+1)/2,l.push(c.x,c.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Te(o,3)),this.setAttribute("normal",new Te(a,3)),this.setAttribute("uv",new Te(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},je=class n extends et{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],d=[],u=[],f=[],g=0,x=[],m=i/2,p=0;M(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(c),this.setAttribute("position",new Te(d,3)),this.setAttribute("normal",new Te(u,3)),this.setAttribute("uv",new Te(f,2));function M(){let b=new L,R=new L,w=0,E=(t-e)/i;for(let D=0;D<=r;D++){let _=[],y=D/r,I=y*(t-e)+e;for(let F=0;F<=s;F++){let z=F/s,C=z*l+a,N=Math.sin(C),V=Math.cos(C);R.x=I*N,R.y=-y*i+m,R.z=I*V,d.push(R.x,R.y,R.z),b.set(N,E,V).normalize(),u.push(b.x,b.y,b.z),f.push(z,1-y),_.push(g++)}x.push(_)}for(let D=0;D<s;D++)for(let _=0;_<r;_++){let y=x[_][D],I=x[_+1][D],F=x[_+1][D+1],z=x[_][D+1];c.push(y,I,z),c.push(I,F,z),w+=6}h.addGroup(p,w,0),p+=w}function v(b){let R=g,w=new re,E=new L,D=0,_=b===!0?e:t,y=b===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,m*y,0),u.push(0,y,0),f.push(.5,.5),g++;let I=g;for(let F=0;F<=s;F++){let C=F/s*l+a,N=Math.cos(C),V=Math.sin(C);E.x=_*V,E.y=m*y,E.z=_*N,d.push(E.x,E.y,E.z),u.push(0,y,0),w.x=N*.5+.5,w.y=V*.5*y+.5,f.push(w.x,w.y),g++}for(let F=0;F<s;F++){let z=R+F,C=I+F;b===!0?c.push(C,C+1,z):c.push(C+1,C,z),D+=3}h.addGroup(p,D,b===!0?1:2),p+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Jo=class n extends je{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Il=class n extends et{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),h(i),c(),this.setAttribute("position",new Te(r,3)),this.setAttribute("normal",new Te(r.slice(),3)),this.setAttribute("uv",new Te(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let v=new L,b=new L,R=new L;for(let w=0;w<t.length;w+=3)f(t[w+0],v),f(t[w+1],b),f(t[w+2],R),l(v,b,R,M)}function l(M,v,b,R){let w=R+1,E=[];for(let D=0;D<=w;D++){E[D]=[];let _=M.clone().lerp(b,D/w),y=v.clone().lerp(b,D/w),I=w-D;for(let F=0;F<=I;F++)F===0&&D===w?E[D][F]=_:E[D][F]=_.clone().lerp(y,F/I)}for(let D=0;D<w;D++)for(let _=0;_<2*(w-D)-1;_++){let y=Math.floor(_/2);_%2===0?(u(E[D][y+1]),u(E[D+1][y]),u(E[D][y])):(u(E[D][y+1]),u(E[D+1][y+1]),u(E[D+1][y]))}}function h(M){let v=new L;for(let b=0;b<r.length;b+=3)v.x=r[b+0],v.y=r[b+1],v.z=r[b+2],v.normalize().multiplyScalar(M),r[b+0]=v.x,r[b+1]=v.y,r[b+2]=v.z}function c(){let M=new L;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];let b=m(M)/2/Math.PI+.5,R=p(M)/Math.PI+.5;o.push(b,1-R)}g(),d()}function d(){for(let M=0;M<o.length;M+=6){let v=o[M+0],b=o[M+2],R=o[M+4],w=Math.max(v,b,R),E=Math.min(v,b,R);w>.9&&E<.1&&(v<.2&&(o[M+0]+=1),b<.2&&(o[M+2]+=1),R<.2&&(o[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function f(M,v){let b=M*3;v.x=e[b+0],v.y=e[b+1],v.z=e[b+2]}function g(){let M=new L,v=new L,b=new L,R=new L,w=new re,E=new re,D=new re;for(let _=0,y=0;_<r.length;_+=9,y+=6){M.set(r[_+0],r[_+1],r[_+2]),v.set(r[_+3],r[_+4],r[_+5]),b.set(r[_+6],r[_+7],r[_+8]),w.set(o[y+0],o[y+1]),E.set(o[y+2],o[y+3]),D.set(o[y+4],o[y+5]),R.copy(M).add(v).add(b).divideScalar(3);let I=m(R);x(w,y+0,M,I),x(E,y+2,v,I),x(D,y+4,b,I)}}function x(M,v,b,R){R<0&&M.x===1&&(o[v]=M.x-1),b.x===0&&b.z===0&&(o[v]=R/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Ei=class extends Sr{constructor(e){super(e),this.uuid=ei(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Sr().fromJSON(s))}return this}},lx={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Tu(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,h,c,d,u,f;if(i&&(r=fx(n,e,r,t)),n.length>80*t){a=h=n[0],l=c=n[1];for(let g=t;g<s;g+=t)d=n[g],u=n[g+1],d<a&&(a=d),u<l&&(l=u),d>h&&(h=d),u>c&&(c=u);f=Math.max(h-a,c-l),f=f!==0?32767/f:0}return wr(r,o,t,a,l,f,0),o}};function Tu(n,e,t,i,s){let r,o;if(s===wx(n,e,t,i)>0)for(r=e;r<t;r+=i)o=Kh(r,n[r],n[r+1],o);else for(r=t-i;r>=e;r-=i)o=Kh(r,n[r],n[r+1],o);return o&&ra(o,o.next)&&(Er(o),o=o.next),o}function Yi(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ra(t,t.next)||bt(t.prev,t,t.next)===0)){if(Er(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function wr(n,e,t,i,s,r,o){if(!n)return;!o&&r&&vx(n,i,s,r);let a=n,l,h;for(;n.prev!==n.next;){if(l=n.prev,h=n.next,r?hx(n,i,s,r):cx(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(h.i/t|0),Er(n),n=h.next,a=h.next;continue}if(n=h,n===a){o?o===1?(n=ux(Yi(n),e,t),wr(n,e,t,i,s,r,2)):o===2&&dx(n,e,t,i,s,r):wr(Yi(n),e,t,i,s,r,1);break}}}function cx(n){let e=n.prev,t=n,i=n.next;if(bt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,h=i.y,c=s<r?s<o?s:o:r<o?r:o,d=a<l?a<h?a:h:l<h?l:h,u=s>r?s>o?s:o:r>o?r:o,f=a>l?a>h?a:h:l>h?l:h,g=i.next;for(;g!==e;){if(g.x>=c&&g.x<=u&&g.y>=d&&g.y<=f&&As(s,a,r,l,o,h,g.x,g.y)&&bt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function hx(n,e,t,i){let s=n.prev,r=n,o=n.next;if(bt(s,r,o)>=0)return!1;let a=s.x,l=r.x,h=o.x,c=s.y,d=r.y,u=o.y,f=a<l?a<h?a:h:l<h?l:h,g=c<d?c<u?c:u:d<u?d:u,x=a>l?a>h?a:h:l>h?l:h,m=c>d?c>u?c:u:d>u?d:u,p=Ll(f,g,e,t,i),M=Ll(x,m,e,t,i),v=n.prevZ,b=n.nextZ;for(;v&&v.z>=p&&b&&b.z<=M;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&As(a,c,l,d,h,u,v.x,v.y)&&bt(v.prev,v,v.next)>=0||(v=v.prevZ,b.x>=f&&b.x<=x&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&As(a,c,l,d,h,u,b.x,b.y)&&bt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&As(a,c,l,d,h,u,v.x,v.y)&&bt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;b&&b.z<=M;){if(b.x>=f&&b.x<=x&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&As(a,c,l,d,h,u,b.x,b.y)&&bt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function ux(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!ra(s,r)&&Eu(s,i,i.next,r)&&Tr(s,r)&&Tr(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),Er(i),Er(i.next),i=n=r),i=i.next}while(i!==n);return Yi(i)}function dx(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Mx(o,a)){let l=Au(o,a);o=Yi(o,o.next),l=Yi(l,l.next),wr(o,e,t,i,s,r,0),wr(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function fx(n,e,t,i){let s=[],r,o,a,l,h;for(r=0,o=e.length;r<o;r++)a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,h=Tu(n,a,l,i,!1),h===h.next&&(h.steiner=!0),s.push(yx(h));for(s.sort(px),r=0;r<s.length;r++)t=mx(s[r],t);return t}function px(n,e){return n.x-e.x}function mx(n,e){let t=gx(n,e);if(!t)return e;let i=Au(t,n);return Yi(i,i.next),Yi(t,t.next)}function gx(n,e){let t=e,i=-1/0,s,r=n.x,o=n.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let u=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=r&&u>i&&(i=u,s=t.x<t.next.x?t:t.next,u===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,h=s.y,c=1/0,d;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&As(o<h?r:i,o,l,h,o<h?i:r,o,t.x,t.y)&&(d=Math.abs(o-t.y)/(r-t.x),Tr(t,n)&&(d<c||d===c&&(t.x>s.x||t.x===s.x&&xx(s,t)))&&(s=t,c=d)),t=t.next;while(t!==a);return s}function xx(n,e){return bt(n.prev,n,e.prev)<0&&bt(e.next,n,n.next)<0}function vx(n,e,t,i){let s=n;do s.z===0&&(s.z=Ll(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,_x(s)}function _x(n){let e,t,i,s,r,o,a,l,h=1;do{for(t=n,n=null,r=null,o=0;t;){for(o++,i=t,a=0,e=0;e<h&&(a++,i=i.nextZ,!!i);e++);for(l=h;a>0||l>0&&i;)a!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,h*=2}while(o>1);return n}function Ll(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function yx(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function As(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Mx(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!bx(n,e)&&(Tr(n,e)&&Tr(e,n)&&Sx(n,e)&&(bt(n.prev,n,e.prev)||bt(n,e.prev,e))||ra(n,e)&&bt(n.prev,n,n.next)>0&&bt(e.prev,e,e.next)>0)}function bt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ra(n,e){return n.x===e.x&&n.y===e.y}function Eu(n,e,t,i){let s=bo(bt(n,e,t)),r=bo(bt(n,e,i)),o=bo(bt(t,i,n)),a=bo(bt(t,i,e));return!!(s!==r&&o!==a||s===0&&Mo(n,t,e)||r===0&&Mo(n,i,e)||o===0&&Mo(t,n,i)||a===0&&Mo(t,e,i))}function Mo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function bo(n){return n>0?1:n<0?-1:0}function bx(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Eu(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Tr(n,e){return bt(n.prev,n,n.next)<0?bt(n,e,n.next)>=0&&bt(n,n.prev,e)>=0:bt(n,e,n.prev)<0||bt(n,n.next,e)<0}function Sx(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Au(n,e){let t=new Dl(n.i,n.x,n.y),i=new Dl(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Kh(n,e,t,i){let s=new Dl(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Er(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Dl(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function wx(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var fr=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];jh(e),Qh(i,e);let o=e.length;t.forEach(jh);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Qh(i,t[l]);let a=lx.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function jh(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Qh(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Zi=class n extends et{constructor(e=new Ei([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let h=e[a];o(h)}this.setAttribute("position",new Te(s,3)),this.setAttribute("uv",new Te(r,2)),this.computeVertexNormals();function o(a){let l=[],h=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Tx,v,b=!1,R,w,E,D;p&&(v=p.getSpacedPoints(c),b=!0,u=!1,R=p.computeFrenetFrames(c,!1),w=new L,E=new L,D=new L),u||(m=0,f=0,g=0,x=0);let _=a.extractPoints(h),y=_.shape,I=_.holes;if(!fr.isClockWise(y)){y=y.reverse();for(let U=0,he=I.length;U<he;U++){let Q=I[U];fr.isClockWise(Q)&&(I[U]=Q.reverse())}}let z=fr.triangulateShape(y,I),C=y;for(let U=0,he=I.length;U<he;U++){let Q=I[U];y=y.concat(Q)}function N(U,he,Q){return he||console.error("THREE.ExtrudeGeometry: vec does not exist"),U.clone().addScaledVector(he,Q)}let V=y.length,H=z.length;function W(U,he,Q){let le,j,Ae,ve=U.x-he.x,T=U.y-he.y,S=Q.x-U.x,k=Q.y-U.y,oe=ve*ve+T*T,J=ve*k-T*S;if(Math.abs(J)>Number.EPSILON){let ee=Math.sqrt(oe),Me=Math.sqrt(S*S+k*k),ue=he.x-T/ee,xe=he.y+ve/ee,Re=Q.x-k/Me,We=Q.y+S/Me,ae=((Re-ue)*k-(We-xe)*S)/(ve*k-T*S);le=ue+ve*ae-U.x,j=xe+T*ae-U.y;let it=le*le+j*j;if(it<=2)return new re(le,j);Ae=Math.sqrt(it/2)}else{let ee=!1;ve>Number.EPSILON?S>Number.EPSILON&&(ee=!0):ve<-Number.EPSILON?S<-Number.EPSILON&&(ee=!0):Math.sign(T)===Math.sign(k)&&(ee=!0),ee?(le=-T,j=ve,Ae=Math.sqrt(oe)):(le=ve,j=T,Ae=Math.sqrt(oe/2))}return new re(le/Ae,j/Ae)}let Z=[];for(let U=0,he=C.length,Q=he-1,le=U+1;U<he;U++,Q++,le++)Q===he&&(Q=0),le===he&&(le=0),Z[U]=W(C[U],C[Q],C[le]);let ne=[],ie,pe=Z.concat();for(let U=0,he=I.length;U<he;U++){let Q=I[U];ie=[];for(let le=0,j=Q.length,Ae=j-1,ve=le+1;le<j;le++,Ae++,ve++)Ae===j&&(Ae=0),ve===j&&(ve=0),ie[le]=W(Q[le],Q[Ae],Q[ve]);ne.push(ie),pe=pe.concat(ie)}for(let U=0;U<m;U++){let he=U/m,Q=f*Math.cos(he*Math.PI/2),le=g*Math.sin(he*Math.PI/2)+x;for(let j=0,Ae=C.length;j<Ae;j++){let ve=N(C[j],Z[j],le);se(ve.x,ve.y,-Q)}for(let j=0,Ae=I.length;j<Ae;j++){let ve=I[j];ie=ne[j];for(let T=0,S=ve.length;T<S;T++){let k=N(ve[T],ie[T],le);se(k.x,k.y,-Q)}}}let P=g+x;for(let U=0;U<V;U++){let he=u?N(y[U],pe[U],P):y[U];b?(E.copy(R.normals[0]).multiplyScalar(he.x),w.copy(R.binormals[0]).multiplyScalar(he.y),D.copy(v[0]).add(E).add(w),se(D.x,D.y,D.z)):se(he.x,he.y,0)}for(let U=1;U<=c;U++)for(let he=0;he<V;he++){let Q=u?N(y[he],pe[he],P):y[he];b?(E.copy(R.normals[U]).multiplyScalar(Q.x),w.copy(R.binormals[U]).multiplyScalar(Q.y),D.copy(v[U]).add(E).add(w),se(D.x,D.y,D.z)):se(Q.x,Q.y,d/c*U)}for(let U=m-1;U>=0;U--){let he=U/m,Q=f*Math.cos(he*Math.PI/2),le=g*Math.sin(he*Math.PI/2)+x;for(let j=0,Ae=C.length;j<Ae;j++){let ve=N(C[j],Z[j],le);se(ve.x,ve.y,d+Q)}for(let j=0,Ae=I.length;j<Ae;j++){let ve=I[j];ie=ne[j];for(let T=0,S=ve.length;T<S;T++){let k=N(ve[T],ie[T],le);b?se(k.x,k.y+v[c-1].y,v[c-1].x+Q):se(k.x,k.y,d+Q)}}}B(),K();function B(){let U=s.length/3;if(u){let he=0,Q=V*he;for(let le=0;le<H;le++){let j=z[le];_e(j[2]+Q,j[1]+Q,j[0]+Q)}he=c+m*2,Q=V*he;for(let le=0;le<H;le++){let j=z[le];_e(j[0]+Q,j[1]+Q,j[2]+Q)}}else{for(let he=0;he<H;he++){let Q=z[he];_e(Q[2],Q[1],Q[0])}for(let he=0;he<H;he++){let Q=z[he];_e(Q[0]+V*c,Q[1]+V*c,Q[2]+V*c)}}i.addGroup(U,s.length/3-U,0)}function K(){let U=s.length/3,he=0;te(C,he),he+=C.length;for(let Q=0,le=I.length;Q<le;Q++){let j=I[Q];te(j,he),he+=j.length}i.addGroup(U,s.length/3-U,1)}function te(U,he){let Q=U.length;for(;--Q>=0;){let le=Q,j=Q-1;j<0&&(j=U.length-1);for(let Ae=0,ve=c+m*2;Ae<ve;Ae++){let T=V*Ae,S=V*(Ae+1),k=he+le+T,oe=he+j+T,J=he+j+S,ee=he+le+S;Le(k,oe,J,ee)}}}function se(U,he,Q){l.push(U),l.push(he),l.push(Q)}function _e(U,he,Q){be(U),be(he),be(Q);let le=s.length/3,j=M.generateTopUV(i,s,le-3,le-2,le-1);Ie(j[0]),Ie(j[1]),Ie(j[2])}function Le(U,he,Q,le){be(U),be(he),be(le),be(he),be(Q),be(le);let j=s.length/3,Ae=M.generateSideWallUV(i,s,j-6,j-3,j-2,j-1);Ie(Ae[0]),Ie(Ae[1]),Ie(Ae[3]),Ie(Ae[1]),Ie(Ae[2]),Ie(Ae[3])}function be(U){s.push(l[U*3+0]),s.push(l[U*3+1]),s.push(l[U*3+2])}function Ie(U){r.push(U.x),r.push(U.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Ex(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Zo[s.type]().fromJSON(s)),new n(i,e.options)}},Tx={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],h=e[s*3],c=e[s*3+1];return[new re(r,o),new re(a,l),new re(h,c)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],h=e[i*3],c=e[i*3+1],d=e[i*3+2],u=e[s*3],f=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-c)<Math.abs(o-h)?[new re(o,1-l),new re(h,1-d),new re(u,1-g),new re(x,1-p)]:[new re(a,1-l),new re(c,1-d),new re(f,1-g),new re(m,1-p)]}};function Ex(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Vs=class n extends Il{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var hn=class n extends et{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),h=0,c=[],d=new L,u=new L,f=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let M=[],v=p/i,b=0;p===0&&o===0?b=.5/t:p===i&&l===Math.PI&&(b=-.5/t);for(let R=0;R<=t;R++){let w=R/t;d.x=-e*Math.cos(s+w*r)*Math.sin(o+v*a),d.y=e*Math.cos(o+v*a),d.z=e*Math.sin(s+w*r)*Math.sin(o+v*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(w+b,1-v),M.push(h++)}c.push(M)}for(let p=0;p<i;p++)for(let M=0;M<t;M++){let v=c[p][M+1],b=c[p][M],R=c[p+1][M],w=c[p+1][M+1];(p!==0||o>0)&&f.push(v,b,w),(p!==i-1||l<Math.PI)&&f.push(b,R,w)}this.setIndex(f),this.setAttribute("position",new Te(g,3)),this.setAttribute("normal",new Te(x,3)),this.setAttribute("uv",new Te(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ar=class n extends et{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],h=[],c=new L,d=new L,u=new L;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){let x=g/s*r,m=f/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(x),d.y=(e+t*Math.cos(m))*Math.sin(x),d.z=t*Math.sin(m),a.push(d.x,d.y,d.z),c.x=e*Math.cos(x),c.y=e*Math.sin(x),u.subVectors(d,c).normalize(),l.push(u.x,u.y,u.z),h.push(g/s),h.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,M=(s+1)*f+g;o.push(x,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new Te(a,3)),this.setAttribute("normal",new Te(l,3)),this.setAttribute("uv",new Te(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Hs=class n extends et{constructor(e=new zs(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,l=new L,h=new re,c=new L,d=[],u=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Te(d,3)),this.setAttribute("normal",new Te(u,3)),this.setAttribute("uv",new Te(f,2));function x(){for(let v=0;v<t;v++)m(v);m(r===!1?t:0),M(),p()}function m(v){c=e.getPointAt(v/t,c);let b=o.normals[v],R=o.binormals[v];for(let w=0;w<=s;w++){let E=w/s*Math.PI*2,D=Math.sin(E),_=-Math.cos(E);l.x=_*b.x+D*R.x,l.y=_*b.y+D*R.y,l.z=_*b.z+D*R.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=c.x+i*l.x,a.y=c.y+i*l.y,a.z=c.z+i*l.z,d.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=t;v++)for(let b=1;b<=s;b++){let R=(s+1)*(v-1)+(b-1),w=(s+1)*v+(b-1),E=(s+1)*v+b,D=(s+1)*(v-1)+b;g.push(R,w,D),g.push(w,E,D)}}function M(){for(let v=0;v<=t;v++)for(let b=0;b<=s;b++)h.x=v/t,h.y=b/s,f.push(h.x,h.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Zo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var st=class extends ri{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fu,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ai=class extends st{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new re(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function So(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ax(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ws=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ul=class extends Ws{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:th,endingEnd:th}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case nh:r=e,a=2*t-i;break;case ih:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case nh:o=e,l=2*i-t;break;case ih:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let h=(i-t)*.5,c=this.valueSize;this._weightPrev=h/(t-a),this._weightNext=h/(l-i),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,c=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),x=g*g,m=x*g,p=-u*m+2*u*x-u*g,M=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,v=(-1-f)*m+(1.5+f)*x+.5*g,b=f*m-f*x;for(let R=0;R!==a;++R)r[R]=p*o[c+R]+M*o[h+R]+v*o[l+R]+b*o[d+R];return r}},Nl=class extends Ws{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,c=(i-t)/(s-t),d=1-c;for(let u=0;u!==a;++u)r[u]=o[h+u]*d+o[l+u]*c;return r}},Fl=class extends Ws{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Un=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=So(t,this.TimeBufferType),this.values=So(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:So(e.times,Array),values:So(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ul(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case To:t=this.InterpolantFactoryMethodDiscrete;break;case Eo:t=this.InterpolantFactoryMethodLinear;break;case Aa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return To;case this.InterpolantFactoryMethodLinear:return Eo;case this.InterpolantFactoryMethodSmooth:return Aa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Ax(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Aa,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=e[a],c=e[a+1];if(h!==c&&(a!==1||h!==e[0]))if(s)l=!0;else{let d=a*i,u=d-i,f=d+i;for(let g=0;g!==i;++g){let x=t[d+g];if(x!==t[u+g]||x!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*i,u=o*i;for(let f=0;f!==i;++f)t[u+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,h=0;h!==i;++h)t[l+h]=t[a+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=Eo;var $i=class extends Un{};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=To;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Ol=class extends Un{};Ol.prototype.ValueTypeName="color";var Bl=class extends Un{};Bl.prototype.ValueTypeName="number";var zl=class extends Ws{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),h=e*a;for(let c=h+a;h!==c;h+=4)Vn.slerpFlat(r,0,o,h-a,o,h,l);return r}},Cr=class extends Un{InterpolantFactoryMethodLinear(e){return new zl(this.times,this.values,this.getValueSize(),e)}};Cr.prototype.ValueTypeName="quaternion";Cr.prototype.DefaultInterpolation=Eo;Cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends Un{};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=To;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var kl=class extends Un{};kl.prototype.ValueTypeName="vector";var Gl=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,d){return h.push(c,d),this},this.removeHandler=function(c){let d=h.indexOf(c);return d!==-1&&h.splice(d,2),this},this.getHandler=function(c){for(let d=0,u=h.length;d<u;d+=2){let f=h[d],g=h[d+1];if(f.global&&(f.lastIndex=0),f.test(c))return g}return null}}},Cx=new Gl,Vl=class{constructor(e){this.manager=e!==void 0?e:Cx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Vl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rr=class extends Nt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Ko=class extends Rr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ee(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},nl=new Oe,eu=new L,tu=new L,jo=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.map=null,this.mapPass=null,this.matrix=new Oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gr,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;eu.setFromMatrixPosition(e.matrixWorld),t.position.copy(eu),tu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tu),t.updateMatrixWorld(),nl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(nl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Hl=class extends jo{constructor(){super(new qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=Io*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Qo=class extends Rr{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Hl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Wl=class extends jo{constructor(){super(new Fs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xs=class extends Rr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new Wl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ea=class extends et{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var tc="\\[\\]\\.:\\/",Rx=new RegExp("["+tc+"]","g"),nc="[^"+tc+"]",Px="[^"+tc.replace("\\.","")+"]",Ix=/((?:WC+[\/:])*)/.source.replace("WC",nc),Lx=/(WCOD+)?/.source.replace("WCOD",Px),Dx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nc),Ux=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nc),Nx=new RegExp("^"+Ix+Lx+Dx+Ux+"$"),Fx=["material","materials","bones","map"],Xl=class{constructor(e,t,i){let s=i||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},_t=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Rx,"")}static parseTrackName(e){let t=Nx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Fx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===h){h=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[s];if(o===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=Xl;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tv=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Pr=new L;function bn(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Pr.copy(e),Pr[i]=0,Pr.normalize();let h=.5*o/(o+a),c=1-Pr.angleTo(n)/l;return Math.sign(Pr[t])===1?c*h:a/(o+a)+h+h*(1-c)}var Ki=class extends Dn{constructor(e=1,t=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new L,l=new L,h=new L(e,t,i).divideScalar(2).subScalar(r),c=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,f=c.length/6,g=new L,x=.5/s;for(let m=0,p=0;m<c.length;m+=3,p+=2)switch(a.fromArray(c,m),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),c[m+0]=h.x*Math.sign(a.x)+l.x*r,c[m+1]=h.y*Math.sign(a.y)+l.y*r,c[m+2]=h.z*Math.sign(a.z)+l.z*r,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/f)){case 0:g.set(1,0,0),u[p+0]=bn(g,l,"z","y",r,i),u[p+1]=1-bn(g,l,"y","z",r,t);break;case 1:g.set(-1,0,0),u[p+0]=1-bn(g,l,"z","y",r,i),u[p+1]=1-bn(g,l,"y","z",r,t);break;case 2:g.set(0,1,0),u[p+0]=1-bn(g,l,"x","z",r,e),u[p+1]=bn(g,l,"z","x",r,i);break;case 3:g.set(0,-1,0),u[p+0]=1-bn(g,l,"x","z",r,e),u[p+1]=1-bn(g,l,"z","x",r,i);break;case 4:g.set(0,0,1),u[p+0]=1-bn(g,l,"x","y",r,e),u[p+1]=1-bn(g,l,"y","x",r,t);break;case 5:g.set(0,0,-1),u[p+0]=bn(g,l,"x","y",r,e),u[p+1]=1-bn(g,l,"y","x",r,t);break}}};function Ir(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new et,h=0;for(let c=0;c<n.length;++c){let d=n[c],u=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,f,c),h+=f}}if(t){let c=0,d=[];for(let u=0;u<n.length;++u){let f=n[u].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+c);c+=n[u].attributes.position.count}l.setIndex(d)}for(let c in r){let d=Cu(r[c]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,d)}for(let c in o){let d=o[c][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let u=0;u<d;++u){let f=[];for(let x=0;x<o[c].length;++x)f.push(o[c][x][u]);let g=Cu(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(g)}}return l}function Cu(n){let e,t,i,s=-1,r=0;for(let h=0;h<n.length;++h){let c=n[h];if(c.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=c.gpuType),s!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.array.length}let o=new e(r),a=0;for(let h=0;h<n.length;++h)o.set(n[h].array,a),a+=n[h].array.length;let l=new Pt(o,t,i);return s!==void 0&&(l.gpuType=s),l}var $=(n,e,t)=>new L(n,e,t),Se=(n,e=0)=>{let t=Math.sin(n*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function Ox(){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d"),i=t.createImageData(256,256),s=[];for(let o=0;o<150;o++)s.push([Se(o,1)*256,Se(o,2)*256,226+Se(o,3)*13]);for(let o=0;o<256;o++)for(let a=0;a<256;a++){let l=1e9,h=0;for(let u of s){let f=Math.abs(u[0]-a),g=Math.abs(u[1]-o);f=Math.min(f,256-f),g=Math.min(g,256-g);let x=f*f+g*g;x<l&&(l=x,h=u[2])}let c=(o*256+a)*4,d=(Se(a,o)-.5)*12;i.data[c]=i.data[c+1]=i.data[c+2]=h+d,i.data[c+3]=255}t.putImageData(i,0,0);let r=new oi(e);return r.wrapS=r.wrapT=pr,r.repeat.set(4,4),r.anisotropy=8,r}function Ru(){let n=Ox();return{red:new ai({color:11867146,roughness:.34,metalness:.08,clearcoat:1,clearcoatRoughness:.07}),steel:new st({color:14080989,roughness:.48,metalness:.8,roughnessMap:n,side:ct}),bar:new st({color:13225937,roughness:.36,metalness:.9}),dark:new st({color:2303786,roughness:.58,metalness:.25}),grille:new st({color:3356989,roughness:.5,metalness:.45}),black:new st({color:723981,roughness:.5,metalness:.1}),rubber:new st({color:1513498,roughness:.93,metalness:0}),rim:new st({color:14015196,roughness:.34,metalness:.72}),blue:new st({color:1525670,roughness:.45,metalness:.2}),amber:new st({color:16751135,emissive:16747026,emissiveIntensity:.7,roughness:.3}),lens:new ai({color:329484,roughness:.04,metalness:.2,clearcoat:1,clearcoatRoughness:.02}),lamp:new st({color:16777215,emissive:16773592,emissiveIntensity:0,roughness:.3}),green:new st({color:1053970,emissive:9429866,emissiveIntensity:1.4}),white:new ai({color:15330540,roughness:.3,clearcoat:.6}),crate:new st({color:3112271,roughness:.6}),crate2:new st({color:14197050,roughness:.65}),brush:new st({color:4161446,roughness:.9}),film:new st({color:16777215,transparent:!0,opacity:.16,roughness:.25,side:ct,depthWrite:!1}),produce:new st({color:13195052,roughness:.55}),carbon:new ai({color:1776928,roughness:.42,metalness:.35,clearcoat:.6,clearcoatRoughness:.2}),shell:new ai({color:15856368,roughness:.26,clearcoat:.9,clearcoatRoughness:.12}),tank:new ai({color:15987951,roughness:.5,clearcoat:.3,emissive:9278088,emissiveIntensity:.16}),blade:new st({color:1711135,roughness:.5,metalness:.2,side:ct,transparent:!0}),blur:new ut({transparent:!0,depthWrite:!1,side:ct,uniforms:{a:{value:.3},c:{value:new Ee(2106410)}},vertexShader:"varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float a;uniform vec3 c;varying vec2 v;void main(){float r=length(v)*2.;gl_FragColor=vec4(c+smoothstep(.93,.98,r)*.35,a*(.45+.55*smoothstep(.1,.9,r))*smoothstep(1.,.985,r));}"}),tip:new st({color:14828314,roughness:.45}),ledR:new st({color:3145728,emissive:16722456,emissiveIntensity:3}),ledG:new st({color:12296,emissive:3538782,emissiveIntensity:2.4})}}var ce=(n,e,t,i)=>{let s=new He(n,e);return t&&s.position.copy(t),s.castShadow=s.receiveShadow=!0,i&&i.add(s),s},tt=(n,e,t,i=.012)=>new Ki(n,e,t,3,Math.min(i,n/2.01,e/2.01,t/2.01));function Bt(n,e,t,i,s,r,o=.006){let a=e.clone().sub(n),l=ce(tt(t,i,a.length(),o),s,n.clone().add(e).multiplyScalar(.5),r);return l.quaternion.setFromRotationMatrix(new Oe().lookAt(a,$(0,0,0),Math.abs(a.y)>a.length()*.99?$(0,0,1):$(0,1,0))),l}function Zt(n,e,t,i,s){let r=e.clone().sub(n),o=ce(new je(t,t,r.length(),18),i,n.clone().add(e).multiplyScalar(.5),s);return o.quaternion.setFromUnitVectors($(0,1,0),r.normalize()),o}function Lr(n,e,t,i){let s=n[1].clone().sub(n[0]).cross(n[3].clone().sub(n[0])).normalize().multiplyScalar(e),r=[],o=[],a=n.map(c=>c.clone().add(s)),l=(c,d,u,f)=>{for(let g of[c,d,u,c,u,f])r.push(g.x,g.y,g.z);o.push(0,0,1,0,1,1,0,0,1,1,0,1)};l(...n.slice().reverse()),l(...a);for(let c=0;c<4;c++){let d=(c+1)%4;l(n[c],n[d],a[d],a[c])}let h=new et;return h.setAttribute("position",new Te(r,3)),h.setAttribute("uv",new Te(o,2)),h.computeVertexNormals(),ce(h,t,null,i)}function ic(n,e,t,i,s){let r=new Ye,o=[],a=n*.57,l=e/2;[[a,-l*.72],[a+.012,-l*.9],[n*.78,-l],[n*.9,-l*.93],[n*.945,-l*.72],[n*.955,0],[n*.945,l*.72],[n*.9,l*.93],[n*.78,l],[a+.012,l*.9],[a,l*.72]].forEach(u=>o.push(new re(u[0],u[1])));let h=new Gs(new ks(o).getPoints(44),64);h.rotateZ(Math.PI/2),ce(h,t.rubber,null,r);let c=[],d=15;for(let u=0;u<d;u++)for(let f of[-1,1]){let g=new Ki(e*.62,n*.13,n*.105,1,.008),x=new Oe,m=(u+(f>0?.5:0))/d*Math.PI*2;x.makeRotationX(m).multiply(new Oe().makeTranslation(f*e*.235,n*.955,0)).multiply(new Oe().makeRotationY(f*.62)).multiply(new Oe().makeRotationZ(-f*.16)),g.applyMatrix4(x),c.push(g);let p=new Ki(e*.1,n*.17,n*.1,1,.006);p.applyMatrix4(new Oe().makeRotationX(m+f*0+.085*1).multiply(new Oe().makeTranslation(f*e*.475,n*.88,0))),c.push(p)}ce(Ir(c),t.rubber,null,r);for(let u of[-1,1]){let f=[[0,.25],[n*.13,.25],[n*.15,.34],[n*.3,.36],[n*.33,.3],[n*.42,.28],[n*.46,.5],[n*.55,.62],[n*.585,.8],[n*.6,.8]].map(p=>new re(p[0],p[1]*e*.5)),g=new Gs(f,48);g.rotateZ(-Math.PI/2*u);let x=ce(g,i,null,r);x.material=i,x.material.side=ct;for(let p=0;p<5;p++){let M=ce(new je(n*.035,n*.035,.012,6),t.bar,$(u*e*.19,Math.cos(p*1.2566)*n*.225,Math.sin(p*1.2566)*n*.225),r);M.rotation.z=Math.PI/2}let m=ce(new je(n*.1,n*.12,e*.12,24),t.bar,$(u*e*.17,0,0),r);m.rotation.z=Math.PI/2}return s.add(r),r}function Pu(n){let e=new Ye,t=[],i=.3,s=new Ei,r=.385,o=(C,N)=>[C,N];s.moveTo(...o(1.085,.555)),s.lineTo(...o(.93,.66)),s.lineTo(...o(.44,.705)),s.lineTo(...o(-.865,.675)),s.lineTo(...o(-.885,.575)),s.lineTo(...o(-.8,.55)),s.absarc(-.633,.3,.352,2.1,.78,!0),s.lineTo(...o(-.33,.335)),s.lineTo(...o(.24,.335)),s.lineTo(...o(.3,.42)),s.absarc(.633,.3,.352,2.75,.62,!0),s.lineTo(...o(1.02,.37)),s.closePath();let a=new Zi(s,{depth:r*2-.03,bevelEnabled:!0,bevelThickness:.015,bevelSize:.014,bevelSegments:4,curveSegments:28});a.translate(0,0,-r+.015),a.rotateY(-Math.PI/2),ce(a,n.red,null,e);for(let C of[-1,1]){let N=ce(tt(.012,.13,.44,.01),n.red,$(C*(r+.012),.485,-.02),e);N.material=n.red,ce(tt(.008,.02,.1,.004),n.dark,$(C*(r+.019),.52,.1),e)}let l=new Ye;l.position.set(0,.452,1.066),l.rotation.x=.19,e.add(l),ce(tt(.63,.235,.03,.014),n.grille,null,l);for(let C=0;C<6;C++)ce(tt(.024,.125,.012,.01),n.black,$(-.235+C*.094,-.022,.0145),l);ce(tt(.14,.024,.012,.011),n.black,$(0,.078,.014),l),ce(tt(.11,.011,.01,.005),n.lamp,$(0,.078,.018),l);for(let C of[-1,1]){let N=ce(tt(.075,.235,.05,.02),n.red,$(C*.345,0,-.016),l);N.rotation.y=C*.45;for(let V of[-.09,.09]){let H=ce(new je(.008,.008,.01,10),n.bar,$(C*.295,V,.016),l);H.rotation.x=Math.PI/2}}ce(tt(.5,.15,.62,.02),n.blue,$(0,.33,-.02),e),ce(tt(.42,.12,1.5,.02),n.dark,$(0,.4,0),e);for(let C of[.633,-.633]){let N=ce(new je(.035,.035,.72,16),n.dark,$(0,i,C),e);N.rotation.z=Math.PI/2;for(let V of[-1,1]){let H=ic(i,.19,n,n.rim,e);H.position.set(V*.395,i,C),t.push(H)}}let h=new Ye;h.position.set(0,.735,.9),e.add(h),ce(tt(.15,.1,.13,.014),n.dark,$(0,0,0),h),ce(tt(.17,.014,.17,.006),n.dark,$(0,.055,.016),h),ce(tt(.05,.04,.06,.01),n.dark,$(0,-.055,0),h);let c=ce(new Ar(.031,.006,12,36),n.bar,$(0,0,.067),h),d=ce(new hn(.029,28,18,0,6.3,0,1.25),n.lens,$(0,0,.052),h);d.rotation.x=Math.PI/2,ce(new hn(.0045,10,8),n.green,$(.052,.03,.067),h);let u=[];for(let C of[-.285,.285]){let N=new Ye;N.position.set(C,.69,.865),e.add(N),ce(new je(.043,.05,.03,24),n.black,$(0,.01,0),N),ce(new je(.036,.038,.05,24),n.amber,$(0,.05,0),N),ce(new je(.0375,.0375,.012,24),n.black,$(0,.05,0),N),ce(new je(.03,.038,.032,24),n.black,$(0,.091,0),N),u.push(N)}let f=new Ye;f.position.set(0,.7,-.87),e.add(f);let g=0,x=.455,m=.4,p=1.31,M=1.325,v=0,b=-.235,R=.49,w=C=>$(C*m,g,p),E=C=>$(C*(m+.012),x,M),D=C=>$(C*(m+.012),R,b),_=C=>$(C*m,g,v),y=.006;Lr([w(-1),w(1),E(1),E(-1)],y,n.steel,f),Lr([_(1),_(-1),D(-1),D(1)],y,n.steel,f),Lr([w(1),_(1),D(1),E(1)],y,n.steel,f),Lr([_(-1),w(-1),E(-1),D(-1)],y,n.steel,f),Lr([_(-1),_(1),w(1),w(-1)],y,n.steel,f);let I=.034;for(let C of[-1,1]){Bt(w(C),E(C),I,I,n.bar,f),Bt(_(C),D(C),I,I,n.bar,f),Bt(E(C),D(C),I,I,n.bar,f),Bt(w(C),_(C),I*.9,I*.9,n.bar,f);let N=w(C).lerp(_(C),.47),V=E(C).lerp(D(C),.41);Bt(N,V,I*.9,I*.9,n.bar,f);for(let H of[w(C),E(C),_(C),D(C)])for(let W of[0,1]){let Z=ce(new je(.005,.005,.006,8),n.dark,H.clone().add($(C*.019,(H.y>.2?-.03:.03)*(1+W),W?-.01:.01)),f);Z.rotation.z=Math.PI/2}}Bt(E(-1),E(1),I,I,n.bar,f),Bt(D(-1),D(1),I,I,n.bar,f),Bt(w(-1),w(1),I*.9,I*.9,n.bar,f),Bt(_(-1),_(1),I*.9,I*.9,n.bar,f);let F=new Ye;F.position.set(0,.705,-.2),e.add(F),ce(tt(.8,.03,1.34,.01),n.grille,null,F);for(let C=0;C<6;C++)ce(tt(.74,.008,.02,.003),n.dark,$(0,.018,-.55+C*.22),F);Bt($(0,.56,-.82),$(0,.56,-1.14),.07,.06,n.bar,e);let z=ce(new hn(.045,20,14),n.dark,$(0,.56,-1.16),e);return{g:e,wheels:t,bed:f,deck:F,beacons:u,cam:h}}function Iu(n){let e={},t=i=>e[i]={g:new Ye,spin:[],arms:[]};{let i=t("weeder"),s=i.g,r=-2.34;Bt($(0,.56,-1.16),$(0,.56,-1.75),.06,.055,n.bar,s),Bt($(-.3,.5,-1.72),$(.3,.5,-1.72),.06,.06,n.bar,s);for(let h of[-1,1])Bt($(h*.3,.5,-1.7),$(h*.3,.46,-2.2),.05,.05,n.dark,s);ce(tt(.46,.2,.9,.03),n.dark,$(0,.5,-2.16),s);for(let h of[-1,1]){let c=new Ei;c.moveTo(-.32,0),c.lineTo(-.32,.2),c.quadraticCurveTo(-.3,.3,-.16,.33),c.lineTo(.26,.36),c.quadraticCurveTo(.4,.35,.42,.2),c.lineTo(.42,0),c.closePath();let d=new Zi(c,{depth:.2,bevelEnabled:!0,bevelThickness:.025,bevelSize:.025,bevelSegments:5,curveSegments:14});d.rotateY(-Math.PI/2);let u=ce(d,n.red,$(h*.245+.1,.56,-2.2),s)}ce(tt(.2,.5,.62,.03),n.dark,$(0,.78,-2.2),s),ce(tt(.16,.46,.2,.016),n.grille,$(0,1.04,-2.42),s),ce(tt(.18,.15,.18,.012),n.dark,$(0,1.28,-2.42),s);let o=ce(new hn(.034,20,14),n.lens,$(0,1.28,-2.505),s);ce(new hn(.007,8,8),n.green,$(.05,1.32,-2.512),s);for(let h of[-1,1]){let c=ic(.3,.17,n,n.dark,s);c.position.set(h*.5,.3,r),i.spin.push(c)}let a=new Ei;a.moveTo(-.3,0),a.lineTo(-.22,.28),a.lineTo(.22,.24),a.lineTo(.26,0),a.closePath();let l=new Zi(a,{depth:.86,bevelEnabled:!0,bevelThickness:.015,bevelSize:.015,bevelSegments:3});l.rotateY(Math.PI/2),ce(l,n.grille,$(-.43,.42,-2.86),s),ce(new je(.022,.022,.05,16),n.amber,$(.3,.73,-2.8),s);for(let h of[-1,1]){Zt($(h*.42,.46,-2.62),$(h*.7,.44,-2.9),.026,n.dark,s),Zt($(h*.7,.44,-2.88),$(h*.7,.44,-3.5),.026,n.dark,s),Zt($(h*.7,.46,-3.46),$(h*.7,.2,-3.52),.018,n.dark,s);let c=new Ye,d=ce(new Ar(.105,.04,14,36),n.rubber,null,c);d.rotation.y=Math.PI/2;let u=ce(new je(.07,.07,.04,20),n.bar,null,c);u.rotation.z=Math.PI/2,c.position.set(h*.7,.145,-3.52),s.add(c),i.spin.push(c)}Zt($(-.72,.44,-3.1),$(.72,.44,-3.1),.024,n.dark,s),Zt($(-.72,.44,-3.4),$(.72,.44,-3.4),.02,n.dark,s);for(let h=0;h<7;h++){let c=-.54+h*.18;Bt($(c,.45,-3.1),$(c,.2,-3.16),.03,.02,n.red,s);let d=ce(new Jo(.03,.1,4),n.bar,$(c,.13,-3.17),s);d.rotation.x=Math.PI}}{let i=t("bed");i.fruit=[];let s=new hn(.06,18,14);for(let r=0;r<90;r++){let o=ce(s,r%5?n.produce:n.crate,$((Se(r,1)-.5)*.66,.05+Se(r,2)*.36+.02,.12+Se(r,3)*1.1));o.scale.setScalar(.85+Se(r,4)*.5),i.fruit.push(o)}}{let i=t("arms"),s=i.g,r=(o,a,l)=>{let h=new Ye;h.position.set(o,.72,a),s.add(h),ce(new je(.1,.12,.08,32),n.dark,$(0,.04,0),h);let c=new Ye;c.position.y=.08,h.add(c),ce(new je(.075,.085,.13,32),n.white,$(0,.065,0),c);let d=(m,p,M,v)=>{let b=new Ye;b.position.y=p,m.add(b);let R=ce(new je(v*1.35,v*1.35,v*3,28),n.dark,null,b);return R.rotation.z=Math.PI/2,ce(new $o(v,M-v,8,24),n.white,$(0,M/2,0),b),b},u=d(c,.17,.5,.05),f=d(u,.5,.44,.04),g=new Ye;g.position.y=.44,f.add(g);let x=ce(new je(.05,.05,.11,24),n.dark,null,g);x.rotation.z=Math.PI/2,ce(new je(.03,.034,.1,20),n.red,$(0,.08,0),g);for(let m of[-1,1])Bt($(m*.028,.12,0),$(m*.04,.19,0),.014,.02,n.dark,g),Bt($(m*.04,.19,0),$(m*.016,.25,0),.012,.018,n.bar,g);i.arms.push({j0:c,j1:u,j2:f,j3:g,side:l})};r(.16,.18,1),r(-.16,-.52,-1),ce(tt(.26,.3,.2,.03),n.dark,$(0,.88,-.14),s)}{let i=t("load"),s=i.g;for(let r=0;r<3;r++)for(let o=0;o<3;o++){if(r===2&&o===2)continue;let a=new Ye;a.position.set((Se(r,o)-.5)*.03,.72+r*.29+.14,.2-o*.42),s.add(a);let l=(r+o)%2?n.crate:n.crate2;ce(tt(.66,.26,.39,.02),l,null,a);for(let h of[-1,1])ce(tt(.68,.03,.41,.01),l,$(0,h*.115,0),a),ce(tt(.2,.045,.012,.01),n.black,$(0,.03,h*.196),a);for(let h of[-1,1])ce(tt(.012,.045,.14,.01),n.black,$(h*.332,.03,0),a)}}{let i=t("clean"),s=i.g;Bt($(0,.56,-1.16),$(0,.5,-1.7),.06,.055,n.bar,s),ce(tt(1.02,.46,.78,.07),n.red,$(0,.62,-2.06),s),ce(tt(1.06,.16,.84,.04),n.dark,$(0,.33,-2.06),s),ce(tt(.5,.02,.34,.01),n.dark,$(0,.86,-2.02),s),ce(new je(.05,.06,.05,20),n.amber,$(.36,.88,-1.8),s);for(let l of[-1,1]){let h=ic(.2,.12,n,n.rim,s);h.position.set(l*.48,.2,-1.86),i.spin.push(h)}let r=[];for(let l=0;l<420;l++){let h=new Dn(.008,.13,.008);h.applyMatrix4(new Oe().makeRotationX(l*2.399).multiply(new Oe().makeTranslation((l/420-.5)*1.2,.12,0))),r.push(h)}let o=new Ye;ce(Ir(r),n.brush,null,o);let a=ce(new je(.075,.075,1.22,24),n.dark,null,o);a.rotation.z=Math.PI/2,o.position.set(0,.19,-2.66),s.add(o),i.brush=o;for(let l of[-1,1])Bt($(l*.56,.4,-2.3),$(l*.63,.2,-2.66),.04,.06,n.dark,s);ce(tt(1.24,.03,.34,.012),n.red,$(0,.37,-2.64),s)}return e}function Lu(n){let e=new Ye,t=[],i=[],s=[],r=[],o=.76,a=(c,d,u)=>{let f=new Ye;return e.add(f),t.push({o:f,v:$(c,d,u)}),f},l=(c,d,u=.02)=>{let f=new Ei;for(let x=0;x<12;x++){let m=Math.floor(x/2)*Math.PI/3+(x%2?.3:-.3)+Math.PI/6+Math.PI/6,p=Math.cos(m)*c,M=Math.sin(m)*c;x?f.lineTo(p,M):f.moveTo(p,M)}f.closePath();let g=new Zi(f,{depth:d,bevelEnabled:!0,bevelThickness:u,bevelSize:u,bevelSegments:4});return g.rotateX(-Math.PI/2),g};{let c=a(0,0,0);ce(l(.23,.05,.008),n.dark,$(0,-.03,0),c),ce(l(.2,.012,.004),n.carbon,$(0,-.06,0),c),ce(tt(.17,.07,.1,.014),n.black,$(0,-.055,.2),c);for(let d of[-.04,.04])ce(new hn(.013,14,10),n.green,$(d,-.05,.251),c)}{let c=a(0,.42,0),d=.2,u=.235,f=.12,g=(R,w)=>f*Math.pow(Math.max(0,1-Math.pow(Math.abs(R/d),2.7)-Math.pow(Math.abs(w/u),2.7)),.52),x=72,m=22,p=[],M=[];for(let R=0;R<=m;R++)for(let w=0;w<=x;w++){let E=w/x*Math.PI*2,D=Math.cos(E),_=Math.sin(E),y=Math.sin(R/m*Math.PI/2),I=y/Math.pow(Math.pow(Math.abs(D),2.7)+Math.pow(Math.abs(_),2.7),1/2.7),F=D*I*d,z=_*I*u;if(p.push(F,R===m?-.012:g(F*.9995,z*.9995),z),R<m&&w<x){let C=R*(x+1)+w;M.push(C,C+1,C+x+1,C+1,C+x+2,C+x+1)}}let v=new et;v.setAttribute("position",new Te(p,3)),v.setIndex(M),v.computeVertexNormals();let b=ce(v,n.shell,$(0,.035,0),c);b.material.side=ct;for(let[R,w]of[[-.034,-.012],[.012,.034]]){let E=[],D=[];for(let I=0;I<=40;I++){let F=(I/40*2-1)*u*.93;for(let z of[R,w])E.push(z,g(z,F)+.0016,F);if(I<40){let z=I*2;D.push(z,z+2,z+1,z+1,z+2,z+3)}}let y=new et;y.setAttribute("position",new Te(E,3)),y.setIndex(D),y.computeVertexNormals(),ce(y,n.red,$(0,.035,0),c)}Zt($(-.15,.02,-.15),$(-.15,.2,-.15),.007,n.black,c),ce(new je(.036,.042,.02,28),n.shell,$(-.15,.205,-.15),c)}for(let c=0;c<6;c++){let d=c*Math.PI/3+Math.PI/6,u=Math.cos(d),f=Math.sin(d),g=(w,E)=>$(u*w,E,f*w),x=a(u*.34,.02,f*.34);Zt(g(.2,0),g(o,0),.0165,n.carbon,x),Zt(g(.2,0),g(.3,0),.027,n.black,x),Zt(g(.34,0),g(.4,0),.026,n.black,x),Zt(g(.355,0),g(.365,0),.0275,n.red,x),Zt(g(o-.09,0),g(o+.01,0),.024,n.black,x);let m=new Ye;m.position.copy(g(o,0)),x.add(m),ce(new je(.044,.04,.05,28),n.black,$(0,.005,0),m),ce(new je(.0455,.0455,.008,28),n.red,$(0,.036,0),m),ce(new je(.043,.0445,.026,28),n.dark,$(0,.053,0),m),ce(new je(.0455,.0455,.005,28),n.red,$(0,.0685,0),m);let p=f>.3||Math.abs(f)<.1&&0,M=p?n.ledR:n.ledG,v=ce(tt(.022,.018,.012,.004),M,$(u*.047,.004,f*.047),m);v.rotation.y=-d+Math.PI/2,s.push({m,front:p});let b=new Ye;b.position.set(0,.088,0),m.add(b),ce(new je(.018,.018,.02,16),n.black,null,b);for(let w of[0,Math.PI]){let E=new Yt(.335,.05,14,2),D=E.attributes.position;for(let y=0;y<D.count;y++){let I=D.getX(y)/.335+.5,F=D.getY(y)*(.5+1.1*Math.sin(Math.PI*Math.min(.94,.12+I*.8))),z=.42-I*.3;D.setXYZ(y,.012+I*.325,F*Math.sin(z)*1.2+I*I*.012,F*Math.cos(z))}E.computeVertexNormals();let _=ce(E,n.blade,null,b);_.rotation.y=w}let R=new He(new Ti(.335,48),n.blur);R.rotation.x=-Math.PI/2,R.position.set(0,.09,0),m.add(R),i.push({o:b,d:c%2?1:-1}),Math.abs(f)>.3&&(Zt(g(o,-.02),g(o,-.215),.0085,n.black,x),ce(new je(.015,.015,.03,14),n.black,g(o,-.2),x),ce(new je(.018,.012,.036,14),n.tip,g(o,-.236),x),r.push(g(o,-.26)))}{let c=a(0,-.1,0);for(let d of[-1,1]){for(let u of[-.11,.11])Zt($(d*.15,-.05,u),$(d*.29,-.5,u*1.5),.0125,n.black,c),Zt($(d*.19,-.165,u*1.14),$(d*.2,-.2,u*1.17),.019,n.dark,c);Zt($(d*.295,-.505,-.33),$(d*.295,-.505,.33),.0135,n.carbon,c);for(let u of[-1,1])Zt($(d*.295,-.505,u*.2),$(d*.295,-.505,u*.37),.021,n.rubber,c)}}{let c=a(0,-.52,0),d=new Ki(.33,.2,.44,6,.05),u=d.attributes.position;for(let f=0;f<u.count;f++){let g=u.getY(f),x=(g+.1)/.2,m=u.getZ(f);u.setX(f,u.getX(f)*(.74+x*.3)*(1-.05*Math.max(0,Math.sin(m*30)))),u.setZ(f,m*(.86+x*.14))}d.computeVertexNormals(),ce(d,n.tank,$(0,-.25,0),c),ce(new je(.06,.06,.03,32),n.black,$(0,-.142,-.12),c);for(let f of[-.02,.1])ce(tt(.345,.204,.02,.03),n.black,$(0,-.249,f),c);ce(tt(.1,.07,.07,.012),n.dark,$(0,-.36,.05),c)}{let c=a(0,.18,-.5);ce(tt(.16,.1,.2,.014),n.dark,$(0,-.105,-.03),c),ce(tt(.164,.02,.204,.006),n.red,$(0,-.085,-.03),c),Zt($(.03,-.08,-.13),$(.05,-.05,-.17),.006,n.red,c)}{let c=a(0,-.12,.5);Zt($(-.09,-.3,.28),$(.09,-.3,.28),.045,n.black,c),Bt($(0,-.2,.2),$(0,-.29,.27),.04,.03,n.dark,c),ce(tt(.07,.05,.05,.01),n.dark,$(0,-.2,.235),c);let d=ce(new hn(.018,20,14),n.lens,$(0,-.2,.257),c)}return{g:e,parts:t,props:i,leds:s,nozzles:r,setEx:c=>{for(let d of t)d.o.position.copy(d.v).multiplyScalar(c)}}}var Ai=1.22,Sn=58.56,xt={uT:{value:0},uTravel:{value:0},uKeep:{value:1},uScan:{value:0},uEye:{value:new L(0,.75,1.1)},uFloor:{value:0},uSee:{value:0},uRow:{value:0},uWeed:{value:0},uLow:{value:0},uWash:{value:new L(0,0,0)},uGrow:{value:1},uBack:{value:0}},Du=`uniform float uT,uTravel,uKeep,uScan,uFloor,uSee,uRow,uWeed,uLow,uGrow,uBack;uniform vec3 uEye,uWash;
#define ROW ${Ai}
#define LEN ${Sn}

float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float ridge(vec2 p){return (cos(6.2832*(p.x-ROW*.5)/ROW)*.055+(ns(p*3.1)-.5)*.05+(ns(p*9.)-.5)*.022)*(1.-uFloor);}
`,Bx=(n,e="1.")=>`#include <fog_fragment>
 if(uScan>.001){float sd=distance(vW,uEye);float m=smoothstep(uScan,uScan-.25,sd);vec3 vc=${n};vc*=exp(-sd*.032);gl_FragColor.rgb=mix(gl_FragColor.rgb,vc,m);float bd=exp(-abs(sd-uScan)*3.2)*step(uScan,44.);gl_FragColor.rgb+=bd*vec3(.42,.75,.38);
 float pu=fract(uT*.16)*26.;gl_FragColor.rgb+=m*exp(-abs(sd-pu)*2.6)*vec3(.10,.22,.10)*smoothstep(26.,16.,pu);}`;function Dr(n,e,t,i){return n.onBeforeCompile=s=>{Object.assign(s.uniforms,xt),s.vertexShader=Du+`varying vec3 vW;varying vec4 vA;
`+(e.head||"")+s.vertexShader;for(let r in e)r!=="head"&&(s.vertexShader=s.vertexShader.replace(`#include <${r}>`,e[r]));e.project_vertex||(s.vertexShader=s.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>

#ifdef USE_INSTANCING
vW=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
#else
vW=(modelMatrix*vec4(transformed,1.)).xyz;
#endif
`)),s.fragmentShader=Du+`varying vec3 vW;varying vec4 vA;
`+s.fragmentShader;for(let r in t)s.fragmentShader=s.fragmentShader.replace(`#include <${r}>`,t[r]);i&&(s.fragmentShader=s.fragmentShader.replace("#include <fog_fragment>",Bx(i)))},n.customProgramCacheKey=()=>JSON.stringify([e,t,i]),n}function Uu(n,e,t,i,s){let r=[],o=[],a=[],l=[],h=0,c=6;for(let u=0;u<n;u++){let f=u*2.399+Se(u,s)*.6,g=e*(.62+Se(u,s+1)*.5),x=i*(.35+Se(u,s+2)*.9)*(u<3?.35:1),m=Math.cos(f),p=Math.sin(f),M=(Se(u,s+3)-.5)*.5;for(let v=0;v<=c;v++){let b=v/c,R=x*g*(b*.35+b*b*.95),w=g*(b*1.18-b*b*(.28+x*.55)),E=t*Math.sin(Math.PI*Math.min(.96,.16+b*.84))*(b>.98?.05:1)*(1-b*.35),D=Math.cos(f+Math.PI/2+M*b),_=Math.sin(f+Math.PI/2+M*b);for(let y of[-1,0,1])r.push(m*R+D*E*y,w-(y?0:E*.42),p*R+_*E*y),o.push(-m*.5+D*y*.55,.8,-p*.5+_*y*.55),a.push(b,u/n);if(v<c){let y=h+v*3;l.push(y,y+1,y+3,y+1,y+4,y+3,y+1,y+2,y+4,y+2,y+5,y+4)}}h+=(c+1)*3}let d=new et;return d.setAttribute("position",new Te(r,3)),d.setAttribute("normal",new Te(o,3)),d.setAttribute("aH",new Te(a,2)),d.setIndex(l),d}function zx(){let n=[],e=[],t=[],i=[],s=0;for(let o=0;o<13;o++){let a=o*2.399,l=.035+o*.0085,h=.12-o*.006,c=.062,d=Math.cos(a),u=Math.sin(a),f=(g,x,m)=>{n.push(d*(l+g*c*1.5)-u*x*c,h+m,u*(l+g*c*1.5)+d*x*c),e.push(d*.25,.95,u*.25),t.push(.75,o/13)};f(-.5,0,-.02),f(0,-.55,.012),f(0,.55,.012),f(.45,-.42,.006),f(.45,.42,.006),f(.9,0,-.02),i.push(s,s+2,s+1,s+1,s+2,s+4,s+1,s+4,s+3,s+3,s+4,s+5),s+=6}let r=new et;return r.setAttribute("position",new Te(n,3)),r.setAttribute("normal",new Te(e,3)),r.setAttribute("aH",new Te(t,2)),r.setIndex(i),r}function sc(n,e,t,i){let s=new ea;s.index=n.index;for(let c in n.attributes)s.setAttribute(c,n.attributes[c]);s.setAttribute("iP",new Xi(new Float32Array(e),4)),s.instanceCount=e.length/4;let r=`float iz=mod(iP.y-uTravel+LEN*.5,LEN)-LEN*.5;float id=h1(iP.xz*7.3);vec2 xz=vec2(iP.x,iz);float ew=ns(xz*.7)*2.2-1.1;float lim=LEN*.5*uKeep;float alive=uKeep>.995?1.:smoothstep(lim+.5+ew*.4,lim-.5+ew*.4,max(abs(iP.x),abs(iz)));
   float path=uLow*(1.-smoothstep(.0,.5,abs(iP.x)));alive*=(1.-uFloor)*(1.-path)*smoothstep(.75,1.7,distance(cameraPosition,vec3(xz.x,.15,xz.y)));float sc=iP.w*alive*uGrow;float cr=cos(iP.z),sr=sin(iP.z);mat3 R=mat3(cr,0.,sr,0.,1.,0.,-sr,0.,cr);`,o="vec3 transformed=R*position*sc;float sw=sin(uT*1.7+iP.x*.9+iz*.5)+.6*sin(uT*3.1+iP.x*2.+iz*1.3);transformed.x+=sw*.035*aH.x*aH.x*sc;transformed.z+=sw*.02*aH.x*aH.x*sc;vec2 dw=xz-uWash.xy;float wl=length(dw)+.001;float wf=uWash.z*exp(-wl*wl*.42)*aH.x*aH.x*sc*(.8+.35*sin(uT*17.+wl*9.+iP.x*5.));transformed.xz+=dw/wl*wf*.26;transformed.y-=wf*.13;transformed+=vec3(iP.x,ridge(vec2(iP.x,iz+uTravel))-.005,iz);vA=vec4(aH,id,alive);",a=`attribute vec4 iP;attribute vec2 aH;
`,l=Dr(new st({color:16777215,roughness:.62,side:ct}),{head:a,beginnormal_vertex:r+"vec3 objectNormal=normalize(R*normal);",begin_vertex:o},{color_fragment:t?`#include <color_fragment>
diffuseColor.rgb=mix(vec3(.05,.14,.035),vec3(.14,.30,.08),vA.y);`:`#include <color_fragment>
vec3 ca=mix(vec3(.035,.075,.018),vec3(.135,.30,.05),vA.x);ca=mix(ca,vec3(.34,.42,.11),smoothstep(.7,1.,vA.x)*.5);ca*=.78+vA.z*.5;diffuseColor.rgb=ca;`,emissivemap_fragment:`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*.16*vA.x+vec3(.36,.42,.045)*uBack*vA.x*vA.x*(.5+.7*vA.z);`},t?"mix(vec3(.10,.26,.14),vec3(1.,.66,.16),uWeed)*(.75+.35*vA.y)":"mix(vec3(.06,.24,.13),vec3(.74,1.,.62),max(vA.x,0.)*sqrt(max(vA.x,0.)))*(.8+.5*vA.z)*mix(1.,.5,uWeed)"),h=new He(s,l);return h.frustumCulled=!1,h.receiveShadow=!0,h.castShadow=i,h.customDepthMaterial=Dr(new xr({depthPacking:Jl,side:ct}),{head:a,begin_vertex:r+o},{},null),h}function Nu(n){let e=new Ye,t=[],i=[],s=[],r=n?.6:.46,o=Math.floor(Sn/Ai);for(let x=0;x<o;x++)for(let m=0;m<Sn;m+=r){let p=x*1e3+m*10,M=(x-o/2+.5)*Ai;(Se(p,5)<.5?t:i).push(M+(Se(p,1)-.5)*.09,m+(Se(p,2)-.5)*.14,Se(p,3)*6.28,.8+Se(p,4)*.5)}for(let x=0;x<(n?260:520);x++){let m=Math.floor(Se(x,61)*o);s.push((m-o/2)*Ai+(Se(x,62)-.5)*.62+(Math.abs(m-o/2)<.5?.34:0),Se(x,63)*Sn,Se(x,64)*6.28,.9+Se(x,65)*.8)}e.add(sc(Uu(n?7:11,.37,.0105,1.05,3),t,!1,!n),sc(Uu(n?7:10,.33,.0112,1.3,40),i,!1,!n),sc(zx(),s,!0,!n));let a=new Yt(64,64,n?320:640,n?60:120);a.rotateX(-Math.PI/2);let l=`vec2 q=vec2(vW.x,vW.z+uTravel);float n=ns(q*2.2)*.5+ns(q*7.)*.3+ns(q*23.)*.35+ns(q*61.)*.28;vec3 so=mix(vec3(.052,.031,.019),vec3(.185,.118,.074),n*.78);float ry=cos(6.2832*(vW.x-ROW*.5)/ROW);so*=.84+.2*ry;
   float tr=smoothstep(.12,.06,abs(abs(vW.x)-.395))*step(vW.z,.2)*(1.-uFloor);float tc=step(.5,fract(q.y*7.+abs(abs(vW.x)-.395)*9.));so*=1.-tr*(.24+.22*tc);
   float ed=max(abs(vW.x),abs(vW.z));float lim=LEN*.5*uKeep;so=mix(so,so*vec3(1.18,1.1,1.02)+.012,step(lim,ed));
   vec3 fl=vec3(.30,.31,.31)*(.93+.1*ns(q*1.3)+.05*ns(q*40.));vec2 jt=abs(fract(vW.xz/2.6+.5)-.5)*2.6;fl*=1.-.4*smoothstep(.014,.006,min(jt.x,jt.y));float st=smoothstep(.06,.05,abs(abs(vW.x)-1.25));fl=mix(fl,vec3(.78,.52,.06),st*.85);float dc=length(vW-cameraPosition);float rm=abs(fract(vW.x/ROW)-.5)*ROW;float gk=smoothstep(.34,.1,rm)*(.75+.5*ns(q*2.6))*smoothstep(11.,34.,dc)*step(ed,lim+(ns(q*.7)*2.2-1.1)*.4);so=mix(so,vec3(.075,.165,.028)*(.8+.5*ns(q*.35)),clamp(gk,0.,1.)*.92);so=mix(so,fl,uFloor);`,h=new He(a,Dr(new st({roughness:.96}),{beginnormal_vertex:"vec2 q0=vec2(position.x,position.z+uTravel);float e0=.05;float hh=ridge(q0);vec3 objectNormal=normalize(vec3(hh-ridge(q0+vec2(e0,0.)),e0,hh-ridge(q0+vec2(0.,e0))));",begin_vertex:"vec3 transformed=position;transformed.y+=hh;vA=vec4(hh,0.,0.,0.);"},{color_fragment:`#include <color_fragment>
${l}
diffuseColor.rgb=so;`,roughnessmap_fragment:"float roughnessFactor=mix(.97,.42,uFloor);",normal_fragment_maps:"{vec2 q=vec2(vW.x,vW.z+uTravel)*26.;float a=ns(q)+.6*ns(q*2.3);float b=ns(q+vec2(.35,0.))+.6*ns((q+vec2(.35,0.))*2.3);float c=ns(q+vec2(0.,.35))+.6*ns((q+vec2(0.,.35))*2.3);normal=normalize(normal+(viewMatrix*vec4(a-b,0.,a-c,0.)).xyz*(1.-uFloor)*.75*exp(-length(vW-cameraPosition)*.06));}"},"(vec3(.010,.024,.018)+vec3(.05,.13,.075)*smoothstep(.05,.0,abs(fract(vW.x/ROW)-.5)*ROW*.5-.0)*.0+vec3(.07,.17,.10)*smoothstep(.97,1.,cos(6.2832*(vW.z+uTravel)/.61))*.55+vec3(.09,.2,.12)*smoothstep(.965,1.,cos(6.2832*vW.x/(ROW*.5)))*.6+vec3(.5,.95,.5)*uRow*smoothstep(.034,.018,abs(abs(vW.x)-ROW*.5))*step(1.2,vW.z)*.9+vec3(.16,.34,.18)*uRow*step(abs(vW.x),ROW*.5)*step(1.2,vW.z)*.4)"));h.receiveShadow=!0,e.add(h);let c=new He(new Ti(520,64),Dr(new st({roughness:1}),{},{color_fragment:`#include <color_fragment>
 vec2 c=vW.xz+vec2(0.,uTravel)*0.+vec2(ns(vW.zx*.011)*26.,ns(vW.xz*.013)*22.);float ba=(h1(floor(c/vec2(210.,170.)))-.5)*.5;c=mat2(cos(ba),-sin(ba),sin(ba),cos(ba))*c;vec2 bs=vec2(54.,40.);vec2 bi=floor(c/bs);float k0=h1(bi+3.1);bool fl=k0>.5;vec2 ff=fract(c/bs);float n=floor(2.+h1(bi+9.7)*4.99);float ac=fl?ff.x:ff.y,al=fl?ff.y:ff.x;float si=floor(ac*n);float k=h1(bi*7.3+si*1.7+.3);float fa=fract(ac*n);
 vec3 fc=k<.2?vec3(.145,.088,.05):k<.36?vec3(.205,.135,.078):k<.56?vec3(.055,.115,.03):k<.72?vec3(.085,.16,.035):k<.84?vec3(.15,.185,.05):k<.93?vec3(.235,.19,.075):vec3(.04,.082,.03);
 float dc=length(vW-cameraPosition),row=sin((fl?c.x:c.y)*(1.6+k*1.5))*exp(-dc*.0052);fc*=.84+.16*row+(ns(c*.16)-.5)*.34+(ns(c*.7)-.5)*.2;float wA=fl?bs.x/n:bs.y/n,bd=min(min(fa,1.-fa)*wA,min(al,1.-al)*(fl?bs.y:bs.x));fc=mix(vec3(.15,.12,.07)*(.8+.4*ns(c*.5)),fc,smoothstep(.35,1.25,bd));
 float tr=smoothstep(.66,.72,ns(c*.62+40.))*smoothstep(3.2,.8,bd)*step(.42,ns(c*.045+9.));fc=mix(fc,vec3(.026,.062,.02)*(.7+.7*ns(c*1.9)),tr);float cs=smoothstep(.42,.66,ns(vW.xz*.0075+uT*.012));fc*=mix(1.06,.62,cs*smoothstep(12.,60.,cameraPosition.y));diffuseColor.rgb=mix(fc,vec3(.30,.31,.31),uFloor);`},"vec3(.010,.024,.018)"));c.rotation.x=-Math.PI/2,c.position.y=-.12,c.receiveShadow=!1,e.add(c);let d=[];for(let x=0;x<4;x++){let m=[],p=x===3;for(let v=0;v<46;v++){let b=Se(v,x)*6.28,R=Se(v,x+6),w=p?1.6+R*4.6:2+R*2.6,E=p?.75*Math.sin(Math.PI*Math.min(1,.2+R*.8)):1.9*Math.sin(Math.PI*(.18+R*.74)),D=Math.sqrt(Se(v,x+9))*E,_=.34+Se(v,x+4)*.42,y=new Vs(_,1),I=y.attributes.position;for(let F=0;F<I.count;F++){let z=1+(Se(Math.round(I.getX(F)*90)+v,Math.round(I.getY(F)*90)+Math.round(I.getZ(F)*90))-.5)*.9;I.setXYZ(F,I.getX(F)*z,I.getY(F)*z*.8,I.getZ(F)*z)}y.computeVertexNormals(),y.translate(Math.cos(b)*D,w,Math.sin(b)*D),m.push(y.index?y.toNonIndexed():y)}let M=new je(.07,.15,2.6,6).toNonIndexed();M.translate(0,1.2,0),m.push(M),d.push(Ir(m.map(v=>(v.deleteAttribute("uv"),v))))}let u=Dr(new st({color:2569498,roughness:1}),{begin_vertex:"vec3 transformed=position*vec3(1.,1.-uFloor,1.);"},{},"vec3(.05,.12,.08)"),f=new Ye;e.add(f);{let x=u.onBeforeCompile;u.onBeforeCompile=m=>{x(m),m.fragmentShader=m.fragmentShader.replace("#include <fog_fragment>","{float ff=1.-exp(-fogDensity*fogDensity*vFogDepth*vFogDepth);gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,ff*.9);}")}}d.forEach((x,m)=>{let p=n?34:60,M=new qi(x,u,p),v=new Oe,b=new Us,R=new Vn;for(let w=0;w<p;w++){let E=Se(w,m+70)*6.28,D=74+Se(w,m+80)**1.25*190,_=.75+Se(w,m+90)*.75,y=Math.cos(E)*D,I=Math.sin(E)*D;Math.abs(y)<9&&(y+=14*Math.sign(y||1)),b.set(0,Se(w,m)*6,0),v.compose(new L(y,-.1,I),R.setFromEuler(b),new L(_,_*(.85+Se(w,m+5)*.4),_)),M.setMatrixAt(w,v)}M.frustumCulled=!1,f.add(M)});let g=[];return[[430,41,.9,0],[330,27,1.7,1],[215,8.5,5,2],[150,4.4,26,3]].forEach(([x,m,p,M])=>{let v=M>1?900:360,b=[],R=[],w=[],E=(y,I)=>{let F=Math.floor(y),z=y-F,C=z*z*(3-2*z),N=V=>(V%I+I)%I;return Se(N(F),M+51)*(1-C)+Se(N(F+1),M+51)*C};for(let y=0;y<=v;y++){let I=y/v*Math.PI*2,F=Math.round(p*12),z=y/v*F,C=E(z,F)*.62+E(z*2,F*2)*.26+E(z*5,F*5)*.12;C=M<2?Math.min(.62,Math.max(0,(C-.3)*2.1))*1.5+E(z*9,F*9)*.05:.35+C*.65+(M===3?(E(z*7,F*7)-.5)*.4:0);for(let N of[0,1])b.push(Math.sin(I)*x,N?C*m:-4,Math.cos(I)*x),R.push(N?C:0);if(y<v){let N=y*2;w.push(N,N+2,N+1,N+1,N+2,N+3)}}let D=new et;D.setAttribute("position",new Te(b,3)),D.setAttribute("y",new Te(R,1)),D.setIndex(w);let _=new He(D,new ut({side:ct,depthWrite:!1,uniforms:{c:{value:new Ee},f:{value:new Ee}},vertexShader:"attribute float y;varying float v;void main(){v=y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 c,f;varying float v;void main(){gl_FragColor=vec4(mix(f,c,smoothstep(0.,.55,v)),1.);}"}));_.renderOrder=-9+M,_.frustumCulled=!1,_.k=M,g.push(_),e.add(_)}),{g:e,trees:f,soil:h,hills:g}}var Fu=[7413,2195,7381,2184,7380,2174,7384,2168,7381,2163,7375,2162,7376,2160,7382,2151,7402,2156,7415,2157,7419,2155,7428,2157,7430,2152,7411,2145,7404,2146,7396,2139,7392,2129,7384,2127,7381,2129,7377,2120,7370,2116,7355,2119,7363,2112,7371,2112,7388,2096,7391,2078,7381,2068,7380,2062,7371,2057,7364,2056,7344,2072,7336,2065,7341,2063,7346,2054,7336,2037,7339,2027,7338,2018,7326,2019,7324,2013,7319,2011,7317,2011,7315,2018,7311,2018,7310,2014,7305,2014,7304,2021,7312,2028,7307,2029,7307,2034,7296,2030,7294,2025,7289,2025,7294,2018,7295,2013,7271,2007,7278,2035,7288,2039,7288,2044,7285,2047,7289,2053,7290,2073,7295,2076,7292,2082,7289,2081,7290,2087,7284,2084,7286,2090,7284,2093,7289,2098,7283,2097,7277,2102,7277,2104,7285,2105,7281,2113,7274,2112,7270,2107,7273,2115,7271,2116,7268,2115,7267,2110,7264,2109,7262,2111,7273,2120,7265,2127,7262,2125,7259,2134,7265,2136,7256,2139,7273,2147,7275,2145,7274,2148,7258,2142,7262,2149,7277,2158,7282,2164,7289,2164,7313,2176,7293,2168,7262,2169,7255,2167,7253,2170,7257,2185,7262,2193,7269,2194,7273,2199,7262,2197,7254,2191,7250,2198,7254,2214,7258,2219,7263,2221,7275,2216,7281,2223,7292,2222,7291,2228,7276,2224,7257,2229,7247,2223,7246,2226,7239,2225,7240,2237,7236,2234,7233,2226,7228,2226,7224,2230,7221,2230,7221,2227,7215,2228,7219,2225,7224,2229,7224,2224,7231,2223,7231,2208,7226,2201,7220,2201,7217,2198,7210,2201,7213,2198,7208,2198,7210,2195,7203,2194,7216,2193,7217,2184,7206,2190,7205,2188,7210,2184,7200,2186,7200,2180,7202,2180,7202,2177,7217,2179,7222,2170,7227,2169,7230,2163,7222,2144,7210,2132,7210,2121,7176,2103,7172,2103,7158,2096,7155,2095,7157,2098,7155,2097,7146,2089,7132,2085,7114,2077,7098,2074,7097,2071,7074,2072,7034,2093,7005,2115,6984,2139,6981,2147,6943,2178,6940,2182,6939,2188,6934,2186,6920,2198,6899,2220,6894,2230,6898,2242,6907,2248,6908,2246,6905,2243,6907,2240,6918,2243,6920,2241,6917,2233,6921,2227,6929,2228,6936,2233,6948,2234,6953,2239,6952,2245,6955,2245,6955,2238,6962,2236,6967,2241,6970,2240,6973,2248,6979,2242,6983,2246,6988,2247,6997,2254,7018,2256,7038,2290,7045,2297,7050,2298,7053,2302,7051,2309,7047,2313,7041,2309,7039,2294,7030,2294,7023,2300,7022,2296,7016,2295,7013,2297,7013,2299,7011,2296,7014,2293,6983,2286,6972,2275,6920,2285,6904,2295,6887,2302,6865,2316,6860,2323,6862,2327,6858,2326,6854,2328,6856,2332,6861,2333,6852,2337,6854,2342,6848,2340,6847,2345,6842,2345,6849,2351,6844,2355,6845,2350,6841,2349,6841,2362,6849,2362,6847,2366,6853,2368,6864,2376,6867,2382,6873,2382,6882,2388,6863,2383,6860,2378,6843,2371,6832,2359,6814,2361,6820,2366,6823,2365,6828,2367,6828,2369,6824,2367,6821,2370,6820,2377,6816,2376,6821,2388,6826,2390,6826,2394,6831,2392,6833,2397,6835,2394,6843,2397,6872,2397,6873,2429,6875,2433,6880,2433,6884,2424,6890,2432,6896,2426,6907,2429,6917,2425,6928,2428,6956,2428,6971,2417,6997,2417,7005,2420,7011,2430,7024,2433,7042,2440,7056,2442,7058,2440,7055,2436,7057,2427,7062,2424,7078,2424,7085,2426,7084,2431,7092,2436,7100,2436,7108,2441,7108,2444,7098,2446,7098,2453,7095,2458,7098,2464,7106,2469,7122,2464,7155,2469,7164,2466,7176,2468,7182,2464,7186,2468,7193,2466,7205,2471,7210,2466,7217,2463,7233,2464,7233,2462,7225,2459,7236,2452,7241,2452,7246,2443,7248,2444,7251,2451,7254,2451,7267,2446,7272,2439,7290,2436,7295,2438,7299,2449,7309,2451,7310,2440,7317,2438,7320,2439,7322,2437,7319,2434,7314,2434,7311,2429,7308,2421,7310,2416,7319,2409,7325,2402,7335,2410,7342,2394,7337,2390,7336,2379,7341,2378,7345,2372,7350,2370,7350,2360,7357,2364,7362,2360,7363,2344,7371,2342,7380,2344,7389,2334,7396,2336,7408,2327,7412,2317,7421,2317,7431,2307,7437,2287,7441,2288,7445,2284,7446,2280,7436,2263,7427,2261,7415,2251,7405,2252,7402,2249,7410,2242,7420,2241,7425,2239,7420,2233,7414,2232,7408,2235,7406,2232,7407,2221,7414,2207],Ou=[7271,2007,7295,2013,7300,2004,7310,2006,7314,2003,7317,2011,7323,2013,7326,2019,7338,2018,7339,2027,7336,2037,7346,2054,7341,2063,7336,2065,7344,2072,7364,2056,7371,2057,7380,2062,7381,2068,7391,2078,7388,2096,7371,2112,7363,2112,7355,2119,7370,2116,7377,2120,7381,2129,7384,2127,7392,2129,7396,2139,7404,2146,7411,2145,7430,2152,7428,2157,7419,2155,7415,2157,7402,2156,7382,2151,7376,2160,7375,2162,7381,2163,7384,2168,7380,2174,7381,2184,7413,2195,7425,2193,7441,2202,7449,2195,7449,2181,7452,2172,7471,2161,7486,2162,7501,2157,7507,2153,7513,2144,7521,2140,7552,2137,7588,2140,7608,2137,7613,2128,7614,2119,7611,2115,7617,2109,7629,2107,7641,2110,7650,2118,7663,2121,7665,2125,7664,2135,7672,2140,7678,2148,7681,2160,7692,2162,7712,2172,7718,2173,7722,2170,7733,2177,7747,2177,7755,2171,7757,2155,7743,2153,7749,2139,7752,2142,7757,2139,7764,2140,7770,2138,7779,2142,7789,2140,7803,2144,7813,2148,7819,2155,7831,2159,7836,2162,7841,2161,7843,2151,7851,2153,7856,2150,7870,2147,7892,2151,7893,2158,7922,2165,7924,2171,7947,2167,7953,2162,7957,2154,7966,2159,7976,2159,7981,2158,7985,2153,7997,2156,8001,2155,8019,2164,8031,2158,8034,2153,8040,2148,8040,2139,8048,2140,8063,2133,8068,2135,8068,2130,8064,2125,8047,2115,8044,2102,8046,2094,8053,2094,8055,2091,8057,2068,8051,2064,8049,2060,8061,2061,8063,2051,8061,2046,8062,2033,8042,2023,8042,2015,8053,2013,8056,2005,8053,1992,8044,1993,8043,1989,8049,1985,8041,1979,8048,1977,8050,1981,8054,1981,8057,1973,8067,1969,8070,1960,8088,1951,8089,1944,8080,1939,8083,1933,8072,1926,8068,1932,8062,1932,8058,1939,8048,1933,8045,1927,8041,1925,8037,1912,8027,1898,8028,1892,8034,1885,8034,1881,8027,1877,8027,1871,8025,1870,8009,1870,8e3,1879,7992,1883,7996,1887,7996,1894,7993,1905,7986,1905,7986,1908,7989,1914,7994,1917,7993,1926,7996,1931,7996,1943,7993,1949,7986,1951,7980,1959,7974,1960,7964,1957,7958,1951,7954,1953,7940,1954,7935,1958,7927,1959,7920,1946,7910,1953,7901,1955,7893,1960,7888,1964,7884,1974,7878,1978,7871,1977,7853,1982,7848,1980,7833,1989,7833,1984,7840,1972,7833,1964,7830,1948,7821,1944,7817,1937,7817,1926,7805,1927,7799,1932,7791,1933,7787,1930,7789,1927,7786,1923,7784,1913,7775,1905,7777,1899,7784,1895,7784,1891,7791,1884,7784,1881,7778,1870,7771,1869,7769,1857,7760,1856,7756,1851,7754,1843,7750,1838,7755,1835,7755,1831,7751,1831,7744,1828,7743,1832,7735,1835,7732,1845,7726,1845,7723,1840,7723,1832,7712,1825,7709,1820,7690,1816,7686,1790,7684,1788,7674,1790,7676,1783,7671,1779,7668,1771,7659,1777,7652,1778,7639,1764,7631,1761,7634,1752,7632,1747,7638,1738,7635,1736,7627,1736,7621,1739,7611,1738,7594,1733,7590,1735,7587,1742,7577,1738,7574,1742,7568,1743,7566,1747,7562,1748,7555,1739,7562,1724,7561,1716,7565,1709,7562,1705,7564,1701,7563,1698,7555,1702,7547,1696,7537,1698,7526,1696,7524,1690,7517,1687,7512,1688,7505,1695,7496,1695,7492,1689,7485,1686,7486,1676,7480,1677,7469,1671,7464,1665,7467,1661,7455,1655,7452,1662,7443,1665,7441,1659,7435,1654,7431,1656,7429,1653,7425,1655,7423,1649,7427,1650,7436,1640,7431,1638,7432,1628,7437,1629,7447,1624,7447,1611,7438,1607,7443,1602,7435,1587,7437,1584,7433,1576,7422,1573,7419,1577,7409,1567,7410,1564,7399,1561,7394,1563,7391,1572,7384,1575,7383,1578,7378,1574,7365,1574,7365,1579,7360,1588,7349,1599,7349,1601,7352,1602,7345,1606,7346,1616,7349,1619,7345,1617,7345,1611,7344,1622,7341,1622,7338,1636,7336,1637,7338,1640,7334,1643,7331,1652,7331,1656,7338,1652,7335,1654,7337,1656,7331,1660,7337,1661,7335,1663,7332,1662,7331,1664,7332,1669,7329,1674,7330,1681,7327,1688,7329,1698,7325,1703,7327,1703,7328,1708,7319,1731,7325,1728,7317,1739,7318,1748,7313,1756,7320,1759,7312,1763,7311,1769,7312,1774,7302,1795,7304,1799,7301,1801,7304,1807,7301,1804,7299,1807,7297,1820,7293,1822,7294,1829,7297,1824,7305,1823,7306,1819,7307,1827,7299,1828,7297,1833,7291,1836,7289,1844,7291,1852,7295,1853,7301,1845,7301,1847,7296,1855,7291,1856,7286,1868,7286,1879,7288,1881,7291,1880,7293,1883,7300,1873,7299,1878,7302,1881,7298,1883,7298,1887,7295,1886,7290,1889,7294,1895,7298,1895,7299,1896,7295,1897,7306,1902,7299,1900,7297,1916,7294,1912,7293,1903,7289,1899,7289,1903,7287,1901,7282,1890,7280,1891,7280,1896,7277,1895,7282,1905,7282,1917,7278,1916,7283,1925,7278,1920,7279,1931,7297,1929,7303,1921,7305,1922,7299,1930,7290,1931,7284,1935,7280,1933,7276,1939,7275,1948,7288,1953,7280,1953,7274,1958,7276,1952,7272,1954,7269,1972,7271,1970,7273,1971,7271,1975,7273,1978,7268,1975,7268,1980,7265,1985,7267,1995,7271,2001];var ku="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",Gu="float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}";function Vu(){let n={top:{value:new Ee},mid:{value:new Ee},ho:{value:new Ee},hy:{value:.5},sun:{value:new L(0,0,0)},asp:{value:1},t:{value:0},cl:{value:0},st:{value:0},w:{value:new Ee},inv:{value:new Oe},cw:{value:new Oe}},e=new He(new Yt(2,2),new ut({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:n,vertexShader:ku,fragmentShader:`varying vec2 v;uniform vec3 top,mid,ho,sun,w;uniform float hy,asp,t,cl,st;uniform mat4 inv,cw;${Gu}
  void main(){float y=1.-v.y,d=hy-y;vec3 c=d<0.?ho:d<.34?mix(ho,mid,smoothstep(0.,.34,d)):mix(mid,top,smoothstep(.34,.98,d));vec4 q=inv*vec4(v*2.-1.,1.,1.);vec3 r=normalize((cw*vec4(q.xyz/q.w,0.)).xyz);
   vec2 sd=(vec2(v.x,y)-sun.xy)*vec2(asp,1.);float sl=length(sd);
   if(cl>0.&&r.y>.004){vec2 p=r.xz/(r.y+.11);float warp=fb(p*.55+3.);float n=fb(vec2(p.x*.5+warp*1.5,p.y*1.9)+vec2(t*.006,0.))*.72+fb(vec2(p.x*1.7,p.y*5.2)+warp*2.)*.34;float a=smoothstep(.5,.86,n)*smoothstep(.004,.09,r.y)*smoothstep(.95,.35,r.y)*cl;float lit=exp(-sl*2.1)*step(.001,sun.z);float edge=smoothstep(.5,.62,n)-smoothstep(.62,.9,n);vec3 k=mix(mix(c*.86,mid,.35),w,.28+.62*lit+.2*edge);c=mix(c,k,a*.78);}
   if(st>0.&&r.y>0.){vec2 g=vec2(atan(r.x,r.z)*120.,r.y*150.);vec2 i=floor(g),f=fract(g)-.5;float k=h2(i);vec2 o=(vec2(h2(i+7.),h2(i+13.))-.5)*.7;float s=smoothstep(.11,.0,length(f-o))*step(.86,k);c+=s*st*smoothstep(0.,.25,r.y)*(.35+.65*h2(i+3.))*(.8+.2*sin(t*2.+k*90.))*vec3(.85,.9,1.);}
   if(sun.z>0.){float R=.058;float disc=smoothstep(R,R*.93,sl);c=mix(c,vec3(2.3,2.15,1.8),disc*sun.z);c+=w*sun.z*(.3*exp(-max(0.,sl-R)*15.)+.15*exp(-sl*4.))*(1.-disc);}
   c+=(h2(gl_FragCoord.xy)-.5)/200.;gl_FragColor=vec4(c,1.);}`}));return e.frustumCulled=!1,e.renderOrder=-100,e.u=n,e}function Hu(n,e){let t=(F=0,z=!1)=>new gn(4,4,{type:ni,samples:F,depthBuffer:z,minFilter:ln,magFilter:ln}),i=t(e?2:4,!0);i.depthTexture=new Bs(4,4,kn),i.texture.colorSpace=Mt,i.isXRRenderTarget=!0;let s=t(),r=t(),o=t(),a=t(),l=t(),h=t(),c=t(),d=t(),u=new Fs(-1,1,1,-1,0,1),f=new Si,g=new He(new Yt(2,2));g.frustumCulled=!1,f.add(g);let x=(F,z)=>new ut({depthTest:!1,depthWrite:!1,toneMapped:!1,blending:Gn,uniforms:F,vertexShader:ku,fragmentShader:`varying vec2 v;
`+z}),m=()=>({value:null}),p="float dist(float z){z=z*2.-1.;return 2.*.04*3200./(3200.04-z*3199.96);}",M=x({a:m(),z:m(),px:{value:new re},th:{value:.74}},"uniform sampler2D a,z;uniform vec2 px;uniform float th;void main(){vec3 c=vec3(0.);float s=0.;for(int i=0;i<4;i++){vec2 o=(vec2(float(i/2),mod(float(i),2.))-.5)*2.*px;vec3 k=clamp(texture2D(a,v+o).rgb,vec3(0.),vec3(2.5));if(!(k.r+k.g+k.b>=0.))k=vec3(0.);float l=max(k.r,max(k.g,k.b));c+=k*smoothstep(th,th+.3,l);float far=step(.99999,texture2D(z,v+o).r);s+=far*smoothstep(.5,1.02,dot(k,vec3(.4,.45,.15)));}gl_FragColor=vec4(c*.25,s*.25);}"),v=x({a:m(),d:{value:new re}},"uniform sampler2D a;uniform vec2 d;void main(){vec4 c=texture2D(a,v)*.1964;c+=(texture2D(a,v+d*1.411)+texture2D(a,v-d*1.411))*.2969;c+=(texture2D(a,v+d*3.294)+texture2D(a,v-d*3.294))*.0945;c+=(texture2D(a,v+d*5.176)+texture2D(a,v-d*5.176))*.0104;gl_FragColor=c;}"),b=x({a:m(),s:{value:new re},asp:{value:1}},"uniform sampler2D a;uniform vec2 s;uniform float asp;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){vec2 d=(s-v)/34.*.94,p=v+d*h(gl_FragCoord.xy);float k=0.,w=1.;for(int i=0;i<34;i++){k+=texture2D(a,p).a*w;w*=.966;p+=d;}float l=length((v-s)*vec2(asp,1.));gl_FragColor=vec4(vec3(k/25.*exp(-l*1.5)),1.);}"),R=x({a:m(),z:m(),f:{value:1.6}},`uniform sampler2D a,z;uniform float f;${p}void main(){float d=dist(texture2D(z,v).r),c=smoothstep(f,f*.35,d);vec3 k=clamp(texture2D(a,v).rgb,0.,4.);if(!(k.r+k.g+k.b>=0.))k=vec3(0.);gl_FragColor=vec4(k,1.)*(.02+c*.98);}`),w=x({a:m(),d:{value:new re}},"uniform sampler2D a;uniform vec2 d;void main(){vec4 c=vec4(0.);for(int i=0;i<22;i++){float r=sqrt((float(i)+.5)/22.),t=float(i)*2.39996;c+=texture2D(a,v+vec2(cos(t),sin(t))*r*d);}gl_FragColor=c/22.;}"),E=x({a:m(),b:m(),e:m(),r:m(),n:m(),t:{value:0},bl:{value:1},ry:{value:0},rc:{value:new Ee},dof:{value:1},vg:{value:1},gr:{value:1},bk:{value:0},asp:{value:1}},`uniform sampler2D a,b,e,r,n;uniform float t,bl,ry,dof,vg,gr,bk,asp;uniform vec3 rc;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
  void main(){vec3 c=texture2D(a,v).rgb;vec4 q=texture2D(n,v);float k=smoothstep(.06,.62,q.a)*dof;c=mix(c,q.rgb/max(q.a,.001),k);
   vec3 g=texture2D(b,v).rgb*.5+texture2D(e,v).rgb*.85;g*=mix(vec3(1.),vec3(1.,.8,.62),gr);c+=g*bl*max(vec3(0.),1.-c*.55);c+=rc*texture2D(r,v).r*ry*max(vec3(0.),1.-c*.6);c=max(c,0.);float hm=max(c.r,max(c.g,c.b));if(hm>.72){float n=.72+.28*(1.-exp(-(hm-.72)/.28));c=mix(c*n/hm,vec3(n),smoothstep(.95,2.4,hm)*.8);}c=mix(c,c*vec3(1.03,.975,.95),gr);c=clamp(c,0.,1.);
   float l=dot(c,vec3(.3,.59,.11));c=mix(c,c*c*(3.-2.*c),.22*gr);c=mix(c,mix(vec3(l),c,1.12),gr);c+=gr*(vec3(-.008,.002,.014)*(1.-smoothstep(0.,.4,l))+vec3(.014,.004,-.012)*smoothstep(.5,1.,l));
   vec2 p=(v-.5)*vec2(mix(1.,asp,.35),1.);c*=1.-vg*smoothstep(.32,1.02,length(p)*1.15)*.62;c+=(h(v*917.+fract(t)*61.)-.5)*.026*(1.-l*.5);c*=1.-bk;gl_FragColor=vec4(c,1.);}`),D=(F,z)=>{g.material=F,n.setRenderTarget(z),n.render(f,u)},_=4,y=4,I={main:i,u:E.uniforms,near:R.uniforms.f,th:M.uniforms.th,sun:new L(.5,.5,0),size(F,z){_=F,y=z,i.setSize(F,z);let C=(N,V)=>N.setSize(Math.max(2,Math.round(F/V)),Math.max(2,Math.round(z/V)));[s,r,l,h].forEach(N=>C(N,4)),[o,a].forEach(N=>C(N,12)),[c,d].forEach(N=>C(N,3))},render(F,z){let C=n.autoClear;n.setRenderTarget(i),n.clear(),n.render(F,z);let N=M.uniforms;N.a.value=i.texture,N.z.value=i.depthTexture,N.px.value.set(1/_,1/y),D(M,s);let V=(W,Z,ne,ie)=>{v.uniforms.a.value=W.texture,v.uniforms.d.value.set(ne/W.width,ie/W.height),D(v,Z)};I.sun.z>.01&&(b.uniforms.a.value=s.texture,b.uniforms.s.value.set(I.sun.x,1-I.sun.y),b.uniforms.asp.value=_/y,D(b,l),V(l,h,1,0),V(h,l,0,1)),V(s,r,1,0),V(r,s,0,1),V(s,o,1.2,0),V(o,a,0,1.2),V(a,o,2.2,0),V(o,a,0,2.2),V(a,o,3.6,0),V(o,a,0,3.6);let H=E.uniforms;if(H.dof.value>.01){R.uniforms.a.value=i.texture,R.uniforms.z.value=i.depthTexture,D(R,c);let W=.021;w.uniforms.a.value=c.texture,w.uniforms.d.value.set(W*y/_,W),D(w,d),w.uniforms.a.value=d.texture,w.uniforms.d.value.set(W*.42*y/_,W*.42),D(w,c)}H.a.value=i.texture,H.b.value=s.texture,H.e.value=a.texture,H.r.value=l.texture,H.n.value=c.texture,H.ry.value=I.sun.z,H.asp.value=_/y,D(E,null),n.autoClear=C}};return I}var Bu=40,zu=n=>{let e=[];for(let t=0;t<n.length;t+=2)e.push([(n[t]/100-74.5)*Math.cos(20.2*Math.PI/180)*Bu,(20.2-n[t+1]/100)*Bu]);return e};function kx(n){let i=new Uint8Array(864e3);return n.forEach((s,r)=>{for(let o=0;o<800;o++){let a=(o+.5-400)/2,l=[];for(let h=0,c=s.length-1;h<s.length;c=h++){let d=s[h],u=s[c];d[1]>a!=u[1]>a&&l.push(d[0]+(a-d[1])/(u[1]-d[1])*(u[0]-d[0]))}l.sort((h,c)=>h-c);for(let h=0;h+1<l.length;h+=2)i.fill(r+1,o*1080+Math.max(0,Math.round(l[h]*2+1080/2)),o*1080+Math.min(1080,Math.round(l[h+1]*2+1080/2)))}}),(s,r)=>{let o=Math.floor(s*2+540),a=Math.floor(r*2+800/2);return o<0||a<0||o>=1080||a>=800?0:i[a*1080+o]}}function Wu(){let e=new Float32Array(375e3),t=new Float32Array(125e3),i=new Float32Array(125e3),s=new Ye,r=7,o=()=>(r=r*16807%2147483647,r/2147483647),a=()=>Math.sqrt(-2*Math.log(1-o()*.9999))*Math.cos(6.2832*o()),l=[zu(Fu),zu(Ou)],h=kx(l),c=()=>{for(;;){let _=(o()-.5)*520,y=(o()-.5)*380;if(h(_,y))return[_,y]}},d=(_,y)=>{let I=h(_,y);return I&&[[3,0],[-3,0],[0,3],[0,-3]].every(F=>{let z=h(_+F[0],y+F[1]);return!z||z===I})},u=[[0,0,3]];for(let _=0;_<900;_++)u.push([...c(),.7+Math.pow(o(),4)*4.5]);let f=u.map((_,y)=>{let I=0,F=1e9;for(let z=0;z<u.length;z++)if(z!==y){let C=(u[z][0]-_[0])**2+(u[z][1]-_[1])**2;C<F&&(z<y||o()<.4)&&(F=C,I=z)}return I}),g=[],x=0;for(let _ of l)_.forEach((y,I)=>{let F=_[(I+1)%_.length];x+=Math.hypot(F[0]-y[0],F[1]-y[1]),g.push([y,F,x])});let m=()=>{let _=o()*x,y=0,I=g.length-1;for(;y<I;){let N=y+I>>1;g[N][2]<_?y=N+1:I=N}let[F,z]=g[y],C=o();return[F[0]+(z[0]-F[0])*C+a()*.4,F[1]+(z[1]-F[1])*C+a()*.4]},p=_=>{if(_<.62){let y=u[Math.floor(Math.pow(o(),1.8)*u.length)];return[y[0]+a()*y[2],y[1]+a()*y[2]*.8]}if(_<.86){let y=Math.floor(o()*u.length),I=u[y],F=u[f[y]],z=o(),C=Math.sin(z*3.14)*(y%7-3)*.4;return[I[0]+(F[0]-I[0])*z+C+a()*.2,I[1]+(F[1]-I[1])*z-C*.6+a()*.2]}return c()};for(let _=0;_<125e3;_++){let y=[0,0];if(_){let C=o();if(C<.16)y=m();else do y=p((C-.16)/.84);while(!d(y[0],y[1]))}let[I,F]=y,z=Math.min(1,Math.pow(Math.hypot(I,F)/300,3.3));e[_*3]=I,e[_*3+1]=_?.5+o()*1.1:.22,e[_*3+2]=F,t[_]=_?z+(1-z)*o():-1,i[_]=o()}let M=[...t.keys()].sort((_,y)=>t[_]-t[y]),v=new Float32Array(125e3);M.forEach((_,y)=>{v[_]=y});let b={n:{value:1},t:{value:0},px:{value:1},a:{value:1}},R=new et;R.setAttribute("position",new Pt(e,3)),R.setAttribute("o",new Pt(v,1)),R.setAttribute("s",new Pt(i,1));let w=new wi(R,new ut({transparent:!0,depthWrite:!1,premultipliedAlpha:!0,blending:ti,uniforms:b,vertexShader:"attribute float o,s;uniform float n,t,px;varying vec3 c;void main(){vec4 m=modelViewMatrix*vec4(position,1.);float on=step(o,n-.5),fresh=on*exp(-max(0.,n-o)/(n*.1+.6));float d=-m.z;gl_Position=projectionMatrix*m;float z=px*(1.15+s*s*2.1)*560./d;float k=clamp(z/1.5,.0,1.);gl_PointSize=min(max(z,1.7)*(1.+fresh*1.6),px*26.);float f=exp(-d*.0005);c=mix(vec3(1.,.56,.2),vec3(1.,.83,.56),s)*(s>.965?vec3(.72,.95,1.25):vec3(1.))*on*mix(.5,1.,k)*(.72+.28*sin(t*(1.+s*2.6)+s*80.))*(1.+fresh*2.2)*f*2.1*mix(1.,.2,smoothstep(120.,800.,d));}",fragmentShader:"uniform float a;varying vec3 c;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(c*a*(smoothstep(.5,.12,d)*.55+smoothstep(.24,.0,d)*.75),0.);}"}));w.frustumCulled=!1,w.renderOrder=3,s.add(w);let E={hz:{value:new Ee},n:{value:1}},D=new He(new Ti(3e3,96),new ut({uniforms:E,vertexShader:"varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 w;uniform vec3 hz;uniform float n;${Gu}void main(){vec2 p=w.xz;float a=.35*sin(floor(p.x/190.)*3.+floor(p.y/150.)*5.);mat2 m=mat2(cos(a),-sin(a),sin(a),cos(a));vec2 q=m*p;vec2 ce=vec2(34.,21.),i=floor(q/ce),f=fract(q/ce);float k=h2(i),dd=distance(w,cameraPosition);float ln=smoothstep(.06,.0,min(min(f.x,1.-f.x)*1.6,min(f.y,1.-f.y)))*exp(-dd*.004);vec3 c=mix(vec3(.010,.014,.026),vec3(.020,.028,.040),k*.8+vn(p*.4)*.4);c=mix(c,vec3(.032,.040,.056),ln*.55);float r=length(p);c+=vec3(1.,.55,.2)*(.17*exp(-r*r*.16)+.05*exp(-r*.4));float far=1.-exp(-dd*dd*.0000004);c=mix(c,hz,far);gl_FragColor=vec4(c,1.);}`}));D.rotation.x=-Math.PI/2,D.renderOrder=-5,s.add(D),s.u=b,s.gu=E,s.N=125e3;{let y=[],I=[];for(let C=0;C<250;C++){let[N,V]=c();y.push(N,5+o()*9,V),I.push(o(),o())}let F=new et;F.setAttribute("position",new Te(y,3)),F.setAttribute("q",new Te(I,2));let z=new wi(F,new ut({transparent:!0,depthWrite:!1,premultipliedAlpha:!0,blending:ti,uniforms:b,vertexShader:"attribute vec2 q;uniform float t,n,px;varying vec3 c;void main(){vec3 p=position;float a=q.x*6.28;p.xz+=vec2(cos(a),sin(a))*(abs(fract(t*.03*(.6+q.y)+q.y)-.5)*2.-.5)*14.;vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(px*(900./-m.z+1.6),px*9.);c=(fract(q.y*7.)<.5?vec3(1.,.2,.14):vec3(.3,1.,.5))*(.35+1.3*pow(max(0.,sin(t*3.+q.x*40.)),6.))*smoothstep(0.,1.,log(n)/11.-length(position.xz)/330.)*exp(m.z*.0012);}",fragmentShader:"varying vec3 c;void main(){gl_FragColor=vec4(c*smoothstep(.5,.05,length(gl_PointCoord-.5)),0.);}"}));z.frustumCulled=!1,z.renderOrder=4,s.add(z)}return s}function Xu(){let n=g=>new st({transparent:!0,...g}),e=g=>new cn({color:g,transparent:!0,depthWrite:!1}),t=n({color:14606564,roughness:.8}),i=n({color:4540481,roughness:.9}),s=n({color:2645792,roughness:.9,side:ct}),r=n({color:13970456,roughness:.46}),o=e(14197801),a=e(7235678),l=(g,x,m)=>new L(g,x,m),h=l(0,1,0),c=(g,x,m,p,M)=>{let v=m.clone().sub(x),b=new He(new je(p,p,v.length(),6),M);b.position.copy(x).addScaledVector(v,.5),b.quaternion.setFromUnitVectors(h,v.normalize()),g.add(b)},d=new Ye;d.position.x=9.5,d.rotation.y=-.5;for(let g of[-3,-4.1]){c(d,l(-9.5,1.38,g),l(9.5,1.38,g),.045,t);for(let x=-9.3;x<=9.3;x+=.68)c(d,l(x,.13,g),l(x,1.38,g),.012,t)}for(let g of[-5,-2.5,0]){let x=[];for(let m=0;m<=16;m++){let p=-9.5+19*m/16;x.push(l(p,1.2+3.5*Math.sqrt(Math.max(0,1-(p/9.5)**2)),g))}d.add(new He(new Hs(new br(x),32,.025,5),i))}{let g=new qi(new Vs(.13,0),s,1200),x=new qi(new hn(.045,6,5),r,280),m=new Oe;for(let p=0;p<g.count;p++){let M=Math.floor(p/100);m.makeScale(.8+p%4*.16,.35+p%3*.08,1.02+p%5*.06).setPosition((p%100-50)*.19+Math.sin(p*17.3)*.05,1.58+Math.floor(M/2)*.17+Math.sin(p*13.1)*.13,-3-M%2*1.1+Math.sin(p*11.7)*.22),g.setMatrixAt(p,m)}for(let p=0;p<x.count;p++)m.makeTranslation((p%56-28)*.34+Math.sin(p*9.7)*.06,1.28+Math.floor(p/112)*.18+Math.sin(p*4.1)*.07,-3-Math.floor(p/56)%2*1.1),x.setMatrixAt(p,m);d.add(g,x)}let u=new Ye;for(let g=-18;g<=18;g+=4){let x=Math.abs(g)===2;c(u,l(g,.035,-30),l(g,.035,30),x?.018:.007,x?o:a)}for(let g=-30;g<=30;g+=5)c(u,l(-25,.036,g),l(25,.036,g),.008,a);let f=(g,x,m)=>{g.visible=m>.005;for(let p of x)p.opacity=m};return{house:d,yard:u,update(g,x){f(d,[t,i,s,r],g),f(u,[o,a],x)}}}var Ur=class n extends He{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new qt;let i=this,s=t.color!==void 0?new Ee(t.color):new Ee(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||n.ReflectorShader,h=t.multisample!==void 0?t.multisample:4,c=new Pn,d=new L,u=new L,f=new L,g=new Oe,x=new L(0,0,-1),m=new Ct,p=new L,M=new L,v=new Ct,b=new Oe,R=this.camera,w=new gn(r,o,{samples:h,type:ni}),E=new ut({name:l.name!==void 0?l.name:"unspecified",uniforms:jl.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});E.uniforms.tDiffuse.value=w.texture,E.uniforms.color.value=s,E.uniforms.textureMatrix.value=b,this.material=E,this.onBeforeRender=function(D,_,y){if(u.setFromMatrixPosition(i.matrixWorld),f.setFromMatrixPosition(y.matrixWorld),g.extractRotation(i.matrixWorld),d.set(0,0,1),d.applyMatrix4(g),p.subVectors(u,f),p.dot(d)>0)return;p.reflect(d).negate(),p.add(u),g.extractRotation(y.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(f),M.subVectors(u,x),M.reflect(d).negate(),M.add(u),R.position.copy(p),R.up.set(0,1,0),R.up.applyMatrix4(g),R.up.reflect(d),R.lookAt(M),R.far=y.far,R.updateMatrixWorld(),R.projectionMatrix.copy(y.projectionMatrix),b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(R.projectionMatrix),b.multiply(R.matrixWorldInverse),b.multiply(i.matrixWorld),c.setFromNormalAndCoplanarPoint(d,u),c.applyMatrix4(R.matrixWorldInverse),m.set(c.normal.x,c.normal.y,c.normal.z,c.constant);let I=R.projectionMatrix;v.x=(Math.sign(m.x)+I.elements[8])/I.elements[0],v.y=(Math.sign(m.y)+I.elements[9])/I.elements[5],v.z=-1,v.w=(1+I.elements[10])/I.elements[14],m.multiplyScalar(2/m.dot(v)),I.elements[2]=m.x,I.elements[6]=m.y,I.elements[10]=m.z+1-a,I.elements[14]=m.w,i.visible=!1;let F=D.getRenderTarget(),z=D.xr.enabled,C=D.shadowMap.autoUpdate;D.xr.enabled=!1,D.shadowMap.autoUpdate=!1,D.setRenderTarget(w),D.state.buffers.depth.setMask(!0),D.autoClear===!1&&D.clear(),D.render(_,R),D.xr.enabled=z,D.shadowMap.autoUpdate=C,D.setRenderTarget(F);let N=y.viewport;N!==void 0&&D.state.viewport(N),i.visible=!0},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),i.material.dispose()}}};Ur.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function qu(){ze.tonemapping_pars_fragment=ze.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`vec3 CustomToneMapping( vec3 color ) {
  if( toneMappingExposure < 10. ) return ACESFilmicToneMapping( color );
  color *= toneMappingExposure - 10.; float x = min( color.r, min( color.g, color.b ) ), o = x < .08 ? x - 6.25 * x * x : .04; color -= o; float p = max( color.r, max( color.g, color.b ) ); if( p < .76 ) return color;
  float d = .24, n = 1. - d * d / ( p + d - .76 ); color *= n / p; float g = 1. - 1. / ( .15 * ( p - n ) + 1. ); return mix( color, vec3( n ), g ); }`)}function rc(n,e){let t=new Si,i=e==="dark",s=new He(new Dn(20,12,20),new cn({side:tn}));s.position.y=5,s.material.color.setScalar(i?.012:.62),t.add(s);let r=(l,h,c,d,u=[0,1,0])=>{let f=new He(new Yt(l,h),new cn({side:ct}));f.material.color.setScalar(d),f.position.set(...c),f.lookAt(...u),t.add(f)};if(i)r(1.2,11,[0,8.6,0],5),r(1.1,11,[-4.4,7.4,0],3.4),r(1.1,11,[4.4,7.4,0],3.4),r(1,6.5,[-8.5,3.2,-4],15),r(1,6.5,[8.5,3.2,-4],15),r(9,.7,[0,4.6,9],2.6),r(5,2,[0,5,-9],3);else{r(7,9,[0,10.5,0],2.1),r(3,7,[-9,4,2],2.6),r(3,7,[9,4,2],2.6),r(1.4,8,[-9.2,4,-3],.02),r(1.4,8,[9.2,4,-3],.02),r(14,.9,[0,1.6,9.4],.03);let l=new He(new Yt(20,20),new cn);l.material.color.setScalar(.5),l.rotation.x=-Math.PI/2,l.position.y=-.98,t.add(l)}let o=new Os(n),a=o.fromScene(t,i?.012:.02).texture;return o.dispose(),a}function Yu(n){let e=new Ur(new Yt(30,30),{textureWidth:n?512:1024,textureHeight:n?512:1024,clipBias:.002,multisample:0,shader:{name:"PolishedFloor",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},k:{value:1}},vertexShader:"uniform mat4 textureMatrix;varying vec4 u;varying vec3 w;void main(){u=textureMatrix*vec4(position,1.);w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D tDiffuse;uniform float k;varying vec4 u;varying vec3 w;void main(){vec2 q=u.xy/u.w;vec3 c=vec3(0.);float n=0.;for(int i=0;i<16;i++){float a=float(i)*2.399,r=sqrt(float(i)/16.)*.0075;vec4 t=texture2D(tDiffuse,q+vec2(cos(a)*r,sin(a)*r*1.6));c+=min(t.rgb,vec3(4.));n+=1.;}c/=n;float d=length(w.xz);gl_FragColor=vec4(c*.2*k*smoothstep(6.5,.6,d),0.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor.a=0.;}`}});return e.rotation.x=-Math.PI/2,Object.assign(e.material,{transparent:!0,depthWrite:!1,blending:Yl,blendSrc:ta,blendDst:ta,blendEquation:Kn}),e}function oa(n,e,t,i,s){let r=document.createElement("canvas"),o=512;r.width=r.height=o;let a=r.getContext("2d");if(a.filter=`blur(${t}px)`,a.fillStyle="#000",s(a,o),!("filter"in a)||a.filter==="none"){a.clearRect(0,0,o,o);let h=a.createRadialGradient(o/2,o/2,0,o/2,o/2,o/2);h.addColorStop(0,"rgba(0,0,0,.6)"),h.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=h,a.fillRect(0,0,o,o)}let l=new He(new Yt(n,e),new cn({map:new oi(r),transparent:!0,depthWrite:!1,opacity:i,fog:!1,toneMapped:!1}));return l.rotation.x=-Math.PI/2,l.a=i,l}var rt=n=>document.querySelector(n),ui=n=>[...document.querySelectorAll(n)],On=document.documentElement,Lt=matchMedia("(prefers-reduced-motion: reduce)").matches,Ii=(n,e=0,t=1)=>n<e?e:n>t?t:n,at=(n,e,t)=>n+(e-n)*t,ke=(n,e,t)=>Ii((n-e)/(t-e)),zt=n=>n*n*(3-2*n),Gx=n=>n*n*n*(n*(n*6-15)+10),oc=n=>1-(1-n)**3,fa=n=>[n>>16&255,n>>8&255,n&255],Jt=(n,e,t)=>n.map((i,s)=>i+(e[s]-i)*t),Vx=n=>`rgb(${n.map(Math.round).join(",")})`,Ci=(n,e,t,i,s)=>ke(n,e,t)*(1-ke(n,i,s)),kt=1,Ge=1,$t=!1,Gt=scrollY,Fn={},Hx=!1,aa=[[5.2,461336,1777720,11821887,.9,16751196,2.2,6,196,.3,1],[6.3,2503516,11563130,16758888,1,16756838,3,9,196,.36,1],[8,3367311,8365245,15127476,.4,16769208,3.3,30,232,.6,1.02],[12,3107485,7973318,13031126,.1,16774110,3.5,56,300,.72,1],[16,3827343,10334388,15519904,.4,16768168,3.6,34,318,.72,1.05],[18.4,2830162,10576234,16030300,1,16750672,2.4,10,300,.34,.98],[20.2,197900,725542,2568266,.2,10335462,1.15,34,292,.2,1.1]],Wx=n=>{let e=0;for(;e<aa.length-2&&n>aa[e+1][0];)e++;let t=aa[e],i=aa[e+1],s=Ii((n-t[0])/(i[0]-t[0]));return t.map((r,o)=>[1,2,3,5].includes(o)?Jt(fa(r),fa(i[o]),s):at(r,i[o],s))},ac=[0,0,0],Xx=16777215,la=16119287,ca=[1.5,90.1,32.4,.5,0],Nr=[0,1.18,0,.5,0],Zu=()=>$t?[.62,2.2,1.7,-.5,.05]:[.72,1.95,1.9,-.5,.05],ga=[{id:"top",st:"field",a:0,b:0,k:[[0,[0,.5,6.7],[0,1.3,0],35,{h:6.25,az:180,fog:.03,go:.9,oy:.15,se:.108,rz:-2.6,d:[0,1.5,2.35,.1,.02],md:[0,1.95,1.9,.1,.02],grow:1.6,wide:1.5,my:.16}],[1,[0,.62,5.9],[0,1.45,0],35,{h:6.5,az:180,fog:.026,go:.9,oy:.1,se:.125,rz:-2,d:[0,1.75,2.1,-.12,.06],md:[0,2.3,1.7,-.12,.06],grow:1.6,wide:1.5,my:.12}]]},{id:"reach",st:"night",a:0,b:0,k:[[0,[1.2,1.7,8.6],[0,1.35,0],34,{h:20.2,oy:-.16,d:[0,1.5,0,.35,.04],wide:1.5,my:-.04}],[.1,[.6,1.8,8.4],[0,1.35,0],34,{h:20.2,oy:-.16,d:[0,1.6,0,.2,.04],wide:1.5,my:-.04}],[.8,[0,940,255],[0,0,0],42,{h:20.2,oy:-.215,d:[0,8,2,0,.04],wide:1.62,my:-.07}],[1,[0,915,248],[0,0,0],42,{h:20.2,oy:-.215,d:[0,8,2,0,.04],wide:1.62,my:-.07}]]},{id:"spray",st:"field",w:1,a:0,b:la,k:[[0,[-1.5,.66,4.5],[0,1.22,-.4],37,{h:6.55,fog:.022,go:1.7,oy:.05,d:[0,1.98,-.4,.25,.15],sp:1,grow:1.7,wide:1.5,my:.12}],[1,[1.3,.62,4.2],[0,1.22,-.4],37,{h:7,fog:.022,go:1.7,oy:.05,d:[0,1.98,-.4,-.2,.15],sp:1,grow:1.7,wide:1.5,my:.12}]]},{id:"inside",st:"light",a:la,b:la,k:[[0,[-2.4,1.5,6.4],[0,.98,0],25,{oy:-.1,my:-.06,wide:1.9,d:Nr}],[.16,[-2,1.6,6.5],[0,.98,0],25,{oy:-.1,my:-.06,wide:1.9,d:Nr}],[.42,[-.9,1.75,6.9],[0,1,0],25,{oy:-.1,my:-.06,wide:1.9,d:Nr,ex:1}],[.8,[1,1.7,6.9],[0,1,0],25,{oy:-.1,my:-.06,wide:1.9,d:Nr,ex:1}],[1,[2,1.5,6.5],[0,.98,0],25,{oy:-.1,my:-.06,wide:1.9,d:Nr}]]},{id:"land",st:"field",w:1,a:la,b:0,k:[[0,[0,34,12],ac,40,{h:8.5,fog:.004,ox:.2,wide:2.15,my:.18,d:[1.5,26.2,10.6,.8,0]}],[.2,[0,98,34],ac,40,{h:8.6,fog:.0022,oy:-.035,ox:.2,wide:2.15,my:.18,d:ca}],[.6,[0,98,34],ac,40,{h:8.9,fog:.0022,oy:-.035,ox:.2,wide:2.15,my:.18,d:ca}],[.86,[0,.74,5.6],[0,.62,0],32,{h:9.2,fog:.02,oy:.1,wide:1.6,my:.12,d:ca,grow:1.35}],[1,[0,.66,5],[0,.62,0],32,{h:9.4,fog:.02,oy:.1,wide:1.6,my:.12,d:ca,grow:1.35}]]},{id:"pehel",st:"dark",a:0,b:0,k:[[0,[-4.2,.5,5.2],[0,.6,0],25,{oy:-.03,lit:.02,wide:1.8}],[.24,[-3.4,.62,5.8],[0,.6,0],25,{oy:-.03,lit:.9,wide:1.8}],[.64,[3.2,.9,6],[0,.6,0],25,{oy:.1,lit:1,wide:1.95,my:.12}],[.82,[.42,.84,2.5],[0,.74,.9],20,{oy:-.16,lit:.34,wide:1.2,my:-.08}],[1,[0,.737,1.17],[0,.735,.9],22,{lit:.4,wide:1}]]},{id:"sense",st:"field",a:0,b:0,k:[[0,[0,.78,1.3],[0,.5,6],56,{h:12,fog:.02,wide:1.05}],[.5,[0,.78,1.3],[0,.42,6],54,{h:12,fog:.02,go:.35,wide:1.05}],[.7,[.1,.5,1.75],[.61,.3,3.05],30,{h:12,fog:.02,oy:.06,wide:1.2,my:.1}],[1,[.2,.46,1.95],[.61,.3,3.05],26,{h:12,fog:.02,oy:.06,wide:1.2,my:.1}]]},{id:"mind",st:"field",w:1,a:0,b:0,k:[[0,[-2.6,3.8,-9.2],[1.1,.2,1.6],33,{h:9.2,fog:.016,go:.7,oy:.13,wide:1.6,my:.12,grow:1.25}],[1,[-3.6,3,-8.2],[1.1,.2,1.4],33,{h:10,fog:.016,go:.7,oy:.13,wide:1.6,my:.12,grow:1.25}]]},{id:"arms",st:"field",a:0,b:0,k:[[0,[-6.8,1.55,3.6],[0,.62,-.8],34,{h:14.3,fog:.016,wide:1.8,oy:-.03}],[1,[-6.2,1.55,4.6],[0,.62,-.8],34,{h:18.3,fog:.016,wide:1.8,oy:-.03}]]},{id:"duo",st:"field",w:1,a:0,b:Xx,k:[[0,[-4.5,1.1,7.2],[.3,1.12,.5],27,{h:17.8,az:190,fog:.02,go:.5,oy:.05,ox:-.02,wide:1.95,my:.13,d:Zu,grow:1.35}],[1,[-3.3,.95,7.6],[.3,1.12,.5],27,{h:18.5,az:190,fog:.02,go:.5,oy:.05,ox:-.02,wide:1.95,my:.13,d:Zu,grow:1.35}]]},{id:"contact",st:"field",a:0,b:0,k:[[0,[0,.62,8.6],[0,1.2,0],33,{h:18.75,az:180,fog:.022,go:.5,oy:-.2,d:[1.5,1.35,1.9,-.3,.03],md:[.1,2.15,.6,-.2,.03],grow:1.6,wide:1.5,my:-.22}],[1,[0,.6,8.1],[0,1.2,0],33,{h:19.35,az:180,fog:.022,go:.5,oy:-.2,d:[1.45,1.42,1.9,-.25,.03],md:[.1,2.2,.6,-.2,.03],grow:1.6,wide:1.5,my:-.22}]]}],nd={h:12,az:0,se:.05,rz:0,fog:0,go:0,ox:0,oy:0,mx:0,my:0,wide:1.3,ex:0,sp:0,rx:0,ry:0,lit:1,grow:1};for(let n of ga)n.k=n.k.map(([e,t,i,s,r])=>({p:e,pos:t,tgt:i,fov:s,d:null,...nd,...r}));var $u=ga.map(n=>n.id),ha=ui("main section").map(n=>n.id);ga.forEach(n=>{let e=ha.indexOf(n.id);n.pre=$u.includes(ha[e-1]),n.post=$u.includes(ha[e+1])});var Vr=()=>{kt=On.clientWidth,Ge=innerHeight,$t=kt<=820;for(let n of ui("main section")){let e=n.getBoundingClientRect();Fn[n.id]={y:e.top+scrollY,h:e.height}}};function qx(){for(let n of ga){let e=Fn[n.id],t=n.id==="top"?-1e9:n.pre?e.y-Ge/2:e.y-Ge,i=n.post?e.y+e.h-Ge/2:e.y+e.h;if(Gt>=t&&Gt<i)return{s:n,p:Ii((Gt-e.y)/Math.max(1,e.h-Ge)),in:n.pre?ke(Gt,e.y-Ge*.46,e.y-Ge*.1):1,out:n.post?ke(Gt,e.y+e.h-Ge*.92,e.y+e.h-Ge*.56):0,open:n.w?zt(ke(Gt,e.y-Ge*(n.pre?.46:.7),e.y+Ge*.22)):1}}return null}function Yx(n,e){let t=n.k,i=0;for(;i<t.length-2&&e>=t[i+1].p;)i++;let s=t[i],r=t[i+1],o=Gx(ke(e,s.p,r.p)),a={},l=o,h=u=>{let f=$t&&u.md||u.d;return typeof f=="function"?f():f};Math.max(s.pos[1],r.pos[1])>20&&s.pos[1]!==r.pos[1]&&(l=(Math.exp(at(Math.log(s.pos[1]),Math.log(r.pos[1]),o))-s.pos[1])/(r.pos[1]-s.pos[1])),a.pos=s.pos.map((u,f)=>at(u,r.pos[f],l)),a.tgt=s.tgt.map((u,f)=>at(u,r.tgt[f],o)),a.fov=at(s.fov,r.fov,o);for(let u in nd)a[u]=at(s[u],r[u],u==="fog"?l:o);let c=h(s),d=h(r)||c;return a.d=c&&c.map((u,f)=>at(u,d[f],l)),a}var gc=rt("#gl"),Ju=rt("#sky"),lc=rt("#view"),Zx=rt("#bg"),Ut,nt,dt,Dt,Pi,Hn,ci,Tn,Nn,ft,Kt,li,Br,ts,id=[],is,wn,zr,ua=[],En,pa=1,dn,Li,$s,Js,uc,kr,It,hi,ns,sd=[],Zs={},ma,un={},Ku="",rd=[0,1,2,3].map(()=>new L);function $x(){Ut=new vr({canvas:gc,antialias:!0,alpha:!0,powerPreference:"high-performance"}),Ut.setClearColor(0,0),Ut.shadowMap.enabled=!0,Ut.shadowMap.type=ql,qu(),Ut.toneMapping=Zl;let n=innerWidth<=820;nt=new Si,nt.fog=new Vo(0,.014),dt=new qt(30,1,.04,3200),Zs={dark:rc(Ut,"dark"),light:rc(Ut,"light")},Dt=new Xs(16777215,3),Dt.castShadow=!0,Dt.shadow.mapSize.setScalar(n?1024:2048),Object.assign(Dt.shadow.camera,{left:-5.5,right:5.5,top:5.5,bottom:-5.5,near:1,far:60}),Dt.shadow.bias=-6e-4,Dt.shadow.normalBias=.012,nt.add(Dt,Dt.target),Pi=new Ko(16777215,3811868,.6),nt.add(Pi),Hn=new Xs(14674175,0),Hn.position.set(-6,3.4,-5),ci=new Xs(16773602,0),ci.position.set(6,3.8,-5),nt.add(Hn,ci),ft=Ru(),Tn=Pu(ft),Kt=Iu(ft),Nn=new Ye,Nn.add(Tn.g),nt.add(Nn);for(let s in Kt)Kt[s].g.visible=!1,Kt[s].a=0,Nn.add(Kt[s].g);Kt.bed.fruit.forEach(s=>{s.home=s.position.clone(),Tn.bed.add(s),s.visible=!1}),Tn.deck.visible=!1,li=Nu(n),nt.add(li.g),Br=Xu(),nt.add(Br.house,Br.yard),Br.update(0,0),ma=Yu(n),nt.add(ma),un.bot=oa(2.3,3.5,13,.62,(s,r)=>{s.globalAlpha=.55,s.fillRect(r*.28,r*.16,r*.44,r*.68),s.globalAlpha=1;for(let o of[.28,.625])for(let a of[.2,.615])s.fillRect(r*o,r*a,r*.095,r*.15)}),un.tool=oa(2.6,2.6,18,.5,(s,r)=>{s.globalAlpha=.6,s.fillRect(r*.26,r*.2,r*.48,r*.56)}),un.tool.position.set(0,.003,-2.5),un.drone=oa(4,4,46,.085,(s,r)=>{s.beginPath(),s.ellipse(r/2,r/2,r*.2,r*.2,0,0,7),s.fill()});for(let s in un)un[s].position.y=.003,nt.add(un[s]);let e=document.createElement("canvas");e.width=e.height=128;{let s=e.getContext("2d"),r=s.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.12,"rgba(255,255,255,.55)"),r.addColorStop(.35,"rgba(255,255,255,.14)"),r.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=r,s.fillRect(0,0,128,128)}let t=new oi(e),i=(s,r,o,a)=>{let l=new Wo(new yr({map:t,color:s,blending:ti,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}));return l.scale.setScalar(r),l.position.copy(o),a.add(l),l};for(let s of Tn.beacons)id.push(i(16751146,.9,new L(0,.05,0),s));uc=i(16770749,1.5,new L(0,.53,1.14),Tn.g),dn=Lu(ft),dn.g.rotation.order="YXZ",nt.add(dn.g);for(let s of dn.leds)sd.push(i(s.front?16726562:4063082,.3,new L(0,.004,0),s.m));{let s=n?2400:7500,r=[],o=[];for(let l=0;l<s;l++)r.push(Se(l,1),Se(l,2),Se(l,3)),o.push(l%4,Se(l,4)<.4?1:0);let a=new et;a.setAttribute("position",new Te(r,3)),a.setAttribute("e",new Te(o,2)),Li=new wi(a,new ut({transparent:!0,depthWrite:!1,uniforms:{t:xt.uT,n:{value:rd},on:{value:0},v:{value:0},px:{value:1},c:{value:new Ee}},vertexShader:"attribute vec2 e;uniform float t,on,v,px;uniform vec3 n[4];varying float a;varying float m;void main(){vec3 o=e.x<.5?n[0]:e.x<1.5?n[1]:e.x<2.5?n[2]:n[3];m=e.y;float L=mix(.75,1.7,m),u=fract(t/L+position.x),ag=u*L;float an=position.y*6.2832,r=sqrt(position.z)*mix(.5,.62,m)*pow(u,.62)+.012;vec3 p=o+vec3(cos(an)*r,0.,sin(an)*r);float fall=max(.1,o.y-.45);p.y-=fall*(1.-pow(1.-u,mix(1.5,2.2,m)))*mix(1.,.9,m);p.y+=m*smoothstep(.55,1.,u)*.16*position.x;p.z-=v*ag*mix(.35,.75,m)*u;p.x+=sin(t*.9+position.x*30.)*.06*m*u;vec4 q=modelViewMatrix*vec4(p,1.);a=on*smoothstep(0.,.05,u)*pow(1.-u,mix(.7,1.1,m));gl_Position=projectionMatrix*q;gl_PointSize=px*mix(1.1+position.x*1.5,12.+u*86.,m)/-q.z;}",fragmentShader:"uniform vec3 c;varying float a,m;void main(){float d=length(gl_PointCoord-.5);float k=m>.5?smoothstep(.5,0.,d)*.12:smoothstep(.5,.1,d)*.6;gl_FragColor=vec4(c,a*k);}"})),Li.frustumCulled=!1,nt.add(Li)}{let s={transparent:!0,depthWrite:!1,side:ct,blending:ti,premultipliedAlpha:!0},r="varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",o=new je(.03,1,1,64,1,!0);o.translate(0,-.5,0),$s=new He(o,new ut({...s,uniforms:{t:xt.uT,a:{value:0}},vertexShader:r,fragmentShader:"uniform float t,a;varying vec2 v;void main(){float b=exp(-abs(fract(v.y+t*.3)-.5)*16.);gl_FragColor=vec4(vec3(1.,.96,.86)*a*(.03+.16*v.y*v.y*v.y+b*.07+smoothstep(.025,.0,v.y)*.34),0.);}"})),nt.add($s),Js=new He(new et,new ut({...s,depthTest:!1,uniforms:{t:xt.uT,a:{value:0}},vertexShader:r,fragmentShader:"uniform float t,a;varying vec2 v;void main(){float h=exp(-abs(fract(t*.42)-v.x)*9.);gl_FragColor=vec4(vec3(1.,.97,.9)*a*(.22+h),0.);}"}));let a=innerWidth<=820?[.62,2.2,1.7]:[.72,1.95,1.9];Js.geometry=new Hs(new zs(new L(a[0],a[1]-.5,a[2]),new L(.1,1.8,1.35),new L(0,.82,.95)),60,.0055,8),Js.renderOrder=6,nt.add(Js)}ts=new Qo(16771524,0,22,.42,.75,1.3),ts.position.set(0,.62,1.15),ts.target.position.set(0,-.1,9),nt.add(ts,ts.target);{let s=n?120:260,r=[],o=[];for(let l=0;l<s;l++)r.push((Se(l,1)-.5)*13,Se(l,2)**1.6*3,(Se(l,3)-.5)*15),o.push(Se(l,4),Se(l,5));let a=new et;a.setAttribute("position",new Te(r,3)),a.setAttribute("s",new Te(o,2)),is=new wi(a,new ut({transparent:!0,depthWrite:!1,premultipliedAlpha:!0,blending:ti,uniforms:{t:xt.uT,c:{value:new Ee},a:{value:1},px:{value:1}},vertexShader:"attribute vec2 s;uniform float t,px;varying float v;void main(){vec3 p=position;p.x+=sin(t*.21+s.x*40.)*.5;p.y+=sin(t*.17+s.y*30.)*.18;p.z=mod(p.z-t*(.12+s.x*.22)+7.5,15.)-7.5;vec4 m=modelViewMatrix*vec4(p,1.);v=(.25+.75*s.y)*smoothstep(.3,1.6,-m.z)*smoothstep(13.,5.,-m.z);gl_Position=projectionMatrix*m;gl_PointSize=px*(3.+s.x*7.)/-m.z;}",fragmentShader:"uniform vec3 c;uniform float a;varying float v;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(c*v*a*smoothstep(.5,.05,d),0.);}"})),is.frustumCulled=!1,nt.add(is)}for(let s of[Sn/2,Sn/2*.5618]){let r=new Ye,o=new cn({color:16777215,transparent:!0,fog:!1,opacity:0,toneMapped:!1,depthTest:!1});for(let[a,l,h,c]of[[0,s,2*s,.22],[0,-s,2*s,.22],[s,0,.22,2*s],[-s,0,.22,2*s]]){let d=new He(new Yt(h,c),o);d.rotation.x=-Math.PI/2,d.position.set(a,.7,l),d.renderOrder=5,r.add(d)}r.m=o,nt.add(r),ua.push(r)}{let s=[];for(let c=1.3;c<17;c+=.25)s.push([0,c]);for(let c=0;c<=1.001;c+=.05)s.push([Ai-Math.cos(c*Math.PI)*Ai,17+Math.sin(c*Math.PI)*1.5]);for(let c=17;c>-12;c-=.25)s.push([2*Ai,c]);let r=[],o=[],a=[],l=0;s.forEach(([c,d],u)=>{let f=s[Math.min(u+1,s.length-1)],g=s[Math.max(u-1,0)],x=f[0]-g[0],m=f[1]-g[1],p=Math.hypot(x,m)||1;u&&(l+=Math.hypot(c-g[0],d-g[1]));for(let M of[-1,1])r.push(c+m/p*M*.2,.2,d-x/p*M*.2),o.push(M,l);if(u){let M=u*2;a.push(M-2,M-1,M,M-1,M+1,M)}});let h=new et;h.setAttribute("position",new Te(r,3)),h.setAttribute("uv",new Te(o,2)),h.setIndex(a),zr=new He(h,new ut({transparent:!0,depthWrite:!1,side:ct,uniforms:{t:xt.uT,p:{value:0},d:{value:l}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float t,p,d;varying vec2 v;void main(){float e=smoothstep(p*d,p*d-.6,v.y),s=smoothstep(1.,.55,abs(v.x)),h=exp(-abs(v.y-mod(t*5.,d+8.))*.7);float a=e*s*(.34+h*.6)+e*s*smoothstep(p*d-1.6,p*d,v.y)*.5;gl_FragColor=vec4(vec3(1.),a);}"})),zr.frustumCulled=!1,nt.add(zr)}{wn=new Ye,wn.k=0;let s=new hn(.062,18,14);for(let r=0;r<150;r++){let o=Se(r,31)*6.28,a=Math.sqrt(Se(r,32)),l=new He(s,r%5?ft.produce:ft.crate);l.position.set(Math.cos(o)*a*.62,0,-1.62+Math.sin(o)*a*.5),l.y=.04+(1-a)*.4*Se(r,33)**.4,l.s=.85+Se(r,34)*.5,l.castShadow=l.receiveShadow=!0,wn.add(l)}nt.add(wn)}{En=new Ye,En.position.set(.61,.04,3.05);for(let s=0;s<11;s++){let r=s===4,o=[],a=[],l=[],h=r?3.9:s*2.399+.4,c=r?.52:.4+Se(s,4)*.2,d=r?.72:.25+Se(s,8)*.6;for(let g=0;g<=14;g++){let x=g/14,m=d*c*(x*.35+x*x*.95),p=c*(x*1.18-x*x*(.28+d*.5)),M=.017*Math.sin(Math.PI*Math.min(.97,.16+x*.84)),v=Math.cos(h+1.57),b=Math.sin(h+1.57);for(let R of[-1,0,1]){o.push(Math.cos(h)*m+v*M*R,p-(R?0:M*.4),Math.sin(h)*m+b*M*R);let w=r?.35+.65*Se(g,R+5):0,E=at(.35,1,x*x);a.push(at(.35*E,1,w),at(.75*E,.6,w),at(.36*E,.1,w))}if(g<14){let R=g*3;l.push(R,R+1,R+3,R+1,R+4,R+3,R+1,R+2,R+4,R+2,R+5,R+4)}}let u=new et;u.setAttribute("position",new Te(o,3)),u.setAttribute("color",new Te(a,3)),u.setIndex(l);let f=new He(u,new cn({vertexColors:!0,side:ct,fog:!1,toneMapped:!1}));En.add(f)}En.glow=i(16753978,.5,new L(-.16,.38,-.15),En),nt.add(En)}kr=Vu(),nt.add(kr),It=Hu(Ut,n),hi=Wu(),hi.visible=!1,nt.add(hi);{let s=document.createElement("canvas");s.width=256,s.height=64;let r=s.getContext("2d");for(let a=0;a<60;a++){let l=40+Se(a,1)*176,h=26+Se(a,2)*14,c=10+Se(a,3)*24,d=r.createRadialGradient(l,h,0,l,h,c);d.addColorStop(0,"rgba(255,255,255,.11)"),d.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=d,r.fillRect(0,0,256,64)}let o=new oi(s);ns=new Ye;for(let a=0;a<18;a++){let l=new He(new Yt(1,1),new cn({map:o,transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1,opacity:.5})),h=-13-a*4.6,c=26+Se(a,5)*34;l.scale.set(c,1.6+Se(a,6)*2.2,1),l.position.set((Se(a,7)-.5)*80,.9+Se(a,8)*.9,h),l.x0=l.position.x,l.renderOrder=2,ns.add(l)}nt.add(ns)}n&&(pa=.88),xc()}function xc(){let n=Math.min(devicePixelRatio||1,2)*pa;Ut.setPixelRatio(n),Ut.setSize(kt,Ge,!1),dt.aspect=kt/Ge;let e=Ut.getDrawingBufferSize(new re);It.size(e.x,e.y),hi.u.px.value=n,is.material.uniforms.px.value=n*Ge/700*3,Li.material.uniforms.px.value=n*Ge/700*4.4}var cc=["weeder","bed","arms","load","clean"],dc=ui("#toolset button"),Jx=ui("#toolnote p"),ju=-1,ji=0,Ri=0,Qi=[0,0,1],Qu=!1;function Kx(n){let e=dc[n],t=rt("#toolset");dc.forEach((i,s)=>i.setAttribute("aria-pressed",s===n)),Jx.forEach((i,s)=>i.classList.toggle("on",s===n)),t.scrollWidth>t.clientWidth&&t.scrollTo({left:e.offsetLeft-(t.clientWidth-e.offsetWidth)/2,behavior:Lt?"auto":"smooth"})}var jx=n=>Math.min(4,Math.floor(ke(n,.02,.98)*5));dc.forEach((n,e)=>n.addEventListener("click",()=>{let t=Fn.arms;ev(t.y+(.02+(e+.5)/5*.96)*(t.h-Ge),700)}));var Et=new L,es=(n,e,t,i,s)=>{Et.set(e,t,i).project(dt),n.style.opacity=Et.z>1?0:s,n.style.transform=`translate(${((Et.x*.5+.5)*kt).toFixed(1)}px,${((-Et.y*.5+.5)*Ge).toFixed(1)}px)`},Qx=ui("[data-s]").map(n=>({e:n,s:n.dataset.s,w:n.dataset.w.split(" ").map(Number),o:-1})),fc=[];ui(".fill").forEach(n=>{let e=n.innerHTML.split(/(<[^>]+>[^<]*<\/[^>]+>|\s+)/).filter(t=>t&&t.trim());n.innerHTML=e.map(t=>`<span>${t}</span>`).join(" "),fc.push(...n.children)});var Tt={};for(let n of["bar","count","fw","scrim","black","nameB","td2","td3","td4","te1","te2","ttool","tleaf","t61","t23","ha","yr"])Tt[n]=rt("#"+n);var da=0,ed=0,pc=0,mc=0,Fr=0,Or=0,hc=0,td=0;addEventListener("pointermove",n=>{n.pointerType==="mouse"&&(pc=n.clientX/kt-.5,mc=n.clientY/Ge-.5)},{passive:!0});function od(n){if(Hx)return;requestAnimationFrame(od);let e=Math.min(.4,(n-ed)/1e3||.016),t=Math.min(.05,e);ed=n;let i=scrollY;Gt=Lt||Math.abs(i-Gt)>Ge*4?i:Gt+(i-Gt)*(1-Math.exp(-t*8)),Math.abs(i-Gt)<.2&&(Gt=i),da||(da=n);let s=window.__hold??(Lt?99:(n-da)/1e3),r=1-Math.exp(-e*5),o=1-Math.exp(-e*2.8),a=qx();{let P=Gt+24,B=!1;for(let K of ha){let te=Fn[K];P>=te.y&&P<te.y+te.h&&(B=["choose","compare","people","farmer"].includes(K))}a&&P<Fn[a.s.id].y+Fn[a.s.id].h&&P>=Fn[a.s.id].y-Ge/2&&(B=a.s.st==="light"||a.s.st==="field"&&(a.open<.7&&a.s.a>0||a.out>.3&&a.s.b>0)),Tt.bar.classList.toggle("lt",B),Tt.bar.classList.toggle("clear",Gt<Ge*.4)}{let P=Fn.story,B=ke(Gt,P.y-Ge*.25,P.y+P.h-Ge*1.25),K=fc.length;Gt>P.y-Ge&&Gt<P.y+P.h&&fc.forEach((te,se)=>{te.style.opacity=Lt?1:at(.17,1,ke(B*(K+6),se,se+6)).toFixed(3)})}let l=Lt?1:oc(ke(s,2,3.4));for(let P of Qx){let B=0,K=0;if(a&&a.s.id===P.s){let te=ke(a.p,P.w[0],P.w[1]),se=ke(a.p,P.w[2],P.w[3]);B=(P.w[1]<=0?1:zt(te))*(P.w[2]>=1?1:1-zt(se))*a.in*(1-a.out)*(a.s.w?ke(a.open,.55,1):1),K=((P.w[1]<=0?0:1-oc(te))*26-(P.w[2]>=1?0:se)*26)*(Lt?0:1),P.s==="top"&&P.w[1]<=0&&(B*=l,K+=(1-l)*20)}B!==P.o&&(P.o=B,P.e.style.opacity=B.toFixed(3),P.e.style.visibility=B<.01?"hidden":"visible"),B>.01&&(P.e.style.transform=K?`translate3d(0,${K.toFixed(1)}px,0)`:"")}if(!a)return;let{s:h,p:c}=a,d=h.id,u=Yx(h,c),f=h.st==="field",g=h.st==="night",x=h.st==="dark",m=h.st==="light",p=a.in*(1-a.out);if(Zx.style.background=Vx(Jt(fa(h.a),fa(h.b),f?ke(c,.4,.6):0)),h.w){let P=1-a.open,B=a.out,K=Math.max(P,B*.55),te=K*($t?5:9),se=K*13;lc.style.clipPath=K>.001?`inset(${se}vh ${te}vw ${se}vh ${te}vw round ${Math.min(36,K*220).toFixed(1)}px)`:"none"}else lc.style.clipPath="none";if(lc.style.opacity=p.toFixed(3),d==="land"){let P=zt(ke(c,.26,.48));xt.uKeep.value=c>.68?1:at(1,.5618,P),Tt.yr.textContent=Math.round(at(1961,2023,P)),Tt.ha.textContent=(.339*at(1,.5618,P)**2).toFixed(2)}else xt.uKeep.value=1;if(!Ut)return;Ku!==h.st&&(Ku=h.st,li.g.visible=f,kr.visible=f||g,hi.visible=g,Ju.style.background="none",gc.style.opacity=1,ma.visible=x,nt.environment=f?Zs.light:g?Zs.dark:Zs[h.st],ft.envK=-1),xt.uT.value+=Lt?0:t;let M=Lt?0:u.go;xt.uTravel.value=(xt.uTravel.value+M*t)%(Sn*8),xt.uGrow.value=u.grow;let v=M*t/.3;for(let P of Tn.wheels)P.rotation.x+=v;for(let P in Kt)for(let B of Kt[P].spin)B.rotation.x+=v;let b=d==="top"?Lt?1:oc(ke(s,.2,4.2)):1,R=M>0?Math.sin(n*.011)*.004+Math.sin(n*.0173)*.003:0;Nn.visible=!(d==="reach"||d==="spray"||d==="inside"||d==="land"&&c<.62),Nn.position.set(u.rx,R,($t?0:u.rz)-(1-b)*11),Nn.rotation.set(0,u.ry,M>0?Math.sin(n*.0052)*.0035:0);let w=d==="arms",E=d==="mind"||d==="duo"?"weeder":null;if(w){let P=jx(c);E=cc[P],P!==ju&&(ju=P,Kx(P))}if(w!==Qu){Qu=w;for(let P of cc)Kt[P].a=P===E?1:0;Ri=E==="arms"||E==="load"?1:0,ji=0,li.trees.visible=w}{let P=w?zt(ke(c,.37,.46))*(1-zt(ke(c,.58,.66))):0,B=w?zt(ke(c,.58,.69)):0;Br.update(P,B),xt.uFloor.value=B}for(let P of cc){let B=Kt[P],K=E===P;if(B.a+=((K?1:0)-B.a)*(K?o:r*1.8),B.a<.012&&!K&&(B.a=0),K&&!w&&(B.a=1),P!=="bed"){B.g.visible=B.a>0;let te=1-zt(Ii(B.a)),se=P==="arms"||P==="load";B.g.position.set(0,se?te*.2:0,se?0:-te*6),B.g.scale.setScalar(se?1-.999*te:1)}}Ri+=((w&&(E==="arms"||E==="load")?1:0)-Ri)*r,Tn.bed.visible=Ri<.97,Tn.bed.position.y=.7+zt(Ii(Ri))*1.7,Tn.bed.scale.setScalar(1-.999*zt(ke(Ri,.4,1))),Tn.deck.visible=Ri>.03,ji+=((E==="bed"&&Kt.bed.a>.75?1:0)-ji)*o*.6,Tn.bed.rotation.x=-ji*.56*(1-Ri);{let P=Kt.bed;for(let B=0;B<P.fruit.length;B++){let K=P.fruit[B],te=K.home,se=zt(ke(ji,.2+Se(B,9)*.35,.6+Se(B,9)*.4));K.visible=E==="bed"&&P.a>.05&&se<.98,K.position.set(te.x,at(te.y,.04,Math.min(1,se*1.6)),at(te.z,-.22,se))}wn.visible=w&&(E==="bed"&&ji>.3||wn.k>.02),wn.k+=((E==="bed"?ke(ji,.4,.95):0)-wn.k)*r,wn.visible&&wn.children.forEach((B,K)=>{let te=zt(Ii(wn.k*1.5-K/150*.5));B.scale.setScalar(Math.max(.001,te*B.s)),B.position.y=B.y+(1-te)*.35})}Kt.clean.brush&&(Kt.clean.brush.rotation.x-=t*7);for(let P of Kt.arms.arms){let B=xt.uT.value*.75+(P.side>0?0:2.1),K=Math.sin(B),te=Math.sin(B*.63+1);P.j0.rotation.y=(P.side>0?1.1:-1.1)+te*.5,P.j1.rotation.x=.34+K*.2,P.j2.rotation.x=1.15-K*.26,P.j3.rotation.x=.3+K*.25}if(dn.g.visible=!!u.d,u.d){let P=dn.g,B=xt.uT.value,K=u.pos[1]>20?.4:1,te=1-b;if(P.position.set(u.d[0]+Math.sin(B*.7)*.02*K,u.d[1]+Math.sin(B*1.1)*.025*K+te*2.4,u.d[2]-te*1.5),P.rotation.set(u.d[4]+Math.sin(B*.9)*.012+te*.12,u.d[3]+te*.25,Math.sin(B*.8+1)*.018),!Lt&&f&&u.pos[1]<20&&!u.ex){let se=d==="top"||d==="contact"?1:.5;P.position.x+=Fr*.6*se,P.position.y-=Or*.16*se,P.rotation.z-=(pc-Fr)*.5*se,P.rotation.x+=(mc-Or)*.3*se}dn.setEx(u.ex);for(let se of dn.props)se.o.rotation.y+=Lt?0:se.d*t*at(31,.5,ke(u.ex,0,.25));ft.blur.uniforms.a.value=at(x?.2:.3,0,ke(u.ex,0,.3)),ft.blur.uniforms.c.value.setHex(x?10133672:2106410),P.updateMatrixWorld(),rd.forEach((se,_e)=>se.copy(dn.nozzles[_e]).applyMatrix4(P.matrixWorld))}Li.visible=u.sp>.01,Li.material.uniforms.on.value=u.sp,Li.material.uniforms.v.value=M,xt.uWash.value.set(u.d?u.d[0]:0,u.d?u.d[2]:0,u.d&&f&&u.d[1]<4?(1-ke(u.d[1],1.7,3.4))*1.5:0);{let P=d==="duo"?ke(c,.1,.34):0;$s.visible=Js.visible=P>.01,P&&($s.position.copy(dn.g.position).y-=.5,$s.scale.set(.95,dn.g.position.y-.55,.95),$s.material.uniforms.a.value=P,Js.material.uniforms.a.value=ke(c,.34,.5))}un.bot.visible=(m||w)&&Nn.visible,un.drone.visible=m&&!!u.d,un.tool.visible=w;{let P=E==="bed";un.tool.material.opacity=un.tool.a*(P?wn.k*.7:Math.max(Kt.weeder.a,Kt.clean.a)),un.tool.position.z=P?-1.66:-2.5,un.tool.scale.setScalar(P?.72:1)}un.drone.scale.setScalar(1+u.ex*.25);let _={weeder:[-.42,0,1.12],bed:[.2,.22,1.34],arms:[.72,.08,.56],load:[.72,.26,.82],clean:[-.14,-.03,1.08]}[E],y=w&&_?$t?[_[0],_[1],_[2]*({weeder:1.3,arms:1.4,clean:1.3}[E]||1)]:_:[0,0,1];Qi=w?Qi.map((P,B)=>P+(y[B]-P)*o):[0,0,1],Fr+=(pc-Fr)*.04,Or+=(mc-Or)*.04;let I=Math.hypot(...u.pos.map((P,B)=>P-u.tgt[B])),F=u.tgt[2]+Qi[0],z=u.tgt[1]+Qi[1];dt.position.set(u.tgt[0]+(u.pos[0]-u.tgt[0])*Qi[2],z+(u.pos[1]-u.tgt[1])*Qi[2],F+(u.pos[2]-u.tgt[2])*Qi[2]),!Lt&&I<40&&(dt.position.x+=Fr*I*.04,dt.position.y-=Or*I*.02),dt.lookAt(u.tgt[0],z,F);let C=kt/Ge;dt.fov=$t?2*Math.atan(Math.tan(u.fov*Math.PI/360)*u.wide)*180/Math.PI:u.fov*(C<1.6?at(1.4,1,ke(C,1,1.6)):1);let N=$t?u.mx:u.ox,V=$t?u.my:u.oy;dt.setViewOffset(kt,Ge,-N*kt,V*Ge,kt,Ge),dt.updateMatrixWorld();let H=d==="sense"?1:0,W=Wx(u.h),Z=(P,B=1)=>{let K=P+B*10;if(ft.envK!==K){ft.envK=K;for(let te in ft)ft[te].isMaterial&&(ft[te].envMapIntensity=P*(te==="steel"||te==="bar"||te==="rim"?1.15:1));li.g.traverse(te=>{te.material&&"envMapIntensity"in te.material&&(te.material.envMapIntensity=P*.25)})}};if(f){let P=Jt(W[3],W[2],.18);nt.fog.color.setRGB(...P.map(J=>J/255),Mt),nt.fog.density=u.fog,Dt.color.setRGB(...W[5].map(J=>J/255),Mt),Dt.intensity=W[6]*1.08;let B=W[7]*Math.PI/180,K=(u.az||W[8])*Math.PI/180,te=d==="mind"?-1.1:-.2;Dt.target.position.set(0,0,te);let se=K+(u.az?.62:0);Dt.position.set(Math.sin(se)*Math.cos(B)*26,Math.sin(B)*26,te+Math.cos(se)*Math.cos(B)*26),Pi.intensity=W[9]*1.6,Pi.color.setRGB(...Jt(W[1],W[2],.7).map(J=>J/255),Mt),Ut.toneMappingExposure=W[10]*(u.pos[1]>20?1.5:1.06),Z(u.h<8||u.h>17?1.15:W[9]*.6);let _e=u.h<8||u.h>17,Le=_e&&!H?Zs.dark:Zs.light;nt.environment!==Le&&(nt.environment=Le,ft.envK=-1);let be=ke(u.h,18.8,19.8);Hn.color.setHex(be>.5?10336511:16757865),ci.color.copy(Hn.color),Hn.intensity=ci.intensity=_e&&!H?at(1.1,.9,be):0;let Ie=_e&&!H;ft.red.clearcoat=Ie?.1:1,ft.red.roughness=Ie?.62:.34,ft.red.emissive.setHex(10097160),ft.red.emissiveIntensity=Ie?.62:0,Ie&&(ft.red.envMapIntensity=.4),xt.uBack.value=_e&&!H?(1-be)*.5:0;{let J=Jt(P,[10,14,12],H),ee=Jt(Jt(W[1],[26,34,58],.5),[3,9,7],H);li.hills.forEach((Me,ue)=>{Me.visible=u.pos[1]<20,Me.material.uniforms.f.value.setRGB(...Jt(J,H?[2,6,5]:J,1).map(xe=>xe/255)),Me.material.uniforms.c.value.setRGB(...Jt(H?[2,6,5]:J,ee,H?.5:[.27,.38,.5,.62][ue]).map(xe=>xe/255))})}Et.set(0,0,-1).applyQuaternion(dt.quaternion),Et.y=0,Et.normalize().multiplyScalar(5e3).add(dt.position),Et.y=dt.position.y,Et.project(dt);let U=dt.position.y>20?-Ge:Ii((-Et.y*.5+.5)*Ge,-Ge,Ge*1.4),he=[2,6,5],Q=Jt(W[1],[1,3,3],H),le=Jt(W[2],he,H),j=Jt(P,he,H),Ae=W[4]*(1-H),ve=u.h>12;Et.set(Math.sin(K),u.se,Math.cos(K)).multiplyScalar(800).add(dt.position).project(dt);let T=Et.z<1?(Et.x*.5+.5)*kt:-kt*2,S=Et.z<1?(-Et.y*.5+.5)*Ge:U,k=Ae>.25&&Et.z<1&&u.pos[1]<20?b:0,oe=Ge*.062;{let J=kr.u,ee=(ue,xe)=>ue.value.setRGB(...xe.map(Re=>Re/255));ee(J.top,Q),ee(J.mid,le),ee(J.ho,j),ee(J.w,Jt(W[3],[255,186,138],.6)),J.hy.value=U/Ge,J.sun.value.set(T/kt,S/Ge,k),J.asp.value=kt/Ge,J.t.value=xt.uT.value,J.cl.value=H||u.pos[1]>20?0:1,J.st.value=ke(u.h,18.9,19.8)*.8,J.inv.value.copy(dt.projectionMatrixInverse),J.cw.value.copy(dt.matrixWorld);let Me=T>-kt*.4&&T<kt*1.4?1:0;It.sun.set(T/kt,S/Ge,k*Me*($t?.4:d==="top"?.56:.55)),ee(It.u.rc,Jt(W[5],[255,146,66],.75)),It.u.bl.value=H?1.5:u.pos[1]>20?.12:at(.28,.38,Ae),It.th.value=H?.42:.8,It.u.dof.value=It.lite||u.pos[1]>20?0:1,It.near.value=H?.8:d==="top"?2.3:d==="mind"?2.4:1.9,It.u.vg.value=H?.6:1,It.u.gr.value=H?.3:1,ns.visible=!H&&u.pos[1]<20&&d!=="mind",ns.children.forEach((ue,xe)=>{ue.position.x=ue.x0+Math.sin(xt.uT.value*.05+xe)*4,ue.material.opacity=(_e?.62:.3)*b,ue.material.color.setRGB(...Jt(j,W[3],.5).map(Re=>Math.min(1,Re/255*1.04)))})}is.material.uniforms.c.value.setRGB(...Jt(W[3],[255,240,210],.4).map(J=>J/255))}else if(g){ft.red.clearcoat=1,ft.red.emissiveIntensity=0,nt.fog.density=0,Dt.color.setHex(16753756),Dt.target.position.set(0,2,0),Dt.position.set(.6,-18,7),Dt.intensity=2.4,Pi.intensity=.3,Pi.color.setHex(9414360),Hn.color.setHex(10336511),ci.color.setHex(16757865),Hn.intensity=4,ci.intensity=3,Ut.toneMappingExposure=1.1,Z(1,5),ns.visible=!1;let P=ke(c,.1,.8),B=Math.max(1,Math.round(Math.exp(Math.log(hi.N)*(Lt?1:zt(P)*.55+P*.45))));hi.u.n.value=B,hi.u.t.value=xt.uT.value;let K=P**3,te=[at(.066,.25,K),at(.078,.15,K),at(.135,.13,K)];hi.gu.hz.value.setRGB(...te);let se=B.toLocaleString("en-IN");Tt.count.textContent!==se&&(Tt.count.textContent=se,Tt.fw.textContent=B===1?"farmer reached.":"farmers reached."),Et.set(0,0,-1).applyQuaternion(dt.quaternion),Et.y=0,Et.normalize().multiplyScalar(3e3).add(dt.position),Et.y=dt.position.y-40,Et.project(dt);let _e=kr.u;_e.top.value.setRGB(.008,.012,.035),_e.mid.value.setRGB(.028,.038,.085),_e.ho.value.setRGB(...te),_e.hy.value=-Et.y*.5+.5,_e.sun.value.set(0,0,0),_e.asp.value=kt/Ge,_e.t.value=xt.uT.value,_e.cl.value=0,_e.st.value=1,_e.inv.value.copy(dt.projectionMatrixInverse),_e.cw.value.copy(dt.matrixWorld),It.sun.z=0,It.u.bl.value=at(1.5,.8,K),It.th.value=.22,It.u.dof.value=0,It.u.vg.value=.9,It.u.gr.value=.35}else{ns.visible=!1,ft.red.clearcoat=1,ft.red.roughness=.34,ft.red.emissiveIntensity=0;let P=x?u.lit*b:1;nt.fog.density=0,Dt.color.set(16777215),Dt.target.position.set(0,0,-.6),Dt.position.set(x?-6:-7,20,x?7:12),Dt.intensity=x?.5*P:1.15,Pi.intensity=x?.03+.1*P:.5,Pi.color.set(16777215),Ut.toneMappingExposure=10+(x?1:.98),Z(x?.05+.95*P*P:.82,x?2:3);let B=0;Hn.color.setHex(14674175),ci.color.setHex(16773602),Hn.intensity=x?1.6+1.6*P+B:0,ci.intensity=x?(1.3+1.6*P)*at(1,.3+.7*ke(P,0,.4),d==="pehel"?1:0):0,ma.material.uniforms.k.value=.35+.65*P;let K=50+($t?u.mx:u.ox)*100;Ju.style.background=x?`radial-gradient(ellipse 64vw 46vh at ${K}% ${$t?58:66}%,rgba(58,62,72,${(.62*P).toFixed(3)}),transparent 72%)`:"radial-gradient(ellipse 62vw 60vh at 50% 56%,#fff 12%,#f5f5f7 78%)"}let ne=f&&!H?Math.max(d==="top"?.75:0,ke(u.h,18.2,19.4)):0;ft.lamp.emissiveIntensity=x||g?5:f?1.2+ne*9:0,uc.material.opacity=ne,uc.scale.set(d==="top"?1.5:2.6,d==="top"?.7:1.3,1),ts.intensity=ne*(d==="top"?3:9),ts.position.z=1.15+Nn.position.z;let ie=P=>Lt?.4:Math.max(0,Math.sin(n*.003+P*1.57))**8;id.forEach((P,B)=>{P.material.opacity=m?0:ie(B)*(x?.55:.35)}),ft.amber.emissiveIntensity=.3+ie(.5)*(m?.3:.9),sd.forEach(P=>{P.material.opacity=(m?.12:x?.55:u.pos[1]>20?.2:.4)*(1-u.ex)}),is.visible=f&&!H&&u.pos[1]<20,is.material.uniforms.a.value=.3,Li.material.uniforms.c.value.setRGB(...Jt([255,255,255],W[5],.25).map(P=>P/255)),xt.uScan.value=H?Math.exp(zt(ke(c,.02,.24))*6.9)-.8:0,xt.uRow.value=H?Ci(c,.16,.24,.42,.54):0,xt.uWeed.value=H?zt(Ci(c,.3,.4,.56,.66)):0,En.visible=!!H&&xt.uScan.value>1&&c>.16,En.visible&&(En.glow.material.opacity=ke(c,.56,.7)*(.35+.25*Math.sin(n*.004))),es(Tt.tleaf,En.position.x-.25,En.position.y+.29,En.position.z-.235,H&&!$t?Ci(c,.68,.76,.94,1):0);let pe=d==="land"?Ci(c,.18,.26,.56,.62):0;ua[0].m.opacity=pe*.45,ua[1].m.opacity=pe*zt(ke(c,.26,.48)),ua.forEach(P=>P.visible=P.m.opacity>.01),es(Tt.t61,-Sn/2,.7,-Sn/2,pe),es(Tt.t23,-Sn/2*.5618,.7,-Sn/2*.5618,pe*ke(c,.4,.48)),zr.visible=d==="mind",zr.material.uniforms.p.value=zt(ke(c,.06,.6));{let P=d==="inside"?Ci(c,.38,.46,.74,.8):0,B=dn.g.position,K=Math.cos(dn.g.rotation.y),te=Math.sin(dn.g.rotation.y),se=(Le,be,Ie,U,he)=>es(Le,B.x+be*K+U*te,B.y+Ie,B.z-be*te+U*K,he);if(u.d)se(Tt.td2,1.08,.16,.02,P),se(Tt.td3,-.1,-.78,.12,P),se(Tt.td4,.08,-.44,.74,$t?0:P);else for(let Le of["td2","td3","td4"])Tt[Le].style.opacity=0;let _e=d==="duo"?Ci(c,.4,.52,.9,.98):0;es(Tt.te1,B.x+.3,B.y-.2,B.z,$t?0:_e),es(Tt.te2,-.3,1.16,.5,$t?0:_e)}if(es(Tt.ttool,Nn.position.x,.52,Nn.position.z-2.25,w&&!$t?Ci(c,.08,.17,.27,.34)*p:0),Tt.scrim.style.opacity=d==="contact"||g?0:f&&!H?(d==="land"?at(0,1,ke(c,.66,.8)):1)*ke(a.open,.5,1):0,Tt.scrim.className=d==="land"&&c<.62?"side":"",d==="land"&&c<.62&&(Tt.scrim.style.opacity=Ci(c,.12,.24,.52,.6)),Tt.black.style.opacity=d==="top"&&!Lt?1-zt(ke(s,.1,2.2)):d==="pehel"?ke(c,.955,1):d==="sense"?1-ke(c,0,.05):0,(f||g)&&!w?(It.u.t.value=Lt?0:n*.001,It.render(nt,dt)):(Ut.setRenderTarget(null),Ut.render(nt,dt)),!Lt&&!window.__lock&&(td++,s>4&&(hc+=t),td%50===0&&s>5)){let P=50/hc;hc=0,P<38&&pa>.5?(pa*=.85,xc()):P<30&&!li.lite&&(li.lite=It.lite=1,li.g.children.forEach(B=>{B.customDepthMaterial&&(B.castShadow=!1)}))}}var Ks=0,js=0,ad=ui("[data-play]"),Gr=()=>{Ks&&(Ks=0,cancelAnimationFrame(js),ad.forEach(n=>n.setAttribute("aria-pressed",!1)),rt("#playing").hidden=!0,On.style.scrollBehavior="")};function ev(n,e){if(cancelAnimationFrame(js),Lt){scrollTo(0,n);return}let t=scrollY,i=performance.now();On.style.scrollBehavior="auto";let s=r=>{let o=Ii((r-i)/e);scrollTo(0,at(t,n,zt(o))),o<1?js=requestAnimationFrame(s):On.style.scrollBehavior=""};js=requestAnimationFrame(s)}ad.forEach(n=>n.addEventListener("click",()=>{if(Ks)return Gr();Ks=1,n.setAttribute("aria-pressed",!0),rt("#playing").hidden=!1,On.style.scrollBehavior="auto";let e=scrollY>Fn.contact.y-Ge?0:scrollY,t=performance.now(),i=0,s=Fn.contact.y,r=o=>{if(!Ks)return;let a=Math.min(.05,(o-t)/1e3);t=o,i+=(s/100-i)*Math.min(1,a*1.5),e+=i*a,scrollTo(0,e),e<s?js=requestAnimationFrame(r):Gr()};js=requestAnimationFrame(r)}));for(let n of["wheel","touchstart","keydown"])addEventListener(n,e=>{Ks&&(n==="wheel"||!(e.target.closest&&e.target.closest("[data-play]")))&&Gr()},{passive:!0});rt("#playing").addEventListener("click",Gr);ui('a[href^="#"]').forEach(n=>n.addEventListener("click",e=>{let t=rt(n.getAttribute("href"));if(!t)return;e.preventDefault(),Gr();let i=t.id==="main"?0:t.getBoundingClientRect().top+scrollY,s=Math.abs(i-scrollY)>Ge*2,r=rt("#cut"),o=()=>{On.style.scrollBehavior="auto",scrollTo(0,i),Gt=i,On.style.scrollBehavior="",t.id==="contact"&&rt("#who").focus({preventScroll:!0})};if(!s){scrollTo({top:i,behavior:Lt?"auto":"smooth"});return}if(Lt)return o();r.classList.add("on"),setTimeout(()=>{o(),setTimeout(()=>r.classList.remove("on"),90)},260)}));{let n=rt("#who"),e=rt("#need"),t=rt("#place"),i=rt("#send"),s=rt("#sent"),r=rt("#form").dataset.tel,o=rt("#form").dataset.telText,a={farmer:["I farm in","and I want to",[["register my interest","Register my interest"],["buy a drone","Buy a drone"],["get my drone repaired","Fix my drone"],["hear first about Pehelwan","Tell me first"]],"your village"],dealer:["My shop is in","and I want to",[["sell Mama drones","Become a dealer"],["repair Mama drones","Become a service centre"]],"your town"],factory:["My site is in","and I need help with",[["moving heavy loads","Put it on my floor"],["cleaning floors and yards","Put it on my floor"]],"your city"],investor:["I am based in","and I want to see",[["the deck","Send me the deck"],["the machines","Show me the machines"]],"your city"],engineer:["I live in","and I build",[["drones","Let me build it"],["robot arms","Let me build it"],["motors and batteries","Let me build it"],["autonomy software","Let me build it"]],"your city"]},l=u=>{let f=document.createElement("span");f.style.cssText="position:absolute;visibility:hidden;white-space:pre;font:inherit;letter-spacing:inherit",f.textContent=u.tagName==="SELECT"?u.options[u.selectedIndex].text:u.value||u.placeholder,u.parentNode.append(f),u.style.width=Math.ceil(f.offsetWidth+(u.tagName==="SELECT"?30:8))+"px",f.remove()},h=()=>{i.textContent=a[n.value][2][e.selectedIndex][1],s.textContent="",l(e)},c=()=>{let u=a[n.value];rt("#j1").textContent=u[0],rt("#j2").textContent=u[1],e.replaceChildren(...u[2].map(f=>new Option(f[0]))),t.placeholder=u[3],h(),[n,t].forEach(l)};n.addEventListener("change",c),e.addEventListener("change",h),t.addEventListener("input",()=>l(t)),c(),document.fonts&&document.fonts.ready.then(()=>[n,e,t].forEach(l)),addEventListener("resize",()=>[n,e,t].forEach(l));let d=()=>`Hello Mama Robotics. I am ${n.options[n.selectedIndex].text}. ${rt("#j1").textContent} ${t.value.trim()} ${rt("#j2").textContent} ${e.value}.`;rt("#form").addEventListener("submit",u=>{if(u.preventDefault(),!t.value.trim()){s.textContent="Add your place so we know where to come.",t.focus();return}let f=d(),g=matchMedia("(pointer: coarse)").matches,x=()=>s.textContent=g?`Press send in your messages app, or call ${o}.`:`Message copied. Send it to ${o}, or call the same number.`;(navigator.clipboard?navigator.clipboard.writeText(f):Promise.reject()).then(x,()=>s.textContent=`Send this to ${o}: ${f}`),g&&(location.href=`sms:${r}?&body=${encodeURIComponent(f)}`)}),ui("[data-need]").forEach(u=>u.addEventListener("click",()=>{n.value=u.dataset.who||"farmer",c(),e.selectedIndex=+u.dataset.need,h()}))}fetch("assets/film.mp4",{method:"HEAD"}).then(n=>{n.ok&&(rt("#filmlink").hidden=!1)}).catch(()=>{});rt("#filmlink").addEventListener("click",()=>{let n=rt("#filmbox"),e=n.querySelector("video");e.src="assets/film.mp4",n.showModal(),e.play().catch(()=>{})});rt("#filmbox").addEventListener("close",()=>rt("#filmbox video").pause());Vr();try{$x()}catch(n){Ut=null,On.classList.add("nogl"),console.warn("3D is off:",n.message)}gc.addEventListener("webglcontextlost",()=>{On.classList.add("nogl"),Ut=null});addEventListener("resize",()=>{(On.clientWidth!==kt||Math.abs(innerHeight-Ge)>120||!$t)&&(Vr(),Ut&&xc())});addEventListener("load",Vr);document.fonts&&document.fonts.ready.then(Vr);new ResizeObserver(Vr).observe(rt("main"));On.classList.add("ready");window.__mr={to:(n,e)=>{let t=Fn[n];scrollTo({top:t.y+e*(t.h-Ge),behavior:"instant"}),Gt=scrollY},age:n=>{da=performance.now()-n*1e3}};requestAnimationFrame(od);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
