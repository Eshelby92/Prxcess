var Ol=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var Ee=Ol(()=>{});function Up(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Op(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function gr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function rd(){let i=gr("canvas");return i.style.display="block",i}function Gc(...i){let t="THREE."+i.shift();Fs?Fs("log",t,...i):console.log(t,...i)}function ad(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Gt(...i){i=ad(i);let t="THREE."+i.shift();if(Fs)Fs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function kt(...i){i=ad(i);let t="THREE."+i.shift();if(Fs)Fs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Qn(...i){let t=i.join(" ");t in nu||(nu[t]=!0,Gt(...i))}function od(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Fr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Je[i&255]+Je[i>>8&255]+Je[i>>16&255]+Je[i>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[n&255]+Je[n>>8&255]+Je[n>>16&255]+Je[n>>24&255]).toLowerCase()}function ie(i,t,e){return Math.max(t,Math.min(e,i))}function Bp(i,t){return(i%t+t)%t}function zl(i,t,e){return(1-e)*i+e*t}function Qo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Vc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function kp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Vc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function zp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Vc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function Gp(){let i={enabled:!0,workingColorSpace:os,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===he&&(s.r=bi(s.r),s.g=bi(s.g),s.b=bi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===he&&(s.r=Ns(s.r),s.g=Ns(s.g),s.b=Ns(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wn?pr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[os]:{primaries:t,whitePoint:n,transfer:pr,toXYZ:su,fromXYZ:ru,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:t,whitePoint:n,transfer:he,toXYZ:su,fromXYZ:ru,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),i}function bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ns(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Hl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$a.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Gt("Texture: Unable to serialize Texture."),{})}function Yl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function nc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ss.fromArray(i,r);let o=s.x*Math.abs(ss.x)+s.y*Math.abs(ss.y)+s.z*Math.abs(ss.z),l=t.dot(ss),c=e.dot(ss),u=n.dot(ss);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}function sm(i,t,e,n,s,r,a,o){let l;if(t.side===rn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Vi,o),l===null)return null;Ea.copy(o),Ea.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ea);return c<e.near||c>e.far?null:{distance:c,point:Ea.clone(),object:i}}function Ra(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,ya),i.getVertexAttribute("position",l,ba),i.getVertexAttribute("position",c,Ma);let u=sm(i,t,e,n,ya,ba,Ma,vu);if(u){let d=new W;vr.getBarycoord(vu,ya,ba,Ma,d),s&&(i.getVertexAttribute("uv",o,Sa),i.getVertexAttribute("uv",l,wa),i.getVertexAttribute("uv",c,Ta),u.uv=new jt().addScaledVector(Sa,d.x).addScaledVector(wa,d.y).addScaledVector(Ta,d.z)),r&&(i.getVertexAttribute("uv1",o,Sa),i.getVertexAttribute("uv1",l,wa),i.getVertexAttribute("uv1",c,Ta),u.uv1=new jt().addScaledVector(Sa,d.x).addScaledVector(wa,d.y).addScaledVector(Ta,d.z)),a&&(i.getVertexAttribute("normal",o,gu),i.getVertexAttribute("normal",l,_u),i.getVertexAttribute("normal",c,xu),u.normal=new W().addScaledVector(gu,d.x).addScaledVector(_u,d.y).addScaledVector(xu,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new W,materialIndex:0};vr.getNormal(ya,ba,Ma,f.normal),u.face=f,u.barycoord=d}return u}function fs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(bu(s))s.isRenderTargetTexture?(Gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(bu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Qe(i){let t={};for(let e=0;e<i.length;e++){let n=fs(i[e]);for(let s in n)t[s]=n[s]}return t}function bu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function am(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Hc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}function Ps(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ia(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function ud(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function cm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function hm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=ud(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=cm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function Mu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Su(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function qc(i,t,e,n){let s=vm(n);switch(e){case Dc:return i*t;case Uc:return i*t/s.components*s.byteLength;case yo:return i*t/s.components*s.byteLength;case Wi:return i*t*2/s.components*s.byteLength;case bo:return i*t*2/s.components*s.byteLength;case Nc:return i*t*3/s.components*s.byteLength;case Hn:return i*t*4/s.components*s.byteLength;case Mo:return i*t*4/s.components*s.byteLength;case Ir:case Pr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Lr:case Dr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wo:case Ao:return Math.max(i,16)*Math.max(t,8)/4;case So:case To:return Math.max(i,8)*Math.max(t,8)/2;case Eo:case Ro:case Io:case Po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Co:case Nr:case Lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Do:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case No:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Uo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Fo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Oo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Bo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ko:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case zo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Go:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Wo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Xo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case qo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case $o:case Yo:case Jo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Zo:case Ko:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ur:case jo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function vm(i){switch(i){case gn:case Cc:return{byteLength:1,components:1};case Xs:case Ic:case Vn:return{byteLength:2,components:1};case xo:case vo:return{byteLength:2,components:4};case Gn:case _o:case Cn:return{byteLength:4,components:1};case Pc:case Lc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Au,pc,Eu,Er,Ru,Hs,Vi,rn,Xe,hs,Ws,mc,gc,_c,Cu,us,Iu,Pu,Lu,Du,Nu,Uu,Fu,Ou,xc,vc,Bu,ku,zu,Gu,Vu,Hu,Wu,Xu,qu,Fa,Oa,Ba,Us,ka,za,Ga,Va,yc,$u,Yu,ri,bc,Mc,Sc,mo,wc,Tc,Ac,Ec,wi,Hi,Rr,Cr,Ha,Tn,Wa,Se,go,Rc,ze,Ju,Ti,gn,Cc,Ic,Xs,_o,Gn,Cn,Vn,xo,vo,ds,Pc,Lc,Dc,Nc,Hn,ti,ai,Uc,yo,Wi,bo,Mo,Ir,Pr,Lr,Dr,So,wo,To,Ao,Eo,Ro,Co,Io,Po,Nr,Lo,Do,No,Uo,Fo,Oo,Bo,ko,zo,Go,Vo,Ho,Wo,Xo,qo,$o,Yo,Jo,Zo,Ko,Ur,jo,fr,Xa,Na,lc,cc,hc,uc,Zu,Fc,Ku,Wn,on,os,pr,he,Ua,ju,Qu,td,ed,Oc,nd,id,Bc,kc,sd,zc,An,mr,Fp,nu,Fs,ld,ei,Je,kl,qa,$c,jt,ni,Yc,W,Gl,iu,Jc,Ht,Vl,su,ru,ne,bs,$a,Vp,Os,Hp,Wl,je,Zc,ge,Ya,pn,_r,Ja,po,be,Ms,Fn,Wp,Xp,Li,ca,dn,au,ou,Fi,xr,qp,lu,Ss,mi,ha,cr,$p,Yp,cu,hu,uu,du,Jp,ws,Xl,ql,$l,ii,yi,Zp,Bs,cd,On,ns,ae,Ze,si,Bn,gi,Jl,_i,Ts,As,fu,Zl,Kl,jl,Ql,tc,ec,vr,Mi,xi,kn,ua,Es,Rs,Cs,Di,Ni,is,hr,da,fa,ss,Kp,Ie,pa,jp,ke,yr,br,En,Qp,ur,ic,ks,tm,wn,sc,Is,fn,dr,Kn,ma,ga,Rn,rc,em,nm,zn,im,ls,vi,ac,_a,xa,Za,Oi,pu,rs,va,mu,ya,ba,Ma,gu,_u,xu,Sa,wa,Ta,oc,Aa,vu,Ea,We,zs,as,rm,Ca,cs,yu,Ka,Mr,Si,Sr,wr,Gs,Bi,hd,om,lm,ln,ja,Qa,to,ki,eo,no,io,so,mn,zi,ro,ao,oo,Tr,Gi,lo,co,dd,ho,Pa,La,jn,Ar,Ui,wu,Tu,Ke,uo,Ls,Ds,Vs,fo,Wc,um,Xc,dm,fm,pm,mm,gm,_m,xm,Da,dc,me,wy,Kc,fc,jc=Ol(()=>{Ee();Au=0,pc=1,Eu=2,Er=1,Ru=2,Hs=3,Vi=0,rn=1,Xe=2,hs=0,Ws=1,mc=2,gc=3,_c=4,Cu=5,us=100,Iu=101,Pu=102,Lu=103,Du=104,Nu=200,Uu=201,Fu=202,Ou=203,xc=204,vc=205,Bu=206,ku=207,zu=208,Gu=209,Vu=210,Hu=211,Wu=212,Xu=213,qu=214,Fa=0,Oa=1,Ba=2,Us=3,ka=4,za=5,Ga=6,Va=7,yc=0,$u=1,Yu=2,ri=0,bc=1,Mc=2,Sc=3,mo=4,wc=5,Tc=6,Ac=7,Ec=300,wi=301,Hi=302,Rr=303,Cr=304,Ha=1e3,Tn=1001,Wa=1002,Se=1003,go=1004,Rc=1005,ze=1006,Ju=1007,Ti=1008,gn=1009,Cc=1010,Ic=1011,Xs=1012,_o=1013,Gn=1014,Cn=1015,Vn=1016,xo=1017,vo=1018,ds=1020,Pc=35902,Lc=35899,Dc=1021,Nc=1022,Hn=1023,ti=1026,ai=1027,Uc=1028,yo=1029,Wi=1030,bo=1031,Mo=1033,Ir=33776,Pr=33777,Lr=33778,Dr=33779,So=35840,wo=35841,To=35842,Ao=35843,Eo=36196,Ro=37492,Co=37496,Io=37488,Po=37489,Nr=37490,Lo=37491,Do=37808,No=37809,Uo=37810,Fo=37811,Oo=37812,Bo=37813,ko=37814,zo=37815,Go=37816,Vo=37817,Ho=37818,Wo=37819,Xo=37820,qo=37821,$o=36492,Yo=36494,Jo=36495,Zo=36283,Ko=36284,Ur=36285,jo=36286,fr=2300,Xa=2301,Na=2302,lc=2303,cc=2400,hc=2401,uc=2402,Zu=3200,Fc=0,Ku=1,Wn="",on="srgb",os="srgb-linear",pr="linear",he="srgb",Ua=7680,ju=519,Qu=512,td=513,ed=514,Oc=515,nd=516,id=517,Bc=518,kc=519,sd=35044,zc="300 es",An=2e3,mr=2001;Fp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Fp.Float16Array=Float16Array);nu={},Fs=null;ld={[Fa]:Fa,[Ba]:Ga,[ka]:ka,[Us]:za,[Oa]:Oa,[Ga]:Ba,[Va]:Va,[za]:Us},ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kl=Math.PI/180,qa=180/Math.PI;$c=class $c{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};$c.prototype.isVector2=!0;jt=$c,ni=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],f=r[a+0],g=r[a+1],_=r[a+2],b=r[a+3];if(d!==b||l!==f||c!==g||u!==_){let p=l*f+c*g+u*_+d*b;p<0&&(f=-f,g=-g,_=-_,b=-b,p=-p);let m=1-o;if(p<.9995){let M=Math.acos(p),I=Math.sin(M);m=Math.sin(m*M)/I,o=Math.sin(o*M)/I,l=l*m+f*o,c=c*m+g*o,u=u*m+_*o,d=d*m+b*o}else{l=l*m+f*o,c=c*m+g*o,u=u*m+_*o,d=d*m+b*o;let M=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=M,c*=M,u*=M,d*=M}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],f=r[a+1],g=r[a+2],_=r[a+3];return t[e]=o*_+u*d+l*g-c*f,t[e+1]=l*_+u*f+c*d-o*g,t[e+2]=c*_+u*g+o*f-l*d,t[e+3]=u*_-o*d-l*f-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),f=l(n/2),g=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=f*u*d+c*g*_,this._y=c*g*d-f*u*_,this._z=c*u*_+f*g*d,this._w=c*u*d-f*g*_;break;case"YXZ":this._x=f*u*d+c*g*_,this._y=c*g*d-f*u*_,this._z=c*u*_-f*g*d,this._w=c*u*d+f*g*_;break;case"ZXY":this._x=f*u*d-c*g*_,this._y=c*g*d+f*u*_,this._z=c*u*_+f*g*d,this._w=c*u*d-f*g*_;break;case"ZYX":this._x=f*u*d-c*g*_,this._y=c*g*d+f*u*_,this._z=c*u*_-f*g*d,this._w=c*u*d+f*g*_;break;case"YZX":this._x=f*u*d+c*g*_,this._y=c*g*d+f*u*_,this._z=c*u*_-f*g*d,this._w=c*u*d-f*g*_;break;case"XZY":this._x=f*u*d-c*g*_,this._y=c*g*d-f*u*_,this._z=c*u*_+f*g*d,this._w=c*u*d+f*g*_;break;default:Gt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],d=e[10],f=n+o+d;if(f>0){let g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(u-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(n>o&&n>d){let g=2*Math.sqrt(1+n-o-d);this._w=(u-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>d){let g=2*Math.sqrt(1+o-n-d);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+u)/g}else{let g=2*Math.sqrt(1+d-n-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Yc=class Yc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(iu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(iu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Gl.copy(this).projectOnVector(t),this.sub(Gl)}reflect(t){return this.sub(Gl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Yc.prototype.isVector3=!0;W=Yc,Gl=new W,iu=new ni,Jc=class Jc{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],f=n[2],g=n[5],_=n[8],b=s[0],p=s[3],m=s[6],M=s[1],I=s[4],E=s[7],C=s[2],S=s[5],h=s[8];return r[0]=a*b+o*M+l*C,r[3]=a*p+o*I+l*S,r[6]=a*m+o*E+l*h,r[1]=c*b+u*M+d*C,r[4]=c*p+u*I+d*S,r[7]=c*m+u*E+d*h,r[2]=f*b+g*M+_*C,r[5]=f*p+g*I+_*S,r[8]=f*m+g*E+_*h,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,f=o*l-u*r,g=c*r-a*l,_=e*d+n*f+s*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/_;return t[0]=d*b,t[1]=(s*c-u*n)*b,t[2]=(o*n-s*a)*b,t[3]=f*b,t[4]=(u*e-s*l)*b,t[5]=(s*r-o*e)*b,t[6]=g*b,t[7]=(n*l-c*e)*b,t[8]=(a*e-n*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Qn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vl.makeScale(t,e)),this}rotate(t){return Qn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vl.makeRotation(-t)),this}translate(t,e){return Qn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Jc.prototype.isMatrix3=!0;Ht=Jc,Vl=new Ht,su=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ru=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ne=Gp();$a=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{bs===void 0&&(bs=gr("canvas")),bs.width=t.width,bs.height=t.height;let s=bs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=bs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=gr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=bi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(bi(e[n]/255)*255):e[n]=bi(e[n]);return{data:e,width:t.width,height:t.height}}else return Gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Vp=0,Os=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=Fr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Hl(s[a].image)):r.push(Hl(s[a]))}else r=Hl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};Hp=0,Wl=new W,je=class i extends ei{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Tn,s=Tn,r=ze,a=Ti,o=Hn,l=gn,c=i.DEFAULT_ANISOTROPY,u=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=Fr(),this.name="",this.source=new Os(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wl).x}get height(){return this.source.getSize(Wl).y}get depth(){return this.source.getSize(Wl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Gt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Gt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ec)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ha:t.x=t.x-Math.floor(t.x);break;case Tn:t.x=t.x<0?0:1;break;case Wa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ha:t.y=t.y-Math.floor(t.y);break;case Tn:t.y=t.y<0?0:1;break;case Wa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=Ec;je.DEFAULT_ANISOTROPY=1;Zc=class Zc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ie(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],d=l[8],f=l[1],g=l[5],_=l[9],b=l[2],p=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-b)<.01&&Math.abs(_-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+b)<.1&&Math.abs(_+p)<.1&&Math.abs(c+g+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let I=(c+1)/2,E=(g+1)/2,C=(m+1)/2,S=(u+f)/4,h=(d+b)/4,x=(_+p)/4;return I>E&&I>C?I<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(I),s=S/n,r=h/n):E>C?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=S/s,r=x/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=h/r,s=x/r),this.set(n,s,r,e),this}let M=Math.sqrt((p-_)*(p-_)+(d-b)*(d-b)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(p-_)/M,this.y=(d-b)/M,this.z=(f-u)/M,this.w=Math.acos((c+g+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Zc.prototype.isVector4=!0;ge=Zc,Ya=class extends ei{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ze,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new je({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ze,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Os(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends Ya{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},_r=class extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Se,this.minFilter=Se,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Ja=class extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Se,this.minFilter=Se,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},po=class po{constructor(t,e,n,s,r,a,o,l,c,u,d,f,g,_,b,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,d,f,g,_,b,p)}set(t,e,n,s,r,a,o,l,c,u,d,f,g,_,b,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=d,m[14]=f,m[3]=g,m[7]=_,m[11]=b,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new po().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ms.setFromMatrixColumn(t,0).length(),r=1/Ms.setFromMatrixColumn(t,1).length(),a=1/Ms.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*u,g=a*d,_=o*u,b=o*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=g+_*c,e[5]=f-b*c,e[9]=-o*l,e[2]=b-f*c,e[6]=_+g*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*u,g=l*d,_=c*u,b=c*d;e[0]=f+b*o,e[4]=_*o-g,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=g*o-_,e[6]=b+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*u,g=l*d,_=c*u,b=c*d;e[0]=f-b*o,e[4]=-a*d,e[8]=_+g*o,e[1]=g+_*o,e[5]=a*u,e[9]=b-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*u,g=a*d,_=o*u,b=o*d;e[0]=l*u,e[4]=_*c-g,e[8]=f*c+b,e[1]=l*d,e[5]=b*c+f,e[9]=g*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,g=a*c,_=o*l,b=o*c;e[0]=l*u,e[4]=b-f*d,e[8]=_*d+g,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=g*d+_,e[10]=f-b*d}else if(t.order==="XZY"){let f=a*l,g=a*c,_=o*l,b=o*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=f*d+b,e[5]=a*u,e[9]=g*d-_,e[2]=_*d-g,e[6]=o*u,e[10]=b*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wp,t,Xp)}lookAt(t,e,n){let s=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),Li.crossVectors(n,dn),Li.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),Li.crossVectors(n,dn)),Li.normalize(),ca.crossVectors(dn,Li),s[0]=Li.x,s[4]=ca.x,s[8]=dn.x,s[1]=Li.y,s[5]=ca.y,s[9]=dn.y,s[2]=Li.z,s[6]=ca.z,s[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],f=n[9],g=n[13],_=n[2],b=n[6],p=n[10],m=n[14],M=n[3],I=n[7],E=n[11],C=n[15],S=s[0],h=s[4],x=s[8],T=s[12],w=s[1],R=s[5],D=s[9],P=s[13],O=s[2],B=s[6],q=s[10],U=s[14],$=s[3],H=s[7],Q=s[11],vt=s[15];return r[0]=a*S+o*w+l*O+c*$,r[4]=a*h+o*R+l*B+c*H,r[8]=a*x+o*D+l*q+c*Q,r[12]=a*T+o*P+l*U+c*vt,r[1]=u*S+d*w+f*O+g*$,r[5]=u*h+d*R+f*B+g*H,r[9]=u*x+d*D+f*q+g*Q,r[13]=u*T+d*P+f*U+g*vt,r[2]=_*S+b*w+p*O+m*$,r[6]=_*h+b*R+p*B+m*H,r[10]=_*x+b*D+p*q+m*Q,r[14]=_*T+b*P+p*U+m*vt,r[3]=M*S+I*w+E*O+C*$,r[7]=M*h+I*R+E*B+C*H,r[11]=M*x+I*D+E*q+C*Q,r[15]=M*T+I*P+E*U+C*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],f=t[10],g=t[14],_=t[3],b=t[7],p=t[11],m=t[15],M=l*g-c*f,I=o*g-c*d,E=o*f-l*d,C=a*g-c*u,S=a*f-l*u,h=a*d-o*u;return e*(b*M-p*I+m*E)-n*(_*M-p*C+m*S)+s*(_*I-b*C+m*h)-r*(_*E-b*S+p*h)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],f=t[10],g=t[11],_=t[12],b=t[13],p=t[14],m=t[15],M=e*o-n*a,I=e*l-s*a,E=e*c-r*a,C=n*l-s*o,S=n*c-r*o,h=s*c-r*l,x=u*b-d*_,T=u*p-f*_,w=u*m-g*_,R=d*p-f*b,D=d*m-g*b,P=f*m-g*p,O=M*P-I*D+E*R+C*w-S*T+h*x;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/O;return t[0]=(o*P-l*D+c*R)*B,t[1]=(s*D-n*P-r*R)*B,t[2]=(b*h-p*S+m*C)*B,t[3]=(f*S-d*h-g*C)*B,t[4]=(l*w-a*P-c*T)*B,t[5]=(e*P-s*w+r*T)*B,t[6]=(p*E-_*h-m*I)*B,t[7]=(u*h-f*E+g*I)*B,t[8]=(a*D-o*w+c*x)*B,t[9]=(n*w-e*D-r*x)*B,t[10]=(_*S-b*E+m*M)*B,t[11]=(d*E-u*S-g*M)*B,t[12]=(o*T-a*R-l*x)*B,t[13]=(e*R-n*T+s*x)*B,t[14]=(b*I-_*C-p*M)*B,t[15]=(u*C-d*I+f*M)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,d=o+o,f=r*c,g=r*u,_=r*d,b=a*u,p=a*d,m=o*d,M=l*c,I=l*u,E=l*d,C=n.x,S=n.y,h=n.z;return s[0]=(1-(b+m))*C,s[1]=(g+E)*C,s[2]=(_-I)*C,s[3]=0,s[4]=(g-E)*S,s[5]=(1-(f+m))*S,s[6]=(p+M)*S,s[7]=0,s[8]=(_+I)*h,s[9]=(p-M)*h,s[10]=(1-(f+b))*h,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ms.set(s[0],s[1],s[2]).length(),o=Ms.set(s[4],s[5],s[6]).length(),l=Ms.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Fn.copy(this);let c=1/a,u=1/o,d=1/l;return Fn.elements[0]*=c,Fn.elements[1]*=c,Fn.elements[2]*=c,Fn.elements[4]*=u,Fn.elements[5]*=u,Fn.elements[6]*=u,Fn.elements[8]*=d,Fn.elements[9]*=d,Fn.elements[10]*=d,e.setFromRotationMatrix(Fn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=An,l=!1){let c=this.elements,u=2*r/(e-t),d=2*r/(n-s),f=(e+t)/(e-t),g=(n+s)/(n-s),_,b;if(l)_=r/(a-r),b=a*r/(a-r);else if(o===An)_=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===mr)_=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=An,l=!1){let c=this.elements,u=2/(e-t),d=2/(n-s),f=-(e+t)/(e-t),g=-(n+s)/(n-s),_,b;if(l)_=1/(a-r),b=a/(a-r);else if(o===An)_=-2/(a-r),b=-(a+r)/(a-r);else if(o===mr)_=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=_,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};po.prototype.isMatrix4=!0;be=po,Ms=new W,Fn=new be,Wp=new W(0,0,0),Xp=new W(1,1,1),Li=new W,ca=new W,dn=new W,au=new be,ou=new ni,Fi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],f=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,g),this._y=0);break;default:Gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return au.makeRotationFromQuaternion(t),this.setFromRotationMatrix(au,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ou.setFromEuler(this),this.setFromQuaternion(ou,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fi.DEFAULT_ORDER="XYZ";xr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},qp=0,lu=new W,Ss=new ni,mi=new be,ha=new W,cr=new W,$p=new W,Yp=new ni,cu=new W(1,0,0),hu=new W(0,1,0),uu=new W(0,0,1),du={type:"added"},Jp={type:"removed"},ws={type:"childadded",child:null},Xl={type:"childremoved",child:null},ql=!0,$l=!0,ii=class i extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=Fr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new Fi,n=new ni,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new be},normalMatrix:{value:new Ht}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=ql,this.matrixWorldAutoUpdate=$l,this.matrixWorldNeedsUpdate=!1,this.layers=new xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.premultiply(Ss),this}rotateX(t){return this.rotateOnAxis(cu,t)}rotateY(t){return this.rotateOnAxis(hu,t)}rotateZ(t){return this.rotateOnAxis(uu,t)}translateOnAxis(t,e){return lu.copy(t).applyQuaternion(this.quaternion),this.position.add(lu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cu,t)}translateY(t){return this.translateOnAxis(hu,t)}translateZ(t){return this.translateOnAxis(uu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ha.copy(t):ha.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(cr,ha,this.up):mi.lookAt(ha,cr,this.up),this.quaternion.setFromRotationMatrix(mi),s&&(mi.extractRotation(s.matrixWorld),Ss.setFromRotationMatrix(mi),this.quaternion.premultiply(Ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(du),ws.child=t,this.dispatchEvent(ws),ws.child=null):kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jp),Xl.child=t,this.dispatchEvent(Xl),Xl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(du),ws.child=t,this.dispatchEvent(ws),ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,t,$p),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,Yp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),f=a(t.skeletons),g=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),g.length>0&&(n.animations=g),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ql}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ql=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$l}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$l=t}};ii.DEFAULT_UP=new W(0,1,0);yi=class extends ii{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zp={type:"move"},Bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let b of t.hand.values()){let p=e.getJointPose(b,n),m=this._getHandJoint(c,b);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),g=.02,_=.005;c.inputState.pinching&&f>g+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=g-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Zp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new yi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},On={h:0,s:0,l:0},ns={h:0,s:0,l:0};ae=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=on){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=Bp(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Yl(a,r,t+1/3),this.g=Yl(a,r,t),this.b=Yl(a,r,t-1/3)}return ne.colorSpaceToWorking(this,s),this}setStyle(t,e=on){function n(r){r!==void 0&&parseFloat(r)<1&&Gt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Gt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Gt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=on){let n=cd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Gt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bi(t.r),this.g=bi(t.g),this.b=bi(t.b),this}copyLinearToSRGB(t){return this.r=Ns(t.r),this.g=Ns(t.g),this.b=Ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=on){return ne.workingToColorSpace(Ze.copy(this),t),Math.round(ie(Ze.r*255,0,255))*65536+Math.round(ie(Ze.g*255,0,255))*256+Math.round(ie(Ze.b*255,0,255))}getHexString(t=on){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace(Ze.copy(this),e);let n=Ze.r,s=Ze.g,r=Ze.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=on){ne.workingToColorSpace(Ze.copy(this),t);let e=Ze.r,n=Ze.g,s=Ze.b;return t!==on?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(On),this.setHSL(On.h+t,On.s+e,On.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(On),t.getHSL(ns),On.s===0&&(On.h=ns.h),ns.s===0&&(ns.h=On.h);let n=zl(On.h,ns.h,e),s=zl(On.s,ns.s,e),r=zl(On.l,ns.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ze=new ae;ae.NAMES=cd;si=class extends ii{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fi,this.environmentIntensity=1,this.environmentRotation=new Fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Bn=new W,gi=new W,Jl=new W,_i=new W,Ts=new W,As=new W,fu=new W,Zl=new W,Kl=new W,jl=new W,Ql=new ge,tc=new ge,ec=new ge,vr=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Bn.subVectors(t,e),s.cross(Bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Bn.subVectors(s,e),gi.subVectors(n,e),Jl.subVectors(t,e);let a=Bn.dot(Bn),o=Bn.dot(gi),l=Bn.dot(Jl),c=gi.dot(gi),u=gi.dot(Jl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,g=(c*l-o*u)*f,_=(a*u-o*l)*f;return r.set(1-g-_,_,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,_i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_i.x),l.addScaledVector(a,_i.y),l.addScaledVector(o,_i.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ql.setScalar(0),tc.setScalar(0),ec.setScalar(0),Ql.fromBufferAttribute(t,e),tc.fromBufferAttribute(t,n),ec.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ql,r.x),a.addScaledVector(tc,r.y),a.addScaledVector(ec,r.z),a}static isFrontFacing(t,e,n,s){return Bn.subVectors(n,e),gi.subVectors(t,e),Bn.cross(gi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Bn.cross(gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ts.subVectors(s,n),As.subVectors(r,n),Zl.subVectors(t,n);let l=Ts.dot(Zl),c=As.dot(Zl);if(l<=0&&c<=0)return e.copy(n);Kl.subVectors(t,s);let u=Ts.dot(Kl),d=As.dot(Kl);if(u>=0&&d<=u)return e.copy(s);let f=l*d-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(Ts,a);jl.subVectors(t,r);let g=Ts.dot(jl),_=As.dot(jl);if(_>=0&&g<=_)return e.copy(r);let b=g*c-l*_;if(b<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(As,o);let p=u*_-g*d;if(p<=0&&d-u>=0&&g-_>=0)return fu.subVectors(r,s),o=(d-u)/(d-u+(g-_)),e.copy(s).addScaledVector(fu,o);let m=1/(p+b+f);return a=b*m,o=f*m,e.copy(n).addScaledVector(Ts,a).addScaledVector(As,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Mi=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,kn):kn.fromBufferAttribute(r,a),kn.applyMatrix4(t.matrixWorld),this.expandByPoint(kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ua.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ua.copy(n.boundingBox)),ua.applyMatrix4(t.matrixWorld),this.union(ua)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,kn),kn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(hr),da.subVectors(this.max,hr),Es.subVectors(t.a,hr),Rs.subVectors(t.b,hr),Cs.subVectors(t.c,hr),!nc(Kp,Es,Rs,Cs,da)))return!1;Di.subVectors(Rs,Es),Ni.subVectors(Cs,Rs),is.subVectors(Es,Cs);let e=[0,-Di.z,Di.y,0,-Ni.z,Ni.y,0,-is.z,is.y,Di.z,0,-Di.x,Ni.z,0,-Ni.x,is.z,0,-is.x,-Di.y,Di.x,0,-Ni.y,Ni.x,0,-is.y,is.x,0];return nc(e,Es,Rs,Cs,da)?(fa.crossVectors(Di,Ni),e=[fa.x,fa.y,fa.z],nc(e,Es,Rs,Cs,da)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},xi=[new W,new W,new W,new W,new W,new W,new W,new W],kn=new W,ua=new Mi,Es=new W,Rs=new W,Cs=new W,Di=new W,Ni=new W,is=new W,hr=new W,da=new W,fa=new W,ss=new W,Kp=[1,0,0,0,1,0,0,0,1];Ie=new W,pa=new jt,jp=0,ke=class extends ei{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=sd,this.updateRanges=[],this.gpuType=Cn,this.version=0,this._normalizationScale=t!==void 0?Vc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)pa.fromBufferAttribute(this,e),pa.applyMatrix3(t),this.setXY(e,pa.x,pa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):kp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):zp(t,this.array)}},yr=class extends ke{constructor(t,e,n){super(new Uint16Array(t),e,n)}},br=class extends ke{constructor(t,e,n){super(new Uint32Array(t),e,n)}},En=class extends ke{constructor(t,e,n){super(new Float32Array(t),e,n)}},Qp=new Mi,ur=new W,ic=new W,ks=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Qp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ur.subVectors(t,this.center);let e=ur.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ur,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ic.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ur.copy(t.center).add(ic)),this.expandByPoint(ur.copy(t.center).sub(ic))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},tm=0,wn=new be,sc=new ii,Is=new W,fn=new Mi,dr=new Mi,Kn=new W,ma=new W,ga=new W,Rn=class i extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=Fr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Up(t)?br:yr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,n){return wn.makeTranslation(t,e,n),this.applyMatrix4(wn),this}scale(t,e,n){return wn.makeScale(t,e,n),this.applyMatrix4(wn),this}lookAt(t){return sc.lookAt(t),sc.updateMatrix(),this.applyMatrix4(sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new En(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(ma.addVectors(this.boundingBox.min,fn.min),ga.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(ma),this.boundingBox.expandByPoint(ga)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ks);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];dr.setFromBufferAttribute(o),this.morphTargetsRelative?(ma.addVectors(fn.min,dr.min),ga.addVectors(fn.max,dr.max),fn.expandByPoint(ma),fn.expandByPoint(ga)):(fn.expandByPoint(dr.min),fn.expandByPoint(dr.max))}fn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Kn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Kn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Kn.fromBufferAttribute(o,c),l&&(Is.fromBufferAttribute(t,c),Kn.add(Is)),s=Math.max(s,n.distanceToSquared(Kn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ke(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let T=0;T<n.count;T++)o[T]=new W,l[T]=new W;let u=new W,d=new W,f=new W,g=new jt,_=new jt,b=new jt,p=new W,m=new W;function M(T,w,R){c[T]=c[w]=c[R]=1,u.fromBufferAttribute(n,T),d.fromBufferAttribute(n,w),f.fromBufferAttribute(n,R),g.fromBufferAttribute(r,T),_.fromBufferAttribute(r,w),b.fromBufferAttribute(r,R),d.sub(u),f.sub(u),_.sub(g),b.sub(g);let D=1/(_.x*b.y-b.x*_.y);isFinite(D)&&(p.copy(d).multiplyScalar(b.y).addScaledVector(f,-_.y).multiplyScalar(D),m.copy(f).multiplyScalar(_.x).addScaledVector(d,-b.x).multiplyScalar(D),o[T].add(p),o[w].add(p),o[R].add(p),l[T].add(m),l[w].add(m),l[R].add(m))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let T=0,w=I.length;T<w;++T){let R=I[T],D=R.start,P=R.count;for(let O=D,B=Math.min(t.count,D+P);O<B;O+=3)M(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let E=new W,C=new W,S=new W,h=new W;function x(T){S.fromBufferAttribute(s,T),h.copy(S);let w=o[T];E.copy(w),E.sub(S.multiplyScalar(S.dot(w))).normalize(),E.lengthSq()===0&&(Math.abs(h.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(h,E).normalize()),C.crossVectors(h,w);let D=C.dot(l[T])<0?-1:1;a.setXYZW(T,E.x,E.y,E.z,D)}for(let T=0,w=n.count;T<w;++T)c[T]&&x(T);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ke(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,g=n.count;f<g;f++)n.setXYZ(f,0,0,0);let s=new W,r=new W,a=new W,o=new W,l=new W,c=new W,u=new W,d=new W;if(t)for(let f=0,g=t.count;f<g;f+=3){let _=t.getX(f+0),b=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,b),a.fromBufferAttribute(e,p),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,g=e.count;f<g;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Kn.fromBufferAttribute(t,e),Kn.normalize(),t.setXYZ(e,Kn.x,Kn.y,Kn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,d=o.normalized,f=new c.constructor(l.length*u),g=0,_=0;for(let b=0,p=l.length;b<p;b++){o.isInterleavedBufferAttribute?g=l[b]*o.data.stride+o.offset:g=l[b]*u;for(let m=0;m<u;m++)f[_++]=c[g++]}return new ke(f,u,d)}if(this.index===null)return Gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let f=c[u],g=t(f,n);l.push(g)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){let g=c[d];u.push(g.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let f=0,g=d.length;f<g;f++)u.push(d[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},rc=new W,em=new W,nm=new Ht,zn=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=rc.subVectors(n,e).cross(em.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(rc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||nm.getNormalMatrix(t),s=this.coplanarPoint(rc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},im=0,ls=class extends ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=Fr(),this.name="",this.type="Material",this.blending=Ws,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xc,this.blendDst=vc,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ju,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ua,this.stencilZFail=Ua,this.stencilZPass=Ua,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Gt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Gt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ae().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new zn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new jt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new jt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},vi=new W,ac=new W,_a=new W,xa=new W,Za=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vi.copy(this.origin).addScaledVector(this.direction,e),vi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ac.copy(t).add(e).multiplyScalar(.5),_a.copy(e).sub(t).normalize(),xa.copy(this.origin).sub(ac);let r=t.distanceTo(e)*.5,a=-this.direction.dot(_a),o=xa.dot(this.direction),l=-xa.dot(_a),c=xa.lengthSq(),u=Math.abs(1-a*a),d,f,g,_;if(u>0)if(d=a*l-o,f=a*o-l,_=r*u,d>=0)if(f>=-_)if(f<=_){let b=1/u;d*=b,f*=b,g=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),g=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),g=-d*d+f*(f+2*l)+c;else f<=-_?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),g=-d*d+f*(f+2*l)+c):f<=_?(d=0,f=Math.min(Math.max(-r,-l),r),g=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),g=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),g=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ac).addScaledVector(_a,f),g}intersectSphere(t,e){if(t.radius<0)return null;vi.subVectors(t.center,this.origin);let n=vi.dot(this.direction),s=vi.dot(vi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,vi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=t.x-a.x,f=t.y-a.y,g=t.z-a.z,_=e.x-a.x,b=e.y-a.y,p=e.z-a.z,m=n.x-a.x,M=n.y-a.y,I=n.z-a.z,E=Math.abs(l),C=Math.abs(c),S=Math.abs(u),h,x,T,w,R,D,P,O,B,q,U,$;if(E>=C&&E>=S?(T=l,D=d,B=_,$=m,l>=0?(h=c,x=u,w=f,R=g,P=b,O=p,q=M,U=I):(h=u,x=c,w=g,R=f,P=p,O=b,q=I,U=M)):C>=S?(T=c,D=f,B=b,$=M,c>=0?(h=u,x=l,w=g,R=d,P=p,O=_,q=I,U=m):(h=l,x=u,w=d,R=g,P=_,O=p,q=m,U=I)):(T=u,D=g,B=p,$=I,u>=0?(h=l,x=c,w=d,R=f,P=_,O=b,q=m,U=M):(h=c,x=l,w=f,R=d,P=b,O=_,q=M,U=m)),T===0)return null;let H=h/T,Q=x/T,vt=1/T,Mt=w-H*D,Vt=R-Q*D,K=P-H*B,_t=O-Q*B,wt=q-H*$,Dt=U-Q*$,xt=wt*_t-Dt*K,Xt=Mt*Dt-Vt*wt,Re=K*Vt-_t*Mt;if(s){if(xt<0||Xt<0||Re<0)return null}else if((xt<0||Xt<0||Re<0)&&(xt>0||Xt>0||Re>0))return null;let Ft=xt+Xt+Re;if(Ft===0)return null;let ue=vt*(xt*D+Xt*B+Re*$);return(Ft>0?ue<0:ue>0)?null:this.at(ue/Ft,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Oi=class extends ls{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},pu=new be,rs=new Za,va=new ks,mu=new W,ya=new W,ba=new W,Ma=new W,gu=new W,_u=new W,xu=new W,Sa=new jt,wa=new jt,Ta=new jt,oc=new ge,Aa=new ge,vu=new W,Ea=new W,We=class extends ii{constructor(t=new Rn,e=new Oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Aa.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=l[c];d!==0&&(oc.fromBufferAttribute(a[c],e),o?Aa.addScaledVector(oc,d):Aa.addScaledVector(oc.sub(n),d))}n.add(Aa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(r),rs.copy(t.ray).recast(t.near),!(va.containsPoint(rs.origin)===!1&&(rs.intersectSphere(va,mu)===null||rs.origin.distanceToSquared(mu)>(t.far-t.near)**2))&&(pu.copy(r).invert(),rs.copy(t.ray).applyMatrix4(pu),!(n.boundingBox!==null&&rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,rs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,b=f.length;_<b;_++){let p=f[_],m=a[p.materialIndex],M=Math.max(p.start,g.start),I=Math.min(o.count,Math.min(p.start+p.count,g.start+g.count));for(let E=M,C=I;E<C;E+=3){let S=o.getX(E),h=o.getX(E+1),x=o.getX(E+2);s=Ra(this,m,t,n,c,u,d,S,h,x),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let _=Math.max(0,g.start),b=Math.min(o.count,g.start+g.count);for(let p=_,m=b;p<m;p+=3){let M=o.getX(p),I=o.getX(p+1),E=o.getX(p+2);s=Ra(this,a,t,n,c,u,d,M,I,E),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,b=f.length;_<b;_++){let p=f[_],m=a[p.materialIndex],M=Math.max(p.start,g.start),I=Math.min(l.count,Math.min(p.start+p.count,g.start+g.count));for(let E=M,C=I;E<C;E+=3){let S=E,h=E+1,x=E+2;s=Ra(this,m,t,n,c,u,d,S,h,x),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let _=Math.max(0,g.start),b=Math.min(l.count,g.start+g.count);for(let p=_,m=b;p<m;p+=3){let M=p,I=p+1,E=p+2;s=Ra(this,a,t,n,c,u,d,M,I,E),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};zs=class extends je{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Se,u=Se,d,f){super(null,a,o,l,c,u,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},as=new ks,rm=new jt(.5,.5),Ca=new W,cs=class{constructor(t=new zn,e=new zn,n=new zn,s=new zn,r=new zn,a=new zn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=An,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],f=r[6],g=r[7],_=r[8],b=r[9],p=r[10],m=r[11],M=r[12],I=r[13],E=r[14],C=r[15];if(s[0].setComponents(c-a,g-u,m-_,C-M).normalize(),s[1].setComponents(c+a,g+u,m+_,C+M).normalize(),s[2].setComponents(c+o,g+d,m+b,C+I).normalize(),s[3].setComponents(c-o,g-d,m-b,C-I).normalize(),n)s[4].setComponents(l,f,p,E).normalize(),s[5].setComponents(c-l,g-f,m-p,C-E).normalize();else if(s[4].setComponents(c-l,g-f,m-p,C-E).normalize(),e===An)s[5].setComponents(c+l,g+f,m+p,C+E).normalize();else if(e===mr)s[5].setComponents(l,f,p,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(t){as.center.set(0,0,0);let e=rm.distanceTo(t.center);return as.radius=.7071067811865476+e,as.applyMatrix4(t.matrixWorld),this.intersectsSphere(as)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ca.x=s.normal.x>0?t.max.x:t.min.x,Ca.y=s.normal.y>0?t.max.y:t.min.y,Ca.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ca)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yu=new be,Ka=class i{constructor(){this.coordinateSystem=An,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];yu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new cs),n[s].setFromProjectionMatrix(yu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new cs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}},Mr=class extends je{constructor(t=[],e=wi,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Si=class extends je{constructor(t,e,n=Gn,s,r,a,o=Se,l=Se,c,u=ti,d=1){if(u!==ti&&u!==ai)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Os(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Sr=class extends Si{constructor(t,e=Gn,n=wi,s,r,a=Se,o=Se,l,c=ti){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},wr=class extends je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Gs=class i extends Rn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],f=0,g=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new En(c,3)),this.setAttribute("normal",new En(u,3)),this.setAttribute("uv",new En(d,2));function _(b,p,m,M,I,E,C,S,h,x,T){let w=E/h,R=C/x,D=E/2,P=C/2,O=S/2,B=h+1,q=x+1,U=0,$=0,H=new W;for(let Q=0;Q<q;Q++){let vt=Q*R-P;for(let Mt=0;Mt<B;Mt++){let Vt=Mt*w-D;H[b]=Vt*M,H[p]=vt*I,H[m]=O,c.push(H.x,H.y,H.z),H[b]=0,H[p]=0,H[m]=S>0?1:-1,u.push(H.x,H.y,H.z),d.push(Mt/h),d.push(1-Q/x),U+=1}}for(let Q=0;Q<x;Q++)for(let vt=0;vt<h;vt++){let Mt=f+vt+B*Q,Vt=f+vt+B*(Q+1),K=f+(vt+1)+B*(Q+1),_t=f+(vt+1)+B*Q;l.push(Mt,Vt,_t),l.push(Vt,K,_t),$+=6}o.addGroup(g,$,T),g+=$,f+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Bi=class i extends Rn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=t/o,f=e/l,g=[],_=[],b=[],p=[];for(let m=0;m<u;m++){let M=m*f-a;for(let I=0;I<c;I++){let E=I*d-r;_.push(E,-M,0),b.push(0,0,1),p.push(I/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){let I=M+c*m,E=M+c*(m+1),C=M+1+c*(m+1),S=M+1+c*m;g.push(I,E,S),g.push(E,C,S)}this.setIndex(g),this.setAttribute("position",new En(_,3)),this.setAttribute("normal",new En(b,3)),this.setAttribute("uv",new En(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};hd={clone:fs,merge:Qe},om=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ln=class extends ls{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=om,this.fragmentShader=lm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fs(t.uniforms),this.uniformsGroups=am(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ae().setHex(s.value);break;case"v2":this.uniforms[n].value=new jt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new W().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ge().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ht().fromArray(s.value);break;case"m4":this.uniforms[n].value=new be().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ja=class extends ln{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Qa=class extends ls{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},to=class extends ls{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};ki=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},eo=class extends ki{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cc,endingEnd:cc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case hc:r=t,o=2*e-n;break;case uc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case hc:a=t,l=2*n-e;break;case uc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,g=this._weightNext,_=(n-e)/(s-e),b=_*_,p=b*_,m=-f*p+2*f*b-f*_,M=(1+f)*p+(-1.5-2*f)*b+(-.5+f)*_+1,I=(-1-g)*p+(1.5+g)*b+.5*_,E=g*p-g*b;for(let C=0;C!==o;++C)r[C]=m*a[u+C]+M*a[c+C]+I*a[l+C]+E*a[d+C];return r}},no=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),d=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*d+a[l+f]*u;return r}},io=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},so=class extends ki{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let _=(n-e)/(s-e),b=1-_;for(let p=0;p!==o;++p)r[p]=a[c+p]*b+a[l+p]*_;return r}let f=o*2,g=t-1;for(let _=0;_!==o;++_){let b=a[c+_],p=a[l+_],m=g*f+_*2,M=d[m],I=d[m+1],E=t*f+_*2,C=u[E],S=u[E+1],h=hm(n,e,M,C,s);r[_]=ud(h,b,I,S,p)}return r}};mn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ps(e,this.TimeBufferType),this.values=Ps(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ps(t.times,Array),values:Ps(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ia(t.settings)&&(n.settings={inTangents:Ps(t.settings.inTangents,Array),outTangents:Ps(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new io(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new no(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new eo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new so(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case fr:e=this.InterpolantFactoryMethodDiscrete;break;case Xa:e=this.InterpolantFactoryMethodLinear;break;case Na:e=this.InterpolantFactoryMethodSmooth;break;case lc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Gt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fr;case this.InterpolantFactoryMethodLinear:return Xa;case this.InterpolantFactoryMethodSmooth:return Na;case this.InterpolantFactoryMethodBezier:return lc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ia(this.settings)&&(Mu(this.settings.inTangents,t),Mu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ia(this.settings)&&(Su(this.settings.inTangents,t),Su(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(kt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){kt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){kt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Op(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){kt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Na,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,f=d-n,g=d+n;for(let _=0;_!==n;++_){let b=e[d+_];if(b!==e[f+_]||b!==e[g+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,f=a*n;for(let g=0;g!==n;++g)e[f+g]=e[d+g]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ia(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=Xa;zi=class extends mn{constructor(t,e,n){super(t,e,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=fr;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;ro=class extends mn{constructor(t,e,n,s){super(t,e,n,s)}};ro.prototype.ValueTypeName="color";ao=class extends mn{constructor(t,e,n,s){super(t,e,n,s)}};ao.prototype.ValueTypeName="number";oo=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)ni.slerpFlat(r,0,a,c-o,a,c,l);return r}},Tr=class extends mn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new oo(this.times,this.values,this.getValueSize(),t)}};Tr.prototype.ValueTypeName="quaternion";Tr.prototype.InterpolantFactoryMethodSmooth=void 0;Gi=class extends mn{constructor(t,e,n){super(t,e,n)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=fr;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;lo=class extends mn{constructor(t,e,n,s){super(t,e,n,s)}};lo.prototype.ValueTypeName="vector";co=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){let g=c[d],_=c[d+1];if(g.global&&(g.lastIndex=0),g.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},dd=new co,ho=class{constructor(t){this.manager=t!==void 0?t:dd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ho.DEFAULT_MATERIAL_NAME="__DEFAULT";Pa=new W,La=new ni,jn=new W,Ar=class extends ii{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Pa,La,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pa,La,jn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Pa,La,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pa,La,jn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ui=new W,wu=new jt,Tu=new jt,Ke=class extends Ar{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=qa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(kl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qa*2*Math.atan(Math.tan(kl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z)}getViewSize(t,e){return this.getViewBounds(t,wu,Tu),e.subVectors(Tu,wu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(kl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},uo=class extends Ar{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ls=-90,Ds=1,Vs=class extends ii{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ke(Ls,Ds,t,e);s.layers=this.layers,this.add(s);let r=new Ke(Ls,Ds,t,e);r.layers=this.layers,this.add(r);let a=new Ke(Ls,Ds,t,e);a.layers=this.layers,this.add(a);let o=new Ke(Ls,Ds,t,e);o.layers=this.layers,this.add(o);let l=new Ke(Ls,Ds,t,e);l.layers=this.layers,this.add(l);let c=new Ke(Ls,Ds,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===An)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=b,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,f,g),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},fo=class extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Wc="\\[\\]\\.:\\/",um=new RegExp("["+Wc+"]","g"),Xc="[^"+Wc+"]",dm="[^"+Wc.replace("\\.","")+"]",fm=/((?:WC+[\/:])*)/.source.replace("WC",Xc),pm=/(WCOD+)?/.source.replace("WCOD",dm),mm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xc),gm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xc),_m=new RegExp("^"+fm+pm+mm+gm+"$"),xm=["material","materials","bones","map"],Da=["__proto__","constructor","prototype"],dc=class{constructor(t,e,n){let s=n||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(um,"")}static parseTrackName(t){let e=_m.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);xm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Da.includes(n)||Da.includes(e.objectIndex)||Da.includes(s)||Da.includes(r)){kt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;kt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){kt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=dc;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];wy=new Float32Array(1),Kc=class Kc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Kc.prototype.isMatrix2=!0;fc=Kc;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function Nd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Tm(i){let t=new WeakMap;function e(l,c){let u=l.array,d=l.usage,f=u.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,u,d),l.onUploadCallback();let _;if(u instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)_=i.HALF_FLOAT;else if(u instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=i.SHORT;else if(u instanceof Uint32Array)_=i.UNSIGNED_INT;else if(u instanceof Int32Array)_=i.INT;else if(u instanceof Int8Array)_=i.BYTE;else if(u instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,u){let d=c.array,f=c.updateRanges;if(i.bindBuffer(u,l),f.length===0)i.bufferSubData(u,0,d);else{f.sort(s);let g=0;for(let _=1;_<f.length;_++){let b=f[g],p=f[_];p.start<=b.start+b.count+1?b.count=Math.max(b.count,p.start+p.count-b.start):(++g,f[g]=p)}f.length=g+1;for(let _=0,b=f.length;_<b;_++){let p=f[_];i.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}function il(i,t,e){return new kr(i,{minFilter:Ti,generateMipmaps:t,type:Vn,colorSpace:os,depthBuffer:e})}function $s(i,t,e){return new ln({name:i,uniforms:t,vertexShader:Jt.cube_vert,fragmentShader:e,side:rn,blending:hs,depthTest:!1,depthWrite:!1})}function fd(i){return $s(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function pd(i){return $s(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function o_(){return $s("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}function c_(i,t,e,n,s,r){let a=new ae(0),o=s===!0?0:1,l,c,u=null,d=0,f=null,g=new WeakMap,_=null;function b(C){let S=C.isScene===!0?C.background:null;if(S&&S.isTexture){let h=S.mapping;(h===wi||h===Hi||h===Rr||h===Cr)&&C.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=p(C):S=t.get(S)}return S}function p(C){let S=C.background,h=g.get(C);h===void 0&&(h={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){h.texture.removeEventListener("dispose",h.onTextureDispose),h.texture=null,h.renderTarget.dispose(),h.renderTarget=null}},g.set(C,h));let x=C.backgroundBlurriness;if(h.texture!==S||h.version!==S.pmremVersion||h.blurriness!==x){let T=S.image;if(!(T&&(S.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;_===null&&(_=new eh(i)),h.renderTarget=_.fromTexture(S,x,h.renderTarget),h.texture!==S&&(h.texture!==null&&h.texture.removeEventListener("dispose",h.onTextureDispose),S.addEventListener("dispose",h.onTextureDispose),h.texture=S),h.version=S.pmremVersion,h.blurriness=x}return h.renderTarget.texture}function m(C){let S=!1,h=b(C);h===null?I(a,o):h&&h.isColor&&(I(h,1),S=!0);let x=i.xr.getEnvironmentBlendMode();x==="additive"?e.buffers.color.setClear(0,0,0,1,r):x==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(C,S){let h=b(S);h&&h.isCubeTexture?(c===void 0&&(c=new We(new Gs(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:fs(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,T,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=h,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(l_.makeRotationFromEuler(S.backgroundRotation)).transpose(),h.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ud),c.material.toneMapped=ne.getTransfer(h.colorSpace)!==he,(u!==h||d!==h.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=h,d=h.version,f=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):h&&h.isTexture&&(l===void 0&&(l=new We(new Bi(2,2),new ln({name:"BackgroundMaterial",uniforms:fs(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=h,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ne.getTransfer(h.colorSpace)!==he,h.matrixAutoUpdate===!0&&h.updateMatrix(),l.material.uniforms.uvTransform.value.copy(h.matrix),(u!==h||d!==h.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=h,d=h.version,f=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function I(C,S){C.getRGB(tl,Hc(i)),e.buffers.color.setClear(tl.r,tl.g,tl.b,S,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(C,S=1){a.set(C),o=S,I(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,I(a,o)},render:m,addToRenderList:M,dispose:E}}function h_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(R,D,P,O,B){let q=!1,U=d(R,O,P,D);r!==U&&(r=U,c(r.object)),q=g(R,O,P,B),q&&_(R,O,P,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,E(R,D,P,O),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function u(R){return i.deleteVertexArray(R)}function d(R,D,P,O){let B=O.wireframe===!0,q=n[D.id];q===void 0&&(q={},n[D.id]=q);let U=R.isInstancedMesh===!0?R.id:0,$=q[U];$===void 0&&($={},q[U]=$);let H=$[P.id];H===void 0&&(H={},$[P.id]=H);let Q=H[B];return Q===void 0&&(Q=f(l()),H[B]=Q),Q}function f(R){let D=[],P=[],O=[];for(let B=0;B<e;B++)D[B]=0,P[B]=0,O[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:P,attributeDivisors:O,object:R,attributes:{},index:null}}function g(R,D,P,O){let B=r.attributes,q=D.attributes,U=0,$=P.getAttributes();for(let H in $)if($[H].location>=0){let vt=B[H],Mt=q[H];if(Mt===void 0&&(H==="instanceMatrix"&&R.instanceMatrix&&(Mt=R.instanceMatrix),H==="instanceColor"&&R.instanceColor&&(Mt=R.instanceColor)),vt===void 0||vt.attribute!==Mt||Mt&&vt.data!==Mt.data)return!0;U++}return r.attributesNum!==U||r.index!==O}function _(R,D,P,O){let B={},q=D.attributes,U=0,$=P.getAttributes();for(let H in $)if($[H].location>=0){let vt=q[H];vt===void 0&&(H==="instanceMatrix"&&R.instanceMatrix&&(vt=R.instanceMatrix),H==="instanceColor"&&R.instanceColor&&(vt=R.instanceColor));let Mt={};Mt.attribute=vt,vt&&vt.data&&(Mt.data=vt.data),B[H]=Mt,U++}r.attributes=B,r.attributesNum=U,r.index=O}function b(){let R=r.newAttributes;for(let D=0,P=R.length;D<P;D++)R[D]=0}function p(R){m(R,0)}function m(R,D){let P=r.newAttributes,O=r.enabledAttributes,B=r.attributeDivisors;P[R]=1,O[R]===0&&(i.enableVertexAttribArray(R),O[R]=1),B[R]!==D&&(i.vertexAttribDivisor(R,D),B[R]=D)}function M(){let R=r.newAttributes,D=r.enabledAttributes;for(let P=0,O=D.length;P<O;P++)D[P]!==R[P]&&(i.disableVertexAttribArray(P),D[P]=0)}function I(R,D,P,O,B,q,U){U===!0?i.vertexAttribIPointer(R,D,P,B,q):i.vertexAttribPointer(R,D,P,O,B,q)}function E(R,D,P,O){b();let B=O.attributes,q=P.getAttributes(),U=D.defaultAttributeValues;for(let $ in q){let H=q[$];if(H.location>=0){let Q=B[$];if(Q===void 0&&($==="instanceMatrix"&&R.instanceMatrix&&(Q=R.instanceMatrix),$==="instanceColor"&&R.instanceColor&&(Q=R.instanceColor)),Q!==void 0){let vt=Q.normalized,Mt=Q.itemSize,Vt=t.get(Q);if(Vt===void 0)continue;let K=Vt.buffer,_t=Vt.type,wt=Vt.bytesPerElement,Dt=_t===i.INT||_t===i.UNSIGNED_INT||Q.gpuType===_o;if(Q.isInterleavedBufferAttribute){let xt=Q.data,Xt=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,Re=Q.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let Ft=0;Ft<H.locationSize;Ft++)m(H.location+Ft,xt.meshPerAttribute);R.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Ft=0;Ft<H.locationSize;Ft++)p(H.location+Ft);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Ft=0;Ft<H.locationSize;Ft++)I(H.location+Ft,Mt/H.locationSize,_t,vt,Xt*wt,(Re+Mt/H.locationSize*Ft)*wt,Dt)}else{if(Q.isInstancedBufferAttribute){for(let xt=0;xt<H.locationSize;xt++)m(H.location+xt,Q.meshPerAttribute);R.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let xt=0;xt<H.locationSize;xt++)p(H.location+xt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let xt=0;xt<H.locationSize;xt++)I(H.location+xt,Mt/H.locationSize,_t,vt,Mt*wt,Mt/H.locationSize*xt*wt,Dt)}}else if(U!==void 0){let vt=U[$];if(vt!==void 0)switch(vt.length){case 2:i.vertexAttrib2fv(H.location,vt);break;case 3:i.vertexAttrib3fv(H.location,vt);break;case 4:i.vertexAttrib4fv(H.location,vt);break;default:i.vertexAttrib1fv(H.location,vt)}}}}M()}function C(){T();for(let R in n){let D=n[R];for(let P in D){let O=D[P];for(let B in O){let q=O[B];for(let U in q)u(q[U].object),delete q[U];delete O[B]}}delete n[R]}}function S(R){if(n[R.id]===void 0)return;let D=n[R.id];for(let P in D){let O=D[P];for(let B in O){let q=O[B];for(let U in q)u(q[U].object),delete q[U];delete O[B]}}delete n[R.id]}function h(R){for(let D in n){let P=n[D];for(let O in P){let B=P[O];if(B[R.id]===void 0)continue;let q=B[R.id];for(let U in q)u(q[U].object),delete q[U];delete B[R.id]}}}function x(R){for(let D in n){let P=n[D],O=R.isInstancedMesh===!0?R.id:0,B=P[O];if(B!==void 0){for(let q in B){let U=B[q];for(let $ in U)u(U[$].object),delete U[$];delete B[q]}delete P[O],Object.keys(P).length===0&&delete n[D]}}}function T(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:w,dispose:C,releaseStatesOfGeometry:S,releaseStatesOfObject:x,releaseStatesOfProgram:h,initAttributes:b,enableAttribute:p,disableUnusedAttributes:M}}function u_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let g=0;g<u;g++)f+=c[g];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function d_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let h=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(h){return!(h!==Hn&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(h){let x=h===Vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(h!==gn&&h!==Cn&&!x&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(h){if(h==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Gt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Gt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:g,maxVertexTextures:_,maxTextureSize:b,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:I,maxFragmentUniforms:E,maxSamples:C,samples:S}}function f_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new zn,o=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let g=d.length!==0||f||n!==0||s;return s=f,n=d.length,g},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=u(d,f,0)},this.setState=function(d,f,g){let _=d.clippingPlanes,b=d.clipIntersection,p=d.clipShadows,m=i.get(d);if(!s||_===null||_.length===0||r&&!p)r?u(null):c();else{let M=r?0:n,I=M*4,E=m.clippingState||null;l.value=E,E=u(_,f,I,g);for(let C=0;C!==I;++C)E[C]=e[C];m.clippingState=E,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,f,g,_){let b=d!==null?d.length:0,p=null;if(b!==0){if(p=l.value,_!==!0||p===null){let m=g+b*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let I=0,E=g;I!==b;++I,E+=4)a.copy(d[I]).applyMatrix4(M,o),a.normal.toArray(p,E),p[E+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,p}}function v_(){return $s("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Fd}u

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
	`)}function y_(){return $s("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Od}},`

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
	`)}function b_(){return $s("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${m_}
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
	`)}function M_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,g=!1){return f==null?null:g?a(f):r(f)}function r(f){if(f&&f.isTexture){let g=f.mapping;if(g===Rr||g===Cr)if(t.has(f)){let _=t.get(f).texture;return o(_,f.mapping)}else{let _=f.image;if(_&&_.height>0){let b=new kr(_.height);return b.fromEquirectangularTexture(i,f),t.set(f,b),f.addEventListener("dispose",c),o(b.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let g=f.mapping,_=g===Rr||g===Cr,b=g===wi||g===Hi;if(_||b){let p=e.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new zr(i)),p=_?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let M=f.image;return _&&M&&M.height>0||b&&M&&l(M)?(n===null&&(n=new zr(i)),p=_?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",u),p.texture):null}}}return f}function o(f,g){return g===Rr?f.mapping=wi:g===Cr&&(f.mapping=Hi),f}function l(f){let g=0,_=6;for(let b=0;b<_;b++)f[b]!==void 0&&g++;return g===_}function c(f){let g=f.target;g.removeEventListener("dispose",c);let _=t.get(g);_!==void 0&&(t.delete(g),_.dispose())}function u(f){let g=f.target;g.removeEventListener("dispose",u);let _=e.get(g);_!==void 0&&(e.delete(g),_.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function S_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Qn("WebGLRenderer: "+n+" extension not supported."),s}}}function w_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let p in _.attributes)t.remove(_.attributes[p]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let b=r.get(_);b&&(t.remove(b),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),e.memory.geometries++),b}function u(_){let b=_.attributes;for(let p in b)t.update(b[p],i.ARRAY_BUFFER)}function d(_){let b=_.index,p=_.attributes.position,m=0;if(p===void 0)return;let M=b!==null?b.count:p.count-1,I=p.count>=65535?br:yr,E=new I(Math.ceil(M/3)*6,1),C=E.array;if(b!==null){let h=b.array;m=b.version;for(let x=0,T=0;x<M;x+=3){let w=h[x+0],R=h[x+1],D=h[x+2];C[T++]=w,C[T++]=R,C[T++]=R,C[T++]=D,C[T++]=D,C[T++]=w}}else{m=p.version;for(let h=0,x=0;h<M;h+=3){let T=h+0,w=h+1,R=h+2;C[x++]=T,C[x++]=w,C[x++]=w,C[x++]=R,C[x++]=R,C[x++]=T}}E.version=m;let S=r.get(_);S&&t.remove(S),r.set(_,E)}function f(_){let b=r.get(_);if(b){let p=_.index;p!==null&&b.version<p.version&&d(_)}else d(_);return r.get(_)}function g(){for(let _ in s){let b=s[_].deref();b!==void 0&&l(b)}}return{get:c,update:u,getWireframeAttribute:f,dispose:g}}function T_(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*a,g),e.update(f,n,g))}function u(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let b=0;for(let p=0;p<g;p++)b+=f[p];e.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function A_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:kt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function E_(i,t,e){let n=new WeakMap,s=new ge;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==d){let T=function(){h.dispose(),n.delete(o),o.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],I=0;g===!0&&(I=1),_===!0&&(I=2),b===!0&&(I=3);let E=o.attributes.position.count*I,C=1;E>t.maxTextureSize&&(C=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let S=new Float32Array(E*C*4*d),h=new _r(S,E,C,d);h.type=Cn,h.needsUpdate=!0;let x=I*4;for(let w=0;w<d;w++){let R=p[w],D=m[w],P=M[w],O=E*C*4*w;for(let B=0;B<R.count;B++){let q=B*x;g===!0&&(s.fromBufferAttribute(R,B),S[O+q+0]=s.x,S[O+q+1]=s.y,S[O+q+2]=s.z,S[O+q+3]=0),_===!0&&(s.fromBufferAttribute(D,B),S[O+q+4]=s.x,S[O+q+5]=s.y,S[O+q+6]=s.z,S[O+q+7]=0),b===!0&&(s.fromBufferAttribute(P,B),S[O+q+8]=s.x,S[O+q+9]=s.y,S[O+q+10]=s.z,S[O+q+11]=P.itemSize===4?s.w:1)}}f={count:d,texture:h,size:new jt(E,C)},n.set(o,f),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let b=0;b<c.length;b++)g+=c[b];let _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function R_(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,f=t.get(c,d);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==u&&(g.update(),r.set(g,u))}return f}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}function I_(i,t,e,n,s,r){let a=new pn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Rn;u.setAttribute("position",new En([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new En([0,2,0,0,2,0],2));let d=new ja({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new We(u,d),g=new uo(-1,1,1,-1,0,1),_=null,b=null,p=!1,m,M=null,I=[],E=!1,C=performance.now();this.setSize=function(S,h){a.setSize(S,h),o!==null&&o.setSize(S,h),l!==null&&l.setSize(S,h);for(let x=0;x<I.length;x++){let T=I[x];T.setSize&&T.setSize(S,h)}},this.setEffects=function(S){I=S,E=I.length>0&&I[0].isRenderPass===!0;let h=a.width,x=a.height;I.length>0&&o===null&&(o=new pn(h,x,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),l=new pn(h,x,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&I.some(w=>w.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&c===null&&(c=new Si(h,x),r===!0&&(c.format=ai,c.type=ds)),a.dispose(),a.depthTexture=T?c:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let w=0;w<I.length;w++){let R=I[w];R.setSize&&R.setSize(h,x),T&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(S,h){if(p||S.toneMapping===ri&&I.length===0)return!1;if(M=h,h!==null){let x=h.width,T=h.height;(a.width!==x||a.height!==T)&&this.setSize(x,T)}return E===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=ri,!0},this.hasRenderPass=function(){return E},this.end=function(S){S.toneMapping=m,p=!0;let h=performance.now(),x=(h-C)/1e3;C=h;let T=a,w=o;for(let R=0;R<I.length;R++){let D=I[R];D.enabled!==!1&&(D.render(S,w,T,x),D.needsSwap!==!1&&(T=w,w=w===o?l:o))}if(_!==S.outputColorSpace||b!==S.toneMapping){_=S.outputColorSpace,b=S.toneMapping,d.defines={},ne.getTransfer(_)===he&&(d.defines.SRGB_TRANSFER="");let R=C_[b];R&&(d.defines[R]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=T.texture,S.setRenderTarget(M),S.render(f,g),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}function Ys(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=_d[s];if(r===void 0&&(r=new Float32Array(s),_d[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Fe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Oe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function rl(i,t){let e=xd[t];e===void 0&&(e=new Int32Array(t),xd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function P_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function L_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2fv(this.addr,t),Oe(e,t)}}function D_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;i.uniform3fv(this.addr,t),Oe(e,t)}}function N_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4fv(this.addr,t),Oe(e,t)}}function U_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;bd.set(n),i.uniformMatrix2fv(this.addr,!1,bd),Oe(e,n)}}function F_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;yd.set(n),i.uniformMatrix3fv(this.addr,!1,yd),Oe(e,n)}}function O_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;vd.set(n),i.uniformMatrix4fv(this.addr,!1,vd),Oe(e,n)}}function B_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function k_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2iv(this.addr,t),Oe(e,t)}}function z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3iv(this.addr,t),Oe(e,t)}}function G_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4iv(this.addr,t),Oe(e,t)}}function V_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function H_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2uiv(this.addr,t),Oe(e,t)}}function W_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3uiv(this.addr,t),Oe(e,t)}}function X_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4uiv(this.addr,t),Oe(e,t)}}function al(i){return i.version===0&&(i.compareFunction=kc,i.needsUpdate=!0),i}function q_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=al(kd):r=Bd,e.setTexture2D(t||r,s)}function $_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Vd,s)}function Y_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=al(zd):r=Hd,e.setTextureCube(t||r,s)}function J_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Gd,s)}function Z_(i){switch(i){case 5126:return P_;case 35664:return L_;case 35665:return D_;case 35666:return N_;case 35674:return U_;case 35675:return F_;case 35676:return O_;case 5124:case 35670:return B_;case 35667:case 35671:return k_;case 35668:case 35672:return z_;case 35669:case 35673:return G_;case 5125:return V_;case 36294:return H_;case 36295:return W_;case 36296:return X_;case 35678:case 36198:case 36298:case 36306:case 35682:return q_;case 35679:case 36299:case 36307:return $_;case 35680:case 36300:case 36308:case 36293:return Y_;case 36289:case 36303:case 36311:case 36292:return J_}}function K_(i,t){i.uniform1fv(this.addr,t)}function j_(i,t){let e=Ys(t,this.size,2);i.uniform2fv(this.addr,e)}function Q_(i,t){let e=Ys(t,this.size,3);i.uniform3fv(this.addr,e)}function tx(i,t){let e=Ys(t,this.size,4);i.uniform4fv(this.addr,e)}function ex(i,t){let e=Ys(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function nx(i,t){let e=Ys(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ix(i,t){let e=Ys(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function sx(i,t){i.uniform1iv(this.addr,t)}function rx(i,t){i.uniform2iv(this.addr,t)}function ax(i,t){i.uniform3iv(this.addr,t)}function ox(i,t){i.uniform4iv(this.addr,t)}function lx(i,t){i.uniform1uiv(this.addr,t)}function cx(i,t){i.uniform2uiv(this.addr,t)}function hx(i,t){i.uniform3uiv(this.addr,t)}function ux(i,t){i.uniform4uiv(this.addr,t)}function dx(i,t,e){let n=this.cache,s=t.length,r=rl(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=al(kd):a=Bd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function fx(i,t,e){let n=this.cache,s=t.length,r=rl(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Vd,r[a])}function px(i,t,e){let n=this.cache,s=t.length,r=rl(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=al(zd):a=Hd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function mx(i,t,e){let n=this.cache,s=t.length,r=rl(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Gd,r[a])}function gx(i){switch(i){case 5126:return K_;case 35664:return j_;case 35665:return Q_;case 35666:return tx;case 35674:return ex;case 35675:return nx;case 35676:return ix;case 5124:case 35670:return sx;case 35667:case 35671:return rx;case 35668:case 35672:return ax;case 35669:case 35673:return ox;case 5125:return lx;case 36294:return cx;case 36295:return hx;case 36296:return ux;case 35678:case 36198:case 36298:case 36306:case 35682:return dx;case 35679:case 36299:case 36307:return fx;case 35680:case 36300:case 36308:case 36293:return px;case 36289:case 36303:case 36311:case 36292:return mx}}function Md(i,t){i.seq.push(t),i.map[t.id]=t}function _x(i,t,e){let n=i.name,s=n.length;for(Qc.lastIndex=0;;){let r=Qc.exec(n),a=Qc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Md(e,c===void 0?new nh(o,i,t):new ih(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new sh(o),Md(e,d)),e=d}}}function Sd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function yx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function bx(i){ne._getMatrix(wd,ne.workingColorSpace,i);let t=`mat3( ${wd.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case pr:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return Gt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Td(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+yx(i.getShaderSource(t),o)}else return r}function Mx(i,t){let e=bx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function wx(i,t){let e=Sx[t];return e===void 0?(Gt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Tx(){ne.getLuminanceCoefficients(el);let i=el.x.toFixed(4),t=el.y.toFixed(4),e=el.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ax(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Br).join(`
`)}function Ex(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Rx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Br(i){return i!==""}function Ad(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ed(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function rh(i){return i.replace(Cx,Ix)}function Ix(i,t){let e=Jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return rh(e)}function Rd(i){return i.replace(Px,Lx)}function Lx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cd(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Nx(i){return Dx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function Fx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ux[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function Bx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ox[i.combine]||"ENVMAP_BLENDING_NONE"}function kx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Nx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Fx(e),d=Bx(e),f=Ax(e),g=Ex(r),_=s.createProgram(),b,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Br).join(`
`),b.length>0&&(b+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Br).join(`
`),p.length>0&&(p+=`
`)):(b=[Cd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Br).join(`
`),p=[Cd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ri?"#define TONE_MAPPING":"",e.toneMapping!==ri?Jt.tonemapping_pars_fragment:"",e.toneMapping!==ri?wx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,Mx("linearToOutputTexel",e.outputColorSpace),Tx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Br).join(`
`)),a=rh(a),a=Ad(a,e),a=Ed(a,e),o=rh(o),o=Ad(o,e),o=Ed(o,e),a=Rd(a),o=Rd(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,b=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,p=["#define varying in",e.glslVersion===zc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=m+b+a,I=m+p+o,E=Sd(s,s.VERTEX_SHADER,M),C=Sd(s,s.FRAGMENT_SHADER,I);s.attachShader(_,E),s.attachShader(_,C),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function S(w){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(_)||"",D=s.getShaderInfoLog(E)||"",P=s.getShaderInfoLog(C)||"",O=R.trim(),B=D.trim(),q=P.trim(),U=!0,$=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,E,C);else{let H=Td(s,E,"vertex"),Q=Td(s,C,"fragment");kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+O+`
`+H+`
`+Q)}else O!==""?Gt("WebGLProgram: Program Info Log:",O):(B===""||q==="")&&($=!1);$&&(w.diagnostics={runnable:U,programLog:O,vertexShader:{log:B,prefix:b},fragmentShader:{log:q,prefix:p}})}s.deleteShader(E),s.deleteShader(C),h=new qs(s,_),x=Rx(s,_)}let h;this.getUniforms=function(){return h===void 0&&S(this),h};let x;this.getAttributes=function(){return x===void 0&&S(this),x};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(_,xx)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=vx++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=C,this}function Gx(i){return i===Wi||i===Nr||i===Ur}function Vx(i,t,e,n,s,r){let a=new xr,o=new ah,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(h){return l.add(h),h===0?"uv":`uv${h}`}function _(h,x,T,w,R,D){let P=w.fog,O=R.geometry,B=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?w.environment:null,q=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap,U=t.get(h.envMap||B,q),$=f[h.type],H=n.precision;h.precision!==null&&(H=n.getMaxPrecision(h.precision),H!==h.precision&&Gt("WebGLProgram.getParameters:",h.precision,"not supported, using",H,"instead."));let Q=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,vt=Q!==void 0?Q.length:0,Mt=0;O.morphAttributes.position!==void 0&&(Mt=1),O.morphAttributes.normal!==void 0&&(Mt=2),O.morphAttributes.color!==void 0&&(Mt=3);let Vt,K,_t,wt;if($){let pt=li[$];Vt=pt.vertexShader,K=pt.fragmentShader}else{Vt=h.vertexShader,K=h.fragmentShader;let pt=o.getVertexShaderStage(h),Yt=o.getFragmentShaderStage(h);o.update(h,pt,Yt),_t=pt.id,wt=Yt.id}let Dt=i.getRenderTarget(),xt=i.state.buffers.depth.getReversed(),Xt=R.isInstancedMesh===!0,Re=R.isBatchedMesh===!0,Ft=!!h.map,ue=!!h.matcap,_e=!!U,te=_e&&U.isPMREMTexture===!0,Ve=!!h.aoMap,Te=!!h.lightMap,yn=!!h.bumpMap&&h.wireframe===!1,xe=!!h.normalMap,Dn=!!h.displacementMap,He=!!h.emissiveMap,un=!!h.metalnessMap,bn=!!h.roughnessMap,Mn=h.anisotropy>0,F=h.clearcoat>0,Sn=h.diffuseRoughness>0,ve=h.dispersion>0,ye=h.retroreflectivity>0,ot=h.iridescence>0,Ne=h.sheen>0,Ot=h.transmission>0,Wt=Mn&&!!h.anisotropyMap,A=F&&!!h.clearcoatMap,v=F&&!!h.clearcoatNormalMap,k=F&&!!h.clearcoatRoughnessMap,tt=Sn&&!!h.diffuseRoughnessMap,j=ot&&!!h.iridescenceMap,rt=ot&&!!h.iridescenceThicknessMap,lt=Ne&&!!h.sheenColorMap,J=Ne&&!!h.sheenRoughnessMap,Z=!!h.specularMap,at=!!h.specularColorMap,St=!!h.specularIntensityMap,L=Ot&&!!h.transmissionMap,Y=Ot&&!!h.thicknessMap,et=!!h.gradientMap,st=!!h.alphaMap,ut=h.alphaTest>0,ft=!!h.alphaHash,Bt=!!h.extensions,nt=ri;h.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(nt=i.toneMapping);let qt=te?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Ct={shaderID:$,shaderType:h.type,shaderName:h.name,vertexShader:Vt,fragmentShader:K,defines:h.defines,customVertexShaderID:_t,customFragmentShaderID:wt,isRawShaderMaterial:h.isRawShaderMaterial===!0,glslVersion:h.glslVersion,precision:H,batching:Re,batchingColor:Re&&R._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&R.instanceColor!==null,instancingMorph:Xt&&R.morphTexture!==null,outputColorSpace:Dt===null?i.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:ne.workingColorSpace,alphaToCoverage:!!h.alphaToCoverage,map:Ft,matcap:ue,envMap:_e,envMapMode:_e&&U.mapping,envMapPMREM:te,envMapMaxLod:te?qt.length-1:null,envMapSize:te?qt[0].width:null,aoMap:Ve,lightMap:Te,bumpMap:yn,normalMap:xe,displacementMap:Dn,emissiveMap:He,normalMapObjectSpace:xe&&h.normalMapType===Ku,normalMapTangentSpace:xe&&h.normalMapType===Fc,packedNormalMap:xe&&h.normalMapType===Fc&&Gx(h.normalMap.format),metalnessMap:un,roughnessMap:bn,anisotropy:Mn,anisotropyMap:Wt,clearcoat:F,clearcoatMap:A,clearcoatNormalMap:v,clearcoatRoughnessMap:k,diffuseRoughness:Sn,diffuseRoughnessMap:tt,dispersion:ve,retroreflection:ye,iridescence:ot,iridescenceMap:j,iridescenceThicknessMap:rt,sheen:Ne,sheenColorMap:lt,sheenRoughnessMap:J,specularMap:Z,specularColorMap:at,specularIntensityMap:St,transmission:Ot,transmissionMap:L,thicknessMap:Y,gradientMap:et,opaque:h.transparent===!1&&h.blending===Ws&&h.alphaToCoverage===!1,alphaMap:st,alphaTest:ut,alphaHash:ft,combine:h.combine,mapUv:Ft&&g(h.map.channel),aoMapUv:Ve&&g(h.aoMap.channel),lightMapUv:Te&&g(h.lightMap.channel),bumpMapUv:yn&&g(h.bumpMap.channel),normalMapUv:xe&&g(h.normalMap.channel),displacementMapUv:Dn&&g(h.displacementMap.channel),emissiveMapUv:He&&g(h.emissiveMap.channel),metalnessMapUv:un&&g(h.metalnessMap.channel),roughnessMapUv:bn&&g(h.roughnessMap.channel),anisotropyMapUv:Wt&&g(h.anisotropyMap.channel),clearcoatMapUv:A&&g(h.clearcoatMap.channel),clearcoatNormalMapUv:v&&g(h.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&g(h.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&g(h.diffuseRoughnessMap.channel),iridescenceMapUv:j&&g(h.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&g(h.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&g(h.sheenColorMap.channel),sheenRoughnessMapUv:J&&g(h.sheenRoughnessMap.channel),specularMapUv:Z&&g(h.specularMap.channel),specularColorMapUv:at&&g(h.specularColorMap.channel),specularIntensityMapUv:St&&g(h.specularIntensityMap.channel),transmissionMapUv:L&&g(h.transmissionMap.channel),thicknessMapUv:Y&&g(h.thicknessMap.channel),alphaMapUv:st&&g(h.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(xe||Mn),vertexNormals:!!O.attributes.normal,vertexColors:h.vertexColors,vertexAlphas:h.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!O.attributes.uv&&(Ft||st),fog:!!P,useFog:h.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:h.wireframe===!1&&(h.flatShading===!0||O.attributes.normal===void 0&&xe===!1&&(h.isMeshLambertMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isMeshPhysicalMaterial)),sizeAttenuation:h.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:xt,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Mt,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(pt=>pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:h.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:Ft&&h.map.isVideoTexture===!0&&ne.getTransfer(h.map.colorSpace)===he,decodeVideoTextureEmissive:He&&h.emissiveMap.isVideoTexture===!0&&ne.getTransfer(h.emissiveMap.colorSpace)===he,premultipliedAlpha:h.premultipliedAlpha,doubleSided:h.side===Xe,flipSided:h.side===rn,useDepthPacking:h.depthPacking>=0,depthPacking:h.depthPacking||0,index0AttributeName:h.index0AttributeName,extensionClipCullDistance:Bt&&h.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&h.extensions.multiDraw===!0||Re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:h.customProgramCacheKey()};return Ct.vertexUv1s=l.has(1),Ct.vertexUv2s=l.has(2),Ct.vertexUv3s=l.has(3),l.clear(),Ct}function b(h){let x=[];if(h.shaderID?x.push(h.shaderID):(x.push(h.customVertexShaderID),x.push(h.customFragmentShaderID)),h.defines!==void 0)for(let T in h.defines)x.push(T),x.push(h.defines[T]);return h.isRawShaderMaterial===!1&&(p(x,h),m(x,h)),x.push(h.customProgramCacheKey),x.join()}function p(h,x){h.push(x.precision),h.push(x.outputColorSpace),h.push(x.envMapMode),h.push(x.envMapPMREM),h.push(x.envMapMaxLod),h.push(x.envMapSize),h.push(x.mapUv),h.push(x.alphaMapUv),h.push(x.lightMapUv),h.push(x.aoMapUv),h.push(x.bumpMapUv),h.push(x.normalMapUv),h.push(x.displacementMapUv),h.push(x.emissiveMapUv),h.push(x.metalnessMapUv),h.push(x.roughnessMapUv),h.push(x.anisotropyMapUv),h.push(x.clearcoatMapUv),h.push(x.clearcoatNormalMapUv),h.push(x.clearcoatRoughnessMapUv),h.push(x.diffuseRoughnessMapUv),h.push(x.iridescenceMapUv),h.push(x.iridescenceThicknessMapUv),h.push(x.sheenColorMapUv),h.push(x.sheenRoughnessMapUv),h.push(x.specularMapUv),h.push(x.specularColorMapUv),h.push(x.specularIntensityMapUv),h.push(x.transmissionMapUv),h.push(x.thicknessMapUv),h.push(x.combine),h.push(x.fogExp2),h.push(x.sizeAttenuation),h.push(x.morphTargetsCount),h.push(x.numSunLights),h.push(x.numDirLights),h.push(x.numPointLights),h.push(x.numSpotLights),h.push(x.numSpotLightMaps),h.push(x.numHemiLights),h.push(x.numRectAreaLights),h.push(x.numSunLightShadows),h.push(x.numDirLightShadows),h.push(x.numPointLightShadows),h.push(x.numSpotLightShadows),h.push(x.numSpotLightShadowsWithMaps),h.push(x.numLightProbeGrids),h.push(x.shadowMapType),h.push(x.toneMapping),h.push(x.numClippingPlanes),h.push(x.numClipIntersection),h.push(x.depthPacking)}function m(h,x){a.disableAll(),x.instancing&&a.enable(0),x.instancingColor&&a.enable(1),x.instancingMorph&&a.enable(2),x.matcap&&a.enable(3),x.envMap&&a.enable(4),x.normalMapObjectSpace&&a.enable(5),x.normalMapTangentSpace&&a.enable(6),x.clearcoat&&a.enable(7),x.iridescence&&a.enable(8),x.alphaTest&&a.enable(9),x.vertexColors&&a.enable(10),x.vertexAlphas&&a.enable(11),x.vertexUv1s&&a.enable(12),x.vertexUv2s&&a.enable(13),x.vertexUv3s&&a.enable(14),x.vertexTangents&&a.enable(15),x.anisotropy&&a.enable(16),x.alphaHash&&a.enable(17),x.batching&&a.enable(18),x.dispersion&&a.enable(19),x.retroreflection&&a.enable(24),x.diffuseRoughness&&a.enable(25),x.batchingColor&&a.enable(20),x.gradientMap&&a.enable(21),x.packedNormalMap&&a.enable(22),x.vertexNormals&&a.enable(23),h.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),x.numLightProbeGrids>0&&a.enable(22),x.hasPositionAttribute&&a.enable(23),h.push(a.mask)}function M(h){let x=f[h.type],T;if(x){let w=li[x];T=hd.clone(w.uniforms)}else T=h.uniforms;return T}function I(h,x){let T=u.get(x);return T!==void 0?++T.usedTimes:(T=new kx(i,x,h,s),c.push(T),u.set(x,T)),T}function E(h){if(--h.usedTimes===0){let x=c.indexOf(h);c[x]=c[c.length-1],c.pop(),u.delete(h.cacheKey),h.destroy()}}function C(h){o.remove(h)}function S(){o.dispose()}return{getParameters:_,getProgramCacheKey:b,getUniforms:M,acquireProgram:I,releaseProgram:E,releaseShaderCache:C,programs:c,dispose:S}}function Hx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Wx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Id(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Pd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let g=0;return f.isInstancedMesh&&(g+=2),f.isSkinnedMesh&&(g+=1),g}function o(f,g,_,b,p,m){let M=i[t];return M===void 0?(M={id:f.id,object:f,geometry:g,material:_,materialVariant:a(f),groupOrder:b,renderOrder:f.renderOrder,z:p,group:m},i[t]=M):(M.id=f.id,M.object=f,M.geometry=g,M.material=_,M.materialVariant=a(f),M.groupOrder=b,M.renderOrder=f.renderOrder,M.z=p,M.group=m),t++,M}function l(f,g,_,b,p,m,M){M.reversedDepth===!0&&(p=-p);let I=o(f,g,_,b,p,m);_.transmission>0?n.push(I):_.transparent===!0?s.push(I):e.push(I)}function c(f,g,_,b,p,m){let M=o(f,g,_,b,p,m);_.transmission>0?n.unshift(M):_.transparent===!0?s.unshift(M):e.unshift(M)}function u(f,g){e.length>1&&e.sort(f||Wx),n.length>1&&n.sort(g||Id),s.length>1&&s.sort(g||Id)}function d(){for(let f=t,g=i.length;f<g;f++){let _=i[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function Xx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Pd,i.set(n,[a])):s>=r.length?(a=new Pd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function qx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new ae};break;case"SpotLight":e={position:new W,direction:new W,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":e={color:new ae,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function $x(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function Jx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Zx(i){let t=new qx,e=$x(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new W,r=new be,a=new be;function o(c){let u=0,d=0,f=0,g=0,_=0,b=0,p=0,m=0,M=0,I=0,E=0,C=0,S=0,h=0,x=0,T=0;c.sort(Jx);for(let R=0,D=c.length;R<D;R++){let P=c[R],O=P.color,B=P.intensity,q=P.distance,U=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Wi?U=P.shadow.map.texture:U=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=O.r*B,d+=O.g*B,f+=O.b*B;else if(P.isSunLight){let $=t.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let H=P.shadow,Q=e.get(P);Q.shadowIntensity=H.intensity,Q.shadowBias=H.bias,Q.shadowNormalBias=H.normalBias,Q.shadowRadius=H.radius,Q.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[_]=Q,n.sunShadowMap[_]=U;let vt=H.getViewportCount();for(let Mt=0;Mt<vt;Mt++)n.sunShadowMatrix[b+Mt]=H.getMatrix(Mt),n.sunShadowCascade[b+Mt]=H._cascadeData[Mt];b+=vt,_++}n.sun[g]=$,g++}else if(P.isDirectionalLight){let $=t.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let H=P.shadow,Q=e.get(P);Q.shadowIntensity=H.intensity,Q.shadowBias=H.bias,Q.shadowNormalBias=H.normalBias,Q.shadowRadius=H.radius,Q.shadowMapSize=H.mapSize,n.directionalShadow[p]=Q,n.directionalShadowMap[p]=U,n.directionalShadowMatrix[p]=P.shadow.matrix,C++}n.directional[p]=$,p++}else if(P.isSpotLight){let $=t.get(P);$.position.setFromMatrixPosition(P.matrixWorld),$.color.copy(O).multiplyScalar(B),$.distance=q,$.coneCos=Math.cos(P.angle),$.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),$.decay=P.decay,n.spot[M]=$;let H=P.shadow;if(P.map&&(n.spotLightMap[x]=P.map,x++,H.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[M]=H.matrix,P.castShadow){let Q=e.get(P);Q.shadowIntensity=H.intensity,Q.shadowBias=H.bias,Q.shadowNormalBias=H.normalBias,Q.shadowRadius=H.radius,Q.shadowMapSize=H.mapSize,n.spotShadow[M]=Q,n.spotShadowMap[M]=U,h++}M++}else if(P.isRectAreaLight){let $=t.get(P);$.color.copy(O).multiplyScalar(B),$.halfWidth.set(P.width*.5,0,0),$.halfHeight.set(0,P.height*.5,0),n.rectArea[I]=$,I++}else if(P.isPointLight){let $=t.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),$.distance=P.distance,$.decay=P.decay,P.castShadow){let H=P.shadow,Q=e.get(P);Q.shadowIntensity=H.intensity,Q.shadowBias=H.bias,Q.shadowNormalBias=H.normalBias,Q.shadowRadius=H.radius,Q.shadowMapSize=H.mapSize,Q.shadowCameraNear=H.camera.near,Q.shadowCameraFar=H.camera.far,n.pointShadow[m]=Q,n.pointShadowMap[m]=U,n.pointShadowMatrix[m]=P.shadow.matrix,S++}n.point[m]=$,m++}else if(P.isHemisphereLight){let $=t.get(P);$.skyColor.copy(P.color).multiplyScalar(B),$.groundColor.copy(P.groundColor).multiplyScalar(B),n.hemi[E]=$,E++}}I>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;let w=n.hash;(w.sunLength!==g||w.directionalLength!==p||w.pointLength!==m||w.spotLength!==M||w.rectAreaLength!==I||w.hemiLength!==E||w.numSunShadows!==_||w.numDirectionalShadows!==C||w.numPointShadows!==S||w.numSpotShadows!==h||w.numSpotMaps!==x)&&(n.sun.length=g,n.directional.length=p,n.spot.length=M,n.rectArea.length=I,n.point.length=m,n.hemi.length=E,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=h,n.spotShadowMap.length=h,n.spotLightMatrix.length=h+x-T,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=T,w.sunLength=g,w.directionalLength=p,w.pointLength=m,w.spotLength=M,w.rectAreaLength=I,w.hemiLength=E,w.numSunShadows=_,w.numDirectionalShadows=C,w.numPointShadows=S,w.numSpotShadows=h,w.numSpotMaps=x,n.version=Yx++)}function l(c,u){let d=0,f=0,g=0,_=0,b=0,p=0,m=u.matrixWorldInverse;for(let M=0,I=c.length;M<I;M++){let E=c[M];if(E.isSunLight){let C=n.sun[d];C.direction.setFromMatrixPosition(E.matrixWorld),C.direction.transformDirection(m),d++}else if(E.isDirectionalLight){let C=n.directional[f];C.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),f++}else if(E.isSpotLight){let C=n.spot[_];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),_++}else if(E.isRectAreaLight){let C=n.rectArea[b];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(m),a.identity(),r.copy(E.matrixWorld),r.premultiply(m),a.extractRotation(r),C.halfWidth.set(E.width*.5,0,0),C.halfHeight.set(0,E.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),b++}else if(E.isPointLight){let C=n.point[g];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(m),g++}else if(E.isHemisphereLight){let C=n.hemi[p];C.direction.setFromMatrixPosition(E.matrixWorld),C.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function Ld(i){let t=new Zx(i),e=[],n=[],s=[];function r(d){u.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Kx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Ld(i),t.set(s,[o])):r>=a.length?(o=new Ld(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function nv(i,t,e){let n=new cs,s=new jt,r=new jt,a=new ge,o=new Qa,l=new to,c={},u=e.maxTextureSize,d={[Vi]:rn,[rn]:Vi,[Xe]:Xe},f=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:jx,fragmentShader:Qx}),g=f.clone();g.defines.HORIZONTAL_PASS=1;let _=new Rn;_.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new We(_,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Er;let m=this.type;this.render=function(S,h,x){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===Ru&&(Gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Er);let T=i.getRenderTarget(),w=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),D=i.state;D.setBlending(hs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let P=m!==this.type;P&&h.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(B=>B.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,B=S.length;O<B;O++){let q=S[O],U=q.shadow;if(U===void 0){Gt("WebGLShadowMap:",q,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let $=U.getFrameExtents();s.multiply($),r.copy(U.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/$.x),s.x=r.x*$.x,U.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/$.y),s.y=r.y*$.y,U.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=H,U.map===null||P===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Hs){if(q.isPointLight){Gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new pn(s.x,s.y,{format:Wi,type:Vn,minFilter:ze,magFilter:ze,generateMipmaps:!1}),U.map.texture.name=q.name+".shadowMap",U.map.depthTexture=new Si(s.x,s.y,Cn),U.map.depthTexture.name=q.name+".shadowMapDepth",U.map.depthTexture.format=ti,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Se,U.map.depthTexture.magFilter=Se}else q.isPointLight?(U.map=new kr(s.x),U.map.depthTexture=new Sr(s.x,Gn)):(U.map=new pn(s.x,s.y),U.map.depthTexture=new Si(s.x,s.y,Gn)),U.map.depthTexture.name=q.name+".shadowMap",U.map.depthTexture.format=ti,this.type===Er?(U.map.depthTexture.compareFunction=H?Bc:Oc,U.map.depthTexture.minFilter=ze,U.map.depthTexture.magFilter=ze):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Se,U.map.depthTexture.magFilter=Se);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let Q=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();q.isPointLight!==!0&&U.updateMatrices(q,x);let vt=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:x.layers;for(let Mt=0;Mt<Q;Mt++){let Vt=U.getCamera(Mt);if(q.isPointLight){let K=U.camera,_t=U.matrix,wt=q.distance||K.far;wt!==K.far&&(K.far=wt,K.updateProjectionMatrix()),Or.setFromMatrixPosition(q.matrixWorld),K.position.copy(Or),th.copy(K.position),th.add(tv[Mt]),K.up.copy(ev[Mt]),K.lookAt(th),K.updateMatrixWorld(),_t.makeTranslation(-Or.x,-Or.y,-Or.z),Dd.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Dd,K.coordinateSystem,K.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,Mt),i.clear();else{Mt===0&&(i.setRenderTarget(U.map),i.clear());let K=U.getViewport(Mt);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),D.viewport(a)}n=U.getFrustum(Mt),E(h,x,Vt,q,vt,this.type)}U.isPointLightShadow!==!0&&this.type===Hs&&M(U,x),U.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(T,w,R)};function M(S,h){let x=t.update(b);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,g.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),S.mapPass===null?S.mapPass=new pn(s.x,s.y,{format:Wi,type:Vn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(h,null,x,f,b,null),g.uniforms.shadow_pass.value=S.mapPass.texture,g.uniforms.resolution.value.set(S.map.width,S.map.height),g.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(h,null,x,g,b,null)}function I(S,h,x,T){let w=null,R=x.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)w=R;else if(w=x.isPointLight===!0?l:o,i.localClippingEnabled&&h.clipShadows===!0&&Array.isArray(h.clippingPlanes)&&h.clippingPlanes.length!==0||h.displacementMap&&h.displacementScale!==0||h.alphaMap&&h.alphaTest>0||h.map&&h.alphaTest>0||h.alphaToCoverage===!0){let D=w.uuid,P=h.uuid,O=c[D];O===void 0&&(O={},c[D]=O);let B=O[P];B===void 0&&(B=w.clone(),O[P]=B,h.addEventListener("dispose",C)),w=B}if(w.visible=h.visible,w.wireframe=h.wireframe,T===Hs?w.side=h.shadowSide!==null?h.shadowSide:h.side:w.side=h.shadowSide!==null?h.shadowSide:d[h.side],w.alphaMap=h.alphaMap,w.alphaTest=h.alphaToCoverage===!0?.5:h.alphaTest,w.map=h.map,w.clipShadows=h.clipShadows,w.clippingPlanes=h.clippingPlanes,w.clipIntersection=h.clipIntersection,w.displacementMap=h.displacementMap,w.displacementScale=h.displacementScale,w.displacementBias=h.displacementBias,w.wireframeLinewidth=h.wireframeLinewidth,w.linewidth=h.linewidth,x.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let D=i.properties.get(w);D.light=x}return w}function E(S,h,x,T,w,R){if(S.visible===!1)return;if(S.layers.test(w)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&R===Hs)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,S.matrixWorld);let O=t.update(S),B=S.material;if(Array.isArray(B)){let q=O.groups;for(let U=0,$=q.length;U<$;U++){let H=q[U],Q=B[H.materialIndex];if(Q&&Q.visible){let vt=I(S,Q,T,R);S.onBeforeShadow(i,S,h,x,O,vt,H),i.renderBufferDirect(x,null,O,vt,S,H),S.onAfterShadow(i,S,h,x,O,vt,H)}}}else if(B.visible){let q=I(S,B,T,R);S.onBeforeShadow(i,S,h,x,O,q,null),i.renderBufferDirect(x,null,O,q,S,null),S.onAfterShadow(i,S,h,x,O,q,null)}}let P=S.children;for(let O=0,B=P.length;O<B;O++)E(P[O],h,x,T,w,R)}function C(S){S.target.removeEventListener("dispose",C);for(let x in c){let T=c[x],w=S.target.uuid;w in T&&(T[w].dispose(),delete T[w])}}}function iv(i,t){function e(){let L=!1,Y=new ge,et=null,st=new ge(0,0,0,0);return{setMask:function(ut){et!==ut&&!L&&(i.colorMask(ut,ut,ut,ut),et=ut)},setLocked:function(ut){L=ut},setClear:function(ut,ft,Bt,nt,qt){qt===!0&&(ut*=nt,ft*=nt,Bt*=nt),Y.set(ut,ft,Bt,nt),st.equals(Y)===!1&&(i.clearColor(ut,ft,Bt,nt),st.copy(Y))},reset:function(){L=!1,et=null,st.set(-1,0,0,0)}}}function n(){let L=!1,Y=!1,et=null,st=null,ut=null;return{setReversed:function(ft){if(Y!==ft){let Bt=t.get("EXT_clip_control");ft?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),Y=ft;let nt=ut;ut=null,this.setClear(nt)}},getReversed:function(){return Y},setTest:function(ft){ft?xt(i.DEPTH_TEST):Xt(i.DEPTH_TEST)},setMask:function(ft){et!==ft&&!L&&(i.depthMask(ft),et=ft)},setFunc:function(ft){if(Y&&(ft=ld[ft]),st!==ft){switch(ft){case Fa:i.depthFunc(i.NEVER);break;case Oa:i.depthFunc(i.ALWAYS);break;case Ba:i.depthFunc(i.LESS);break;case Us:i.depthFunc(i.LEQUAL);break;case ka:i.depthFunc(i.EQUAL);break;case za:i.depthFunc(i.GEQUAL);break;case Ga:i.depthFunc(i.GREATER);break;case Va:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}st=ft}},setLocked:function(ft){L=ft},setClear:function(ft){ut!==ft&&(ut=ft,Y&&(ft=1-ft),i.clearDepth(ft))},reset:function(){L=!1,et=null,st=null,ut=null,Y=!1}}}function s(){let L=!1,Y=null,et=null,st=null,ut=null,ft=null,Bt=null,nt=null,qt=null;return{setTest:function(Ct){L||(Ct?xt(i.STENCIL_TEST):Xt(i.STENCIL_TEST))},setMask:function(Ct){Y!==Ct&&!L&&(i.stencilMask(Ct),Y=Ct)},setFunc:function(Ct,pt,Yt){(et!==Ct||st!==pt||ut!==Yt)&&(i.stencilFunc(Ct,pt,Yt),et=Ct,st=pt,ut=Yt)},setOp:function(Ct,pt,Yt){(ft!==Ct||Bt!==pt||nt!==Yt)&&(i.stencilOp(Ct,pt,Yt),ft=Ct,Bt=pt,nt=Yt)},setLocked:function(Ct){L=Ct},setClear:function(Ct){qt!==Ct&&(i.clearStencil(Ct),qt=Ct)},reset:function(){L=!1,Y=null,et=null,st=null,ut=null,ft=null,Bt=null,nt=null,qt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,u={},d={},f={},g=new WeakMap,_=[],b=null,p=!1,m=null,M=null,I=null,E=null,C=null,S=null,h=null,x=new ae(0,0,0),T=0,w=!1,R=null,D=null,P=null,O=null,B=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,$=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(H)[1]),U=$>=1):H.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),U=$>=2);let Q=null,vt={},Mt=i.getParameter(i.SCISSOR_BOX),Vt=i.getParameter(i.VIEWPORT),K=new ge().fromArray(Mt),_t=new ge().fromArray(Vt);function wt(L,Y,et,st){let ut=new Uint8Array(4),ft=i.createTexture();i.bindTexture(L,ft),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<et;Bt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,ut):i.texImage2D(Y+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ut);return ft}let Dt={};Dt[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),Dt[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Dt[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(i.DEPTH_TEST),a.setFunc(Us),xe(!1),Dn(pc),xt(i.CULL_FACE),Te(hs);function xt(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function Xt(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function Re(L,Y){return L===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===Y&&f[i.READ_FRAMEBUFFER]===Y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Y),f[i.DRAW_FRAMEBUFFER]=Y,f[i.READ_FRAMEBUFFER]=Y,!0):f[L]===Y?!1:(i.bindFramebuffer(L,Y),f[L]=Y,!0)}function Ft(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),f[L]||null}function ue(L,Y){let et=_,st=!1;if(L){et=g.get(Y),et===void 0&&(et=[],g.set(Y,et));let ut=L.textures;if(et.length!==ut.length||et[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,Bt=ut.length;ft<Bt;ft++)et[ft]=i.COLOR_ATTACHMENT0+ft;et.length=ut.length,st=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,st=!0);st&&i.drawBuffers(et)}function _e(L){return b!==L?(i.useProgram(L),b=L,!0):!1}let te={[us]:i.FUNC_ADD,[Iu]:i.FUNC_SUBTRACT,[Pu]:i.FUNC_REVERSE_SUBTRACT};te[Lu]=i.MIN,te[Du]=i.MAX;let Ve={[Nu]:i.ZERO,[Uu]:i.ONE,[Fu]:i.SRC_COLOR,[xc]:i.SRC_ALPHA,[Vu]:i.SRC_ALPHA_SATURATE,[zu]:i.DST_COLOR,[Bu]:i.DST_ALPHA,[Ou]:i.ONE_MINUS_SRC_COLOR,[vc]:i.ONE_MINUS_SRC_ALPHA,[Gu]:i.ONE_MINUS_DST_COLOR,[ku]:i.ONE_MINUS_DST_ALPHA,[Hu]:i.CONSTANT_COLOR,[Wu]:i.ONE_MINUS_CONSTANT_COLOR,[Xu]:i.CONSTANT_ALPHA,[qu]:i.ONE_MINUS_CONSTANT_ALPHA};function Te(L,Y,et,st,ut,ft,Bt,nt,qt,Ct){if(L===hs){p===!0&&(Xt(i.BLEND),p=!1);return}if(p===!1&&(xt(i.BLEND),p=!0),L!==Cu){if(L!==m||Ct!==w){if((M!==us||C!==us)&&(i.blendEquation(i.FUNC_ADD),M=us,C=us),Ct)switch(L){case Ws:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mc:i.blendFunc(i.ONE,i.ONE);break;case gc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _c:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:kt("WebGLState: Invalid blending: ",L);break}else switch(L){case Ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case gc:kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _c:kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:kt("WebGLState: Invalid blending: ",L);break}I=null,E=null,S=null,h=null,x.set(0,0,0),T=0,m=L,w=Ct}return}ut=ut||Y,ft=ft||et,Bt=Bt||st,(Y!==M||ut!==C)&&(i.blendEquationSeparate(te[Y],te[ut]),M=Y,C=ut),(et!==I||st!==E||ft!==S||Bt!==h)&&(i.blendFuncSeparate(Ve[et],Ve[st],Ve[ft],Ve[Bt]),I=et,E=st,S=ft,h=Bt),(nt.equals(x)===!1||qt!==T)&&(i.blendColor(nt.r,nt.g,nt.b,qt),x.copy(nt),T=qt),m=L,w=!1}function yn(L,Y){L.side===Xe?Xt(i.CULL_FACE):xt(i.CULL_FACE);let et=L.side===rn;Y&&(et=!et),xe(et),L.blending===Ws&&L.transparent===!1?Te(hs):Te(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let st=L.stencilWrite;o.setTest(st),st&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),un(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):Xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function xe(L){R!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),R=L)}function Dn(L){L!==Au?(xt(i.CULL_FACE),L!==D&&(L===pc?i.cullFace(i.BACK):L===Eu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xt(i.CULL_FACE),D=L}function He(L){L!==P&&(U&&i.lineWidth(L),P=L)}function un(L,Y,et){L?(xt(i.POLYGON_OFFSET_FILL),(O!==Y||B!==et)&&(O=Y,B=et,a.getReversed()&&(Y=-Y,et=-et),i.polygonOffset(Y,et))):Xt(i.POLYGON_OFFSET_FILL)}function bn(L){L?xt(i.SCISSOR_TEST):Xt(i.SCISSOR_TEST)}function Mn(L){L===void 0&&(L=i.TEXTURE0+q-1),Q!==L&&(i.activeTexture(L),Q=L)}function F(L,Y,et){et===void 0&&(Q===null?et=i.TEXTURE0+q-1:et=Q);let st=vt[et];st===void 0&&(st={type:void 0,texture:void 0},vt[et]=st),(st.type!==L||st.texture!==Y)&&(Q!==et&&(i.activeTexture(et),Q=et),i.bindTexture(L,Y||Dt[L]),st.type=L,st.texture=Y)}function Sn(){let L=vt[Q];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function ve(){try{i.compressedTexImage2D(...arguments)}catch(L){kt("WebGLState:",L)}}function ye(){try{i.compressedTexImage3D(...arguments)}catch(L){kt("WebGLState:",L)}}function ot(){try{i.texSubImage2D(...arguments)}catch(L){kt("WebGLState:",L)}}function Ne(){try{i.texSubImage3D(...arguments)}catch(L){kt("WebGLState:",L)}}function Ot(){try{i.compressedTexSubImage2D(...arguments)}catch(L){kt("WebGLState:",L)}}function Wt(){try{i.compressedTexSubImage3D(...arguments)}catch(L){kt("WebGLState:",L)}}function A(){try{i.texStorage2D(...arguments)}catch(L){kt("WebGLState:",L)}}function v(){try{i.texStorage3D(...arguments)}catch(L){kt("WebGLState:",L)}}function k(){try{i.texImage2D(...arguments)}catch(L){kt("WebGLState:",L)}}function tt(){try{i.texImage3D(...arguments)}catch(L){kt("WebGLState:",L)}}function j(L){return d[L]!==void 0?d[L]:i.getParameter(L)}function rt(L,Y){d[L]!==Y&&(i.pixelStorei(L,Y),d[L]=Y)}function lt(L){K.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),K.copy(L))}function J(L){_t.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),_t.copy(L))}function Z(L,Y){let et=c.get(Y);et===void 0&&(et=new WeakMap,c.set(Y,et));let st=et.get(L);st===void 0&&(st=i.getUniformBlockIndex(Y,L.name),i.uniformBlockBinding(Y,st,st),et.set(L,st))}function at(L,Y,et){let ut=c.get(Y).get(L);l[ut]!==et&&(i.bindBufferBase(i.UNIFORM_BUFFER,ut,et),l[ut]=et)}function St(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},Q=null,vt={},f={},l={},g=new WeakMap,_=[],b=null,p=!1,m=null,M=null,I=null,E=null,C=null,S=null,h=null,x=new ae(0,0,0),T=0,w=!1,R=null,D=null,P=null,O=null,B=null,K.set(0,0,i.canvas.width,i.canvas.height),_t.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:Xt,bindFramebuffer:Re,getBoundFramebuffer:Ft,drawBuffers:ue,useProgram:_e,setBlending:Te,setMaterial:yn,setFlipSided:xe,setCullFace:Dn,setLineWidth:He,setPolygonOffset:un,setScissorTest:bn,activeTexture:Mn,bindTexture:F,unbindTexture:Sn,compressedTexImage2D:ve,compressedTexImage3D:ye,texImage2D:k,texImage3D:tt,pixelStorei:rt,getParameter:j,updateUBOMapping:Z,uniformBlockBinding:at,texStorage2D:A,texStorage3D:v,texSubImage2D:ot,texSubImage3D:Ne,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Wt,scissor:lt,viewport:J,reset:St}}function sv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new jt,u=new WeakMap,d=new Set,f,g=new WeakMap,_=new Set,b=new FinalizationRegistry(A=>_.delete(A)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,v){return p?new OffscreenCanvas(A,v):gr("canvas")}function M(A,v,k){let tt=1,j=Wt(A);if((j.width>k||j.height>k)&&(tt=k/Math.max(j.width,j.height)),tt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let rt=Math.floor(tt*j.width),lt=Math.floor(tt*j.height);f===void 0&&(f=m(rt,lt));let J=v?m(rt,lt):f;return J.width=rt,J.height=lt,J.getContext("2d").drawImage(A,0,0,rt,lt),Gt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+rt+"x"+lt+")."),J}else return"data"in A&&Gt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function I(A){return A.type===Cn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function E(A){i.generateMipmap(A)}function C(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(A,v,k,tt,j,rt=!1){if(A!==null){if(i[A]!==void 0)return i[A];Gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let lt;tt&&(lt=t.get("EXT_texture_norm16"),lt||Gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=v;if(v===i.RED&&(k===i.FLOAT&&(J=i.R32F),k===i.HALF_FLOAT&&(J=i.R16F),k===i.UNSIGNED_BYTE&&(J=i.R8),k===i.UNSIGNED_SHORT&&lt&&(J=lt.R16_EXT),k===i.SHORT&&lt&&(J=lt.R16_SNORM_EXT)),v===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.R8UI),k===i.UNSIGNED_SHORT&&(J=i.R16UI),k===i.UNSIGNED_INT&&(J=i.R32UI),k===i.BYTE&&(J=i.R8I),k===i.SHORT&&(J=i.R16I),k===i.INT&&(J=i.R32I)),v===i.RG&&(k===i.FLOAT&&(J=i.RG32F),k===i.HALF_FLOAT&&(J=i.RG16F),k===i.UNSIGNED_BYTE&&(J=i.RG8),k===i.UNSIGNED_SHORT&&lt&&(J=lt.RG16_EXT),k===i.SHORT&&lt&&(J=lt.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RG8UI),k===i.UNSIGNED_SHORT&&(J=i.RG16UI),k===i.UNSIGNED_INT&&(J=i.RG32UI),k===i.BYTE&&(J=i.RG8I),k===i.SHORT&&(J=i.RG16I),k===i.INT&&(J=i.RG32I)),v===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RGB8UI),k===i.UNSIGNED_SHORT&&(J=i.RGB16UI),k===i.UNSIGNED_INT&&(J=i.RGB32UI),k===i.BYTE&&(J=i.RGB8I),k===i.SHORT&&(J=i.RGB16I),k===i.INT&&(J=i.RGB32I)),v===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),k===i.UNSIGNED_INT&&(J=i.RGBA32UI),k===i.BYTE&&(J=i.RGBA8I),k===i.SHORT&&(J=i.RGBA16I),k===i.INT&&(J=i.RGBA32I)),v===i.RGB&&(k===i.UNSIGNED_SHORT&&lt&&(J=lt.RGB16_EXT),k===i.SHORT&&lt&&(J=lt.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),v===i.RGBA){let Z=rt?pr:ne.getTransfer(j);k===i.FLOAT&&(J=i.RGBA32F),k===i.HALF_FLOAT&&(J=i.RGBA16F),k===i.UNSIGNED_BYTE&&(J=Z===he?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&lt&&(J=lt.RGBA16_EXT),k===i.SHORT&&lt&&(J=lt.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function h(A,v){let k;return A?v===null||v===Gn||v===ds?k=i.DEPTH24_STENCIL8:v===Cn?k=i.DEPTH32F_STENCIL8:v===Xs&&(k=i.DEPTH24_STENCIL8,Gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Gn||v===ds?k=i.DEPTH_COMPONENT24:v===Cn?k=i.DEPTH_COMPONENT32F:v===Xs&&(k=i.DEPTH_COMPONENT16),k}function x(A,v){return I(A)===!0||A.isFramebufferTexture&&A.minFilter!==Se&&A.minFilter!==ze?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function T(A){let v=new WeakRef(A);n.get(A).__ref=v,_.add(v),b.register(A,v,v)}function w(A){let v=n.get(A).__ref;v!==void 0&&(_.delete(v),b.unregister(v))}function R(A){P(A.target)}function D(A){O(A.target)}function P(A){A.removeEventListener("dispose",R),w(A),q(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&d.delete(A)}function O(A){A.removeEventListener("dispose",D),w(A),$(A)}function B(){for(let A of _){let v=A.deref();v!==void 0&&(v.isRenderTarget===!0?O(v):P(v))}_.clear(),d.clear()}function q(A){let v=n.get(A);if(v.__webglInit===void 0)return;let k=A.source,tt=g.get(k);if(tt){let j=tt[v.__cacheKey];j.usedTimes--,j.usedTimes===0&&U(A),Object.keys(tt).length===0&&g.delete(k)}n.remove(A)}function U(A){let v=n.get(A);i.deleteTexture(v.__webglTexture);let k=A.source,tt=g.get(k);delete tt[v.__cacheKey],a.memory.textures--}function $(A){let v=n.get(A);v.__depthDisposeCallback&&v.__depthDisposeCallback();let k=A.depthTexture;if(k&&k.renderTarget===A&&P(k),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(v.__webglFramebuffer[j]))for(let rt=0;rt<v.__webglFramebuffer[j].length;rt++)i.deleteFramebuffer(v.__webglFramebuffer[j][rt]);else i.deleteFramebuffer(v.__webglFramebuffer[j]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[j])}else{if(Array.isArray(v.__webglFramebuffer))for(let j=0;j<v.__webglFramebuffer.length;j++)i.deleteFramebuffer(v.__webglFramebuffer[j]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let j=0;j<v.__webglColorRenderbuffer.length;j++)v.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[j]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let tt=A.textures;for(let j=0,rt=tt.length;j<rt;j++){let lt=n.get(tt[j]);lt.__webglTexture&&(i.deleteTexture(lt.__webglTexture),a.memory.textures--),n.remove(tt[j])}n.remove(A)}let H=0;function Q(){H=0}function vt(){return H}function Mt(A){H=A}function Vt(){let A=H;return A>=s.maxTextures&&Gt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,A}function K(A){let v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.mipmapsAutoUpdate),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function _t(A,v){let k=n.get(A);if(A.isVideoTexture&&Ne(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){let tt=A.image;if(tt===null)Gt("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Gt("WebGLRenderer: Texture marked for update but image is incomplete");else{Te(k,A,v);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+v)}function wt(A,v){let k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){Te(k,A,v);return}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+v)}function Dt(A,v){let k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){Te(k,A,v);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+v)}function xt(A,v){let k=n.get(A);if(A.version>0&&k.__version!==A.version){yn(k,A,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+v)}let Xt={[Ha]:i.REPEAT,[Tn]:i.CLAMP_TO_EDGE,[Wa]:i.MIRRORED_REPEAT},Re={[Se]:i.NEAREST,[go]:i.NEAREST_MIPMAP_NEAREST,[Rc]:i.NEAREST_MIPMAP_LINEAR,[ze]:i.LINEAR,[Ju]:i.LINEAR_MIPMAP_NEAREST,[Ti]:i.LINEAR_MIPMAP_LINEAR},Ft={[Qu]:i.NEVER,[kc]:i.ALWAYS,[td]:i.LESS,[Oc]:i.LEQUAL,[ed]:i.EQUAL,[Bc]:i.GEQUAL,[nd]:i.GREATER,[id]:i.NOTEQUAL};function ue(A,v){let k=v.magFilter,tt=v.minFilter;if(v.type===Cn&&v.format!==ti&&v.format!==ai&&t.has("OES_texture_float_linear")===!1&&((k!==Se||tt!==Se&&tt!==go)&&Qn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=Se,tt=tt!==Se&&tt!==ze&&v.mipmaps.length>0?go:Se),i.texParameteri(A,i.TEXTURE_WRAP_S,Xt[v.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Xt[v.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Xt[v.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Re[k]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Re[tt]),v.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Ft[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Se||v.minFilter!==Rc&&v.minFilter!==Ti||v.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function _e(A,v){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",R),T(v));let tt=v.source,j=g.get(tt);j===void 0&&(j={},g.set(tt,j));let rt=K(v);if(rt!==A.__cacheKey){j[rt]===void 0&&(j[rt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),j[rt].usedTimes++;let lt=j[A.__cacheKey];lt!==void 0&&(j[A.__cacheKey].usedTimes--,lt.usedTimes===0&&U(v)),A.__cacheKey=rt,A.__webglTexture=j[rt].texture}return k}function te(A,v,k){return Math.floor(Math.floor(A/k)/v)}function Ve(A,v,k,tt){let rt=A.updateRanges;if(rt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,k,tt,v.data);else{rt.sort((St,L)=>St.start-L.start);let lt=0;for(let St=1;St<rt.length;St++){let L=rt[lt],Y=rt[St],et=L.start+L.count,st=te(Y.start,v.width,4),ut=te(L.start,v.width,4);Y.start<=et+1&&st===ut&&te(Y.start+Y.count-1,v.width,4)===st?L.count=Math.max(L.count,Y.start+Y.count-L.start):(++lt,rt[lt]=Y)}rt.length=lt+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),Z=e.getParameter(i.UNPACK_SKIP_PIXELS),at=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let St=0,L=rt.length;St<L;St++){let Y=rt[St],et=Math.floor(Y.start/4),st=Math.ceil(Y.count/4),ut=et%v.width,ft=Math.floor(et/v.width),Bt=st,nt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,ft),e.texSubImage2D(i.TEXTURE_2D,0,ut,ft,Bt,nt,k,tt,v.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(i.UNPACK_SKIP_ROWS,at)}}function Te(A,v,k){let tt=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(tt=i.TEXTURE_3D);let j=_e(A,v),rt=v.source;e.bindTexture(tt,A.__webglTexture,i.TEXTURE0+k);let lt=n.get(rt);if(rt.version!==lt.__version||j===!0){if(e.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let nt=ne.getPrimaries(ne.workingColorSpace),qt=v.colorSpace===Wn?null:ne.getPrimaries(v.colorSpace),Ct=v.colorSpace===Wn||nt===qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let Z=M(v.image,!1,s.maxTextureSize);Z=Ot(v,Z);let at=r.convert(v.format,v.colorSpace),St=r.convert(v.type),L=S(v.internalFormat,at,St,v.normalized,v.colorSpace,v.isVideoTexture);ue(tt,v);let Y,et=v.mipmaps,st=v.isVideoTexture!==!0,ut=lt.__version===void 0||j===!0,ft=rt.dataReady,Bt=x(v,Z);if(v.isDepthTexture)L=h(v.format===ai,v.type),ut&&(st?e.texStorage2D(i.TEXTURE_2D,1,L,Z.width,Z.height):e.texImage2D(i.TEXTURE_2D,0,L,Z.width,Z.height,0,at,St,null));else if(v.isDataTexture)if(et.length>0){st&&ut&&e.texStorage2D(i.TEXTURE_2D,Bt,L,et[0].width,et[0].height);for(let nt=0,qt=et.length;nt<qt;nt++)Y=et[nt],st?ft&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Y.width,Y.height,at,St,Y.data):e.texImage2D(i.TEXTURE_2D,nt,L,Y.width,Y.height,0,at,St,Y.data);v.generateMipmaps=!1}else st?(ut&&e.texStorage2D(i.TEXTURE_2D,Bt,L,Z.width,Z.height),ft&&Ve(v,Z,at,St)):e.texImage2D(i.TEXTURE_2D,0,L,Z.width,Z.height,0,at,St,Z.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){st&&ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,L,et[0].width,et[0].height,Z.depth);for(let nt=0,qt=et.length;nt<qt;nt++)if(Y=et[nt],v.format!==Hn)if(at!==null)if(st){if(ft)if(v.layerUpdates.size>0){let Ct=qc(Y.width,Y.height,v.format,v.type);for(let pt of v.layerUpdates){let Yt=Y.data.subarray(pt*Ct/Y.data.BYTES_PER_ELEMENT,(pt+1)*Ct/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,pt,Y.width,Y.height,1,at,Yt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,Y.width,Y.height,Z.depth,at,Y.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,L,Y.width,Y.height,Z.depth,0,Y.data,0,0);else Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?ft&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,Y.width,Y.height,Z.depth,at,St,Y.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,L,Y.width,Y.height,Z.depth,0,at,St,Y.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{st&&ut&&e.texStorage2D(i.TEXTURE_2D,Bt,L,et[0].width,et[0].height);for(let nt=0,qt=et.length;nt<qt;nt++)Y=et[nt],v.format!==Hn?at!==null?st?ft&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,Y.width,Y.height,at,Y.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,L,Y.width,Y.height,0,Y.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?ft&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Y.width,Y.height,at,St,Y.data):e.texImage2D(i.TEXTURE_2D,nt,L,Y.width,Y.height,0,at,St,Y.data)}else if(v.isDataArrayTexture)if(st){if(ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,L,Z.width,Z.height,Z.depth),ft)if(v.layerUpdates.size>0){let nt=qc(Z.width,Z.height,v.format,v.type);for(let qt of v.layerUpdates){let Ct=Z.data.subarray(qt*nt/Z.data.BYTES_PER_ELEMENT,(qt+1)*nt/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,qt,Z.width,Z.height,1,at,St,Ct)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,at,St,Z.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,L,Z.width,Z.height,Z.depth,0,at,St,Z.data);else if(v.isData3DTexture)st?(ut&&e.texStorage3D(i.TEXTURE_3D,Bt,L,Z.width,Z.height,Z.depth),ft&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,at,St,Z.data)):e.texImage3D(i.TEXTURE_3D,0,L,Z.width,Z.height,Z.depth,0,at,St,Z.data);else if(v.isFramebufferTexture){if(ut)if(st)e.texStorage2D(i.TEXTURE_2D,Bt,L,Z.width,Z.height);else{let nt=Z.width,qt=Z.height;for(let Ct=0;Ct<Bt;Ct++)e.texImage2D(i.TEXTURE_2D,Ct,L,nt,qt,0,at,St,null),nt>>=1,qt>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let nt=i.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==nt){nt.appendChild(Z),d.add(v),nt.onpaint=Yt=>{let Ce=Yt.changedElements;for(let Nn of d)Ce.includes(Nn.image)&&(Nn.needsUpdate=!0)},nt.requestPaint();return}let qt;try{qt=nt.getElementImageDefaultSize(Z)}catch(Yt){if(Yt.name!=="InvalidStateError")throw Yt;nt.requestPaint();return}let Ct=Math.ceil(qt.width),pt=Math.ceil(qt.height);if(Ct===0||pt===0)return;(ut||A.__width!==Ct||A.__height!==pt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ct,pt,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=Ct,A.__height=pt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Z,{width:Ct,height:pt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(et.length>0){if(st&&ut){let nt=Wt(et[0]);e.texStorage2D(i.TEXTURE_2D,Bt,L,nt.width,nt.height)}for(let nt=0,qt=et.length;nt<qt;nt++)Y=et[nt],st?ft&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,at,St,Y):e.texImage2D(i.TEXTURE_2D,nt,L,at,St,Y);v.generateMipmaps=!1}else if(st){if(ut){let nt=Wt(Z);e.texStorage2D(i.TEXTURE_2D,Bt,L,nt.width,nt.height)}ft&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at,St,Z)}else e.texImage2D(i.TEXTURE_2D,0,L,at,St,Z);I(v)&&v.mipmapsAutoUpdate===!0&&E(tt),lt.__version=rt.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function yn(A,v,k){if(v.image.length!==6)return;let tt=_e(A,v),j=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+k);let rt=n.get(j);if(j.version!==rt.__version||tt===!0){e.activeTexture(i.TEXTURE0+k);let lt=ne.getPrimaries(ne.workingColorSpace),J=v.colorSpace===Wn?null:ne.getPrimaries(v.colorSpace),Z=v.colorSpace===Wn||lt===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let at=v.isCompressedTexture||v.image[0].isCompressedTexture,St=v.image[0]&&v.image[0].isDataTexture,L=[];for(let pt=0;pt<6;pt++)!at&&!St?L[pt]=M(v.image[pt],!0,s.maxCubemapSize):L[pt]=St?v.image[pt].image:v.image[pt],L[pt]=Ot(v,L[pt]);let Y=L[0],et=r.convert(v.format,v.colorSpace),st=r.convert(v.type),ut=S(v.internalFormat,et,st,v.normalized,v.colorSpace),ft=v.isVideoTexture!==!0,Bt=rt.__version===void 0||tt===!0,nt=j.dataReady,qt=x(v,Y);ue(i.TEXTURE_CUBE_MAP,v);let Ct;if(v.isDepthTexture){if(ut=h(v.format===ai,v.type),Bt)if(ft)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ut,Y.width,Y.height);else for(let pt=0;pt<6;pt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ut,Y.width,Y.height,0,et,st,null)}else if(at){ft&&Bt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,ut,Y.width,Y.height);for(let pt=0;pt<6;pt++){Ct=L[pt].mipmaps;for(let Yt=0;Yt<Ct.length;Yt++){let Ce=Ct[Yt];v.format!==Hn?et!==null?ft?nt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Yt,0,0,Ce.width,Ce.height,et,Ce.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Yt,ut,Ce.width,Ce.height,0,Ce.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ft?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Yt,0,0,Ce.width,Ce.height,et,st,Ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Yt,ut,Ce.width,Ce.height,0,et,st,Ce.data)}}}else{if(Ct=v.mipmaps,ft&&Bt){Ct.length>0&&qt++;let pt=Wt(L[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,ut,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(St){ft?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,L[pt].width,L[pt].height,et,st,L[pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ut,L[pt].width,L[pt].height,0,et,st,L[pt].data);for(let Yt=0;Yt<Ct.length;Yt++){let Nn=Ct[Yt].image[pt].image;ft?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Yt+1,0,0,Nn.width,Nn.height,et,st,Nn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Yt+1,ut,Nn.width,Nn.height,0,et,st,Nn.data)}}else{ft?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,et,st,L[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ut,et,st,L[pt]);for(let Yt=0;Yt<Ct.length;Yt++){let Ce=Ct[Yt];ft?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Yt+1,0,0,et,st,Ce.image[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Yt+1,ut,et,st,Ce.image[pt])}}}I(v)&&v.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),rt.__version=j.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function xe(A,v,k,tt,j,rt){let lt=r.convert(k.format,k.colorSpace),J=r.convert(k.type),Z=S(k.internalFormat,lt,J,k.normalized,k.colorSpace),at=n.get(v),St=n.get(k);if(St.__renderTarget=v,!at.__hasExternalTextures){let L=Math.max(1,v.width>>rt),Y=Math.max(1,v.height>>rt);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,rt,Z,L,Y,v.depth,0,lt,J,null):e.texImage2D(j,rt,Z,L,Y,0,lt,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),ot(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,j,St.__webglTexture,0,ye(v)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,j,St.__webglTexture,rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Dn(A,v,k){if(i.bindRenderbuffer(i.RENDERBUFFER,A),v.depthBuffer){let tt=v.depthTexture,j=tt&&tt.isDepthTexture?tt.type:null,rt=h(v.stencilBuffer,j),lt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ot(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye(v),rt,v.width,v.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye(v),rt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,rt,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,A)}else{let tt=v.textures;for(let j=0;j<tt.length;j++){let rt=tt[j],lt=r.convert(rt.format,rt.colorSpace),J=r.convert(rt.type),Z=S(rt.internalFormat,lt,J,rt.normalized,rt.colorSpace);ot(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye(v),Z,v.width,v.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye(v),Z,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Z,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function He(A,v,k){let tt=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(v.depthTexture);j.__renderTarget=v;let rt=tt?v.depthTexture.image[0]:v.depthTexture.image;(!j.__webglTexture||rt.width!==v.width||rt.height!==v.height)&&(rt.width=v.width,rt.height=v.height,v.depthTexture.needsUpdate=!0),tt?xt(v.depthTexture,0):_t(v.depthTexture,0);let lt=j.__webglTexture,J=ye(v),Z=tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,at=v.depthTexture.format===ai?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===ti)ot(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,Z,lt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,at,Z,lt,0);else if(v.depthTexture.format===ai)ot(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,Z,lt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,at,Z,lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function un(A){let v=n.get(A),k=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){let tt=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),tt){let j=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,tt.removeEventListener("dispose",j)};tt.addEventListener("dispose",j),v.__depthDisposeCallback=j}v.__boundDepthTexture=tt}if(A.depthTexture&&!v.__autoAllocateDepthBuffer)if(k)for(let tt=0;tt<6;tt++)He(v.__webglFramebuffer[tt],A,tt);else A.texture.mipmaps.length>0?He(v.__webglFramebuffer[0],A,0):He(v.__webglFramebuffer,A,0);else if(k){v.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[tt]),v.__webglDepthbuffer[tt]===void 0)v.__webglDepthbuffer[tt]=i.createRenderbuffer(),Dn(v.__webglDepthbuffer[tt],A,!1);else{let j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=v.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,rt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Dn(v.__webglDepthbuffer,A,!1);else{let j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function bn(A,v,k){let tt=n.get(A);v!==void 0&&xe(tt.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&un(A)}function Mn(A){let v=A.texture,k=n.get(A),tt=n.get(v);A.addEventListener("dispose",D),T(A);let j=A.textures,rt=A.isWebGLCubeRenderTarget===!0,lt=j.length>1;if(lt||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=v.version,a.memory.textures++),rt){k.__webglFramebuffer=[];for(let J=0;J<6;J++)if(v.mipmaps.length>0){k.__webglFramebuffer[J]=[];for(let Z=0;Z<v.mipmaps.length;Z++)k.__webglFramebuffer[J][Z]=i.createFramebuffer()}else k.__webglFramebuffer[J]=i.createFramebuffer()}else{if(v.mipmaps.length>0){k.__webglFramebuffer=[];for(let J=0;J<v.mipmaps.length;J++)k.__webglFramebuffer[J]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(lt)for(let J=0,Z=j.length;J<Z;J++){let at=n.get(j[J]);at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&ot(A)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let J=0;J<j.length;J++){let Z=j[J];k.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[J]);let at=r.convert(Z.format,Z.colorSpace),St=r.convert(Z.type),L=S(Z.internalFormat,at,St,Z.normalized,Z.colorSpace,A.isXRRenderTarget===!0),Y=ye(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,L,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,k.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Dn(k.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(rt){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),ue(i.TEXTURE_CUBE_MAP,v);for(let J=0;J<6;J++)if(v.mipmaps.length>0)for(let Z=0;Z<v.mipmaps.length;Z++)xe(k.__webglFramebuffer[J][Z],A,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Z);else xe(k.__webglFramebuffer[J],A,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);I(v)?E(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(lt){for(let J=0,Z=j.length;J<Z;J++){let at=j[J],St=n.get(at),L=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(L=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(L,St.__webglTexture),ue(L,at),xe(k.__webglFramebuffer,A,at,i.COLOR_ATTACHMENT0+J,L,0),I(at)&&E(L)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(J=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,tt.__webglTexture),ue(J,v),v.mipmaps.length>0)for(let Z=0;Z<v.mipmaps.length;Z++)xe(k.__webglFramebuffer[Z],A,v,i.COLOR_ATTACHMENT0,J,Z);else xe(k.__webglFramebuffer,A,v,i.COLOR_ATTACHMENT0,J,0);I(v)?E(J):v.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&un(A)}function F(A){let v=A.textures;for(let k=0,tt=v.length;k<tt;k++){let j=v[k];if(I(j)&&j.mipmapsAutoUpdate===!0){let rt=C(A),lt=n.get(j).__webglTexture;e.bindTexture(rt,lt),E(rt),e.unbindTexture()}}}let Sn=[];function ve(A){if(A.samples>0){if(ot(A)===!1){let v=A.textures,k=A.width,tt=A.height,j=i.COLOR_BUFFER_BIT,rt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=n.get(A),J=v.length>1;if(J)for(let at=0;at<v.length;at++)e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let at=0;at<v.length;at++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,lt.__webglColorRenderbuffer[at]);let St=n.get(v[at]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,St,0)}i.blitFramebuffer(0,0,k,tt,0,0,k,tt,j,i.NEAREST),l===!0&&(Sn.length=0,Sn.push(i.COLOR_ATTACHMENT0+at),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Sn.push(rt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Sn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let at=0;at<v.length;at++){e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,lt.__webglColorRenderbuffer[at]);let St=n.get(v[at]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,St,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let v=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function ye(A){return Math.min(s.maxSamples,A.samples)}function ot(A){let v=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ne(A){let v=a.render.frame;u.get(A)!==v&&(u.set(A,v),A.update())}function Ot(A,v){let k=A.colorSpace,tt=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==os&&k!==Wn&&(ne.getTransfer(k)===he?(tt!==Hn||j!==gn)&&Gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):kt("WebGLTextures: Unsupported texture color space:",k)),v}function Wt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Vt,this.resetTextureUnits=Q,this.getTextureUnits=vt,this.setTextureUnits=Mt,this.setTexture2D=_t,this.setTexture2DArray=wt,this.setTexture3D=Dt,this.setTextureCube=xt,this.rebindTextures=bn,this.setupRenderTarget=Mn,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=un,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=ot,this.dispose=B}function rv(i,t){function e(n,s=Wn){let r,a=ne.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===xo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Lc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Cc)return i.BYTE;if(n===Ic)return i.SHORT;if(n===Xs)return i.UNSIGNED_SHORT;if(n===_o)return i.INT;if(n===Gn)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===Vn)return i.HALF_FLOAT;if(n===Dc)return i.ALPHA;if(n===Nc)return i.RGB;if(n===Hn)return i.RGBA;if(n===ti)return i.DEPTH_COMPONENT;if(n===ai)return i.DEPTH_STENCIL;if(n===Uc)return i.RED;if(n===yo)return i.RED_INTEGER;if(n===Wi)return i.RG;if(n===bo)return i.RG_INTEGER;if(n===Mo)return i.RGBA_INTEGER;if(n===Ir||n===Pr||n===Lr||n===Dr)if(a===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ir)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ir)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===So||n===wo||n===To||n===Ao)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===So)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===To)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ao)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Eo||n===Ro||n===Co||n===Io||n===Po||n===Nr||n===Lo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Eo||n===Ro)return a===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Co)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Io)return r.COMPRESSED_R11_EAC;if(n===Po)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Nr)return r.COMPRESSED_RG11_EAC;if(n===Lo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Do||n===No||n===Uo||n===Fo||n===Oo||n===Bo||n===ko||n===zo||n===Go||n===Vo||n===Ho||n===Wo||n===Xo||n===qo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Do)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===No)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Uo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ko)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Go)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ho)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$o||n===Yo||n===Jo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===$o)return a===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zo||n===Ko||n===Ur||n===jo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Zo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ko)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ur)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function cv(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Hc(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,I,E){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&g(p,m,E)):m.isMeshMatcapMaterial?(r(p,m),_(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),b(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,M,I):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===rn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===rn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let M=t.get(m),I=M.envMap,E=M.envMapRotation;I&&(p.envMap.value=I,p.envMapRotation.value.setFromMatrix4(lv.makeRotationFromEuler(E)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Wd),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,M,I){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=I*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function g(p,m,M){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===rn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,m){m.matcap&&(p.matcap.value=m.matcap)}function b(p,m){let M=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function hv(i,t,e,n){let s={},r={};function a(M,I){let E=I.program;n.uniformBlockBinding(M,E,s[M.id])}function o(M,I){let E=s[M.id];E===void 0&&(_(M),E=l(M),s[M.id]=E,M.addEventListener("dispose",p));let C=I.program;n.updateUBOMapping(M,C);let S=t.render.frame;r[M.id]!==S&&(c(M),r[M.id]=S)}function l(M){let I=i.createBuffer(),E=M.__size,C=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,E,C),i.bindBuffer(i.UNIFORM_BUFFER,null),I}function c(M){let I=s[M.id],E=M.uniforms,C=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,I);for(let S=0,h=E.length;S<h;S++){let x=E[S];if(Array.isArray(x))for(let T=0,w=x.length;T<w;T++)u(x[T],S,T,C);else u(x,S,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,I,E,C){if(f(M,I,E,C)===!0){let S=M.__offset,h=M.value;if(Array.isArray(h)){let x=0;for(let T=0;T<h.length;T++){let w=h[T],R=b(w,!0);d(w,M.__data,x),x+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else d(h,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,M.__data)}}function d(M,I,E){typeof M=="number"||typeof M=="boolean"?I[E]=M:M.isMatrix3?(I[E]=M.elements[0],I[E+1]=M.elements[1],I[E+2]=M.elements[2],I[E+3]=0,I[E+4]=M.elements[3],I[E+5]=M.elements[4],I[E+6]=M.elements[5],I[E+7]=0,I[E+8]=M.elements[6],I[E+9]=M.elements[7],I[E+10]=M.elements[8],I[E+11]=0):ArrayBuffer.isView(M)?I.set(M.subarray(0,I.length-E),E):M.toArray(I,E)}function f(M,I,E,C){let S=M.value,h=I+"_"+E;if(Array.isArray(S)){C[h]===void 0&&(C[h]=[]);let x=C[h],T=!1;for(let w=0;w<S.length;w++)g(S[w],x,w)===!0&&(T=!0);return T}return g(S,C,h)}function g(M,I,E){if(I[E]===void 0)return typeof M=="number"||typeof M=="boolean"?I[E]=M:ArrayBuffer.isView(M)?I[E]=M.slice():I[E]=M.clone(),!0;{let C=I[E];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return I[E]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(C.equals(M)===!1)return C.copy(M),!0}}return!1}function _(M){let I=M.uniforms,E=0,C=16;for(let h=0,x=I.length;h<x;h++){let T=Array.isArray(I[h])?I[h]:[I[h]];for(let w=0,R=T.length;w<R;w++){let D=T[w],P=Array.isArray(D.value)?D.value:[D.value],O=Array.isArray(I[h])||Array.isArray(D.value),B=E;for(let U=0,$=P.length;U<$;U++){let H=P[U],Q=b(H,O),vt=E%C,Mt=vt%Q.boundary,Vt=vt+Mt;E+=Mt,Vt!==0&&C-Vt<Q.storage&&(E+=C-Vt),U===0&&(B=E),E+=Q.storage}let q=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new q((E-B)/Float32Array.BYTES_PER_ELEMENT),D.__offset=B}}let S=E%C;return S>0&&(E+=C-S),M.__size=E,M.__cache={},this}function b(M,I){let E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=16,E.storage=48):M.isMatrix4?(E.boundary=16,E.storage=64):M.isTexture?Gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(E.boundary=16,E.storage=M.byteLength):Gt("WebGLRenderer: Unsupported uniform value type.",M),I===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function p(M){let I=M.target;I.removeEventListener("dispose",p),i.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:m}}function dv(){return oi===null&&(oi=new zs(uv,16,16,Wi,Vn),oi.name="DFG_LUT",oi.minFilter=ze,oi.magFilter=ze,oi.wrapS=Tn,oi.wrapT=Tn,oi.generateMipmaps=!1,oi.needsUpdate=!0),oi}var Am,Em,Rm,Cm,Im,Pm,Lm,Dm,Nm,Um,Fm,Om,Bm,km,zm,Gm,Vm,Hm,Wm,Xm,qm,$m,Ym,Jm,Zm,Km,jm,Qm,tg,eg,ng,ig,sg,rg,ag,og,lg,cg,hg,ug,dg,fg,pg,mg,gg,_g,xg,vg,yg,bg,Mg,Sg,wg,Tg,Ag,Eg,Rg,Cg,Ig,Pg,Lg,Dg,Ng,Ug,Fg,Og,Bg,kg,zg,Gg,Vg,Hg,Wg,Xg,qg,$g,Yg,Jg,Zg,Kg,jg,Qg,t0,e0,n0,i0,s0,r0,a0,o0,l0,c0,h0,u0,d0,f0,p0,m0,g0,_0,x0,v0,y0,b0,M0,S0,w0,T0,A0,E0,R0,C0,I0,P0,L0,D0,N0,U0,F0,O0,B0,k0,z0,G0,V0,H0,W0,X0,q0,$0,Y0,J0,Z0,K0,j0,Q0,t_,e_,n_,i_,s_,Jt,kr,nl,r_,md,a_,eh,gt,li,tl,l_,Ud,gd,p_,m_,Fd,Od,g_,__,x_,zr,C_,Bd,kd,zd,Gd,Vd,Hd,_d,xd,vd,yd,bd,nh,ih,sh,Qc,qs,xx,vx,wd,Sx,el,Cx,Px,Dx,Ux,Ox,zx,ah,oh,Yx,jx,Qx,tv,ev,Dd,Or,th,av,ov,lh,ch,lv,Wd,uv,oi,sl,Xd=Ol(()=>{Ee();jc();jc();Am=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Em=`#ifdef USE_ALPHAHASH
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
#endif`,Rm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Im=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Dm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nm=`#ifdef USE_BATCHING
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
#endif`,Um=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Om=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,km=`#ifdef USE_IRIDESCENCE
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
#endif`,zm=`#ifdef USE_BUMPMAP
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
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jm=`#define PI 3.141592653589793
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
} // validated`,Zm=`vec3 transformedNormal = objectNormal;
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
#endif`,Km=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,eg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ng=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ig=`#ifdef USE_ENVMAP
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
#endif`,sg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,rg=`#ifdef USE_ENVMAP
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
#endif`,ag=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,og=`#ifdef USE_ENVMAP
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
#endif`,lg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ug=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,fg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,_g=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,xg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mg=`PhysicalMaterial material;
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
#endif`,Sg=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,wg=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Tg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Ag=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Eg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Rg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ig=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ng=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ug=`#if defined( USE_POINTS_UV )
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
#endif`,Fg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Og=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kg=`#if defined( USE_MORPHCOLORS )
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
#endif`,zg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gg=`#ifdef USE_MORPHTARGETS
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
#endif`,Vg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$g=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Yg=`#ifdef USE_NORMALMAP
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
#endif`,Jg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,t0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,e0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,n0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,i0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,s0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,r0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,a0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,o0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,l0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,h0=`float getShadowMask() {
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
}`,u0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,d0=`#ifdef USE_SKINNING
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
#endif`,f0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,p0=`#ifdef USE_SKINNING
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
#endif`,m0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,g0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,v0=`#ifdef USE_TRANSMISSION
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
#endif`,y0=`#ifdef USE_TRANSMISSION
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
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,T0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,A0=`uniform sampler2D t2D;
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
}`,E0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P0=`#include <common>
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
}`,L0=`#if DEPTH_PACKING == 3200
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
}`,D0=`#define DISTANCE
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
}`,N0=`#define DISTANCE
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
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`uniform float scale;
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
}`,B0=`uniform vec3 diffuse;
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
}`,k0=`#include <common>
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
}`,z0=`uniform vec3 diffuse;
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
}`,G0=`#define LAMBERT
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
}`,V0=`#define LAMBERT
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
}`,H0=`#define MATCAP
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
}`,W0=`#define MATCAP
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
}`,X0=`#define NORMAL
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
}`,q0=`#define NORMAL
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
}`,$0=`#define PHONG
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
}`,Y0=`#define PHONG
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
}`,J0=`#define STANDARD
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
}`,Z0=`#define STANDARD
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
}`,K0=`#define TOON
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
}`,j0=`#define TOON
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
}`,Q0=`uniform float size;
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
}`,t_=`uniform vec3 diffuse;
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
}`,e_=`#include <common>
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
}`,n_=`uniform vec3 color;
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
}`,i_=`uniform float rotation;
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
}`,s_=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:Am,alphahash_pars_fragment:Em,alphamap_fragment:Rm,alphamap_pars_fragment:Cm,alphatest_fragment:Im,alphatest_pars_fragment:Pm,aomap_fragment:Lm,aomap_pars_fragment:Dm,batching_pars_vertex:Nm,batching_vertex:Um,begin_vertex:Fm,beginnormal_vertex:Om,bsdfs:Bm,iridescence_fragment:km,bumpmap_pars_fragment:zm,clipping_planes_fragment:Gm,clipping_planes_pars_fragment:Vm,clipping_planes_pars_vertex:Hm,clipping_planes_vertex:Wm,color_fragment:Xm,color_pars_fragment:qm,color_pars_vertex:$m,color_vertex:Ym,common:Jm,defaultnormal_vertex:Zm,displacementmap_pars_vertex:Km,displacementmap_vertex:jm,emissivemap_fragment:Qm,emissivemap_pars_fragment:tg,colorspace_fragment:eg,colorspace_pars_fragment:ng,envmap_fragment:ig,envmap_common_pars_fragment:sg,envmap_pars_fragment:rg,envmap_pars_vertex:ag,envmap_physical_pars_fragment:_g,envmap_vertex:og,fog_vertex:lg,fog_pars_vertex:cg,fog_fragment:hg,fog_pars_fragment:ug,gradientmap_pars_fragment:dg,lightmap_pars_fragment:fg,lights_lambert_fragment:pg,lights_lambert_pars_fragment:mg,lights_pars_begin:gg,lights_toon_fragment:xg,lights_toon_pars_fragment:vg,lights_phong_fragment:yg,lights_phong_pars_fragment:bg,lights_physical_fragment:Mg,lights_physical_pars_fragment:Sg,lights_fragment_begin:wg,lights_fragment_maps:Tg,lights_fragment_end:Ag,lightprobes_pars_fragment:Eg,logdepthbuf_fragment:Rg,logdepthbuf_pars_fragment:Cg,logdepthbuf_pars_vertex:Ig,logdepthbuf_vertex:Pg,map_fragment:Lg,map_pars_fragment:Dg,map_particle_fragment:Ng,map_particle_pars_fragment:Ug,metalnessmap_fragment:Fg,metalnessmap_pars_fragment:Og,morphinstance_vertex:Bg,morphcolor_vertex:kg,morphnormal_vertex:zg,morphtarget_pars_vertex:Gg,morphtarget_vertex:Vg,normal_fragment_begin:Hg,normal_fragment_maps:Wg,normal_pars_fragment:Xg,normal_pars_vertex:qg,normal_vertex:$g,normalmap_pars_fragment:Yg,clearcoat_normal_fragment_begin:Jg,clearcoat_normal_fragment_maps:Zg,clearcoat_pars_fragment:Kg,iridescence_pars_fragment:jg,opaque_fragment:Qg,packing:t0,premultiplied_alpha_fragment:e0,project_vertex:n0,dithering_fragment:i0,dithering_pars_fragment:s0,roughnessmap_fragment:r0,roughnessmap_pars_fragment:a0,shadowmap_pars_fragment:o0,shadowmap_pars_vertex:l0,shadowmap_vertex:c0,shadowmask_pars_fragment:h0,skinbase_vertex:u0,skinning_pars_vertex:d0,skinning_vertex:f0,skinnormal_vertex:p0,specularmap_fragment:m0,specularmap_pars_fragment:g0,tonemapping_fragment:_0,tonemapping_pars_fragment:x0,transmission_fragment:v0,transmission_pars_fragment:y0,uv_pars_fragment:b0,uv_pars_vertex:M0,uv_vertex:S0,worldpos_vertex:w0,background_vert:T0,background_frag:A0,backgroundCube_vert:E0,backgroundCube_frag:R0,cube_vert:C0,cube_frag:I0,depth_vert:P0,depth_frag:L0,distance_vert:D0,distance_frag:N0,equirect_vert:U0,equirect_frag:F0,linedashed_vert:O0,linedashed_frag:B0,meshbasic_vert:k0,meshbasic_frag:z0,meshlambert_vert:G0,meshlambert_frag:V0,meshmatcap_vert:H0,meshmatcap_frag:W0,meshnormal_vert:X0,meshnormal_frag:q0,meshphong_vert:$0,meshphong_frag:Y0,meshphysical_vert:J0,meshphysical_frag:Z0,meshtoon_vert:K0,meshtoon_frag:j0,points_vert:Q0,points_frag:t_,shadow_vert:e_,shadow_frag:n_,sprite_vert:i_,sprite_frag:s_},kr=class extends pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Mr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gs(5,5,5),r=new ln({name:"CubemapFromEquirect",uniforms:fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:hs});r.uniforms.tEquirect.value=e;let a=new We(s,r),o=e.minFilter;return e.minFilter===Ti&&(e.minFilter=ze),new Vs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},nl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Vs(1,10,null),this._boxMesh=new We(new Gs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===wi||t.mapping===Hi?(this._cubemapMaterial===null&&(this._cubemapMaterial=pd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};r_=256,md=256,a_=512,eh=class{constructor(t){this._cubeMapGenerator=new nl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Qo(6/r),16),r_),o=Math.min(2*a,md),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=il(a,!1,!1),n.texture.minFilter=ze);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=o_());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===wi||t.mapping===Hi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Qo(s),md),a_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=il(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};gt={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},li={basic:{uniforms:Qe([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Qe([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new ae(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Qe([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Qe([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Qe([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new ae(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Qe([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Qe([gt.points,gt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Qe([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Qe([gt.common,gt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Qe([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Qe([gt.sprite,gt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:Qe([gt.common,gt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:Qe([gt.lights,gt.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};li.physical={uniforms:Qe([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};tl={r:0,b:0,g:0},l_=new be,Ud=new Ht;Ud.set(-1,0,0,0,1,0,0,0,1);gd=256,p_=3,m_=20,Fd=256,Od=16,g_=3,__=new W,x_=new ae,zr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new nl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=__}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,g=l.autoClearDepth,_=l.autoClearStencil,b=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(t.background=l.getClearColor(x_));let p=new Vs(n,s,u);return p.position.copy(o),p.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=g,l.autoClearStencil=_,t.background=b,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(gd,Qo(t))}_fromTexture(t,e){t.mapping===wi||t.mapping===Hi?this._setSize(t.image.length===0?gd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=il(t,!1,!1),n=Math.log2(t)-p_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=il(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=v_(),this._integrationMaterial=y_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Od);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-g_)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Fd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=b_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};C_={[bc]:"LINEAR_TONE_MAPPING",[Mc]:"REINHARD_TONE_MAPPING",[Sc]:"CINEON_TONE_MAPPING",[mo]:"ACES_FILMIC_TONE_MAPPING",[Tc]:"AGX_TONE_MAPPING",[Ac]:"NEUTRAL_TONE_MAPPING",[wc]:"CUSTOM_TONE_MAPPING"};Bd=new je,kd=new Si(1,1),zd=new Sr(1),Gd=new _r,Vd=new Ja,Hd=new Mr,_d=[],xd=[],vd=new Float32Array(16),yd=new Float32Array(9),bd=new Float32Array(4);nh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Z_(e.type)}},ih=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=gx(e.type)}},sh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Qc=/(\w+)(\])?(\[|\.)?/g;qs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);_x(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};xx=37297,vx=0;wd=new Ht;Sx={[bc]:"Linear",[Mc]:"Reinhard",[Sc]:"Cineon",[mo]:"ACESFilmic",[Tc]:"AgX",[Ac]:"Neutral",[wc]:"Custom"};el=new W;Cx=/^[ \t]*#include +<([\w\d./]+)>/gm;Px=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Dx={[Er]:"SHADOWMAP_TYPE_PCF",[Hs]:"SHADOWMAP_TYPE_VSM"};Ux={[Hi]:"ENVMAP_MODE_REFRACTION"};Ox={[yc]:"ENVMAP_BLENDING_MULTIPLY",[$u]:"ENVMAP_BLENDING_MIX",[Yu]:"ENVMAP_BLENDING_ADD"};zx=0,ah=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new oh(t),e.set(t,n)),n}},oh=class{constructor(t){this.id=zx++,this.code=t,this.usedTimes=0}};Yx=0;jx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qx=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,tv=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],ev=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Dd=new be,Or=new W,th=new W;av=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ov=`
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

}`,lh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new wr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ln({vertexShader:av,fragmentShader:ov,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new We(new Bi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ch=class extends ei{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,f=null,g=null,_=null,b=typeof XRWebGLBinding<"u",p=new lh,m={},M=e.getContextAttributes(),I=null,E=null,C=[],S=[],h=new jt,x=null,T=null,w=new Ke;w.viewport=new ge;let R=new Ke;R.viewport=new ge;let D=[w,R],P=new fo,O=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let _t=C[K];return _t===void 0&&(_t=new Bs,C[K]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(K){let _t=C[K];return _t===void 0&&(_t=new Bs,C[K]=_t),_t.getGripSpace()},this.getHand=function(K){let _t=C[K];return _t===void 0&&(_t=new Bs,C[K]=_t),_t.getHandSpace()};function q(K){let _t=S.indexOf(K.inputSource);if(_t===-1)return;let wt=C[_t];wt!==void 0&&(wt.update(K.inputSource,K.frame,c||a),wt.dispatchEvent({type:K.type,data:K.inputSource}))}function U(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",$);for(let K=0;K<C.length;K++){let _t=S[K];_t!==null&&(S[K]=null,C[K].disconnect(_t))}O=null,B=null,p.reset();for(let K in m)delete m[K];if(t.setRenderTarget(I),g=null,f=null,d=null,s=null,E=null,Vt.stop(),n.isPresenting=!1,t.setPixelRatio(x),t.setSize(h.width,h.height,!1),T!==null){let K=T.camera;K.fov=T.fov,K.zoom=T.zoom,K.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return d===null&&b&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(I=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",U),s.addEventListener("inputsourceschange",$),M.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(h),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Dt=null,xt=null;M.depth&&(xt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=M.stencil?ai:ti,Dt=M.stencil?ds:Gn);let Xt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Xt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),E=new pn(f.textureWidth,f.textureHeight,{format:Hn,type:gn,depthTexture:new Si(f.textureWidth,f.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let wt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),E=new pn(g.framebufferWidth,g.framebufferHeight,{format:Hn,type:gn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Vt.setContext(s),Vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function $(K){for(let _t=0;_t<K.removed.length;_t++){let wt=K.removed[_t],Dt=S.indexOf(wt);Dt>=0&&(S[Dt]=null,C[Dt].disconnect(wt))}for(let _t=0;_t<K.added.length;_t++){let wt=K.added[_t],Dt=S.indexOf(wt);if(Dt===-1){for(let Xt=0;Xt<C.length;Xt++)if(Xt>=S.length){S.push(wt),Dt=Xt;break}else if(S[Xt]===null){S[Xt]=wt,Dt=Xt;break}if(Dt===-1)break}let xt=C[Dt];xt&&xt.connect(wt)}}function H(K,_t){_t===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(_t.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let _t=K.near,wt=K.far;p.texture!==null&&(p.depthNear>0&&(_t=p.depthNear),p.depthFar>0&&(wt=p.depthFar)),P.near=R.near=w.near=_t,P.far=R.far=w.far=wt,(O!==P.near||B!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),O=P.near,B=P.far),P.layers.mask=K.layers.mask|6,w.layers.mask=P.layers.mask&-5,R.layers.mask=P.layers.mask&-3;let Dt=K.parent,xt=P.cameras;H(P,Dt);for(let Xt=0;Xt<xt.length;Xt++)H(xt[Xt],Dt);P.projectionMatrix.copy(w.projectionMatrix),P.projectionMatrixInverse.copy(w.projectionMatrixInverse),T===null&&K.isPerspectiveCamera&&(T={camera:K,fov:K.fov,zoom:K.zoom}),Q(K,P,Dt)};function Q(K,_t,wt){wt===null?K.matrix.copy(_t.matrixWorld):(K.matrix.copy(wt.matrixWorld),K.matrix.invert(),K.matrix.multiply(_t.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(_t.projectionMatrix),K.projectionMatrixInverse.copy(_t.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=qa*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&g===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(K){return m[K]};let vt=null;function Mt(K,_t){if(u=_t.getViewerPose(c||a),_=_t,u!==null){let wt=u.views;g!==null&&(t.setRenderTargetFramebuffer(E,g.framebuffer),t.setRenderTarget(E));let Dt=!1;wt.length!==P.cameras.length&&(P.cameras.length=0,Dt=!0);for(let Ft=0;Ft<wt.length;Ft++){let ue=wt[Ft],_e=null;if(g!==null)_e=g.getViewport(ue);else{let Ve=d.getViewSubImage(f,ue);_e=Ve.viewport,Ft===0&&(t.setRenderTargetTextures(E,Ve.colorTexture,Ve.depthStencilTexture),t.setRenderTarget(E))}let te=D[Ft];te===void 0&&(te=new Ke,te.layers.enable(Ft),te.viewport=new ge,D[Ft]=te),te.matrix.fromArray(ue.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(ue.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(_e.x,_e.y,_e.width,_e.height),Ft===0&&(P.matrix.copy(te.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Dt===!0&&P.cameras.push(te)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){d=n.getBinding();let Ft=d.getDepthInformation(wt[0]);Ft&&Ft.isValid&&Ft.texture&&p.init(Ft,s.renderState)}if(xt&&xt.includes("camera-access")&&b){t.state.unbindTexture(),d=n.getBinding();for(let Ft=0;Ft<wt.length;Ft++){let ue=wt[Ft].camera;if(ue){let _e=m[ue];_e||(_e=new wr,m[ue]=_e);let te=d.getCameraImage(ue);_e.sourceTexture=te}}}}for(let wt=0;wt<C.length;wt++){let Dt=S[wt],xt=C[wt];Dt!==null&&xt!==void 0&&xt.update(Dt,_t,c||a)}vt&&vt(K,_t),_t.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_t}),_=null}let Vt=new Nd;Vt.setAnimationLoop(Mt),this.setAnimationLoop=function(K){vt=K},this.dispose=function(){}}},lv=new be,Wd=new Ht;Wd.set(-1,0,0,0,1,0,0,0,1);uv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),oi=null;sl=class{constructor(t={}){let{canvas:e=rd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:g=gn}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let b=g,p=new Set([Mo,bo,yo]),m=new Set([gn,Gn,Xs,ds,xo,vo]),M=new Uint32Array(4),I=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,S=null,h=[],x=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,R=!1,D=null,P=null,O=null,B=null;this._outputColorSpace=on;let q=0,U=0,$=null,H=-1,Q=null,vt=new ge,Mt=new ge,Vt=null,K=new ae(0),_t=0,wt=e.width,Dt=e.height,xt=1,Xt=null,Re=null,Ft=new ge(0,0,wt,Dt),ue=new ge(0,0,wt,Dt),_e=!1,te=new cs,Ve=new Ka,Te=!1,yn=!1,xe=new be,Dn=new W,He=new ge,un={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},bn=!1;function Mn(){return $===null?xt:1}let F=n;function Sn(y,N){return e.getContext(y,N)}let ve,ye,ot,Ne,Ot,Wt,A,v,k,tt,j,rt,lt,J,Z,at,St,L,Y,et,st,ut,ft;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",qt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",pt,!1),F===null){let N="webgl2";if(F=Sn(N,y),F===null)throw Sn(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Bt()}catch(y){throw e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),kt("WebGLRenderer: "+y.message),y}function Bt(){ve=new S_(F),ve.init(),st=new rv(F,ve),ye=new d_(F,ve,t,st),ot=new iv(F,ve),ye.reversedDepthBuffer&&f&&ot.buffers.depth.setReversed(!0),P=F.createFramebuffer(),O=F.createFramebuffer(),B=F.createFramebuffer(),Ne=new A_(F),Ot=new Hx,Wt=new sv(F,ve,ot,Ot,ye,st,Ne),A=new M_(w),v=new Tm(F),ut=new h_(F,v),k=new w_(F,v,Ne,ut),tt=new R_(F,k,v,ut,Ne),L=new E_(F,ye,Wt),Z=new f_(Ot),j=new Vx(w,A,ve,ye,ut,Z),rt=new cv(w,Ot),lt=new Xx,J=new Kx(ve),St=new c_(w,A,ot,tt,_,l),at=new nv(w,tt,ye),ft=new hv(F,Ne,ye,ot),Y=new u_(F,ve,Ne),et=new T_(F,ve,Ne),Ne.programs=j.programs,w.capabilities=ye,w.extensions=ve,w.properties=Ot,w.renderLists=lt,w.shadowMap=at,w.state=ot,w.info=Ne}b!==gn&&(T=new I_(b,e.width,e.height,o,s,r));let nt=new ch(w,F);this.xr=nt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let y=ve.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=ve.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(y){y===void 0||y===xt||(xt=y,this.setSize(wt,Dt,!1))},this.getSize=function(y){return y.set(wt,Dt)},this.setSize=function(y,N,X=!0){if(nt.isPresenting){Gt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=y,Dt=N,e.width=Math.floor(y*xt),e.height=Math.floor(N*xt),X===!0&&(e.style.width=y+"px",e.style.height=N+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,y,N)},this.getDrawingBufferSize=function(y){return y.set(wt*xt,Dt*xt).floor()},this.setDrawingBufferSize=function(y,N,X){wt=y,Dt=N,xt=X,e.width=Math.floor(y*X),e.height=Math.floor(N*X),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,y,N)},this.setEffects=function(y){if(b===gn){kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let N=0;N<y.length;N++)if(y[N].isOutputPass===!0){Gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(vt)},this.getViewport=function(y){return y.copy(Ft)},this.setViewport=function(y,N,X,z){y.isVector4?Ft.set(y.x,y.y,y.z,y.w):Ft.set(y,N,X,z),ot.viewport(vt.copy(Ft).multiplyScalar(Mn()).round())},this.getScissor=function(y){return y.copy(ue)},this.setScissor=function(y,N,X,z){y.isVector4?ue.set(y.x,y.y,y.z,y.w):ue.set(y,N,X,z),ot.scissor(Mt.copy(ue).multiplyScalar(Mn()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(y){ot.setScissorTest(_e=y)},this.setOpaqueSort=function(y){Xt=y},this.setTransparentSort=function(y){Re=y},this.getClearColor=function(y){return y.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(y=!0,N=!0,X=!0){let z=0;if(y){let G=!1;if($!==null){let ct=$.texture.format;G=p.has(ct)}if(G){let ct=$.texture.type,Tt=m.has(ct),ht=St.getClearColor(),yt=St.getClearAlpha(),Lt=ht.r,zt=ht.g,ee=ht.b;Tt?(M[0]=Lt,M[1]=zt,M[2]=ee,M[3]=yt,F.clearBufferuiv(F.COLOR,0,M)):(I[0]=Lt,I[1]=zt,I[2]=ee,I[3]=yt,F.clearBufferiv(F.COLOR,0,I))}else z|=F.COLOR_BUFFER_BIT}N&&(z|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&F.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),D=y},this.dispose=function(){e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),T!==null&&T.dispose(),St.dispose(),lt.dispose(),J.dispose(),Wt.dispose(),Ot.dispose(),A.dispose(),tt.dispose(),k.dispose(),ut.dispose(),ft.dispose(),j.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Xh),nt.removeEventListener("sessionend",qh),Qi.stop()};function qt(y){y.preventDefault(),Gc("WebGLRenderer: Context Lost."),R=!0}function Ct(){Gc("WebGLRenderer: Context Restored."),R=!1;let y=Ne.autoReset,N=at.enabled,X=at.autoUpdate,z=at.needsUpdate,G=at.type;Bt(),Ne.autoReset=y,at.enabled=N,at.autoUpdate=X,at.needsUpdate=z,at.type=G}function pt(y){kt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Yt(y){let N=y.target;N.removeEventListener("dispose",Yt),Ce(N)}function Ce(y){Nn(y),Ot.remove(y)}function Nn(y){let N=Ot.get(y).programs;N!==void 0&&(N.forEach(function(X){j.releaseProgram(X)}),(y.isShaderMaterial||y.isNodeMaterial)&&j.releaseShaderCache(y))}this.renderBufferDirect=function(y,N,X,z,G,ct){N===null&&(N=un);let Tt=G.isMesh&&G.matrixWorld.determinantAffine()<0,ht=Pp(y,N,X,z,G);ot.setMaterial(z,Tt);let yt=X.index,Lt=1;if(z.wireframe===!0){if(yt=k.getWireframeAttribute(X),yt===void 0)return;Lt=2}let zt=X.drawRange,ee=X.attributes.position,Et=zt.start*Lt,Kt=(zt.start+zt.count)*Lt;ct!==null&&(Et=Math.max(Et,ct.start*Lt),Kt=Math.min(Kt,(ct.start+ct.count)*Lt)),yt!==null?(Et=Math.max(Et,0),Kt=Math.min(Kt,yt.count)):ee!=null&&(Et=Math.max(Et,0),Kt=Math.min(Kt,ee.count));let Ae=Kt-Et;if(Ae<0||Ae===1/0)return;ut.setup(G,z,ht,X,yt);let fe,de=Y;if(yt!==null&&(fe=v.get(yt),de=et,de.setIndex(fe)),G.isMesh)z.wireframe===!0?(ot.setLineWidth(z.wireframeLinewidth*Mn()),de.setMode(F.LINES)):de.setMode(F.TRIANGLES);else if(G.isLine){let $e=z.linewidth;$e===void 0&&($e=1),ot.setLineWidth($e*Mn()),G.isLineSegments?de.setMode(F.LINES):G.isLineLoop?de.setMode(F.LINE_LOOP):de.setMode(F.LINE_STRIP)}else G.isPoints?de.setMode(F.POINTS):G.isSprite&&de.setMode(F.TRIANGLES);if(G.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))de.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let $e=G._multiDrawStarts,At=G._multiDrawCounts,sn=G._multiDrawCount,ce=yt?v.get(yt).bytesPerElement:1,ts=Ot.get(z).currentProgram.getUniforms();for(let Ye=0;Ye<sn;Ye++)ts.setValue(F,"_gl_DrawID",Ye),de.render($e[Ye]/ce,At[Ye])}else if(G.isInstancedMesh)de.renderInstances(Et,Ae,G.count);else if(X.isInstancedBufferGeometry){let $e=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,At=Math.min(X.instanceCount,$e);de.renderInstances(Et,Ae,At)}else de.render(Et,Ae)};function Wh(y,N,X,z){D!==null&&y.isNodeMaterial&&D.setObject(z,y),Te===!0&&Z.setState(y,X,!1),y.transparent===!0&&y.side===Xe&&y.forceSinglePass===!1?(y.side=rn,y.needsUpdate=!0,lr(y,N,z),y.side=Vi,y.needsUpdate=!0,lr(y,N,z),y.side=Xe):lr(y,N,z)}this.compile=function(y,N,X=null){X===null&&(X=y),D!==null&&D.renderStart(y,N,X),S=J.get(X),S.init(N),x.push(S),X.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(S.pushLight(G),G.castShadow&&S.pushShadow(G))}),y!==X&&y.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(S.pushLight(G),G.castShadow&&S.pushShadow(G))}),S.setupLights(),D!==null&&D.updateLights(S.state.lightsArray),yn=this.localClippingEnabled,Te=Z.init(this.clippingPlanes,yn),Te===!0&&Z.setGlobalState(this.clippingPlanes,N),D!==null&&at.render(S.state.shadowsArray,X,N);let z=new Set;return y.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ct=G.material;if(ct)if(Array.isArray(ct))for(let Tt=0;Tt<ct.length;Tt++){let ht=ct[Tt];Wh(ht,X,N,G),z.add(ht)}else Wh(ct,X,N,G),z.add(ct)}),S=x.pop(),D!==null&&D.renderEnd(),z},this.compileAsync=function(y,N,X=null){let z=this.compile(y,N,X);return new Promise(G=>{function ct(){if(z.forEach(function(Tt){let yt=Ot.get(Tt).currentProgram;(yt===void 0||yt.isReady())&&z.delete(Tt)}),z.size===0){G(y);return}setTimeout(ct,10)}ve.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let Ul=null;function Cp(y){Ul&&Ul(y)}function Xh(){Qi.stop()}function qh(){Qi.start()}let Qi=new Nd;Qi.setAnimationLoop(Cp),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(y){Ul=y,nt.setAnimationLoop(y),y===null?Qi.stop():Qi.start()},nt.addEventListener("sessionstart",Xh),nt.addEventListener("sessionend",qh),this.render=function(y,N){if(N!==void 0&&N.isCamera!==!0){kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;D!==null&&D.renderStart(y,N);let X=nt.enabled===!0&&nt.isPresenting===!0,z=T!==null&&($===null||X)&&T.begin(w,$);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(N),N=nt.getCamera()),y.isScene===!0&&y.onBeforeRender(w,y,N,$),S=J.get(y,x.length),S.init(N),S.state.textureUnits=Wt.getTextureUnits(),x.push(S),xe.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Ve.setFromArrayCamera(N):te.setFromProjectionMatrix(xe,An,N.reversedDepth),yn=this.localClippingEnabled,Te=Z.init(this.clippingPlanes,yn),C=lt.get(y,h.length),C.init(),h.push(C),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let Tt=w.xr.getDepthSensingMesh();Tt!==null&&Fl(Tt,N,-1/0,w.sortObjects)}Fl(y,N,0,w.sortObjects),C.finish(),D!==null&&D.updateLights(S.state.lightsArray),w.sortObjects===!0&&C.sort(Xt,Re),bn=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,bn&&St.addToRenderList(C,y),this.info.autoReset===!0&&this.info.reset(),Te===!0&&Z.beginShadows();let G=S.state.shadowsArray;if(at.render(G,y,N),Te===!0&&Z.endShadows(),(z&&T.hasRenderPass())===!1){let Tt=C.opaque,ht=C.transmissive;if(S.setupLights(),N.isArrayCamera){let yt=N.cameras;if(ht.length>0)for(let Lt=0,zt=yt.length;Lt<zt;Lt++){let ee=yt[Lt];Yh(Tt,ht,y,ee)}bn&&St.render(y);for(let Lt=0,zt=yt.length;Lt<zt;Lt++){let ee=yt[Lt];$h(C,y,ee,ee.viewport)}}else ht.length>0&&Yh(Tt,ht,y,N),bn&&St.render(y),$h(C,y,N)}$!==null&&U===0&&(Wt.updateMultisampleRenderTarget($),Wt.updateRenderTargetMipmap($)),z&&T.end(w),y.isScene===!0&&y.onAfterRender(w,y,N),ut.resetDefaultState(),H=-1,Q=null,x.pop(),x.length>0?(S=x[x.length-1],Wt.setTextureUnits(S.state.textureUnits),Te===!0&&Z.setGlobalState(w.clippingPlanes,S.state.camera)):S=null,h.pop(),h.length>0?C=h[h.length-1]:C=null,D!==null&&D.renderEnd()};function Fl(y,N,X,z){if(y.visible===!1)return;if(y.layers.test(N.layers)){if(y.isGroup)X=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(N);else if(y.isLight)S.pushLight(y),y.castShadow&&S.pushShadow(y);else if(y.isSprite){let Tt=N.isArrayCamera?Ve:te;if(!y.frustumCulled||y.intersectsFrustum(Tt)){z&&He.setFromMatrixPosition(y.matrixWorld).applyMatrix4(xe);let ht=tt.update(y),yt=y.material;yt.visible&&C.push(y,ht,yt,X,He.z,null,N)}}else if(y.isMesh||y.isLine||y.isPoints){let Tt=N.isArrayCamera?Ve:te;if(!y.frustumCulled||y.intersectsFrustum(Tt)){let ht=tt.update(y),yt=y.material;if(z&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),He.copy(y.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),He.copy(ht.boundingSphere.center)),He.applyMatrix4(y.matrixWorld).applyMatrix4(xe)),Array.isArray(yt)){let Lt=ht.groups;for(let zt=0,ee=Lt.length;zt<ee;zt++){let Et=Lt[zt],Kt=yt[Et.materialIndex];Kt&&Kt.visible&&C.push(y,ht,Kt,X,He.z,Et,N)}}else yt.visible&&C.push(y,ht,yt,X,He.z,null,N)}}}let ct=y.children;for(let Tt=0,ht=ct.length;Tt<ht;Tt++)Fl(ct[Tt],N,X,z)}function $h(y,N,X,z){let{opaque:G,transmissive:ct,transparent:Tt}=y;S.setupLightsView(X),Te===!0&&Z.setGlobalState(w.clippingPlanes,X),z&&ot.viewport(vt.copy(z)),G.length>0&&aa(G,N,X),ct.length>0&&aa(ct,N,X),Tt.length>0&&aa(Tt,N,X),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function Yh(y,N,X,z){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[z.id]===void 0){let Et=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[z.id]=new pn(1,1,{generateMipmaps:!0,type:Et?Vn:gn,minFilter:Ti,samples:Math.max(4,ye.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ne.workingColorSpace})}let ct=S.state.transmissionRenderTarget[z.id],Tt=z.viewport||vt;ct.setSize(Tt.z*w.transmissionResolutionScale,Tt.w*w.transmissionResolutionScale);let ht=w.getRenderTarget(),yt=w.getActiveCubeFace(),Lt=w.getActiveMipmapLevel();w.setRenderTarget(ct),w.getClearColor(K),_t=w.getClearAlpha(),_t<1&&w.setClearColor(16777215,.5),w.clear(),bn&&St.render(X);let zt=w.toneMapping;w.toneMapping=ri;let ee=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),S.setupLightsView(z),Te===!0&&Z.setGlobalState(w.clippingPlanes,z),aa(y,X,z),Wt.updateMultisampleRenderTarget(ct),Wt.updateRenderTargetMipmap(ct),ve.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let Kt=0,Ae=N.length;Kt<Ae;Kt++){let fe=N[Kt],{object:de,geometry:$e,material:At,group:sn}=fe;if(At.side===Xe&&de.layers.test(z.layers)){let ce=At.side;At.side=rn,At.needsUpdate=!0,Jh(de,X,z,$e,At,sn),At.side=ce,At.needsUpdate=!0,Et=!0}}Et===!0&&(Wt.updateMultisampleRenderTarget(ct),Wt.updateRenderTargetMipmap(ct))}w.setRenderTarget(ht,yt,Lt),w.setClearColor(K,_t),ee!==void 0&&(z.viewport=ee),w.toneMapping=zt}function aa(y,N,X){let z=N.isScene===!0?N.overrideMaterial:null;for(let G=0,ct=y.length;G<ct;G++){let Tt=y[G],{object:ht,geometry:yt,group:Lt}=Tt,zt=Tt.material;zt.allowOverride===!0&&z!==null&&(zt=z),ht.layers.test(X.layers)&&Jh(ht,N,X,yt,zt,Lt)}}function Jh(y,N,X,z,G,ct){D!==null&&G.isNodeMaterial&&D.setObject(y,G),y.onBeforeRender(w,N,X,z,G,ct),y.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),G.onBeforeRender(w,N,X,z,y,ct),G.transparent===!0&&G.side===Xe&&G.forceSinglePass===!1?(G.side=rn,G.needsUpdate=!0,w.renderBufferDirect(X,N,z,G,y,ct),G.side=Vi,G.needsUpdate=!0,w.renderBufferDirect(X,N,z,G,y,ct),G.side=Xe):w.renderBufferDirect(X,N,z,G,y,ct),y.onAfterRender(w,N,X,z,G,ct)}function Zh(y){let N=0;for(let X of y)X.texture!==null&&N++;return N}function lr(y,N,X){N.isScene!==!0&&(N=un);let z=Ot.get(y),G=S.state.lights,ct=S.state.shadowsArray,Tt=G.state.version,ht=j.getParameters(y,G.state,ct,N,X,S.state.lightProbeGridArray),yt=j.getProgramCacheKey(ht),Lt=z.programs;z.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?N.environment:null,z.fog=N.fog;let zt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;z.envMap=A.get(y.envMap||z.environment,zt),z.envMapRotation=z.environment!==null&&y.envMap===null?N.environmentRotation:y.envMapRotation,Lt===void 0&&(y.addEventListener("dispose",Yt),Lt=new Map,z.programs=Lt,z.programVariants=new Map);let ee=Lt.get(yt);if(ee!==void 0){if(z.currentProgram===ee&&z.lightsStateVersion===Tt)return jh(y,ht),ee}else ht.uniforms=j.getUniforms(y),D!==null&&y.isNodeMaterial&&D.build(y,X,ht),y.onBeforeCompile(ht,w),ee=j.acquireProgram(ht,yt),Lt.set(yt,ee),z.uniforms=ht.uniforms;let Et=z.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Et.clippingPlanes=Z.uniform),jh(y,ht),z.needsLights=Dp(y),z.lightsStateVersion=Tt,z.needsLights&&(Et.ambientLightColor.value=G.state.ambient,Et.sunLights.value=G.state.sun,Et.sunLightShadows.value=G.state.sunShadow,Et.directionalLights.value=G.state.directional,Et.directionalLightShadows.value=G.state.directionalShadow,Et.spotLights.value=G.state.spot,Et.spotLightShadows.value=G.state.spotShadow,Et.rectAreaLights.value=G.state.rectArea,Et.ltc_1.value=G.state.rectAreaLTC1,Et.ltc_2.value=G.state.rectAreaLTC2,Et.pointLights.value=G.state.point,Et.pointLightShadows.value=G.state.pointShadow,Et.hemisphereLights.value=G.state.hemi,Et.sunShadowMatrix.value=G.state.sunShadowMatrix,Et.sunShadowCascade.value=G.state.sunShadowCascade,Et.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Et.spotLightMatrix.value=G.state.spotLightMatrix,Et.spotLightMap.value=G.state.spotLightMap,Et.pointShadowMatrix.value=G.state.pointShadowMatrix),z.numLightProbeGrids=Zh(S.state.lightProbeGridArray),z.currentProgram=ee,z.uniformsList=null,ee}function Ip(y,N,X,z,G){let ct=Ot.get(y),Tt=ct.currentProgram.id+","+z+","+G,ht=ct.programVariants.get(Tt);return ht===void 0?(ht=lr(y,N,X),ct.programVariants.set(Tt,ht)):(ct.currentProgram=ht,ct.uniformsList=null,ct.outputColorSpace=z,ct.toneMapping=G),ht}function Kh(y){if(y.uniformsList===null){let N=y.currentProgram.getUniforms();y.uniformsList=qs.seqWithValue(N.seq,y.uniforms)}return y.uniformsList}function jh(y,N){let X=Ot.get(y);X.outputColorSpace=N.outputColorSpace,X.batching=N.batching,X.batchingColor=N.batchingColor,X.instancing=N.instancing,X.instancingColor=N.instancingColor,X.instancingMorph=N.instancingMorph,X.skinning=N.skinning,X.morphTargets=N.morphTargets,X.morphNormals=N.morphNormals,X.morphColors=N.morphColors,X.morphTargetsCount=N.morphTargetsCount,X.numClippingPlanes=N.numClippingPlanes,X.numIntersection=N.numClipIntersection,X.vertexAlphas=N.vertexAlphas,X.vertexTangents=N.vertexTangents,X.toneMapping=N.toneMapping}function Pp(y,N,X,z,G){N.isScene!==!0&&(N=un),Wt.resetTextureUnits();let ct=N.fog,Tt=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?N.environment:null,ht=$===null?w.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:ne.workingColorSpace,yt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Lt=A.get(z.envMap||Tt,yt),zt=z.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ee=!!X.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Et=!!X.morphAttributes.position,Kt=!!X.morphAttributes.normal,Ae=!!X.morphAttributes.color,fe=ri;z.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(fe=w.toneMapping);let de=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,$e=de!==void 0?de.length:0,At=Ot.get(z),sn=S.state.lights;if(Te===!0&&(yn===!0||y!==Q)){let pe=y===Q&&z.id===H;Z.setState(z,y,pe)}let ce=!1,ts=!1;z.version===At.__version?At.needsLights&&At.lightsStateVersion!==sn.state.version||G.isBatchedMesh&&At.batching===!1||!G.isBatchedMesh&&At.batching===!0||G.isBatchedMesh&&At.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&At.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&At.instancing===!1||!G.isInstancedMesh&&At.instancing===!0||G.isSkinnedMesh&&At.skinning===!1||!G.isSkinnedMesh&&At.skinning===!0||G.isInstancedMesh&&At.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&At.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&At.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&At.instancingMorph===!1&&G.morphTexture!==null||At.envMap!==Lt||z.fog===!0&&At.fog!==ct||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==Z.numPlanes||At.numIntersection!==Z.numIntersection)||At.vertexAlphas!==zt||At.vertexTangents!==ee||At.morphTargets!==Et||At.morphNormals!==Kt||At.morphColors!==Ae||At.morphTargetsCount!==$e||At.numLightProbeGrids!==Zh(S.state.lightProbeGridArray)?ce=!0:(At.outputColorSpace!==ht||At.toneMapping!==fe)&&(ts=!0):(ce=!0,At.__version=z.version);let Ye=At.currentProgram;(ce===!0||ts===!0)&&(Ye=ts===!0?Ip(z,N,G,ht,fe):lr(z,N,G),D&&z.isNodeMaterial&&D.onUpdateProgram(z,Ye,At));let oa=!1,Pi=!1,es=!1,re=Ye.getUniforms(),Be=At.uniforms;if(ot.useProgram(Ye.program)&&(oa=!0,Pi=!0,es=!0),z.id!==H&&(H=z.id,Pi=!0),oa||Q!==y){ot.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),re.setValue(F,"projectionMatrix",y.projectionMatrix),re.setValue(F,"viewMatrix",y.matrixWorldInverse);let Ue=re.map.cameraPosition;Ue!==void 0&&Ue.setValue(F,Dn.setFromMatrixPosition(y.matrixWorld)),ye.logarithmicDepthBuffer&&re.setValue(F,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&re.setValue(F,"isOrthographic",y.isOrthographicCamera===!0),Q!==y&&(Q=y,Pi=!0,es=!0)}if(At.needsLights&&(sn.state.sunShadowMap.length>0&&re.setValue(F,"sunShadowMap",sn.state.sunShadowMap,Wt),sn.state.directionalShadowMap.length>0&&re.setValue(F,"directionalShadowMap",sn.state.directionalShadowMap,Wt),sn.state.spotShadowMap.length>0&&re.setValue(F,"spotShadowMap",sn.state.spotShadowMap,Wt),sn.state.pointShadowMap.length>0&&re.setValue(F,"pointShadowMap",sn.state.pointShadowMap,Wt)),G.isSkinnedMesh){re.setOptional(F,G,"bindMatrix"),re.setOptional(F,G,"bindMatrixInverse");let pe=G.skeleton;pe&&(pe.boneTexture===null&&pe.computeBoneTexture(),re.setValue(F,"boneTexture",pe.boneTexture,Wt))}G.isBatchedMesh&&(re.setOptional(F,G,"batchingTexture"),re.setValue(F,"batchingTexture",G._matricesTexture,Wt),re.setOptional(F,G,"batchingIdTexture"),re.setValue(F,"batchingIdTexture",G._indirectTexture,Wt),re.setOptional(F,G,"batchingColorTexture"),G._colorsTexture!==null&&re.setValue(F,"batchingColorTexture",G._colorsTexture,Wt));let Un=X.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&L.update(G,X,Ye),(Pi||At.receiveShadow!==G.receiveShadow)&&(At.receiveShadow=G.receiveShadow,re.setValue(F,"receiveShadow",G.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&N.environment!==null&&(Be.envMapIntensity.value=N.environmentIntensity),Be.dfgLUT!==void 0&&(Be.dfgLUT.value=dv()),Pi){if(re.setValue(F,"toneMappingExposure",w.toneMappingExposure),At.needsLights&&Lp(Be,es),ct&&z.fog===!0&&rt.refreshFogUniforms(Be,ct),rt.refreshMaterialUniforms(Be,z,xt,Dt,S.state.transmissionRenderTarget[y.id]),At.needsLights&&At.numLightProbeGrids>0){let pe=E,Ue=0;for(let Jn of S.state.lightProbeGridArray)Jn.texture!==null&&(pe.textures[Ue]=Jn.texture,pe.min[Ue]=Jn.boundingBox.min,pe.max[Ue]=Jn.boundingBox.max,pe.resolution[Ue]=Jn.resolution,pe.intensity[Ue]=Jn.intensity,Ue++);for(let Jn in pe)pe[Jn].length=Ue;Be.probesSH.value=pe.textures,Be.probesMin.value=pe.min,Be.probesMax.value=pe.max,Be.probesResolution.value=pe.resolution,Be.probesIntensity.value=pe.intensity}qs.upload(F,Kh(At),Be,Wt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(qs.upload(F,Kh(At),Be,Wt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&re.setValue(F,"center",G.center),re.setValue(F,"modelViewMatrix",G.modelViewMatrix),re.setValue(F,"normalMatrix",G.normalMatrix),re.setValue(F,"modelMatrix",G.matrixWorld),z.uniformsGroups!==void 0){let pe=z.uniformsGroups;for(let Ue=0,Jn=pe.length;Ue<Jn;Ue++){let tu=pe[Ue];ft.update(tu,Ye),ft.bind(tu,Ye)}}return Ye}function Lp(y,N){y.ambientLightColor.needsUpdate=N,y.sunLights.needsUpdate=N,y.sunLightShadows.needsUpdate=N,y.directionalLights.needsUpdate=N,y.directionalLightShadows.needsUpdate=N,y.pointLights.needsUpdate=N,y.pointLightShadows.needsUpdate=N,y.spotLights.needsUpdate=N,y.spotLightShadows.needsUpdate=N,y.rectAreaLights.needsUpdate=N,y.hemisphereLights.needsUpdate=N}function Dp(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(y,N,X){let z=Ot.get(y);z.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Ot.get(y.texture).__webglTexture=N,Ot.get(y.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:X,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,N){let X=Ot.get(y);X.__webglFramebuffer=N,X.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(y,N=0,X=0){$=y,q=N,U=X;let z=null,G=!1,ct=!1;if(y){let ht=Ot.get(y);if(ht.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(F.FRAMEBUFFER,ht.__webglFramebuffer),vt.copy(y.viewport),Mt.copy(y.scissor),Vt=y.scissorTest,ot.viewport(vt),ot.scissor(Mt),ot.setScissorTest(Vt),H=-1;return}else if(ht.__webglFramebuffer===void 0)Wt.setupRenderTarget(y);else if(ht.__hasExternalTextures)Wt.rebindTextures(y,Ot.get(y.texture).__webglTexture,Ot.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let zt=y.depthTexture;if(ht.__boundDepthTexture!==zt){if(zt!==null&&Ot.has(zt)&&(y.width!==zt.image.width||y.height!==zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(y)}}let yt=y.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(ct=!0);let Lt=Ot.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Lt[N])?z=Lt[N][X]:z=Lt[N],G=!0):y.samples>0&&Wt.useMultisampledRTT(y)===!1?z=Ot.get(y).__webglMultisampledFramebuffer:Array.isArray(Lt)?z=Lt[X]:z=Lt,vt.copy(y.viewport),Mt.copy(y.scissor),Vt=y.scissorTest}else vt.copy(Ft).multiplyScalar(xt).round(),Mt.copy(ue).multiplyScalar(xt).round(),Vt=_e;if(X!==0&&(z=P),ot.bindFramebuffer(F.FRAMEBUFFER,z)&&ot.drawBuffers(y,z),ot.viewport(vt),ot.scissor(Mt),ot.setScissorTest(Vt),G){let ht=Ot.get(y.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,ht.__webglTexture,X)}else if(ct){let ht=N;for(let yt=0;yt<y.textures.length;yt++){let Lt=Ot.get(y.textures[yt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+yt,Lt.__webglTexture,X,ht)}}else if(y!==null&&X!==0){let ht=Ot.get(y.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ht.__webglTexture,X)}H=-1};function Qh(y){let N=Ot.get(y);return(N.__readFormat!==y.format||N.__readType!==y.type)&&(N.__readFormat=y.format,N.__readType=y.type,N.__formatReadable=ye.textureFormatReadable(y.format),N.__typeReadable=ye.textureTypeReadable(y.type)),N}this.readRenderTargetPixels=function(y,N,X,z,G,ct,Tt,ht=0){if(!(y&&y.isWebGLRenderTarget)){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Ot.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Tt!==void 0&&(yt=yt[Tt]),Array.isArray(yt)&&(yt=yt[0]),yt){let Lt=ot.getBoundFramebuffer(F.READ_FRAMEBUFFER);ot.bindFramebuffer(F.READ_FRAMEBUFFER,yt);try{let zt=y.textures[ht],ee=zt.format,Et=zt.type;y.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ht);let Kt=Qh(zt);if(Kt.__formatReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Kt.__typeReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=y.width-z&&X>=0&&X<=y.height-G&&F.readPixels(N,X,z,G,st.convert(ee),st.convert(Et),ct)}finally{ot.bindFramebuffer(F.READ_FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(y,N,X,z,G,ct,Tt,ht=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Ot.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Tt!==void 0&&(yt=yt[Tt]),Array.isArray(yt)&&(yt=yt[0]),yt)if(N>=0&&N<=y.width-z&&X>=0&&X<=y.height-G){let Lt=ot.getBoundFramebuffer(F.READ_FRAMEBUFFER);ot.bindFramebuffer(F.READ_FRAMEBUFFER,yt);let zt=y.textures[ht],ee=zt.format,Et=zt.type;y.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ht);let Kt=Qh(zt);if(Kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ae=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ae),F.bufferData(F.PIXEL_PACK_BUFFER,ct.byteLength,F.STREAM_READ),F.readPixels(N,X,z,G,st.convert(ee),st.convert(Et),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),ot.bindFramebuffer(F.READ_FRAMEBUFFER,Lt);let fe=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await od(F,fe,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ae),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ct),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Ae),F.deleteSync(fe),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,N=null,X=0){let z=Math.pow(2,-X),G=Math.floor(y.image.width*z),ct=Math.floor(y.image.height*z),Tt=N!==null?N.x:0,ht=N!==null?N.y:0;Wt.setTexture2D(y,0),ot.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,X,0,0,Tt,ht,G,ct),ot.unbindTexture()},this.copyTextureToTexture=function(y,N,X=null,z=null,G=0,ct=0){let Tt,ht,yt,Lt,zt,ee,Et,Kt,Ae,fe=y.isCompressedTexture?y.mipmaps[ct]:y.image;if(X!==null)Tt=X.max.x-X.min.x,ht=X.max.y-X.min.y,yt=X.isBox3?X.max.z-X.min.z:1,Lt=X.min.x,zt=X.min.y,ee=X.isBox3?X.min.z:0;else{let re=Math.pow(2,-G);Tt=Math.floor(y.width*re),ht=Math.floor(y.height*re),y.isDataArrayTexture?yt=fe.depth:y.isData3DTexture?yt=Math.floor(fe.depth*re):yt=1,Lt=0,zt=0,ee=0}z!==null?(Et=z.x,Kt=z.y,Ae=z.z):(Et=0,Kt=0,Ae=0);let de=st.convert(N.format),$e=st.convert(N.type),At;N.isData3DTexture?(Wt.setTexture3D(N,0),At=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Wt.setTexture2DArray(N,0),At=F.TEXTURE_2D_ARRAY):(Wt.setTexture2D(N,0),At=F.TEXTURE_2D),ot.activeTexture(F.TEXTURE0),ot.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),ot.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ot.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);let sn=ot.getParameter(F.UNPACK_ROW_LENGTH),ce=ot.getParameter(F.UNPACK_IMAGE_HEIGHT),ts=ot.getParameter(F.UNPACK_SKIP_PIXELS),Ye=ot.getParameter(F.UNPACK_SKIP_ROWS),oa=ot.getParameter(F.UNPACK_SKIP_IMAGES);ot.pixelStorei(F.UNPACK_ROW_LENGTH,fe.width),ot.pixelStorei(F.UNPACK_IMAGE_HEIGHT,fe.height),ot.pixelStorei(F.UNPACK_SKIP_PIXELS,Lt),ot.pixelStorei(F.UNPACK_SKIP_ROWS,zt),ot.pixelStorei(F.UNPACK_SKIP_IMAGES,ee);let Pi=y.isDataArrayTexture||y.isData3DTexture,es=N.isDataArrayTexture||N.isData3DTexture;if(y.isDepthTexture){let re=Ot.get(y),Be=Ot.get(N),Un=Ot.get(re.__renderTarget),pe=Ot.get(Be.__renderTarget);ot.bindFramebuffer(F.READ_FRAMEBUFFER,Un.__webglFramebuffer),ot.bindFramebuffer(F.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let Ue=0;Ue<yt;Ue++)Pi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ot.get(y).__webglTexture,G,ee+Ue),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ot.get(N).__webglTexture,ct,Ae+Ue)),F.blitFramebuffer(Lt,zt,Lt+Tt,zt+ht,Et,Kt,Et+Tt,Kt+ht,F.DEPTH_BUFFER_BIT,F.NEAREST);ot.bindFramebuffer(F.READ_FRAMEBUFFER,null),ot.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(G!==0||y.isRenderTargetTexture||Ot.has(y)){let re=Ot.get(y),Be=Ot.get(N);ot.bindFramebuffer(F.READ_FRAMEBUFFER,O),ot.bindFramebuffer(F.DRAW_FRAMEBUFFER,B);for(let Un=0;Un<yt;Un++)Pi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,re.__webglTexture,G,ee+Un):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,re.__webglTexture,G),es?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Be.__webglTexture,ct,Ae+Un):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Be.__webglTexture,ct),G!==0?F.blitFramebuffer(Lt,zt,Lt+Tt,zt+ht,Et,Kt,Et+Tt,Kt+ht,F.COLOR_BUFFER_BIT,F.NEAREST):es?F.copyTexSubImage3D(At,ct,Et,Kt,Ae+Un,Lt,zt,Tt,ht):F.copyTexSubImage2D(At,ct,Et,Kt,Lt,zt,Tt,ht);ot.bindFramebuffer(F.READ_FRAMEBUFFER,null),ot.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else es?y.isDataTexture||y.isData3DTexture?F.texSubImage3D(At,ct,Et,Kt,Ae,Tt,ht,yt,de,$e,fe.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(At,ct,Et,Kt,Ae,fe.width,fe.height,yt,de,fe.data):F.texSubImage3D(At,ct,Et,Kt,Ae,Tt,ht,yt,de,$e,fe):y.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ct,Et,Kt,Tt,ht,de,$e,fe.data):y.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ct,Et,Kt,fe.width,fe.height,de,fe.data):F.texSubImage2D(F.TEXTURE_2D,ct,Et,Kt,Tt,ht,de,$e,fe);ot.pixelStorei(F.UNPACK_ROW_LENGTH,sn),ot.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ce),ot.pixelStorei(F.UNPACK_SKIP_PIXELS,ts),ot.pixelStorei(F.UNPACK_SKIP_ROWS,Ye),ot.pixelStorei(F.UNPACK_SKIP_IMAGES,oa),ct===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(At),ot.unbindTexture()},this.initRenderTarget=function(y){Ot.get(y).__webglFramebuffer===void 0&&Wt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Wt.setTextureCube(y,0):y.isData3DTexture?Wt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Wt.setTexture2DArray(y,0):Wt.setTexture2D(y,0),ot.unbindTexture()},this.resetState=function(){q=0,U=0,$=null,ot.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}}});Ee();Ee();var Np=new URLSearchParams(location.search),Zn=Np.has("tv")||/\bAFT|Silk|SMART-?TV|Tizen|Web0S|webOS|BRAVIA|GoogleTV|Android TV|CrKey|HbbTV|VIDAA/i.test(navigator.userAgent);Zn&&document.documentElement.classList.add("tv");var fi=i=>{if(i){try{i.pause(),i.hasAttribute("src")&&(i.removeAttribute("src"),i.load())}catch{}delete i.dataset.s,i.classList.remove("on")}},eu=()=>document.querySelectorAll("video").forEach(fi),Bl=i=>new Promise(t=>setTimeout(t,i)),la=class{constructor(t,e){this.box=t,this.names=e,this.one=Zn,this.src={},this.n=0;let n=()=>{let s=document.createElement("video");return s.muted=!0,s.playsInline=!0,s.setAttribute("muted",""),s.setAttribute("playsinline",""),s.preload="auto",s};this.v=Zn?[n()]:[n(),n()],this.cv=document.createElement("canvas"),t.prepend(this.cv,...this.v),this.fetch(),this.cue(e[0]),this.t=setInterval(()=>this.watch(),300)}async fetch(){for(let t of this.names){if(this.dead)return;try{let e=await fetch(`img/${t}.mp4`);if(!e.ok)continue;let n=await e.blob();if(this.dead)return;this.src[t]=URL.createObjectURL(n)}catch{}}}url(t){return this.src[t]||`img/${t}.mp4`}open(t,e){t.dataset.s=e,t.src=this.url(e),t.load()}get spare(){return this.v.find(t=>t!==this.cur)}cue(t){if(!t||this.dead||this.one&&this.cur)return;let e=this.cur?this.spare:this.v[0];e&&e.dataset.s!==t&&this.open(e,t)}hold(t){try{if(t.readyState<2)return;this.cv.width=960,this.cv.height=540,this.cv.getContext("2d").drawImage(t,0,0,960,540),this.cv.classList.add("on")}catch{}}async show(t){let e=++this.n,n=this.cur,s=this.v.find(r=>r.dataset.s===t);(!s||s===n)&&(this.one&&n?(this.hold(n),fi(n),s=n):s=n?this.spare||n:this.v[0],this.open(s,t)),this.cur=s,this.at=-1,this.since=Date.now(),this.tries=0,s.currentTime>0&&(s.currentTime=0),s.play().catch(()=>{});for(let r=0;r<60&&!(s.currentTime>0&&s.readyState>=2);r++)if(await Bl(25),e!==this.n||this.dead)return;s.classList.add("on"),n&&n!==s&&n.classList.remove("on"),this.cv.classList.remove("on"),await Bl(1e3),!(e!==this.n||this.dead)&&(n&&n!==s&&fi(n),this.cue(this.names[this.names.indexOf(t)+1]))}async rest(t){let e=++this.n,n=this.cur;this.cur=null,this.v.forEach(s=>s.classList.remove("on")),this.cv.classList.remove("on"),await Bl(1e3),!(e!==this.n||this.dead)&&(fi(n),this.cue(t))}watch(){let t=this.cur;if(!t||t.ended||this.dead)return;if(t.currentTime!==this.at){this.at=t.currentTime,this.since=Date.now();return}if(Date.now()-this.since<1100||this.tries>=4)return;this.tries++,this.since=Date.now(),this.one=!0,this.v.forEach(n=>n!==t&&fi(n));let e=t.currentTime;this.open(t,t.dataset.s),e>.2&&(t.currentTime=e),t.play().catch(()=>{}),t.classList.add("on")}stop(){this.dead=!0,clearInterval(this.t),this.v.forEach(fi),Object.values(this.src).forEach(t=>URL.revokeObjectURL(t))}};new MutationObserver(i=>{for(let t of i)for(let e of t.removedNodes)e.nodeType===1&&!e.isConnected&&(e.tagName==="VIDEO"?[e]:e.querySelectorAll("video")).forEach(fi)}).observe(document.documentElement,{childList:!0,subtree:!0});Ee();Xd();var qd=()=>Zn||Math.min(screen.width,screen.height)<700,Xi=["px","nx","py","ny","pz","nz"],pv={px:[1,0,0],nx:[-1,0,0],py:[0,1,0],ny:[0,-1,0],pz:[0,0,1],nz:[0,0,-1]},Le=128,Pe=i=>new W(i[0],i[1],i[2]),$d=(i,t,e)=>(e=Math.max(0,Math.min(1,(e-i)/(t-i))),e*e*(3-2*e)),mv="attribute float rub;varying vec3 vP;varying float vR;void main(){vR=rub;vP=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",gv=`precision highp float;varying vec3 vP;varying float vR;uniform float rubber;uniform sampler2D a,b,f;uniform vec3 node,fd,fr,fu,aim,cam;uniform float mixAB,torch,dim,alpha;uniform vec2 jit;

float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){if(vR>.5&&rubber<0.)discard;vec3 q=vP-node;float z=dot(q,fd);vec2 uv=clamp(vec2(dot(q,fr),dot(q,fu))/z*.5+.5,.0006,.9994);vec3 A=texture2D(a,uv).rgb,B=texture2D(b,uv).rgb;vec3 c=mix(A,B,mixAB);
if(torch>.001){float k=acos(clamp(dot(normalize(vP-cam),aim),-1.,1.));float core=smoothstep(.33,.10,k),halo=smoothstep(.62,.2,k)*.16,ring=smoothstep(.05,.0,abs(k-.235))*.07;vec3 F=texture2D(f,uv).rgb;c=1.-(1.-c)*(1.-F*(core+halo+ring)*torch*(1.-mixAB));}
c*=dim;c+=(h(gl_FragCoord.xy+jit)-.5)*.045;gl_FragColor=vec4(c,vR>.5?alpha*rubber:alpha);}`,Yd="attribute vec2 tuv;varying vec3 vP;varying vec2 vT;void main(){vP=position;vT=tuv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",Jd=`precision highp float;varying vec3 vP;varying vec2 vT;uniform sampler2D a,b,f;uniform vec3 aim,cam;uniform float mixAB,torch,dim;uniform vec2 jit;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec3 c=mix(texture2D(a,vT).rgb,texture2D(b,vT).rgb,mixAB);if(torch>.001){float k=acos(clamp(dot(normalize(vP-cam),aim),-1.,1.));float core=smoothstep(.33,.10,k),halo=smoothstep(.62,.2,k)*.16,ring=smoothstep(.05,.0,abs(k-.235))*.07;c=1.-(1.-c)*(1.-texture2D(f,vT).rgb*(core+halo+ring)*torch*(1.-mixAB));}
c*=dim;c+=(h(gl_FragCoord.xy+jit)-.5)*.045;gl_FragColor=vec4(c,1.);}`,_v={open:"lit",odark:"dark"},Xn=new zs(new Uint8Array([0,0,0,255]),1,1);Xn.needsUpdate=!0;function xv(i,t,e,n,s,r,a){let o=Le+1,l=4,c=l+1,u=o*o+a.size*l*l*4,d=new Float32Array(u*3),f=new Float32Array(u),g=new Uint32Array((Le*Le-a.size+a.size*l*l)*6),_=(M,I,E,C,S)=>{d[M*3]=e.x+C*(n.x+s.x*I+r.x*E),d[M*3+1]=e.y+C*(n.y+s.y*I+r.y*E),d[M*3+2]=e.z+C*(n.z+s.z*I+r.z*E),f[M]=S},b=(M,I,E,C,S)=>{g[M]=I,g[M+1]=E,g[M+2]=S,g[M+3]=I,g[M+4]=S,g[M+5]=C};for(let M=0;M<o*o;M++)_(M,-1+2*(M%o)/Le,-1+2*(M/o|0)/Le,i[t+M]/1e3,0);let p=[...a.keys()].sort((M,I)=>M-I),m=0;for(let M=0;M<Le*Le;M++){if(m<p.length&&p[m]===M){m++;continue}let I=(M/Le|0)*o+M%Le;b((M-m)*6,I,I+1,I+o,I+o+1)}for(let M=0;M<p.length;M++){let I=p[M],E=a.get(I),C=I%Le,S=I/Le|0;for(let h=0;h<l*l;h++){let x=h%l,T=h/l|0,w=i[E+T*c+x]/1e3,R=i[E+T*c+x+1]/1e3,D=i[E+(T+1)*c+x]/1e3,P=i[E+(T+1)*c+x+1]/1e3,O=Math.max(w,R,D,P)/Math.min(w,R,D,P)>1.045?1:0,B=o*o+(M*l*l+h)*4,q=-1+2*(C+x/l)/Le,U=-1+2*(C+(x+1)/l)/Le,$=-1+2*(S+T/l)/Le,H=-1+2*(S+(T+1)/l)/Le;_(B,q,$,w,O),_(B+1,U,$,R,O),_(B+2,q,H,D,O),_(B+3,U,H,P,O),b((Le*Le-p.length+M*l*l+h)*6,B,B+1,B+2,B+3)}}return[d,f,g]}var ol=class{constructor(t,e){this.el=t,this.have=e;let n=this.r=new sl({antialias:!Zn,powerPreference:"high-performance"});n.outputColorSpace=os,n.autoClear=!1,t.appendChild(n.domElement),n.domElement.addEventListener("webglcontextrestored",()=>location.reload()),this.c=new Ke(70,1,.03,90),this.c.up.set(0,0,1),this.u={mixAB:{value:0},torch:{value:0},dim:{value:0},aim:{value:Pe([0,1,0])},cam:{value:Pe([0,0,0])},jit:{value:new jt}},this.tex={},this.nodes=[],this.pos=Pe([0,0,0]),this.vel=Pe([0,0,0]),this.walk={x:0,y:0},this.speed=1.25,this.bob=0,this.yaw=0,this.pit=0,this.vy=0,this.vp=0,this.zoom=1,this.spots=[],this.keys={},this.target={dim:0,torch:0,mix:0},this.shake=0,this.input(),this.size(),new ResizeObserver(()=>this.size()).observe(t),n.setAnimationLoop(s=>this.frame(s))}size(){let t=this.el.clientWidth||1,e=this.el.clientHeight||1;this.r.setPixelRatio((Zn?Math.min(devicePixelRatio,1280/Math.max(t,e)):Math.min(devicePixelRatio,t*e>9e5?1.25:2))*(this.ease||1)),this.r.setSize(t,e),this.w=t,this.h=e,this.c.aspect=t/e,this.base=t<e?74:60}async room(t,e,n){this.clear(),this.name=t,this.R=e,this.layers=n,this.pos.copy(Pe(e.nodes[0])),this.nodes=e.nodes.map((s,r)=>({i:r,id:t+r,p:Pe(s),s:null,ready:!1})),this.things=null,this.job=this.objects(e.objs||[]),this.farJob=e.far?this.beyond(e.far).catch(()=>{}):null}clear(){this.shutFar();for(let t of this.nodes)this.free(t);this.nodes=[],this.things&&this.things.traverse(t=>{t.geometry?.dispose(),t.material?.dispose()}),this.things=null;for(let t in this.tex)if(t.startsWith("img/obj_")){let e=this.tex[t];delete this.tex[t],e.then(n=>n.dispose()).catch(()=>{})}}async objects(t){if(!t.length)return;let e=this.R,n=new si;n.list=[],await Promise.all(t.map(async s=>{let r=await this.solid(s);this.shift?.[s]&&r.translate(...this.shift[s]);let a=new We(r,new ln({uniforms:{a:{value:Xn},b:{value:Xn},f:{value:Xn},...this.u},vertexShader:Yd,fragmentShader:Jd,side:Xe,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-4}));a.name=s,a.frustumCulled=!1,n.list.push(a),n.add(a)})),this.R===e&&(await this.dress(n),this.R===e&&(this.things=n))}async dress(t=this.things){if(!t)return;let e=qd()?"_s":"";await Promise.all(t.list.flatMap(n=>["a","b","f"].map(async s=>{let r=this.layers[s];if(r===void 0)return n.material.uniforms[s].value=Xn;let a=this.alts||_v,o=r in a?a[r]:r;n.material.uniforms[s].value=await this.img(`img/obj_${n.name}${o?"_"+o:""}${e}.webp`)})))}free(t){t.want=!1,t.ready=!1,t.s&&(t.s.traverse(e=>{e.geometry?.dispose(),e.material?.dispose()}),t.s=null);for(let e in this.tex)if(e.startsWith("img/"+t.id+"_")){let n=this.tex[e];delete this.tex[e],n.then(s=>s.dispose()).catch(()=>{})}}async pic(t){let e=await fetch(t);if(!e.ok)throw Error(e.status+" "+t);let n=await createImageBitmap(await e.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"}),s=new je(n);return s.flipY=!1,s.needsUpdate=!0,s}img(t){let e=n=>this.pic(t).catch(s=>{if(n<1)throw s;return new Promise(r=>setTimeout(r,500*(4-n))).then(()=>e(n-1))});return this.tex[t]||=e(3).then(n=>{n.colorSpace=Wn;let s=t.startsWith("img/obj_");return n.generateMipmaps=s,n.minFilter=s?Ti:ze,n.magFilter=ze,s&&(n.anisotropy=4),n.wrapS=n.wrapT=Tn,this.up=(this.up||Promise.resolve()).then(()=>new Promise(r=>setTimeout(()=>{this.r.initTexture(n),n.image.close?.(),r(n)},12)))}).catch(n=>{throw delete this.tex[t],n})}url(t,e,n){let s=qd()||this.r.capabilities.maxTextureSize<4096,r=this.alts||{open:"lit",odark:"dark",flood:"lit"},a=e in r&&!(this.have[t+"_"+e]||"").includes(n)?r[e]:e;return`img/${t}${a?"_"+a:""}_${n}${s?"_s":""}.webp`}async load(t){return t.want?t.job:(t.want=!0,t.job=(async()=>{let e=new Uint16Array(await(await fetch(`img/${t.id}${this.deep||""}.bin`)).arrayBuffer()),n=new si,s=Le+1;t.faces={};let r=4,a=2+(r+1)*(r+1),o=6*s*s,l=Xi.map(()=>new Map);for(let c=o;c+a<=e.length;c+=a)l[e[c]].set(e[c+1],c+2);if(await this.build(t,n,e,l,this.u,this.R.cut,()=>this.nodes.includes(t)),!this.nodes.includes(t))throw Error("left the room");t.s=n,await this.paint(t),t.want&&(t.ready=!0)})().catch(e=>{throw t.want=!1,e}))}async build(t,e,n,s,r,a,o,l=""){let c=Le+1;for(let[u,d]of Xi.entries()){if(d===l)continue;if(u&&await new Promise(h=>setTimeout(h,8)),!o())throw Error("left the room");let f=Pe(pv[d]),g=Pe(d==="pz"?[0,-1,0]:d==="nz"?[0,1,0]:[0,0,1]),_=f.clone().cross(g),b=s[u],[p,m,M]=xv(n,u*c*c,t.p,f,_,g,b),I=a?M.filter((h,x)=>{let T=x-x%3,w=0,R=0,D=0;for(let P=0;P<3;P++){let O=M[T+P]*3;w+=p[O]/3,R+=p[O+1]/3,D+=p[O+2]/3}return!a(w,R,D)}):M,E=new Rn;E.setAttribute("position",new ke(p,3)),E.setAttribute("rub",new ke(m,1)),E.setIndex(new ke(I,1));let C=new ln({uniforms:{a:{value:Xn},b:{value:Xn},f:{value:Xn},node:{value:t.p},fd:{value:f},fr:{value:_},fu:{value:g},alpha:{value:1},rubber:{value:1},...r},vertexShader:mv,fragmentShader:gv,side:Xe,transparent:!0,depthWrite:!0}),S=new We(E,C);S.frustumCulled=!1,t.faces[d]=C,e.add(S)}}async beyond(t){let e=this.R,n=this.far={F:t,ready:!1,s:new si,o:new si,u:{mixAB:{value:0},torch:{value:0},dim:{value:0},aim:this.u.aim,cam:{value:new W},jit:this.u.jit},c:new Ke,T:new be().fromArray(t.T).transpose()},s=()=>this.far===n;n.c.matrixAutoUpdate=n.c.matrixWorldAutoUpdate=!1,n.I=n.T.clone().invert();let r=new Uint16Array(await(await fetch(`img/${t.id}${t.deep||""}.bin`)).arrayBuffer()),a=Le+1,o=27,l=Xi.map(()=>new Map),c={id:t.id,p:Pe(t.p),faces:{}};for(let u=6*a*a;u+o<=r.length;u+=o)l[r[u]].set(r[u+1],u+2);if(await this.build(c,n.s,r,l,n.u,t.cut,s,t.skip),await Promise.all(Xi.filter(u=>c.faces[u]).map(async u=>{let d=t.layer&&(!t.have||t.have.includes(u))?t.layer:t.base||"";c.faces[u].uniforms.a.value=await this.img(`img/${t.id}${d?"_"+d:""}_${u}_s.webp`)})),await Promise.all(t.objs.map(async u=>{let d=await this.solid(u);d.computeBoundingSphere();let f=new We(d,new ln({uniforms:{a:{value:await this.img(`img/obj_${u}${t.obj?"_"+t.obj:""}_s.webp`)},b:{value:Xn},f:{value:Xn},...n.u},vertexShader:Yd,fragmentShader:Jd,side:Xe,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-4}));f.frustumCulled=!1,n.o.add(f)})),t.rim){let[u,d,f,g,_]=t.rim,b=new Oi({color:0,side:Xe});for(let[p,m,M,I]of[[d-1,d,g-1,_+1],[f,f+1,g-1,_+1],[d,f,_,_+1],[d,f,g-1,g]]){let E=new Rn;E.setAttribute("position",new ke(new Float32Array([u,p,M,u,m,M,u,m,I,u,p,I]),3)),E.setIndex([0,1,2,0,2,3]);let C=new We(E,b);C.frustumCulled=!1,n.o.add(C)}}s()&&this.R===e&&(n.ready=!0)}shutFar(){let t=this.far;if(this.far=null,!!t){for(let e of[t.s,t.o])e.traverse(n=>{n.geometry?.dispose(),n.material?.dispose()});for(let e in this.tex)if(e.startsWith("img/"+t.F.id+"_")){let n=this.tex[e];delete this.tex[e],n.then(s=>s.dispose()).catch(()=>{})}}}seeFar(t){let e=this.far;if(!e?.ready)return;let n=e.c;n.projectionMatrix.copy(this.c.projectionMatrix),n.projectionMatrixInverse.copy(this.c.projectionMatrixInverse),n.matrixWorld.multiplyMatrices(e.I,this.c.matrixWorld),n.matrixWorldInverse.copy(n.matrixWorld).invert(),e.u.cam.value.setFromMatrixPosition(n.matrixWorld),e.u.dim.value=this.u.dim.value*(e.F.dim||1),t.render(e.s,n),t.render(e.o,n)}async solid(t){let e=await(await fetch(`img/obj_${t}.bin`)).arrayBuffer(),[n,s]=new Uint32Array(e,0,2),r=new Rn;return r.setAttribute("position",new ke(new Float32Array(e,8,n*3),3)),r.setIndex(new ke(new Uint32Array(e,8+n*12,s),1)),r.setAttribute("tuv",new ke(new Uint16Array(e,8+n*12+s*4,n*2),2,!0)),r}async paint(t){let e=this.layers;await Promise.all(Xi.flatMap(n=>["a","b","f"].map(async s=>{let r=e[s],a=r===void 0?Xn:await this.img(this.url(t.id,r,n));t.faces?.[n]&&(t.faces[n].uniforms[s].value=a)})))}async relayer(t){let e=this.layers;this.layers=t;let n=this.near().filter(r=>r.s),s=await Promise.allSettled(n.map(r=>this.paint(r)));if(await this.dress().catch(()=>{}),n.forEach((r,a)=>{s[a].status==="rejected"&&this.free(r)}),n.length&&s.every(r=>r.status==="rejected"))throw this.layers=e,s[0].reason;return e}move(t,e,n,s){this.things?.list.find(r=>r.name===t)?.geometry.translate(e,n,s)}async deco(t){let e=this.dn=(this.dn||0)+1,n=new si;n.mats=[],await Promise.all(t.map(async s=>{let r=await this.img(s.img),a=new yi,o=new We(new Bi(s.w,s.h),new Oi({map:r,side:Xe,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-8}));o.rotation.x=Math.PI/2,a.rotation.z=s.rz,a.position.set(...s.p),a.add(o),n.add(a),n.mats.push(o.material)})),e===this.dn&&(this.hung=t.length?n:null)}near(){return[...this.nodes].sort((t,e)=>t.p.distanceToSquared(this.pos)-e.p.distanceToSquared(this.pos))}async arrive(t){t&&(this.pos.x=t[0],this.pos.y=t[1]);let e=this.near();await Promise.all([this.load(e[0]),this.job.catch(()=>{}),this.farJob&&Promise.race([this.farJob,new Promise(n=>setTimeout(n,6e3))])]),e[1]&&this.load(e[1]).catch(()=>{})}hold(){this.near().forEach((e,n)=>{n<3?e.want||this.load(e).catch(()=>{}):n>3&&e.ready&&this.free(e)})}clock(t,e){if(this.hands=null,!t)return;let n=new si,s=(r,a,o,l)=>{let c=new Bi(r,a);c.translate(0,a/2-l,0),c.rotateX(Math.PI/2);let u=new We(c,new Oi({color:o,side:Xe,transparent:!0}));return u.position.set(e[0],e[1],e[2]),n.add(u),u};this.hands={fn:t,s:n,h:s(.013,.095,1315084,.015),m:s(.009,.135,1315084,.02),x:s(.004,.14,6035218,.03)}}dir(){return Pe([Math.sin(this.yaw)*Math.cos(this.pit),Math.cos(this.yaw)*Math.cos(this.pit),Math.sin(this.pit)])}to(t){return Pe(t).sub(this.eye())}eye(){return this.pos.clone()}face(t){this.yaw=Math.atan2(t.x,t.y),this.pit=Math.asin(t.z/t.length()),this.vy=this.vp=0,this.fly=null}flyTo(t,e=1,n=750,s){let a=(Math.atan2(t.x,t.y)-this.yaw)%(2*Math.PI);return a>Math.PI&&(a-=2*Math.PI),a<-Math.PI&&(a+=2*Math.PI),this.vy=this.vp=0,new Promise(o=>{this.fly={t:performance.now(),ms:n,y0:this.yaw,dy:a,p0:this.pit,p1:Math.asin(t.z/t.length()),z0:this.zoom,z1:e,q0:this.pos.clone(),q1:s?Pe([s[0],s[1],this.pos.z]):null,res:o},setTimeout(()=>{if(this.fly&&this.fly.res===o){let l=this.fly;this.yaw=l.y0+l.dy,this.pit=l.p1,this.zoom=l.z1,l.q1&&this.pos.copy(l.q1),this.fly=null}o()},n+400)})}ray(t,e){let n=this.el.getBoundingClientRect();return Pe([(t-n.left)/n.width*2-1,1-(e-n.top)/n.height*2,.5]).unproject(this.c).sub(this.c.position).normalize()}pick(t,e){let n=this.ray(t,e),s=null;for(let r of this.spots){let a=Pe(r.p).sub(this.c.position),o=a.dot(n);if(o<=0)continue;let l=a.clone().addScaledVector(n,-o).length()/r.p[3];l<1&&(!s||l*(.6+o*.2)<s.k)&&(s={s:r,k:l*(.6+o*.2),dist:a.length()})}return s}screen(t){let e=Pe(t).project(this.c),n=Pe(t).sub(this.c.position).dot(this.dir())>.05;return{x:(e.x+1)/2*this.w,y:(1-e.y)/2*this.h,front:n}}input(){let t=this.el,e=null;t.addEventListener("pointerdown",s=>{this.lock||e||(e={id:s.pointerId,x:s.clientX,y:s.clientY,t:s.timeStamp,x0:s.clientX,y0:s.clientY,t0:s.timeStamp,far:0},this.vy=this.vp=0)}),addEventListener("pointermove",s=>{if(!e||s.pointerId!==e.id||this.lock)return;let r=this.c.fov*Math.PI/180/this.h,a=(s.clientX-e.x)*r,o=(s.clientY-e.y)*r,l=Math.max(8,s.timeStamp-e.t);e.far=Math.max(e.far,Math.hypot(s.clientX-e.x0,s.clientY-e.y0)),Object.assign(e,{x:s.clientX,y:s.clientY,t:s.timeStamp}),!(e.far<7)&&(this.yaw-=a,this.pit+=o,this.vy=this.vy*.6-a/l*16*.4,this.vp=this.vp*.6+o/l*16*.4,this.moved&&this.moved())}),addEventListener("pointerup",s=>{if(!e||s.pointerId!==e.id)return;let r=e;e=null,r.far<9&&s.timeStamp-r.t0<420&&!this.lock&&this.tap&&this.tap(s.clientX,s.clientY)}),addEventListener("pointercancel",s=>{e&&s.pointerId===e.id&&(e=null)});let n=()=>/INPUT|TEXTAREA/.test(document.activeElement?.tagName||"");addEventListener("keydown",s=>{n()||(this.keys[s.key.toLowerCase()]=1)}),addEventListener("keyup",s=>{delete this.keys[s.key.toLowerCase()]}),addEventListener("blur",()=>this.keys={})}pace(t){let e=this.pq||(this.pq=[0,0]);if(e[0]++,t>27&&e[1]++,e[0]<90)return;let n=e[1]>50;this.pq=[0,0],n&&(this.ease||1)>.55&&(this.ease=(this.ease||1)*.82,this.size())}frame(t){if(this.off)return;let e=Math.min(200,t-(this.lt||t));this.lt=t,this.auto&&e&&this.pace(e);let n=1-Math.exp(-e/140),s=this.u,r=this.target,a=this.keys;if(this.fly){let b=this.fly,p=Math.min(1,(performance.now()-b.t)/b.ms),m=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;this.yaw=b.y0+b.dy*m,this.pit=b.p0+(b.p1-b.p0)*m,this.zoom=b.z0+(b.z1-b.z0)*m,b.q1&&this.pos.lerpVectors(b.q0,b.q1,m),p>=1&&(this.fly=null,b.res())}else if(this.remote){let b=this.remote,p=1-Math.exp(-e/110),m=(b.y-this.yaw)%(2*Math.PI);m>Math.PI&&(m-=2*Math.PI),m<-Math.PI&&(m+=2*Math.PI),this.yaw+=m*p,this.pit+=(b.p-this.pit)*p,this.zoom+=(b.z-this.zoom)*p,b.at&&(this.pos.x+=(b.at[0]-this.pos.x)*p,this.pos.y+=(b.at[1]-this.pos.y)*p)}else{if(!this.lock){let T=e*.0016;(a.arrowleft||a.q)&&(this.yaw-=T),(a.arrowright||a.e)&&(this.yaw+=T)}this.yaw+=this.vy,this.pit+=this.vp;let b=Math.pow(.93,e/16);this.vy*=b,this.vp*=b;let p=this.walk.x+(a.d?1:0)-(a.a?1:0),m=this.walk.y+(a.w||a.arrowup?1:0)-(a.s||a.arrowdown?1:0),M=Math.hypot(p,m);M>1&&(p/=M,m/=M),this.lock&&!this.creep&&(p=m=0);let I=Math.sin(this.yaw),E=Math.cos(this.yaw),C=(I*m+E*p)*this.speed,S=(E*m-I*p)*this.speed,h=1-Math.exp(-e/120);this.vel.x+=(C-this.vel.x)*h,this.vel.y+=(S-this.vel.y)*h;let x=Math.hypot(this.vel.x,this.vel.y);if(this.going=x,this.R&&x>.01){let T=this.R.rect,w=this.pos.clone();this.pos.x=Math.max(T[0],Math.min(T[1],this.pos.x+this.vel.x*e/1e3)),this.pos.y=Math.max(T[2],Math.min(T[3],this.pos.y+this.vel.y*e/1e3));let R=this.R.holes||[],D=this.pos,P=(q,U)=>R.some($=>q>$[0]&&q<$[1]&&U>$[2]&&U<$[3]);P(D.x,D.y)&&(P(w.x,D.y)?P(D.x,w.y)?D.copy(w):D.y=w.y:D.x=w.x);let O=w.distanceTo(this.pos),B=Math.floor(this.bob);this.bob+=O/.68,Math.floor(this.bob)!==B&&this.foot&&this.foot(),O&&this.moved&&this.moved()}}this.pit=Math.max(-1.05,Math.min(1.05,this.pit)),s.dim.value+=(r.dim-s.dim.value)*n,s.torch.value+=(r.torch*(.94+.06*Math.sin(t*.013)*Math.sin(t*.0041))-s.torch.value)*Math.min(1,n*3),s.mixAB.value+=(r.mix-s.mixAB.value)*Math.min(1,n*2.5);let o=t*.001,l=.0035,c=this.shake;this.shake*=.95;let u=this.yaw+Math.sin(o*.61)*l+(Math.random()-.5)*c,d=this.pit+Math.sin(o*.83)*l*.8+(Math.random()-.5)*c,f=Pe([Math.sin(u)*Math.cos(d),Math.cos(u)*Math.cos(d),Math.sin(d)]);this.c.position.copy(this.pos),this.c.position.z+=Math.abs(Math.sin(this.bob*Math.PI))*.018,this.c.fov=this.base/this.zoom,this.c.updateProjectionMatrix(),this.c.lookAt(this.c.position.clone().add(f)),this.c.updateMatrixWorld(),this.aim=(this.aim||f.clone()).lerp(f,Math.min(1,e/70)).normalize(),s.aim.value.copy(this.aim).add(Pe([0,0,-.02])).normalize(),s.cam.value.copy(this.c.position),s.jit.value.set(Math.random()*99,Math.random()*99),(this.tick=(this.tick||0)+1)%20===0&&this.nodes.length&&this.hold();let g=this.r;g.setClearColor(0,1),g.clear();let _=this.near().filter(b=>b.ready);if(_[0]){let b=(m,M,I)=>{for(let E of Xi){let C=m.faces[E].uniforms;C.alpha.value=M,C.rubber.value=I}},p=_[0].p.distanceTo(new W(this.pos.x,this.pos.y,_[0].p.z));if(b(_[0],1,1),g.render(_[0].s,this.c),_[1]&&p>.02){let m=_[1].p.distanceTo(this.pos),M=.5*$d(.62,1,p/Math.max(.001,m)),I=1-$d(.03,.4,p);g.clearDepth(),b(_[1],1,0),g.render(_[1].s,this.c),g.clearDepth(),b(_[0],1-M,I),g.render(_[0].s,this.c)}if(this.things||this.hung||this.far?.ready){let m=M=>{for(let I of Xi)_[0].faces[I].colorWrite=!1;b(_[0],1,M),g.clearDepth(),g.render(_[0].s,this.c);for(let I of Xi)_[0].faces[I].colorWrite=!0};this.far?.ready&&(m(0),this.seeFar(g)),m(-1),this.things&&g.render(this.things,this.c),this.hung&&(this.hung.mats.forEach(M=>M.color.setScalar(.5*s.dim.value)),g.render(this.hung,this.c))}if(this.hands){let m=this.hands,M=m.fn()/1e3,I=M/43200*2*Math.PI,E=M/3600*2*Math.PI,C=Math.floor(M)/60*2*Math.PI;m.h.rotation.y=I,m.m.rotation.y=E,m.x.rotation.y=C,[m.h,m.m,m.x].forEach(S=>S.material.opacity=s.dim.value*.92),g.clearDepth(),f.y>0&&g.render(m.s,this.c)}}for(let b of this.spots)if(b.el){let p=this.screen(b.p);b.el.style.transform=`translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px)`,b.el.classList.toggle("seen",p.front)}}};Ee();Ee();var Zd="ABCDEFGHJKMNPQRSTUVWXYZ",Kd=()=>{let i=new Uint32Array(6);return crypto.getRandomValues(i),[...i].map(t=>Zd[t%Zd.length]).join("")},hh=i=>i?.last||Math.max(0,...Object.values(i?.flags||{}).filter(t=>t>1e12),...Object.values(i?.v||{}).map(t=>t?.[1]||0));function jd(){try{for(let i of Object.keys(localStorage)){if(!/^(crown_v\d_|bl_[A-Z0-9]+_\d$)/.test(i)||i.startsWith("bl_SOLO_"))continue;let t=null;try{t=JSON.parse(localStorage.getItem(i))}catch{}Date.now()-hh(t)>6048e5&&localStorage.removeItem(i)}for(let i of Object.keys(localStorage))i.startsWith("bl_seat_")&&![1,2,3].some(t=>localStorage.getItem("bl_"+i.slice(8)+"_"+t))&&localStorage.removeItem(i)}catch{}}var yv=["wss://broker.hivemq.com:8884/mqtt","wss://broker.emqx.io:8084/mqtt"],nf=new TextEncoder,bv=new TextDecoder,Wr=Math.random().toString(36).slice(2,10),Gr=i=>{let t=nf.encode(i);return[t.length>>8,t.length&255,...t]},cl=(i,t)=>{let e=[],n=t.length;do{let s=n%128;n=Math.floor(n/128),e.push(n?s|128:s)}while(n);return new Uint8Array([i,...e,...t])},Mv=i=>{let t=3735928559,e=1103547991;for(let n of i){let s=n.charCodeAt(0);t=Math.imul(t^s,2654435761),e=Math.imul(e^s,1597334677)}return(t>>>0).toString(36)+(e>>>0).toString(36)},dh=class{constructor(t,e,n,s){Object.assign(this,{url:t,base:e,on:n,up:s,wait:1e3}),this.open()}open(){if(clearTimeout(this.t),this.dead)return;this.ready=!1,this.buf=new Uint8Array(0),this.rx=Date.now();let t;try{t=this.ws=new WebSocket(this.url,"mqtt")}catch{return this.again()}t.binaryType="arraybuffer",t.onopen=()=>t.send(cl(16,[...Gr("MQTT"),4,2,0,40,...Gr("cr"+Wr+Math.random().toString(36).slice(2,6))])),t.onmessage=e=>{t===this.ws&&this.read(new Uint8Array(e.data))},t.onclose=()=>{t===this.ws&&(this.ready=!1,this.again())}}again(){this.dead||(clearTimeout(this.t),this.t=setTimeout(()=>this.open(),this.wait),this.wait=Math.min(this.wait*1.7,1e4))}restart(){let t=this.ws;this.ws=null;try{t&&t.close()}catch{}this.wait=1e3,this.open()}kill(){this.dead=!0,clearTimeout(this.t);let t=this.ws;this.ws=null;try{t&&t.close()}catch{}}send(t){this.ws&&this.ws.readyState===1&&this.ws.send(t)}read(t){this.rx=Date.now();let e=new Uint8Array(this.buf.length+t.length);e.set(this.buf),e.set(t,this.buf.length);let n=0;for(;;){let s=n+1,r=0,a=1,o=!0;for(;o;){if(s>=e.length){this.buf=e.slice(n);return}r+=(e[s]&127)*a,a*=128,o=e[s++]>127}if(s+r>e.length){this.buf=e.slice(n);return}this.handle(e[n],e.subarray(s,s+r)),n=s+r}}handle(t,e){let n=t>>4;if(n===2){if(e[1])return this.ws.close();this.send(cl(130,[0,1,...Gr(this.base+"+"),0]))}else if(n===9)this.ready=!0,this.wait=1e3,this.up();else if(n===3){let s=e[0]*256+e[1],r;try{r=JSON.parse(bv.decode(e.subarray(2+s)))}catch{return}r&&typeof r=="object"&&this.on(r,!!(t&1))}}},ci=[],qi=null,Vr="",Js="",Zs=null,ll={},uh=0,Qd=0,tf,Hr={},sf="",fh=null,ef=(i,t)=>{if(i.id===Wr||!i.r)return;if(Date.now()-(i.a||i.n)>6048e5){if(t){let n=cl(49,Gr(Vr+i.r));ci.forEach(s=>s.send(n))}return}let e=i.r+i.id;if(i.n>(ll[e]||0)){if(!ll[e]&&!t&&setTimeout(()=>se(),40+Math.random()*160),ll[e]=i.n,t&&i.r===Js)return fh.own(i);i.r!==Js&&(!t||Math.abs(Date.now()-i.n)<8e3)&&(Hr[i.r]=Date.now()),fh.msg(i,i.r===Js,!t)}},se=i=>{if(!Zs)return;let t=Date.now()-Qd;if(clearTimeout(tf),!i&&t<80){tf=setTimeout(()=>se(!0),80-t);return}Qd=Date.now(),uh=Math.max(Date.now(),uh+1);let e={id:Wr,n:uh,r:Js,...Zs()};if(qi&&qi.postMessage(e),ci.length){let n=cl(49,[...Gr(Vr+Js),...nf.encode(JSON.stringify(e))]);ci.forEach(s=>s.ready&&s.send(n))}};function rf(i,t,e,n,s){hl(),Js=t,sf=t==="below"?"above":"below",Zs=e,fh=n,Vr=`crown-k7/v1/${Mv("crown:"+i)}/`,"BroadcastChannel"in window&&(qi=new BroadcastChannel(Vr),qi.onmessage=r=>ef(r.data,!1)),s||(ci=yv.map(r=>new dh(r,Vr,ef,()=>se(!0)))),se(!0)}function hl(){ci.forEach(i=>i.kill()),ci=[],qi&&qi.close(),qi=null,Zs=null,ll={},Hr={}}var hi=()=>Object.keys(Hr).filter(i=>i.startsWith("s.")&&Date.now()-Hr[i]<11e3).map(i=>i.slice(2)).sort(),In=(i=sf)=>i==="screen"?hi().length>0:Date.now()-(Hr[i]||0)<11e3,af=()=>ci.some(i=>i.ready)||!!qi&&!ci.length;setInterval(()=>{Zs&&(ci.forEach(i=>{i.ready&&Date.now()-i.rx>16e3&&i.restart()}),se(!0))},3e3);var ph=()=>{document.hidden||!Zs||(ci.forEach(i=>{(!i.ready||Date.now()-i.rx>8e3)&&i.restart()}),se(!0))};document.addEventListener("visibilitychange",ph);addEventListener("online",ph);addEventListener("pageshow",ph);Ee();var It,Pn,Ks,Qs={},gh=localStorage.getItem("crown_mute")==="1",wv=i=>{let t=It.createBuffer(1,It.sampleRate*i,It.sampleRate),e=t.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1;return t},_h,of;function xh(){if(It){It.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;It=new i,Pn=It.createGain(),Pn.gain.value=gh?0:1;let t=It.createDynamicsCompressor();Pn.connect(t),t.connect(It.destination);let e=It.createBuffer(2,It.sampleRate*3.2,It.sampleRate);for(let s=0;s<2;s++){let r=e.getChannelData(s);for(let a=0;a<r.length;a++)r[a]=(Math.random()*2-1)*Math.pow(1-a/r.length,3.4)}Ks=It.createConvolver(),Ks.buffer=e;let n=It.createGain();n.gain.value=.5,Ks.connect(n),n.connect(Pn),_h=wv(3),It.resume()}var dl=()=>gh;function cf(i){gh=i,localStorage.setItem("crown_mute",i?"1":"0"),Pn&&Pn.gain.setTargetAtTime(i?0:1,It.currentTime,.05)}var hf=(i,t,e,n,s)=>{i.gain.setValueAtTime(1e-4,t),i.gain.exponentialRampToValueAtTime(n,t+e),i.gain.exponentialRampToValueAtTime(1e-4,t+e+s)};function bt({f:i=800,q:t=1,type:e="bandpass",g:n=.3,a:s=.005,d:r=.2,t:a=0,wet:o=.4,to:l}){if(!It)return;let c=It.currentTime+a,u=It.createBufferSource();u.buffer=_h,u.loop=!0;let d=It.createBiquadFilter();d.type=e,d.frequency.setValueAtTime(i,c),l&&d.frequency.exponentialRampToValueAtTime(l,c+s+r),d.Q.value=t;let f=It.createGain();hf(f,c,s,n,r),u.connect(d),d.connect(f),f.connect(Pn);let g=It.createGain();g.gain.value=o,f.connect(g),g.connect(Ks),u.start(c,Math.random()*2),u.stop(c+s+r+.1)}function Qt({f:i=440,to:t,type:e="sine",g:n=.2,a:s=.005,d:r=.3,t:a=0,wet:o=.3}){if(!It)return;let l=It.currentTime+a,c=It.createOscillator();c.type=e,c.frequency.setValueAtTime(i,l),t&&c.frequency.exponentialRampToValueAtTime(t,l+s+r);let u=It.createGain();hf(u,l,s,n,r),c.connect(u),u.connect(Pn);let d=It.createGain();d.gain.value=o,u.connect(d),d.connect(Ks),c.start(l),c.stop(l+s+r+.1)}var Rt={tap(){bt({f:2600,g:.06,d:.03,wet:.05})},torch(){bt({f:3200,q:3,g:.16,d:.025,wet:.1}),bt({f:1400,q:2,g:.1,d:.03,t:.03,wet:.1})},lever(){bt({f:420,q:1.2,g:.6,d:.09,wet:.7}),Qt({f:150,to:70,type:"triangle",g:.35,d:.16,wet:.6}),bt({f:3800,q:6,g:.1,d:.2,t:.02,wet:.6})},trip(){bt({f:1800,to:200,type:"lowpass",g:.9,d:.35,wet:.9}),Qt({f:90,to:38,type:"sawtooth",g:.4,d:.5});for(let i=0;i<6;i++)bt({f:5200,q:4,g:.15,d:.02,t:.05+Math.random()*.3})},power(){for(let[i,t]of[0,.55,.95,1.5,2.1].entries())bt({f:300,q:.8,g:.55-i*.06,d:.18,t,wet:1}),Qt({f:110,to:55,type:"triangle",g:.35,d:.3,t,wet:.8})},tick(){bt({f:2100,q:5,g:.22,d:.025,wet:.12}),Qt({f:900,to:500,g:.05,d:.03,wet:.1})},wrong(){bt({f:700,q:2,g:.3,d:.06}),bt({f:600,q:2,g:.25,d:.06,t:.11})},open(){bt({f:1500,q:3,g:.4,d:.05}),bt({f:1500,q:3,g:.4,d:.05,t:.12}),bt({f:500,to:240,g:.18,a:.12,d:.5,t:.25,wet:.6})},mail(){Qt({f:1318,g:.11,d:.22,wet:.1}),Qt({f:1760,g:.1,d:.4,t:.11,wet:.1})},paper(){bt({f:4200,q:.6,g:.09,a:.03,d:.12,wet:.1}),bt({f:3e3,q:.6,g:.07,a:.03,d:.14,t:.12,wet:.1})},step(){for(let i of[0,.42])bt({f:240,q:1,g:.5,d:.07,t:i,wet:.9}),bt({f:2600,q:1,g:.07,d:.05,t:i+.02,wet:.8})},plug(){bt({f:1900,q:3,g:.35,d:.03,wet:.15}),bt({f:700,q:2,g:.3,d:.05,t:.05,wet:.15})},lift(){bt({f:1200,q:2,g:.25,d:.05}),Qt({f:1900,g:.05,d:.5,t:.03})},ring(){for(let i of[0,.55])for(let t=0;t<9;t++)Qt({f:1180,g:.055,d:.06,t:i+t*.042,wet:.5}),Qt({f:1490,g:.045,d:.06,t:i+t*.042,wet:.5})},foot(i){let t=i==="C";bt({f:t?170:240,q:1,g:.26,d:.06,wet:t?.2:.8}),bt({f:t?900:2600,q:1,g:.04,d:.04,t:.02,wet:t?.1:.7})},tube(i){i?(bt({f:900,to:2600,g:.22,a:.7,d:.25,wet:.3}),bt({f:500,q:2,g:.7,d:.09,t:.95,wet:.3}),Qt({f:820,g:.12,d:.5,t:.96,wet:.3})):(bt({f:3200,q:.6,g:.16,a:.25,d:.2,wet:.6}),bt({f:260,q:1,g:.3,d:.08,t:1.1,wet:1}),bt({f:240,q:1,g:.25,d:.08,t:1.55,wet:1}))},power2(){Qt({f:900,to:1400,g:.06,a:.9,d:1.2,wet:.8}),Qt({f:47,to:60,g:.5,a:1,d:1.6,wet:.5})},train(){bt({f:70,type:"lowpass",g:1,a:1.4,d:4.2,wet:.5}),bt({f:900,to:380,g:.4,a:1.5,d:3.2,wet:.7}),bt({f:3400,q:5,g:.12,a:1.6,d:2.2,wet:.7});for(let i=0;i<13;i++)for(let t of[0,.11])bt({f:300,q:1.4,g:.5*Math.sin(Math.PI*(i+1)/14),d:.07,t:1+i*.31+t,wet:.6});Qt({f:392,g:.1,a:.15,d:.9,t:.7,wet:.8}),Qt({f:466,g:.09,a:.15,d:.9,t:.7,wet:.8})},door(){bt({f:420,q:1.2,g:.7,d:.12,wet:.8}),bt({f:210,q:3,g:.45,a:.5,d:1.9,t:.45,wet:.9}),Qt({f:86,to:70,type:"sawtooth",g:.07,a:.4,d:1.6,t:.5,wet:.9}),bt({f:160,g:.7,d:.2,t:2.5,wet:1})},rainy(){bt({f:5200,q:.4,g:.1,a:.4,d:4,wet:.1}),bt({f:420,q:1.2,g:.5,d:.08,t:3.1,wet:.4})},sting(){Qt({f:55,g:.6,a:.02,d:3,wet:.9}),Qt({f:58.5,g:.45,a:.02,d:3,wet:.9}),bt({f:180,g:.4,d:1.6,wet:1})},heart(){Qt({f:62,to:40,g:.55,d:.14,wet:.1}),Qt({f:56,to:38,g:.4,d:.16,t:.24,wet:.1})},latch(){bt({f:1500,q:3,g:.35,d:.04,wet:.3}),bt({f:300,q:1,g:.5,d:.12,t:.16,wet:.5}),bt({f:620,to:380,q:4,g:.07,a:.2,d:.5,t:.2,wet:.5})},key(){Qt({f:1240,g:.09,d:.07,wet:.05}),bt({f:2e3,q:3,g:.2,d:.02,wet:.05})},keys(){for(let i=0;i<7;i++)Qt({f:2600+Math.random()*2600,g:.03,d:.12,t:Math.random()*.35,wet:.3})},lift2(){for(let i=0;i<5;i++)Qt({f:190+Math.random()*50,to:150,type:"sawtooth",g:.05,a:.12,d:.35,t:i*.5,wet:.6}),bt({f:900,q:6,g:.06,a:.1,d:.2,t:i*.5+.2,wet:.5});bt({f:260,q:1,g:.5,d:.12,t:2.6,wet:.6})},cord(){bt({f:700,q:2,g:.22,a:.03,d:.12,wet:.3}),bt({f:1700,q:4,g:.12,d:.03,t:.14,wet:.2})},note(i){Qt({f:i,type:"triangle",g:.16,d:1.1,wet:.35}),Qt({f:i*4.02,g:.035,d:.3,wet:.35}),bt({f:4200,q:5,g:.03,d:.02,wet:.1})},bell(i){for(let t=0;t<4;t++){let e=t*.17,n=.2/(1+t*.6);Qt({f:i,g:n,d:1.7,t:e,wet:.6}),Qt({f:i*2.01,g:n*.3,d:.8,t:e,wet:.6}),Qt({f:i*2.98,g:n*.12,d:.35,t:e,wet:.6})}},slip(){bt({f:3200,q:.6,g:.16,a:.25,d:.2,wet:.4}),bt({f:240,q:1,g:.22,d:.08,t:.9,wet:.8}),bt({f:230,q:1,g:.16,d:.08,t:1.6,wet:.8})},house(){for(let i of[0,.9])for(let t=0;t<14;t++)Qt({f:1420,g:.05,d:.05,t:i+t*.046,wet:.4}),Qt({f:1780,g:.04,d:.05,t:i+t*.046,wet:.4})},knock(i){let t=[95,140,205][i];if(bt({f:900,q:1,g:.25,d:.02,wet:.2}),Qt({f:t,to:t*.86,type:"triangle",g:.6,d:[.75,.28,.07][i],wet:[1.3,.5,.1][i]}),Qt({f:t*2.7,g:.1,d:[.4,.14,.04][i],wet:[1,.4,.1][i]}),i===1)for(let e=0;e<3;e++)bt({f:520+e*90,q:3,g:.09,a:.06,d:.14,t:.16+e*.16,wet:.5})},water(i){bt({f:i?420:900,to:i?1100:260,q:.6,g:.34,a:.5,d:1.3,wet:.6}),bt({f:2600,q:.5,g:.07,a:.4,d:1.2,wet:.5})},ratchet(){for(let i=0;i<9;i++)bt({f:1500,q:5,g:.3,d:.02,t:i*.13,wet:.5});bt({f:230,q:2,g:.2,a:.3,d:.9,wet:.8})},glass(){Qt({f:2093,g:.2,d:2.2,wet:.7}),Qt({f:5650,g:.06,d:1.1,wet:.7}),bt({f:6e3,q:3,g:.1,d:.02})},gold(){Qt({f:520,g:.16,d:.16,wet:.3}),Qt({f:1370,g:.07,d:.1,wet:.3}),bt({f:600,q:1,g:.3,d:.05})},limp(i=.5){bt({f:210,q:1,g:.7*i,d:.08,wet:1}),bt({f:150,q:1,g:1*i,d:.13,t:.62,wet:1}),bt({f:1100,q:1,g:.12*i,a:.16,d:.16,t:.36,wet:.8})},breath(){bt({f:1500,to:2400,q:.7,g:.12,a:.4,d:.12,wet:.05})},gasp(){bt({f:1900,to:900,q:.7,g:.3,a:.05,d:.5,wet:.1})},reel(){Rt.reelOff();let i=()=>{for(let t=0;t<8;t++)bt({f:2300,q:2.5,g:.05,d:.014,t:t*.0625,wet:.08})};i(),of=setInterval(i,500)},reelOff(){clearInterval(of)},reelShort(){for(let i=0;i<22;i++)bt({f:2300,q:2.5,g:.08,d:.014,t:i*.0625,wet:.08})},murmur(i=2,t=1){if(!It)return;let e=It.currentTime,n=It.createOscillator();n.type="sawtooth",n.frequency.value=105*t;let s=It.createBiquadFilter();s.type="bandpass",s.frequency.value=700,s.Q.value=2.2;let r=It.createBiquadFilter();r.type="highpass",r.frequency.value=380;let a=It.createGain();a.gain.value=0;for(let o=0;o<i;o+=.13+Math.random()*.09)n.frequency.setTargetAtTime((92+Math.random()*34)*t,e+o,.04),s.frequency.setTargetAtTime(420+Math.random()*1300,e+o,.03),a.gain.setTargetAtTime(Math.random()<.16?0:.1+Math.random()*.08,e+o,.025);a.gain.setTargetAtTime(0,e+i,.05),n.connect(s),s.connect(r),r.connect(a),a.connect(Pn),n.start(),n.stop(e+i+.4)}};function an(i,{f:t,type:e="lowpass",g:n,q:s=.7,lfo:r=.07}){if(Qs[i]||!It)return;let a=It.createBufferSource();a.buffer=_h,a.loop=!0;let o=It.createBiquadFilter();o.type=e,o.frequency.value=t,o.Q.value=s;let l=It.createGain();l.gain.value=0,l.gain.setTargetAtTime(n,It.currentTime,1.2);let c=It.createOscillator(),u=It.createGain();c.frequency.value=r,u.gain.value=n*.35,c.connect(u),u.connect(l.gain),c.start(),a.connect(o),o.connect(l),l.connect(Pn),a.start(),Qs[i]={s:a,v:l,l:c}}function ul(i,t,e){if(Qs[i]||!It)return;let n=It.createGain();n.gain.value=0,n.gain.setTargetAtTime(e,It.currentTime,.6);let s=[1,2,3].map(r=>{let a=It.createOscillator();a.frequency.value=t*r;let o=It.createGain();return o.gain.value=1/(r*r),a.connect(o),o.connect(n),a.start(),a});n.connect(Pn),Qs[i]={s:{stop:r=>s.forEach(a=>a.stop(r))},v:n}}var Tv=i=>{let t=Qs[i];if(t){delete Qs[i],t.v.gain.cancelScheduledValues(It.currentTime),t.v.gain.setTargetAtTime(0,It.currentTime,.35);try{t.s.stop(It.currentTime+2),t.l&&t.l.stop(It.currentTime+2)}catch{}}},Ai;function uf(i){if(It){if(clearInterval(Ai),["tun","air","hum","roll","clack","rain","gut","buzz"].forEach(t=>{({below:["tun","air"],lit:["tun","air","hum"],above:["air","hum"],film:["roll","air"],rain:["rain","gut"],stairs:["tun","air"],work:["air","buzz"],hall:["air","tun"],lodge:["air","hum"],room9:["air","gut"],dining:["air","gut"],off:[]}[i]||[]).includes(t)||Tv(t)}),(i==="below"||i==="lit")&&(an("tun",{f:95,g:.34}),an("air",{f:420,type:"bandpass",g:.03,lfo:.05}),i==="lit"&&ul("hum",100,.012),Ai=setInterval(()=>{Math.random()<.4&&Qt({f:1500+Math.random()*900,to:700,g:.05,d:.07,wet:1.6})},1700)),i==="rain"&&(an("rain",{f:5600,type:"bandpass",q:.4,g:.13,lfo:.11}),an("gut",{f:700,type:"bandpass",g:.05,lfo:.3})),i==="stairs"){an("tun",{f:95,g:.3}),an("air",{f:420,type:"bandpass",g:.03});let t=0;Ai=setInterval(()=>{bt({f:230,q:1,g:.35,d:.07,wet:.9}),bt({f:2400,q:1,g:.05,d:.05,t:.02,wet:.8}),++t>16&&clearInterval(Ai)},620)}if(i==="work"&&(an("air",{f:260,type:"bandpass",g:.03}),ul("buzz",50,.012)),i==="hall"&&(an("air",{f:240,type:"bandpass",g:.03}),an("tun",{f:80,g:.12}),Ai=setInterval(()=>{bt({f:1500,q:9,g:.05,d:.02,wet:.5})},1e3)),i==="lodge"){an("air",{f:260,type:"bandpass",g:.03}),ul("hum",50,.01);let t=0;Ai=setInterval(()=>bt({f:++t%2?1900:1500,q:9,g:.05,d:.015,wet:.2}),500)}if((i==="room9"||i==="dining")&&(an("air",{f:240,type:"bandpass",g:.025}),an("gut",{f:650,type:"bandpass",g:.035,lfo:.3}),i==="room9"&&(Ai=setInterval(()=>{Math.random()<.5&&bt({f:1300+Math.random()*2200,q:3,g:.07,d:.02,wet:.2})},420))),i==="above"&&(an("air",{f:300,type:"bandpass",g:.035}),ul("hum",50,.014)),i==="film"){an("roll",{f:130,g:.8,lfo:2.4}),an("air",{f:900,type:"bandpass",g:.05});let t=0;Ai=setInterval(()=>{for(let e of[0,.13])bt({f:260,q:1.4,g:.4,d:.07,t:e,wet:.6});++t>13&&clearInterval(Ai)},620)}}}var mh={},js=null,fl=i=>i.forEach(t=>mh[t]||=fetch("voice/"+t+".mp3").then(e=>{if(!e.ok)throw e.status;return e.arrayBuffer()}).then(e=>new Promise((n,s)=>It.decodeAudioData(e,n,s))).catch(()=>(delete mh[t],null))),tr=()=>{if(js){let i=js;js=null;try{i.stop()}catch{}}};async function ps(i,{phone:t=!0,secs:e=3}={}){if(tr(),!It)return new Promise(o=>setTimeout(o,e*1e3));fl([i]);let n=await mh[i];if(!n)return Rt.murmur(e),new Promise(o=>setTimeout(o,e*1e3));let s=It.createBufferSource();s.buffer=n;let r=It.createGain();r.gain.value=t?1.5:1.1;let a=s;if(t){let o=It.createBiquadFilter();o.type="highpass",o.frequency.value=330;let l=It.createBiquadFilter();l.type="lowpass",l.frequency.value=3100;let c=It.createBiquadFilter();c.type="peaking",c.frequency.value=1500,c.gain.value=5,a.connect(o),o.connect(l),l.connect(c),a=c}else{let o=It.createGain();o.gain.value=.25,s.connect(o),o.connect(Ks)}return a.connect(r),r.connect(Pn),js=s,s.start(),new Promise(o=>{s.onended=()=>{js===s&&(js=null),o()},setTimeout(o,n.duration*1e3+700)})}var lf,pl=i=>{if(clearInterval(lf),!i||!It)return;let t=()=>{for(let[e,n]of[[0,784],[.14,988],[.28,1175],[.42,988],[.62,784],[.76,988],[.9,1175]])Qt({f:n,type:"triangle",g:.1,d:.13,t:e,wet:.05});navigator.vibrate?.([400,200,400])};t(),lf=setInterval(t,2300)};Ee();var df={n:"Imogen Vale",a:"i.vale@regalia-office.example",c:"#7a4b2e"},vh={n:"Hester Garrow",a:"h.garrow@moathouse.example",c:"#3f6a74"},ff='<p class="sig">Imogen Vale<br>Formerly of the Regalia Office</p>',yh='<p class="sig">H. Garrow<br>The Moat House</p>',mf=225,ms={below:[{id:"b0",from:{n:"The Evening Ledger",a:"diary@evening-ledger.example",c:"#7c1f1c"},subject:"Eight days to go",time:"Fri",old:1,html:'<div class="news"><h3>The Evening Ledger</h3><p class="kick">CORONATION COUNTDOWN</p><h4>Crown "in perfect order", says Palace</h4><p>The Press Secretary, the Hon. Rupert Quill, was asked yesterday whether the crown had been cleaned in time. He said that it had never looked better.</p><p>He was asked whether he had seen it himself. He said that he had a train to catch.</p></div>'},{id:"b1",from:df,subject:"Under the house",html:`<p>You're in the undercroft. The boats used to come in there, before there was a road.</p><p>The door in the arch has no lock. It floats. It lifts when the moat is <b>at the right height</b>, and not before.</p><p>There are two wheels, and a stone post with faces cut into it. The study has the moat keeper's book. I never learned the trick of it, because somebody always did it for me.</p>${ff}`},{id:"b2",on:"lie",after:9,until:"cask",keep:1,from:df,subject:"Twelve casks",html:`<p>You've found my mistake. Good.</p><p>One of the casks in the cellar isn't a cask. Don't ask me which, because she moved the numbers about after I left.</p><p>Knock on them, and <b>tell the study what you hear</b>. An empty one rings. A full one thuds. The cellar book ought to say the same as your ears do. If it doesn't, that's your door.</p>${ff}`}],above:[{id:"a0",from:{n:"Household Press Office",a:"press@household.example",c:"#14343d"},subject:"Good luck",time:"Fri",old:1,html:'<p>To all staff.</p><p>Should anybody telephone about a house with a moat, we have never heard of it.</p><p class="sig">The Hon. Rupert Quill<br>Press Secretary to the Household</p>'},{id:"a1",from:vh,subject:"House rules",html:`<p>I am upstairs with a shotgun. You may use the study.</p><p>The moat keeper's book is on the desk. My father wrote it, so it is clear and rude.</p><p>The gallery door bolts itself. The bolt is on the same chain as the boat door, so when one goes up the other slides back. Don't force it.</p><p>Four across, seven letters: "False, but well made." If you get it, shout.</p>${yh}`},{id:"a2",on:"water",after:14,until:"lie",keep:1,from:vh,subject:"The family",html:`<p>So you have got the water up. Well done.</p><p>You will find six of us in the gallery. The Vale girl had one of the frames down for a month. She said that she was cleaning it.</p><p>The <b>brasses</b> are down by the water, where nobody can get at them with a paintbrush.</p>${yh}`},{id:"a3",on:"crown",after:5,until:"hunt",from:vh,subject:"Motor car",html:`<p>There is a motor car in the lane with its lamps off. I don't know anybody who does that.</p><p>Look out of the study window.</p>${yh}`}]},Ev=(i,t)=>`<table><tr>${i.map(e=>`<th>${e}</th>`).join("")}</tr>${t.map(e=>`<tr>${e.map(n=>`<td>${n}</td>`).join("")}</tr>`).join("")}</table>`,pf="<h2>What we know</h2><p><b>The crown in the Tower is glass.</b> Imogen Vale made it. She believed that it was for a shop window.</p><p><b>Lady Cressida Ashcombe paid for it all</b>: the copy, the open gate, and the silence of the Hon. Rupert Quill.</p><p><b>She also rented a cellar</b>, three years in advance, at the Moat House. The rent ran out in June. Imogen used to work there.</p>",$i={brief_b:{t:"What we know",k:"paper serif",h:pf+"<p><b>I'm under the house.</b> The other half of us is in the study, with the books. We can't see what the other one sees, so we have to say it.</p>"},brief_a:{t:"What we know",k:"paper serif",h:pf+"<p><b>I'm in the study.</b> The other half of us is under the house, below the water line. We can't see what the other one sees, so we have to say it.</p>"},keeper:{t:"The moat keeper's book",k:"paper type",h:'<h2>Of the two wheels</h2><p>The <b>heron</b> lets the water in. The <b>pike</b> lets it out. They are not the same size and never have been, so a turn of one will not undo a turn of the other.</p><p>The pike will not run on a low moat. It sucks air and sulks.</p><p>If you take it <b>over the top</b>, the whole lot goes out through the drain and you may begin again, wetter.</p><h2>Of the boat door</h2><p>It is oak on cork. It lifts when the water stands at <b>the chin of the one who keeps his mouth shut</b>.</p><p class="hand">The mason put his five best friends on that post. Only one of them could keep a secret. R.G.</p>'},house:{t:"Notes for paying guests",k:"paper type",h:"<h2>The Moat House</h2><p>Breakfast is at eight. Dinner is at eight. There is nothing in between.</p><p>Each room has a bell. The pushes are on the plan in the study. Ring for a room, and somebody will go and see what is wanted. There is no longer a somebody.</p><p>The <b>gate key</b> hangs in the <b>kitchen</b>, behind the door. The <b>winch for the bridge</b> is in the <b>porch</b>.</p><p>Guests are asked not to feed the eel.</p>"},cellar:{t:"Cellar book",k:"paper type",h:`<h2>Twelve casks</h2>${Ev(["When","What"],[["1951","All twelve laid down, full."],["1953, christening","2, 3 and 5 drunk dry."],["1955","3 filled again."],["1960, the flood","7 burst a stave. Empty."],["1962, a wedding","1 and 11 drunk down to half. 3 drunk dry, again."],["1966, the World Cup","8 drunk dry. 6 broached, and found to be vinegar. Bunged up again, full."],["1971, a funeral","10 drunk down to half, in silence."],["Since then","Nobody left to drink with."]])}<p class="hand">If a number isn't mentioned, nobody has touched it. H.G.</p>`},slidebox:{t:"Lid of a slide box",k:"paper serif",h:`<h2>The tunnels, in six glasses</h2><p>Each glass has a small mark cut in the corner.</p><p>No one glass is any use. <b>Lay three together</b> in the lantern and the map is whole. Which three depends on the way you go in, and the way in will tell you, because the marks are carved above it.</p><p class="hand">A tunnel with waves across it is drowned. Don't be clever. I.V.</p>`},letter:{t:"Letter on the desk",k:"paper serif",h:`<h2>To whoever finds them</h2><p>I expect that you are the police, or Rupert. If you're Rupert, do shut the door.</p><p>I had the crown copied because he meant to sell it. He had a buyer, a man with a yacht, and he had the Keeper in his pocket. I couldn't prove a word of it. So I let him think that <b>he had been sold a copy too</b>, and I hid the real one behind a row of them.</p><p>He has been looking for three years. He can't tell which is which either. It's the only thing that has ever made me laugh at a dinner.</p><p>I always meant to put it back.</p><p class="sig">Cressida Ashcombe</p>`},jewel:{t:"Jewel House ledger",k:"paper type",h:`<h2>The crown: stones in the band</h2><p>Begin at the <b>great sapphire</b> at the front. Go round to the <b>left</b>, as you look at it.</p><p>Topaz, yellow.<br>Sapphire, blue.<br>Ruby, red.<br>Amethyst, purple.<br>Emerald, green.<br>Diamond, white.<br>Sapphire, blue.<br>Emerald, green, and you are home.</p><h2>Condition</h2><p><b>1937.</b> Dropped on the abbey steps by a bishop. <b>Two things</b> were never put right. See the newsreel.</p><p class="hand">He said that it was the step's fault.</p>`},news:{t:"Newsreel, 1953",k:"pic dark reel3",h:'<video src="img/c3news.mp4" controls loop muted playsinline autoplay preload="auto" aria-label="Black and white film of the crown on a cushion. It is held still from the front, and then turned slowly all the way round."></video><p>The crown, as it left the abbey. Look at the top. Then count the pearls on the points as it turns.</p>'}},gf={above:[{id:"cellar",on:"lie",after:10,until:"cask",keep:1},{id:"slidebox",on:"cask",after:4,until:"route",keep:1},{id:"jewel",on:"route",after:12,until:"crown",keep:1},{id:"news",on:"route",after:24,until:"crown",keep:1}],below:[]},_f={dark:"Raise the moat until the boat door floats. One of us has the wheels. The other has the book.",water:"One of the six portraits in the gallery is telling a lie. The brasses under the house are not.",lie:"Knock on the twelve casks, and find the one that disagrees with the cellar book.",cask:"Find the way through the tunnels. The lantern in the study has the map.",route:"Five crowns. Four are wrong in one way each. Find the one that is real.",crown:"Somebody is outside. Look out of the study window.",hunt:"Get the key from the kitchen, and let down the bridge from the porch.",clear:"Decide what to do with it."},xf={below:{dark:["Turn each wheel once and watch the post. Tell the study how far it moved.","There are five faces on the post. Describe their mouths.","The heron is worth five notches up and the pike is worth three down. You need to stop at the fourth face from the bottom."],water:["Read all six brasses to the gallery.","A brass says what was true. A portrait has a date on it. Compare the two.","Follow the green ring, and ask who could have been wearing it, and when."],lie:["The cellar is through the arch.","Knock on every cask and say what you hear: it rings, it sloshes, or it thuds.","Ask the study what each number ought to be, one at a time, and listen for the one that is wrong."],cask:["Look at the three marks over the tunnel and tell the study.","At every junction, say what is carved above the middle arch before you move.","You are going in facing north. The study has to turn the map in their head as you turn."],route:["Drag a crown to turn it all the way round.","Three things can be wrong: the order of the stones, the cross on top, and the pearls.","Ask the study which way the cross leans, and where a pearl is missing."],crown:["The study needs to look out of the window."],hunt:["Tell the study which room you are in, every time you move.","Ask for a bell at the far end of the house before you go through a door.","Key first, then the porch. Both take a few seconds, so get the men away before you start."],clear:["You both have to choose the same thing. Talk about it."]},above:{dark:["The book on the desk tells you what each wheel does and where the water should stop.","Ask what the faces on the post are doing with their mouths.","Ask how many notches each wheel moves the water, then work out the turns together. The pike needs at least three notches to run."],water:["The bolt on the gallery door has slid back. It is the door to the left of the telephone.","Each portrait has a date on its plate. Ask for the brasses to be read out.","Look for the green ring. The brasses say who lost it, and when it was found."],lie:["The cellar book has come under the door.","Work out what is in every cask today. The last entry for a number is the one that counts.","Ask what number nine sounds like."],cask:["The magic lantern is ready. You need to know which three glasses to use.","The marks are carved over the way in. Ask for them.","Start at the bottom of the map, facing up. Say left, right or ahead from the way they are facing, not from the way you are."],route:["The Jewel House ledger and a newsreel have come under the door.","Read the stones out, one at a time, starting to the left of the big sapphire.","On the newsreel, the cross leans to the left. As the crown turns, one point has an empty cup where its pearl should be."],crown:["Look out of the study window."],hunt:["You can see both men. Say where they are, out loud, all the time.","Ring a bell, and the nearest man goes to it. The bells take a while to settle before you can ring again.","Clear the kitchen first. Then pull everybody to the far corner and send them to the porch."],clear:["You both have to choose the same thing. Talk about it."]}},ml={above:[{id:"hes",on:"begin",after:18,until:"water",who:"Hester Garrow",sub:"House telephone",c:"#3f6a74",say:"h1",asks:[["We're friends of Imogen Vale.","h2a"],["We'll be gone by morning.","h2b"]],then:"h3",vm:["h1","h3"]},{id:"cross3",on:"lie",after:70,until:"route",who:"House telephone",sub:"A crossed line",c:"#2d3440",say:"n1",asks:[],vm:["n1"]},{id:"cress3",on:"route",after:55,until:"crown",who:"Private number",sub:"",c:"#5a2030",say:"c1",asks:[["You stole the crown.","c2a"],["Why did you stop paying?","c2b"]],then:"c3",vm:["c1","c3"]}],below:[{id:"imo3",on:"water",after:16,until:"lie",who:"Imogen",sub:"Mobile",c:"#7a4b2e",say:"i1",asks:[["What are we looking for?","i2a"],["Did you live here?","i2b"]],then:"i3",vm:["i1","i3"]},{id:"imo4",on:"route",after:14,until:"crown",who:"Imogen",sub:"Mobile",c:"#7a4b2e",say:"r1",asks:[["There are five.","r2a"],["Which one is real?","r2b"]],then:"r3",vm:["r1","r3"]}]},Xr={below:[{id:"t3",on:"cask",after:50,until:"route",who:"07700 900 142",msgs:["Cellars are so bad for the chest.","Do wrap up."],asks:[["Mr Quill. You should be in bed.","So should you. I shall be with you shortly."],["Wrong number.","It really isn't."]]}],above:[]},bh=[["ambrose","Ambrose Garrow",1598],["ursula","Ursula Garrow",1631],["hugh","Colonel Hugh Garrow",1662],["lettice","Lettice Garrow",1704],["tobias","The Rev. Tobias Garrow",1751],["augusta","Augusta Garrow",1823]],gl=["The boat stair","The buttery","The kitchen","The pantry","The great hall","The back stair","The porch","The gallery","The study"],Mh=[[0,1],[1,2],[0,3],[3,4],[1,4],[2,5],[4,5],[4,7],[5,8],[3,6],[7,8],[6,7]],Sh=[1,0,0,2,0,2,0,0,0,1,1,2],Ei={o1:3.34,o2:4.85,o3:3.32,o4:4.28,o5:4.59,o6:6.29,h1:5.98,h2a:4.82,h2b:2.02,h3:4.51,i1:5.75,i2a:4.66,i2b:3.57,i3:3.47,n1:12.35,r1:3.08,r2a:5.34,r2b:3.98,r3:8.2,c1:6.98,c2a:3.68,c2b:5.2,c3:4.95,q1:6.83,q2:2.46,g1:3.84,p1:2.93,p2:4.85,p3:5.98,s1:3.75,s2:4.98,s3:7.66},vf={o1:"You've been up all night for me, and I have one more thing to ask.",o2:"This is the Moat House. One old lady lives in it, and she does not like visitors.",o3:"One of you goes in below the water line, where the boats used to.",o4:"The other sits in the study, with every book that was ever written about the place.",o5:"There are six Garrows on the wall in the gallery. One of them is telling you a lie.",o6:"And at the very bottom there is a room that isn't on any plan. It has five crowns in it. I only made four.",h1:"Who's that in my study? Don't get up. I'm eighty one, I'm in bed, and I have a shotgun and a crossword.",h2a:"The girl who painted. She ate like a sparrow and she left things tidy. Go on, then.",h2b:"That's what the Roundheads said.",h3:"The moat keeper's book is on the desk. If you drown anybody, put the mop back.",i1:"You're through. Good. Look at the brasses on the wall by the steps. They are the only honest things in the house.",i2a:"A picture that can't be true. I painted it, and I put the mistake in on purpose.",i2b:"For eleven weeks. I have never been so cold, or so happy.",i3:"I always leave one mistake. It's how I know what's mine.",n1:"The Moat House. Of course. She rented a cellar from a woman who still uses candles. I can be there in twenty minutes. Be there in ten. And bring the box with the velvet in it.",r1:"You're in the room, then. Don't touch anything yet. Count them.",r2a:"Four are mine, and one isn't. I could have told you which, once. I don't trust my eyes any more.",r2b:"I shan't guess. I was in love, I was freezing, and it was three years ago.",r3:"Each of mine has one thing wrong with it, and never the same thing twice. So check everything. The real one has been dropped, and mended badly.",c1:"You'll have read my letter by now, or you soon will. They meant to sell it, you know. Rupert had found a man with a yacht.",c2a:"I kept the crown, darling. It's not at all the same thing.",c2b:"I left my husband in June. It turned out that my account had been his all along.",c3:"When you have it in your hands, ask yourselves who ought to know. I never could decide.",q1:"Good morning. I can see a light under the study door. I only want one small thing, and then everybody can go to bed.",q2:"Now, that was a floorboard.",g1:"Has everybody finished? Then somebody can put the kettle on.",p1:"You gave it to the papers. I thought that you might.",p2:"They have put my name on the front page, next to the word forger. I've had it framed.",p3:"In eight days she will wear the real one, and everybody will know what it nearly cost. Thank you. Both of you.",s1:"So it goes back, and nobody ever knows. I thought that you might.",s2:"Mr Thorne left one gate open for us, for old times' sake. It took four minutes.",s3:"When you watch it on the television, look at the cross. It leans a little to the left. You'll be the only two people in the country who know why."};Ee();var er=function(i,t){let s=i,r=qr[t],a=null,o=0,l=null,c=[],u={},d=function(h,x){o=s*4+17,a=(function(T){let w=new Array(T);for(let R=0;R<T;R+=1){w[R]=new Array(T);for(let D=0;D<T;D+=1)w[R][D]=null}return w})(o),f(0,0),f(o-7,0),f(0,o-7),b(),_(),m(h,x),s>=7&&p(h),l==null&&(l=E(s,r,c)),M(l,x)},f=function(h,x){for(let T=-1;T<=7;T+=1)if(!(h+T<=-1||o<=h+T))for(let w=-1;w<=7;w+=1)x+w<=-1||o<=x+w||(0<=T&&T<=6&&(w==0||w==6)||0<=w&&w<=6&&(T==0||T==6)||2<=T&&T<=4&&2<=w&&w<=4?a[h+T][x+w]=!0:a[h+T][x+w]=!1)},g=function(){let h=0,x=0;for(let T=0;T<8;T+=1){d(!0,T);let w=Ji.getLostPoint(u);(T==0||h>w)&&(h=w,x=T)}return x},_=function(){for(let h=8;h<o-8;h+=1)a[h][6]==null&&(a[h][6]=h%2==0);for(let h=8;h<o-8;h+=1)a[6][h]==null&&(a[6][h]=h%2==0)},b=function(){let h=Ji.getPatternPosition(s);for(let x=0;x<h.length;x+=1)for(let T=0;T<h.length;T+=1){let w=h[x],R=h[T];if(a[w][R]==null)for(let D=-2;D<=2;D+=1)for(let P=-2;P<=2;P+=1)D==-2||D==2||P==-2||P==2||D==0&&P==0?a[w+D][R+P]=!0:a[w+D][R+P]=!1}},p=function(h){let x=Ji.getBCHTypeNumber(s);for(let T=0;T<18;T+=1){let w=!h&&(x>>T&1)==1;a[Math.floor(T/3)][T%3+o-8-3]=w}for(let T=0;T<18;T+=1){let w=!h&&(x>>T&1)==1;a[T%3+o-8-3][Math.floor(T/3)]=w}},m=function(h,x){let T=r<<3|x,w=Ji.getBCHTypeInfo(T);for(let R=0;R<15;R+=1){let D=!h&&(w>>R&1)==1;R<6?a[R][8]=D:R<8?a[R+1][8]=D:a[o-15+R][8]=D}for(let R=0;R<15;R+=1){let D=!h&&(w>>R&1)==1;R<8?a[8][o-R-1]=D:R<9?a[8][15-R-1+1]=D:a[8][15-R-1]=D}a[o-8][8]=!h},M=function(h,x){let T=-1,w=o-1,R=7,D=0,P=Ji.getMaskFunction(x);for(let O=o-1;O>0;O-=2)for(O==6&&(O-=1);;){for(let B=0;B<2;B+=1)if(a[w][O-B]==null){let q=!1;D<h.length&&(q=(h[D]>>>R&1)==1),P(w,O-B)&&(q=!q),a[w][O-B]=q,R-=1,R==-1&&(D+=1,R=7)}if(w+=T,w<0||o<=w){w-=T,T=-T;break}}},I=function(h,x){let T=0,w=0,R=0,D=new Array(x.length),P=new Array(x.length);for(let U=0;U<x.length;U+=1){let $=x[U].dataCount,H=x[U].totalCount-$;w=Math.max(w,$),R=Math.max(R,H),D[U]=new Array($);for(let Vt=0;Vt<D[U].length;Vt+=1)D[U][Vt]=255&h.getBuffer()[Vt+T];T+=$;let Q=Ji.getErrorCorrectPolynomial(H),Mt=$r(D[U],Q.getLength()-1).mod(Q);P[U]=new Array(Q.getLength()-1);for(let Vt=0;Vt<P[U].length;Vt+=1){let K=Vt+Mt.getLength()-P[U].length;P[U][Vt]=K>=0?Mt.getAt(K):0}}let O=0;for(let U=0;U<x.length;U+=1)O+=x[U].totalCount;let B=new Array(O),q=0;for(let U=0;U<w;U+=1)for(let $=0;$<x.length;$+=1)U<D[$].length&&(B[q]=D[$][U],q+=1);for(let U=0;U<R;U+=1)for(let $=0;$<x.length;$+=1)U<P[$].length&&(B[q]=P[$][U],q+=1);return B},E=function(h,x,T){let w=yf.getRSBlocks(h,x),R=bf();for(let P=0;P<T.length;P+=1){let O=T[P];R.put(O.getMode(),4),R.put(O.getLength(),Ji.getLengthInBits(O.getMode(),h)),O.write(R)}let D=0;for(let P=0;P<w.length;P+=1)D+=w[P].dataCount;if(R.getLengthInBits()>D*8)throw"code length overflow. ("+R.getLengthInBits()+">"+D*8+")";for(R.getLengthInBits()+4<=D*8&&R.put(0,4);R.getLengthInBits()%8!=0;)R.putBit(!1);for(;!(R.getLengthInBits()>=D*8||(R.put(236,8),R.getLengthInBits()>=D*8));)R.put(17,8);return I(R,w)};u.addData=function(h,x){x=x||"Byte";let T=null;switch(x){case"Numeric":T=Rv(h);break;case"Alphanumeric":T=Cv(h);break;case"Byte":T=Iv(h);break;case"Kanji":T=Pv(h);break;default:throw"mode:"+x}c.push(T),l=null},u.isDark=function(h,x){if(h<0||o<=h||x<0||o<=x)throw h+","+x;return a[h][x]},u.getModuleCount=function(){return o},u.make=function(){if(s<1){let h=1;for(;h<40;h++){let x=yf.getRSBlocks(h,r),T=bf();for(let R=0;R<c.length;R++){let D=c[R];T.put(D.getMode(),4),T.put(D.getLength(),Ji.getLengthInBits(D.getMode(),h)),D.write(T)}let w=0;for(let R=0;R<x.length;R++)w+=x[R].dataCount;if(T.getLengthInBits()<=w*8)break}s=h}d(!1,g())},u.createTableTag=function(h,x){h=h||2,x=typeof x>"u"?h*4:x;let T="";T+='<table style="',T+=" border-width: 0px; border-style: none;",T+=" border-collapse: collapse;",T+=" padding: 0px; margin: "+x+"px;",T+='">',T+="<tbody>";for(let w=0;w<u.getModuleCount();w+=1){T+="<tr>";for(let R=0;R<u.getModuleCount();R+=1)T+='<td style="',T+=" border-width: 0px; border-style: none;",T+=" border-collapse: collapse;",T+=" padding: 0px; margin: 0px;",T+=" width: "+h+"px;",T+=" height: "+h+"px;",T+=" background-color: ",T+=u.isDark(w,R)?"#000000":"#ffffff",T+=";",T+='"/>';T+="</tr>"}return T+="</tbody>",T+="</table>",T},u.createSvgTag=function(h,x,T,w){let R={};typeof arguments[0]=="object"&&(R=arguments[0],h=R.cellSize,x=R.margin,T=R.alt,w=R.title),h=h||2,x=typeof x>"u"?h*4:x,T=typeof T=="string"?{text:T}:T||{},T.text=T.text||null,T.id=T.text?T.id||"qrcode-description":null,w=typeof w=="string"?{text:w}:w||{},w.text=w.text||null,w.id=w.text?w.id||"qrcode-title":null;let D=u.getModuleCount()*h+x*2,P,O,B,q,U="",$;for($="l"+h+",0 0,"+h+" -"+h+",0 0,-"+h+"z ",U+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',U+=R.scalable?"":' width="'+D+'px" height="'+D+'px"',U+=' viewBox="0 0 '+D+" "+D+'" ',U+=' preserveAspectRatio="xMinYMin meet"',U+=w.text||T.text?' role="img" aria-labelledby="'+C([w.id,T.id].join(" ").trim())+'"':"",U+=">",U+=w.text?'<title id="'+C(w.id)+'">'+C(w.text)+"</title>":"",U+=T.text?'<description id="'+C(T.id)+'">'+C(T.text)+"</description>":"",U+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',U+='<path d="',B=0;B<u.getModuleCount();B+=1)for(q=B*h+x,P=0;P<u.getModuleCount();P+=1)u.isDark(B,P)&&(O=P*h+x,U+="M"+O+","+q+$);return U+='" stroke="transparent" fill="black"/>',U+="</svg>",U},u.createDataURL=function(h,x){h=h||2,x=typeof x>"u"?h*4:x;let T=u.getModuleCount()*h+x*2,w=x,R=T-x;return Uv(T,T,function(D,P){if(w<=D&&D<R&&w<=P&&P<R){let O=Math.floor((D-w)/h),B=Math.floor((P-w)/h);return u.isDark(B,O)?0:1}else return 1})},u.createImgTag=function(h,x,T){h=h||2,x=typeof x>"u"?h*4:x;let w=u.getModuleCount()*h+x*2,R="";return R+="<img",R+=' src="',R+=u.createDataURL(h,x),R+='"',R+=' width="',R+=w,R+='"',R+=' height="',R+=w,R+='"',T&&(R+=' alt="',R+=C(T),R+='"'),R+="/>",R};let C=function(h){let x="";for(let T=0;T<h.length;T+=1){let w=h.charAt(T);switch(w){case"<":x+="&lt;";break;case">":x+="&gt;";break;case"&":x+="&amp;";break;case'"':x+="&quot;";break;default:x+=w;break}}return x},S=function(h){h=typeof h>"u"?2:h;let T=u.getModuleCount()*1+h*2,w=h,R=T-h,D,P,O,B,q,U={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},$={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},H="";for(D=0;D<T;D+=2){for(O=Math.floor((D-w)/1),B=Math.floor((D+1-w)/1),P=0;P<T;P+=1)q="\u2588",w<=P&&P<R&&w<=D&&D<R&&u.isDark(O,Math.floor((P-w)/1))&&(q=" "),w<=P&&P<R&&w<=D+1&&D+1<R&&u.isDark(B,Math.floor((P-w)/1))?q+=" ":q+="\u2588",H+=h<1&&D+1>=R?$[q]:U[q];H+=`
`}return T%2&&h>0?H.substring(0,H.length-T-1)+Array(T+1).join("\u2580"):H.substring(0,H.length-1)};return u.createASCII=function(h,x){if(h=h||1,h<2)return S(x);h-=1,x=typeof x>"u"?h*2:x;let T=u.getModuleCount()*h+x*2,w=x,R=T-x,D,P,O,B,q=Array(h+1).join("\u2588\u2588"),U=Array(h+1).join("  "),$="",H="";for(D=0;D<T;D+=1){for(O=Math.floor((D-w)/h),H="",P=0;P<T;P+=1)B=1,w<=P&&P<R&&w<=D&&D<R&&u.isDark(O,Math.floor((P-w)/h))&&(B=0),H+=B?q:U;for(O=0;O<h;O+=1)$+=H+`
`}return $.substring(0,$.length-1)},u.renderTo2dContext=function(h,x){x=x||2;let T=u.getModuleCount();for(let w=0;w<T;w++)for(let R=0;R<T;R++)h.fillStyle=u.isDark(w,R)?"black":"white",h.fillRect(R*x,w*x,x,x)},u};er.stringToBytes=function(i){let t=[];for(let e=0;e<i.length;e+=1){let n=i.charCodeAt(e);t.push(n&255)}return t};er.createStringToBytes=function(i,t){let e=(function(){let s=Dv(i),r=function(){let l=s.read();if(l==-1)throw"eof";return l},a=0,o={};for(;;){let l=s.read();if(l==-1)break;let c=r(),u=r(),d=r(),f=String.fromCharCode(l<<8|c),g=u<<8|d;o[f]=g,a+=1}if(a!=t)throw a+" != "+t;return o})(),n=63;return function(s){let r=[];for(let a=0;a<s.length;a+=1){let o=s.charCodeAt(a);if(o<128)r.push(o);else{let l=e[s.charAt(a)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(n)}}return r}};var tn={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},qr={L:1,M:0,Q:3,H:2},Yi={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},Ji=(function(){let i=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,n=21522,s={},r=function(a){let o=0;for(;a!=0;)o+=1,a>>>=1;return o};return s.getBCHTypeInfo=function(a){let o=a<<10;for(;r(o)-r(t)>=0;)o^=t<<r(o)-r(t);return(a<<10|o)^n},s.getBCHTypeNumber=function(a){let o=a<<12;for(;r(o)-r(e)>=0;)o^=e<<r(o)-r(e);return a<<12|o},s.getPatternPosition=function(a){return i[a-1]},s.getMaskFunction=function(a){switch(a){case Yi.PATTERN000:return function(o,l){return(o+l)%2==0};case Yi.PATTERN001:return function(o,l){return o%2==0};case Yi.PATTERN010:return function(o,l){return l%3==0};case Yi.PATTERN011:return function(o,l){return(o+l)%3==0};case Yi.PATTERN100:return function(o,l){return(Math.floor(o/2)+Math.floor(l/3))%2==0};case Yi.PATTERN101:return function(o,l){return o*l%2+o*l%3==0};case Yi.PATTERN110:return function(o,l){return(o*l%2+o*l%3)%2==0};case Yi.PATTERN111:return function(o,l){return(o*l%3+(o+l)%2)%2==0};default:throw"bad maskPattern:"+a}},s.getErrorCorrectPolynomial=function(a){let o=$r([1],0);for(let l=0;l<a;l+=1)o=o.multiply($r([1,Zi.gexp(l)],0));return o},s.getLengthInBits=function(a,o){if(1<=o&&o<10)switch(a){case tn.MODE_NUMBER:return 10;case tn.MODE_ALPHA_NUM:return 9;case tn.MODE_8BIT_BYTE:return 8;case tn.MODE_KANJI:return 8;default:throw"mode:"+a}else if(o<27)switch(a){case tn.MODE_NUMBER:return 12;case tn.MODE_ALPHA_NUM:return 11;case tn.MODE_8BIT_BYTE:return 16;case tn.MODE_KANJI:return 10;default:throw"mode:"+a}else if(o<41)switch(a){case tn.MODE_NUMBER:return 14;case tn.MODE_ALPHA_NUM:return 13;case tn.MODE_8BIT_BYTE:return 16;case tn.MODE_KANJI:return 12;default:throw"mode:"+a}else throw"type:"+o},s.getLostPoint=function(a){let o=a.getModuleCount(),l=0;for(let d=0;d<o;d+=1)for(let f=0;f<o;f+=1){let g=0,_=a.isDark(d,f);for(let b=-1;b<=1;b+=1)if(!(d+b<0||o<=d+b))for(let p=-1;p<=1;p+=1)f+p<0||o<=f+p||b==0&&p==0||_==a.isDark(d+b,f+p)&&(g+=1);g>5&&(l+=3+g-5)}for(let d=0;d<o-1;d+=1)for(let f=0;f<o-1;f+=1){let g=0;a.isDark(d,f)&&(g+=1),a.isDark(d+1,f)&&(g+=1),a.isDark(d,f+1)&&(g+=1),a.isDark(d+1,f+1)&&(g+=1),(g==0||g==4)&&(l+=3)}for(let d=0;d<o;d+=1)for(let f=0;f<o-6;f+=1)a.isDark(d,f)&&!a.isDark(d,f+1)&&a.isDark(d,f+2)&&a.isDark(d,f+3)&&a.isDark(d,f+4)&&!a.isDark(d,f+5)&&a.isDark(d,f+6)&&(l+=40);for(let d=0;d<o;d+=1)for(let f=0;f<o-6;f+=1)a.isDark(f,d)&&!a.isDark(f+1,d)&&a.isDark(f+2,d)&&a.isDark(f+3,d)&&a.isDark(f+4,d)&&!a.isDark(f+5,d)&&a.isDark(f+6,d)&&(l+=40);let c=0;for(let d=0;d<o;d+=1)for(let f=0;f<o;f+=1)a.isDark(f,d)&&(c+=1);let u=Math.abs(100*c/o/o-50)/5;return l+=u*10,l},s})(),Zi=(function(){let i=new Array(256),t=new Array(256);for(let n=0;n<8;n+=1)i[n]=1<<n;for(let n=8;n<256;n+=1)i[n]=i[n-4]^i[n-5]^i[n-6]^i[n-8];for(let n=0;n<255;n+=1)t[i[n]]=n;let e={};return e.glog=function(n){if(n<1)throw"glog("+n+")";return t[n]},e.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return i[n]},e})(),$r=function(i,t){if(typeof i.length>"u")throw i.length+"/"+t;let e=(function(){let s=0;for(;s<i.length&&i[s]==0;)s+=1;let r=new Array(i.length-s+t);for(let a=0;a<i.length-s;a+=1)r[a]=i[a+s];return r})(),n={};return n.getAt=function(s){return e[s]},n.getLength=function(){return e.length},n.multiply=function(s){let r=new Array(n.getLength()+s.getLength()-1);for(let a=0;a<n.getLength();a+=1)for(let o=0;o<s.getLength();o+=1)r[a+o]^=Zi.gexp(Zi.glog(n.getAt(a))+Zi.glog(s.getAt(o)));return $r(r,0)},n.mod=function(s){if(n.getLength()-s.getLength()<0)return n;let r=Zi.glog(n.getAt(0))-Zi.glog(s.getAt(0)),a=new Array(n.getLength());for(let o=0;o<n.getLength();o+=1)a[o]=n.getAt(o);for(let o=0;o<s.getLength();o+=1)a[o]^=Zi.gexp(Zi.glog(s.getAt(o))+r);return $r(a,0).mod(s)},n},yf=(function(){let i=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(s,r){let a={};return a.totalCount=s,a.dataCount=r,a},e={},n=function(s,r){switch(r){case qr.L:return i[(s-1)*4+0];case qr.M:return i[(s-1)*4+1];case qr.Q:return i[(s-1)*4+2];case qr.H:return i[(s-1)*4+3];default:return}};return e.getRSBlocks=function(s,r){let a=n(s,r);if(typeof a>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let o=a.length/3,l=[];for(let c=0;c<o;c+=1){let u=a[c*3+0],d=a[c*3+1],f=a[c*3+2];for(let g=0;g<u;g+=1)l.push(t(d,f))}return l},e})(),bf=function(){let i=[],t=0,e={};return e.getBuffer=function(){return i},e.getAt=function(n){let s=Math.floor(n/8);return(i[s]>>>7-n%8&1)==1},e.put=function(n,s){for(let r=0;r<s;r+=1)e.putBit((n>>>s-r-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(n){let s=Math.floor(t/8);i.length<=s&&i.push(0),n&&(i[s]|=128>>>t%8),t+=1},e},Rv=function(i){let t=tn.MODE_NUMBER,e=i,n={};n.getMode=function(){return t},n.getLength=function(a){return e.length},n.write=function(a){let o=e,l=0;for(;l+2<o.length;)a.put(s(o.substring(l,l+3)),10),l+=3;l<o.length&&(o.length-l==1?a.put(s(o.substring(l,l+1)),4):o.length-l==2&&a.put(s(o.substring(l,l+2)),7))};let s=function(a){let o=0;for(let l=0;l<a.length;l+=1)o=o*10+r(a.charAt(l));return o},r=function(a){if("0"<=a&&a<="9")return a.charCodeAt(0)-48;throw"illegal char :"+a};return n},Cv=function(i){let t=tn.MODE_ALPHA_NUM,e=i,n={};n.getMode=function(){return t},n.getLength=function(r){return e.length},n.write=function(r){let a=e,o=0;for(;o+1<a.length;)r.put(s(a.charAt(o))*45+s(a.charAt(o+1)),11),o+=2;o<a.length&&r.put(s(a.charAt(o)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return n},Iv=function(i){let t=tn.MODE_8BIT_BYTE,e=i,n=er.stringToBytes(i),s={};return s.getMode=function(){return t},s.getLength=function(r){return n.length},s.write=function(r){for(let a=0;a<n.length;a+=1)r.put(n[a],8)},s},Pv=function(i){let t=tn.MODE_KANJI,e=i,n=er.stringToBytes;(function(a,o){let l=n(a);if(l.length!=2||(l[0]<<8|l[1])!=o)throw"sjis not supported."})("\u53CB",38726);let s=n(i),r={};return r.getMode=function(){return t},r.getLength=function(a){return~~(s.length/2)},r.write=function(a){let o=s,l=0;for(;l+1<o.length;){let c=(255&o[l])<<8|255&o[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),a.put(c,13),l+=2}if(l<o.length)throw"illegal char at "+(l+1)},r},Mf=function(){let i=[],t={};return t.writeByte=function(e){i.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,n,s){n=n||0,s=s||e.length;for(let r=0;r<s;r+=1)t.writeByte(e[r+n])},t.writeString=function(e){for(let n=0;n<e.length;n+=1)t.writeByte(e.charCodeAt(n))},t.toByteArray=function(){return i},t.toString=function(){let e="";e+="[";for(let n=0;n<i.length;n+=1)n>0&&(e+=","),e+=i[n];return e+="]",e},t},Lv=function(){let i=0,t=0,e=0,n="",s={},r=function(o){n+=String.fromCharCode(a(o&63))},a=function(o){if(o<0)throw"n:"+o;if(o<26)return 65+o;if(o<52)return 97+(o-26);if(o<62)return 48+(o-52);if(o==62)return 43;if(o==63)return 47;throw"n:"+o};return s.writeByte=function(o){for(i=i<<8|o&255,t+=8,e+=1;t>=6;)r(i>>>t-6),t-=6},s.flush=function(){if(t>0&&(r(i<<6-t),i=0,t=0),e%3!=0){let o=3-e%3;for(let l=0;l<o;l+=1)n+="="}},s.toString=function(){return n},s},Dv=function(i){let t=i,e=0,n=0,s=0,r={};r.read=function(){for(;s<8;){if(e>=t.length){if(s==0)return-1;throw"unexpected end of file./"+s}let l=t.charAt(e);if(e+=1,l=="=")return s=0,-1;if(l.match(/^\s$/))continue;n=n<<6|a(l.charCodeAt(0)),s+=6}let o=n>>>s-8&255;return s-=8,o};let a=function(o){if(65<=o&&o<=90)return o-65;if(97<=o&&o<=122)return o-97+26;if(48<=o&&o<=57)return o-48+52;if(o==43)return 62;if(o==47)return 63;throw"c:"+o};return r},Nv=function(i,t){let e=i,n=t,s=new Array(i*t),r={};r.setPixel=function(c,u,d){s[u*e+c]=d},r.write=function(c){c.writeString("GIF87a"),c.writeShort(e),c.writeShort(n),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(e),c.writeShort(n),c.writeByte(0);let u=2,d=o(u);c.writeByte(u);let f=0;for(;d.length-f>255;)c.writeByte(255),c.writeBytes(d,f,255),f+=255;c.writeByte(d.length-f),c.writeBytes(d,f,d.length-f),c.writeByte(0),c.writeString(";")};let a=function(c){let u=c,d=0,f=0,g={};return g.write=function(_,b){if(_>>>b)throw"length over";for(;d+b>=8;)u.writeByte(255&(_<<d|f)),b-=8-d,_>>>=8-d,f=0,d=0;f=_<<d|f,d=d+b},g.flush=function(){d>0&&u.writeByte(f)},g},o=function(c){let u=1<<c,d=(1<<c)+1,f=c+1,g=l();for(let M=0;M<u;M+=1)g.add(String.fromCharCode(M));g.add(String.fromCharCode(u)),g.add(String.fromCharCode(d));let _=Mf(),b=a(_);b.write(u,f);let p=0,m=String.fromCharCode(s[p]);for(p+=1;p<s.length;){let M=String.fromCharCode(s[p]);p+=1,g.contains(m+M)?m=m+M:(b.write(g.indexOf(m),f),g.size()<4095&&(g.size()==1<<f&&(f+=1),g.add(m+M)),m=M)}return b.write(g.indexOf(m),f),b.write(d,f),b.flush(),_.toByteArray()},l=function(){let c={},u=0,d={};return d.add=function(f){if(d.contains(f))throw"dup key:"+f;c[f]=u,u+=1},d.size=function(){return u},d.indexOf=function(f){return c[f]},d.contains=function(f){return typeof c[f]<"u"},d};return r},Uv=function(i,t,e){let n=Nv(i,t);for(let o=0;o<t;o+=1)for(let l=0;l<i;l+=1)n.setPixel(l,o,e(l,o));let s=Mf();n.write(s);let r=Lv(),a=s.toByteArray();for(let o=0;o<a.length;o+=1)r.writeByte(a[o]);return r.flush(),"data:image/gif;base64,"+r},Sf=er,MS=er.stringToBytes;var Ri={have:{QW0_open:"py ny pz",QW1_open:"py ny pz",QW2_open:"py ny pz",QC0_open:"nx py nz",QC1_open:"nx py nz",QC2_open:"nx py nz",QV0_open:"",QV1_open:"",QV2_open:"",QS0_open:"",QS1_open:"",QS2_open:"",QS3_open:"",QG0_open:"",QG1_open:"",QG2_open:"",QG3_open:""},room:{W:{nodes:[[.5,-.9,1.5],[.5,.75,1.5],[1.5,0,1.5]],rect:[-.55,1.75,-1.35,1.35],pts:{wheels:[.7,2.1,1.25,.6],gauge:[-1.55,2.1,1.1,.5],brasses:[2.4,0,1.42,.95],arch:[1.35,-2.1,1.1,.55],gate:[-1.7,-2.1,.85,.6],water:[-1.7,0,.1,.5],crate:[2,-1,.3,.3],rope:[.55,-1.55,.05,.22],bucket:[-.55,1.62,.15,.2]},objs:["c3lta","c3ltb","c3crt","c3bkt","c3rop"],holes:[[1.35,9,-1.55,-.45]]},C:{nodes:[[.2,-.5,1.5],[-.9,.1,1.5],[1.1,.1,1.5]],rect:[-1.55,1.6,-.6,.72],pts:{casks:[-.36,1.4,1.4,1.1],arch:[1.75,-1.9,1.1,.55],table:[-1.4,-1.25,.75,.4],crate:[1.95,1.5,.3,.3],tunnel:[-1.35,1.6,.68,.4]},objs:["c3tb3","c3st3","c3lt3","c3cr3"]},V:{nodes:[[0,-.35,1.5],[-.7,.15,1.5],[.7,.15,1.5]],rect:[-1.05,1.05,-1,.62],pts:{shelf:[0,1.4,1.12,1.2],letter:[-1.33,-.55,.66,.28],arch:[0,-1.7,1.1,.55],easel:[1.25,-.9,1.05,.4]},objs:["c3ds5","c3es5","c3lt5"],holes:[[.72,9,-1.4,-.45]]},S:{nodes:[[.2,-.1,1.5],[-.25,.55,1.5],[.65,-.75,1.5],[-.9,-.95,1.5]],rect:[-1.35,1.45,-1.35,.7],pts:{book:[-.25,1.34,.86,.28],window:[-.2,2,1.75,.6],lantern:[-.95,-.05,1.05,.3],screen:[-2.35,-.05,1.62,.5],shelves:[2.15,.45,1.2,.8],door:[-1.45,-2,1.1,.5],phone:[-.45,-2,1.55,.25],plan:[.75,-2,1.45,.5],chair:[1.15,-1.05,.6,.4],oil:[-.86,1.52,1,.14]},objs:["c3dk1","c3ml1","c3ch1","c3st1","c3cd1"],holes:[[-1.6,-.45,-.48,.38],[.66,9,-1.7,-.5]]},G:{nodes:[[0,-2.6,1.55],[0,-.9,1.55],[0,.9,1.55],[0,2.6,1.55]],rect:[-.7,.75,-2.95,2.95],pts:{ambrose:[1.5,2.55,1.68,.42],ursula:[1.5,1.53,1.68,.42],hugh:[1.5,.51,1.68,.42],lettice:[1.5,-.51,1.68,.42],tobias:[1.5,-1.53,1.68,.42],augusta:[1.5,-2.55,1.68,.42],door:[0,3.5,1.1,.5],far:[0,-3.5,1.1,.5],bust:[-1.26,1.05,1.3,.3],vase:[-1.26,-1.05,1.25,.25],moon:[-1.5,0,1.7,.6]},objs:["c3bs2","c3vs2"]}},c3_wheels:{"0":[.2438,.5939],"1":[.7562,.5939],r:[.9441,.5939]},c3_casks:{"1":[.1678,.2049],"2":[.3893,.2049],"3":[.6107,.2049],"4":[.8322,.2049],"5":[.1686,.5002],"6":[.3895,.5002],"7":[.6105,.5002],"8":[.8314,.5002],"9":[.1694,.794],"10":[.3898,.794],"11":[.6102,.794],"12":[.8306,.794],r:[.2567,.2049]},c3_junction:{sym:[.5,.1854]},c3_shelf:{"0":[.0939,.4724],"1":[.297,.4724],"2":[.5,.4724],"3":[.703,.4724],"4":[.9061,.4724]}};jd();var V=(i,t=document)=>t.querySelector(i),qe=i=>{let t=document.createElement("template");return t.innerHTML=i.trim(),t.content.firstChild},Zt=i=>new Promise(t=>setTimeout(t,i)),cn=V("#app"),gs=new URLSearchParams(location.search),Uh=gs.has("local"),oe=gs.has("fast"),dt={room:"",role:"",with:""},it=Kr(),di={},mt,Me="",De=null,we=null,xn=!1,Ge=!1;function Kr(){return{epoch:0,flags:{},seen:{},papers:[],hints:{},got:{},calls:{},txt:{},drop:{},played:{}}}var Ut=i=>!!it.flags[i],Pt=()=>dt.role==="screen",jr=()=>!Pt()&&!!dt.with&&In("s."+dt.with),Fh="off",Ah=!1,Ii=i=>{Fh=i,Ah=jr(),uf(Ah?"off":i)};setInterval(()=>{Ge&&!Pt()&&jr()!==Ah&&!document.querySelector("#film")&&Ii(Fh)},1e3);var hn={},wf={below:"the cellars",above:"the study"},Eh=()=>Array.from({length:4},()=>"ABCDEFGHJKMNPQRSTUVWXYZ"[Math.random()*23|0]).join(""),Ln=gs.get("sid")||"";if(!Ln)try{Ln=localStorage.crown_sid||=Eh()}catch{Ln=Eh()}var vl=(()=>{try{return localStorage.crown_sname||""}catch{return""}})(),qn={},wl=i=>(qn[i]?.nm||"Big screen")+(hi().filter(t=>(qn[t]?.nm||"")===(qn[i]?.nm||"")).length>1?" "+i:""),Wf=()=>({ready:!1,cast:0,wat:null,jn:-1,at:0,key:0,win:0,vb:null,men:null,bell:null,va:null,sl:null}),Nt=Wf(),Tf={men:"above",bell:"above",va:"above",sl:"above",wat:"below",jn:"below",at:"below",key:"below",win:"below",vb:"below"},na=i=>dt.role===Tf[i]?Nt[i]:((Pt()?hn[Tf[i]]:di.v)||{})[i],Ov=(i=Date.now())=>(mf*60+(it.flags.begin?Math.max(0,(i-it.flags.begin)/1e3):0))*1e3,Xf=(i,t)=>{let e=Ov(i)/1e3|0,n=s=>String(s).padStart(2,"0");return n((e/3600|0)%24)+":"+n((e/60|0)%60)+(t?":"+n(e%60):"")};var qf=()=>`crown_v3_${dt.room}_${dt.role}`,le=()=>{it.last||=Date.now();try{localStorage.setItem(qf(),JSON.stringify(it)),localStorage.setItem("crown_me3",JSON.stringify(dt))}catch{}},yl=["begin","water","lie","cask","route","crown","hunt","clear","print","quiet","out"],$f=()=>{if(Ut("out"))return"out";for(let i=yl.length-4;i>0;i--)if(Ut(yl[i]))return yl[i];return"dark"},Af=0,Bv=()=>{it.last=Date.now(),Ge&&it.last-Af>3e4&&(Af=it.last,le())};for(let i of["pointerdown","keydown"])addEventListener(i,Bv,!0);function $n(i,t=!0){it.flags[i]||(it.flags[i]=it.last=Date.now(),le(),t&&se(!0),Mp(i))}function vs(i,t=""){let e=qe(`<div class="toast ${t}" role="status"><span></span></div>`);e.firstChild.textContent=i,V("#toasts").append(e),setTimeout(()=>{e.classList.add("bye"),setTimeout(()=>e.remove(),400)},4600)}var Ef;function $t(i,t="",e=5200){let n=V("#caption");if(clearTimeout(Ef),n.innerHTML="",!i){n.classList.remove("on");return}if(t){let s=document.createElement("b");s.textContent=t,n.append(s)}n.append(document.createTextNode(i)),n.classList.add("on"),Ef=setTimeout(()=>n.classList.remove("on"),e)}function Cl(){let i=V("#link");if(!i)return;let t=In();i.className=t?"on":"",i.lastChild.textContent=t?"Together":af()?"Waiting for the other phone":"Connecting"}setInterval(Cl,1500);var ji=document,bl=()=>ji.fullscreenElement||ji.webkitFullscreenElement,kv=()=>ji.fullscreenEnabled||ji.webkitFullscreenEnabled,Tl=()=>navigator.standalone||matchMedia("(display-mode:fullscreen),(display-mode:standalone)").matches,zv=matchMedia("(pointer:coarse)").matches,Yf=/iPhone|iPod/.test(navigator.userAgent),Gv=window!==window.top;async function Jf(i=!0){try{let t=ji.documentElement;return i?(bl()||Tl()||await(t.requestFullscreen?t.requestFullscreen({navigationUI:"hide"}):t.webkitRequestFullscreen()),!0):(await(ji.exitFullscreen||ji.webkitExitFullscreen).call(ji),!0)}catch{return!1}}var Zf='<ol class="how"><li>Tap the Share button in Safari.</li><li>Choose <b>Add to Home Screen</b>.</li><li>Open The Crown from its new icon, choose <b>Join a game</b>, and type the same room code.</li></ol>';function Kf(){hl(),tr(),Ge=!1;try{sessionStorage.setItem("crown_home","1")}catch{}location.href=location.pathname+(Uh?"?local":"")}async function jf(){let i=it.epoch+1;it=Kr(),it.epoch=i,Object.assign(Nt,Wf()),le(),se(!0),await Zt(500),location.reload()}function Vv(){vn("list menu",`<header>${Yn}<h2>Menu</h2></header><div class="body rows">${kv()&&!Tl()?`<button data-k="full">${bl()?"Leave full screen":"Full screen"}<small>${bl()?"Bring the browser bars back":"Hide the browser bars"}</small></button>`:Yf&&!Tl()?'<button data-k="ios">Hide the browser bars<small>How to do it on an iPhone</small></button>':""}${In("screen")?'<button data-k="scr">Big screens<small>Choose what each one shows</small></button>':""}<button data-k="home">Go to the start screen<small>Your place is kept under the code ${dt.room} until seven days after you last play</small></button><button data-k="again">Start this game again<small>Clears it on both phones</small></button><a class="prv" href="https://prxcess.com/privacy/#escape-details" target="_blank" rel="noopener">Privacy</a></div>`),V("#sheet .rows").onclick=async i=>{let t=i.target.closest("button");if(!t)return;let e=t.dataset.k;Rt.tap(),e==="full"?(await Jf(!bl()),nn()):e==="ios"?V("#sheet .body").innerHTML=Zf:e==="scr"?pp():e==="home"?Kf():t.dataset.s?jf():(t.dataset.s=1,t.firstChild.textContent="Tap again to clear it on both phones")}}var Qf=(i,t)=>{let e=location.origin+location.pathname+"?room="+i;(navigator.clipboard?navigator.clipboard.writeText(e):Promise.reject()).then(()=>{t.textContent="Link copied"},()=>{t.textContent=e})};function tp(){let i=(()=>{try{return JSON.parse(localStorage.getItem("crown_me3"))}catch{}})(),t=(gs.get("room")||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8),e=d=>{let f=null;for(let g of["screen","below","above"])try{let _=JSON.parse(localStorage.getItem("crown_v3_"+d+"_"+g));_&&(_.flags?.begin||Date.now()-hh(_)<72e5)&&(f={r:g,out:!!_.flags.out,on:!!_.flags.begin})}catch{}return f},n=!t&&i?.room&&e(i.room)?i.room:"",s=Kd(),r={start:s,join:t,carry:n},a=t?"join":n?"carry":"start",o=r[a];cn.innerHTML=`<main id="lobby"><video id="bgv" muted playsinline loop autoplay poster="img/lobby.webp" src="img/c3moat.mp4"></video><div class="veil"></div><div class="lob"><h1>The Crown</h1><p class="sub">Chapter three: The Moat House</p>
 <div class="codes"><div class="seg ways">${n?'<button type="button" data-way="carry">Carry on</button>':""}<button type="button" data-way="start">Start a new game</button><button type="button" data-way="join">Join a game</button></div><label class="room"><span id="rl"></span><input id="room" maxlength="8" autocomplete="off" autocapitalize="characters" spellcheck="false" value="${o}"></label><p class="saved"><span></span></p></div>
 <div class="pick"><button data-r="below"><img src="img/r_below.webp" alt=""><span><b>Go under</b>The boat door, the cellars, and whatever is behind them.</span></button><button data-r="above"><img src="img/r_above.webp" alt=""><span><b>Take the study</b>The books, the portraits, the magic lantern and the bells.</span></button><button data-r="screen" class="scr"><img src="img/lobby.webp" alt=""><span><b>Big screen</b>Optional, for a PC or TV. Have one each if you are apart.</span></button></div>
 <label class="room" id="snl" hidden>Name this screen<input id="snm" maxlength="18" autocomplete="off" placeholder="Living room"></label><button class="go" id="go" disabled>Choose a side</button><p class="fine">Two people, two phones, an hour or more. One of you starts a new game, and the other joins it with the code. Sit together, or call each other, and don't look at each other's phone unless you mean to. Sound on, and iPhones off silent. <button class="lnk" id="inv">Copy a link for your friend</button>${Yf&&!Tl()?' <button class="lnk" id="ios">Hide the browser bars</button>':""}</p><p class="fine"><a class="lnk" id="chap" href="../${Uh?"?local":""}">Not played the first two yet? Start there</a></p><p class="fine"><a class="lnk" href="../../">More escape rooms</a></p></div></main>`;let l=gs.get("role")||e(o)?.r||"",c=()=>{cn.querySelectorAll("[data-r]").forEach(p=>p.setAttribute("aria-pressed",p.dataset.r===l)),V("#snl").hidden=l!=="screen";let d=V("#go"),f=V("#room").value,g=f.length===6||f===t&&f.length>2||a==="carry"||f.length>2&&!!e(f);d.disabled=!l||!g,d.textContent={below:"Go under",above:"Take the study",screen:"Open the big screen"}[l]||"Choose a side",g||(d.textContent="Type the code"),cn.querySelectorAll("[data-way]").forEach(p=>p.setAttribute("aria-pressed",p.dataset.way===a)),V("#room").readOnly=a!=="join",V("#rl").textContent=a==="join"?"Your partner's code":"Your room code",V("#inv").hidden=a==="join"&&!g;let _=e(f),b=V(".saved span");b.textContent=_?.out?"You two finished this one.":_?.on?_.r==="screen"?"You have a game going with this code, on this big screen.":`You have a game going with this code. You ${_.r==="below"?"went under":"took the study"}.`:a==="start"?"A new code, just for you two. Your partner chooses Join a game, and types it in.":a==="carry"?"You were waiting for your partner on this code.":g?f===t?"The code is in already. Choose your side.":"That is all six. Now choose your side.":"Six letters. They are on the screen of whoever started the game."},u=d=>{r[a]=V("#room").value,a=d,V("#room").value=r[d],l=e(r[d])?.r||l,Rt.tap(),c(),d==="join"&&!r.join&&V("#room").focus()};cn.querySelectorAll("[data-way]").forEach(d=>d.onclick=()=>u(d.dataset.way)),cn.querySelectorAll("[data-r]").forEach(d=>d.onclick=()=>{l=d.dataset.r,xh(),Rt.tap(),c()}),V("#room").oninput=d=>{d.target.value=d.target.value.toUpperCase().replace(/[^A-Z0-9]/g,""),c()},V("#ios")&&(V("#ios").onclick=()=>{V("#lobby").append(qe(`<div class="howto"><div><h2>Hide the browser bars</h2>${Zf}<button class="go">Got it</button></div></div>`)),V(".howto .go").onclick=()=>V(".howto").remove()}),V("#snm").value=vl,V("#snm").oninput=d=>{vl=d.target.value.replace(/[<>&]/g,"").trim();try{localStorage.crown_sname=vl}catch{}},V("#inv").onclick=()=>Qf(V("#room").value,V("#inv")),V("#go").onclick=()=>{(zv||l==="screen")&&!Gv&&!oe&&Jf(),xh(),Rt.lever(),dt.role=l,dt.room=V("#room").value,dt.with=gs.get("with")||(i?.room===dt.room?i.with:"")||"",Hv()},c()}var ep=()=>({y:+mt.yaw.toFixed(3),p:+mt.pit.toFixed(3),z:+mt.zoom.toFixed(2),at:[+mt.pos.x.toFixed(2),+mt.pos.y.toFixed(2)],n:Me,s:we?.cls||"",x:we?.x?.(),d:De?.show||""});function np(){rf(dt.room+"/3",Pt()?"s."+Ln:dt.role,()=>({a:it.last,e:it.epoch,f:Object.keys(it.flags),v:{...Nt,with:dt.with,nm:Pt()?vl||"Big screen":void 0,vw:mt&&Me&&!Pt()?ep():0}}),{msg:Wv,own:i=>Ml(i)},Uh)}function Hv(){it=Kr();try{let i=JSON.parse(localStorage.getItem(qf()));i&&i.flags&&(it=Object.assign(Kr(),i))}catch{}if(it.last=Date.now(),le(),np(),Ut("begin"))return op();if(Pt())return sp();Nt.ready=!0,se(!0),cn.innerHTML=`<main id="waitr"><img src="img/r_${dt.role}.webp" alt=""><div class="veil"></div><div class="lob"><h2>${dt.role==="below"?"You are going under":"You are taking the study"}</h2><p class="big">${dt.room}</p><div id="wscr" hidden></div><p id="wt">${ip()}</p><button class="go" id="begin" hidden>We're both ready</button><button class="quiet" id="inv">Copy a link for your friend</button><button class="quiet" id="back">Change side</button></div></main>`,V("#inv").onclick=()=>Qf(dt.room,V("#inv")),V("#back").onclick=()=>{Nt.ready=!1,se(!0),hl(),tp()},V("#begin").onclick=()=>$n("begin"),Qr()}var ip=()=>`Waiting for the other phone. On that one, choose Join a game, type this code, and pick ${dt.role==="below"?"Take the study":"Go under"}.`;function sp(){let i=location.origin+location.pathname+"?room="+dt.room+"&with="+Ln,t=Sf(0,"M");t.addData(i),t.make(),cn.innerHTML=`<main id="waits"><video muted playsinline loop autoplay poster="img/lobby.webp" src="img/c3moat.mp4"></video><div class="veil"></div><div class="wide"><div><h1>The Crown</h1><p class="sub">Chapter three: The Moat House</p><ol><li>Point your phone at this code. Both phones, if you are in the same room.</li><li>One of you goes under the house. One of you takes the study.</li><li>Playing over a call? Your friend opens the big screen on their own computer, chooses Join a game, types this room code, and points their phone at that one.</li><li>Dim the room, and turn this up. Use headphones if you are on a call.</li></ol><div class="who"><span data-w="below"><i></i>Under</span><span data-w="above"><i></i>Study</span></div></div><div class="qr">${t.createSvgTag({cellSize:8,margin:2,scalable:!0})}<p>${dt.room}</p></div></div></main>`,V("#waits .who").insertAdjacentHTML("beforeend",'<span class="os"></span>')}setInterval(()=>document.querySelectorAll("#waits [data-w]").forEach(i=>i.classList.toggle("on",In(i.dataset.w))),700);setInterval(()=>{let i=V("#waits .os");if(!i)return;let t=hi().length;i.textContent=t?`${t} other big screen${t>1?"s":""}`:"",i.classList.toggle("on",t>0)},900);function Qr(){if(!V("#begin"))return;let i=In()&&di.v?.ready,t=ay();V("#begin").hidden=!i||t,V("#wt").textContent=i?t?"The other phone is here.":"The other phone is here. Lights down, sound on.":In()&&di.same?"The other phone picked the same side. One of you needs to change.":ip()}setInterval(Qr,700);function Ml(i){if(!(i.e<it.epoch)){if(i.a>(it.last||0)&&(it.last=Math.min(i.a,Date.now())),i.e>it.epoch&&(it=Kr(),it.epoch=i.e,le(),Ge)){location.reload();return}for(let t of yl)i.f?.includes(t)&&!it.flags[t]&&(Ge||t==="begin"?(it.flags[t]=Date.now(),le(),Mp(t)):it.flags[t]=Date.now());le()}}var Rf=0;function Wv(i,t,e){if(t&&Pt()){if(e&&i.id<Wr){Ln=Eh();try{localStorage.crown_sid=Ln}catch{}np(),V("#waits")&&sp()}return}let n=i.r.startsWith("s.")&&i.r.slice(2);if(n){let r=!qn[n];if(qn[n]=i.v||{},dt.with==="any"&&(dt.with=n),i.e>=it.epoch&&Ml(i),Pt()){Ge&&ea();return}n===dt.with&&(Il=i.v||{}),r&&ry(n);return}if(Pt()){hn[i.r]=i.v||{},i.e>=it.epoch&&Ml(i),Ge&&ea();return}if(t){e&&i.v?.ready!==void 0&&(di.same=!0,V("#waitr")?Qr():Date.now()-Rf>2e4&&Ge&&(Rf=Date.now(),vs("Your side is open on another phone or tab. Close the one you are not using.","bad")));return}let s=di.v||{};di={...i,same:!1},i.e>=it.epoch?Ml(i):se(),Qr(),Cl(),py(s,i.v||{})}var Il={};function Xv(){let i=Zn||Math.min(screen.width,screen.height)<700?"_s":"",t=dt.role==="above"?"QS0":"QW0";fetch(`img/${t}.bin`).catch(()=>{});for(let e of["px","nx","py","ny","pz","nz"])fetch(`img/${t}_${e}${i}.webp`).catch(()=>{})}var qv={open:[["c3moat",900,"o1",500],["",0,"o2",900],["c3sluice",500,"o3",900],["c3study",500,"o4",900],["c3port",500,"o5",900],["c3veil",500,"o6",1100]],print:[["c3dawn",900,"p1",700],["",0,"p2",800],["c3abbey",700,"p3",1700]],quiet:[["c3dawn",700,"s1",500],["",0,"s2",600],["c3abbey",700,"s3",1500]]},$v={c3moat:"hall",c3sluice:"below",c3study:"room9",c3port:"hall",c3veil:"hall",c3dawn:"hall",c3abbey:"hall"};async function Pl(i,t="open"){if(!Pt()&&t==="open"&&Xv(),jr()&&!i){cn.innerHTML='<main id="waitr"><div class="lob"><h2>Look at the big screen</h2><p>Your phone wakes up when the film ends.</p><button class="quiet" id="skp">Skip ahead</button></div></main>';let p=Date.now(),m=t==="open"?2:4;return Promise.race([new Promise(M=>V("#skp").onclick=M),(async()=>{for(;Date.now()-p<9e4;)if(await Zt(150),Il.film>=m||Date.now()-p>6e3&&!In("screen"))return})()])}let e=qv[t],n=[...new Set(e.map(p=>p[0]).filter(Boolean))];fl(e.map(p=>p[2]));let s=i?V("#reel"):cn;eu(),s.innerHTML='<div id="film"><div class="grain"></div><div class="ttl" id="t1"></div><p class="subs" id="sb" aria-live="polite"></p><button class="quiet skip">Skip</button></div>';let r=V("#film",s),a=new la(r,n),o=V("#t1",s),l=V("#sb",s),c,u=!1,d=new Promise(p=>c=()=>{u=!0,p()});V(".skip",s).onclick=c;let f=p=>{u||(a.show(p),Ii($v[p]))},g=async(p,m)=>{if(u)return;let M=ta(p).match(/[^.]+\.(?:\s|$)/g)||[ta(p)],I=M.join("").length;(async()=>{for(let E of M){if(u)return;l.textContent=E.trim(),l.classList.add("on"),await Zt(Ei[p]*1e3*E.length/I)}l.classList.remove("on")})(),await Promise.race([Promise.all([ps(p,{phone:!1,secs:Ei[p]}),Zt(Ei[p]*1e3)]),d]),u||await Promise.race([Zt(m),d])};(async()=>{for(let[p,m,M,I]of e){if(u)return;p&&f(p),await Promise.race([Zt(m),d]),await g(M,I)}u||(r.classList.add("black"),await Zt(900),!u&&(Ii("off"),t==="open"&&(Rt.sting(),await Zt(300),o.innerHTML="<h1>The Moat House</h1>",o.classList.add("on"),await Zt(3400)),c()))})();let _=0,b=!i&&!Pt()?setInterval(()=>{jr()&&!u&&(_=1,c())},300):0;if(await d,clearInterval(b),a.stop(),tr(),Ii("off"),_)return Pl(!1,t)}var Rh={c3door:{t:"The boat door",ms:4600,snd:"door"},c3pic:{t:"Behind the portrait",ms:4600,snd:"door"},c3cask:{t:"The cask that was not a cask",ms:4600,snd:"door"},c3crown:{t:"The crown",ms:6300,snd:"sting"}};async function rr(i){xs(),it.played[i]=1,le();let t=Rh[i],e=qe(`<div id="clip" class=""><video src="img/${i}.mp4" muted playsinline autoplay preload="auto"></video><div class="grain"></div><button class="quiet skip">Skip</button></div>`),n=V("video",e);V("#game").append(e);let s=mt&&!mt.off&&(Pt()||Zn);s&&(mt.off=!0),jr()||Rt[t.snd](),n.play().catch(()=>{}),await Promise.race([new Promise(r=>{n.onended=r,n.onerror=()=>setTimeout(r,900),V(".skip",e).onclick=r}),Zt(oe?700:t.ms+2500)]),s&&(mt.off=!1,mt.lt=0),e.classList.add("bye"),setTimeout(()=>{fi(n),e.remove(),Dl()},450)}var Cf=()=>dt.role==="above"?"S":"W",Yv={W:["wheels","gauge","brasses","arch"],C:["casks","tunnel","arch"],V:["shelf","letter","arch"],S:["book","window","lantern","shelves","plan","door","phone"],G:["ambrose","ursula","hugh","lettice","tobias","augusta","door"]},If={W:{gate:["The old water gate. Moonlight, and a smell of weed."],water:["Black, and very cold. Something long and slow turns over in it."],crate:["Candles, string, and a tin of toffees from 1974."],rope:["Boat rope, gone stiff."],bucket:["A bucket. It has been there for eighty years, in case."]},C:{table:["A lantern, and a tasting glass with a dead moth in it."],crate:["Empty bottles, put away clean."]},V:{easel:["A blank canvas. She was going to paint something and thought better of it."]},S:{screen:["A white sheet, for the magic lantern."],chair:["The chair is still warm. So is the cat hair."],oil:["An oil lamp, trimmed this evening."]},G:{far:["A door to the back stair. Hester has bolted it from the other side."],bust:["Somebody Roman. He has been given a moustache in pencil."],vase:["Blue and white, and mended twice."],moon:["The moon on the moat, and the mist coming up."]}},Jv={W:1.95,C:1.95,V:1.9,S:1.95,G:2},Zv={wheels:2.8,gauge:3,brasses:2.6,arch:2.3,casks:3,tunnel:2.6,shelf:2.6,letter:2.1,gate:4,water:3.4,rope:2.6,bucket:2.4,table:2.6,easel:2.4,window:2.6,screen:2.8,shelves:2.4,plan:2.8,phone:2.4,moon:3,bust:2.4,vase:2.4},rp=i=>Ri.room[Me].pts[i],Kv=i=>mt.to(rp(i)),jv=(i,t,e)=>({x:i,y:t,z:e,length:()=>Math.hypot(i,t,e)}),Qv='<button id="tel"><svg viewBox="0 0 24 24"><path d="M7 2h10a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM10.500 18.500h3"/></svg><span>Phone</span><em hidden></em></button><button id="mail"><svg viewBox="0 0 24 24"><path d="M3 6h18v13H3zM3 7l9 7 9-7"/></svg><span>Post</span><em hidden></em></button><button id="papers"><svg viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6zM15 3v5h4M9 12h7M9 16h7"/></svg><span>Notebook</span></button><button id="hint"><svg viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg><span>Hint</span></button>';function ap(){mt=new ol(V("#view"),Ri.have),mt.alts={open:""},mt.auto=Pt(),mt.foot=()=>Rt.foot(Me==="S"||Me==="G"?"C":"P"),window.__view=mt}async function op(){if(Ge)return;if(Ge=!0,!it.seen.film&&!oe&&!Ut("water")&&(Pt()&&(Nt.film=1,se(!0)),await Pl(),it.seen.film=1,le()),Pt()&&(Nt.film=2,se(!0)),Pt())return xy();cn.innerHTML=`<div id="game"><div id="view"></div><div id="spots"></div><div class="vig"></div><div id="stick" aria-label="Walk"><i></i></div><div id="still" hidden></div><div id="hud"><div id="link"><i></i><span></span></div><span class="hr"><button id="cast" hidden></button><button id="snd" aria-label="Sound"></button><button id="menu" aria-label="Menu"><svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button></span></div><div id="caption" role="status" aria-live="polite"></div><nav id="bar">${Qv}</nav><div id="sheet" hidden></div></div>`,ap(),mt.moved=()=>{mt.bob>1.5&&V("#tip")?.classList.add("bye")},mt.tap=up,oy(),it.sl&&(Nt.sl=it.sl),V("#mail").onclick=()=>Zr(),V("#papers").onclick=()=>Tp(),V("#cast").onclick=iy,ia(),V("#tel").onclick=()=>Nl(),V("#hint").onclick=Rp,V("#menu").onclick=()=>Vv();let i=V("#snd"),t=()=>{i.innerHTML=`<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z${dl()?"M17 9l5 6M22 9l-5 6":"M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"}"/></svg>`,i.setAttribute("aria-pressed",dl())};i.onclick=()=>{cf(!dl()),t()},t(),Cl(),it.lv!=null&&(Nt.wat={l:it.lv,n:0});let e=it.at&&(it.at===Cf()||it.at==="G"&&Ut("water")||it.at==="C"&&Ut("water")||it.at==="V"&&Ut("route"));if(await _n(e?it.at:Cf(),!0),Ap(),Dl(),Ut("out"))return Gh(1);if(Ll(dt.role==="below"?"brief_b":"brief_a"),Ut("clear"))return zh();if(Ut("hunt"))return kh();Ut("water")||$t(dt.role==="below"?"The undercroft of the Moat House. Black water, two iron wheels, and a door that will not move.":"The study. Somebody upstairs turns over in bed.","",6500)}var ty={W:{C:[1.3,-1.2,-.5,1],"":[.5,-.9,.25,1]},C:{W:[1.5,-.55,-.6,1],V:[-.9,.1,-.3,1],"":[1.2,-.5,-.6,1]},V:{"":[0,-.9,0,1]},S:{G:[-1.2,-1.25,.5,1],"":[.5,-.3,-.45,1]},G:{"":[0,2.75,.1,-1]}},lp=i=>i==="W"&&Ut("water")||i==="C"&&Ut("cask")?{a:"open"}:{a:""},cp={W:"below",C:"below",V:"hall",S:"room9",G:"hall"};async function _n(i,t,e){if(!xn){xn=!0;try{en(!0),mt.lock=!0,t||(Rt.latch(),await Zt(200)),mt.target.dim=0,await Zt(t?50:480);let n=Me,s=ty[i],r=s[n]||s[""],a=t&&it.xy&&it.at===i&&!Pt();if(mt.deep=i==="C"&&Ut("cask")?"_open":"",await mt.room("Q"+i,Ri.room[i],lp(i)),Me=i,await mt.arrive(e||(a?it.xy:r)),Pt()||(it.at=i,it.seen["at"+i]=1,le()),mt.zoom=1,mt.speed=.95,mt.face(jv(r[2],r[3],-.04)),ey(),mt.target.dim=1,Ii(cp[i]),mt.lock=!1,t&&!Pt()&&!it.seen.tip){let o=qe(`<div id="tip">${innerWidth<innerHeight&&innerWidth<760?"This is easier with your phone on its side. ":""}Walk with the stick, look by dragging, and touch whatever you want a closer look at. Nothing is marked.</div>`);V("#game").append(o),it.seen.tip=1,le(),setTimeout(()=>o.classList.add("bye"),14e3)}}catch(n){console.error(n),mt.lock=!1,mt.target.dim=1,vs("A room did not load. Check your connection and refresh the page.","bad")}xn=!1}}setInterval(()=>{Ge&&mt&&Me&&!Pt()&&mt.R&&(it.xy=[+mt.pos.x.toFixed(2),+mt.pos.y.toFixed(2)],le())},4e3);function ey(){if(Pt()||!Me)return;let i=V("#spots");i.innerHTML="",mt.spots=[];let t=Ri.room[Me].pts;for(let e of Yv[Me]){let n=qe('<b class="glint"></b>');n.dataset.id=e,i.append(n),mt.spots.push({id:e,p:t[e],el:n})}for(let e in If[Me])mt.spots.push({id:e,p:t[e],look:If[Me][e]})}function hp(){let i=V("#spots");i.classList.remove("show"),i.offsetWidth,i.classList.add("show"),setTimeout(()=>i.classList.remove("show"),4200)}function up(i,t){if(xn||we||De||V("#clip")||V("#reel")||V("#ring"))return;let e=mt.pick(i,t);if(!e||!mt.aim)return;let n=e.s.id,s=mt.to(e.s.p);if(e.dist>(Zv[n]||Jv[Me]))return $t("Too far away. Walk up to it.","",1900);if(e.s.look)return Rt.tap(),$t(e.s.look[0],"",4600);ny(n,s)}async function ny(i,t){if(xn||we||De)return;Rt.tap();let e=Me+i;if(e==="Warch")return Ut("water")?_n("C"):$t("A thick oak door with cork along the bottom of it. There is no lock and no handle. It is waiting for the water.","",5200);if(e==="Carch")return _n("W");if(e==="Varch")return _n("C");if(e==="Gdoor")return _n("S");if(e==="Sdoor")return Ut("water")?_n("G"):$t("The gallery. It is bolted, and the bolt goes up into the wall on a chain.","",4600);if(e==="Ctunnel"&&!Ut("cask")&&(i="casks"),e==="Ctunnel"&&Ut("route"))return _n("V");if(e==="Swindow")return Ut("crown")&&!Ut("hunt")?$n("hunt"):$t(Ut("crown")?"They are in the house.":"The moat, and the moon in it. Nobody is out there.","",4200);if(e==="Sphone")return $t("The house telephone. It is very old, and it is listening.");if(e==="Slantern"&&!Ut("cask"))return $t(Ut("lie")?"A magic lantern, and the box of glass slides from behind the portrait. You have nothing to look for yet.":"A magic lantern. The rack beside it has no slides in it that mean anything.","",4600);xn=!0,mt.lock=!0,await mt.flyTo(t,1.5,620),xn=!1;let n=()=>{mt.flyTo(t,1,500),mt.lock=!1};if(e==="Sbook")return _s("keeper",n);if(e==="Vletter")return _s("letter",n);if(e==="Splan")return _s("house",n);if(e==="Sshelves")return wp(["cellar","slidebox","jewel","news"].filter(s=>ar("drop",s)).concat("house"),"The bookshelves",n);if(Me==="G")return gp(i,n);({Wwheels:Ph,Wgauge:Ph,Wbrasses:mp,Ccasks:Lh,Ctunnel:_p,Vshelf:vp,Slantern:xp,Ccasks9:Lh})[Me+i](n)}var dp=()=>Pt()?[Nt.cast,hn.below?.cast,hn.above?.cast,...Object.values(qn).map(i=>i.cast)]:[Nt.cast,di.v?.cast,...Object.values(qn).map(i=>i.cast)];function ui(i){let t=null;for(let n of dp())if(n&&typeof n=="object")for(let s of["*",i])n[s]&&(!t||n[s][0]>t[0])&&(t=n[s]);if(t)return t[1];let e={below:(Pt()?hn.below:dt.role==="below"?dt:di.v)?.with,above:(Pt()?hn.above:dt.role==="above"?dt:di.v)?.with};return e.above===i&&e.below!==i?"above":"below"}var Oh=(i,t)=>{let e=Math.max(Date.now(),...dp().flatMap(n=>n&&typeof n=="object"?Object.values(n).map(s=>s[0]+1):[0]));Nt.cast={...typeof Nt.cast=="object"?Nt.cast:{},[i]:[e,t]},se(!0)},Pf=()=>dt.role==="below"?"above":"below",fp=()=>ui(dt.with&&In("s."+dt.with)?dt.with:hi()[0])===dt.role;function iy(){let i=hi();if(i.length!==1||dt.with!==i[0])return pp();if(fp()){vs("You are already on the big screen. The other phone can take over with the same button.");return}Oh(i[0],dt.role),ia(),Rt.tap(),vs("The big screen is following your phone.")}function pp(){Rt.tap();let i=()=>hi().map(a=>a+qn[a]?.nm+ui(a)).join()+dt.with,t=()=>{let a=hi(),o=(l,c,u)=>`<div class="scrow"><span>${c}</span><span class="seg"><button data-s="${l}" data-w="${dt.role}" aria-pressed="${u===dt.role}">My phone</button><button data-s="${l}" data-w="${Pf()}" aria-pressed="${u===Pf()}">The other phone</button></span></div>`;return a.length?`<h3>What each one shows</h3>${a.map(l=>o(l,wl(l)+(l===dt.with?" (yours)":""),ui(l))).join("")}${a.length>1?o("*","All of them",a.every(l=>ui(l)===ui(a[0]))?ui(a[0]):""):""}<p class="tipl">Either of you can change these at any time, so you can take turns.</p><h3>Which one can you see?</h3><div class="rows">${a.map(l=>`<button data-me="${l}" aria-pressed="${dt.with===l}">${wl(l)}</button>`).join("")}<button data-me="-" aria-pressed="${!a.includes(dt.with)}">None of them<small>Films and sound play on this phone</small></button></div>`:'<p class="none">No big screen is open. On a PC or TV, go to this page, choose Join a game, type the same room code, and choose Big screen. You can each have one.</p>'};vn("list scr",`<header>${Yn}<h2>Big screens</h2></header><div class="body">${t()}</div>`);let e=V("#sheet .body"),n=i(),s=()=>{n=i(),e.innerHTML=t()},r=setInterval(()=>{if(!e.isConnected)return clearInterval(r);i()!==n&&s()},500);e.onclick=a=>{let o=a.target.closest("button");o&&(Rt.tap(),o.dataset.s&&(Oh(o.dataset.s,o.dataset.w),ia()),o.dataset.me&&sy(o.dataset.me),s())}}function sy(i){dt.with=i,Il=qn[i]||{},le(),se(!0),Ge&&mt&&Ii(Fh),ia()}function ry(i){!Ge||Pt()||i!==dt.with&&vs(`${wl(i)} has joined. Use the screen button at the top to say what it shows.`)}var Lf="";function ay(){let i=V("#wscr");if(!i)return!1;let t=hi(),e=t.length>0&&dt.with!=="-"&&!t.includes(dt.with),n=t.map(s=>s+qn[s]?.nm).join()+dt.with;return(n!==Lf||!i.innerHTML&&t.length)&&(Lf=n,i.hidden=!t.length,i.innerHTML=t.length?`<p>Which big screen can you see?</p><div class="seg">${t.map(s=>`<button data-me="${s}" aria-pressed="${dt.with===s}">${wl(s)}</button>`).join("")}<button data-me="-" aria-pressed="${dt.with==="-"}">None, just my phone</button></div>`:"",i.onclick=s=>{let r=s.target.closest("[data-me]");r&&(Rt.tap(),dt.with=r.dataset.me,Il=qn[dt.with]||{},le(),se(!0),Qr())}),e}setInterval(()=>{if(!Pt()||!Ge)return;let i=V(".bigscreen #hud");if(!i)return;let t=V("#swap");if(!t){t=qe('<button id="swap"></button>'),i.append(t),t.onclick=()=>{Oh(Ln,ui(Ln)==="below"?"above":"below"),ea(),Df()};let e,n=()=>{t.classList.add("on"),clearTimeout(e),e=setTimeout(()=>t.classList.remove("on"),3500)};addEventListener("pointermove",n),n()}Df()},1e3);function Df(){let i=V("#swap");i&&(i.textContent=`Showing ${wf[ui(Ln)]}. Switch to ${wf[ui(Ln)==="below"?"above":"below"]}`)}function ia(){let i=V("#cast");if(!i)return;let t=hi();i.hidden=!t.length;let e=fp();i.getAttribute("aria-pressed")==="true"&&!e&&t.includes(dt.with)&&!De&&vs("Your big screen is showing the other phone now."),i.setAttribute("aria-pressed",e),i.innerHTML=`<svg viewBox="0 0 24 24"><path d="M3 5h18v11H3zM8 20h8M12 16v4${e?"M8 10.5l2.500 2.500 5-5":""}"/></svg>${t.length>1||!t.includes(dt.with)?"Big screens":e?"On the big screen":"Show on big screen"}`}setInterval(ia,1500);function oy(){let i=V("#stick"),t=V("i",i),e=null,n=(r,a)=>{mt.walk={x:r,y:-a},t.style.transform=`translate(${r*34}px,${a*34}px)`};i.onpointerdown=r=>{e=r.pointerId;try{i.setPointerCapture(e)}catch{}s(r)};let s=r=>{let a=i.getBoundingClientRect(),o=(r.clientX-a.left-a.width/2)/(a.width/2),l=(r.clientY-a.top-a.height/2)/(a.height/2),c=Math.max(1,Math.hypot(o,l));n(o/c,l/c)};i.onpointermove=r=>{r.pointerId===e&&s(r)},i.onpointerup=i.onpointercancel=()=>{e=null,n(0,0)}}function ys(i,t,e,n,s){Pt()||$t("");let r=V("#still");return r.hidden=!1,r.className=i,r.innerHTML=`<div class="frame" style="--r:${t}" role="group" aria-label="${s}">${e}</div><button class="close"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>Back</button>`,requestAnimationFrame(()=>r.classList.add("in")),document.body.classList.add("close-up"),we={back:n,cls:i},V(".close",r).onclick=()=>en(),V(".frame",r)}function en(i){if(!we)return;let t=we;we=null,t.end&&t.end();let e=V("#still");e.classList.remove("in"),document.body.classList.remove("close-up"),setTimeout(()=>{we||(e.hidden=!0,e.innerHTML="")},280),i?mt&&!Pt()&&(mt.lock=!1,mt.flyTo(mt.dir(),1,300)):(Rt.tap(),t.back&&t.back())}var Ci=i=>(i*100).toFixed(3)+"%",sa=i=>{let t=2166136261;for(let e of"moathouse"+i)t=Math.imul(t^e.charCodeAt(0),16777619);return t>>>0},ra={water:2074539540,lie:773551744,cask:3331320585,real:3709213361,way:[516502169,3066449994,2948859566,2864824376,3033733399,2899365352]},Bh=(i,t,e)=>`left:${Ci(i[0]-t/2)};top:${Ci(i[1]-e/2)};width:${Ci(t)};height:${Ci(e)}`,Ch={moon:"M34 6A22 22 0 1 0 44 38A18 18 0 0 1 34 6z",eel:"M4 36Q12 20 22 30T40 18Q46 12 42 8Q38 8 37 14",bell:"M24 6Q36 8 36 24L40 36H8L12 24Q12 8 24 6zM20 38Q24 46 28 38",sun:"M24 14a10 10 0 1 0 .1 0zM24 3v7M24 38v7M3 24h7M38 24h7M9 9l5 5M34 34l5 5M39 9l-5 5M14 34l-5 5",hare:"M14 20Q8 4 14 4Q18 6 19 18Q22 6 27 5Q31 8 25 20Q36 24 36 34Q34 44 22 43Q10 42 11 30Q11 24 14 20z",anchor:"M24 12V43M15 20H33M6 30Q10 43 24 43T42 30M24 4a4 4 0 1 0 .1 0z",owl:"M10 10L16 14H32L38 10V30Q36 44 24 44T10 30zM17 21a4 4 0 1 0 .1 0zM31 21a4 4 0 1 0 .1 0zM24 26l-3 5h6z",hand:"M14 44V28L8 20L12 18L17 24V8H21V22H23V5H27V22H29V8H33V24H35V13H38V32L33 44z",star:"M24 4L30 18L45 19L33 28L37 43L24 34L11 43L15 28L3 19L18 18z",fish:"M4 24Q16 8 32 22L44 12V36L32 26Q16 40 4 24zM13 21v.1",key:"M14 14a8 8 0 1 0 .1 0zM22 22H44V30M37 22V29",crown:"M6 38V14L16 24L24 8L32 24L42 14V38z"},Ih=(i,t="")=>`<svg class="ic3 ${t}" viewBox="0 0 48 48" aria-hidden="true"><path d="${Ch[i]}"/></svg>`,Nf=()=>Ut("water")?7:na("wat")?.l??1,Yr=0;function Ph(i){let t=Ri.c3_wheels,e=Math.abs(t.r[0]-t[1][0])*1.14,n=ys("wheels",2,`<div class="post"><img src="img/c3_gauge.webp" alt="A stone post with ten notches and five carved faces. From the bottom: a fool with his mouth open, a monk singing, a queen laughing, a bishop with his lips pressed together, and a king shouting."><div class="wtr"><i></i></div></div><div class="whl"><img src="img/c3_wheels.webp" alt="Two iron wheels. A heron on the plate above the left one, and a pike above the right.">${[0,1].map(r=>`<button class="spin" data-i="${r}" aria-label="${r?"The pike wheel":"The heron wheel"}" style="${Bh(t[r],e*2,e*2*1600/1100)};background-image:url(img/c3_wheels.webp);background-size:${50/e}% ${50/e/1600*1100}%;background-position:${Ci((t[r][0]-e)/(1-2*e))} ${Ci((t[r][1]-e*1600/1100)/(1-2*e*1600/1100))}"></button>`).join("")}</div>`,i,"The sluice wheels"),s=()=>{V(".wtr",n).style.height=Nf()*10+"%"};we.paint=s,s(),!Ut("water")&&!Pt()&&$t("Touch a wheel to turn it.","",3200),n.onclick=async r=>{let a=r.target.closest(".spin");if(!a||Pt()||Yr||Ut("water"))return;let o=+a.dataset.i,l=Nf();Yr=1,Rt.ratchet(),navigator.vibrate?.(20),a.style.transition="rotate 1.2s ease-in-out",a.style.rotate=parseFloat(a.style.rotate||0)+(o?-216:216)+"deg";let c=d=>{Nt.wat={l:d,n:Date.now()},it.lv=d,le(),se(!0),s()};if(o&&l<3){await Zt(900),Rt.wrong(),$t("The pike wheel sucks air, and stops. There is not enough water."),Yr=0;return}let u=o?l-3:l+5;if(Rt.water(!o),u>9){c(10),await Zt(oe?100:1500),Rt.trip(),c(1),$t("Over the top. Something gives way, and the whole moat roars out through the drain.","",5e3),await Zt(oe?50:1200),Yr=0;return}c(u),await Zt(oe?60:1500),Yr=0,sa("water"+u)===ra.water&&$n("water")}}function mp(i){let t=ys("brass",1.7777777777777777,'<div class="six">'+bh.map((r,a)=>`<button data-i="${a}"><img src="img/brass${a}.webp" alt="Brass of ${r[1]}"></button>`).join("")+'</div><div class="oneb" hidden><img alt=""><button class="quiet">Step back</button></div>',i,"Six family brasses"),e=null,n=V(".oneb",t),s=()=>{Pt()&&(e=hn.below?.vw?.x??null),n.hidden=e==null,e!=null&&(V("img",n).src=`img/brass${e}.webp`)};we.paint=s,we.x=()=>e,s(),t.onclick=r=>{if(Pt())return;let a=r.target.closest("[data-i]");if(e!=null)e=null;else if(a)e=+a.dataset.i;else return;Rt.tap(),s()}}var Uf=0;function gp(i,t){let e=bh.find(a=>a[0]===i),n=ys("kin",4/5,`<img src="img/p_${i}.webp" alt="Portrait of ${e[1]}"><p class="plate"><b>${e[1]}</b>Painted from life, ${e[2]}</p>${Ut("lie")?"":'<button class="go lift" id="sure">This one is the lie</button>'}`,t,e[1]);we.x=()=>i;let s=V("#sure",n);if(!s)return;if(Pt())return s.remove();let r=0;s.onclick=()=>{let a=Math.ceil((Uf-Date.now())/1e3);if(a>0)return Rt.tick(),$t(`Hester thumps on the floor above. Give her ${a} seconds to settle.`);if(!r){r=1,s.textContent="Lift it off the wall?";return}if(sa("lie"+i)===ra.lie)return Rt.open(),$n("lie");r=0,s.textContent="This one is the lie",Rt.wrong(),Uf=Date.now()+(oe?300:3e4),$t("Plain wall, and a great deal of dust. Upstairs, somebody thumps on the floor with the butt of a shotgun.","",5200)}}var ly=["It rings. Hollow all the way through.","It sloshes. Half full, or half empty.","A dull thud. Full to the top."];function Lh(i){let t=Ri.c3_casks,e=Math.abs(t.r[0]-t[1][0])*2.15,n=ys("casks",4/3,'<img src="img/c3_casks.webp" alt="Twelve casks on a rack, numbered in three rows of four">'+Sh.map((l,c)=>`<button class="hit rnd" data-n="${c+1}" aria-label="Cask ${c+1}" style="${Bh(t[c+1],e,e*4/3)}"></button>`).join("")+'<button class="go lift" id="pull" hidden></button>',i,"Twelve casks"),s=V("#pull",n),r=0,a=0,o=0;if(Ut("cask")){n.onclick=l=>{!Pt()&&l.target.closest(".hit")&&$t("You have found the one that matters. The rest are only casks.")};return}Pt()||$t("Touch a cask to knock on it.","",3200),n.onclick=async l=>{if(Pt()||a)return;if(l.target===s){if(!Ut("lie"))return $t("It would take two people and a crowbar. Better be sure first.");if(a=1,Rt.ratchet(),await Zt(oe?60:1300),sa("cask"+r)===ra.cask)return Rt.open(),$n("cask");Rt.wrong(),$t(`Number ${r} doesn't move. It is a cask, and it is heavy.`,"",4200),await Zt(oe?50:6e3),a=0;return}let c=l.target.closest(".hit");if(!c)return;r=+c.dataset.n;let u=Sh[r-1];Rt.knock(u),c.classList.remove("hit1"),c.offsetWidth,c.classList.add("hit1"),$t(`Number ${r}. ${ly[u]}`,"",4200),s.hidden=!Ut("lie"),s.textContent=`Pull number ${r}`}}var cy=["moon","eel","bell"],Ff=["owl","hand","star","fish","key","crown"],nr=0;function _p(i){let t=Ri.c3_junction.sym,e=ys("junct",16/9,`<img src="img/c3_junction.webp" alt="A brick chamber with three dark arches"><div class="carve" style="left:${Ci(t[0])};top:${Ci(t[1])}"></div>${["left","ahead","right"].map((r,a)=>`<button class="way w${a}" data-d="${a}">${["Left","Ahead","Right"][a]}</button>`).join("")}<div class="lid"><span></span><button class="go" id="inn">Go in, facing north</button></div><b class="blk"></b>`,i,"The tunnels");!Pt()&&Nt.jn<0&&(Nt.jn=-1);let n=()=>{let r=na("jn")??-1;e.classList.toggle("out3",r<0),V(".lid span",e).innerHTML=r<0?cy.map(a=>Ih(a)).join(""):"",V(".carve",e).innerHTML=r>=0&&r<6?Ih(Ff[r]):"",V(".carve",e).ariaLabel=Ff[r]||""};we.paint=n,n(),!Pt()&&Nt.jn<0&&$t("Three marks are cut over the way in.","",4200);let s=async()=>{e.classList.add("dk");for(let r=0;r<3;r++)Rt.foot("P"),await Zt(oe?20:330)};e.onclick=async r=>{if(Pt()||nr)return;if(r.target.id==="inn"){nr=1,await s(),Nt.jn=0,se(!0),n(),e.classList.remove("dk"),nr=0;return}let a=r.target.closest(".way");if(!a)return;nr=1;let o=Nt.jn,l=+a.dataset.d;if(await s(),sa("way"+o+l)===ra.way[o]){if(Nt.jn=o+1,se(!0),Nt.jn===6)return nr=0,$n("route");n(),e.classList.remove("dk")}else Rt.water(1),Nt.jn=-1,se(!0),n(),$t("The roof comes down, and the water comes up. You turn round and feel your way back to the cellar.","",5600),await Zt(oe?60:1600),e.classList.remove("dk");nr=0}}var hy={moon:{e:[[[2,5],[2,4]],[[2,3],[2,4]],[[3,4],[2,4]],[[2,4],[1,4]],[[3,4],[3,5]],[[3,3],[3,4]],[[3,4],[4,4]],[[3,2],[3,3]],[[3,3],[4,3]],[[2,3],[3,3]],[[3,2],[3,1]],[[3,2],[4,2]],[[2,2],[3,2]],[[2,3],[2,2]],[[2,2],[2,1]],[[2,2],[1,2]],[[2,3],[1,3]]],n:[[2,4],[3,4],[3,3],[3,2],[2,2],[2,3]],i:[2,5]},eel:{f:[[[2,3],[2,4]],[[2,4],[1,4]],[[3,4],[3,5]],[[3,4],[4,4]],[[3,3],[4,3]],[[2,3],[3,3]],[[3,2],[3,1]],[[3,2],[4,2]],[[2,2],[2,1]],[[2,2],[1,2]]]},bell:{s:[[[2,4],"owl"],[[3,4],"hand"],[[3,3],"star"],[[3,2],"fish"],[[2,2],"key"],[[2,3],"crown"]],r:[1,3]},sun:{e:[[[2,5],[2,4]],[[2,3],[2,4]],[[2,4],[3,4]],[[1,4],[2,4]],[[1,4],[1,5]],[[1,3],[1,4]],[[1,4],[0,4]],[[1,2],[1,3]],[[2,3],[1,3]],[[1,3],[0,3]],[[1,2],[1,1]],[[2,2],[1,2]],[[1,2],[0,2]],[[2,3],[2,2]],[[2,2],[2,1]],[[2,2],[3,2]],[[2,3],[3,3]]],n:[[2,4],[1,4],[1,3],[1,2],[2,2],[2,3]],i:[2,5]},hare:{f:[[[2,3],[2,4]],[[2,4],[3,4]],[[1,4],[1,5]],[[1,4],[0,4]],[[2,3],[1,3]],[[1,3],[0,3]],[[1,2],[1,1]],[[1,2],[0,2]],[[2,2],[2,1]],[[2,2],[3,2]]]},anchor:{s:[[[2,4],"fish"],[[1,4],"crown"],[[1,3],"owl"],[[1,2],"hand"],[[2,2],"star"],[[2,3],"key"]],r:[3,3]}},Ki=(i,t)=>[70+i*115,50+(t-1)*95];function uy(i){let t=hy[i],e=i,n="";if(t.e)for(let[s,r]of t.e){let a=Ki(...s),o=Ki(...r);n+=`<path class="tun" d="M${a}L${o}"/>`}if(t.e)for(let s of t.n){let r=Ki(...s);n+=`<circle class="nod" cx="${r[0]}" cy="${r[1]}" r="17"/>`}if(t.f)for(let[s,r]of t.f){let a=Ki(...s),o=Ki(...r),l=a[0]*.45+o[0]*.55,c=a[1]*.45+o[1]*.55;n+=`<path class="wav" d="M${l-21} ${c-7}q7-9 14 0t14 0t14 0M${l-21} ${c+6}q7-9 14 0t14 0t14 0"/>`}if(t.s)for(let[s,r]of t.s){let a=Ki(...s);n+=`<g transform="translate(${a[0]-17} ${a[1]-17}) scale(.71)"><path class="sym" d="${Ch[r]}"/></g>`}if(t.r){let s=Ki(...t.r);n+=`<rect class="rm" x="${s[0]-24}" y="${s[1]-24}" width="48" height="48"/><text x="${s[0]}" y="${s[1]+9}">?</text>`}if(t.i){let s=Ki(...t.i);n+=`<path class="in" d="M${s[0]} ${s[1]-14}l-15 26h30z"/><text x="${s[0]+50}" y="${s[1]+8}">in</text>`}return`<g class="gl">${n}<g transform="translate(${14+["moon","eel","bell","sun","hare","anchor"].indexOf(e)*34} 462) scale(.6)"><path class="sym" d="${Ch[e]}"/></g></g>`}function xp(i){let t=["sun","eel","anchor","moon","hare","bell"],e=ys("slides",1.6,`<div class="sheet3"><svg viewBox="0 0 600 500" role="img" aria-label="The magic lantern's picture"></svg></div><div class="rack"><p>Three at a time.</p>${t.map(r=>`<button data-g="${r}" aria-label="Glass marked with ${r}">${Ih(r)}</button>`).join("")}</div>`,i,"The magic lantern"),n=()=>na("sl")||it.sl||[],s=()=>{let r=n(),a=r.join();e.querySelectorAll("[data-g]").forEach(l=>l.classList.toggle("on",r.includes(l.dataset.g)));let o=V("svg",e);o.dataset.k===a&&o.innerHTML||(o.dataset.k=a,o.innerHTML=(r.length?'<g class="cmp" transform="translate(548 52)"><path d="M0-34L9 0L0 34L-9 0z"/><text y="-40">N</text></g>':'<text x="300" y="250">An empty circle of light.</text>')+r.map(uy).join(""))};we.paint=s,s(),e.onclick=r=>{let a=r.target.closest("[data-g]")?.dataset.g;if(!a||Pt())return;let o=[...n()];if(o.includes(a))o=o.filter(l=>l!==a);else{if(o.length>2)return $t("There is only room for three. Take one out first.");o.push(a)}Rt.plug(),Nt.sl=it.sl=o,le(),se(!0),s()}}var Of=0;function vp(i){let t=Ri.c3_shelf,e=ys("crowns",2,'<img src="img/c3_shelf.webp" alt="Five crowns on five cushions, all alike">'+[0,1,2,3,4].map(d=>`<button class="hit" data-i="${d}" aria-label="Crown ${d+1}" style="${Bh([t[d][0],t[d][1]-.01],.17,.36)}"></button>`).join("")+'<div class="turn3" hidden><div class="tt"><img alt="A crown, turning"><p></p></div><span><button class="go" id="takeit">This is the real one</button><button class="quiet" id="putit">Put it back</button></span></div>',i,"Five crowns"),n=null,s=0,r=0,a=null,o=V(".turn3",e),l=V("img",o),c=()=>{if(Pt()){let d=hn.below?.vw?.x;n=d?d[0]:null,s=d?d[1]:0}o.hidden=n==null,n!=null&&(l.src=`img/c3_t${n}_${String(s).padStart(2,"0")}.webp`,V("p",o).textContent="Crown "+["I","II","III","IV","V"][n]+". Drag to turn it."),V("#takeit",e).hidden=Ut("crown")||Pt()};we.paint=c,we.x=()=>n==null?null:[n,s],c();let u=V(".tt",o);u.onpointerdown=d=>{if(!Pt()){a=d.clientX,r=s;try{u.setPointerCapture(d.pointerId)}catch{}}},u.onpointermove=d=>{if(a==null)return;let f=u.clientWidth,g=(Math.round(r+(d.clientX-a)/f*20)%24+24)%24;g!==s&&(s=g,c())},u.onpointerup=u.onpointercancel=()=>a=null,u.tabIndex=0,u.onkeydown=d=>{let f={ArrowLeft:-1,ArrowRight:1}[d.key];f&&!Pt()&&(d.stopPropagation(),s=(s+f+24)%24,c())},e.onclick=async d=>{if(Pt())return;if(d.target.id==="putit")return n=null,Rt.gold(),c();if(d.target.id==="takeit"){let g=Math.ceil((Of-Date.now())/1e3);return g>0?$t(`Your hands are shaking. Wait ${g} seconds, and think.`):sa("real"+n)===ra.real?(Rt.gold(),$n("crown")):(Rt.glass(),Of=Date.now()+(oe?300:3e4),$t("You tap it with a fingernail, and it rings like a wine glass. One of hers.","",5200))}let f=d.target.closest(".hit");if(!(!f||n!=null)){n=+f.dataset.i,s=0,Rt.gold();for(let g=0;g<24;g++)new Image().src=`img/c3_t${n}_${String(g).padStart(2,"0")}.webp`;c()}}}var ar=(i,t)=>it[i][t]&&it[i][t]!=="skip";var wh=0,yp=0;addEventListener("pointerdown",()=>yp=Date.now(),!0);var dy=()=>[...ms[dt.role].filter(i=>i.on).map(i=>[i,"got"]),...gf[dt.role].map(i=>[i,"drop"]),...ml[dt.role].map(i=>[i,"calls"]),...Xr[dt.role].map(i=>[i,"txt"])];function bp(){if(Pt()||!Ge||!it.flags.begin)return;let i=Date.now(),t=oe?20:1e3,e=dy().filter(([r,a])=>!it[a][r.id]&&Ut(r.on)),n=0;for(let[r,a]of e)r.until&&Ut(r.until)&&(n=1,it[a][r.id]=a==="calls"||!r.keep?"skip":a==="got"?it.flags[r.until]:i,r.keep&&(a==="got"?it.seen[r.id]=1:a==="drop"&&Ll(r.id)));if(n&&(le(),El(),or()),i<wh||xn||Ut("hunt")||Vh||V("#clip")||V("#reel")||!V("#game"))return;let s=e.filter(([r,a])=>!it[a][r.id]&&it.flags[r.on]+r.after*t<=i).sort((r,a)=>it.flags[r[0].on]+r[0].after*t-it.flags[a[0].on]-a[0].after*t);for(let[r,a]of s){if(a==="calls"){if(!oe&&(De||we||i-yp<2500))continue;return wh=i+(oe?200:6e3),gy(r)}if(wh=i+(oe?200:16e3),a==="got")it.got[r.id]=i,le(),Ep(r),El();else if(a==="txt")it.txt[r.id]={at:i},le(),Rt.mail(),zf(r.who,r.msgs[0],"#1f5b45",()=>Rl(r)),or();else{it.drop[r.id]=i,le();let o=dt.role==="above";Rt.slip(),navigator.vibrate?.([30,60,30]),zf("Under the door","Hester has pushed something under the door.",o?"#8a6a22":"#40352a",()=>{nn(),en(!0),fy(r.id)})}return}}setInterval(bp,oe?90:700);function fy(i,t){Ll(i),_s(i,t)}var Sl=i=>Mh.filter(t=>t.includes(i)).map(t=>t[0]===i?t[1]:t[0]),Jr=(i,t)=>{let e=[[i,0]],n=new Set([i]);for(;e.length;){let[s,r]=e.shift();if(s===t)return r;for(let a of Sl(s))n.has(a)||(n.add(a),e.push([a,r+1]))}return 9},_l=i=>[110+i%3*190,78+(i/3|0)*136],Al=0;async function kh(){xs(),nn(),en(!0);let i=++Al,t=()=>i===Al&&!Ut("clear");for(;xn;)await Zt(80);if(!t())return;if(V("#hunt")?.remove(),mt.lock=!0,Ii("hall"),Pt()){V("#game").append(qe(`<div id="hunt" class="bigh"><h2>They are in the house.</h2><p>Look at your own phones. Don't show each other. Talk.</p></div>`));return}if(dt.role==="above"){let _=[{r:4,p:0,go:null},{r:6,p:4,go:null}],b=0,p=[0,8];Nt.men=_.map(S=>S.r),Nt.bell=null,se(!0);let m=qe(`<div id="hunt" class="plan3"><header><b>The plan of the house</b><span class="cl"></span></header><svg viewBox="0 0 600 430" role="group" aria-label="Plan of the house with nine rooms">${Mh.map(([S,h])=>`<path class="dw" d="M${_l(S)}L${_l(h)}"/>`).join("")}${gl.map((S,h)=>{let[x,T]=_l(h);return`<g class="rm3" data-r="${h}" role="button" tabindex="0" aria-label="Ring the bell in ${S.toLowerCase()}"><rect x="${x-82}" y="${T-50}" width="164" height="100" rx="5"/><text x="${x}" y="${T-22}">${S.replace("The ","").replace(/^./,w=>w.toUpperCase())}</text></g>`}).join("")}${_.map((S,h)=>`<g class="man" data-m="${h}"><circle r="17"/><path d="M-7 9Q0-6 7 9zM0-10a5 5 0 1 0 .1 0z"/></g>`).join("")}</svg><p class="how">Touch a room to ring its bell. The nearest man will go and look.</p></div>`);V("#game").append(m);let M=()=>_.forEach((S,h)=>{let[x,T]=_l(S.r);m.querySelector(`[data-m="${h}"]`).style.transform=`translate(${x+(h?30:-30)}px,${T+18}px)`});M();let I=S=>{if(Date.now()<b){Rt.tick();return}Rt.house(),b=Date.now()+(oe?300:8e3),Nt.bell={r:S,n:Date.now()},se(!0);let h=_.filter(T=>!T.go).concat(_).sort((T,w)=>Jr(T.r,S)-Jr(w.r,S))[0];p.includes(S)||(h.go={r:S,stay:3});let x=m.querySelector(`[data-r="${S}"]`);x.classList.add("rung"),setTimeout(()=>x.classList.remove("rung"),2200)};m.querySelector("svg").onclick=S=>{let h=S.target.closest(".rm3");h&&I(+h.dataset.r)},m.querySelector("svg").onkeydown=S=>{if(S.key==="Enter"||S.key===" "){let h=S.target.closest(".rm3");h&&I(+h.dataset.r)}};let E=setInterval(()=>{if(!t())return clearInterval(E);let S=Math.max(0,b-Date.now());V(".cl",m).textContent=S?`The bells are settling. ${Math.ceil(S/1e3)}`:"Ready to ring.",m.classList.toggle("wait",S>0)},200);it.seen.q1||(it.seen.q1=1,le(),ps("q1",{phone:!1,secs:Ei.q1}),$t(ta("q1"),"",7500));let C=0;for(;await Zt(oe?260:2900),!!t();){if(!In("below"))continue;C++;let S=_[C%2],h=null;if(S.go)S.r===S.go.r?--S.go.stay<=0&&(S.go=null):h=Sl(S.r).filter(x=>!p.includes(x)).sort((x,T)=>Jr(x,S.go.r)-Jr(T,S.go.r))[0];else{let x=Sl(S.r).filter(T=>!p.includes(T)&&T!==S.p&&T!==_[1-C%2].r);x.length&&(h=x[Math.floor(Math.random()*x.length)])}h!=null&&(S.p=S.r,S.r=h),Nt.men=_.map(x=>x.r),se(!0),M()}m.remove();return}Nt.at=0,Nt.key=it.key?1:0,Nt.win=0,se(!0);let e=qe('<div id="hunt" class="run3"><img alt=""><div class="sh"></div><header><b></b><span></span></header><p class="ear" aria-live="polite"></p><div class="ex"></div><button class="go" id="hold3" hidden><i></i><span></span></button></div>');V("#game").append(e);let n=V("#hold3",e),s=0,r=0,a=Date.now(),o=0,l=0,c=0,u=()=>Nt.at===2&&!Nt.key?["Take the gate key",4]:Nt.at===6&&Nt.key?["Wind down the bridge",6]:null,d=()=>{let _=Nt.at;V("img",e).src=`img/c3_r${_}.webp`,V("header b",e).textContent=gl[_],V("header span",e).textContent=Nt.key?"You have the gate key.":"You need the gate key, from the kitchen.",V(".ex",e).innerHTML=Sl(_).filter(p=>p!==8).map(p=>`<button data-r="${p}">${gl[p]}</button>`).join("");let b=u();s=0,n.hidden=!b,b&&(V("span",n).textContent=b[0]+" (hold)")};d();let f=async()=>{o=1,r=0,Rt.sting(),navigator.vibrate?.([60,40,160]),e.classList.add("got"),$t("A torch in your face. You run.","",3600),it.seen.q2||(it.seen.q2=1,ps("q2",{phone:!1,secs:Ei.q2})),await Zt(oe?150:1900),Nt.at=0,se(!0),d(),e.classList.remove("got"),o=0};e.onclick=async _=>{let b=_.target.closest("[data-r]");!b||o||(o=1,r=0,Rt.foot("C"),e.classList.add("mv"),await Zt(oe?60:650),Nt.at=+b.dataset.r,se(!0),d(),e.classList.remove("mv"),o=0,c=0,Nt.at===6&&!Nt.key&&$t("The bridge winch. It is locked, and the key is in the kitchen.","",3600))},n.onpointerdown=_=>{try{n.setPointerCapture(_.pointerId)}catch{}r=1},n.onpointerup=n.onpointercancel=n.onlostpointercapture=()=>r=0,n.oncontextmenu=_=>_.preventDefault(),n.onkeydown=_=>{(_.key===" "||_.key==="Enter")&&(r=1)},n.onkeyup=()=>r=0;let g=setInterval(()=>{if(!t()){clearInterval(g),e.remove();return}let _=Date.now(),b=Math.min(.5,(_-a)/1e3);a=_;let p=na("men"),m=p?Math.min(...p.map(I=>Jr(I,Nt.at))):9;if(V(".ear",e).textContent=p?m===0?"He is in the room.":m===1?"Footsteps, just through a door.":m===2?"Somebody is moving, not far away.":"Quiet.":"Listening.",e.classList.toggle("hot",m<=1),m<3&&_-l>(m<2?620:950)&&(l=_,Rt.limp([.9,.5,.15][m])),m===0&&!o&&Nt.at!==0){if(c||(c=_),_-c>(oe?300:900))return c=0,f()}else c=0;let M=u();if(M&&r&&!o){let I=Math.floor(s*2);s+=b*(oe?8:1),Math.floor(s*2)!==I&&Rt.tick(),s>=M[1]&&(r=0,s=0,Nt.at===2?(Nt.key=1,it.key=1,le(),Rt.keys(),se(!0),d(),$t("The gate key. It weighs as much as a shoe.","",3200)):(Nt.win=1,se(!0),Rt.door(),$n("clear")))}else r||(s=Math.max(0,s-b*2));M&&(V("i",n).style.width=Ci(Math.min(1,s/M[1])))},100)}var Bf={print:"Give it to the papers",quiet:"Put it back, and say nothing"};async function zh(){for(Al++,xs(),nn(),en(!0),V("#hunt")?.remove();xn;)await Zt(80);if(Ut("out"))return;V("#choice")?.remove(),mt.lock=!0,Pt()||ps("g1",{phone:!1,secs:Ei.g1});let i=qe(`<div id="choice"><p class="sub">The bridge is down. The men have gone the long way round, into the moat. It is getting light.</p><h2>You have the crown of England in a cushion cover.</h2>${Pt()?"<p>Choose together, on your phones.</p>":`<div class="two3"><button data-v="print"><b>${Bf.print}</b>Everybody will know: Quill, the Keeper, Cressida. And Imogen.</button><button data-v="quiet"><b>${Bf.quiet}</b>Nobody will ever know, and Quill will have to live with that.</button></div><p class="st3" aria-live="polite">You both have to choose the same one.</p>`}</div>`);if(V("#game").append(i),Pt())return;let t=dt.role==="above"?"va":"vb",e=dt.role==="above"?"vb":"va";i.onclick=s=>{let r=s.target.closest("[data-v]")?.dataset.v;r&&(Rt.tap(),Nt[t]=r,se(!0))};let n=setInterval(()=>{if(Ut("out")||!i.isConnected)return clearInterval(n);let s=Nt[t],r=na(e);i.querySelectorAll("[data-v]").forEach(a=>a.classList.toggle("on",a.dataset.v===s)),V(".st3",i).textContent=s?r?s===r?"Done.":"They have chosen the other one. Talk about it.":"Waiting for the other one of you.":r?"The other one of you has chosen. Talk about it.":"You both have to choose the same one.",s&&s===r&&(clearInterval(n),dt.role==="below"&&($n(s),$n("out")))},200)}async function Gh(i){Al++,xs(),en(!0),nn(),V("#hunt")?.remove(),V("#choice")?.remove(),Ii("off"),mt&&(mt.target.dim=0);let t=Ut("print");i||(await Zt(900),Pt()&&(Nt.film=3,se(!0)),mt&&(mt.off=!0),oe||await Pl(!1,t?"print":"quiet")),Pt()&&(Nt.film=4,se(!0)),mt&&(mt.off=!0);let e='<video muted playsinline loop autoplay src="img/c3abbey.mp4"></video>';if(Pt()){cn.innerHTML=`<main id="end" class="big-end">${e}<div class="veil"></div><div class="lob"><h1>The Crown</h1><p class="sub">${t?"Everybody knows.":"Nobody knows."}</p><h2>The end</h2></div></main>`;return}cn.innerHTML=`<main id="end"><img src="img/end.webp" alt=""><div class="veil"></div><div class="lob"><p class="sub">${t?"The story runs to eleven pages. Your names are not in it. You asked for that.":"Eight days later, you watch it on the television with everybody else."}</p><article class="lastmail"><header><b>${t?"Imogen Vale":"Lady Cressida Ashcombe"}</b><time>Sat</time></header>${t?"<p>Two policemen came, and they were very polite. One of them asked me to sign his newspaper.</p><p>I have been offered a job at the Tower. They would like somebody who can tell the difference.</p>":"<p>I watched it with the sound off. She wore it beautifully.</p><p>Rupert has resigned to spend more time with his husband. I believe that the man with the yacht has bought a very nice piece of glass.</p>"}</article><h2>The end</h2><p class="fine">That is the end of The Crown. There is one other way that it could have gone.</p><button class="quiet" id="again">Play this chapter again</button><a class="quiet" href="../">Go to chapter one</a><button class="quiet" id="hm">Go to the start screen</button></div></main>`,Rt.mail(),V("#again").onclick=async n=>{let s=n.target;if(!s.dataset.s){s.dataset.s=1,s.textContent="Tap again to restart both phones";return}jf()},V("#hm").onclick=Kf}async function ir(){for(;xn;)await Zt(80)}function Mp(i){if(i==="begin")return op();if(!Ge||!mt)return;Ap(),Dl();let t=dt.role==="below",e=Pt();e&&(sr=""),i==="water"&&(async()=>(await Zt(500),en(!0),t||e?(await ir(),await Promise.all([rr("c3door"),Me==="W"?mt.relayer(lp("W")).catch(()=>{}):0]),t&&$t("The door has floated up into the roof. There is a cellar behind it.","",6e3)):(Rt.latch(),$t("A chain runs in the wall. The bolt on the gallery door slides back.","",6e3))))(),i==="lie"&&(async()=>{if(nn(),en(!0),t&&!e)return $t("Upstairs, something heavy comes off a wall.","",5e3);await Zt(300),await ir(),await rr("c3pic"),!t&&!e&&$t("There is a hole behind it, and a flat box of glass slides. You take them back to the lantern in the study.","",7500)})(),i==="cask"&&(async()=>{if(nn(),en(!0),!t&&!e)return $t("A long way under the floor, something rolls.","",5e3);if(await Zt(300),await ir(),await rr("c3cask"),await Zt(500),Me==="C"){let n=[+mt.pos.x.toFixed(2),+mt.pos.y.toFixed(2)];await ir(),await _n("C",!1,n),t&&mt.face(Kv("tunnel"))}t&&$t("There is a hole behind number nine, and cold air coming out of it.","",6e3)})(),i==="route"&&(async()=>{nn();let n=we;en(!0),t?(await Zt(300),await ir(),await _n("V"),$t("A small stone room. Candles, still burning. Somebody has been paying for those.","",7e3)):e||$t("They have gone quiet down there.","",4500)})(),i==="crown"&&(async()=>{if(nn(),en(!0),!t&&!e)return $t("Lamps in the lane. Then no lamps in the lane.","",6e3);await Zt(300),await ir(),await rr("c3crown"),t&&$t("It is much heavier than the others.","",6e3)})(),i==="hunt"&&(async()=>(e||$t(t?"The study says that there are two men in the house. You are on the boat stair, with a crown in a cushion cover.":"Two men with torches, on the wrong side of the moat. They have found the back door.","",6e3),await Zt(oe?50:2200),kh()))(),i==="clear"&&(async()=>(await Zt(oe?50:1800),zh()))(),i==="out"&&Gh()}var Th=0;function py(i,t){!Ge||!mt||(dt.role==="above"&&t.wat&&t.wat.n!==Th&&(Th&&!Pt()&&!Ut("water")&&(Rt.water(1),vs("The pipes knock. Somebody is moving the moat.")),Th=t.wat.n),we?.paint?.())}var Yn='<button class="bk"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>Back</button>';function vn(i,t,e,n=""){De&&(De.end&&De.end(),e=e||De.back);let s=V("#sheet");s.hidden=!1,s.className=i,s.innerHTML=`<div class="card" role="dialog" aria-modal="true">${t}</div>`,De={k:i,back:e,show:n},requestAnimationFrame(()=>s.classList.add("in")),s.onclick=r=>{(r.target===s||r.target.closest(".bk")&&!r.target.closest(".bk").onclick)&&nn()},V(".bk",s)?.focus({preventScroll:!0})}function nn(){if(!De)return;let i=De;De=null,i.end&&i.end();let t=V("#sheet");t.classList.remove("in"),setTimeout(()=>{De||(t.hidden=!0,t.innerHTML="")},260),Rt.tap(),i.back&&i.back()}addEventListener("keydown",i=>{i.key==="Escape"&&(De?nn():we&&en())});var Ll=i=>{it.papers.includes(i)||(it.papers.push(i),le())},Sp=i=>{let t=$i[i];return`<div class="${t.k}">${t.img?`<img src="img/${t.img}.webp" alt=""><details><summary>Read as text</summary>${t.h}</details>`:t.h}</div>`};function _s(i,t,e){Ll(i),Rt.paper(),vn("doc",`<header>${Yn}<h2>${$i[i].t}</h2></header><div class="body">${Sp(i)}</div>`,t,"doc:"+i),$i[i].k.includes("lens")&&my(),e&&(V("#sheet .bk").onclick=()=>{let n=De.back;De.back=null,e(n)})}function wp(i,t,e){vn("list",`<header>${Yn}<h2>${t}</h2></header><div class="body rows">${i.map(n=>`<button data-d="${n}">${$i[n].t}</button>`).join("")||'<p class="none">Nothing yet. Anything you look at closely is kept here.</p>'}</div>`,e),V("#sheet .rows").onclick=n=>{let s=n.target.closest("[data-d]");s&&_s(s.dataset.d,null,r=>wp(i,t,r))}}function my(){let i=V("#sheet .lens img"),t=V("#sheet .body");if(!i)return;let e=qe('<p class="tipl">Tap to look closer</p>');i.after(e),i.onclick=n=>{let s=i.getBoundingClientRect(),r=(n.clientX-s.left)/s.width,a=(n.clientY-s.top)/s.height,o=i.parentNode.classList.toggle("near");e.textContent=o?"Drag to look around. Tap to step back.":"Tap to look closer",o&&(t.scrollLeft=r*i.clientWidth-t.clientWidth/2,t.scrollTop=a*i.clientHeight-t.clientHeight/2)}}function Tp(){let i=[["prologue","The film at the beginning"],...Object.keys(Rh).filter(e=>it.played[e]).map(e=>[e,Rh[e].t])],t=(dt.role==="below"?[["W","The undercroft",Ut("water")],["C","The cellar",Ut("water")],["V","The room behind the cask",Ut("route")]]:[["S","The study",Ut("water")],["G","The gallery",Ut("water")]]).filter(e=>e[2]&&e[0]!==Me&&!Ut("hunt"));vn("list book",`<header>${Yn}<h2>Notebook</h2></header><div class="body"><p class="now"><b>${Xf()}</b>${_f[$f()]||""}</p>${t.length?'<h3>Go to</h3><div class="rows">'+t.map(e=>`<button data-g="${e[0]}">${e[1]}</button>`).join("")+"</div>":""}<h3>Papers and finds</h3><div class="rows">${[...it.papers].reverse().map(e=>`<button data-d="${e}">${$i[e].t}</button>`).join("")}</div><h3>Watch and listen again</h3><div class="rows">${i.map(e=>`<button data-f="${e[0]}">${e[1]}</button>`).join("")}<button data-ph="1">Calls and texts</button></div></div>`),V("#sheet .body").onclick=async e=>{let n=e.target.closest("button");if(!n)return;let s=n.dataset;if(s.d)return _s(s.d,null,r=>Tp());if(s.g)return nn(),en(!0),_n(s.g);if(s.ph)return Nl();if(s.f){if(Ut("hunt"))return $t("Not now.");nn();let r=cp[Me];s.f==="prologue"?(V("#game").append(qe('<div id="reel"></div>')),await Pl(!0),V("#reel").remove(),Ii(r)):await rr(s.f)}}}function Ap(){if(!Pt()){for(let i of ms[dt.role])!i.on&&!it.got[i.id]&&(it.got[i.id]=Date.now(),i.old||Ep(i));le(),El()}}var kf=()=>ms[dt.role].filter(i=>ar("got",i.id)&&!it.seen[i.id]&&!i.old).length;function El(){let i=V("#mail em");i&&(i.hidden=!kf(),i.textContent=kf())}function Ep(i){Rt.mail(),navigator.vibrate?.(40),V(".push")?.remove();let t=qe(`<button class="push"><i style="background:${i.from.c}">${i.from.n[0]}</i><span><b>${i.from.n}</b>${i.subject}</span></button>`);t.onclick=()=>{t.remove(),Zr(i.id)},V("#game").append(t),setTimeout(()=>{t.classList.add("bye"),setTimeout(()=>t.remove(),400)},9e3)}function Zr(i,t){let e=ms[dt.role].filter(r=>ar("got",r.id)).sort((r,a)=>(r.old?1:0)-(a.old?1:0)||it.got[a.id]-it.got[r.id]),n=r=>r.time||Xf(it.got[r.id]),s=e.find(r=>r.id===i);if(!s){vn("mail",`<header>${Yn}<h2>Post</h2></header><div class="body inbox">${e.map(r=>`<button data-m="${r.id}" class="${it.seen[r.id]||r.old&&it.seen[r.id]?"":"new"}"><i style="background:${r.from.c}">${r.from.n.replace("The ","")[0]}</i><span><b>${r.from.n}</b><time>${n(r)}</time><strong>${r.subject}</strong><small>${r.html.replace(/<h3>.*?<\/h3>|<p class="kick">.*?<\/p>/g,"").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim().slice(0,90)}</small></span></button>`).join("")}</div>`,t),V(".inbox").onclick=r=>{let a=r.target.closest("[data-m]");a&&(Rt.tap(),Zr(a.dataset.m))};return}it.seen[s.id]=1,le(),El(),vn("mail",`<header>${Yn}<h2>Post</h2></header><div class="body msg"><h1>${s.subject}</h1><div class="from"><i style="background:${s.from.c}">${s.from.n.replace("The ","")[0]}</i><span><b>${s.from.n}</b><small>${s.from.a}</small></span><time>${n(s)}</time></div><div class="mbody">${s.html}</div></div>`,null,"mail:"+s.id),V("#sheet .bk").onclick=()=>Zr(),V(".mbody").onclick=r=>{let a=r.target.closest("[data-doc]");a&&_s(a.dataset.doc,null,o=>Zr(s.id,o))}}function Rp(){let i=$f(),t=xf[dt.role][i]||[],e=it.hints[i]||0;vn("hint",`<header>${Yn}<h2>Hints</h2></header><div class="body">${t.slice(0,e).map(s=>`<p>${s}</p>`).join("")||'<p class="none">Try each other first. Read out what you can see, even the dull parts.</p>'}${e<t.length?`<button class="go" id="more">${e?"Tell us more":"Give us a hint"}</button>`:'<p class="none">That is every hint for this part.</p>'}<button class="quiet dk" id="gl">Show me what I can touch here</button></div>`),V("#gl").onclick=()=>{nn(),en(!0),mt.lock=!1,hp()};let n=V("#more");n&&(n.onclick=()=>{it.hints[i]=e+1,le(),Rt.tap(),Rp()})}window.__t={dues:Dl,touch:up,glint:hp,shut:()=>{nn(),en()},busy:()=>xn,pt:rp,clip:rr,scr:()=>hn,node:()=>Me,still:()=>we?.cls,S:()=>it,live:Nt,flag:$n,me:dt,go:i=>_n(i),peer:()=>di,view:()=>mt};var Dh,Vh=null,Nh=0,ta=i=>vf[i]||"";function xs(){Nh++,Vh=null,clearTimeout(Dh),pl(!1);let i=V("#ring");i&&(tr(),i.remove())}function Dl(){bp(),!Pt()&&Ge&&or()}var or=()=>{let i=V("#tel em");if(!i)return;let t=Xr[dt.role].filter(e=>ar("txt",e.id)&&!it.txt[e.id].read).length+ml[dt.role].filter(e=>it.calls[e.id]==="vm").length;i.hidden=!t,i.textContent=t};function zf(i,t,e,n){V(".push")?.remove();let s=qe('<button class="push"><i></i><span><b></b><u></u></span></button>');V("i",s).style.background=e,V("i",s).textContent=/^\d/.test(i)?"?":i[0],V("b",s).textContent=i,V("u",s).textContent=t,s.onclick=()=>{s.remove(),n()},V("#game").append(s),setTimeout(()=>{s.classList.add("bye"),setTimeout(()=>s.remove(),400)},9e3)}function gy(i){Vh=i.id;let t=++Nh;fl([i.say,...i.asks.map(s=>s[1]),i.then].filter(Boolean));let e=qe(`<div id="ring" role="dialog" aria-label="Incoming call"><div class="av" style="background:${i.c}"><svg viewBox="0 0 24 24"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 3.600-6 8-6s8 2 8 6"/></svg></div><h2>${i.who}</h2><p id="cst">${i.sub||"Incoming call"}</p><div class="lines" aria-live="polite"></div><div class="btns"><button class="no"><i></i>Decline</button><button class="yes"><i></i>Answer</button></div></div>`);V("#game").append(e),pl(!0);let n=()=>{it.calls[i.id]="vm",le(),xs(),or(),$t("Missed call. They are leaving a message.")};Dh=setTimeout(n,oe?6e3:24e3),V(".no",e).onclick=n,V(".yes",e).onclick=async()=>{clearTimeout(Dh),pl(!1),Rt.tap(),it.calls[i.id]="done",le(),e.classList.add("live");let s=()=>t===Nh,r=Date.now(),a=V("#cst",e),o=setInterval(()=>{if(!s())return clearInterval(o);let d=(Date.now()-r)/1e3|0;a.textContent=`${d/60|0}:${String(d%60).padStart(2,"0")}`},500),l=V(".lines",e),c=V(".btns",e),u=async d=>{l.textContent=ta(d),await(oe?Zt(250):ps(d,{secs:Ei[d]}))};if(c.innerHTML='<button class="no"><i></i>Hang up</button>',V(".no",c).onclick=xs,await Zt(oe?50:500),await u(i.say),!!s()){if(i.asks.length){let d=qe('<div class="asks"></div>');i.asks.forEach(([g],_)=>{let b=qe("<button></button>");b.textContent=g,b.dataset.a=_,d.append(b)}),e.insertBefore(d,c);let f=await new Promise(g=>d.onclick=_=>{let b=_.target.closest("button");b&&g(+b.dataset.a)});if(Rt.tap(),d.remove(),!s()||(await u(i.asks[f][1]),!s())||(await Zt(oe?50:450),await u(i.then),!s()))return}a.textContent="Call ended",clearInterval(o),await Zt(oe?100:1100),s()&&xs()}}}function Nl(){let i=ml[dt.role].filter(e=>ar("calls",e.id)),t=Xr[dt.role].filter(e=>ar("txt",e.id));vn("list tel",`<header>${Yn}<h2>Phone</h2></header><div class="body rows">${t.map(e=>`<button data-t="${e.id}"><b>${e.who}</b><small>${it.txt[e.id].r!==void 0?e.asks[it.txt[e.id].r][1]:e.msgs.at(-1)}</small></button>`).join("")}${i.map(e=>{let n=it.calls[e.id];return`<button data-v="${e.id}"><b>${e.who}</b><small>${n==="vm"?"New voicemail":n==="heard"?"Voicemail":"Play the call back"}</small></button>`}).join("")}${!t.length&&!i.length?'<p class="none">No calls and no texts yet.</p>':""}</div>`),V("#sheet .rows").onclick=e=>{let n=e.target.closest("button");n&&(n.dataset.t?Rl(Xr[dt.role].find(s=>s.id===n.dataset.t)):_y(i.find(s=>s.id===n.dataset.v)))}}function _y(i){it.calls[i.id]==="vm"&&(it.calls[i.id]="heard"),le(),or(),vn("list vm",`<header>${Yn}<h2>${i.who}</h2></header><div class="body"><div class="wave">${Array.from({length:44},(t,e)=>`<i style="height:${14+Math.abs(Math.sin(e*1.7)*Math.cos(e*.6))*46|0}px"></i>`).join("")}</div><button class="go" id="pl">Play message</button><details><summary>Read as text</summary>${i.vm.map(t=>`<p>${ta(t)}</p>`).join("")}</details></div>`),De.end=()=>{xl++,tr()},V("#sheet .bk").onclick=Nl,V("#pl").onclick=async()=>{let t=++xl,e=V(".wave"),n=V("#pl");e.classList.add("on"),n.textContent="Playing";for(let s of i.vm){if(t!==xl)return;await ps(s,{secs:Ei[s]})}t===xl&&(e.classList.remove("on"),n.textContent="Play again")}}var xl=0;function Rl(i){let t=it.txt[i.id];t.read=1,le(),or();let e=t.r!==void 0;vn("sms",`<header>${Yn}<h2>${i.who}</h2></header><div class="body chat">${i.msgs.map(s=>`<p>${s}</p>`).join("")}${e?`<p class="me">${i.asks[t.r][0]}</p>${t.back?`<p>${i.asks[t.r][1]}</p>`:'<p class="dots"><i></i><i></i><i></i></p>'}`:""}</div>${e?"":`<footer class="asks">${i.asks.map((s,r)=>`<button data-a="${r}">${s[0]}</button>`).join("")}</footer>`}`),V("#sheet .bk").onclick=Nl;let n=V("#sheet footer");n&&(n.onclick=s=>{let r=s.target.closest("[data-a]");r&&(t.r=+r.dataset.a,le(),Rt.tap(),Rl(i),setTimeout(()=>{t.back=1,le(),De?.k==="sms"&&(Rt.mail(),Rl(i))},oe?200:2100))})}var Hh=()=>{let i=ui(Ln),t=i==="below"?"above":"below";return hn[i]?.vw&&(In(i)||!hn[t]?.vw)?hn[i].vw:hn[t]?.vw||hn[i]?.vw};async function xy(){cn.innerHTML='<div id="game" class="bigscreen"><div id="view"></div><div class="vig"></div><div id="still" hidden></div><div id="hud"><div id="link"><i></i><span></span></div></div><div id="caption" role="status"></div><div id="sheet" hidden></div></div>',ap();let i=Hh();if(await _n(i?.n||"W",!0,i?.at),mt.lock=!0,Cl(),Ut("out"))return Gh(1);if(Ut("clear"))return zh();if(Ut("hunt"))return kh();ea()}var Gf={wheels:Ph,brass:mp,kin:i=>gp(Hh()?.x||"ambrose",i),casks:Lh,junct:_p,slides:xp,crowns:vp},sr="",Vf="";function ea(){let i=Hh();if(!(!i||!mt||Ut("out")||Ut("hunt")||mt.off)){if(mt.lock=!0,mt.remote=i,i.n&&i.n!==Me){if(xn)return;mt.remote=null,sr="",_n(i.n,!1,i.at).then(()=>{mt.lock=!0,ea()});return}if(i.s!==sr&&(sr=i.s,en(!0),Gf[sr]&&(Gf[sr](),V("#still").inert=!0)),we?.paint?.(),i.d!==Vf){Vf=i.d,De&&nn();let[t,e]=(i.d||"").split(":");if(t==="doc"&&$i[e])vn("doc",`<header><h2>${$i[e].t}</h2></header><div class="body">${Sp(e)}</div>`);else if(t==="mail"){let n=[...ms.below,...ms.above].find(s=>s.id===e);n&&vn("mail",`<header><h2>Post</h2></header><div class="body msg"><h1>${n.subject}</h1><div class="mbody">${n.html}</div></div>`)}}}}setInterval(()=>{if(Pt()||!mt||!Me||!In("screen"))return;let i=JSON.stringify(ep());i!==Hf&&(Hf=i,se())},100);var Hf="";if(gs.has("preview")){document.body.classList.add("preview");let i="T"+Math.random().toString(36).slice(2,7).toUpperCase();cn.innerHTML=["below","screen","above"].map(t=>`<iframe class="${t}" title="${t}" src="?local&room=${i}&role=${t}&with=any" allow="autoplay"></iframe>`).join("")}else"ontouchstart"in window&&document.addEventListener("gesturestart",i=>i.preventDefault()),tp();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
