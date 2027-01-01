var Yl=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var De=Yl(()=>{});function Bp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function zp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function fd(){let i=Sr("canvas");return i.style.display="block",i}function jc(...i){let t="THREE."+i.shift();ks?ks("log",t,...i):console.log(t,...i)}function pd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Gt(...i){i=pd(i);let t="THREE."+i.shift();if(ks)ks("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function zt(...i){i=pd(i);let t="THREE."+i.shift();if(ks)ks("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ii(...i){let t=i.join(" ");t in hu||(hu[t]=!0,Gt(...i))}function md(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Vr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]).toLowerCase()}function ne(i,t,e){return Math.max(t,Math.min(e,i))}function Hp(i,t){return(i%t+t)%t}function Kl(i,t,e){return(1-e)*i+e*t}function sl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Qc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Qc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Vp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Qc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function Wp(){let i={enabled:!0,workingColorSpace:us,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ce&&(s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ce&&(s.r=Os(s.r),s.g=Os(s.g),s.b=Os(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$n?br:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[us]:{primaries:t,whitePoint:n,transfer:br,toXYZ:du,fromXYZ:fu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:t,whitePoint:n,transfer:ce,toXYZ:du,fromXYZ:fu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),i}function Mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Os(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function tc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Gt("Texture: Unable to serialize Texture."),{})}function rc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function fc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ls.fromArray(i,r);let a=s.x*Math.abs(ls.x)+s.y*Math.abs(ls.y)+s.z*Math.abs(ls.z),l=t.dot(ls),c=e.dot(ls),u=n.dot(ls);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}function am(i,t,e,n,s,r,o,a){let l;if(t.side===rn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Wi,a),l===null)return null;Do.copy(a),Do.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Do);return c<e.near||c>e.far?null:{distance:c,point:Do.clone(),object:i}}function No(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Ao),i.getVertexAttribute("position",l,Eo),i.getVertexAttribute("position",c,Ro);let u=am(i,t,e,n,Ao,Eo,Ro,Eu);if(u){let f=new W;Ar.getBarycoord(Eu,Ao,Eo,Ro,f),s&&(i.getVertexAttribute("uv",a,Co),i.getVertexAttribute("uv",l,Io),i.getVertexAttribute("uv",c,Po),u.uv=new Kt().addScaledVector(Co,f.x).addScaledVector(Io,f.y).addScaledVector(Po,f.z)),r&&(i.getVertexAttribute("uv1",a,Co),i.getVertexAttribute("uv1",l,Io),i.getVertexAttribute("uv1",c,Po),u.uv1=new Kt().addScaledVector(Co,f.x).addScaledVector(Io,f.y).addScaledVector(Po,f.z)),o&&(i.getVertexAttribute("normal",a,wu),i.getVertexAttribute("normal",l,Tu),i.getVertexAttribute("normal",c,Au),u.normal=new W().addScaledVector(wu,f.x).addScaledVector(Tu,f.y).addScaledVector(Au,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new W,materialIndex:0};Ar.getNormal(Ao,Eo,Ro,d.normal),u.face=d,u.barycoord=f}return u}function xs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Cu(s))s.isRenderTargetTexture?(Gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Cu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ke(i){let t={};for(let e=0;e<i.length;e++){let n=xs(i[e]);for(let s in n)t[s]=n[s]}return t}function Cu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function cm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function th(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}function Ns(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Fo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function vd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function dm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function fm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=vd(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=dm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}function Iu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Pu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function ih(i,t,e,n){let s=Mm(n);switch(e){case Wc:return i*t;case qc:return i*t/s.components*s.byteLength;case Ta:return i*t/s.components*s.byteLength;case qi:return i*t*2/s.components*s.byteLength;case Aa:return i*t*2/s.components*s.byteLength;case Xc:return i*t*3/s.components*s.byteLength;case qn:return i*t*4/s.components*s.byteLength;case Ea:return i*t*4/s.components*s.byteLength;case Or:case Br:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case kr:case zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ca:case Pa:return Math.max(i,16)*Math.max(t,8)/4;case Ra:case Ia:return Math.max(i,8)*Math.max(t,8)/2;case La:case Da:case Ua:case Fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Na:case Hr:case Oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ka:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case za:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ha:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ga:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Va:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Wa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Xa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case qa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case $a:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ja:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Za:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ka:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ja:case Qa:case tl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case el:case nl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Gr:case il:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Mm(i){switch(i){case xn:case zc:return{byteLength:1,components:1};case Ys:case Hc:case Xn:return{byteLength:2,components:1};case Sa:case wa:return{byteLength:2,components:4};case Wn:case Ma:case Cn:return{byteLength:4,components:1};case Gc:case Vc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Nu,Tc,Uu,Nr,Fu,qs,Wi,rn,on,ms,$s,Ac,Ec,Rc,Ou,gs,Bu,ku,zu,Hu,Gu,Vu,Wu,Xu,Cc,Ic,qu,$u,Yu,Ju,Zu,Ku,ju,Qu,td,Go,Vo,Wo,Bs,Xo,qo,$o,Yo,Pc,ed,nd,li,Lc,Dc,Nc,ya,Uc,Fc,Oc,Bc,Ti,Xi,Ur,Fr,Jo,An,Zo,Me,ba,kc,Be,id,Ai,xn,zc,Hc,Ys,Ma,Wn,Cn,Xn,Sa,wa,_s,Gc,Vc,Wc,Xc,qn,si,ci,qc,Ta,qi,Aa,Ea,Or,Br,kr,zr,Ra,Ca,Ia,Pa,La,Da,Na,Ua,Fa,Hr,Oa,Ba,ka,za,Ha,Ga,Va,Wa,Xa,qa,$a,Ya,Ja,Za,Ka,ja,Qa,tl,el,nl,Gr,il,yr,Ko,zo,vc,yc,bc,Mc,sd,$c,rd,$n,ln,us,br,ce,Ho,od,ad,ld,cd,Yc,hd,ud,Jc,Zc,dd,Kc,En,Mr,kp,hu,ks,gd,ri,Ye,Zl,jo,sh,Kt,oi,rh,W,jl,uu,oh,Wt,Ql,du,fu,ee,ws,Qo,Xp,zs,qp,ec,Ze,ah,ge,ta,mn,wr,ea,va,Ae,Ts,Bn,$p,Yp,Ni,mo,fn,pu,mu,Bi,Tr,Jp,gu,As,gi,go,gr,Zp,Kp,_u,xu,vu,yu,jp,Es,nc,ic,sc,ai,bi,Qp,Hs,_d,kn,os,oe,Je,ki,zn,_i,oc,xi,Rs,Cs,bu,ac,lc,cc,hc,uc,dc,Ar,Si,vi,Hn,_o,Is,Ps,Ls,Ui,Fi,as,_r,xo,vo,ls,tm,Ce,yo,em,Ve,Er,Rr,Rn,nm,xr,pc,Gs,im,Tn,mc,Ds,pn,vr,ei,bo,Mo,Vn,gc,sm,rm,Gn,om,ds,yi,_c,So,wo,na,fs,Mu,cs,To,Su,Ao,Eo,Ro,wu,Tu,Au,Co,Io,Po,xc,Lo,Eu,Do,sn,Vs,hs,lm,Uo,ps,Ru,ia,Cr,wi,Ir,Pr,Ws,zi,xd,hm,um,gn,sa,ra,oa,Hi,aa,la,ca,ha,_n,Gi,ua,da,fa,Lr,Vi,pa,ma,yd,ga,Oo,Bo,ni,Dr,Oi,Lu,Du,nn,_a,Us,Fs,Xs,xa,eh,pm,nh,mm,gm,_m,xm,vm,ym,bm,ko,Sc,me,Ay,lh,wc,ch=Yl(()=>{De();Nu=0,Tc=1,Uu=2,Nr=1,Fu=2,qs=3,Wi=0,rn=1,on=2,ms=0,$s=1,Ac=2,Ec=3,Rc=4,Ou=5,gs=100,Bu=101,ku=102,zu=103,Hu=104,Gu=200,Vu=201,Wu=202,Xu=203,Cc=204,Ic=205,qu=206,$u=207,Yu=208,Ju=209,Zu=210,Ku=211,ju=212,Qu=213,td=214,Go=0,Vo=1,Wo=2,Bs=3,Xo=4,qo=5,$o=6,Yo=7,Pc=0,ed=1,nd=2,li=0,Lc=1,Dc=2,Nc=3,ya=4,Uc=5,Fc=6,Oc=7,Bc=300,Ti=301,Xi=302,Ur=303,Fr=304,Jo=1e3,An=1001,Zo=1002,Me=1003,ba=1004,kc=1005,Be=1006,id=1007,Ai=1008,xn=1009,zc=1010,Hc=1011,Ys=1012,Ma=1013,Wn=1014,Cn=1015,Xn=1016,Sa=1017,wa=1018,_s=1020,Gc=35902,Vc=35899,Wc=1021,Xc=1022,qn=1023,si=1026,ci=1027,qc=1028,Ta=1029,qi=1030,Aa=1031,Ea=1033,Or=33776,Br=33777,kr=33778,zr=33779,Ra=35840,Ca=35841,Ia=35842,Pa=35843,La=36196,Da=37492,Na=37496,Ua=37488,Fa=37489,Hr=37490,Oa=37491,Ba=37808,ka=37809,za=37810,Ha=37811,Ga=37812,Va=37813,Wa=37814,Xa=37815,qa=37816,$a=37817,Ya=37818,Ja=37819,Za=37820,Ka=37821,ja=36492,Qa=36494,tl=36495,el=36283,nl=36284,Gr=36285,il=36286,yr=2300,Ko=2301,zo=2302,vc=2303,yc=2400,bc=2401,Mc=2402,sd=3200,$c=0,rd=1,$n="",ln="srgb",us="srgb-linear",br="linear",ce="srgb",Ho=7680,od=519,ad=512,ld=513,cd=514,Yc=515,hd=516,ud=517,Jc=518,Zc=519,dd=35044,Kc="300 es",En=2e3,Mr=2001;kp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(kp.Float16Array=Float16Array);hu={},ks=null;gd={[Go]:Go,[Wo]:$o,[Xo]:Xo,[Bs]:qo,[Vo]:Vo,[$o]:Wo,[Yo]:Yo,[qo]:Bs},ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zl=Math.PI/180,jo=180/Math.PI;sh=class sh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};sh.prototype.isVector2=!0;Kt=sh,oi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],d=r[o+0],g=r[o+1],_=r[o+2],b=r[o+3];if(f!==b||l!==d||c!==g||u!==_){let p=l*d+c*g+u*_+f*b;p<0&&(d=-d,g=-g,_=-_,b=-b,p=-p);let m=1-a;if(p<.9995){let S=Math.acos(p),I=Math.sin(S);m=Math.sin(m*S)/I,a=Math.sin(a*S)/I,l=l*m+d*a,c=c*m+g*a,u=u*m+_*a,f=f*m+b*a}else{l=l*m+d*a,c=c*m+g*a,u=u*m+_*a,f=f*m+b*a;let S=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=S,c*=S,u*=S,f*=S}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[o],d=r[o+1],g=r[o+2],_=r[o+3];return t[e]=a*_+u*f+l*g-c*d,t[e+1]=l*_+u*d+c*f-a*g,t[e+2]=c*_+u*g+a*d-l*f,t[e+3]=u*_-a*f-l*d-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),f=a(r/2),d=l(n/2),g=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=d*u*f+c*g*_,this._y=c*g*f-d*u*_,this._z=c*u*_+d*g*f,this._w=c*u*f-d*g*_;break;case"YXZ":this._x=d*u*f+c*g*_,this._y=c*g*f-d*u*_,this._z=c*u*_-d*g*f,this._w=c*u*f+d*g*_;break;case"ZXY":this._x=d*u*f-c*g*_,this._y=c*g*f+d*u*_,this._z=c*u*_+d*g*f,this._w=c*u*f-d*g*_;break;case"ZYX":this._x=d*u*f-c*g*_,this._y=c*g*f+d*u*_,this._z=c*u*_-d*g*f,this._w=c*u*f+d*g*_;break;case"YZX":this._x=d*u*f+c*g*_,this._y=c*g*f+d*u*_,this._z=c*u*_-d*g*f,this._w=c*u*f-d*g*_;break;case"XZY":this._x=d*u*f-c*g*_,this._y=c*g*f-d*u*_,this._z=c*u*_+d*g*f,this._w=c*u*f+d*g*_;break;default:Gt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],f=e[10],d=n+a+f;if(d>0){let g=.5/Math.sqrt(d+1);this._w=.25/g,this._x=(u-l)*g,this._y=(r-c)*g,this._z=(o-s)*g}else if(n>a&&n>f){let g=2*Math.sqrt(1+n-a-f);this._w=(u-l)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+c)/g}else if(a>f){let g=2*Math.sqrt(1+a-n-f);this._w=(r-c)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(l+u)/g}else{let g=2*Math.sqrt(1+f-n-a);this._w=(o-s)/g,this._x=(r+c)/g,this._y=(l+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},rh=class rh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(uu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(uu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*u,this.y=n+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return jl.copy(this).projectOnVector(t),this.sub(jl)}reflect(t){return this.sub(jl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};rh.prototype.isVector3=!0;W=rh,jl=new W,uu=new oi,oh=class oh{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],d=n[2],g=n[5],_=n[8],b=s[0],p=s[3],m=s[6],S=s[1],I=s[4],R=s[7],C=s[2],T=s[5],h=s[8];return r[0]=o*b+a*S+l*C,r[3]=o*p+a*I+l*T,r[6]=o*m+a*R+l*h,r[1]=c*b+u*S+f*C,r[4]=c*p+u*I+f*T,r[7]=c*m+u*R+f*h,r[2]=d*b+g*S+_*C,r[5]=d*p+g*I+_*T,r[8]=d*m+g*R+_*h,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=u*o-a*c,d=a*l-u*r,g=c*r-o*l,_=e*f+n*d+s*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/_;return t[0]=f*b,t[1]=(s*c-u*n)*b,t[2]=(a*n-s*o)*b,t[3]=d*b,t[4]=(u*e-s*l)*b,t[5]=(s*r-a*e)*b,t[6]=g*b,t[7]=(n*l-c*e)*b,t[8]=(o*e-n*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return ii("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ql.makeScale(t,e)),this}rotate(t){return ii("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ql.makeRotation(-t)),this}translate(t,e){return ii("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ql.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};oh.prototype.isMatrix3=!0;Wt=oh,Ql=new Wt,du=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fu=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ee=Wp();Qo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ws===void 0&&(ws=Sr("canvas")),ws.width=t.width,ws.height=t.height;let s=ws.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ws}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Sr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Mi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Mi(e[n]/255)*255):e[n]=Mi(e[n]);return{data:e,width:t.width,height:t.height}}else return Gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Xp=0,zs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=Vr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(tc(s[o].image)):r.push(tc(s[o]))}else r=tc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};qp=0,ec=new W,Ze=class i extends ri{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=An,s=An,r=Be,o=Ai,a=qn,l=xn,c=i.DEFAULT_ANISOTROPY,u=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=Vr(),this.name="",this.source=new zs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ec).x}get height(){return this.source.getSize(ec).y}get depth(){return this.source.getSize(ec).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Gt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Gt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Jo:t.x=t.x-Math.floor(t.x);break;case An:t.x=t.x<0?0:1;break;case Zo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Jo:t.y=t.y-Math.floor(t.y);break;case An:t.y=t.y<0?0:1;break;case Zo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=Bc;Ze.DEFAULT_ANISOTROPY=1;ah=class ah{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ne(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],d=l[1],g=l[5],_=l[9],b=l[2],p=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-b)<.01&&Math.abs(_-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+b)<.1&&Math.abs(_+p)<.1&&Math.abs(c+g+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let I=(c+1)/2,R=(g+1)/2,C=(m+1)/2,T=(u+d)/4,h=(f+b)/4,x=(_+p)/4;return I>R&&I>C?I<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(I),s=T/n,r=h/n):R>C?R<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(R),n=T/s,r=x/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=h/r,s=x/r),this.set(n,s,r,e),this}let S=Math.sqrt((p-_)*(p-_)+(f-b)*(f-b)+(d-u)*(d-u));return Math.abs(S)<.001&&(S=1),this.x=(p-_)/S,this.y=(f-b)/S,this.z=(d-u)/S,this.w=Math.acos((c+g+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ah.prototype.isVector4=!0;ge=ah,ta=class extends ri{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Be,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ze({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Be,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new zs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends ta{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},wr=class extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Me,this.minFilter=Me,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},ea=class extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Me,this.minFilter=Me,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},va=class va{constructor(t,e,n,s,r,o,a,l,c,u,f,d,g,_,b,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,f,d,g,_,b,p)}set(t,e,n,s,r,o,a,l,c,u,f,d,g,_,b,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=f,m[14]=d,m[3]=g,m[7]=_,m[11]=b,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new va().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ts.setFromMatrixColumn(t,0).length(),r=1/Ts.setFromMatrixColumn(t,1).length(),o=1/Ts.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*u,g=o*f,_=a*u,b=a*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=g+_*c,e[5]=d-b*c,e[9]=-a*l,e[2]=b-d*c,e[6]=_+g*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*u,g=l*f,_=c*u,b=c*f;e[0]=d+b*a,e[4]=_*a-g,e[8]=o*c,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=g*a-_,e[6]=b+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*u,g=l*f,_=c*u,b=c*f;e[0]=d-b*a,e[4]=-o*f,e[8]=_+g*a,e[1]=g+_*a,e[5]=o*u,e[9]=b-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*u,g=o*f,_=a*u,b=a*f;e[0]=l*u,e[4]=_*c-g,e[8]=d*c+b,e[1]=l*f,e[5]=b*c+d,e[9]=g*c-_,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,g=o*c,_=a*l,b=a*c;e[0]=l*u,e[4]=b-d*f,e[8]=_*f+g,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=g*f+_,e[10]=d-b*f}else if(t.order==="XZY"){let d=o*l,g=o*c,_=a*l,b=a*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=d*f+b,e[5]=o*u,e[9]=g*f-_,e[2]=_*f-g,e[6]=a*u,e[10]=b*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($p,t,Yp)}lookAt(t,e,n){let s=this.elements;return fn.subVectors(t,e),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),Ni.crossVectors(n,fn),Ni.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),Ni.crossVectors(n,fn)),Ni.normalize(),mo.crossVectors(fn,Ni),s[0]=Ni.x,s[4]=mo.x,s[8]=fn.x,s[1]=Ni.y,s[5]=mo.y,s[9]=fn.y,s[2]=Ni.z,s[6]=mo.z,s[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],d=n[9],g=n[13],_=n[2],b=n[6],p=n[10],m=n[14],S=n[3],I=n[7],R=n[11],C=n[15],T=s[0],h=s[4],x=s[8],w=s[12],M=s[1],E=s[5],D=s[9],P=s[13],O=s[2],B=s[6],q=s[10],U=s[14],$=s[3],V=s[7],Q=s[11],vt=s[15];return r[0]=o*T+a*M+l*O+c*$,r[4]=o*h+a*E+l*B+c*V,r[8]=o*x+a*D+l*q+c*Q,r[12]=o*w+a*P+l*U+c*vt,r[1]=u*T+f*M+d*O+g*$,r[5]=u*h+f*E+d*B+g*V,r[9]=u*x+f*D+d*q+g*Q,r[13]=u*w+f*P+d*U+g*vt,r[2]=_*T+b*M+p*O+m*$,r[6]=_*h+b*E+p*B+m*V,r[10]=_*x+b*D+p*q+m*Q,r[14]=_*w+b*P+p*U+m*vt,r[3]=S*T+I*M+R*O+C*$,r[7]=S*h+I*E+R*B+C*V,r[11]=S*x+I*D+R*q+C*Q,r[15]=S*w+I*P+R*U+C*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],f=t[6],d=t[10],g=t[14],_=t[3],b=t[7],p=t[11],m=t[15],S=l*g-c*d,I=a*g-c*f,R=a*d-l*f,C=o*g-c*u,T=o*d-l*u,h=o*f-a*u;return e*(b*S-p*I+m*R)-n*(_*S-p*C+m*T)+s*(_*I-b*C+m*h)-r*(_*R-b*T+p*h)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=t[9],d=t[10],g=t[11],_=t[12],b=t[13],p=t[14],m=t[15],S=e*a-n*o,I=e*l-s*o,R=e*c-r*o,C=n*l-s*a,T=n*c-r*a,h=s*c-r*l,x=u*b-f*_,w=u*p-d*_,M=u*m-g*_,E=f*p-d*b,D=f*m-g*b,P=d*m-g*p,O=S*P-I*D+R*E+C*M-T*w+h*x;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/O;return t[0]=(a*P-l*D+c*E)*B,t[1]=(s*D-n*P-r*E)*B,t[2]=(b*h-p*T+m*C)*B,t[3]=(d*T-f*h-g*C)*B,t[4]=(l*M-o*P-c*w)*B,t[5]=(e*P-s*M+r*w)*B,t[6]=(p*R-_*h-m*I)*B,t[7]=(u*h-d*R+g*I)*B,t[8]=(o*D-a*M+c*x)*B,t[9]=(n*M-e*D-r*x)*B,t[10]=(_*T-b*R+m*S)*B,t[11]=(f*R-u*T-g*S)*B,t[12]=(a*w-o*E-l*x)*B,t[13]=(e*E-n*w+s*x)*B,t[14]=(b*I-_*C-p*S)*B,t[15]=(u*C-f*I+d*S)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,f=a+a,d=r*c,g=r*u,_=r*f,b=o*u,p=o*f,m=a*f,S=l*c,I=l*u,R=l*f,C=n.x,T=n.y,h=n.z;return s[0]=(1-(b+m))*C,s[1]=(g+R)*C,s[2]=(_-I)*C,s[3]=0,s[4]=(g-R)*T,s[5]=(1-(d+m))*T,s[6]=(p+S)*T,s[7]=0,s[8]=(_+I)*h,s[9]=(p-S)*h,s[10]=(1-(d+b))*h,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ts.set(s[0],s[1],s[2]).length(),a=Ts.set(s[4],s[5],s[6]).length(),l=Ts.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Bn.copy(this);let c=1/o,u=1/a,f=1/l;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=u,Bn.elements[5]*=u,Bn.elements[6]*=u,Bn.elements[8]*=f,Bn.elements[9]*=f,Bn.elements[10]*=f,e.setFromRotationMatrix(Bn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=En,l=!1){let c=this.elements,u=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),g=(n+s)/(n-s),_,b;if(l)_=r/(o-r),b=o*r/(o-r);else if(a===En)_=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(a===Mr)_=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=En,l=!1){let c=this.elements,u=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),g=-(n+s)/(n-s),_,b;if(l)_=1/(o-r),b=o/(o-r);else if(a===En)_=-2/(o-r),b=-(o+r)/(o-r);else if(a===Mr)_=-1/(o-r),b=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=_,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};va.prototype.isMatrix4=!0;Ae=va,Ts=new W,Bn=new Ae,$p=new W(0,0,0),Yp=new W(1,1,1),Ni=new W,mo=new W,fn=new W,pu=new Ae,mu=new oi,Bi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],d=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ne(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,g),this._y=0);break;default:Gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mu.setFromEuler(this),this.setFromQuaternion(mu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bi.DEFAULT_ORDER="XYZ";Tr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Jp=0,gu=new W,As=new oi,gi=new Ae,go=new W,gr=new W,Zp=new W,Kp=new oi,_u=new W(1,0,0),xu=new W(0,1,0),vu=new W(0,0,1),yu={type:"added"},jp={type:"removed"},Es={type:"childadded",child:null},nc={type:"childremoved",child:null},ic=!0,sc=!0,ai=class i extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=Vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new Bi,n=new oi,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ae},normalMatrix:{value:new Wt}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=ic,this.matrixWorldAutoUpdate=sc,this.matrixWorldNeedsUpdate=!1,this.layers=new Tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.multiply(As),this}rotateOnWorldAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.premultiply(As),this}rotateX(t){return this.rotateOnAxis(_u,t)}rotateY(t){return this.rotateOnAxis(xu,t)}rotateZ(t){return this.rotateOnAxis(vu,t)}translateOnAxis(t,e){return gu.copy(t).applyQuaternion(this.quaternion),this.position.add(gu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_u,t)}translateY(t){return this.translateOnAxis(xu,t)}translateZ(t){return this.translateOnAxis(vu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?go.copy(t):go.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(gr,go,this.up):gi.lookAt(go,gr,this.up),this.quaternion.setFromRotationMatrix(gi),s&&(gi.extractRotation(s.matrixWorld),As.setFromRotationMatrix(gi),this.quaternion.premultiply(As.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yu),Es.child=t,this.dispatchEvent(Es),Es.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(jp),nc.child=t,this.dispatchEvent(nc),nc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yu),Es.child=t,this.dispatchEvent(Es),Es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,t,Zp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,Kp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),f=o(t.shapes),d=o(t.skeletons),g=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),g.length>0&&(n.animations=g),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ic}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ic=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sc=t}};ai.DEFAULT_UP=new W(0,1,0);bi=class extends ai{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qp={type:"move"},Hs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let b of t.hand.values()){let p=e.getJointPose(b,n),m=this._getHandJoint(c,b);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),g=.02,_=.005;c.inputState.pinching&&d>g+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=g-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new bi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},_d={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},os={h:0,s:0,l:0};oe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=Hp(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=rc(o,r,t+1/3),this.g=rc(o,r,t),this.b=rc(o,r,t-1/3)}return ee.colorSpaceToWorking(this,s),this}setStyle(t,e=ln){function n(r){r!==void 0&&parseFloat(r)<1&&Gt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Gt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Gt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){let n=_d[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Gt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mi(t.r),this.g=Mi(t.g),this.b=Mi(t.b),this}copyLinearToSRGB(t){return this.r=Os(t.r),this.g=Os(t.g),this.b=Os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return ee.workingToColorSpace(Je.copy(this),t),Math.round(ne(Je.r*255,0,255))*65536+Math.round(ne(Je.g*255,0,255))*256+Math.round(ne(Je.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(Je.copy(this),e);let n=Je.r,s=Je.g,r=Je.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=ln){ee.workingToColorSpace(Je.copy(this),t);let e=Je.r,n=Je.g,s=Je.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(kn),this.setHSL(kn.h+t,kn.s+e,kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(kn),t.getHSL(os),kn.s===0&&(kn.h=os.h),os.s===0&&(os.h=kn.h);let n=Kl(kn.h,os.h,e),s=Kl(kn.s,os.s,e),r=Kl(kn.l,os.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Je=new oe;oe.NAMES=_d;ki=class extends ai{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bi,this.environmentIntensity=1,this.environmentRotation=new Bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},zn=new W,_i=new W,oc=new W,xi=new W,Rs=new W,Cs=new W,bu=new W,ac=new W,lc=new W,cc=new W,hc=new ge,uc=new ge,dc=new ge,Ar=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),zn.subVectors(t,e),s.cross(zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){zn.subVectors(s,e),_i.subVectors(n,e),oc.subVectors(t,e);let o=zn.dot(zn),a=zn.dot(_i),l=zn.dot(oc),c=_i.dot(_i),u=_i.dot(oc),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,g=(c*l-a*u)*d,_=(o*u-a*l)*d;return r.set(1-g-_,_,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xi.x),l.addScaledVector(o,xi.y),l.addScaledVector(a,xi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return hc.setScalar(0),uc.setScalar(0),dc.setScalar(0),hc.fromBufferAttribute(t,e),uc.fromBufferAttribute(t,n),dc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(hc,r.x),o.addScaledVector(uc,r.y),o.addScaledVector(dc,r.z),o}static isFrontFacing(t,e,n,s){return zn.subVectors(n,e),_i.subVectors(t,e),zn.cross(_i).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),zn.cross(_i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Rs.subVectors(s,n),Cs.subVectors(r,n),ac.subVectors(t,n);let l=Rs.dot(ac),c=Cs.dot(ac);if(l<=0&&c<=0)return e.copy(n);lc.subVectors(t,s);let u=Rs.dot(lc),f=Cs.dot(lc);if(u>=0&&f<=u)return e.copy(s);let d=l*f-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(n).addScaledVector(Rs,o);cc.subVectors(t,r);let g=Rs.dot(cc),_=Cs.dot(cc);if(_>=0&&g<=_)return e.copy(r);let b=g*c-l*_;if(b<=0&&c>=0&&_<=0)return a=c/(c-_),e.copy(n).addScaledVector(Cs,a);let p=u*_-g*f;if(p<=0&&f-u>=0&&g-_>=0)return bu.subVectors(r,s),a=(f-u)/(f-u+(g-_)),e.copy(s).addScaledVector(bu,a);let m=1/(p+b+d);return o=b*m,a=d*m,e.copy(n).addScaledVector(Rs,o).addScaledVector(Cs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Si=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Hn):Hn.fromBufferAttribute(r,o),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_o.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_o.copy(n.boundingBox)),_o.applyMatrix4(t.matrixWorld),this.union(_o)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(_r),xo.subVectors(this.max,_r),Is.subVectors(t.a,_r),Ps.subVectors(t.b,_r),Ls.subVectors(t.c,_r),!fc(tm,Is,Ps,Ls,xo)))return!1;Ui.subVectors(Ps,Is),Fi.subVectors(Ls,Ps),as.subVectors(Is,Ls);let e=[0,-Ui.z,Ui.y,0,-Fi.z,Fi.y,0,-as.z,as.y,Ui.z,0,-Ui.x,Fi.z,0,-Fi.x,as.z,0,-as.x,-Ui.y,Ui.x,0,-Fi.y,Fi.x,0,-as.y,as.x,0];return fc(e,Is,Ps,Ls,xo)?(vo.crossVectors(Ui,Fi),e=[vo.x,vo.y,vo.z],fc(e,Is,Ps,Ls,xo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},vi=[new W,new W,new W,new W,new W,new W,new W,new W],Hn=new W,_o=new Si,Is=new W,Ps=new W,Ls=new W,Ui=new W,Fi=new W,as=new W,_r=new W,xo=new W,vo=new W,ls=new W,tm=[1,0,0,0,1,0,0,0,1];Ce=new W,yo=new Kt,em=0,Ve=class extends ri{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:em++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=dd,this.updateRanges=[],this.gpuType=Cn,this.version=0,this._normalizationScale=t!==void 0?Qc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)yo.fromBufferAttribute(this,e),yo.applyMatrix3(t),this.setXY(e,yo.x,yo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Gp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vp(t,this.array)}},Er=class extends Ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Rr=class extends Ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}},Rn=class extends Ve{constructor(t,e,n){super(new Float32Array(t),e,n)}},nm=new Si,xr=new W,pc=new W,Gs=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):nm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xr.subVectors(t,this.center);let e=xr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(xr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xr.copy(t.center).add(pc)),this.expandByPoint(xr.copy(t.center).sub(pc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},im=0,Tn=new Ae,mc=new ai,Ds=new W,pn=new Si,vr=new Si,ei=new W,bo=new W,Mo=new W,Vn=class i extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=Vr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bp(t)?Rr:Er)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Tn.makeRotationFromQuaternion(t),this.applyMatrix4(Tn),this}rotateX(t){return Tn.makeRotationX(t),this.applyMatrix4(Tn),this}rotateY(t){return Tn.makeRotationY(t),this.applyMatrix4(Tn),this}rotateZ(t){return Tn.makeRotationZ(t),this.applyMatrix4(Tn),this}translate(t,e,n){return Tn.makeTranslation(t,e,n),this.applyMatrix4(Tn),this}scale(t,e,n){return Tn.makeScale(t,e,n),this.applyMatrix4(Tn),this}lookAt(t){return mc.lookAt(t),mc.updateMatrix(),this.applyMatrix4(mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Rn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(bo.addVectors(this.boundingBox.min,pn.min),Mo.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(bo),this.boundingBox.expandByPoint(Mo)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];vr.setFromBufferAttribute(a),this.morphTargetsRelative?(bo.addVectors(pn.min,vr.min),Mo.addVectors(pn.max,vr.max),pn.expandByPoint(bo),pn.expandByPoint(Mo)):(pn.expandByPoint(vr.min),pn.expandByPoint(vr.max))}pn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ei.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ei));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)ei.fromBufferAttribute(a,c),l&&(Ds.fromBufferAttribute(t,c),ei.add(Ds)),s=Math.max(s,n.distanceToSquared(ei))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ve(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let w=0;w<n.count;w++)a[w]=new W,l[w]=new W;let u=new W,f=new W,d=new W,g=new Kt,_=new Kt,b=new Kt,p=new W,m=new W;function S(w,M,E){c[w]=c[M]=c[E]=1,u.fromBufferAttribute(n,w),f.fromBufferAttribute(n,M),d.fromBufferAttribute(n,E),g.fromBufferAttribute(r,w),_.fromBufferAttribute(r,M),b.fromBufferAttribute(r,E),f.sub(u),d.sub(u),_.sub(g),b.sub(g);let D=1/(_.x*b.y-b.x*_.y);isFinite(D)&&(p.copy(f).multiplyScalar(b.y).addScaledVector(d,-_.y).multiplyScalar(D),m.copy(d).multiplyScalar(_.x).addScaledVector(f,-b.x).multiplyScalar(D),a[w].add(p),a[M].add(p),a[E].add(p),l[w].add(m),l[M].add(m),l[E].add(m))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let w=0,M=I.length;w<M;++w){let E=I[w],D=E.start,P=E.count;for(let O=D,B=Math.min(t.count,D+P);O<B;O+=3)S(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let R=new W,C=new W,T=new W,h=new W;function x(w){T.fromBufferAttribute(s,w),h.copy(T);let M=a[w];R.copy(M),R.sub(T.multiplyScalar(T.dot(M))).normalize(),R.lengthSq()===0&&(Math.abs(h.x)<.9?R.set(1,0,0):R.set(0,1,0),R.crossVectors(h,R).normalize()),C.crossVectors(h,M);let D=C.dot(l[w])<0?-1:1;o.setXYZW(w,R.x,R.y,R.z,D)}for(let w=0,M=n.count;w<M;++w)c[w]&&x(w);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,g=n.count;d<g;d++)n.setXYZ(d,0,0,0);let s=new W,r=new W,o=new W,a=new W,l=new W,c=new W,u=new W,f=new W;if(t)for(let d=0,g=t.count;d<g;d+=3){let _=t.getX(d+0),b=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,b),o.fromBufferAttribute(e,p),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,g=e.count;d<g;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ei.fromBufferAttribute(t,e),ei.normalize(),t.setXYZ(e,ei.x,ei.y,ei.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,f=a.normalized,d=new c.constructor(l.length*u),g=0,_=0;for(let b=0,p=l.length;b<p;b++){a.isInterleavedBufferAttribute?g=l[b]*a.data.stride+a.offset:g=l[b]*u;for(let m=0;m<u;m++)d[_++]=c[g++]}return new Ve(d,u,f)}if(this.index===null)return Gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let d=c[u],g=t(d,n);l.push(g)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){let g=c[f];u.push(g.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let d=0,g=f.length;d<g;d++)u.push(f[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},gc=new W,sm=new W,rm=new Wt,Gn=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=gc.subVectors(n,e).cross(sm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(gc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||rm.getNormalMatrix(t),s=this.coplanarPoint(gc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},om=0,ds=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=Vr(),this.name="",this.type="Material",this.blending=$s,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cc,this.blendDst=Ic,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=od,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ho,this.stencilZFail=Ho,this.stencilZPass=Ho,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Gt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Gt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new oe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Gn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Kt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},yi=new W,_c=new W,So=new W,wo=new W,na=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(yi.copy(this.origin).addScaledVector(this.direction,e),yi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){_c.copy(t).add(e).multiplyScalar(.5),So.copy(e).sub(t).normalize(),wo.copy(this.origin).sub(_c);let r=t.distanceTo(e)*.5,o=-this.direction.dot(So),a=wo.dot(this.direction),l=-wo.dot(So),c=wo.lengthSq(),u=Math.abs(1-o*o),f,d,g,_;if(u>0)if(f=o*l-a,d=o*a-l,_=r*u,f>=0)if(d>=-_)if(d<=_){let b=1/u;f*=b,d*=b,g=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),g=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),g=-f*f+d*(d+2*l)+c;else d<=-_?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),g=-f*f+d*(d+2*l)+c):d<=_?(f=0,d=Math.min(Math.max(-r,-l),r),g=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),g=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),g=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(_c).addScaledVector(So,d),g}intersectSphere(t,e){if(t.radius<0)return null;yi.subVectors(t.center,this.origin);let n=yi.dot(this.direction),s=yi.dot(yi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,yi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=t.x-o.x,d=t.y-o.y,g=t.z-o.z,_=e.x-o.x,b=e.y-o.y,p=e.z-o.z,m=n.x-o.x,S=n.y-o.y,I=n.z-o.z,R=Math.abs(l),C=Math.abs(c),T=Math.abs(u),h,x,w,M,E,D,P,O,B,q,U,$;if(R>=C&&R>=T?(w=l,D=f,B=_,$=m,l>=0?(h=c,x=u,M=d,E=g,P=b,O=p,q=S,U=I):(h=u,x=c,M=g,E=d,P=p,O=b,q=I,U=S)):C>=T?(w=c,D=d,B=b,$=S,c>=0?(h=u,x=l,M=g,E=f,P=p,O=_,q=I,U=m):(h=l,x=u,M=f,E=g,P=_,O=p,q=m,U=I)):(w=u,D=g,B=p,$=I,u>=0?(h=l,x=c,M=f,E=d,P=_,O=b,q=m,U=S):(h=c,x=l,M=d,E=f,P=b,O=_,q=S,U=m)),w===0)return null;let V=h/w,Q=x/w,vt=1/w,St=M-V*D,Vt=E-Q*D,K=P-V*B,_t=O-Q*B,At=q-V*$,Ft=U-Q*$,xt=At*_t-Ft*K,qt=St*Ft-Vt*At,Ee=K*Vt-_t*St;if(s){if(xt<0||qt<0||Ee<0)return null}else if((xt<0||qt<0||Ee<0)&&(xt>0||qt>0||Ee>0))return null;let Ot=xt+qt+Ee;if(Ot===0)return null;let he=vt*(xt*D+qt*B+Ee*$);return(Ot>0?he<0:he>0)?null:this.at(he/Ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fs=class extends ds{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=Pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Mu=new Ae,cs=new na,To=new Gs,Su=new W,Ao=new W,Eo=new W,Ro=new W,wu=new W,Tu=new W,Au=new W,Co=new Kt,Io=new Kt,Po=new Kt,xc=new ge,Lo=new ge,Eu=new W,Do=new W,sn=class extends ai{constructor(t=new Vn,e=new fs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Lo.setScalar(0);for(let c=0,u=o.length;c<u;c++){let f=l[c];f!==0&&(xc.fromBufferAttribute(o[c],e),a?Lo.addScaledVector(xc,f):Lo.addScaledVector(xc.sub(n),f))}n.add(Lo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(r),cs.copy(t.ray).recast(t.near),!(To.containsPoint(cs.origin)===!1&&(cs.intersectSphere(To,Su)===null||cs.origin.distanceToSquared(Su)>(t.far-t.near)**2))&&(Mu.copy(r).invert(),cs.copy(t.ray).applyMatrix4(Mu),!(n.boundingBox!==null&&cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,cs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,b=d.length;_<b;_++){let p=d[_],m=o[p.materialIndex],S=Math.max(p.start,g.start),I=Math.min(a.count,Math.min(p.start+p.count,g.start+g.count));for(let R=S,C=I;R<C;R+=3){let T=a.getX(R),h=a.getX(R+1),x=a.getX(R+2);s=No(this,m,t,n,c,u,f,T,h,x),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let _=Math.max(0,g.start),b=Math.min(a.count,g.start+g.count);for(let p=_,m=b;p<m;p+=3){let S=a.getX(p),I=a.getX(p+1),R=a.getX(p+2);s=No(this,o,t,n,c,u,f,S,I,R),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,b=d.length;_<b;_++){let p=d[_],m=o[p.materialIndex],S=Math.max(p.start,g.start),I=Math.min(l.count,Math.min(p.start+p.count,g.start+g.count));for(let R=S,C=I;R<C;R+=3){let T=R,h=R+1,x=R+2;s=No(this,m,t,n,c,u,f,T,h,x),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let _=Math.max(0,g.start),b=Math.min(l.count,g.start+g.count);for(let p=_,m=b;p<m;p+=3){let S=p,I=p+1,R=p+2;s=No(this,o,t,n,c,u,f,S,I,R),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};Vs=class extends Ze{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Me,u=Me,f,d){super(null,o,a,l,c,u,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hs=new Gs,lm=new Kt(.5,.5),Uo=new W,ps=class{constructor(t=new Gn,e=new Gn,n=new Gn,s=new Gn,r=new Gn,o=new Gn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=En,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],d=r[6],g=r[7],_=r[8],b=r[9],p=r[10],m=r[11],S=r[12],I=r[13],R=r[14],C=r[15];if(s[0].setComponents(c-o,g-u,m-_,C-S).normalize(),s[1].setComponents(c+o,g+u,m+_,C+S).normalize(),s[2].setComponents(c+a,g+f,m+b,C+I).normalize(),s[3].setComponents(c-a,g-f,m-b,C-I).normalize(),n)s[4].setComponents(l,d,p,R).normalize(),s[5].setComponents(c-l,g-d,m-p,C-R).normalize();else if(s[4].setComponents(c-l,g-d,m-p,C-R).normalize(),e===En)s[5].setComponents(c+l,g+d,m+p,C+R).normalize();else if(e===Mr)s[5].setComponents(l,d,p,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(t){hs.center.set(0,0,0);let e=lm.distanceTo(t.center);return hs.radius=.7071067811865476+e,hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Uo.x=s.normal.x>0?t.max.x:t.min.x,Uo.y=s.normal.y>0?t.max.y:t.min.y,Uo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Uo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ru=new Ae,ia=class i{constructor(){this.coordinateSystem=En,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ru.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ps),n[s].setFromProjectionMatrix(Ru,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ps),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}},Cr=class extends Ze{constructor(t=[],e=Ti,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},wi=class extends Ze{constructor(t,e,n=Wn,s,r,o,a=Me,l=Me,c,u=si,f=1){if(u!==si&&u!==ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new zs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ir=class extends wi{constructor(t,e=Wn,n=Ti,s,r,o=Me,a=Me,l,c=si){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Pr=class extends Ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ws=class i extends Vn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],d=0,g=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Rn(c,3)),this.setAttribute("normal",new Rn(u,3)),this.setAttribute("uv",new Rn(f,2));function _(b,p,m,S,I,R,C,T,h,x,w){let M=R/h,E=C/x,D=R/2,P=C/2,O=T/2,B=h+1,q=x+1,U=0,$=0,V=new W;for(let Q=0;Q<q;Q++){let vt=Q*E-P;for(let St=0;St<B;St++){let Vt=St*M-D;V[b]=Vt*S,V[p]=vt*I,V[m]=O,c.push(V.x,V.y,V.z),V[b]=0,V[p]=0,V[m]=T>0?1:-1,u.push(V.x,V.y,V.z),f.push(St/h),f.push(1-Q/x),U+=1}}for(let Q=0;Q<x;Q++)for(let vt=0;vt<h;vt++){let St=d+vt+B*Q,Vt=d+vt+B*(Q+1),K=d+(vt+1)+B*(Q+1),_t=d+(vt+1)+B*Q;l.push(St,Vt,_t),l.push(Vt,K,_t),$+=6}a.addGroup(g,$,w),g+=$,d+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},zi=class i extends Vn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,f=t/a,d=e/l,g=[],_=[],b=[],p=[];for(let m=0;m<u;m++){let S=m*d-o;for(let I=0;I<c;I++){let R=I*f-r;_.push(R,-S,0),b.push(0,0,1),p.push(I/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<a;S++){let I=S+c*m,R=S+c*(m+1),C=S+1+c*(m+1),T=S+1+c*m;g.push(I,R,T),g.push(R,C,T)}this.setIndex(g),this.setAttribute("position",new Rn(_,3)),this.setAttribute("normal",new Rn(b,3)),this.setAttribute("uv",new Rn(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};xd={clone:xs,merge:Ke},hm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,um=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends ds{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hm,this.fragmentShader=um,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xs(t.uniforms),this.uniformsGroups=cm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new oe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Kt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new W().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ge().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Wt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ae().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},sa=class extends gn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ra=class extends ds{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},oa=class extends ds{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Hi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},aa=class extends Hi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yc,endingEnd:yc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case bc:r=t,a=2*e-n;break;case Mc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case bc:o=t,l=2*n-e;break;case Mc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,g=this._weightNext,_=(n-e)/(s-e),b=_*_,p=b*_,m=-d*p+2*d*b-d*_,S=(1+d)*p+(-1.5-2*d)*b+(-.5+d)*_+1,I=(-1-g)*p+(1.5+g)*b+.5*_,R=g*p-g*b;for(let C=0;C!==a;++C)r[C]=m*o[u+C]+S*o[c+C]+I*o[l+C]+R*o[f+C];return r}},la=class extends Hi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),f=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*f+o[l+d]*u;return r}},ca=class extends Hi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ha=class extends Hi{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let _=(n-e)/(s-e),b=1-_;for(let p=0;p!==a;++p)r[p]=o[c+p]*b+o[l+p]*_;return r}let d=a*2,g=t-1;for(let _=0;_!==a;++_){let b=o[c+_],p=o[l+_],m=g*d+_*2,S=f[m],I=f[m+1],R=t*d+_*2,C=u[R],T=u[R+1],h=fm(n,e,S,C,s);r[_]=vd(h,b,I,T,p)}return r}};_n=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ns(e,this.TimeBufferType),this.values=Ns(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ns(t.times,Array),values:Ns(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Fo(t.settings)&&(n.settings={inTangents:Ns(t.settings.inTangents,Array),outTangents:Ns(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ca(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new la(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new aa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ha(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case yr:e=this.InterpolantFactoryMethodDiscrete;break;case Ko:e=this.InterpolantFactoryMethodLinear;break;case zo:e=this.InterpolantFactoryMethodSmooth;break;case vc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Gt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yr;case this.InterpolantFactoryMethodLinear:return Ko;case this.InterpolantFactoryMethodSmooth:return zo;case this.InterpolantFactoryMethodBezier:return vc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Fo(this.settings)&&(Iu(this.settings.inTangents,t),Iu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Fo(this.settings)&&(Pu(this.settings.inTangents,t),Pu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(zt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){zt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){zt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&zp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){zt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===zo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,d=f-n,g=f+n;for(let _=0;_!==n;++_){let b=e[f+_];if(b!==e[d+_]||b!==e[g+_]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let g=0;g!==n;++g)e[d+g]=e[f+g]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Fo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};_n.prototype.ValueTypeName="";_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=Ko;Gi=class extends _n{constructor(t,e,n){super(t,e,n)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=yr;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;ua=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}};ua.prototype.ValueTypeName="color";da=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}};da.prototype.ValueTypeName="number";fa=class extends Hi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)oi.slerpFlat(r,0,o,c-a,o,c,l);return r}},Lr=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new fa(this.times,this.values,this.getValueSize(),t)}};Lr.prototype.ValueTypeName="quaternion";Lr.prototype.InterpolantFactoryMethodSmooth=void 0;Vi=class extends _n{constructor(t,e,n){super(t,e,n)}};Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=yr;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;pa=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}};pa.prototype.ValueTypeName="vector";ma=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let g=c[f],_=c[f+1];if(g.global&&(g.lastIndex=0),g.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yd=new ma,ga=class{constructor(t){this.manager=t!==void 0?t:yd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ga.DEFAULT_MATERIAL_NAME="__DEFAULT";Oo=new W,Bo=new oi,ni=new W,Dr=class extends ai{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=En,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Oo,Bo,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oo,Bo,ni.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Oo,Bo,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oo,Bo,ni.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Oi=new W,Lu=new Kt,Du=new Kt,nn=class extends Dr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=jo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Zl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return jo*2*Math.atan(Math.tan(Zl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z)}getViewSize(t,e){return this.getViewBounds(t,Lu,Du),e.subVectors(Du,Lu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Zl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},_a=class extends Dr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Us=-90,Fs=1,Xs=class extends ai{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(Us,Fs,t,e);s.layers=this.layers,this.add(s);let r=new nn(Us,Fs,t,e);r.layers=this.layers,this.add(r);let o=new nn(Us,Fs,t,e);o.layers=this.layers,this.add(o);let a=new nn(Us,Fs,t,e);a.layers=this.layers,this.add(a);let l=new nn(Us,Fs,t,e);l.layers=this.layers,this.add(l);let c=new nn(Us,Fs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===En)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=b,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,d,g),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},xa=class extends nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},eh="\\[\\]\\.:\\/",pm=new RegExp("["+eh+"]","g"),nh="[^"+eh+"]",mm="[^"+eh.replace("\\.","")+"]",gm=/((?:WC+[\/:])*)/.source.replace("WC",nh),_m=/(WCOD+)?/.source.replace("WCOD",mm),xm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nh),vm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nh),ym=new RegExp("^"+gm+_m+xm+vm+"$"),bm=["material","materials","bones","map"],ko=["__proto__","constructor","prototype"],Sc=class{constructor(t,e,n){let s=n||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(pm,"")}static parseTrackName(t){let e=ym.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);bm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ko.includes(n)||ko.includes(e.objectIndex)||ko.includes(s)||ko.includes(r)){zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=Sc;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Ay=new Float32Array(1),lh=class lh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};lh.prototype.isMatrix2=!0;wc=lh;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function Gd(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Rm(i){let t=new WeakMap;function e(l,c){let u=l.array,f=l.usage,d=u.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,u,f),l.onUploadCallback();let _;if(u instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)_=i.HALF_FLOAT;else if(u instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=i.SHORT;else if(u instanceof Uint32Array)_=i.UNSIGNED_INT;else if(u instanceof Int32Array)_=i.INT;else if(u instanceof Int8Array)_=i.BYTE;else if(u instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,u){let f=c.array,d=c.updateRanges;if(i.bindBuffer(u,l),d.length===0)i.bufferSubData(u,0,f);else{d.sort(s);let g=0;for(let _=1;_<d.length;_++){let b=d[g],p=d[_];p.start<=b.start+b.count+1?b.count=Math.max(b.count,p.start+p.count-b.start):(++g,d[g]=p)}d.length=g+1;for(let _=0,b=d.length;_<b;_++){let p=d[_];i.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}function ll(i,t,e){return new qr(i,{minFilter:Ai,generateMipmaps:t,type:Xn,colorSpace:us,depthBuffer:e})}function Zs(i,t,e){return new gn({name:i,uniforms:t,vertexShader:Jt.cube_vert,fragmentShader:e,side:rn,blending:ms,depthTest:!1,depthWrite:!1})}function bd(i){return Zs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Md(i){return Zs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function h_(){return Zs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function d_(i,t,e,n,s,r){let o=new oe(0),a=s===!0?0:1,l,c,u=null,f=0,d=null,g=new WeakMap,_=null;function b(C){let T=C.isScene===!0?C.background:null;if(T&&T.isTexture){let h=T.mapping;(h===Ti||h===Xi||h===Ur||h===Fr)&&C.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=p(C):T=t.get(T)}return T}function p(C){let T=C.background,h=g.get(C);h===void 0&&(h={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){h.texture.removeEventListener("dispose",h.onTextureDispose),h.texture=null,h.renderTarget.dispose(),h.renderTarget=null}},g.set(C,h));let x=C.backgroundBlurriness;if(h.texture!==T||h.version!==T.pmremVersion||h.blurriness!==x){let w=T.image;if(!(w&&(T.isCubeTexture===!0?w.length===6&&w.includes(void 0)===!1:w.height>0)))return null;_===null&&(_=new dh(i)),h.renderTarget=_.fromTexture(T,x,h.renderTarget),h.texture!==T&&(h.texture!==null&&h.texture.removeEventListener("dispose",h.onTextureDispose),T.addEventListener("dispose",h.onTextureDispose),h.texture=T),h.version=T.pmremVersion,h.blurriness=x}return h.renderTarget.texture}function m(C){let T=!1,h=b(C);h===null?I(o,a):h&&h.isColor&&(I(h,1),T=!0);let x=i.xr.getEnvironmentBlendMode();x==="additive"?e.buffers.color.setClear(0,0,0,1,r):x==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(C,T){let h=b(T);h&&h.isCubeTexture?(c===void 0&&(c=new sn(new Ws(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:xs(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,w,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=h,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(u_.makeRotationFromEuler(T.backgroundRotation)).transpose(),h.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Vd),c.material.toneMapped=ee.getTransfer(h.colorSpace)!==ce,(u!==h||f!==h.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=h,f=h.version,d=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):h&&h.isTexture&&(l===void 0&&(l=new sn(new zi(2,2),new gn({name:"BackgroundMaterial",uniforms:xs(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=h,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=ee.getTransfer(h.colorSpace)!==ce,h.matrixAutoUpdate===!0&&h.updateMatrix(),l.material.uniforms.uvTransform.value.copy(h.matrix),(u!==h||f!==h.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=h,f=h.version,d=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function I(C,T){C.getRGB(rl,th(i)),e.buffers.color.setClear(rl.r,rl.g,rl.b,T,r)}function R(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return o},setClearColor:function(C,T=1){o.set(C),a=T,I(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(C){a=C,I(o,a)},render:m,addToRenderList:S,dispose:R}}function f_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(E,D,P,O,B){let q=!1,U=f(E,O,P,D);r!==U&&(r=U,c(r.object)),q=g(E,O,P,B),q&&_(E,O,P,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,R(E,D,P,O),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function u(E){return i.deleteVertexArray(E)}function f(E,D,P,O){let B=O.wireframe===!0,q=n[D.id];q===void 0&&(q={},n[D.id]=q);let U=E.isInstancedMesh===!0?E.id:0,$=q[U];$===void 0&&($={},q[U]=$);let V=$[P.id];V===void 0&&(V={},$[P.id]=V);let Q=V[B];return Q===void 0&&(Q=d(l()),V[B]=Q),Q}function d(E){let D=[],P=[],O=[];for(let B=0;B<e;B++)D[B]=0,P[B]=0,O[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:P,attributeDivisors:O,object:E,attributes:{},index:null}}function g(E,D,P,O){let B=r.attributes,q=D.attributes,U=0,$=P.getAttributes();for(let V in $)if($[V].location>=0){let vt=B[V],St=q[V];if(St===void 0&&(V==="instanceMatrix"&&E.instanceMatrix&&(St=E.instanceMatrix),V==="instanceColor"&&E.instanceColor&&(St=E.instanceColor)),vt===void 0||vt.attribute!==St||St&&vt.data!==St.data)return!0;U++}return r.attributesNum!==U||r.index!==O}function _(E,D,P,O){let B={},q=D.attributes,U=0,$=P.getAttributes();for(let V in $)if($[V].location>=0){let vt=q[V];vt===void 0&&(V==="instanceMatrix"&&E.instanceMatrix&&(vt=E.instanceMatrix),V==="instanceColor"&&E.instanceColor&&(vt=E.instanceColor));let St={};St.attribute=vt,vt&&vt.data&&(St.data=vt.data),B[V]=St,U++}r.attributes=B,r.attributesNum=U,r.index=O}function b(){let E=r.newAttributes;for(let D=0,P=E.length;D<P;D++)E[D]=0}function p(E){m(E,0)}function m(E,D){let P=r.newAttributes,O=r.enabledAttributes,B=r.attributeDivisors;P[E]=1,O[E]===0&&(i.enableVertexAttribArray(E),O[E]=1),B[E]!==D&&(i.vertexAttribDivisor(E,D),B[E]=D)}function S(){let E=r.newAttributes,D=r.enabledAttributes;for(let P=0,O=D.length;P<O;P++)D[P]!==E[P]&&(i.disableVertexAttribArray(P),D[P]=0)}function I(E,D,P,O,B,q,U){U===!0?i.vertexAttribIPointer(E,D,P,B,q):i.vertexAttribPointer(E,D,P,O,B,q)}function R(E,D,P,O){b();let B=O.attributes,q=P.getAttributes(),U=D.defaultAttributeValues;for(let $ in q){let V=q[$];if(V.location>=0){let Q=B[$];if(Q===void 0&&($==="instanceMatrix"&&E.instanceMatrix&&(Q=E.instanceMatrix),$==="instanceColor"&&E.instanceColor&&(Q=E.instanceColor)),Q!==void 0){let vt=Q.normalized,St=Q.itemSize,Vt=t.get(Q);if(Vt===void 0)continue;let K=Vt.buffer,_t=Vt.type,At=Vt.bytesPerElement,Ft=_t===i.INT||_t===i.UNSIGNED_INT||Q.gpuType===Ma;if(Q.isInterleavedBufferAttribute){let xt=Q.data,qt=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,Ee=Q.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let Ot=0;Ot<V.locationSize;Ot++)m(V.location+Ot,xt.meshPerAttribute);E.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Ot=0;Ot<V.locationSize;Ot++)p(V.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Ot=0;Ot<V.locationSize;Ot++)I(V.location+Ot,St/V.locationSize,_t,vt,qt*At,(Ee+St/V.locationSize*Ot)*At,Ft)}else{if(Q.isInstancedBufferAttribute){for(let xt=0;xt<V.locationSize;xt++)m(V.location+xt,Q.meshPerAttribute);E.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let xt=0;xt<V.locationSize;xt++)p(V.location+xt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let xt=0;xt<V.locationSize;xt++)I(V.location+xt,St/V.locationSize,_t,vt,St*At,St/V.locationSize*xt*At,Ft)}}else if(U!==void 0){let vt=U[$];if(vt!==void 0)switch(vt.length){case 2:i.vertexAttrib2fv(V.location,vt);break;case 3:i.vertexAttrib3fv(V.location,vt);break;case 4:i.vertexAttrib4fv(V.location,vt);break;default:i.vertexAttrib1fv(V.location,vt)}}}}S()}function C(){w();for(let E in n){let D=n[E];for(let P in D){let O=D[P];for(let B in O){let q=O[B];for(let U in q)u(q[U].object),delete q[U];delete O[B]}}delete n[E]}}function T(E){if(n[E.id]===void 0)return;let D=n[E.id];for(let P in D){let O=D[P];for(let B in O){let q=O[B];for(let U in q)u(q[U].object),delete q[U];delete O[B]}}delete n[E.id]}function h(E){for(let D in n){let P=n[D];for(let O in P){let B=P[O];if(B[E.id]===void 0)continue;let q=B[E.id];for(let U in q)u(q[U].object),delete q[U];delete B[E.id]}}}function x(E){for(let D in n){let P=n[D],O=E.isInstancedMesh===!0?E.id:0,B=P[O];if(B!==void 0){for(let q in B){let U=B[q];for(let $ in U)u(U[$].object),delete U[$];delete B[q]}delete P[O],Object.keys(P).length===0&&delete n[D]}}}function w(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:M,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfObject:x,releaseStatesOfProgram:h,initAttributes:b,enableAttribute:p,disableUnusedAttributes:S}}function p_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let g=0;g<u;g++)d+=c[g];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function m_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let h=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(h){return!(h!==qn&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(h){let x=h===Xn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(h!==xn&&h!==Cn&&!x&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(h){if(h==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Gt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Gt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),R=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:g,maxVertexTextures:_,maxTextureSize:b,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:S,maxVaryings:I,maxFragmentUniforms:R,maxSamples:C,samples:T}}function g_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Gn,a=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let g=f.length!==0||d||n!==0||s;return s=d,n=f.length,g},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,g){let _=f.clippingPlanes,b=f.clipIntersection,p=f.clipShadows,m=i.get(f);if(!s||_===null||_.length===0||r&&!p)r?u(null):c();else{let S=r?0:n,I=S*4,R=m.clippingState||null;l.value=R,R=u(_,d,I,g);for(let C=0;C!==I;++C)R[C]=e[C];m.clippingState=R,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,d,g,_){let b=f!==null?f.length:0,p=null;if(b!==0){if(p=l.value,_!==!0||p===null){let m=g+b*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(p===null||p.length<m)&&(p=new Float32Array(m));for(let I=0,R=g;I!==b;++I,R+=4)o.copy(f[I]).applyMatrix4(S,a),o.normal.toArray(p,R),p[R+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,p}}function M_(){return Zs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wd}u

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
	`)}function S_(){return Zs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xd}},`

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
	`)}function w_(){return Zs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${x_}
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
	`)}function T_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,g=!1){return d==null?null:g?o(d):r(d)}function r(d){if(d&&d.isTexture){let g=d.mapping;if(g===Ur||g===Fr)if(t.has(d)){let _=t.get(d).texture;return a(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let b=new qr(_.height);return b.fromEquirectangularTexture(i,d),t.set(d,b),d.addEventListener("dispose",c),a(b.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let g=d.mapping,_=g===Ur||g===Fr,b=g===Ti||g===Xi;if(_||b){let p=e.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new $r(i)),p=_?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let S=d.image;return _&&S&&S.height>0||b&&S&&l(S)?(n===null&&(n=new $r(i)),p=_?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",u),p.texture):null}}}return d}function a(d,g){return g===Ur?d.mapping=Ti:g===Fr&&(d.mapping=Xi),d}function l(d){let g=0,_=6;for(let b=0;b<_;b++)d[b]!==void 0&&g++;return g===_}function c(d){let g=d.target;g.removeEventListener("dispose",c);let _=t.get(g);_!==void 0&&(t.delete(g),_.dispose())}function u(d){let g=d.target;g.removeEventListener("dispose",u);let _=e.get(g);_!==void 0&&(e.delete(g),_.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function A_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ii("WebGLRenderer: "+n+" extension not supported."),s}}}function E_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(_=>delete s[_]);function a(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let p in _.attributes)t.remove(_.attributes[p]);_.removeEventListener("dispose",a),delete s[_.id],o.unregister(_);let b=r.get(_);b&&(t.remove(b),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,b){return s[b.id]!==void 0||(b.addEventListener("dispose",a),s[b.id]=new WeakRef(b),o.register(b,b.id,b),e.memory.geometries++),b}function u(_){let b=_.attributes;for(let p in b)t.update(b[p],i.ARRAY_BUFFER)}function f(_){let b=_.index,p=_.attributes.position,m=0;if(p===void 0)return;let S=b!==null?b.count:p.count-1,I=p.count>=65535?Rr:Er,R=new I(Math.ceil(S/3)*6,1),C=R.array;if(b!==null){let h=b.array;m=b.version;for(let x=0,w=0;x<S;x+=3){let M=h[x+0],E=h[x+1],D=h[x+2];C[w++]=M,C[w++]=E,C[w++]=E,C[w++]=D,C[w++]=D,C[w++]=M}}else{m=p.version;for(let h=0,x=0;h<S;h+=3){let w=h+0,M=h+1,E=h+2;C[x++]=w,C[x++]=M,C[x++]=M,C[x++]=E,C[x++]=E,C[x++]=w}}R.version=m;let T=r.get(_);T&&t.remove(T),r.set(_,R)}function d(_){let b=r.get(_);if(b){let p=_.index;p!==null&&b.version<p.version&&f(_)}else f(_);return r.get(_)}function g(){for(let _ in s){let b=s[_].deref();b!==void 0&&l(b)}}return{get:c,update:u,getWireframeAttribute:d,dispose:g}}function R_(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function u(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let b=0;for(let p=0;p<g;p++)b+=d[p];e.update(b,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function C_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:zt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function I_(i,t,e){let n=new WeakMap,s=new ge;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==f){let w=function(){h.dispose(),n.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],I=0;g===!0&&(I=1),_===!0&&(I=2),b===!0&&(I=3);let R=a.attributes.position.count*I,C=1;R>t.maxTextureSize&&(C=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);let T=new Float32Array(R*C*4*f),h=new wr(T,R,C,f);h.type=Cn,h.needsUpdate=!0;let x=I*4;for(let M=0;M<f;M++){let E=p[M],D=m[M],P=S[M],O=R*C*4*M;for(let B=0;B<E.count;B++){let q=B*x;g===!0&&(s.fromBufferAttribute(E,B),T[O+q+0]=s.x,T[O+q+1]=s.y,T[O+q+2]=s.z,T[O+q+3]=0),_===!0&&(s.fromBufferAttribute(D,B),T[O+q+4]=s.x,T[O+q+5]=s.y,T[O+q+6]=s.z,T[O+q+7]=0),b===!0&&(s.fromBufferAttribute(P,B),T[O+q+8]=s.x,T[O+q+9]=s.y,T[O+q+10]=s.z,T[O+q+11]=P.itemSize===4?s.w:1)}}d={count:f,texture:h,size:new Kt(R,C)},n.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let b=0;b<c.length;b++)g+=c[b];let _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function P_(i,t,e,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==u&&(g.update(),r.set(g,u))}return d}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}function D_(i,t,e,n,s,r){let o=new mn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Vn;u.setAttribute("position",new Rn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Rn([0,2,0,0,2,0],2));let f=new sa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new sn(u,f),g=new _a(-1,1,1,-1,0,1),_=null,b=null,p=!1,m,S=null,I=[],R=!1,C=performance.now();this.setSize=function(T,h){o.setSize(T,h),a!==null&&a.setSize(T,h),l!==null&&l.setSize(T,h);for(let x=0;x<I.length;x++){let w=I[x];w.setSize&&w.setSize(T,h)}},this.setEffects=function(T){I=T,R=I.length>0&&I[0].isRenderPass===!0;let h=o.width,x=o.height;I.length>0&&a===null&&(a=new mn(h,x,{type:Xn,depthBuffer:!1,stencilBuffer:!1}),l=new mn(h,x,{type:Xn,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&I.some(M=>M.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&c===null&&(c=new wi(h,x),r===!0&&(c.format=ci,c.type=_s)),o.dispose(),o.depthTexture=w?c:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let M=0;M<I.length;M++){let E=I[M];E.setSize&&E.setSize(h,x),w&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(T,h){if(p||T.toneMapping===li&&I.length===0)return!1;if(S=h,h!==null){let x=h.width,w=h.height;(o.width!==x||o.height!==w)&&this.setSize(x,w)}return R===!1&&T.setRenderTarget(o),m=T.toneMapping,T.toneMapping=li,!0},this.hasRenderPass=function(){return R},this.end=function(T){T.toneMapping=m,p=!0;let h=performance.now(),x=(h-C)/1e3;C=h;let w=o,M=a;for(let E=0;E<I.length;E++){let D=I[E];D.enabled!==!1&&(D.render(T,M,w,x),D.needsSwap!==!1&&(w=M,M=M===a?l:a))}if(_!==T.outputColorSpace||b!==T.toneMapping){_=T.outputColorSpace,b=T.toneMapping,f.defines={},ee.getTransfer(_)===ce&&(f.defines.SRGB_TRANSFER="");let E=L_[b];E&&(f.defines[E]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=w.texture,T.setRenderTarget(S),T.render(d,g),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}function Ks(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Td[s];if(r===void 0&&(r=new Float32Array(s),Td[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ne(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ue(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function hl(i,t){let e=Ad[t];e===void 0&&(e=new Int32Array(t),Ad[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function N_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function U_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2fv(this.addr,t),Ue(e,t)}}function F_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;i.uniform3fv(this.addr,t),Ue(e,t)}}function O_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4fv(this.addr,t),Ue(e,t)}}function B_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,n))return;Cd.set(n),i.uniformMatrix2fv(this.addr,!1,Cd),Ue(e,n)}}function k_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,n))return;Rd.set(n),i.uniformMatrix3fv(this.addr,!1,Rd),Ue(e,n)}}function z_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,n))return;Ed.set(n),i.uniformMatrix4fv(this.addr,!1,Ed),Ue(e,n)}}function H_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function G_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2iv(this.addr,t),Ue(e,t)}}function V_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3iv(this.addr,t),Ue(e,t)}}function W_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4iv(this.addr,t),Ue(e,t)}}function X_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2uiv(this.addr,t),Ue(e,t)}}function $_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3uiv(this.addr,t),Ue(e,t)}}function Y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4uiv(this.addr,t),Ue(e,t)}}function ul(i){return i.version===0&&(i.compareFunction=Zc,i.needsUpdate=!0),i}function J_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ul($d):r=qd,e.setTexture2D(t||r,s)}function Z_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Zd,s)}function K_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ul(Yd):r=Kd,e.setTextureCube(t||r,s)}function j_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Jd,s)}function Q_(i){switch(i){case 5126:return N_;case 35664:return U_;case 35665:return F_;case 35666:return O_;case 35674:return B_;case 35675:return k_;case 35676:return z_;case 5124:case 35670:return H_;case 35667:case 35671:return G_;case 35668:case 35672:return V_;case 35669:case 35673:return W_;case 5125:return X_;case 36294:return q_;case 36295:return $_;case 36296:return Y_;case 35678:case 36198:case 36298:case 36306:case 35682:return J_;case 35679:case 36299:case 36307:return Z_;case 35680:case 36300:case 36308:case 36293:return K_;case 36289:case 36303:case 36311:case 36292:return j_}}function tx(i,t){i.uniform1fv(this.addr,t)}function ex(i,t){let e=Ks(t,this.size,2);i.uniform2fv(this.addr,e)}function nx(i,t){let e=Ks(t,this.size,3);i.uniform3fv(this.addr,e)}function ix(i,t){let e=Ks(t,this.size,4);i.uniform4fv(this.addr,e)}function sx(i,t){let e=Ks(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function rx(i,t){let e=Ks(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ox(i,t){let e=Ks(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ax(i,t){i.uniform1iv(this.addr,t)}function lx(i,t){i.uniform2iv(this.addr,t)}function cx(i,t){i.uniform3iv(this.addr,t)}function hx(i,t){i.uniform4iv(this.addr,t)}function ux(i,t){i.uniform1uiv(this.addr,t)}function dx(i,t){i.uniform2uiv(this.addr,t)}function fx(i,t){i.uniform3uiv(this.addr,t)}function px(i,t){i.uniform4uiv(this.addr,t)}function mx(i,t,e){let n=this.cache,s=t.length,r=hl(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=ul($d):o=qd;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function gx(i,t,e){let n=this.cache,s=t.length,r=hl(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Zd,r[o])}function _x(i,t,e){let n=this.cache,s=t.length,r=hl(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ul(Yd):o=Kd;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function xx(i,t,e){let n=this.cache,s=t.length,r=hl(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Jd,r[o])}function vx(i){switch(i){case 5126:return tx;case 35664:return ex;case 35665:return nx;case 35666:return ix;case 35674:return sx;case 35675:return rx;case 35676:return ox;case 5124:case 35670:return ax;case 35667:case 35671:return lx;case 35668:case 35672:return cx;case 35669:case 35673:return hx;case 5125:return ux;case 36294:return dx;case 36295:return fx;case 36296:return px;case 35678:case 36198:case 36298:case 36306:case 35682:return mx;case 35679:case 36299:case 36307:return gx;case 35680:case 36300:case 36308:case 36293:return _x;case 36289:case 36303:case 36311:case 36292:return xx}}function Id(i,t){i.seq.push(t),i.map[t.id]=t}function yx(i,t,e){let n=i.name,s=n.length;for(hh.lastIndex=0;;){let r=hh.exec(n),o=hh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Id(e,c===void 0?new fh(a,i,t):new ph(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new mh(a),Id(e,f)),e=f}}}function Pd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function Sx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function wx(i){ee._getMatrix(Ld,ee.workingColorSpace,i);let t=`mat3( ${Ld.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case br:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return Gt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Dd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Sx(i.getShaderSource(t),a)}else return r}function Tx(i,t){let e=wx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function Ex(i,t){let e=Ax[t];return e===void 0?(Gt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Rx(){ee.getLuminanceCoefficients(ol);let i=ol.x.toFixed(4),t=ol.y.toFixed(4),e=ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xr).join(`
`)}function Ix(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Px(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Xr(i){return i!==""}function Nd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ud(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function gh(i){return i.replace(Lx,Dx)}function Dx(i,t){let e=Jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return gh(e)}function Fd(i){return i.replace(Nx,Ux)}function Ux(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Od(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Ox(i){return Fx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function kx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Bx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function Hx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":zx[i.combine]||"ENVMAP_BLENDING_NONE"}function Gx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Ox(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=kx(e),f=Hx(e),d=Cx(e),g=Ix(r),_=s.createProgram(),b,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Xr).join(`
`),b.length>0&&(b+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Xr).join(`
`),p.length>0&&(p+=`
`)):(b=[Od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xr).join(`
`),p=[Od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==li?"#define TONE_MAPPING":"",e.toneMapping!==li?Jt.tonemapping_pars_fragment:"",e.toneMapping!==li?Ex("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,Tx("linearToOutputTexel",e.outputColorSpace),Rx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xr).join(`
`)),o=gh(o),o=Nd(o,e),o=Ud(o,e),a=gh(a),a=Nd(a,e),a=Ud(a,e),o=Fd(o),a=Fd(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,b=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,p=["#define varying in",e.glslVersion===Kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=m+b+o,I=m+p+a,R=Pd(s,s.VERTEX_SHADER,S),C=Pd(s,s.FRAGMENT_SHADER,I);s.attachShader(_,R),s.attachShader(_,C),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(M){if(i.debug.checkShaderErrors){let E=s.getProgramInfoLog(_)||"",D=s.getShaderInfoLog(R)||"",P=s.getShaderInfoLog(C)||"",O=E.trim(),B=D.trim(),q=P.trim(),U=!0,$=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,R,C);else{let V=Dd(s,R,"vertex"),Q=Dd(s,C,"fragment");zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+O+`
`+V+`
`+Q)}else O!==""?Gt("WebGLProgram: Program Info Log:",O):(B===""||q==="")&&($=!1);$&&(M.diagnostics={runnable:U,programLog:O,vertexShader:{log:B,prefix:b},fragmentShader:{log:q,prefix:p}})}s.deleteShader(R),s.deleteShader(C),h=new Js(s,_),x=Px(s,_)}let h;this.getUniforms=function(){return h===void 0&&T(this),h};let x;this.getAttributes=function(){return x===void 0&&T(this),x};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(_,bx)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Mx++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=C,this}function Wx(i){return i===qi||i===Hr||i===Gr}function Xx(i,t,e,n,s,r){let o=new Tr,a=new _h,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(h){return l.add(h),h===0?"uv":`uv${h}`}function _(h,x,w,M,E,D){let P=M.fog,O=E.geometry,B=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?M.environment:null,q=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap,U=t.get(h.envMap||B,q),$=d[h.type],V=n.precision;h.precision!==null&&(V=n.getMaxPrecision(h.precision),V!==h.precision&&Gt("WebGLProgram.getParameters:",h.precision,"not supported, using",V,"instead."));let Q=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,vt=Q!==void 0?Q.length:0,St=0;O.morphAttributes.position!==void 0&&(St=1),O.morphAttributes.normal!==void 0&&(St=2),O.morphAttributes.color!==void 0&&(St=3);let Vt,K,_t,At;if($){let pt=ui[$];Vt=pt.vertexShader,K=pt.fragmentShader}else{Vt=h.vertexShader,K=h.fragmentShader;let pt=a.getVertexShaderStage(h),Yt=a.getFragmentShaderStage(h);a.update(h,pt,Yt),_t=pt.id,At=Yt.id}let Ft=i.getRenderTarget(),xt=i.state.buffers.depth.getReversed(),qt=E.isInstancedMesh===!0,Ee=E.isBatchedMesh===!0,Ot=!!h.map,he=!!h.matcap,xe=!!U,Qt=xe&&U.isPMREMTexture===!0,He=!!h.aoMap,we=!!h.lightMap,bn=!!h.bumpMap&&h.wireframe===!1,ve=!!h.normalMap,Un=!!h.displacementMap,Ge=!!h.emissiveMap,dn=!!h.metalnessMap,Mn=!!h.roughnessMap,Sn=h.anisotropy>0,F=h.clearcoat>0,wn=h.diffuseRoughness>0,ye=h.dispersion>0,be=h.retroreflectivity>0,lt=h.iridescence>0,Pe=h.sheen>0,Bt=h.transmission>0,Xt=Sn&&!!h.anisotropyMap,A=F&&!!h.clearcoatMap,v=F&&!!h.clearcoatNormalMap,k=F&&!!h.clearcoatRoughnessMap,tt=wn&&!!h.diffuseRoughnessMap,j=lt&&!!h.iridescenceMap,ot=lt&&!!h.iridescenceThicknessMap,ct=Pe&&!!h.sheenColorMap,J=Pe&&!!h.sheenRoughnessMap,Z=!!h.specularMap,at=!!h.specularColorMap,Tt=!!h.specularIntensityMap,L=Bt&&!!h.transmissionMap,Y=Bt&&!!h.thicknessMap,et=!!h.gradientMap,st=!!h.alphaMap,dt=h.alphaTest>0,ft=!!h.alphaHash,kt=!!h.extensions,nt=li;h.toneMapped&&(Ft===null||Ft.isXRRenderTarget===!0)&&(nt=i.toneMapping);let $t=Qt?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Pt={shaderID:$,shaderType:h.type,shaderName:h.name,vertexShader:Vt,fragmentShader:K,defines:h.defines,customVertexShaderID:_t,customFragmentShaderID:At,isRawShaderMaterial:h.isRawShaderMaterial===!0,glslVersion:h.glslVersion,precision:V,batching:Ee,batchingColor:Ee&&E._colorsTexture!==null,instancing:qt,instancingColor:qt&&E.instanceColor!==null,instancingMorph:qt&&E.morphTexture!==null,outputColorSpace:Ft===null?i.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:ee.workingColorSpace,alphaToCoverage:!!h.alphaToCoverage,map:Ot,matcap:he,envMap:xe,envMapMode:xe&&U.mapping,envMapPMREM:Qt,envMapMaxLod:Qt?$t.length-1:null,envMapSize:Qt?$t[0].width:null,aoMap:He,lightMap:we,bumpMap:bn,normalMap:ve,displacementMap:Un,emissiveMap:Ge,normalMapObjectSpace:ve&&h.normalMapType===rd,normalMapTangentSpace:ve&&h.normalMapType===$c,packedNormalMap:ve&&h.normalMapType===$c&&Wx(h.normalMap.format),metalnessMap:dn,roughnessMap:Mn,anisotropy:Sn,anisotropyMap:Xt,clearcoat:F,clearcoatMap:A,clearcoatNormalMap:v,clearcoatRoughnessMap:k,diffuseRoughness:wn,diffuseRoughnessMap:tt,dispersion:ye,retroreflection:be,iridescence:lt,iridescenceMap:j,iridescenceThicknessMap:ot,sheen:Pe,sheenColorMap:ct,sheenRoughnessMap:J,specularMap:Z,specularColorMap:at,specularIntensityMap:Tt,transmission:Bt,transmissionMap:L,thicknessMap:Y,gradientMap:et,opaque:h.transparent===!1&&h.blending===$s&&h.alphaToCoverage===!1,alphaMap:st,alphaTest:dt,alphaHash:ft,combine:h.combine,mapUv:Ot&&g(h.map.channel),aoMapUv:He&&g(h.aoMap.channel),lightMapUv:we&&g(h.lightMap.channel),bumpMapUv:bn&&g(h.bumpMap.channel),normalMapUv:ve&&g(h.normalMap.channel),displacementMapUv:Un&&g(h.displacementMap.channel),emissiveMapUv:Ge&&g(h.emissiveMap.channel),metalnessMapUv:dn&&g(h.metalnessMap.channel),roughnessMapUv:Mn&&g(h.roughnessMap.channel),anisotropyMapUv:Xt&&g(h.anisotropyMap.channel),clearcoatMapUv:A&&g(h.clearcoatMap.channel),clearcoatNormalMapUv:v&&g(h.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&g(h.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&g(h.diffuseRoughnessMap.channel),iridescenceMapUv:j&&g(h.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&g(h.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&g(h.sheenColorMap.channel),sheenRoughnessMapUv:J&&g(h.sheenRoughnessMap.channel),specularMapUv:Z&&g(h.specularMap.channel),specularColorMapUv:at&&g(h.specularColorMap.channel),specularIntensityMapUv:Tt&&g(h.specularIntensityMap.channel),transmissionMapUv:L&&g(h.transmissionMap.channel),thicknessMapUv:Y&&g(h.thicknessMap.channel),alphaMapUv:st&&g(h.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ve||Sn),vertexNormals:!!O.attributes.normal,vertexColors:h.vertexColors,vertexAlphas:h.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!O.attributes.uv&&(Ot||st),fog:!!P,useFog:h.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:h.wireframe===!1&&(h.flatShading===!0||O.attributes.normal===void 0&&ve===!1&&(h.isMeshLambertMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isMeshPhysicalMaterial)),sizeAttenuation:h.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:xt,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:St,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(pt=>pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:h.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:Ot&&h.map.isVideoTexture===!0&&ee.getTransfer(h.map.colorSpace)===ce,decodeVideoTextureEmissive:Ge&&h.emissiveMap.isVideoTexture===!0&&ee.getTransfer(h.emissiveMap.colorSpace)===ce,premultipliedAlpha:h.premultipliedAlpha,doubleSided:h.side===on,flipSided:h.side===rn,useDepthPacking:h.depthPacking>=0,depthPacking:h.depthPacking||0,index0AttributeName:h.index0AttributeName,extensionClipCullDistance:kt&&h.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&h.extensions.multiDraw===!0||Ee)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:h.customProgramCacheKey()};return Pt.vertexUv1s=l.has(1),Pt.vertexUv2s=l.has(2),Pt.vertexUv3s=l.has(3),l.clear(),Pt}function b(h){let x=[];if(h.shaderID?x.push(h.shaderID):(x.push(h.customVertexShaderID),x.push(h.customFragmentShaderID)),h.defines!==void 0)for(let w in h.defines)x.push(w),x.push(h.defines[w]);return h.isRawShaderMaterial===!1&&(p(x,h),m(x,h)),x.push(h.customProgramCacheKey),x.join()}function p(h,x){h.push(x.precision),h.push(x.outputColorSpace),h.push(x.envMapMode),h.push(x.envMapPMREM),h.push(x.envMapMaxLod),h.push(x.envMapSize),h.push(x.mapUv),h.push(x.alphaMapUv),h.push(x.lightMapUv),h.push(x.aoMapUv),h.push(x.bumpMapUv),h.push(x.normalMapUv),h.push(x.displacementMapUv),h.push(x.emissiveMapUv),h.push(x.metalnessMapUv),h.push(x.roughnessMapUv),h.push(x.anisotropyMapUv),h.push(x.clearcoatMapUv),h.push(x.clearcoatNormalMapUv),h.push(x.clearcoatRoughnessMapUv),h.push(x.diffuseRoughnessMapUv),h.push(x.iridescenceMapUv),h.push(x.iridescenceThicknessMapUv),h.push(x.sheenColorMapUv),h.push(x.sheenRoughnessMapUv),h.push(x.specularMapUv),h.push(x.specularColorMapUv),h.push(x.specularIntensityMapUv),h.push(x.transmissionMapUv),h.push(x.thicknessMapUv),h.push(x.combine),h.push(x.fogExp2),h.push(x.sizeAttenuation),h.push(x.morphTargetsCount),h.push(x.numSunLights),h.push(x.numDirLights),h.push(x.numPointLights),h.push(x.numSpotLights),h.push(x.numSpotLightMaps),h.push(x.numHemiLights),h.push(x.numRectAreaLights),h.push(x.numSunLightShadows),h.push(x.numDirLightShadows),h.push(x.numPointLightShadows),h.push(x.numSpotLightShadows),h.push(x.numSpotLightShadowsWithMaps),h.push(x.numLightProbeGrids),h.push(x.shadowMapType),h.push(x.toneMapping),h.push(x.numClippingPlanes),h.push(x.numClipIntersection),h.push(x.depthPacking)}function m(h,x){o.disableAll(),x.instancing&&o.enable(0),x.instancingColor&&o.enable(1),x.instancingMorph&&o.enable(2),x.matcap&&o.enable(3),x.envMap&&o.enable(4),x.normalMapObjectSpace&&o.enable(5),x.normalMapTangentSpace&&o.enable(6),x.clearcoat&&o.enable(7),x.iridescence&&o.enable(8),x.alphaTest&&o.enable(9),x.vertexColors&&o.enable(10),x.vertexAlphas&&o.enable(11),x.vertexUv1s&&o.enable(12),x.vertexUv2s&&o.enable(13),x.vertexUv3s&&o.enable(14),x.vertexTangents&&o.enable(15),x.anisotropy&&o.enable(16),x.alphaHash&&o.enable(17),x.batching&&o.enable(18),x.dispersion&&o.enable(19),x.retroreflection&&o.enable(24),x.diffuseRoughness&&o.enable(25),x.batchingColor&&o.enable(20),x.gradientMap&&o.enable(21),x.packedNormalMap&&o.enable(22),x.vertexNormals&&o.enable(23),h.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),x.numLightProbeGrids>0&&o.enable(22),x.hasPositionAttribute&&o.enable(23),h.push(o.mask)}function S(h){let x=d[h.type],w;if(x){let M=ui[x];w=xd.clone(M.uniforms)}else w=h.uniforms;return w}function I(h,x){let w=u.get(x);return w!==void 0?++w.usedTimes:(w=new Gx(i,x,h,s),c.push(w),u.set(x,w)),w}function R(h){if(--h.usedTimes===0){let x=c.indexOf(h);c[x]=c[c.length-1],c.pop(),u.delete(h.cacheKey),h.destroy()}}function C(h){a.remove(h)}function T(){a.dispose()}return{getParameters:_,getProgramCacheKey:b,getUniforms:S,acquireProgram:I,releaseProgram:R,releaseShaderCache:C,programs:c,dispose:T}}function qx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function $x(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Bd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function kd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let g=0;return d.isInstancedMesh&&(g+=2),d.isSkinnedMesh&&(g+=1),g}function a(d,g,_,b,p,m){let S=i[t];return S===void 0?(S={id:d.id,object:d,geometry:g,material:_,materialVariant:o(d),groupOrder:b,renderOrder:d.renderOrder,z:p,group:m},i[t]=S):(S.id=d.id,S.object=d,S.geometry=g,S.material=_,S.materialVariant=o(d),S.groupOrder=b,S.renderOrder=d.renderOrder,S.z=p,S.group=m),t++,S}function l(d,g,_,b,p,m,S){S.reversedDepth===!0&&(p=-p);let I=a(d,g,_,b,p,m);_.transmission>0?n.push(I):_.transparent===!0?s.push(I):e.push(I)}function c(d,g,_,b,p,m){let S=a(d,g,_,b,p,m);_.transmission>0?n.unshift(S):_.transparent===!0?s.unshift(S):e.unshift(S)}function u(d,g){e.length>1&&e.sort(d||$x),n.length>1&&n.sort(g||Bd),s.length>1&&s.sort(g||Bd)}function f(){for(let d=t,g=i.length;d<g;d++){let _=i[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function Yx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new kd,i.set(n,[o])):s>=r.length?(o=new kd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Jx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new oe};break;case"SpotLight":e={position:new W,direction:new W,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new oe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":e={color:new oe,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function Zx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function jx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Qx(i){let t=new Jx,e=Zx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new W,r=new Ae,o=new Ae;function a(c){let u=0,f=0,d=0,g=0,_=0,b=0,p=0,m=0,S=0,I=0,R=0,C=0,T=0,h=0,x=0,w=0;c.sort(jx);for(let E=0,D=c.length;E<D;E++){let P=c[E],O=P.color,B=P.intensity,q=P.distance,U=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===qi?U=P.shadow.map.texture:U=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=O.r*B,f+=O.g*B,d+=O.b*B;else if(P.isSunLight){let $=t.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let V=P.shadow,Q=e.get(P);Q.shadowIntensity=V.intensity,Q.shadowBias=V.bias,Q.shadowNormalBias=V.normalBias,Q.shadowRadius=V.radius,Q.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[_]=Q,n.sunShadowMap[_]=U;let vt=V.getViewportCount();for(let St=0;St<vt;St++)n.sunShadowMatrix[b+St]=V.getMatrix(St),n.sunShadowCascade[b+St]=V._cascadeData[St];b+=vt,_++}n.sun[g]=$,g++}else if(P.isDirectionalLight){let $=t.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let V=P.shadow,Q=e.get(P);Q.shadowIntensity=V.intensity,Q.shadowBias=V.bias,Q.shadowNormalBias=V.normalBias,Q.shadowRadius=V.radius,Q.shadowMapSize=V.mapSize,n.directionalShadow[p]=Q,n.directionalShadowMap[p]=U,n.directionalShadowMatrix[p]=P.shadow.matrix,C++}n.directional[p]=$,p++}else if(P.isSpotLight){let $=t.get(P);$.position.setFromMatrixPosition(P.matrixWorld),$.color.copy(O).multiplyScalar(B),$.distance=q,$.coneCos=Math.cos(P.angle),$.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),$.decay=P.decay,n.spot[S]=$;let V=P.shadow;if(P.map&&(n.spotLightMap[x]=P.map,x++,V.updateMatrices(P),P.castShadow&&w++),n.spotLightMatrix[S]=V.matrix,P.castShadow){let Q=e.get(P);Q.shadowIntensity=V.intensity,Q.shadowBias=V.bias,Q.shadowNormalBias=V.normalBias,Q.shadowRadius=V.radius,Q.shadowMapSize=V.mapSize,n.spotShadow[S]=Q,n.spotShadowMap[S]=U,h++}S++}else if(P.isRectAreaLight){let $=t.get(P);$.color.copy(O).multiplyScalar(B),$.halfWidth.set(P.width*.5,0,0),$.halfHeight.set(0,P.height*.5,0),n.rectArea[I]=$,I++}else if(P.isPointLight){let $=t.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),$.distance=P.distance,$.decay=P.decay,P.castShadow){let V=P.shadow,Q=e.get(P);Q.shadowIntensity=V.intensity,Q.shadowBias=V.bias,Q.shadowNormalBias=V.normalBias,Q.shadowRadius=V.radius,Q.shadowMapSize=V.mapSize,Q.shadowCameraNear=V.camera.near,Q.shadowCameraFar=V.camera.far,n.pointShadow[m]=Q,n.pointShadowMap[m]=U,n.pointShadowMatrix[m]=P.shadow.matrix,T++}n.point[m]=$,m++}else if(P.isHemisphereLight){let $=t.get(P);$.skyColor.copy(P.color).multiplyScalar(B),$.groundColor.copy(P.groundColor).multiplyScalar(B),n.hemi[R]=$,R++}}I>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let M=n.hash;(M.sunLength!==g||M.directionalLength!==p||M.pointLength!==m||M.spotLength!==S||M.rectAreaLength!==I||M.hemiLength!==R||M.numSunShadows!==_||M.numDirectionalShadows!==C||M.numPointShadows!==T||M.numSpotShadows!==h||M.numSpotMaps!==x)&&(n.sun.length=g,n.directional.length=p,n.spot.length=S,n.rectArea.length=I,n.point.length=m,n.hemi.length=R,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=h,n.spotShadowMap.length=h,n.spotLightMatrix.length=h+x-w,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=w,M.sunLength=g,M.directionalLength=p,M.pointLength=m,M.spotLength=S,M.rectAreaLength=I,M.hemiLength=R,M.numSunShadows=_,M.numDirectionalShadows=C,M.numPointShadows=T,M.numSpotShadows=h,M.numSpotMaps=x,n.version=Kx++)}function l(c,u){let f=0,d=0,g=0,_=0,b=0,p=0,m=u.matrixWorldInverse;for(let S=0,I=c.length;S<I;S++){let R=c[S];if(R.isSunLight){let C=n.sun[f];C.direction.setFromMatrixPosition(R.matrixWorld),C.direction.transformDirection(m),f++}else if(R.isDirectionalLight){let C=n.directional[d];C.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),d++}else if(R.isSpotLight){let C=n.spot[_];C.position.setFromMatrixPosition(R.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),_++}else if(R.isRectAreaLight){let C=n.rectArea[b];C.position.setFromMatrixPosition(R.matrixWorld),C.position.applyMatrix4(m),o.identity(),r.copy(R.matrixWorld),r.premultiply(m),o.extractRotation(r),C.halfWidth.set(R.width*.5,0,0),C.halfHeight.set(0,R.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),b++}else if(R.isPointLight){let C=n.point[g];C.position.setFromMatrixPosition(R.matrixWorld),C.position.applyMatrix4(m),g++}else if(R.isHemisphereLight){let C=n.hemi[p];C.direction.setFromMatrixPosition(R.matrixWorld),C.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:n}}function zd(i){let t=new Qx(i),e=[],n=[],s=[];function r(f){u.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function tv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new zd(i),t.set(s,[a])):r>=o.length?(a=new zd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function rv(i,t,e){let n=new ps,s=new Kt,r=new Kt,o=new ge,a=new ra,l=new oa,c={},u=e.maxTextureSize,f={[Wi]:rn,[rn]:Wi,[on]:on},d=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:ev,fragmentShader:nv}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let _=new Vn;_.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new sn(_,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nr;let m=this.type;this.render=function(T,h,x){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===Fu&&(Gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Nr);let w=i.getRenderTarget(),M=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),D=i.state;D.setBlending(ms),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let P=m!==this.type;P&&h.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(B=>B.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,B=T.length;O<B;O++){let q=T[O],U=q.shadow;if(U===void 0){Gt("WebGLShadowMap:",q,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let $=U.getFrameExtents();s.multiply($),r.copy(U.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/$.x),s.x=r.x*$.x,U.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/$.y),s.y=r.y*$.y,U.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=V,U.map===null||P===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===qs){if(q.isPointLight){Gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new mn(s.x,s.y,{format:qi,type:Xn,minFilter:Be,magFilter:Be,generateMipmaps:!1}),U.map.texture.name=q.name+".shadowMap",U.map.depthTexture=new wi(s.x,s.y,Cn),U.map.depthTexture.name=q.name+".shadowMapDepth",U.map.depthTexture.format=si,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Me,U.map.depthTexture.magFilter=Me}else q.isPointLight?(U.map=new qr(s.x),U.map.depthTexture=new Ir(s.x,Wn)):(U.map=new mn(s.x,s.y),U.map.depthTexture=new wi(s.x,s.y,Wn)),U.map.depthTexture.name=q.name+".shadowMap",U.map.depthTexture.format=si,this.type===Nr?(U.map.depthTexture.compareFunction=V?Jc:Yc,U.map.depthTexture.minFilter=Be,U.map.depthTexture.magFilter=Be):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Me,U.map.depthTexture.magFilter=Me);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let Q=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();q.isPointLight!==!0&&U.updateMatrices(q,x);let vt=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:x.layers;for(let St=0;St<Q;St++){let Vt=U.getCamera(St);if(q.isPointLight){let K=U.camera,_t=U.matrix,At=q.distance||K.far;At!==K.far&&(K.far=At,K.updateProjectionMatrix()),Wr.setFromMatrixPosition(q.matrixWorld),K.position.copy(Wr),uh.copy(K.position),uh.add(iv[St]),K.up.copy(sv[St]),K.lookAt(uh),K.updateMatrixWorld(),_t.makeTranslation(-Wr.x,-Wr.y,-Wr.z),Hd.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Hd,K.coordinateSystem,K.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,St),i.clear();else{St===0&&(i.setRenderTarget(U.map),i.clear());let K=U.getViewport(St);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),D.viewport(o)}n=U.getFrustum(St),R(h,x,Vt,q,vt,this.type)}U.isPointLightShadow!==!0&&this.type===qs&&S(U,x),U.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(w,M,E)};function S(T,h){let x=t.update(b);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,g.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),T.mapPass===null?T.mapPass=new mn(s.x,s.y,{format:qi,type:Xn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(h,null,x,d,b,null),g.uniforms.shadow_pass.value=T.mapPass.texture,g.uniforms.resolution.value.set(T.map.width,T.map.height),g.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(h,null,x,g,b,null)}function I(T,h,x,w){let M=null,E=x.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(E!==void 0)M=E;else if(M=x.isPointLight===!0?l:a,i.localClippingEnabled&&h.clipShadows===!0&&Array.isArray(h.clippingPlanes)&&h.clippingPlanes.length!==0||h.displacementMap&&h.displacementScale!==0||h.alphaMap&&h.alphaTest>0||h.map&&h.alphaTest>0||h.alphaToCoverage===!0){let D=M.uuid,P=h.uuid,O=c[D];O===void 0&&(O={},c[D]=O);let B=O[P];B===void 0&&(B=M.clone(),O[P]=B,h.addEventListener("dispose",C)),M=B}if(M.visible=h.visible,M.wireframe=h.wireframe,w===qs?M.side=h.shadowSide!==null?h.shadowSide:h.side:M.side=h.shadowSide!==null?h.shadowSide:f[h.side],M.alphaMap=h.alphaMap,M.alphaTest=h.alphaToCoverage===!0?.5:h.alphaTest,M.map=h.map,M.clipShadows=h.clipShadows,M.clippingPlanes=h.clippingPlanes,M.clipIntersection=h.clipIntersection,M.displacementMap=h.displacementMap,M.displacementScale=h.displacementScale,M.displacementBias=h.displacementBias,M.wireframeLinewidth=h.wireframeLinewidth,M.linewidth=h.linewidth,x.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let D=i.properties.get(M);D.light=x}return M}function R(T,h,x,w,M,E){if(T.visible===!1)return;if(T.layers.test(M)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&E===qs)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,T.matrixWorld);let O=t.update(T),B=T.material;if(Array.isArray(B)){let q=O.groups;for(let U=0,$=q.length;U<$;U++){let V=q[U],Q=B[V.materialIndex];if(Q&&Q.visible){let vt=I(T,Q,w,E);T.onBeforeShadow(i,T,h,x,O,vt,V),i.renderBufferDirect(x,null,O,vt,T,V),T.onAfterShadow(i,T,h,x,O,vt,V)}}}else if(B.visible){let q=I(T,B,w,E);T.onBeforeShadow(i,T,h,x,O,q,null),i.renderBufferDirect(x,null,O,q,T,null),T.onAfterShadow(i,T,h,x,O,q,null)}}let P=T.children;for(let O=0,B=P.length;O<B;O++)R(P[O],h,x,w,M,E)}function C(T){T.target.removeEventListener("dispose",C);for(let x in c){let w=c[x],M=T.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}function ov(i,t){function e(){let L=!1,Y=new ge,et=null,st=new ge(0,0,0,0);return{setMask:function(dt){et!==dt&&!L&&(i.colorMask(dt,dt,dt,dt),et=dt)},setLocked:function(dt){L=dt},setClear:function(dt,ft,kt,nt,$t){$t===!0&&(dt*=nt,ft*=nt,kt*=nt),Y.set(dt,ft,kt,nt),st.equals(Y)===!1&&(i.clearColor(dt,ft,kt,nt),st.copy(Y))},reset:function(){L=!1,et=null,st.set(-1,0,0,0)}}}function n(){let L=!1,Y=!1,et=null,st=null,dt=null;return{setReversed:function(ft){if(Y!==ft){let kt=t.get("EXT_clip_control");ft?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),Y=ft;let nt=dt;dt=null,this.setClear(nt)}},getReversed:function(){return Y},setTest:function(ft){ft?xt(i.DEPTH_TEST):qt(i.DEPTH_TEST)},setMask:function(ft){et!==ft&&!L&&(i.depthMask(ft),et=ft)},setFunc:function(ft){if(Y&&(ft=gd[ft]),st!==ft){switch(ft){case Go:i.depthFunc(i.NEVER);break;case Vo:i.depthFunc(i.ALWAYS);break;case Wo:i.depthFunc(i.LESS);break;case Bs:i.depthFunc(i.LEQUAL);break;case Xo:i.depthFunc(i.EQUAL);break;case qo:i.depthFunc(i.GEQUAL);break;case $o:i.depthFunc(i.GREATER);break;case Yo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}st=ft}},setLocked:function(ft){L=ft},setClear:function(ft){dt!==ft&&(dt=ft,Y&&(ft=1-ft),i.clearDepth(ft))},reset:function(){L=!1,et=null,st=null,dt=null,Y=!1}}}function s(){let L=!1,Y=null,et=null,st=null,dt=null,ft=null,kt=null,nt=null,$t=null;return{setTest:function(Pt){L||(Pt?xt(i.STENCIL_TEST):qt(i.STENCIL_TEST))},setMask:function(Pt){Y!==Pt&&!L&&(i.stencilMask(Pt),Y=Pt)},setFunc:function(Pt,pt,Yt){(et!==Pt||st!==pt||dt!==Yt)&&(i.stencilFunc(Pt,pt,Yt),et=Pt,st=pt,dt=Yt)},setOp:function(Pt,pt,Yt){(ft!==Pt||kt!==pt||nt!==Yt)&&(i.stencilOp(Pt,pt,Yt),ft=Pt,kt=pt,nt=Yt)},setLocked:function(Pt){L=Pt},setClear:function(Pt){$t!==Pt&&(i.clearStencil(Pt),$t=Pt)},reset:function(){L=!1,Y=null,et=null,st=null,dt=null,ft=null,kt=null,nt=null,$t=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,u={},f={},d={},g=new WeakMap,_=[],b=null,p=!1,m=null,S=null,I=null,R=null,C=null,T=null,h=null,x=new oe(0,0,0),w=0,M=!1,E=null,D=null,P=null,O=null,B=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,$=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(V)[1]),U=$>=1):V.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),U=$>=2);let Q=null,vt={},St=i.getParameter(i.SCISSOR_BOX),Vt=i.getParameter(i.VIEWPORT),K=new ge().fromArray(St),_t=new ge().fromArray(Vt);function At(L,Y,et,st){let dt=new Uint8Array(4),ft=i.createTexture();i.bindTexture(L,ft),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let kt=0;kt<et;kt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(Y+kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return ft}let Ft={};Ft[i.TEXTURE_2D]=At(i.TEXTURE_2D,i.TEXTURE_2D,1),Ft[i.TEXTURE_CUBE_MAP]=At(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[i.TEXTURE_2D_ARRAY]=At(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ft[i.TEXTURE_3D]=At(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),xt(i.DEPTH_TEST),o.setFunc(Bs),ve(!1),Un(Tc),xt(i.CULL_FACE),we(ms);function xt(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function qt(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function Ee(L,Y){return L===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===Y&&d[i.READ_FRAMEBUFFER]===Y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Y),d[i.DRAW_FRAMEBUFFER]=Y,d[i.READ_FRAMEBUFFER]=Y,!0):d[L]===Y?!1:(i.bindFramebuffer(L,Y),d[L]=Y,!0)}function Ot(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),d[L]||null}function he(L,Y){let et=_,st=!1;if(L){et=g.get(Y),et===void 0&&(et=[],g.set(Y,et));let dt=L.textures;if(et.length!==dt.length||et[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,kt=dt.length;ft<kt;ft++)et[ft]=i.COLOR_ATTACHMENT0+ft;et.length=dt.length,st=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,st=!0);st&&i.drawBuffers(et)}function xe(L){return b!==L?(i.useProgram(L),b=L,!0):!1}let Qt={[gs]:i.FUNC_ADD,[Bu]:i.FUNC_SUBTRACT,[ku]:i.FUNC_REVERSE_SUBTRACT};Qt[zu]=i.MIN,Qt[Hu]=i.MAX;let He={[Gu]:i.ZERO,[Vu]:i.ONE,[Wu]:i.SRC_COLOR,[Cc]:i.SRC_ALPHA,[Zu]:i.SRC_ALPHA_SATURATE,[Yu]:i.DST_COLOR,[qu]:i.DST_ALPHA,[Xu]:i.ONE_MINUS_SRC_COLOR,[Ic]:i.ONE_MINUS_SRC_ALPHA,[Ju]:i.ONE_MINUS_DST_COLOR,[$u]:i.ONE_MINUS_DST_ALPHA,[Ku]:i.CONSTANT_COLOR,[ju]:i.ONE_MINUS_CONSTANT_COLOR,[Qu]:i.CONSTANT_ALPHA,[td]:i.ONE_MINUS_CONSTANT_ALPHA};function we(L,Y,et,st,dt,ft,kt,nt,$t,Pt){if(L===ms){p===!0&&(qt(i.BLEND),p=!1);return}if(p===!1&&(xt(i.BLEND),p=!0),L!==Ou){if(L!==m||Pt!==M){if((S!==gs||C!==gs)&&(i.blendEquation(i.FUNC_ADD),S=gs,C=gs),Pt)switch(L){case $s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ac:i.blendFunc(i.ONE,i.ONE);break;case Ec:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:zt("WebGLState: Invalid blending: ",L);break}else switch(L){case $s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ac:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ec:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rc:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",L);break}I=null,R=null,T=null,h=null,x.set(0,0,0),w=0,m=L,M=Pt}return}dt=dt||Y,ft=ft||et,kt=kt||st,(Y!==S||dt!==C)&&(i.blendEquationSeparate(Qt[Y],Qt[dt]),S=Y,C=dt),(et!==I||st!==R||ft!==T||kt!==h)&&(i.blendFuncSeparate(He[et],He[st],He[ft],He[kt]),I=et,R=st,T=ft,h=kt),(nt.equals(x)===!1||$t!==w)&&(i.blendColor(nt.r,nt.g,nt.b,$t),x.copy(nt),w=$t),m=L,M=!1}function bn(L,Y){L.side===on?qt(i.CULL_FACE):xt(i.CULL_FACE);let et=L.side===rn;Y&&(et=!et),ve(et),L.blending===$s&&L.transparent===!1?we(ms):we(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let st=L.stencilWrite;a.setTest(st),st&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),dn(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):qt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ve(L){E!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),E=L)}function Un(L){L!==Nu?(xt(i.CULL_FACE),L!==D&&(L===Tc?i.cullFace(i.BACK):L===Uu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):qt(i.CULL_FACE),D=L}function Ge(L){L!==P&&(U&&i.lineWidth(L),P=L)}function dn(L,Y,et){L?(xt(i.POLYGON_OFFSET_FILL),(O!==Y||B!==et)&&(O=Y,B=et,o.getReversed()&&(Y=-Y,et=-et),i.polygonOffset(Y,et))):qt(i.POLYGON_OFFSET_FILL)}function Mn(L){L?xt(i.SCISSOR_TEST):qt(i.SCISSOR_TEST)}function Sn(L){L===void 0&&(L=i.TEXTURE0+q-1),Q!==L&&(i.activeTexture(L),Q=L)}function F(L,Y,et){et===void 0&&(Q===null?et=i.TEXTURE0+q-1:et=Q);let st=vt[et];st===void 0&&(st={type:void 0,texture:void 0},vt[et]=st),(st.type!==L||st.texture!==Y)&&(Q!==et&&(i.activeTexture(et),Q=et),i.bindTexture(L,Y||Ft[L]),st.type=L,st.texture=Y)}function wn(){let L=vt[Q];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function ye(){try{i.compressedTexImage2D(...arguments)}catch(L){zt("WebGLState:",L)}}function be(){try{i.compressedTexImage3D(...arguments)}catch(L){zt("WebGLState:",L)}}function lt(){try{i.texSubImage2D(...arguments)}catch(L){zt("WebGLState:",L)}}function Pe(){try{i.texSubImage3D(...arguments)}catch(L){zt("WebGLState:",L)}}function Bt(){try{i.compressedTexSubImage2D(...arguments)}catch(L){zt("WebGLState:",L)}}function Xt(){try{i.compressedTexSubImage3D(...arguments)}catch(L){zt("WebGLState:",L)}}function A(){try{i.texStorage2D(...arguments)}catch(L){zt("WebGLState:",L)}}function v(){try{i.texStorage3D(...arguments)}catch(L){zt("WebGLState:",L)}}function k(){try{i.texImage2D(...arguments)}catch(L){zt("WebGLState:",L)}}function tt(){try{i.texImage3D(...arguments)}catch(L){zt("WebGLState:",L)}}function j(L){return f[L]!==void 0?f[L]:i.getParameter(L)}function ot(L,Y){f[L]!==Y&&(i.pixelStorei(L,Y),f[L]=Y)}function ct(L){K.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),K.copy(L))}function J(L){_t.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),_t.copy(L))}function Z(L,Y){let et=c.get(Y);et===void 0&&(et=new WeakMap,c.set(Y,et));let st=et.get(L);st===void 0&&(st=i.getUniformBlockIndex(Y,L.name),i.uniformBlockBinding(Y,st,st),et.set(L,st))}function at(L,Y,et){let dt=c.get(Y).get(L);l[dt]!==et&&(i.bindBufferBase(i.UNIFORM_BUFFER,dt,et),l[dt]=et)}function Tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},Q=null,vt={},d={},l={},g=new WeakMap,_=[],b=null,p=!1,m=null,S=null,I=null,R=null,C=null,T=null,h=null,x=new oe(0,0,0),w=0,M=!1,E=null,D=null,P=null,O=null,B=null,K.set(0,0,i.canvas.width,i.canvas.height),_t.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:xt,disable:qt,bindFramebuffer:Ee,getBoundFramebuffer:Ot,drawBuffers:he,useProgram:xe,setBlending:we,setMaterial:bn,setFlipSided:ve,setCullFace:Un,setLineWidth:Ge,setPolygonOffset:dn,setScissorTest:Mn,activeTexture:Sn,bindTexture:F,unbindTexture:wn,compressedTexImage2D:ye,compressedTexImage3D:be,texImage2D:k,texImage3D:tt,pixelStorei:ot,getParameter:j,updateUBOMapping:Z,uniformBlockBinding:at,texStorage2D:A,texStorage3D:v,texSubImage2D:lt,texSubImage3D:Pe,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Xt,scissor:ct,viewport:J,reset:Tt}}function av(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Kt,u=new WeakMap,f=new Set,d,g=new WeakMap,_=new Set,b=new FinalizationRegistry(A=>_.delete(A)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,v){return p?new OffscreenCanvas(A,v):Sr("canvas")}function S(A,v,k){let tt=1,j=Xt(A);if((j.width>k||j.height>k)&&(tt=k/Math.max(j.width,j.height)),tt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ot=Math.floor(tt*j.width),ct=Math.floor(tt*j.height);d===void 0&&(d=m(ot,ct));let J=v?m(ot,ct):d;return J.width=ot,J.height=ct,J.getContext("2d").drawImage(A,0,0,ot,ct),Gt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ot+"x"+ct+")."),J}else return"data"in A&&Gt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function I(A){return A.type===Cn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function R(A){i.generateMipmap(A)}function C(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(A,v,k,tt,j,ot=!1){if(A!==null){if(i[A]!==void 0)return i[A];Gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ct;tt&&(ct=t.get("EXT_texture_norm16"),ct||Gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=v;if(v===i.RED&&(k===i.FLOAT&&(J=i.R32F),k===i.HALF_FLOAT&&(J=i.R16F),k===i.UNSIGNED_BYTE&&(J=i.R8),k===i.UNSIGNED_SHORT&&ct&&(J=ct.R16_EXT),k===i.SHORT&&ct&&(J=ct.R16_SNORM_EXT)),v===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.R8UI),k===i.UNSIGNED_SHORT&&(J=i.R16UI),k===i.UNSIGNED_INT&&(J=i.R32UI),k===i.BYTE&&(J=i.R8I),k===i.SHORT&&(J=i.R16I),k===i.INT&&(J=i.R32I)),v===i.RG&&(k===i.FLOAT&&(J=i.RG32F),k===i.HALF_FLOAT&&(J=i.RG16F),k===i.UNSIGNED_BYTE&&(J=i.RG8),k===i.UNSIGNED_SHORT&&ct&&(J=ct.RG16_EXT),k===i.SHORT&&ct&&(J=ct.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RG8UI),k===i.UNSIGNED_SHORT&&(J=i.RG16UI),k===i.UNSIGNED_INT&&(J=i.RG32UI),k===i.BYTE&&(J=i.RG8I),k===i.SHORT&&(J=i.RG16I),k===i.INT&&(J=i.RG32I)),v===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RGB8UI),k===i.UNSIGNED_SHORT&&(J=i.RGB16UI),k===i.UNSIGNED_INT&&(J=i.RGB32UI),k===i.BYTE&&(J=i.RGB8I),k===i.SHORT&&(J=i.RGB16I),k===i.INT&&(J=i.RGB32I)),v===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),k===i.UNSIGNED_INT&&(J=i.RGBA32UI),k===i.BYTE&&(J=i.RGBA8I),k===i.SHORT&&(J=i.RGBA16I),k===i.INT&&(J=i.RGBA32I)),v===i.RGB&&(k===i.UNSIGNED_SHORT&&ct&&(J=ct.RGB16_EXT),k===i.SHORT&&ct&&(J=ct.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),v===i.RGBA){let Z=ot?br:ee.getTransfer(j);k===i.FLOAT&&(J=i.RGBA32F),k===i.HALF_FLOAT&&(J=i.RGBA16F),k===i.UNSIGNED_BYTE&&(J=Z===ce?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&ct&&(J=ct.RGBA16_EXT),k===i.SHORT&&ct&&(J=ct.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function h(A,v){let k;return A?v===null||v===Wn||v===_s?k=i.DEPTH24_STENCIL8:v===Cn?k=i.DEPTH32F_STENCIL8:v===Ys&&(k=i.DEPTH24_STENCIL8,Gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Wn||v===_s?k=i.DEPTH_COMPONENT24:v===Cn?k=i.DEPTH_COMPONENT32F:v===Ys&&(k=i.DEPTH_COMPONENT16),k}function x(A,v){return I(A)===!0||A.isFramebufferTexture&&A.minFilter!==Me&&A.minFilter!==Be?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function w(A){let v=new WeakRef(A);n.get(A).__ref=v,_.add(v),b.register(A,v,v)}function M(A){let v=n.get(A).__ref;v!==void 0&&(_.delete(v),b.unregister(v))}function E(A){P(A.target)}function D(A){O(A.target)}function P(A){A.removeEventListener("dispose",E),M(A),q(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&f.delete(A)}function O(A){A.removeEventListener("dispose",D),M(A),$(A)}function B(){for(let A of _){let v=A.deref();v!==void 0&&(v.isRenderTarget===!0?O(v):P(v))}_.clear(),f.clear()}function q(A){let v=n.get(A);if(v.__webglInit===void 0)return;let k=A.source,tt=g.get(k);if(tt){let j=tt[v.__cacheKey];j.usedTimes--,j.usedTimes===0&&U(A),Object.keys(tt).length===0&&g.delete(k)}n.remove(A)}function U(A){let v=n.get(A);i.deleteTexture(v.__webglTexture);let k=A.source,tt=g.get(k);delete tt[v.__cacheKey],o.memory.textures--}function $(A){let v=n.get(A);v.__depthDisposeCallback&&v.__depthDisposeCallback();let k=A.depthTexture;if(k&&k.renderTarget===A&&P(k),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(v.__webglFramebuffer[j]))for(let ot=0;ot<v.__webglFramebuffer[j].length;ot++)i.deleteFramebuffer(v.__webglFramebuffer[j][ot]);else i.deleteFramebuffer(v.__webglFramebuffer[j]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[j])}else{if(Array.isArray(v.__webglFramebuffer))for(let j=0;j<v.__webglFramebuffer.length;j++)i.deleteFramebuffer(v.__webglFramebuffer[j]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let j=0;j<v.__webglColorRenderbuffer.length;j++)v.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[j]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let tt=A.textures;for(let j=0,ot=tt.length;j<ot;j++){let ct=n.get(tt[j]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),o.memory.textures--),n.remove(tt[j])}n.remove(A)}let V=0;function Q(){V=0}function vt(){return V}function St(A){V=A}function Vt(){let A=V;return A>=s.maxTextures&&Gt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,A}function K(A){let v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.mipmapsAutoUpdate),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function _t(A,v){let k=n.get(A);if(A.isVideoTexture&&Pe(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){let tt=A.image;if(tt===null)Gt("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Gt("WebGLRenderer: Texture marked for update but image is incomplete");else{we(k,A,v);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+v)}function At(A,v){let k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){we(k,A,v);return}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+v)}function Ft(A,v){let k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){we(k,A,v);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+v)}function xt(A,v){let k=n.get(A);if(A.version>0&&k.__version!==A.version){bn(k,A,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+v)}let qt={[Jo]:i.REPEAT,[An]:i.CLAMP_TO_EDGE,[Zo]:i.MIRRORED_REPEAT},Ee={[Me]:i.NEAREST,[ba]:i.NEAREST_MIPMAP_NEAREST,[kc]:i.NEAREST_MIPMAP_LINEAR,[Be]:i.LINEAR,[id]:i.LINEAR_MIPMAP_NEAREST,[Ai]:i.LINEAR_MIPMAP_LINEAR},Ot={[ad]:i.NEVER,[Zc]:i.ALWAYS,[ld]:i.LESS,[Yc]:i.LEQUAL,[cd]:i.EQUAL,[Jc]:i.GEQUAL,[hd]:i.GREATER,[ud]:i.NOTEQUAL};function he(A,v){let k=v.magFilter,tt=v.minFilter;if(v.type===Cn&&v.format!==si&&v.format!==ci&&t.has("OES_texture_float_linear")===!1&&((k!==Me||tt!==Me&&tt!==ba)&&ii("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=Me,tt=tt!==Me&&tt!==Be&&v.mipmaps.length>0?ba:Me),i.texParameteri(A,i.TEXTURE_WRAP_S,qt[v.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,qt[v.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,qt[v.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Ee[k]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Ee[tt]),v.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Ot[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Me||v.minFilter!==kc&&v.minFilter!==Ai||v.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function xe(A,v){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",E),w(v));let tt=v.source,j=g.get(tt);j===void 0&&(j={},g.set(tt,j));let ot=K(v);if(ot!==A.__cacheKey){j[ot]===void 0&&(j[ot]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),j[ot].usedTimes++;let ct=j[A.__cacheKey];ct!==void 0&&(j[A.__cacheKey].usedTimes--,ct.usedTimes===0&&U(v)),A.__cacheKey=ot,A.__webglTexture=j[ot].texture}return k}function Qt(A,v,k){return Math.floor(Math.floor(A/k)/v)}function He(A,v,k,tt){let ot=A.updateRanges;if(ot.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,k,tt,v.data);else{ot.sort((Tt,L)=>Tt.start-L.start);let ct=0;for(let Tt=1;Tt<ot.length;Tt++){let L=ot[ct],Y=ot[Tt],et=L.start+L.count,st=Qt(Y.start,v.width,4),dt=Qt(L.start,v.width,4);Y.start<=et+1&&st===dt&&Qt(Y.start+Y.count-1,v.width,4)===st?L.count=Math.max(L.count,Y.start+Y.count-L.start):(++ct,ot[ct]=Y)}ot.length=ct+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),Z=e.getParameter(i.UNPACK_SKIP_PIXELS),at=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Tt=0,L=ot.length;Tt<L;Tt++){let Y=ot[Tt],et=Math.floor(Y.start/4),st=Math.ceil(Y.count/4),dt=et%v.width,ft=Math.floor(et/v.width),kt=st,nt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,ft),e.texSubImage2D(i.TEXTURE_2D,0,dt,ft,kt,nt,k,tt,v.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(i.UNPACK_SKIP_ROWS,at)}}function we(A,v,k){let tt=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(tt=i.TEXTURE_3D);let j=xe(A,v),ot=v.source;e.bindTexture(tt,A.__webglTexture,i.TEXTURE0+k);let ct=n.get(ot);if(ot.version!==ct.__version||j===!0){if(e.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let nt=ee.getPrimaries(ee.workingColorSpace),$t=v.colorSpace===$n?null:ee.getPrimaries(v.colorSpace),Pt=v.colorSpace===$n||nt===$t?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let Z=S(v.image,!1,s.maxTextureSize);Z=Bt(v,Z);let at=r.convert(v.format,v.colorSpace),Tt=r.convert(v.type),L=T(v.internalFormat,at,Tt,v.normalized,v.colorSpace,v.isVideoTexture);he(tt,v);let Y,et=v.mipmaps,st=v.isVideoTexture!==!0,dt=ct.__version===void 0||j===!0,ft=ot.dataReady,kt=x(v,Z);if(v.isDepthTexture)L=h(v.format===ci,v.type),dt&&(st?e.texStorage2D(i.TEXTURE_2D,1,L,Z.width,Z.height):e.texImage2D(i.TEXTURE_2D,0,L,Z.width,Z.height,0,at,Tt,null));else if(v.isDataTexture)if(et.length>0){st&&dt&&e.texStorage2D(i.TEXTURE_2D,kt,L,et[0].width,et[0].height);for(let nt=0,$t=et.length;nt<$t;nt++)Y=et[nt],st?ft&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Y.width,Y.height,at,Tt,Y.data):e.texImage2D(i.TEXTURE_2D,nt,L,Y.width,Y.height,0,at,Tt,Y.data);v.generateMipmaps=!1}else st?(dt&&e.texStorage2D(i.TEXTURE_2D,kt,L,Z.width,Z.height),ft&&He(v,Z,at,Tt)):e.texImage2D(i.TEXTURE_2D,0,L,Z.width,Z.height,0,at,Tt,Z.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){st&&dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,L,et[0].width,et[0].height,Z.depth);for(let nt=0,$t=et.length;nt<$t;nt++)if(Y=et[nt],v.format!==qn)if(at!==null)if(st){if(ft)if(v.layerUpdates.size>0){let Pt=ih(Y.width,Y.height,v.format,v.type);for(let pt of v.layerUpdates){let Yt=Y.data.subarray(pt*Pt/Y.data.BYTES_PER_ELEMENT,(pt+1)*Pt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,pt,Y.width,Y.height,1,at,Yt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,Y.width,Y.height,Z.depth,at,Y.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,L,Y.width,Y.height,Z.depth,0,Y.data,0,0);else Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?ft&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,Y.width,Y.height,Z.depth,at,Tt,Y.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,L,Y.width,Y.height,Z.depth,0,at,Tt,Y.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{st&&dt&&e.texStorage2D(i.TEXTURE_2D,kt,L,et[0].width,et[0].height);for(let nt=0,$t=et.length;nt<$t;nt++)Y=et[nt],v.format!==qn?at!==null?st?ft&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,Y.width,Y.height,at,Y.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,L,Y.width,Y.height,0,Y.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?ft&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Y.width,Y.height,at,Tt,Y.data):e.texImage2D(i.TEXTURE_2D,nt,L,Y.width,Y.height,0,at,Tt,Y.data)}else if(v.isDataArrayTexture)if(st){if(dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,L,Z.width,Z.height,Z.depth),ft)if(v.layerUpdates.size>0){let nt=ih(Z.width,Z.height,v.format,v.type);for(let $t of v.layerUpdates){let Pt=Z.data.subarray($t*nt/Z.data.BYTES_PER_ELEMENT,($t+1)*nt/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$t,Z.width,Z.height,1,at,Tt,Pt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,at,Tt,Z.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,L,Z.width,Z.height,Z.depth,0,at,Tt,Z.data);else if(v.isData3DTexture)st?(dt&&e.texStorage3D(i.TEXTURE_3D,kt,L,Z.width,Z.height,Z.depth),ft&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,at,Tt,Z.data)):e.texImage3D(i.TEXTURE_3D,0,L,Z.width,Z.height,Z.depth,0,at,Tt,Z.data);else if(v.isFramebufferTexture){if(dt)if(st)e.texStorage2D(i.TEXTURE_2D,kt,L,Z.width,Z.height);else{let nt=Z.width,$t=Z.height;for(let Pt=0;Pt<kt;Pt++)e.texImage2D(i.TEXTURE_2D,Pt,L,nt,$t,0,at,Tt,null),nt>>=1,$t>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let nt=i.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==nt){nt.appendChild(Z),f.add(v),nt.onpaint=Yt=>{let Re=Yt.changedElements;for(let Fn of f)Re.includes(Fn.image)&&(Fn.needsUpdate=!0)},nt.requestPaint();return}let $t;try{$t=nt.getElementImageDefaultSize(Z)}catch(Yt){if(Yt.name!=="InvalidStateError")throw Yt;nt.requestPaint();return}let Pt=Math.ceil($t.width),pt=Math.ceil($t.height);if(Pt===0||pt===0)return;(dt||A.__width!==Pt||A.__height!==pt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Pt,pt,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=Pt,A.__height=pt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Z,{width:Pt,height:pt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(et.length>0){if(st&&dt){let nt=Xt(et[0]);e.texStorage2D(i.TEXTURE_2D,kt,L,nt.width,nt.height)}for(let nt=0,$t=et.length;nt<$t;nt++)Y=et[nt],st?ft&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,at,Tt,Y):e.texImage2D(i.TEXTURE_2D,nt,L,at,Tt,Y);v.generateMipmaps=!1}else if(st){if(dt){let nt=Xt(Z);e.texStorage2D(i.TEXTURE_2D,kt,L,nt.width,nt.height)}ft&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at,Tt,Z)}else e.texImage2D(i.TEXTURE_2D,0,L,at,Tt,Z);I(v)&&v.mipmapsAutoUpdate===!0&&R(tt),ct.__version=ot.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function bn(A,v,k){if(v.image.length!==6)return;let tt=xe(A,v),j=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+k);let ot=n.get(j);if(j.version!==ot.__version||tt===!0){e.activeTexture(i.TEXTURE0+k);let ct=ee.getPrimaries(ee.workingColorSpace),J=v.colorSpace===$n?null:ee.getPrimaries(v.colorSpace),Z=v.colorSpace===$n||ct===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let at=v.isCompressedTexture||v.image[0].isCompressedTexture,Tt=v.image[0]&&v.image[0].isDataTexture,L=[];for(let pt=0;pt<6;pt++)!at&&!Tt?L[pt]=S(v.image[pt],!0,s.maxCubemapSize):L[pt]=Tt?v.image[pt].image:v.image[pt],L[pt]=Bt(v,L[pt]);let Y=L[0],et=r.convert(v.format,v.colorSpace),st=r.convert(v.type),dt=T(v.internalFormat,et,st,v.normalized,v.colorSpace),ft=v.isVideoTexture!==!0,kt=ot.__version===void 0||tt===!0,nt=j.dataReady,$t=x(v,Y);he(i.TEXTURE_CUBE_MAP,v);let Pt;if(v.isDepthTexture){if(dt=h(v.format===ci,v.type),kt)if(ft)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,dt,Y.width,Y.height);else for(let pt=0;pt<6;pt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,dt,Y.width,Y.height,0,et,st,null)}else if(at){ft&&kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,dt,Y.width,Y.height);for(let pt=0;pt<6;pt++){Pt=L[pt].mipmaps;for(let Yt=0;Yt<Pt.length;Yt++){let Re=Pt[Yt];v.format!==qn?et!==null?ft?nt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Yt,0,0,Re.width,Re.height,et,Re.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Yt,dt,Re.width,Re.height,0,Re.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ft?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Yt,0,0,Re.width,Re.height,et,st,Re.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Yt,dt,Re.width,Re.height,0,et,st,Re.data)}}}else{if(Pt=v.mipmaps,ft&&kt){Pt.length>0&&$t++;let pt=Xt(L[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,dt,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(Tt){ft?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,L[pt].width,L[pt].height,et,st,L[pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,dt,L[pt].width,L[pt].height,0,et,st,L[pt].data);for(let Yt=0;Yt<Pt.length;Yt++){let Fn=Pt[Yt].image[pt].image;ft?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Yt+1,0,0,Fn.width,Fn.height,et,st,Fn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Yt+1,dt,Fn.width,Fn.height,0,et,st,Fn.data)}}else{ft?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,et,st,L[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,dt,et,st,L[pt]);for(let Yt=0;Yt<Pt.length;Yt++){let Re=Pt[Yt];ft?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Yt+1,0,0,et,st,Re.image[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Yt+1,dt,et,st,Re.image[pt])}}}I(v)&&v.mipmapsAutoUpdate===!0&&R(i.TEXTURE_CUBE_MAP),ot.__version=j.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function ve(A,v,k,tt,j,ot){let ct=r.convert(k.format,k.colorSpace),J=r.convert(k.type),Z=T(k.internalFormat,ct,J,k.normalized,k.colorSpace),at=n.get(v),Tt=n.get(k);if(Tt.__renderTarget=v,!at.__hasExternalTextures){let L=Math.max(1,v.width>>ot),Y=Math.max(1,v.height>>ot);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,ot,Z,L,Y,v.depth,0,ct,J,null):e.texImage2D(j,ot,Z,L,Y,0,ct,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),lt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,j,Tt.__webglTexture,0,be(v)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,j,Tt.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Un(A,v,k){if(i.bindRenderbuffer(i.RENDERBUFFER,A),v.depthBuffer){let tt=v.depthTexture,j=tt&&tt.isDepthTexture?tt.type:null,ot=h(v.stencilBuffer,j),ct=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;lt(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(v),ot,v.width,v.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(v),ot,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ot,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,A)}else{let tt=v.textures;for(let j=0;j<tt.length;j++){let ot=tt[j],ct=r.convert(ot.format,ot.colorSpace),J=r.convert(ot.type),Z=T(ot.internalFormat,ct,J,ot.normalized,ot.colorSpace);lt(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(v),Z,v.width,v.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(v),Z,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Z,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ge(A,v,k){let tt=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(v.depthTexture);j.__renderTarget=v;let ot=tt?v.depthTexture.image[0]:v.depthTexture.image;(!j.__webglTexture||ot.width!==v.width||ot.height!==v.height)&&(ot.width=v.width,ot.height=v.height,v.depthTexture.needsUpdate=!0),tt?xt(v.depthTexture,0):_t(v.depthTexture,0);let ct=j.__webglTexture,J=be(v),Z=tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,at=v.depthTexture.format===ci?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===si)lt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,Z,ct,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,at,Z,ct,0);else if(v.depthTexture.format===ci)lt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,Z,ct,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,at,Z,ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dn(A){let v=n.get(A),k=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){let tt=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),tt){let j=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,tt.removeEventListener("dispose",j)};tt.addEventListener("dispose",j),v.__depthDisposeCallback=j}v.__boundDepthTexture=tt}if(A.depthTexture&&!v.__autoAllocateDepthBuffer)if(k)for(let tt=0;tt<6;tt++)Ge(v.__webglFramebuffer[tt],A,tt);else A.texture.mipmaps.length>0?Ge(v.__webglFramebuffer[0],A,0):Ge(v.__webglFramebuffer,A,0);else if(k){v.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[tt]),v.__webglDepthbuffer[tt]===void 0)v.__webglDepthbuffer[tt]=i.createRenderbuffer(),Un(v.__webglDepthbuffer[tt],A,!1);else{let j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=v.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ot)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Un(v.__webglDepthbuffer,A,!1);else{let j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Mn(A,v,k){let tt=n.get(A);v!==void 0&&ve(tt.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&dn(A)}function Sn(A){let v=A.texture,k=n.get(A),tt=n.get(v);A.addEventListener("dispose",D),w(A);let j=A.textures,ot=A.isWebGLCubeRenderTarget===!0,ct=j.length>1;if(ct||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=v.version,o.memory.textures++),ot){k.__webglFramebuffer=[];for(let J=0;J<6;J++)if(v.mipmaps.length>0){k.__webglFramebuffer[J]=[];for(let Z=0;Z<v.mipmaps.length;Z++)k.__webglFramebuffer[J][Z]=i.createFramebuffer()}else k.__webglFramebuffer[J]=i.createFramebuffer()}else{if(v.mipmaps.length>0){k.__webglFramebuffer=[];for(let J=0;J<v.mipmaps.length;J++)k.__webglFramebuffer[J]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(ct)for(let J=0,Z=j.length;J<Z;J++){let at=n.get(j[J]);at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&lt(A)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let J=0;J<j.length;J++){let Z=j[J];k.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[J]);let at=r.convert(Z.format,Z.colorSpace),Tt=r.convert(Z.type),L=T(Z.internalFormat,at,Tt,Z.normalized,Z.colorSpace,A.isXRRenderTarget===!0),Y=be(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,L,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,k.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Un(k.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),he(i.TEXTURE_CUBE_MAP,v);for(let J=0;J<6;J++)if(v.mipmaps.length>0)for(let Z=0;Z<v.mipmaps.length;Z++)ve(k.__webglFramebuffer[J][Z],A,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Z);else ve(k.__webglFramebuffer[J],A,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);I(v)?R(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(ct){for(let J=0,Z=j.length;J<Z;J++){let at=j[J],Tt=n.get(at),L=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(L=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(L,Tt.__webglTexture),he(L,at),ve(k.__webglFramebuffer,A,at,i.COLOR_ATTACHMENT0+J,L,0),I(at)&&R(L)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(J=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,tt.__webglTexture),he(J,v),v.mipmaps.length>0)for(let Z=0;Z<v.mipmaps.length;Z++)ve(k.__webglFramebuffer[Z],A,v,i.COLOR_ATTACHMENT0,J,Z);else ve(k.__webglFramebuffer,A,v,i.COLOR_ATTACHMENT0,J,0);I(v)?R(J):v.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&dn(A)}function F(A){let v=A.textures;for(let k=0,tt=v.length;k<tt;k++){let j=v[k];if(I(j)&&j.mipmapsAutoUpdate===!0){let ot=C(A),ct=n.get(j).__webglTexture;e.bindTexture(ot,ct),R(ot),e.unbindTexture()}}}let wn=[];function ye(A){if(A.samples>0){if(lt(A)===!1){let v=A.textures,k=A.width,tt=A.height,j=i.COLOR_BUFFER_BIT,ot=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=n.get(A),J=v.length>1;if(J)for(let at=0;at<v.length;at++)e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let at=0;at<v.length;at++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ct.__webglColorRenderbuffer[at]);let Tt=n.get(v[at]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Tt,0)}i.blitFramebuffer(0,0,k,tt,0,0,k,tt,j,i.NEAREST),l===!0&&(wn.length=0,wn.push(i.COLOR_ATTACHMENT0+at),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&wn.push(ot),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,wn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let at=0;at<v.length;at++){e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,ct.__webglColorRenderbuffer[at]);let Tt=n.get(v[at]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,Tt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let v=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function be(A){return Math.min(s.maxSamples,A.samples)}function lt(A){let v=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Pe(A){let v=o.render.frame;u.get(A)!==v&&(u.set(A,v),A.update())}function Bt(A,v){let k=A.colorSpace,tt=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==us&&k!==$n&&(ee.getTransfer(k)===ce?(tt!==qn||j!==xn)&&Gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",k)),v}function Xt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Vt,this.resetTextureUnits=Q,this.getTextureUnits=vt,this.setTextureUnits=St,this.setTexture2D=_t,this.setTexture2DArray=At,this.setTexture3D=Ft,this.setTextureCube=xt,this.rebindTextures=Mn,this.setupRenderTarget=Sn,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=dn,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=lt,this.dispose=B}function lv(i,t){function e(n,s=$n){let r,o=ee.getTransfer(s);if(n===xn)return i.UNSIGNED_BYTE;if(n===Sa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Gc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===zc)return i.BYTE;if(n===Hc)return i.SHORT;if(n===Ys)return i.UNSIGNED_SHORT;if(n===Ma)return i.INT;if(n===Wn)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===Xn)return i.HALF_FLOAT;if(n===Wc)return i.ALPHA;if(n===Xc)return i.RGB;if(n===qn)return i.RGBA;if(n===si)return i.DEPTH_COMPONENT;if(n===ci)return i.DEPTH_STENCIL;if(n===qc)return i.RED;if(n===Ta)return i.RED_INTEGER;if(n===qi)return i.RG;if(n===Aa)return i.RG_INTEGER;if(n===Ea)return i.RGBA_INTEGER;if(n===Or||n===Br||n===kr||n===zr)if(o===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Or)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Or)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ra||n===Ca||n===Ia||n===Pa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ra)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ca)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ia)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===La||n===Da||n===Na||n===Ua||n===Fa||n===Hr||n===Oa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===La||n===Da)return o===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Na)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ua)return r.COMPRESSED_R11_EAC;if(n===Fa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Hr)return r.COMPRESSED_RG11_EAC;if(n===Oa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ba||n===ka||n===za||n===Ha||n===Ga||n===Va||n===Wa||n===Xa||n===qa||n===$a||n===Ya||n===Ja||n===Za||n===Ka)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ba)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ka)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===za)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ha)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ga)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Va)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===qa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$a)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ya)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ja)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Za)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ka)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ja||n===Qa||n===tl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ja)return o===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===el||n===nl||n===Gr||n===il)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===el)return r.COMPRESSED_RED_RGTC1_EXT;if(n===nl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Gr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function dv(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,th(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,S,I,R){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&g(p,m,R)):m.isMeshMatcapMaterial?(r(p,m),_(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),b(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,S,I):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===rn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===rn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let S=t.get(m),I=S.envMap,R=S.envMapRotation;I&&(p.envMap.value=I,p.envMapRotation.value.setFromMatrix4(uv.makeRotationFromEuler(R)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(jd),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,S,I){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*S,p.scale.value=I*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function g(p,m,S){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===rn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,m){m.matcap&&(p.matcap.value=m.matcap)}function b(p,m){let S=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function fv(i,t,e,n){let s={},r={};function o(S,I){let R=I.program;n.uniformBlockBinding(S,R,s[S.id])}function a(S,I){let R=s[S.id];R===void 0&&(_(S),R=l(S),s[S.id]=R,S.addEventListener("dispose",p));let C=I.program;n.updateUBOMapping(S,C);let T=t.render.frame;r[S.id]!==T&&(c(S),r[S.id]=T)}function l(S){let I=i.createBuffer(),R=S.__size,C=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,R,C),i.bindBuffer(i.UNIFORM_BUFFER,null),I}function c(S){let I=s[S.id],R=S.uniforms,C=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,I);for(let T=0,h=R.length;T<h;T++){let x=R[T];if(Array.isArray(x))for(let w=0,M=x.length;w<M;w++)u(x[w],T,w,C);else u(x,T,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(S,I,R,C){if(d(S,I,R,C)===!0){let T=S.__offset,h=S.value;if(Array.isArray(h)){let x=0;for(let w=0;w<h.length;w++){let M=h[w],E=b(M,!0);f(M,S.__data,x),x+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else f(h,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,S.__data)}}function f(S,I,R){typeof S=="number"||typeof S=="boolean"?I[R]=S:S.isMatrix3?(I[R]=S.elements[0],I[R+1]=S.elements[1],I[R+2]=S.elements[2],I[R+3]=0,I[R+4]=S.elements[3],I[R+5]=S.elements[4],I[R+6]=S.elements[5],I[R+7]=0,I[R+8]=S.elements[6],I[R+9]=S.elements[7],I[R+10]=S.elements[8],I[R+11]=0):ArrayBuffer.isView(S)?I.set(S.subarray(0,I.length-R),R):S.toArray(I,R)}function d(S,I,R,C){let T=S.value,h=I+"_"+R;if(Array.isArray(T)){C[h]===void 0&&(C[h]=[]);let x=C[h],w=!1;for(let M=0;M<T.length;M++)g(T[M],x,M)===!0&&(w=!0);return w}return g(T,C,h)}function g(S,I,R){if(I[R]===void 0)return typeof S=="number"||typeof S=="boolean"?I[R]=S:ArrayBuffer.isView(S)?I[R]=S.slice():I[R]=S.clone(),!0;{let C=I[R];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return I[R]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(C.equals(S)===!1)return C.copy(S),!0}}return!1}function _(S){let I=S.uniforms,R=0,C=16;for(let h=0,x=I.length;h<x;h++){let w=Array.isArray(I[h])?I[h]:[I[h]];for(let M=0,E=w.length;M<E;M++){let D=w[M],P=Array.isArray(D.value)?D.value:[D.value],O=Array.isArray(I[h])||Array.isArray(D.value),B=R;for(let U=0,$=P.length;U<$;U++){let V=P[U],Q=b(V,O),vt=R%C,St=vt%Q.boundary,Vt=vt+St;R+=St,Vt!==0&&C-Vt<Q.storage&&(R+=C-Vt),U===0&&(B=R),R+=Q.storage}let q=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new q((R-B)/Float32Array.BYTES_PER_ELEMENT),D.__offset=B}}let T=R%C;return T>0&&(R+=C-T),S.__size=R,S.__cache={},this}function b(S,I){let R={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(R.boundary=4,R.storage=4):S.isVector2?(R.boundary=8,R.storage=8):S.isVector3||S.isColor?(R.boundary=16,R.storage=12):S.isVector4?(R.boundary=16,R.storage=16):S.isMatrix3?(R.boundary=16,R.storage=48):S.isMatrix4?(R.boundary=16,R.storage=64):S.isTexture?Gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(R.boundary=16,R.storage=S.byteLength):Gt("WebGLRenderer: Unsupported uniform value type.",S),I===!0&&(R.boundary=16,R.storage=Math.ceil(R.storage/16)*16),R}function p(S){let I=S.target;I.removeEventListener("dispose",p),i.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function m(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:a,dispose:m}}function mv(){return hi===null&&(hi=new Vs(pv,16,16,qi,Xn),hi.name="DFG_LUT",hi.minFilter=Be,hi.magFilter=Be,hi.wrapS=An,hi.wrapT=An,hi.generateMipmaps=!1,hi.needsUpdate=!0),hi}var Cm,Im,Pm,Lm,Dm,Nm,Um,Fm,Om,Bm,km,zm,Hm,Gm,Vm,Wm,Xm,qm,$m,Ym,Jm,Zm,Km,jm,Qm,tg,eg,ng,ig,sg,rg,og,ag,lg,cg,hg,ug,dg,fg,pg,mg,gg,_g,xg,vg,yg,bg,Mg,Sg,wg,Tg,Ag,Eg,Rg,Cg,Ig,Pg,Lg,Dg,Ng,Ug,Fg,Og,Bg,kg,zg,Hg,Gg,Vg,Wg,Xg,qg,$g,Yg,Jg,Zg,Kg,jg,Qg,t0,e0,n0,i0,s0,r0,o0,a0,l0,c0,h0,u0,d0,f0,p0,m0,g0,_0,x0,v0,y0,b0,M0,S0,w0,T0,A0,E0,R0,C0,I0,P0,L0,D0,N0,U0,F0,O0,B0,k0,z0,H0,G0,V0,W0,X0,q0,$0,Y0,J0,Z0,K0,j0,Q0,t_,e_,n_,i_,s_,r_,o_,a_,Jt,qr,al,l_,Sd,c_,dh,gt,ui,rl,u_,Vd,wd,__,x_,Wd,Xd,v_,y_,b_,$r,L_,qd,$d,Yd,Jd,Zd,Kd,Td,Ad,Ed,Rd,Cd,fh,ph,mh,hh,Js,bx,Mx,Ld,Ax,ol,Lx,Nx,Fx,Bx,zx,Vx,_h,xh,Kx,ev,nv,iv,sv,Hd,Wr,uh,cv,hv,vh,yh,uv,jd,pv,hi,cl,Qd=Yl(()=>{De();ch();ch();Cm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Im=`#ifdef USE_ALPHAHASH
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
#endif`,Pm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Um=`#ifdef USE_AOMAP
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
#endif`,Fm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Om=`#ifdef USE_BATCHING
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
#endif`,Bm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,km=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gm=`#ifdef USE_IRIDESCENCE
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
#endif`,Vm=`#ifdef USE_BUMPMAP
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
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jm=`#define PI 3.141592653589793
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
} // validated`,Qm=`vec3 transformedNormal = objectNormal;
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
#endif`,tg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,eg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ng=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ig=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sg="gl_FragColor = linearToOutputTexel( gl_FragColor );",rg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,og=`#ifdef USE_ENVMAP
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
#endif`,ag=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,lg=`#ifdef USE_ENVMAP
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
#endif`,cg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hg=`#ifdef USE_ENVMAP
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
#endif`,ug=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mg=`#ifdef USE_GRADIENTMAP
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
}`,gg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_g=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,yg=`#ifdef USE_ANISOTROPY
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
#endif`,bg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tg=`PhysicalMaterial material;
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
#endif`,Ag=`uniform sampler2D dfgLUT;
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
}`,Eg=`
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
#endif`,Rg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ig=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Pg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ng=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ug=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Og=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bg=`#if defined( USE_POINTS_UV )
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
#endif`,kg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Vg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wg=`#ifdef USE_MORPHTARGETS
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
#endif`,Xg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$g=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Kg=`#ifdef USE_NORMALMAP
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
#endif`,jg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,e0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,n0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,i0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,s0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,r0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,a0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,l0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,c0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,h0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,u0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,f0=`float getShadowMask() {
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
}`,p0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,m0=`#ifdef USE_SKINNING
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
#endif`,g0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_0=`#ifdef USE_SKINNING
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
#endif`,x0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,v0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,y0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,M0=`#ifdef USE_TRANSMISSION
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
#endif`,S0=`#ifdef USE_TRANSMISSION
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
#endif`,w0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,R0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,C0=`uniform sampler2D t2D;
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
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P0=`uniform float backgroundBlurriness;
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
}`,L0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N0=`#include <common>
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
}`,U0=`#if DEPTH_PACKING == 3200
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
}`,F0=`#define DISTANCE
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
}`,O0=`#define DISTANCE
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
}`,B0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,k0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z0=`uniform float scale;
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
}`,H0=`uniform vec3 diffuse;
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
}`,G0=`#include <common>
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
}`,V0=`uniform vec3 diffuse;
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
}`,W0=`#define LAMBERT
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
}`,X0=`#define LAMBERT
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
}`,q0=`#define MATCAP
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
}`,$0=`#define MATCAP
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
}`,Y0=`#define NORMAL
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
}`,J0=`#define NORMAL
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
}`,Z0=`#define PHONG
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
}`,K0=`#define PHONG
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
}`,j0=`#define STANDARD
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
}`,Q0=`#define STANDARD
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
}`,t_=`#define TOON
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
}`,e_=`#define TOON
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
}`,n_=`uniform float size;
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
}`,i_=`uniform vec3 diffuse;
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
}`,s_=`#include <common>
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
}`,r_=`uniform vec3 color;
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
}`,o_=`uniform float rotation;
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
}`,a_=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:Cm,alphahash_pars_fragment:Im,alphamap_fragment:Pm,alphamap_pars_fragment:Lm,alphatest_fragment:Dm,alphatest_pars_fragment:Nm,aomap_fragment:Um,aomap_pars_fragment:Fm,batching_pars_vertex:Om,batching_vertex:Bm,begin_vertex:km,beginnormal_vertex:zm,bsdfs:Hm,iridescence_fragment:Gm,bumpmap_pars_fragment:Vm,clipping_planes_fragment:Wm,clipping_planes_pars_fragment:Xm,clipping_planes_pars_vertex:qm,clipping_planes_vertex:$m,color_fragment:Ym,color_pars_fragment:Jm,color_pars_vertex:Zm,color_vertex:Km,common:jm,defaultnormal_vertex:Qm,displacementmap_pars_vertex:tg,displacementmap_vertex:eg,emissivemap_fragment:ng,emissivemap_pars_fragment:ig,colorspace_fragment:sg,colorspace_pars_fragment:rg,envmap_fragment:og,envmap_common_pars_fragment:ag,envmap_pars_fragment:lg,envmap_pars_vertex:cg,envmap_physical_pars_fragment:yg,envmap_vertex:hg,fog_vertex:ug,fog_pars_vertex:dg,fog_fragment:fg,fog_pars_fragment:pg,gradientmap_pars_fragment:mg,lightmap_pars_fragment:gg,lights_lambert_fragment:_g,lights_lambert_pars_fragment:xg,lights_pars_begin:vg,lights_toon_fragment:bg,lights_toon_pars_fragment:Mg,lights_phong_fragment:Sg,lights_phong_pars_fragment:wg,lights_physical_fragment:Tg,lights_physical_pars_fragment:Ag,lights_fragment_begin:Eg,lights_fragment_maps:Rg,lights_fragment_end:Cg,lightprobes_pars_fragment:Ig,logdepthbuf_fragment:Pg,logdepthbuf_pars_fragment:Lg,logdepthbuf_pars_vertex:Dg,logdepthbuf_vertex:Ng,map_fragment:Ug,map_pars_fragment:Fg,map_particle_fragment:Og,map_particle_pars_fragment:Bg,metalnessmap_fragment:kg,metalnessmap_pars_fragment:zg,morphinstance_vertex:Hg,morphcolor_vertex:Gg,morphnormal_vertex:Vg,morphtarget_pars_vertex:Wg,morphtarget_vertex:Xg,normal_fragment_begin:qg,normal_fragment_maps:$g,normal_pars_fragment:Yg,normal_pars_vertex:Jg,normal_vertex:Zg,normalmap_pars_fragment:Kg,clearcoat_normal_fragment_begin:jg,clearcoat_normal_fragment_maps:Qg,clearcoat_pars_fragment:t0,iridescence_pars_fragment:e0,opaque_fragment:n0,packing:i0,premultiplied_alpha_fragment:s0,project_vertex:r0,dithering_fragment:o0,dithering_pars_fragment:a0,roughnessmap_fragment:l0,roughnessmap_pars_fragment:c0,shadowmap_pars_fragment:h0,shadowmap_pars_vertex:u0,shadowmap_vertex:d0,shadowmask_pars_fragment:f0,skinbase_vertex:p0,skinning_pars_vertex:m0,skinning_vertex:g0,skinnormal_vertex:_0,specularmap_fragment:x0,specularmap_pars_fragment:v0,tonemapping_fragment:y0,tonemapping_pars_fragment:b0,transmission_fragment:M0,transmission_pars_fragment:S0,uv_pars_fragment:w0,uv_pars_vertex:T0,uv_vertex:A0,worldpos_vertex:E0,background_vert:R0,background_frag:C0,backgroundCube_vert:I0,backgroundCube_frag:P0,cube_vert:L0,cube_frag:D0,depth_vert:N0,depth_frag:U0,distance_vert:F0,distance_frag:O0,equirect_vert:B0,equirect_frag:k0,linedashed_vert:z0,linedashed_frag:H0,meshbasic_vert:G0,meshbasic_frag:V0,meshlambert_vert:W0,meshlambert_frag:X0,meshmatcap_vert:q0,meshmatcap_frag:$0,meshnormal_vert:Y0,meshnormal_frag:J0,meshphong_vert:Z0,meshphong_frag:K0,meshphysical_vert:j0,meshphysical_frag:Q0,meshtoon_vert:t_,meshtoon_frag:e_,points_vert:n_,points_frag:i_,shadow_vert:s_,shadow_frag:r_,sprite_vert:o_,sprite_frag:a_},qr=class extends mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Cr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ws(5,5,5),r=new gn({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:ms});r.uniforms.tEquirect.value=e;let o=new sn(s,r),a=e.minFilter;return e.minFilter===Ai&&(e.minFilter=Be),new Xs(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},al=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Xs(1,10,null),this._boxMesh=new sn(new Ws(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ti||t.mapping===Xi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Md(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Md(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};l_=256,Sd=256,c_=512,dh=class{constructor(t){this._cubeMapGenerator=new al(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(sl(6/r),16),l_),a=Math.min(2*o,Sd),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=ll(o,!1,!1),n.texture.minFilter=Be);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=h_());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(f.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ti||t.mapping===Xi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(sl(s),Sd),c_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ll(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};gt={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},ui={basic:{uniforms:Ke([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Ke([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new oe(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Ke([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Ke([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Ke([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new oe(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Ke([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Ke([gt.points,gt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Ke([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Ke([gt.common,gt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Ke([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Ke([gt.sprite,gt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:Ke([gt.common,gt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:Ke([gt.lights,gt.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};ui.physical={uniforms:Ke([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};rl={r:0,b:0,g:0},u_=new Ae,Vd=new Wt;Vd.set(-1,0,0,0,1,0,0,0,1);wd=256,__=3,x_=20,Wd=256,Xd=16,v_=3,y_=new W,b_=new oe,$r=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new al(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=y_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,g=l.autoClearDepth,_=l.autoClearStencil,b=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(t.background=l.getClearColor(b_));let p=new Xs(n,s,u);return p.position.copy(a),p.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=g,l.autoClearStencil=_,t.background=b,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(wd,sl(t))}_fromTexture(t,e){t.mapping===Ti||t.mapping===Xi?this._setSize(t.image.length===0?wd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ll(t,!1,!1),n=Math.log2(t)-__;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ll(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=M_(),this._integrationMaterial=S_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Xd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-v_)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Wd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=w_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};L_={[Lc]:"LINEAR_TONE_MAPPING",[Dc]:"REINHARD_TONE_MAPPING",[Nc]:"CINEON_TONE_MAPPING",[ya]:"ACES_FILMIC_TONE_MAPPING",[Fc]:"AGX_TONE_MAPPING",[Oc]:"NEUTRAL_TONE_MAPPING",[Uc]:"CUSTOM_TONE_MAPPING"};qd=new Ze,$d=new wi(1,1),Yd=new Ir(1),Jd=new wr,Zd=new ea,Kd=new Cr,Td=[],Ad=[],Ed=new Float32Array(16),Rd=new Float32Array(9),Cd=new Float32Array(4);fh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Q_(e.type)}},ph=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=vx(e.type)}},mh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},hh=/(\w+)(\])?(\[|\.)?/g;Js=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);yx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};bx=37297,Mx=0;Ld=new Wt;Ax={[Lc]:"Linear",[Dc]:"Reinhard",[Nc]:"Cineon",[ya]:"ACESFilmic",[Fc]:"AgX",[Oc]:"Neutral",[Uc]:"Custom"};ol=new W;Lx=/^[ \t]*#include +<([\w\d./]+)>/gm;Nx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Fx={[Nr]:"SHADOWMAP_TYPE_PCF",[qs]:"SHADOWMAP_TYPE_VSM"};Bx={[Xi]:"ENVMAP_MODE_REFRACTION"};zx={[Pc]:"ENVMAP_BLENDING_MULTIPLY",[ed]:"ENVMAP_BLENDING_MIX",[nd]:"ENVMAP_BLENDING_ADD"};Vx=0,_h=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new xh(t),e.set(t,n)),n}},xh=class{constructor(t){this.id=Vx++,this.code=t,this.usedTimes=0}};Kx=0;ev=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nv=`uniform sampler2D shadow_pass;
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
}`,iv=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],sv=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Hd=new Ae,Wr=new W,uh=new W;cv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hv=`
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

}`,vh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Pr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new gn({vertexShader:cv,fragmentShader:hv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new sn(new zi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yh=class extends ri{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,d=null,g=null,_=null,b=typeof XRWebGLBinding<"u",p=new vh,m={},S=e.getContextAttributes(),I=null,R=null,C=[],T=[],h=new Kt,x=null,w=null,M=new nn;M.viewport=new ge;let E=new nn;E.viewport=new ge;let D=[M,E],P=new xa,O=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let _t=C[K];return _t===void 0&&(_t=new Hs,C[K]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(K){let _t=C[K];return _t===void 0&&(_t=new Hs,C[K]=_t),_t.getGripSpace()},this.getHand=function(K){let _t=C[K];return _t===void 0&&(_t=new Hs,C[K]=_t),_t.getHandSpace()};function q(K){let _t=T.indexOf(K.inputSource);if(_t===-1)return;let At=C[_t];At!==void 0&&(At.update(K.inputSource,K.frame,c||o),At.dispatchEvent({type:K.type,data:K.inputSource}))}function U(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",$);for(let K=0;K<C.length;K++){let _t=T[K];_t!==null&&(T[K]=null,C[K].disconnect(_t))}O=null,B=null,p.reset();for(let K in m)delete m[K];if(t.setRenderTarget(I),g=null,d=null,f=null,s=null,R=null,Vt.stop(),n.isPresenting=!1,t.setPixelRatio(x),t.setSize(h.width,h.height,!1),w!==null){let K=w.camera;K.fov=w.fov,K.zoom=w.zoom,K.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&Gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(I=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",U),s.addEventListener("inputsourceschange",$),S.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(h),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Ft=null,xt=null;S.depth&&(xt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=S.stencil?ci:si,Ft=S.stencil?_s:Wn);let qt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(qt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),R=new mn(d.textureWidth,d.textureHeight,{format:qn,type:xn,depthTexture:new wi(d.textureWidth,d.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let At={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),R=new mn(g.framebufferWidth,g.framebufferHeight,{format:qn,type:xn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Vt.setContext(s),Vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function $(K){for(let _t=0;_t<K.removed.length;_t++){let At=K.removed[_t],Ft=T.indexOf(At);Ft>=0&&(T[Ft]=null,C[Ft].disconnect(At))}for(let _t=0;_t<K.added.length;_t++){let At=K.added[_t],Ft=T.indexOf(At);if(Ft===-1){for(let qt=0;qt<C.length;qt++)if(qt>=T.length){T.push(At),Ft=qt;break}else if(T[qt]===null){T[qt]=At,Ft=qt;break}if(Ft===-1)break}let xt=C[Ft];xt&&xt.connect(At)}}function V(K,_t){_t===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(_t.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let _t=K.near,At=K.far;p.texture!==null&&(p.depthNear>0&&(_t=p.depthNear),p.depthFar>0&&(At=p.depthFar)),P.near=E.near=M.near=_t,P.far=E.far=M.far=At,(O!==P.near||B!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),O=P.near,B=P.far),P.layers.mask=K.layers.mask|6,M.layers.mask=P.layers.mask&-5,E.layers.mask=P.layers.mask&-3;let Ft=K.parent,xt=P.cameras;V(P,Ft);for(let qt=0;qt<xt.length;qt++)V(xt[qt],Ft);P.projectionMatrix.copy(M.projectionMatrix),P.projectionMatrixInverse.copy(M.projectionMatrixInverse),w===null&&K.isPerspectiveCamera&&(w={camera:K,fov:K.fov,zoom:K.zoom}),Q(K,P,Ft)};function Q(K,_t,At){At===null?K.matrix.copy(_t.matrixWorld):(K.matrix.copy(At.matrixWorld),K.matrix.invert(),K.matrix.multiply(_t.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(_t.projectionMatrix),K.projectionMatrixInverse.copy(_t.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=jo*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&g===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(K){return m[K]};let vt=null;function St(K,_t){if(u=_t.getViewerPose(c||o),_=_t,u!==null){let At=u.views;g!==null&&(t.setRenderTargetFramebuffer(R,g.framebuffer),t.setRenderTarget(R));let Ft=!1;At.length!==P.cameras.length&&(P.cameras.length=0,Ft=!0);for(let Ot=0;Ot<At.length;Ot++){let he=At[Ot],xe=null;if(g!==null)xe=g.getViewport(he);else{let He=f.getViewSubImage(d,he);xe=He.viewport,Ot===0&&(t.setRenderTargetTextures(R,He.colorTexture,He.depthStencilTexture),t.setRenderTarget(R))}let Qt=D[Ot];Qt===void 0&&(Qt=new nn,Qt.layers.enable(Ot),Qt.viewport=new ge,D[Ot]=Qt),Qt.matrix.fromArray(he.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(he.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(xe.x,xe.y,xe.width,xe.height),Ot===0&&(P.matrix.copy(Qt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ft===!0&&P.cameras.push(Qt)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){f=n.getBinding();let Ot=f.getDepthInformation(At[0]);Ot&&Ot.isValid&&Ot.texture&&p.init(Ot,s.renderState)}if(xt&&xt.includes("camera-access")&&b){t.state.unbindTexture(),f=n.getBinding();for(let Ot=0;Ot<At.length;Ot++){let he=At[Ot].camera;if(he){let xe=m[he];xe||(xe=new Pr,m[he]=xe);let Qt=f.getCameraImage(he);xe.sourceTexture=Qt}}}}for(let At=0;At<C.length;At++){let Ft=T[At],xt=C[At];Ft!==null&&xt!==void 0&&xt.update(Ft,_t,c||o)}vt&&vt(K,_t),_t.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_t}),_=null}let Vt=new Gd;Vt.setAnimationLoop(St),this.setAnimationLoop=function(K){vt=K},this.dispose=function(){}}},uv=new Ae,jd=new Wt;jd.set(-1,0,0,0,1,0,0,0,1);pv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hi=null;cl=class{constructor(t={}){let{canvas:e=fd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:g=xn}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=o;let b=g,p=new Set([Ea,Aa,Ta]),m=new Set([xn,Wn,Ys,_s,Sa,wa]),S=new Uint32Array(4),I=new Int32Array(4),R={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,T=null,h=[],x=[],w=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,E=!1,D=null,P=null,O=null,B=null;this._outputColorSpace=ln;let q=0,U=0,$=null,V=-1,Q=null,vt=new ge,St=new ge,Vt=null,K=new oe(0),_t=0,At=e.width,Ft=e.height,xt=1,qt=null,Ee=null,Ot=new ge(0,0,At,Ft),he=new ge(0,0,At,Ft),xe=!1,Qt=new ps,He=new ia,we=!1,bn=!1,ve=new Ae,Un=new W,Ge=new ge,dn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Mn=!1;function Sn(){return $===null?xt:1}let F=n;function wn(y,N){return e.getContext(y,N)}let ye,be,lt,Pe,Bt,Xt,A,v,k,tt,j,ot,ct,J,Z,at,Tt,L,Y,et,st,dt,ft;try{let y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",$t,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),F===null){let N="webgl2";if(F=wn(N,y),F===null)throw wn(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}kt()}catch(y){throw e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),zt("WebGLRenderer: "+y.message),y}function kt(){ye=new A_(F),ye.init(),st=new lv(F,ye),be=new m_(F,ye,t,st),lt=new ov(F,ye),be.reversedDepthBuffer&&d&&lt.buffers.depth.setReversed(!0),P=F.createFramebuffer(),O=F.createFramebuffer(),B=F.createFramebuffer(),Pe=new C_(F),Bt=new qx,Xt=new av(F,ye,lt,Bt,be,st,Pe),A=new T_(M),v=new Rm(F),dt=new f_(F,v),k=new E_(F,v,Pe,dt),tt=new P_(F,k,v,dt,Pe),L=new I_(F,be,Xt),Z=new g_(Bt),j=new Xx(M,A,ye,be,dt,Z),ot=new dv(M,Bt),ct=new Yx,J=new tv(ye),Tt=new d_(M,A,lt,tt,_,l),at=new rv(M,tt,be),ft=new fv(F,Pe,be,lt),Y=new p_(F,ye,Pe),et=new R_(F,ye,Pe),Pe.programs=j.programs,M.capabilities=be,M.extensions=ye,M.properties=Bt,M.renderLists=ct,M.shadowMap=at,M.state=lt,M.info=Pe}b!==xn&&(w=new D_(b,e.width,e.height,a,s,r));let nt=new yh(M,F);this.xr=nt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let y=ye.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=ye.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(y){y===void 0||y===xt||(xt=y,this.setSize(At,Ft,!1))},this.getSize=function(y){return y.set(At,Ft)},this.setSize=function(y,N,X=!0){if(nt.isPresenting){Gt("WebGLRenderer: Can't change size while VR device is presenting.");return}At=y,Ft=N,e.width=Math.floor(y*xt),e.height=Math.floor(N*xt),X===!0&&(e.style.width=y+"px",e.style.height=N+"px"),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,y,N)},this.getDrawingBufferSize=function(y){return y.set(At*xt,Ft*xt).floor()},this.setDrawingBufferSize=function(y,N,X){At=y,Ft=N,xt=X,e.width=Math.floor(y*X),e.height=Math.floor(N*X),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,y,N)},this.setEffects=function(y){if(b===xn){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let N=0;N<y.length;N++)if(y[N].isOutputPass===!0){Gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(vt)},this.getViewport=function(y){return y.copy(Ot)},this.setViewport=function(y,N,X,z){y.isVector4?Ot.set(y.x,y.y,y.z,y.w):Ot.set(y,N,X,z),lt.viewport(vt.copy(Ot).multiplyScalar(Sn()).round())},this.getScissor=function(y){return y.copy(he)},this.setScissor=function(y,N,X,z){y.isVector4?he.set(y.x,y.y,y.z,y.w):he.set(y,N,X,z),lt.scissor(St.copy(he).multiplyScalar(Sn()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(y){lt.setScissorTest(xe=y)},this.setOpaqueSort=function(y){qt=y},this.setTransparentSort=function(y){Ee=y},this.getClearColor=function(y){return y.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(y=!0,N=!0,X=!0){let z=0;if(y){let H=!1;if($!==null){let ht=$.texture.format;H=p.has(ht)}if(H){let ht=$.texture.type,Et=m.has(ht),ut=Tt.getClearColor(),yt=Tt.getClearAlpha(),Ut=ut.r,Ht=ut.g,te=ut.b;Et?(S[0]=Ut,S[1]=Ht,S[2]=te,S[3]=yt,F.clearBufferuiv(F.COLOR,0,S)):(I[0]=Ut,I[1]=Ht,I[2]=te,I[3]=yt,F.clearBufferiv(F.COLOR,0,I))}else z|=F.COLOR_BUFFER_BIT}N&&(z|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&F.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),D=y},this.dispose=function(){e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),w!==null&&w.dispose(),Tt.dispose(),ct.dispose(),J.dispose(),Xt.dispose(),Bt.dispose(),A.dispose(),tt.dispose(),k.dispose(),dt.dispose(),ft.dispose(),j.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Qh),nt.removeEventListener("sessionend",tu),is.stop()};function $t(y){y.preventDefault(),jc("WebGLRenderer: Context Lost."),E=!0}function Pt(){jc("WebGLRenderer: Context Restored."),E=!1;let y=Pe.autoReset,N=at.enabled,X=at.autoUpdate,z=at.needsUpdate,H=at.type;kt(),Pe.autoReset=y,at.enabled=N,at.autoUpdate=X,at.needsUpdate=z,at.type=H}function pt(y){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Yt(y){let N=y.target;N.removeEventListener("dispose",Yt),Re(N)}function Re(y){Fn(y),Bt.remove(y)}function Fn(y){let N=Bt.get(y).programs;N!==void 0&&(N.forEach(function(X){j.releaseProgram(X)}),(y.isShaderMaterial||y.isNodeMaterial)&&j.releaseShaderCache(y))}this.renderBufferDirect=function(y,N,X,z,H,ht){N===null&&(N=dn);let Et=H.isMesh&&H.matrixWorld.determinantAffine()<0,ut=Np(y,N,X,z,H);lt.setMaterial(z,Et);let yt=X.index,Ut=1;if(z.wireframe===!0){if(yt=k.getWireframeAttribute(X),yt===void 0)return;Ut=2}let Ht=X.drawRange,te=X.attributes.position,It=Ht.start*Ut,Zt=(Ht.start+Ht.count)*Ut;ht!==null&&(It=Math.max(It,ht.start*Ut),Zt=Math.min(Zt,(ht.start+ht.count)*Ut)),yt!==null?(It=Math.max(It,0),Zt=Math.min(Zt,yt.count)):te!=null&&(It=Math.max(It,0),Zt=Math.min(Zt,te.count));let Te=Zt-It;if(Te<0||Te===1/0)return;dt.setup(H,z,ut,X,yt);let fe,de=Y;if(yt!==null&&(fe=v.get(yt),de=et,de.setIndex(fe)),H.isMesh)z.wireframe===!0?(lt.setLineWidth(z.wireframeLinewidth*Sn()),de.setMode(F.LINES)):de.setMode(F.TRIANGLES);else if(H.isLine){let qe=z.linewidth;qe===void 0&&(qe=1),lt.setLineWidth(qe*Sn()),H.isLineSegments?de.setMode(F.LINES):H.isLineLoop?de.setMode(F.LINE_LOOP):de.setMode(F.LINE_STRIP)}else H.isPoints?de.setMode(F.POINTS):H.isSprite&&de.setMode(F.TRIANGLES);if(H.isBatchedMesh)if(ye.get("WEBGL_multi_draw"))de.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let qe=H._multiDrawStarts,Rt=H._multiDrawCounts,en=H._multiDrawCount,le=yt?v.get(yt).bytesPerElement:1,ss=Bt.get(z).currentProgram.getUniforms();for(let $e=0;$e<en;$e++)ss.setValue(F,"_gl_DrawID",$e),de.render(qe[$e]/le,Rt[$e])}else if(H.isInstancedMesh)de.renderInstances(It,Te,H.count);else if(X.isInstancedBufferGeometry){let qe=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Rt=Math.min(X.instanceCount,qe);de.renderInstances(It,Te,Rt)}else de.render(It,Te)};function jh(y,N,X,z){D!==null&&y.isNodeMaterial&&D.setObject(z,y),we===!0&&Z.setState(y,X,!1),y.transparent===!0&&y.side===on&&y.forceSinglePass===!1?(y.side=rn,y.needsUpdate=!0,mr(y,N,z),y.side=Wi,y.needsUpdate=!0,mr(y,N,z),y.side=on):mr(y,N,z)}this.compile=function(y,N,X=null){X===null&&(X=y),D!==null&&D.renderStart(y,N,X),T=J.get(X),T.init(N),x.push(T),X.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),y!==X&&y.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),T.setupLights(),D!==null&&D.updateLights(T.state.lightsArray),bn=this.localClippingEnabled,we=Z.init(this.clippingPlanes,bn),we===!0&&Z.setGlobalState(this.clippingPlanes,N),D!==null&&at.render(T.state.shadowsArray,X,N);let z=new Set;return y.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ht=H.material;if(ht)if(Array.isArray(ht))for(let Et=0;Et<ht.length;Et++){let ut=ht[Et];jh(ut,X,N,H),z.add(ut)}else jh(ht,X,N,H),z.add(ht)}),T=x.pop(),D!==null&&D.renderEnd(),z},this.compileAsync=function(y,N,X=null){let z=this.compile(y,N,X);return new Promise(H=>{function ht(){if(z.forEach(function(Et){let yt=Bt.get(Et).currentProgram;(yt===void 0||yt.isReady())&&z.delete(Et)}),z.size===0){H(y);return}setTimeout(ht,10)}ye.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let ql=null;function Lp(y){ql&&ql(y)}function Qh(){is.stop()}function tu(){is.start()}let is=new Gd;is.setAnimationLoop(Lp),typeof self<"u"&&is.setContext(self),this.setAnimationLoop=function(y){ql=y,nt.setAnimationLoop(y),y===null?is.stop():is.start()},nt.addEventListener("sessionstart",Qh),nt.addEventListener("sessionend",tu),this.render=function(y,N){if(N!==void 0&&N.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;D!==null&&D.renderStart(y,N);let X=nt.enabled===!0&&nt.isPresenting===!0,z=w!==null&&($===null||X)&&w.begin(M,$);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(N),N=nt.getCamera()),y.isScene===!0&&y.onBeforeRender(M,y,N,$),T=J.get(y,x.length),T.init(N),T.state.textureUnits=Xt.getTextureUnits(),x.push(T),ve.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?He.setFromArrayCamera(N):Qt.setFromProjectionMatrix(ve,En,N.reversedDepth),bn=this.localClippingEnabled,we=Z.init(this.clippingPlanes,bn),C=ct.get(y,h.length),C.init(),h.push(C),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let Et=M.xr.getDepthSensingMesh();Et!==null&&$l(Et,N,-1/0,M.sortObjects)}$l(y,N,0,M.sortObjects),C.finish(),D!==null&&D.updateLights(T.state.lightsArray),M.sortObjects===!0&&C.sort(qt,Ee),Mn=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Mn&&Tt.addToRenderList(C,y),this.info.autoReset===!0&&this.info.reset(),we===!0&&Z.beginShadows();let H=T.state.shadowsArray;if(at.render(H,y,N),we===!0&&Z.endShadows(),(z&&w.hasRenderPass())===!1){let Et=C.opaque,ut=C.transmissive;if(T.setupLights(),N.isArrayCamera){let yt=N.cameras;if(ut.length>0)for(let Ut=0,Ht=yt.length;Ut<Ht;Ut++){let te=yt[Ut];nu(Et,ut,y,te)}Mn&&Tt.render(y);for(let Ut=0,Ht=yt.length;Ut<Ht;Ut++){let te=yt[Ut];eu(C,y,te,te.viewport)}}else ut.length>0&&nu(Et,ut,y,N),Mn&&Tt.render(y),eu(C,y,N)}$!==null&&U===0&&(Xt.updateMultisampleRenderTarget($),Xt.updateRenderTargetMipmap($)),z&&w.end(M),y.isScene===!0&&y.onAfterRender(M,y,N),dt.resetDefaultState(),V=-1,Q=null,x.pop(),x.length>0?(T=x[x.length-1],Xt.setTextureUnits(T.state.textureUnits),we===!0&&Z.setGlobalState(M.clippingPlanes,T.state.camera)):T=null,h.pop(),h.length>0?C=h[h.length-1]:C=null,D!==null&&D.renderEnd()};function $l(y,N,X,z){if(y.visible===!1)return;if(y.layers.test(N.layers)){if(y.isGroup)X=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(N);else if(y.isLight)T.pushLight(y),y.castShadow&&T.pushShadow(y);else if(y.isSprite){let Et=N.isArrayCamera?He:Qt;if(!y.frustumCulled||y.intersectsFrustum(Et)){z&&Ge.setFromMatrixPosition(y.matrixWorld).applyMatrix4(ve);let ut=tt.update(y),yt=y.material;yt.visible&&C.push(y,ut,yt,X,Ge.z,null,N)}}else if(y.isMesh||y.isLine||y.isPoints){let Et=N.isArrayCamera?He:Qt;if(!y.frustumCulled||y.intersectsFrustum(Et)){let ut=tt.update(y),yt=y.material;if(z&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Ge.copy(y.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Ge.copy(ut.boundingSphere.center)),Ge.applyMatrix4(y.matrixWorld).applyMatrix4(ve)),Array.isArray(yt)){let Ut=ut.groups;for(let Ht=0,te=Ut.length;Ht<te;Ht++){let It=Ut[Ht],Zt=yt[It.materialIndex];Zt&&Zt.visible&&C.push(y,ut,Zt,X,Ge.z,It,N)}}else yt.visible&&C.push(y,ut,yt,X,Ge.z,null,N)}}}let ht=y.children;for(let Et=0,ut=ht.length;Et<ut;Et++)$l(ht[Et],N,X,z)}function eu(y,N,X,z){let{opaque:H,transmissive:ht,transparent:Et}=y;T.setupLightsView(X),we===!0&&Z.setGlobalState(M.clippingPlanes,X),z&&lt.viewport(vt.copy(z)),H.length>0&&uo(H,N,X),ht.length>0&&uo(ht,N,X),Et.length>0&&uo(Et,N,X),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function nu(y,N,X,z){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[z.id]===void 0){let It=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[z.id]=new mn(1,1,{generateMipmaps:!0,type:It?Xn:xn,minFilter:Ai,samples:Math.max(4,be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ee.workingColorSpace})}let ht=T.state.transmissionRenderTarget[z.id],Et=z.viewport||vt;ht.setSize(Et.z*M.transmissionResolutionScale,Et.w*M.transmissionResolutionScale);let ut=M.getRenderTarget(),yt=M.getActiveCubeFace(),Ut=M.getActiveMipmapLevel();M.setRenderTarget(ht),M.getClearColor(K),_t=M.getClearAlpha(),_t<1&&M.setClearColor(16777215,.5),M.clear(),Mn&&Tt.render(X);let Ht=M.toneMapping;M.toneMapping=li;let te=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),T.setupLightsView(z),we===!0&&Z.setGlobalState(M.clippingPlanes,z),uo(y,X,z),Xt.updateMultisampleRenderTarget(ht),Xt.updateRenderTargetMipmap(ht),ye.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let Zt=0,Te=N.length;Zt<Te;Zt++){let fe=N[Zt],{object:de,geometry:qe,material:Rt,group:en}=fe;if(Rt.side===on&&de.layers.test(z.layers)){let le=Rt.side;Rt.side=rn,Rt.needsUpdate=!0,iu(de,X,z,qe,Rt,en),Rt.side=le,Rt.needsUpdate=!0,It=!0}}It===!0&&(Xt.updateMultisampleRenderTarget(ht),Xt.updateRenderTargetMipmap(ht))}M.setRenderTarget(ut,yt,Ut),M.setClearColor(K,_t),te!==void 0&&(z.viewport=te),M.toneMapping=Ht}function uo(y,N,X){let z=N.isScene===!0?N.overrideMaterial:null;for(let H=0,ht=y.length;H<ht;H++){let Et=y[H],{object:ut,geometry:yt,group:Ut}=Et,Ht=Et.material;Ht.allowOverride===!0&&z!==null&&(Ht=z),ut.layers.test(X.layers)&&iu(ut,N,X,yt,Ht,Ut)}}function iu(y,N,X,z,H,ht){D!==null&&H.isNodeMaterial&&D.setObject(y,H),y.onBeforeRender(M,N,X,z,H,ht),y.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),H.onBeforeRender(M,N,X,z,y,ht),H.transparent===!0&&H.side===on&&H.forceSinglePass===!1?(H.side=rn,H.needsUpdate=!0,M.renderBufferDirect(X,N,z,H,y,ht),H.side=Wi,H.needsUpdate=!0,M.renderBufferDirect(X,N,z,H,y,ht),H.side=on):M.renderBufferDirect(X,N,z,H,y,ht),y.onAfterRender(M,N,X,z,H,ht)}function su(y){let N=0;for(let X of y)X.texture!==null&&N++;return N}function mr(y,N,X){N.isScene!==!0&&(N=dn);let z=Bt.get(y),H=T.state.lights,ht=T.state.shadowsArray,Et=H.state.version,ut=j.getParameters(y,H.state,ht,N,X,T.state.lightProbeGridArray),yt=j.getProgramCacheKey(ut),Ut=z.programs;z.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?N.environment:null,z.fog=N.fog;let Ht=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;z.envMap=A.get(y.envMap||z.environment,Ht),z.envMapRotation=z.environment!==null&&y.envMap===null?N.environmentRotation:y.envMapRotation,Ut===void 0&&(y.addEventListener("dispose",Yt),Ut=new Map,z.programs=Ut,z.programVariants=new Map);let te=Ut.get(yt);if(te!==void 0){if(z.currentProgram===te&&z.lightsStateVersion===Et)return ou(y,ut),te}else ut.uniforms=j.getUniforms(y),D!==null&&y.isNodeMaterial&&D.build(y,X,ut),y.onBeforeCompile(ut,M),te=j.acquireProgram(ut,yt),Ut.set(yt,te),z.uniforms=ut.uniforms;let It=z.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(It.clippingPlanes=Z.uniform),ou(y,ut),z.needsLights=Fp(y),z.lightsStateVersion=Et,z.needsLights&&(It.ambientLightColor.value=H.state.ambient,It.sunLights.value=H.state.sun,It.sunLightShadows.value=H.state.sunShadow,It.directionalLights.value=H.state.directional,It.directionalLightShadows.value=H.state.directionalShadow,It.spotLights.value=H.state.spot,It.spotLightShadows.value=H.state.spotShadow,It.rectAreaLights.value=H.state.rectArea,It.ltc_1.value=H.state.rectAreaLTC1,It.ltc_2.value=H.state.rectAreaLTC2,It.pointLights.value=H.state.point,It.pointLightShadows.value=H.state.pointShadow,It.hemisphereLights.value=H.state.hemi,It.sunShadowMatrix.value=H.state.sunShadowMatrix,It.sunShadowCascade.value=H.state.sunShadowCascade,It.directionalShadowMatrix.value=H.state.directionalShadowMatrix,It.spotLightMatrix.value=H.state.spotLightMatrix,It.spotLightMap.value=H.state.spotLightMap,It.pointShadowMatrix.value=H.state.pointShadowMatrix),z.numLightProbeGrids=su(T.state.lightProbeGridArray),z.currentProgram=te,z.uniformsList=null,te}function Dp(y,N,X,z,H){let ht=Bt.get(y),Et=ht.currentProgram.id+","+z+","+H,ut=ht.programVariants.get(Et);return ut===void 0?(ut=mr(y,N,X),ht.programVariants.set(Et,ut)):(ht.currentProgram=ut,ht.uniformsList=null,ht.outputColorSpace=z,ht.toneMapping=H),ut}function ru(y){if(y.uniformsList===null){let N=y.currentProgram.getUniforms();y.uniformsList=Js.seqWithValue(N.seq,y.uniforms)}return y.uniformsList}function ou(y,N){let X=Bt.get(y);X.outputColorSpace=N.outputColorSpace,X.batching=N.batching,X.batchingColor=N.batchingColor,X.instancing=N.instancing,X.instancingColor=N.instancingColor,X.instancingMorph=N.instancingMorph,X.skinning=N.skinning,X.morphTargets=N.morphTargets,X.morphNormals=N.morphNormals,X.morphColors=N.morphColors,X.morphTargetsCount=N.morphTargetsCount,X.numClippingPlanes=N.numClippingPlanes,X.numIntersection=N.numClipIntersection,X.vertexAlphas=N.vertexAlphas,X.vertexTangents=N.vertexTangents,X.toneMapping=N.toneMapping}function Np(y,N,X,z,H){N.isScene!==!0&&(N=dn),Xt.resetTextureUnits();let ht=N.fog,Et=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?N.environment:null,ut=$===null?M.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:ee.workingColorSpace,yt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ut=A.get(z.envMap||Et,yt),Ht=z.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,te=!!X.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),It=!!X.morphAttributes.position,Zt=!!X.morphAttributes.normal,Te=!!X.morphAttributes.color,fe=li;z.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(fe=M.toneMapping);let de=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,qe=de!==void 0?de.length:0,Rt=Bt.get(z),en=T.state.lights;if(we===!0&&(bn===!0||y!==Q)){let pe=y===Q&&z.id===V;Z.setState(z,y,pe)}let le=!1,ss=!1;z.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==en.state.version||H.isBatchedMesh&&Rt.batching===!1||!H.isBatchedMesh&&Rt.batching===!0||H.isBatchedMesh&&Rt.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Rt.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Rt.instancing===!1||!H.isInstancedMesh&&Rt.instancing===!0||H.isSkinnedMesh&&Rt.skinning===!1||!H.isSkinnedMesh&&Rt.skinning===!0||H.isInstancedMesh&&Rt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Rt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Rt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Rt.instancingMorph===!1&&H.morphTexture!==null||Rt.envMap!==Ut||z.fog===!0&&Rt.fog!==ht||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==Z.numPlanes||Rt.numIntersection!==Z.numIntersection)||Rt.vertexAlphas!==Ht||Rt.vertexTangents!==te||Rt.morphTargets!==It||Rt.morphNormals!==Zt||Rt.morphColors!==Te||Rt.morphTargetsCount!==qe||Rt.numLightProbeGrids!==su(T.state.lightProbeGridArray)?le=!0:(Rt.outputColorSpace!==ut||Rt.toneMapping!==fe)&&(ss=!0):(le=!0,Rt.__version=z.version);let $e=Rt.currentProgram;(le===!0||ss===!0)&&($e=ss===!0?Dp(z,N,H,ut,fe):mr(z,N,H),D&&z.isNodeMaterial&&D.onUpdateProgram(z,$e,Rt));let fo=!1,Li=!1,rs=!1,re=$e.getUniforms(),Oe=Rt.uniforms;if(lt.useProgram($e.program)&&(fo=!0,Li=!0,rs=!0),z.id!==V&&(V=z.id,Li=!0),fo||Q!==y){lt.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),re.setValue(F,"projectionMatrix",y.projectionMatrix),re.setValue(F,"viewMatrix",y.matrixWorldInverse);let Le=re.map.cameraPosition;Le!==void 0&&Le.setValue(F,Un.setFromMatrixPosition(y.matrixWorld)),be.logarithmicDepthBuffer&&re.setValue(F,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&re.setValue(F,"isOrthographic",y.isOrthographicCamera===!0),Q!==y&&(Q=y,Li=!0,rs=!0)}if(Rt.needsLights&&(en.state.sunShadowMap.length>0&&re.setValue(F,"sunShadowMap",en.state.sunShadowMap,Xt),en.state.directionalShadowMap.length>0&&re.setValue(F,"directionalShadowMap",en.state.directionalShadowMap,Xt),en.state.spotShadowMap.length>0&&re.setValue(F,"spotShadowMap",en.state.spotShadowMap,Xt),en.state.pointShadowMap.length>0&&re.setValue(F,"pointShadowMap",en.state.pointShadowMap,Xt)),H.isSkinnedMesh){re.setOptional(F,H,"bindMatrix"),re.setOptional(F,H,"bindMatrixInverse");let pe=H.skeleton;pe&&(pe.boneTexture===null&&pe.computeBoneTexture(),re.setValue(F,"boneTexture",pe.boneTexture,Xt))}H.isBatchedMesh&&(re.setOptional(F,H,"batchingTexture"),re.setValue(F,"batchingTexture",H._matricesTexture,Xt),re.setOptional(F,H,"batchingIdTexture"),re.setValue(F,"batchingIdTexture",H._indirectTexture,Xt),re.setOptional(F,H,"batchingColorTexture"),H._colorsTexture!==null&&re.setValue(F,"batchingColorTexture",H._colorsTexture,Xt));let On=X.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&L.update(H,X,$e),(Li||Rt.receiveShadow!==H.receiveShadow)&&(Rt.receiveShadow=H.receiveShadow,re.setValue(F,"receiveShadow",H.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&N.environment!==null&&(Oe.envMapIntensity.value=N.environmentIntensity),Oe.dfgLUT!==void 0&&(Oe.dfgLUT.value=mv()),Li){if(re.setValue(F,"toneMappingExposure",M.toneMappingExposure),Rt.needsLights&&Up(Oe,rs),ht&&z.fog===!0&&ot.refreshFogUniforms(Oe,ht),ot.refreshMaterialUniforms(Oe,z,xt,Ft,T.state.transmissionRenderTarget[y.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){let pe=R,Le=0;for(let Qn of T.state.lightProbeGridArray)Qn.texture!==null&&(pe.textures[Le]=Qn.texture,pe.min[Le]=Qn.boundingBox.min,pe.max[Le]=Qn.boundingBox.max,pe.resolution[Le]=Qn.resolution,pe.intensity[Le]=Qn.intensity,Le++);for(let Qn in pe)pe[Qn].length=Le;Oe.probesSH.value=pe.textures,Oe.probesMin.value=pe.min,Oe.probesMax.value=pe.max,Oe.probesResolution.value=pe.resolution,Oe.probesIntensity.value=pe.intensity}Js.upload(F,ru(Rt),Oe,Xt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Js.upload(F,ru(Rt),Oe,Xt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&re.setValue(F,"center",H.center),re.setValue(F,"modelViewMatrix",H.modelViewMatrix),re.setValue(F,"normalMatrix",H.normalMatrix),re.setValue(F,"modelMatrix",H.matrixWorld),z.uniformsGroups!==void 0){let pe=z.uniformsGroups;for(let Le=0,Qn=pe.length;Le<Qn;Le++){let lu=pe[Le];ft.update(lu,$e),ft.bind(lu,$e)}}return $e}function Up(y,N){y.ambientLightColor.needsUpdate=N,y.sunLights.needsUpdate=N,y.sunLightShadows.needsUpdate=N,y.directionalLights.needsUpdate=N,y.directionalLightShadows.needsUpdate=N,y.pointLights.needsUpdate=N,y.pointLightShadows.needsUpdate=N,y.spotLights.needsUpdate=N,y.spotLightShadows.needsUpdate=N,y.rectAreaLights.needsUpdate=N,y.hemisphereLights.needsUpdate=N}function Fp(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(y,N,X){let z=Bt.get(y);z.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Bt.get(y.texture).__webglTexture=N,Bt.get(y.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:X,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,N){let X=Bt.get(y);X.__webglFramebuffer=N,X.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(y,N=0,X=0){$=y,q=N,U=X;let z=null,H=!1,ht=!1;if(y){let ut=Bt.get(y);if(ut.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(F.FRAMEBUFFER,ut.__webglFramebuffer),vt.copy(y.viewport),St.copy(y.scissor),Vt=y.scissorTest,lt.viewport(vt),lt.scissor(St),lt.setScissorTest(Vt),V=-1;return}else if(ut.__webglFramebuffer===void 0)Xt.setupRenderTarget(y);else if(ut.__hasExternalTextures)Xt.rebindTextures(y,Bt.get(y.texture).__webglTexture,Bt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Ht=y.depthTexture;if(ut.__boundDepthTexture!==Ht){if(Ht!==null&&Bt.has(Ht)&&(y.width!==Ht.image.width||y.height!==Ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(y)}}let yt=y.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(ht=!0);let Ut=Bt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ut[N])?z=Ut[N][X]:z=Ut[N],H=!0):y.samples>0&&Xt.useMultisampledRTT(y)===!1?z=Bt.get(y).__webglMultisampledFramebuffer:Array.isArray(Ut)?z=Ut[X]:z=Ut,vt.copy(y.viewport),St.copy(y.scissor),Vt=y.scissorTest}else vt.copy(Ot).multiplyScalar(xt).round(),St.copy(he).multiplyScalar(xt).round(),Vt=xe;if(X!==0&&(z=P),lt.bindFramebuffer(F.FRAMEBUFFER,z)&&lt.drawBuffers(y,z),lt.viewport(vt),lt.scissor(St),lt.setScissorTest(Vt),H){let ut=Bt.get(y.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,ut.__webglTexture,X)}else if(ht){let ut=N;for(let yt=0;yt<y.textures.length;yt++){let Ut=Bt.get(y.textures[yt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+yt,Ut.__webglTexture,X,ut)}}else if(y!==null&&X!==0){let ut=Bt.get(y.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ut.__webglTexture,X)}V=-1};function au(y){let N=Bt.get(y);return(N.__readFormat!==y.format||N.__readType!==y.type)&&(N.__readFormat=y.format,N.__readType=y.type,N.__formatReadable=be.textureFormatReadable(y.format),N.__typeReadable=be.textureTypeReadable(y.type)),N}this.readRenderTargetPixels=function(y,N,X,z,H,ht,Et,ut=0){if(!(y&&y.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Bt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Et!==void 0&&(yt=yt[Et]),Array.isArray(yt)&&(yt=yt[0]),yt){let Ut=lt.getBoundFramebuffer(F.READ_FRAMEBUFFER);lt.bindFramebuffer(F.READ_FRAMEBUFFER,yt);try{let Ht=y.textures[ut],te=Ht.format,It=Ht.type;y.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ut);let Zt=au(Ht);if(Zt.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Zt.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=y.width-z&&X>=0&&X<=y.height-H&&F.readPixels(N,X,z,H,st.convert(te),st.convert(It),ht)}finally{lt.bindFramebuffer(F.READ_FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(y,N,X,z,H,ht,Et,ut=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Bt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Et!==void 0&&(yt=yt[Et]),Array.isArray(yt)&&(yt=yt[0]),yt)if(N>=0&&N<=y.width-z&&X>=0&&X<=y.height-H){let Ut=lt.getBoundFramebuffer(F.READ_FRAMEBUFFER);lt.bindFramebuffer(F.READ_FRAMEBUFFER,yt);let Ht=y.textures[ut],te=Ht.format,It=Ht.type;y.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ut);let Zt=au(Ht);if(Zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Te=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Te),F.bufferData(F.PIXEL_PACK_BUFFER,ht.byteLength,F.STREAM_READ),F.readPixels(N,X,z,H,st.convert(te),st.convert(It),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),lt.bindFramebuffer(F.READ_FRAMEBUFFER,Ut);let fe=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await md(F,fe,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Te),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ht),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Te),F.deleteSync(fe),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,N=null,X=0){let z=Math.pow(2,-X),H=Math.floor(y.image.width*z),ht=Math.floor(y.image.height*z),Et=N!==null?N.x:0,ut=N!==null?N.y:0;Xt.setTexture2D(y,0),lt.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,X,0,0,Et,ut,H,ht),lt.unbindTexture()},this.copyTextureToTexture=function(y,N,X=null,z=null,H=0,ht=0){let Et,ut,yt,Ut,Ht,te,It,Zt,Te,fe=y.isCompressedTexture?y.mipmaps[ht]:y.image;if(X!==null)Et=X.max.x-X.min.x,ut=X.max.y-X.min.y,yt=X.isBox3?X.max.z-X.min.z:1,Ut=X.min.x,Ht=X.min.y,te=X.isBox3?X.min.z:0;else{let re=Math.pow(2,-H);Et=Math.floor(y.width*re),ut=Math.floor(y.height*re),y.isDataArrayTexture?yt=fe.depth:y.isData3DTexture?yt=Math.floor(fe.depth*re):yt=1,Ut=0,Ht=0,te=0}z!==null?(It=z.x,Zt=z.y,Te=z.z):(It=0,Zt=0,Te=0);let de=st.convert(N.format),qe=st.convert(N.type),Rt;N.isData3DTexture?(Xt.setTexture3D(N,0),Rt=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Xt.setTexture2DArray(N,0),Rt=F.TEXTURE_2D_ARRAY):(Xt.setTexture2D(N,0),Rt=F.TEXTURE_2D),lt.activeTexture(F.TEXTURE0),lt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),lt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),lt.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);let en=lt.getParameter(F.UNPACK_ROW_LENGTH),le=lt.getParameter(F.UNPACK_IMAGE_HEIGHT),ss=lt.getParameter(F.UNPACK_SKIP_PIXELS),$e=lt.getParameter(F.UNPACK_SKIP_ROWS),fo=lt.getParameter(F.UNPACK_SKIP_IMAGES);lt.pixelStorei(F.UNPACK_ROW_LENGTH,fe.width),lt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,fe.height),lt.pixelStorei(F.UNPACK_SKIP_PIXELS,Ut),lt.pixelStorei(F.UNPACK_SKIP_ROWS,Ht),lt.pixelStorei(F.UNPACK_SKIP_IMAGES,te);let Li=y.isDataArrayTexture||y.isData3DTexture,rs=N.isDataArrayTexture||N.isData3DTexture;if(y.isDepthTexture){let re=Bt.get(y),Oe=Bt.get(N),On=Bt.get(re.__renderTarget),pe=Bt.get(Oe.__renderTarget);lt.bindFramebuffer(F.READ_FRAMEBUFFER,On.__webglFramebuffer),lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let Le=0;Le<yt;Le++)Li&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Bt.get(y).__webglTexture,H,te+Le),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Bt.get(N).__webglTexture,ht,Te+Le)),F.blitFramebuffer(Ut,Ht,Ut+Et,Ht+ut,It,Zt,It+Et,Zt+ut,F.DEPTH_BUFFER_BIT,F.NEAREST);lt.bindFramebuffer(F.READ_FRAMEBUFFER,null),lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(H!==0||y.isRenderTargetTexture||Bt.has(y)){let re=Bt.get(y),Oe=Bt.get(N);lt.bindFramebuffer(F.READ_FRAMEBUFFER,O),lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,B);for(let On=0;On<yt;On++)Li?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,re.__webglTexture,H,te+On):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,re.__webglTexture,H),rs?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Oe.__webglTexture,ht,Te+On):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Oe.__webglTexture,ht),H!==0?F.blitFramebuffer(Ut,Ht,Ut+Et,Ht+ut,It,Zt,It+Et,Zt+ut,F.COLOR_BUFFER_BIT,F.NEAREST):rs?F.copyTexSubImage3D(Rt,ht,It,Zt,Te+On,Ut,Ht,Et,ut):F.copyTexSubImage2D(Rt,ht,It,Zt,Ut,Ht,Et,ut);lt.bindFramebuffer(F.READ_FRAMEBUFFER,null),lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else rs?y.isDataTexture||y.isData3DTexture?F.texSubImage3D(Rt,ht,It,Zt,Te,Et,ut,yt,de,qe,fe.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(Rt,ht,It,Zt,Te,fe.width,fe.height,yt,de,fe.data):F.texSubImage3D(Rt,ht,It,Zt,Te,Et,ut,yt,de,qe,fe):y.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ht,It,Zt,Et,ut,de,qe,fe.data):y.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ht,It,Zt,fe.width,fe.height,de,fe.data):F.texSubImage2D(F.TEXTURE_2D,ht,It,Zt,Et,ut,de,qe,fe);lt.pixelStorei(F.UNPACK_ROW_LENGTH,en),lt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,le),lt.pixelStorei(F.UNPACK_SKIP_PIXELS,ss),lt.pixelStorei(F.UNPACK_SKIP_ROWS,$e),lt.pixelStorei(F.UNPACK_SKIP_IMAGES,fo),ht===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(Rt),lt.unbindTexture()},this.initRenderTarget=function(y){Bt.get(y).__webglFramebuffer===void 0&&Xt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Xt.setTextureCube(y,0):y.isData3DTexture?Xt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Xt.setTexture2DArray(y,0):Xt.setTexture2D(y,0),lt.unbindTexture()},this.resetState=function(){q=0,U=0,$=null,lt.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}}});De();De();var Op=new URLSearchParams(location.search),ti=Op.has("tv")||/\bAFT|Silk|SMART-?TV|Tizen|Web0S|webOS|BRAVIA|GoogleTV|Android TV|CrKey|HbbTV|VIDAA/i.test(navigator.userAgent);ti&&document.documentElement.classList.add("tv");var mi=i=>{if(i){try{i.pause(),i.hasAttribute("src")&&(i.removeAttribute("src"),i.load())}catch{}delete i.dataset.s,i.classList.remove("on")}},cu=()=>document.querySelectorAll("video").forEach(mi),Jl=i=>new Promise(t=>setTimeout(t,i)),po=class{constructor(t,e){this.box=t,this.names=e,this.one=ti,this.src={},this.n=0;let n=()=>{let s=document.createElement("video");return s.muted=!0,s.playsInline=!0,s.setAttribute("muted",""),s.setAttribute("playsinline",""),s.preload="auto",s};this.v=ti?[n()]:[n(),n()],this.cv=document.createElement("canvas"),t.prepend(this.cv,...this.v),this.fetch(),this.cue(e[0]),this.t=setInterval(()=>this.watch(),300)}async fetch(){for(let t of this.names){if(this.dead)return;try{let e=await fetch(`img/${t}.mp4`);if(!e.ok)continue;let n=await e.blob();if(this.dead)return;this.src[t]=URL.createObjectURL(n)}catch{}}}url(t){return this.src[t]||`img/${t}.mp4`}open(t,e){t.dataset.s=e,t.src=this.url(e),t.load()}get spare(){return this.v.find(t=>t!==this.cur)}cue(t){if(!t||this.dead||this.one&&this.cur)return;let e=this.cur?this.spare:this.v[0];e&&e.dataset.s!==t&&this.open(e,t)}hold(t){try{if(t.readyState<2)return;this.cv.width=960,this.cv.height=540,this.cv.getContext("2d").drawImage(t,0,0,960,540),this.cv.classList.add("on")}catch{}}async show(t){let e=++this.n,n=this.cur,s=this.v.find(r=>r.dataset.s===t);(!s||s===n)&&(this.one&&n?(this.hold(n),mi(n),s=n):s=n?this.spare||n:this.v[0],this.open(s,t)),this.cur=s,this.at=-1,this.since=Date.now(),this.tries=0,s.currentTime>0&&(s.currentTime=0),s.play().catch(()=>{});for(let r=0;r<60&&!(s.currentTime>0&&s.readyState>=2);r++)if(await Jl(25),e!==this.n||this.dead)return;s.classList.add("on"),n&&n!==s&&n.classList.remove("on"),this.cv.classList.remove("on"),await Jl(1e3),!(e!==this.n||this.dead)&&(n&&n!==s&&mi(n),this.cue(this.names[this.names.indexOf(t)+1]))}async rest(t){let e=++this.n,n=this.cur;this.cur=null,this.v.forEach(s=>s.classList.remove("on")),this.cv.classList.remove("on"),await Jl(1e3),!(e!==this.n||this.dead)&&(mi(n),this.cue(t))}watch(){let t=this.cur;if(!t||t.ended||this.dead)return;if(t.currentTime!==this.at){this.at=t.currentTime,this.since=Date.now();return}if(Date.now()-this.since<1100||this.tries>=4)return;this.tries++,this.since=Date.now(),this.one=!0,this.v.forEach(n=>n!==t&&mi(n));let e=t.currentTime;this.open(t,t.dataset.s),e>.2&&(t.currentTime=e),t.play().catch(()=>{}),t.classList.add("on")}stop(){this.dead=!0,clearInterval(this.t),this.v.forEach(mi),Object.values(this.src).forEach(t=>URL.revokeObjectURL(t))}};new MutationObserver(i=>{for(let t of i)for(let e of t.removedNodes)e.nodeType===1&&!e.isConnected&&(e.tagName==="VIDEO"?[e]:e.querySelectorAll("video")).forEach(mi)}).observe(document.documentElement,{childList:!0,subtree:!0});De();Qd();var tf=()=>ti||Math.min(screen.width,screen.height)<700,js=["px","nx","py","ny","pz","nz"],_v={px:[1,0,0],nx:[-1,0,0],py:[0,1,0],ny:[0,-1,0],pz:[0,0,1],nz:[0,0,-1]},ke=128,Fe=i=>new W(i[0],i[1],i[2]),ef=(i,t,e)=>(e=Math.max(0,Math.min(1,(e-i)/(t-i))),e*e*(3-2*e)),xv="attribute float rub;varying vec3 vP;varying float vR;void main(){vR=rub;vP=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",vv=`precision highp float;varying vec3 vP;varying float vR;uniform float rubber;uniform sampler2D a,b,f;uniform vec3 node,fd,fr,fu,aim,cam;uniform float mixAB,torch,dim,alpha;uniform vec2 jit;

float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){if(vR>.5&&rubber<0.)discard;vec3 q=vP-node;float z=dot(q,fd);vec2 uv=clamp(vec2(dot(q,fr),dot(q,fu))/z*.5+.5,.0006,.9994);vec3 A=texture2D(a,uv).rgb,B=texture2D(b,uv).rgb;vec3 c=mix(A,B,mixAB);
if(torch>.001){float k=acos(clamp(dot(normalize(vP-cam),aim),-1.,1.));float core=smoothstep(.33,.10,k),halo=smoothstep(.62,.2,k)*.16,ring=smoothstep(.05,.0,abs(k-.235))*.07;vec3 F=texture2D(f,uv).rgb;c=1.-(1.-c)*(1.-F*(core+halo+ring)*torch*(1.-mixAB));}
c*=dim;c+=(h(gl_FragCoord.xy+jit)-.5)*.045;gl_FragColor=vec4(c,vR>.5?alpha*rubber:alpha);}`,yv="attribute vec2 tuv;varying vec3 vP;varying vec2 vT;void main(){vP=position;vT=tuv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",bv=`precision highp float;varying vec3 vP;varying vec2 vT;uniform sampler2D a,b,f;uniform vec3 aim,cam;uniform float mixAB,torch,dim;uniform vec2 jit;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec3 c=mix(texture2D(a,vT).rgb,texture2D(b,vT).rgb,mixAB);if(torch>.001){float k=acos(clamp(dot(normalize(vP-cam),aim),-1.,1.));float core=smoothstep(.33,.10,k),halo=smoothstep(.62,.2,k)*.16,ring=smoothstep(.05,.0,abs(k-.235))*.07;c=1.-(1.-c)*(1.-texture2D(f,vT).rgb*(core+halo+ring)*torch*(1.-mixAB));}
c*=dim;c+=(h(gl_FragCoord.xy+jit)-.5)*.045;gl_FragColor=vec4(c,1.);}`,Mv={open:"lit",odark:"dark"},Ei=new Vs(new Uint8Array([0,0,0,255]),1,1);Ei.needsUpdate=!0;function Sv(i,t,e,n,s,r,o){let a=ke+1,l=4,c=l+1,u=a*a+o.size*l*l*4,f=new Float32Array(u*3),d=new Float32Array(u),g=new Uint32Array((ke*ke-o.size+o.size*l*l)*6),_=(S,I,R,C,T)=>{f[S*3]=e.x+C*(n.x+s.x*I+r.x*R),f[S*3+1]=e.y+C*(n.y+s.y*I+r.y*R),f[S*3+2]=e.z+C*(n.z+s.z*I+r.z*R),d[S]=T},b=(S,I,R,C,T)=>{g[S]=I,g[S+1]=R,g[S+2]=T,g[S+3]=I,g[S+4]=T,g[S+5]=C};for(let S=0;S<a*a;S++)_(S,-1+2*(S%a)/ke,-1+2*(S/a|0)/ke,i[t+S]/1e3,0);let p=[...o.keys()].sort((S,I)=>S-I),m=0;for(let S=0;S<ke*ke;S++){if(m<p.length&&p[m]===S){m++;continue}let I=(S/ke|0)*a+S%ke;b((S-m)*6,I,I+1,I+a,I+a+1)}for(let S=0;S<p.length;S++){let I=p[S],R=o.get(I),C=I%ke,T=I/ke|0;for(let h=0;h<l*l;h++){let x=h%l,w=h/l|0,M=i[R+w*c+x]/1e3,E=i[R+w*c+x+1]/1e3,D=i[R+(w+1)*c+x]/1e3,P=i[R+(w+1)*c+x+1]/1e3,O=Math.max(M,E,D,P)/Math.min(M,E,D,P)>1.045?1:0,B=a*a+(S*l*l+h)*4,q=-1+2*(C+x/l)/ke,U=-1+2*(C+(x+1)/l)/ke,$=-1+2*(T+w/l)/ke,V=-1+2*(T+(w+1)/l)/ke;_(B,q,$,M,O),_(B+1,U,$,E,O),_(B+2,q,V,D,O),_(B+3,U,V,P,O),b((ke*ke-p.length+S*l*l+h)*6,B,B+1,B+2,B+3)}}return[f,d,g]}var dl=class{constructor(t,e){this.el=t,this.have=e;let n=this.r=new cl({antialias:!ti,powerPreference:"high-performance"});n.outputColorSpace=us,n.autoClear=!1,t.appendChild(n.domElement),n.domElement.addEventListener("webglcontextrestored",()=>location.reload()),this.c=new nn(70,1,.03,90),this.c.up.set(0,0,1),this.u={mixAB:{value:0},torch:{value:0},dim:{value:0},aim:{value:Fe([0,1,0])},cam:{value:Fe([0,0,0])},jit:{value:new Kt}},this.tex={},this.nodes=[],this.pos=Fe([0,0,0]),this.vel=Fe([0,0,0]),this.walk={x:0,y:0},this.speed=1.25,this.bob=0,this.yaw=0,this.pit=0,this.vy=0,this.vp=0,this.zoom=1,this.spots=[],this.keys={},this.target={dim:0,torch:0,mix:0},this.shake=0,this.input(),this.size(),new ResizeObserver(()=>this.size()).observe(t),n.setAnimationLoop(s=>this.frame(s))}size(){let t=this.el.clientWidth||1,e=this.el.clientHeight||1;this.r.setPixelRatio((ti?Math.min(devicePixelRatio,1280/Math.max(t,e)):Math.min(devicePixelRatio,t*e>9e5?1.25:2))*(this.ease||1)),this.r.setSize(t,e),this.w=t,this.h=e,this.c.aspect=t/e,this.base=t<e?74:60}async room(t,e,n){this.clear(),this.name=t,this.R=e,this.layers=n,this.pos.copy(Fe(e.nodes[0])),this.nodes=e.nodes.map((s,r)=>({i:r,id:t+r,p:Fe(s),s:null,ready:!1})),this.things=null,this.job=this.objects(e.objs||[])}clear(){for(let t of this.nodes)this.free(t);this.nodes=[],this.things&&this.things.traverse(t=>{t.geometry?.dispose(),t.material?.dispose()}),this.things=null;for(let t in this.tex)if(t.startsWith("img/obj_")){let e=this.tex[t];delete this.tex[t],e.then(n=>n.dispose()).catch(()=>{})}}async objects(t){if(!t.length)return;let e=this.R,n=new ki;n.list=[],await Promise.all(t.map(async s=>{let r=await(await fetch(`img/obj_${s}.bin`)).arrayBuffer(),[o,a]=new Uint32Array(r,0,2),l=new Vn;l.setAttribute("position",new Ve(new Float32Array(r,8,o*3),3)),l.setIndex(new Ve(new Uint32Array(r,8+o*12,a),1)),l.setAttribute("tuv",new Ve(new Uint16Array(r,8+o*12+a*4,o*2),2,!0)),this.shift?.[s]&&l.translate(...this.shift[s]);let c=new sn(l,new gn({uniforms:{a:{value:Ei},b:{value:Ei},f:{value:Ei},...this.u},vertexShader:yv,fragmentShader:bv,side:on,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-4}));c.name=s,c.frustumCulled=!1,n.list.push(c),n.add(c)})),this.R===e&&(await this.dress(n),this.R===e&&(this.things=n))}async dress(t=this.things){if(!t)return;let e=tf()?"_s":"";await Promise.all(t.list.flatMap(n=>["a","b","f"].map(async s=>{let r=this.layers[s];if(r===void 0)return n.material.uniforms[s].value=Ei;let o=this.alts||Mv,a=r in o?o[r]:r;n.material.uniforms[s].value=await this.img(`img/obj_${n.name}${a?"_"+a:""}${e}.webp`)})))}free(t){t.want=!1,t.ready=!1,t.s&&(t.s.traverse(e=>{e.geometry?.dispose(),e.material?.dispose()}),t.s=null);for(let e in this.tex)if(e.startsWith("img/"+t.id+"_")){let n=this.tex[e];delete this.tex[e],n.then(s=>s.dispose()).catch(()=>{})}}async pic(t){let e=await fetch(t);if(!e.ok)throw Error(e.status+" "+t);let n=await createImageBitmap(await e.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"}),s=new Ze(n);return s.flipY=!1,s.needsUpdate=!0,s}img(t){let e=n=>this.pic(t).catch(s=>{if(n<1)throw s;return new Promise(r=>setTimeout(r,500*(4-n))).then(()=>e(n-1))});return this.tex[t]||=e(3).then(n=>{n.colorSpace=$n;let s=t.startsWith("img/obj_");return n.generateMipmaps=s,n.minFilter=s?Ai:Be,n.magFilter=Be,s&&(n.anisotropy=4),n.wrapS=n.wrapT=An,this.up=(this.up||Promise.resolve()).then(()=>new Promise(r=>setTimeout(()=>{this.r.initTexture(n),n.image.close?.(),r(n)},12)))}).catch(n=>{throw delete this.tex[t],n})}url(t,e,n){let s=tf()||this.r.capabilities.maxTextureSize<4096,r=this.alts||{open:"lit",odark:"dark",flood:"lit"},o=e in r&&!(this.have[t+"_"+e]||"").includes(n)?r[e]:e;return`img/${t}${o?"_"+o:""}_${n}${s?"_s":""}.webp`}async load(t){return t.want?t.job:(t.want=!0,t.job=(async()=>{let e=new Uint16Array(await(await fetch(`img/${t.id}${this.deep||""}.bin`)).arrayBuffer()),n=new ki,s=ke+1;t.faces={};let r=4,o=2+(r+1)*(r+1),a=6*s*s,l=js.map(()=>new Map);for(let c=a;c+o<=e.length;c+=o)l[e[c]].set(e[c+1],c+2);for(let[c,u]of js.entries()){if(c&&await new Promise(C=>setTimeout(C,8)),!this.nodes.includes(t))throw Error("left the room");let f=Fe(_v[u]),d=Fe(u==="pz"?[0,-1,0]:u==="nz"?[0,1,0]:[0,0,1]),g=f.clone().cross(d),_=l[c],[b,p,m]=Sv(e,c*s*s,t.p,f,g,d,_),S=new Vn;S.setAttribute("position",new Ve(b,3)),S.setAttribute("rub",new Ve(p,1)),S.setIndex(new Ve(m,1));let I=new gn({uniforms:{a:{value:Ei},b:{value:Ei},f:{value:Ei},node:{value:t.p},fd:{value:f},fr:{value:g},fu:{value:d},alpha:{value:1},rubber:{value:1},...this.u},vertexShader:xv,fragmentShader:vv,side:on,transparent:!0,depthWrite:!0}),R=new sn(S,I);R.frustumCulled=!1,t.faces[u]=I,n.add(R)}if(!this.nodes.includes(t))throw Error("left the room");t.s=n,await this.paint(t),t.want&&(t.ready=!0)})().catch(e=>{throw t.want=!1,e}))}async paint(t){let e=this.layers;await Promise.all(js.flatMap(n=>["a","b","f"].map(async s=>{let r=e[s],o=r===void 0?Ei:await this.img(this.url(t.id,r,n));t.faces?.[n]&&(t.faces[n].uniforms[s].value=o)})))}async relayer(t){let e=this.layers;this.layers=t;let n=this.near().filter(r=>r.s),s=await Promise.allSettled(n.map(r=>this.paint(r)));if(await this.dress().catch(()=>{}),n.forEach((r,o)=>{s[o].status==="rejected"&&this.free(r)}),n.length&&s.every(r=>r.status==="rejected"))throw this.layers=e,s[0].reason;return e}move(t,e,n,s){this.things?.list.find(r=>r.name===t)?.geometry.translate(e,n,s)}async deco(t){let e=this.dn=(this.dn||0)+1,n=new ki;n.mats=[],await Promise.all(t.map(async s=>{let r=await this.img(s.img),o=new bi,a=new sn(new zi(s.w,s.h),new fs({map:r,side:on,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-8}));a.rotation.x=Math.PI/2,o.rotation.z=s.rz,o.position.set(...s.p),o.add(a),n.add(o),n.mats.push(a.material)})),e===this.dn&&(this.hung=t.length?n:null)}near(){return[...this.nodes].sort((t,e)=>t.p.distanceToSquared(this.pos)-e.p.distanceToSquared(this.pos))}async arrive(t){t&&(this.pos.x=t[0],this.pos.y=t[1]);let e=this.near();await Promise.all([this.load(e[0]),this.job.catch(()=>{})]),e[1]&&this.load(e[1]).catch(()=>{})}hold(){this.near().forEach((e,n)=>{n<3?e.want||this.load(e).catch(()=>{}):n>3&&e.ready&&this.free(e)})}clock(t,e){if(this.hands=null,!t)return;let n=new ki,s=(r,o,a,l)=>{let c=new zi(r,o);c.translate(0,o/2-l,0),c.rotateX(Math.PI/2);let u=new sn(c,new fs({color:a,side:on,transparent:!0}));return u.position.set(e[0],e[1],e[2]),n.add(u),u};this.hands={fn:t,s:n,h:s(.013,.095,1315084,.015),m:s(.009,.135,1315084,.02),x:s(.004,.14,6035218,.03)}}dir(){return Fe([Math.sin(this.yaw)*Math.cos(this.pit),Math.cos(this.yaw)*Math.cos(this.pit),Math.sin(this.pit)])}to(t){return Fe(t).sub(this.eye())}eye(){return this.pos.clone()}face(t){this.yaw=Math.atan2(t.x,t.y),this.pit=Math.asin(t.z/t.length()),this.vy=this.vp=0,this.fly=null}flyTo(t,e=1,n=750,s){let o=(Math.atan2(t.x,t.y)-this.yaw)%(2*Math.PI);return o>Math.PI&&(o-=2*Math.PI),o<-Math.PI&&(o+=2*Math.PI),this.vy=this.vp=0,new Promise(a=>{this.fly={t:performance.now(),ms:n,y0:this.yaw,dy:o,p0:this.pit,p1:Math.asin(t.z/t.length()),z0:this.zoom,z1:e,q0:this.pos.clone(),q1:s?Fe([s[0],s[1],this.pos.z]):null,res:a},setTimeout(()=>{if(this.fly&&this.fly.res===a){let l=this.fly;this.yaw=l.y0+l.dy,this.pit=l.p1,this.zoom=l.z1,l.q1&&this.pos.copy(l.q1),this.fly=null}a()},n+400)})}ray(t,e){let n=this.el.getBoundingClientRect();return Fe([(t-n.left)/n.width*2-1,1-(e-n.top)/n.height*2,.5]).unproject(this.c).sub(this.c.position).normalize()}pick(t,e){let n=this.ray(t,e),s=null;for(let r of this.spots){let o=Fe(r.p).sub(this.c.position),a=o.dot(n);if(a<=0)continue;let l=o.clone().addScaledVector(n,-a).length()/r.p[3];l<1&&(!s||l*(.6+a*.2)<s.k)&&(s={s:r,k:l*(.6+a*.2),dist:o.length()})}return s}screen(t){let e=Fe(t).project(this.c),n=Fe(t).sub(this.c.position).dot(this.dir())>.05;return{x:(e.x+1)/2*this.w,y:(1-e.y)/2*this.h,front:n}}input(){let t=this.el,e=null;t.addEventListener("pointerdown",s=>{this.lock||e||(e={id:s.pointerId,x:s.clientX,y:s.clientY,t:s.timeStamp,x0:s.clientX,y0:s.clientY,t0:s.timeStamp,far:0},this.vy=this.vp=0)}),addEventListener("pointermove",s=>{if(!e||s.pointerId!==e.id||this.lock)return;let r=this.c.fov*Math.PI/180/this.h,o=(s.clientX-e.x)*r,a=(s.clientY-e.y)*r,l=Math.max(8,s.timeStamp-e.t);e.far=Math.max(e.far,Math.hypot(s.clientX-e.x0,s.clientY-e.y0)),Object.assign(e,{x:s.clientX,y:s.clientY,t:s.timeStamp}),!(e.far<7)&&(this.yaw-=o,this.pit+=a,this.vy=this.vy*.6-o/l*16*.4,this.vp=this.vp*.6+a/l*16*.4,this.moved&&this.moved())}),addEventListener("pointerup",s=>{if(!e||s.pointerId!==e.id)return;let r=e;e=null,r.far<9&&s.timeStamp-r.t0<420&&!this.lock&&this.tap&&this.tap(s.clientX,s.clientY)}),addEventListener("pointercancel",s=>{e&&s.pointerId===e.id&&(e=null)});let n=()=>/INPUT|TEXTAREA/.test(document.activeElement?.tagName||"");addEventListener("keydown",s=>{n()||(this.keys[s.key.toLowerCase()]=1)}),addEventListener("keyup",s=>{delete this.keys[s.key.toLowerCase()]}),addEventListener("blur",()=>this.keys={})}pace(t){let e=this.pq||(this.pq=[0,0]);if(e[0]++,t>27&&e[1]++,e[0]<90)return;let n=e[1]>50;this.pq=[0,0],n&&(this.ease||1)>.55&&(this.ease=(this.ease||1)*.82,this.size())}frame(t){if(this.off)return;let e=Math.min(200,t-(this.lt||t));this.lt=t,this.auto&&e&&this.pace(e);let n=1-Math.exp(-e/140),s=this.u,r=this.target,o=this.keys;if(this.fly){let b=this.fly,p=Math.min(1,(performance.now()-b.t)/b.ms),m=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;this.yaw=b.y0+b.dy*m,this.pit=b.p0+(b.p1-b.p0)*m,this.zoom=b.z0+(b.z1-b.z0)*m,b.q1&&this.pos.lerpVectors(b.q0,b.q1,m),p>=1&&(this.fly=null,b.res())}else if(this.remote){let b=this.remote,p=1-Math.exp(-e/110),m=(b.y-this.yaw)%(2*Math.PI);m>Math.PI&&(m-=2*Math.PI),m<-Math.PI&&(m+=2*Math.PI),this.yaw+=m*p,this.pit+=(b.p-this.pit)*p,this.zoom+=(b.z-this.zoom)*p,b.at&&(this.pos.x+=(b.at[0]-this.pos.x)*p,this.pos.y+=(b.at[1]-this.pos.y)*p)}else{if(!this.lock){let w=e*.0016;(o.arrowleft||o.q)&&(this.yaw-=w),(o.arrowright||o.e)&&(this.yaw+=w)}this.yaw+=this.vy,this.pit+=this.vp;let b=Math.pow(.93,e/16);this.vy*=b,this.vp*=b;let p=this.walk.x+(o.d?1:0)-(o.a?1:0),m=this.walk.y+(o.w||o.arrowup?1:0)-(o.s||o.arrowdown?1:0),S=Math.hypot(p,m);S>1&&(p/=S,m/=S),this.lock&&!this.creep&&(p=m=0);let I=Math.sin(this.yaw),R=Math.cos(this.yaw),C=(I*m+R*p)*this.speed,T=(R*m-I*p)*this.speed,h=1-Math.exp(-e/120);this.vel.x+=(C-this.vel.x)*h,this.vel.y+=(T-this.vel.y)*h;let x=Math.hypot(this.vel.x,this.vel.y);if(this.going=x,this.R&&x>.01){let w=this.R.rect,M=this.pos.clone();this.pos.x=Math.max(w[0],Math.min(w[1],this.pos.x+this.vel.x*e/1e3)),this.pos.y=Math.max(w[2],Math.min(w[3],this.pos.y+this.vel.y*e/1e3));let E=this.R.holes||[],D=this.pos,P=(q,U)=>E.some($=>q>$[0]&&q<$[1]&&U>$[2]&&U<$[3]);P(D.x,D.y)&&(P(M.x,D.y)?P(D.x,M.y)?D.copy(M):D.y=M.y:D.x=M.x);let O=M.distanceTo(this.pos),B=Math.floor(this.bob);this.bob+=O/.68,Math.floor(this.bob)!==B&&this.foot&&this.foot(),O&&this.moved&&this.moved()}}this.pit=Math.max(-1.05,Math.min(1.05,this.pit)),s.dim.value+=(r.dim-s.dim.value)*n,s.torch.value+=(r.torch*(.94+.06*Math.sin(t*.013)*Math.sin(t*.0041))-s.torch.value)*Math.min(1,n*3),s.mixAB.value+=(r.mix-s.mixAB.value)*Math.min(1,n*2.5);let a=t*.001,l=.0035,c=this.shake;this.shake*=.95;let u=this.yaw+Math.sin(a*.61)*l+(Math.random()-.5)*c,f=this.pit+Math.sin(a*.83)*l*.8+(Math.random()-.5)*c,d=Fe([Math.sin(u)*Math.cos(f),Math.cos(u)*Math.cos(f),Math.sin(f)]);this.c.position.copy(this.pos),this.c.position.z+=Math.abs(Math.sin(this.bob*Math.PI))*.018,this.c.fov=this.base/this.zoom,this.c.updateProjectionMatrix(),this.c.lookAt(this.c.position.clone().add(d)),this.c.updateMatrixWorld(),this.aim=(this.aim||d.clone()).lerp(d,Math.min(1,e/70)).normalize(),s.aim.value.copy(this.aim).add(Fe([0,0,-.02])).normalize(),s.cam.value.copy(this.c.position),s.jit.value.set(Math.random()*99,Math.random()*99),(this.tick=(this.tick||0)+1)%20===0&&this.nodes.length&&this.hold();let g=this.r;g.setClearColor(0,1),g.clear();let _=this.near().filter(b=>b.ready);if(_[0]){let b=(m,S,I)=>{for(let R of js){let C=m.faces[R].uniforms;C.alpha.value=S,C.rubber.value=I}},p=_[0].p.distanceTo(new W(this.pos.x,this.pos.y,_[0].p.z));if(b(_[0],1,1),g.render(_[0].s,this.c),_[1]&&p>.02){let m=_[1].p.distanceTo(this.pos),S=.5*ef(.62,1,p/Math.max(.001,m)),I=1-ef(.03,.4,p);g.clearDepth(),b(_[1],1,0),g.render(_[1].s,this.c),g.clearDepth(),b(_[0],1-S,I),g.render(_[0].s,this.c)}if(this.things||this.hung){for(let m of js)_[0].faces[m].colorWrite=!1;b(_[0],1,-1),g.clearDepth(),g.render(_[0].s,this.c);for(let m of js)_[0].faces[m].colorWrite=!0;this.things&&g.render(this.things,this.c),this.hung&&(this.hung.mats.forEach(m=>m.color.setScalar(.5*s.dim.value)),g.render(this.hung,this.c))}if(this.hands){let m=this.hands,S=m.fn()/1e3,I=S/43200*2*Math.PI,R=S/3600*2*Math.PI,C=Math.floor(S)/60*2*Math.PI;m.h.rotation.y=I,m.m.rotation.y=R,m.x.rotation.y=C,[m.h,m.m,m.x].forEach(T=>T.material.opacity=s.dim.value*.92),g.clearDepth(),d.y>0&&g.render(m.s,this.c)}}for(let b of this.spots)if(b.el){let p=this.screen(b.p);b.el.style.transform=`translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px)`,b.el.classList.toggle("seen",p.front)}}};De();var wv=["wss://broker.hivemq.com:8884/mqtt","wss://broker.emqx.io:8084/mqtt"],of=new TextEncoder,Tv=new TextDecoder,Jr=Math.random().toString(36).slice(2,10),fl=i=>{let t=of.encode(i);return[t.length>>8,t.length&255,...t]},Mh=(i,t)=>{let e=[],n=t.length;do{let s=n%128;n=Math.floor(n/128),e.push(n?s|128:s)}while(n);return new Uint8Array([i,...e,...t])},Av=i=>{let t=3735928559,e=1103547991;for(let n of i){let s=n.charCodeAt(0);t=Math.imul(t^s,2654435761),e=Math.imul(e^s,1597334677)}return(t>>>0).toString(36)+(e>>>0).toString(36)},Sh=class{constructor(t,e,n,s){Object.assign(this,{url:t,base:e,on:n,up:s,wait:1e3}),this.open()}open(){if(clearTimeout(this.t),this.dead)return;this.ready=!1,this.buf=new Uint8Array(0),this.rx=Date.now();let t;try{t=this.ws=new WebSocket(this.url,"mqtt")}catch{return this.again()}t.binaryType="arraybuffer",t.onopen=()=>t.send(Mh(16,[...fl("MQTT"),4,2,0,40,...fl("cr"+Jr+Math.random().toString(36).slice(2,6))])),t.onmessage=e=>{t===this.ws&&this.read(new Uint8Array(e.data))},t.onclose=()=>{t===this.ws&&(this.ready=!1,this.again())}}again(){this.dead||(clearTimeout(this.t),this.t=setTimeout(()=>this.open(),this.wait),this.wait=Math.min(this.wait*1.7,1e4))}restart(){let t=this.ws;this.ws=null;try{t&&t.close()}catch{}this.wait=1e3,this.open()}kill(){this.dead=!0,clearTimeout(this.t);let t=this.ws;this.ws=null;try{t&&t.close()}catch{}}send(t){this.ws&&this.ws.readyState===1&&this.ws.send(t)}read(t){this.rx=Date.now();let e=new Uint8Array(this.buf.length+t.length);e.set(this.buf),e.set(t,this.buf.length);let n=0;for(;;){let s=n+1,r=0,o=1,a=!0;for(;a;){if(s>=e.length){this.buf=e.slice(n);return}r+=(e[s]&127)*o,o*=128,a=e[s++]>127}if(s+r>e.length){this.buf=e.slice(n);return}this.handle(e[n],e.subarray(s,s+r)),n=s+r}}handle(t,e){let n=t>>4;if(n===2){if(e[1])return this.ws.close();this.send(Mh(130,[0,1,...fl(this.base+"+"),0]))}else if(n===9)this.ready=!0,this.wait=1e3,this.up();else if(n===3){let s=e[0]*256+e[1],r;try{r=JSON.parse(Tv.decode(e.subarray(2+s)))}catch{return}r&&typeof r=="object"&&this.on(r,!!(t&1))}}},Ri=[],$i=null,pl="",Qs="",tr=null,ml={},bh=0,nf=0,sf,Yr={},af="",wh=null,rf=(i,t)=>{if(i.id===Jr||!i.r)return;let e=i.r+i.id;if(i.n>(ml[e]||0)){if(!ml[e]&&!t&&setTimeout(()=>ie(),40+Math.random()*160),ml[e]=i.n,t&&i.r===Qs)return wh.own(i);i.r!==Qs&&(!t||Math.abs(Date.now()-i.n)<8e3)&&(Yr[i.r]=Date.now()),wh.msg(i,i.r===Qs,!t)}},ie=i=>{if(!tr)return;let t=Date.now()-nf;if(clearTimeout(sf),!i&&t<80){sf=setTimeout(()=>ie(!0),80-t);return}nf=Date.now(),bh=Math.max(Date.now(),bh+1);let e={id:Jr,n:bh,r:Qs,...tr()};if($i&&$i.postMessage(e),Ri.length){let n=Mh(49,[...fl(pl+Qs),...of.encode(JSON.stringify(e))]);Ri.forEach(s=>s.ready&&s.send(n))}};function lf(i,t,e,n,s){gl(),Qs=t,af=t==="below"?"above":"below",tr=e,wh=n,pl=`crown-k7/v1/${Av("crown:"+i)}/`,"BroadcastChannel"in window&&($i=new BroadcastChannel(pl),$i.onmessage=r=>rf(r.data,!1)),s||(Ri=wv.map(r=>new Sh(r,pl,rf,()=>ie(!0)))),ie(!0)}function gl(){Ri.forEach(i=>i.kill()),Ri=[],$i&&$i.close(),$i=null,tr=null,ml={},Yr={}}var di=()=>Object.keys(Yr).filter(i=>i.startsWith("s.")&&Date.now()-Yr[i]<11e3).map(i=>i.slice(2)).sort(),Yn=(i=af)=>i==="screen"?di().length>0:Date.now()-(Yr[i]||0)<11e3,cf=()=>Ri.some(i=>i.ready)||!!$i&&!Ri.length;setInterval(()=>{tr&&(Ri.forEach(i=>{i.ready&&Date.now()-i.rx>16e3&&i.restart()}),ie(!0))},3e3);var Th=()=>{document.hidden||!tr||(Ri.forEach(i=>{(!i.ready||Date.now()-i.rx>8e3)&&i.restart()}),ie(!0))};document.addEventListener("visibilitychange",Th);addEventListener("online",Th);addEventListener("pageshow",Th);De();var Lt,In,er,ir={},Eh=localStorage.getItem("crown_mute")==="1",Rv=i=>{let t=Lt.createBuffer(1,Lt.sampleRate*i,Lt.sampleRate),e=t.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1;return t},Rh,hf;function Ch(){if(Lt){Lt.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;Lt=new i,In=Lt.createGain(),In.gain.value=Eh?0:1;let t=Lt.createDynamicsCompressor();In.connect(t),t.connect(Lt.destination);let e=Lt.createBuffer(2,Lt.sampleRate*3.2,Lt.sampleRate);for(let s=0;s<2;s++){let r=e.getChannelData(s);for(let o=0;o<r.length;o++)r[o]=(Math.random()*2-1)*Math.pow(1-o/r.length,3.4)}er=Lt.createConvolver(),er.buffer=e;let n=Lt.createGain();n.gain.value=.5,er.connect(n),n.connect(In),Rh=Rv(3),Lt.resume()}var xl=()=>Eh;function df(i){Eh=i,localStorage.setItem("crown_mute",i?"1":"0"),In&&In.gain.setTargetAtTime(i?0:1,Lt.currentTime,.05)}var ff=(i,t,e,n,s)=>{i.gain.setValueAtTime(1e-4,t),i.gain.exponentialRampToValueAtTime(n,t+e),i.gain.exponentialRampToValueAtTime(1e-4,t+e+s)};function Mt({f:i=800,q:t=1,type:e="bandpass",g:n=.3,a:s=.005,d:r=.2,t:o=0,wet:a=.4,to:l}){if(!Lt)return;let c=Lt.currentTime+o,u=Lt.createBufferSource();u.buffer=Rh,u.loop=!0;let f=Lt.createBiquadFilter();f.type=e,f.frequency.setValueAtTime(i,c),l&&f.frequency.exponentialRampToValueAtTime(l,c+s+r),f.Q.value=t;let d=Lt.createGain();ff(d,c,s,n,r),u.connect(f),f.connect(d),d.connect(In);let g=Lt.createGain();g.gain.value=a,d.connect(g),g.connect(er),u.start(c,Math.random()*2),u.stop(c+s+r+.1)}function jt({f:i=440,to:t,type:e="sine",g:n=.2,a:s=.005,d:r=.3,t:o=0,wet:a=.3}){if(!Lt)return;let l=Lt.currentTime+o,c=Lt.createOscillator();c.type=e,c.frequency.setValueAtTime(i,l),t&&c.frequency.exponentialRampToValueAtTime(t,l+s+r);let u=Lt.createGain();ff(u,l,s,n,r),c.connect(u),u.connect(In);let f=Lt.createGain();f.gain.value=a,u.connect(f),f.connect(er),c.start(l),c.stop(l+s+r+.1)}var bt={tap(){Mt({f:2600,g:.06,d:.03,wet:.05})},torch(){Mt({f:3200,q:3,g:.16,d:.025,wet:.1}),Mt({f:1400,q:2,g:.1,d:.03,t:.03,wet:.1})},lever(){Mt({f:420,q:1.2,g:.6,d:.09,wet:.7}),jt({f:150,to:70,type:"triangle",g:.35,d:.16,wet:.6}),Mt({f:3800,q:6,g:.1,d:.2,t:.02,wet:.6})},trip(){Mt({f:1800,to:200,type:"lowpass",g:.9,d:.35,wet:.9}),jt({f:90,to:38,type:"sawtooth",g:.4,d:.5});for(let i=0;i<6;i++)Mt({f:5200,q:4,g:.15,d:.02,t:.05+Math.random()*.3})},power(){for(let[i,t]of[0,.55,.95,1.5,2.1].entries())Mt({f:300,q:.8,g:.55-i*.06,d:.18,t,wet:1}),jt({f:110,to:55,type:"triangle",g:.35,d:.3,t,wet:.8})},tick(){Mt({f:2100,q:5,g:.22,d:.025,wet:.12}),jt({f:900,to:500,g:.05,d:.03,wet:.1})},wrong(){Mt({f:700,q:2,g:.3,d:.06}),Mt({f:600,q:2,g:.25,d:.06,t:.11})},open(){Mt({f:1500,q:3,g:.4,d:.05}),Mt({f:1500,q:3,g:.4,d:.05,t:.12}),Mt({f:500,to:240,g:.18,a:.12,d:.5,t:.25,wet:.6})},mail(){jt({f:1318,g:.11,d:.22,wet:.1}),jt({f:1760,g:.1,d:.4,t:.11,wet:.1})},paper(){Mt({f:4200,q:.6,g:.09,a:.03,d:.12,wet:.1}),Mt({f:3e3,q:.6,g:.07,a:.03,d:.14,t:.12,wet:.1})},step(){for(let i of[0,.42])Mt({f:240,q:1,g:.5,d:.07,t:i,wet:.9}),Mt({f:2600,q:1,g:.07,d:.05,t:i+.02,wet:.8})},plug(){Mt({f:1900,q:3,g:.35,d:.03,wet:.15}),Mt({f:700,q:2,g:.3,d:.05,t:.05,wet:.15})},lift(){Mt({f:1200,q:2,g:.25,d:.05}),jt({f:1900,g:.05,d:.5,t:.03})},ring(){for(let i of[0,.55])for(let t=0;t<9;t++)jt({f:1180,g:.055,d:.06,t:i+t*.042,wet:.5}),jt({f:1490,g:.045,d:.06,t:i+t*.042,wet:.5})},foot(i){let t=i==="C";Mt({f:t?170:240,q:1,g:.26,d:.06,wet:t?.2:.8}),Mt({f:t?900:2600,q:1,g:.04,d:.04,t:.02,wet:t?.1:.7})},tube(i){i?(Mt({f:900,to:2600,g:.22,a:.7,d:.25,wet:.3}),Mt({f:500,q:2,g:.7,d:.09,t:.95,wet:.3}),jt({f:820,g:.12,d:.5,t:.96,wet:.3})):(Mt({f:3200,q:.6,g:.16,a:.25,d:.2,wet:.6}),Mt({f:260,q:1,g:.3,d:.08,t:1.1,wet:1}),Mt({f:240,q:1,g:.25,d:.08,t:1.55,wet:1}))},power2(){jt({f:900,to:1400,g:.06,a:.9,d:1.2,wet:.8}),jt({f:47,to:60,g:.5,a:1,d:1.6,wet:.5})},train(){Mt({f:70,type:"lowpass",g:1,a:1.4,d:4.2,wet:.5}),Mt({f:900,to:380,g:.4,a:1.5,d:3.2,wet:.7}),Mt({f:3400,q:5,g:.12,a:1.6,d:2.2,wet:.7});for(let i=0;i<13;i++)for(let t of[0,.11])Mt({f:300,q:1.4,g:.5*Math.sin(Math.PI*(i+1)/14),d:.07,t:1+i*.31+t,wet:.6});jt({f:392,g:.1,a:.15,d:.9,t:.7,wet:.8}),jt({f:466,g:.09,a:.15,d:.9,t:.7,wet:.8})},door(){Mt({f:420,q:1.2,g:.7,d:.12,wet:.8}),Mt({f:210,q:3,g:.45,a:.5,d:1.9,t:.45,wet:.9}),jt({f:86,to:70,type:"sawtooth",g:.07,a:.4,d:1.6,t:.5,wet:.9}),Mt({f:160,g:.7,d:.2,t:2.5,wet:1})},rainy(){Mt({f:5200,q:.4,g:.1,a:.4,d:4,wet:.1}),Mt({f:420,q:1.2,g:.5,d:.08,t:3.1,wet:.4})},sting(){jt({f:55,g:.6,a:.02,d:3,wet:.9}),jt({f:58.5,g:.45,a:.02,d:3,wet:.9}),Mt({f:180,g:.4,d:1.6,wet:1})},heart(){jt({f:62,to:40,g:.55,d:.14,wet:.1}),jt({f:56,to:38,g:.4,d:.16,t:.24,wet:.1})},latch(){Mt({f:1500,q:3,g:.35,d:.04,wet:.3}),Mt({f:300,q:1,g:.5,d:.12,t:.16,wet:.5}),Mt({f:620,to:380,q:4,g:.07,a:.2,d:.5,t:.2,wet:.5})},key(){jt({f:1240,g:.09,d:.07,wet:.05}),Mt({f:2e3,q:3,g:.2,d:.02,wet:.05})},keys(){for(let i=0;i<7;i++)jt({f:2600+Math.random()*2600,g:.03,d:.12,t:Math.random()*.35,wet:.3})},lift2(){for(let i=0;i<5;i++)jt({f:190+Math.random()*50,to:150,type:"sawtooth",g:.05,a:.12,d:.35,t:i*.5,wet:.6}),Mt({f:900,q:6,g:.06,a:.1,d:.2,t:i*.5+.2,wet:.5});Mt({f:260,q:1,g:.5,d:.12,t:2.6,wet:.6})},cord(){Mt({f:700,q:2,g:.22,a:.03,d:.12,wet:.3}),Mt({f:1700,q:4,g:.12,d:.03,t:.14,wet:.2})},note(i){jt({f:i,type:"triangle",g:.16,d:1.1,wet:.35}),jt({f:i*4.02,g:.035,d:.3,wet:.35}),Mt({f:4200,q:5,g:.03,d:.02,wet:.1})},bell(i){for(let t=0;t<4;t++){let e=t*.17,n=.2/(1+t*.6);jt({f:i,g:n,d:1.7,t:e,wet:.6}),jt({f:i*2.01,g:n*.3,d:.8,t:e,wet:.6}),jt({f:i*2.98,g:n*.12,d:.35,t:e,wet:.6})}},slip(){Mt({f:3200,q:.6,g:.16,a:.25,d:.2,wet:.4}),Mt({f:240,q:1,g:.22,d:.08,t:.9,wet:.8}),Mt({f:230,q:1,g:.16,d:.08,t:1.6,wet:.8})},house(){for(let i of[0,.9])for(let t=0;t<14;t++)jt({f:1420,g:.05,d:.05,t:i+t*.046,wet:.4}),jt({f:1780,g:.04,d:.05,t:i+t*.046,wet:.4})},knock(i){let t=[95,140,205][i];if(Mt({f:900,q:1,g:.25,d:.02,wet:.2}),jt({f:t,to:t*.86,type:"triangle",g:.6,d:[.75,.28,.07][i],wet:[1.3,.5,.1][i]}),jt({f:t*2.7,g:.1,d:[.4,.14,.04][i],wet:[1,.4,.1][i]}),i===1)for(let e=0;e<3;e++)Mt({f:520+e*90,q:3,g:.09,a:.06,d:.14,t:.16+e*.16,wet:.5})},water(i){Mt({f:i?420:900,to:i?1100:260,q:.6,g:.34,a:.5,d:1.3,wet:.6}),Mt({f:2600,q:.5,g:.07,a:.4,d:1.2,wet:.5})},ratchet(){for(let i=0;i<9;i++)Mt({f:1500,q:5,g:.3,d:.02,t:i*.13,wet:.5});Mt({f:230,q:2,g:.2,a:.3,d:.9,wet:.8})},glass(){jt({f:2093,g:.2,d:2.2,wet:.7}),jt({f:5650,g:.06,d:1.1,wet:.7}),Mt({f:6e3,q:3,g:.1,d:.02})},gold(){jt({f:520,g:.16,d:.16,wet:.3}),jt({f:1370,g:.07,d:.1,wet:.3}),Mt({f:600,q:1,g:.3,d:.05})},limp(i=.5){Mt({f:210,q:1,g:.7*i,d:.08,wet:1}),Mt({f:150,q:1,g:1*i,d:.13,t:.62,wet:1}),Mt({f:1100,q:1,g:.12*i,a:.16,d:.16,t:.36,wet:.8})},breath(){Mt({f:1500,to:2400,q:.7,g:.12,a:.4,d:.12,wet:.05})},gasp(){Mt({f:1900,to:900,q:.7,g:.3,a:.05,d:.5,wet:.1})},reel(){bt.reelOff();let i=()=>{for(let t=0;t<8;t++)Mt({f:2300,q:2.5,g:.05,d:.014,t:t*.0625,wet:.08})};i(),hf=setInterval(i,500)},reelOff(){clearInterval(hf)},reelShort(){for(let i=0;i<22;i++)Mt({f:2300,q:2.5,g:.08,d:.014,t:i*.0625,wet:.08})},murmur(i=2,t=1){if(!Lt)return;let e=Lt.currentTime,n=Lt.createOscillator();n.type="sawtooth",n.frequency.value=105*t;let s=Lt.createBiquadFilter();s.type="bandpass",s.frequency.value=700,s.Q.value=2.2;let r=Lt.createBiquadFilter();r.type="highpass",r.frequency.value=380;let o=Lt.createGain();o.gain.value=0;for(let a=0;a<i;a+=.13+Math.random()*.09)n.frequency.setTargetAtTime((92+Math.random()*34)*t,e+a,.04),s.frequency.setTargetAtTime(420+Math.random()*1300,e+a,.03),o.gain.setTargetAtTime(Math.random()<.16?0:.1+Math.random()*.08,e+a,.025);o.gain.setTargetAtTime(0,e+i,.05),n.connect(s),s.connect(r),r.connect(o),o.connect(In),n.start(),n.stop(e+i+.4)}};function an(i,{f:t,type:e="lowpass",g:n,q:s=.7,lfo:r=.07}){if(ir[i]||!Lt)return;let o=Lt.createBufferSource();o.buffer=Rh,o.loop=!0;let a=Lt.createBiquadFilter();a.type=e,a.frequency.value=t,a.Q.value=s;let l=Lt.createGain();l.gain.value=0,l.gain.setTargetAtTime(n,Lt.currentTime,1.2);let c=Lt.createOscillator(),u=Lt.createGain();c.frequency.value=r,u.gain.value=n*.35,c.connect(u),u.connect(l.gain),c.start(),o.connect(a),a.connect(l),l.connect(In),o.start(),ir[i]={s:o,v:l,l:c}}function _l(i,t,e){if(ir[i]||!Lt)return;let n=Lt.createGain();n.gain.value=0,n.gain.setTargetAtTime(e,Lt.currentTime,.6);let s=[1,2,3].map(r=>{let o=Lt.createOscillator();o.frequency.value=t*r;let a=Lt.createGain();return a.gain.value=1/(r*r),o.connect(a),a.connect(n),o.start(),o});n.connect(In),ir[i]={s:{stop:r=>s.forEach(o=>o.stop(r))},v:n}}var Cv=i=>{let t=ir[i];if(t){delete ir[i],t.v.gain.cancelScheduledValues(Lt.currentTime),t.v.gain.setTargetAtTime(0,Lt.currentTime,.35);try{t.s.stop(Lt.currentTime+2),t.l&&t.l.stop(Lt.currentTime+2)}catch{}}},Ci;function pf(i){if(Lt){if(clearInterval(Ci),["tun","air","hum","roll","clack","rain","gut","buzz"].forEach(t=>{({below:["tun","air"],lit:["tun","air","hum"],above:["air","hum"],film:["roll","air"],rain:["rain","gut"],stairs:["tun","air"],work:["air","buzz"],hall:["air","tun"],lodge:["air","hum"],room9:["air","gut"],dining:["air","gut"],off:[]}[i]||[]).includes(t)||Cv(t)}),(i==="below"||i==="lit")&&(an("tun",{f:95,g:.34}),an("air",{f:420,type:"bandpass",g:.03,lfo:.05}),i==="lit"&&_l("hum",100,.012),Ci=setInterval(()=>{Math.random()<.4&&jt({f:1500+Math.random()*900,to:700,g:.05,d:.07,wet:1.6})},1700)),i==="rain"&&(an("rain",{f:5600,type:"bandpass",q:.4,g:.13,lfo:.11}),an("gut",{f:700,type:"bandpass",g:.05,lfo:.3})),i==="stairs"){an("tun",{f:95,g:.3}),an("air",{f:420,type:"bandpass",g:.03});let t=0;Ci=setInterval(()=>{Mt({f:230,q:1,g:.35,d:.07,wet:.9}),Mt({f:2400,q:1,g:.05,d:.05,t:.02,wet:.8}),++t>16&&clearInterval(Ci)},620)}if(i==="work"&&(an("air",{f:260,type:"bandpass",g:.03}),_l("buzz",50,.012)),i==="hall"&&(an("air",{f:240,type:"bandpass",g:.03}),an("tun",{f:80,g:.12}),Ci=setInterval(()=>{Mt({f:1500,q:9,g:.05,d:.02,wet:.5})},1e3)),i==="lodge"){an("air",{f:260,type:"bandpass",g:.03}),_l("hum",50,.01);let t=0;Ci=setInterval(()=>Mt({f:++t%2?1900:1500,q:9,g:.05,d:.015,wet:.2}),500)}if((i==="room9"||i==="dining")&&(an("air",{f:240,type:"bandpass",g:.025}),an("gut",{f:650,type:"bandpass",g:.035,lfo:.3}),i==="room9"&&(Ci=setInterval(()=>{Math.random()<.5&&Mt({f:1300+Math.random()*2200,q:3,g:.07,d:.02,wet:.2})},420))),i==="above"&&(an("air",{f:300,type:"bandpass",g:.035}),_l("hum",50,.014)),i==="film"){an("roll",{f:130,g:.8,lfo:2.4}),an("air",{f:900,type:"bandpass",g:.05});let t=0;Ci=setInterval(()=>{for(let e of[0,.13])Mt({f:260,q:1.4,g:.4,d:.07,t:e,wet:.6});++t>13&&clearInterval(Ci)},620)}}}var Ah={},nr=null,vl=i=>i.forEach(t=>Ah[t]||=fetch("voice/"+t+".mp3").then(e=>{if(!e.ok)throw e.status;return e.arrayBuffer()}).then(e=>new Promise((n,s)=>Lt.decodeAudioData(e,n,s))).catch(()=>(delete Ah[t],null))),sr=()=>{if(nr){let i=nr;nr=null;try{i.stop()}catch{}}};async function Zr(i,{phone:t=!0,secs:e=3}={}){if(sr(),!Lt)return new Promise(a=>setTimeout(a,e*1e3));vl([i]);let n=await Ah[i];if(!n)return bt.murmur(e),new Promise(a=>setTimeout(a,e*1e3));let s=Lt.createBufferSource();s.buffer=n;let r=Lt.createGain();r.gain.value=t?1.5:1.1;let o=s;if(t){let a=Lt.createBiquadFilter();a.type="highpass",a.frequency.value=330;let l=Lt.createBiquadFilter();l.type="lowpass",l.frequency.value=3100;let c=Lt.createBiquadFilter();c.type="peaking",c.frequency.value=1500,c.gain.value=5,o.connect(a),a.connect(l),l.connect(c),o=c}else{let a=Lt.createGain();a.gain.value=.25,s.connect(a),a.connect(er)}return o.connect(r),r.connect(In),nr=s,s.start(),new Promise(a=>{s.onended=()=>{nr===s&&(nr=null),a()},setTimeout(a,n.duration*1e3+700)})}var uf,yl=i=>{if(clearInterval(uf),!i||!Lt)return;let t=()=>{for(let[e,n]of[[0,784],[.14,988],[.28,1175],[.42,988],[.62,784],[.76,988],[.9,1175]])jt({f:n,type:"triangle",g:.1,d:.13,t:e,wet:.05});navigator.vibrate?.([400,200,400])};t(),uf=setInterval(t,2300)};De();var Ih={n:"Imogen Vale",a:"i.vale@regalia-office.example",c:"#7a4b2e"},bl={n:"Pym, Night Porter",a:"porter@halcyon-pallmall.example",c:"#8a6a22"},Ph='<p class="sig">Imogen Vale<br>Formerly of the Regalia Office</p>',Ml='<p class="sig">Pym<br>Night Porter, The Halcyon</p>',gf=125,vs={below:[{id:"b0",from:{n:"The Evening Ledger",a:"diary@evening-ledger.example",c:"#7c1f1c"},subject:"Nine days to go",time:"Thu",old:1,html:'<div class="news"><h3>The Evening Ledger</h3><p class="kick">THE DIARY</p><h4>Eight for dinner, and nobody speaking</h4><p>The Halcyon gave a small supper on Wednesday night. Eight sat down. We hear that the lamb was excellent and that the conversation could have been kept on ice.</p><p>The hostess of the evening was Lady C., who paid for everything, as usual.</p></div>'},{id:"b1",from:Ih,subject:"The garden door",html:`<p>You're in the back corridor of the Halcyon. The front of the house is asleep. Keep it that way.</p><p>Room 9 is at the far end. I don't have a key, and I never did. He always opened it. Every key in this building hangs in the lodge, and none of them has a number on it.</p><p>So look at the lock, and <b>tell the lodge what you see</b>. The lodge can send the right one up in the dumb waiter.</p>${Ph}`},{id:"b3",on:"tape",after:10,until:"reel",keep:1,from:Ih,subject:"About the film",html:`<p>I cut it into pieces so that nobody could run it by accident.</p><p>There are seven strips now that you've found the last of them. Five belong together. Of the other two, one is from another day, and one went through the printer the wrong way round.</p><p>The projector's by the fire. The lodge has a book that says what happened in the yard that afternoon, and when.</p>${Ph}`},{id:"b4",on:"table",after:9,until:"bells",keep:1,from:Ih,subject:"The way out",html:`<p>You can't go back past the garden door. He's watching it.</p><p>There's a private stair, and it opens to a tune. Five notes, one for each of the bell pulls in Room 9. The tune is in the little music box in the cupboard. I made that too.</p><p>You won't hear the bells from where you are. They ring in the lodge.</p>${Ph}`}],above:[{id:"a0",from:{n:"Household Press Office",a:"press@household.example",c:"#14343d"},subject:"Line to take",time:"Thu",old:1,html:`<p>If asked about Wednesday's dinner: it was a private occasion.</p><p>If asked who was there: it was a private occasion.</p><p>If asked about the crown: which crown?</p><p class="sig">The Hon. Rupert Quill<br>Press Secretary to the Household</p>`},{id:"a1",from:bl,subject:"Your lodge for the night",html:`<p>Kettle's hot. Biscuits are in the tin marked FUSES.</p><p>The keys are on the board behind you. Members lose the numbers off them so I stopped putting numbers on. The locksmith's page is in the lodge book if you need it.</p><p>If you want to send something up to the garden corridor, use the dumb waiter. It takes a minute and it groans.</p>${Ml}`},{id:"a2",on:"tape",after:14,until:"reel",keep:1,from:bl,subject:"The yard book",html:`<p>Miss Vale says you're to have this. I borrowed it from a man at the Tower who keeps his gate like I keep mine.</p><button class="attach" data-doc="yard"><span class="ic">PDF</span><span>Yard_gate_14_May.pdf<small>112 KB</small></span></button><p>He writes down the weather. I always said it would matter one day.</p>${Ml}`},{id:"a3",on:"reel",after:16,until:"table",keep:1,from:bl,subject:"Dining room is open",html:`<p>I've let you into the private dining room. It's the door behind you. The table is laid again just as it was on Wednesday, because somebody asked for it.</p><p>Here's what the kitchen had written down.</p><button class="attach" data-doc="kitchen"><span class="ic">PDF</span><span>Wednesday_dinner_for_8.pdf<small>64 KB</small></span></button>${Ml}`},{id:"a4",on:"table",after:24,until:"bells",keep:1,from:bl,subject:"The bells",html:`<p>If somebody upstairs starts pulling the bells, mind the board. Mr Dodd rewired it in '31, and there isn't a pull in the house that rings the bell you'd expect.</p><p>Small bell, high note. Big bell, low note. The lamps underneath tell you how much of the tune the stair has liked so far.</p>${Ml}`}]},Lh=(i,t)=>`<table><tr>${i.map(e=>`<th>${e}</th>`).join("")}</tr>${t.map(e=>`<tr>${e.map(n=>`<td>${n}</td>`).join("")}</tr>`).join("")}</table>`,mf="<h2>What we know</h2><p><b>The crown in the Tower is glass.</b> Imogen Vale made it, three years ago, for a man who told her it was for a shop window. Sir Julian Ashcombe signed for it.</p><p><b>He told us so on the telephone</b>, and there were other people on the line. One of them sent a man after us.</p><p><b>The Halcyon</b> is a private club on Pall Mall. Sir Julian and Imogen used to meet in Room 9. She left a hatbox in the cloakroom on Wednesday night and didn't go back for it.</p>",Yi={brief_b:{t:"What we know",k:"paper serif",h:mf+"<p><b>I'm in the garden corridor.</b> The other half of us is in the porter's lodge, with the keys, the tapes and the bells. We can't see what the other one sees, so we have to say it.</p>"},brief_a:{t:"What we know",k:"paper serif",h:mf+"<p><b>I'm in the porter's lodge.</b> If anybody asks, I'm Pym. The other half of us is in the garden corridor, on the way to Room 9. We can't see what the other one sees, so we have to say it.</p>"},locksmith:{t:"The locksmith's page",k:"paper type",h:'<h2>Hobday and Sons, locksmiths</h2><p>Supplied to the Halcyon, 1908. Twenty four keys.</p><p><b>The bow</b> is the handle. Ours are cut as a ring, a clover, a heart or an owl.</p><p><b>The collars</b> are the bands around the neck, one, two or three. The lock plate has a pip for each.</p><p><b>The plate</b> carries the bow of the <b>next</b> key, not its own, so that a thief learns nothing. Ring, then clover, then heart, then owl, then back to ring.</p><p class="hand">So if you see a clover on the door you want a ring. It has caught out three burglars and the Bishop of Ely. P.</p>'},standing:{t:"Standing orders for the lodge",k:"paper type",h:"<h2>Night porter</h2><p>1. The porter has seen nobody.</p><p>2. The porter answers the house telephone on the third ring, and says as little as he can.</p><p>3. A lady is never announced. A husband is always announced, slowly.</p><p>4. The key to the cellar is lost. It has been lost since the wine was delivered.</p><p>5. If the bird falls, leave the building.</p>"},snag:{t:"Snag book",k:"paper type",h:`<h2>Snags</h2><p><b>3 May.</b> Bed in 9 can be heard in the dining room. Members have asked for it to be moved. Other members have asked for it not to be.</p><p><b>9 May.</b> Maid has asked not to do Room 9. Says the pictures look at her in a different order every time.</p><p><b>11 May.</b> Long clock in the garden corridor has stopped keeping time and started keeping secrets. Do not wind.</p><p class="hand">Still haven't mended the bed. P.</p>`},feb:{t:"Photograph, February",k:"pic dark lens",img:"c2_photo",h:"<p>Two people from behind, very close together, in front of a large mirror. In the glass, across the room, five small pictures hang in a row: from left to right as the photograph shows it, a rose, a bird, a fish, a ship half hidden by his face, and a horse.</p>"},slip:{t:"Slip pushed under the door",k:"paper serif",h:"<h2>To whoever is in there</h2><p>I can see your light.</p><p>I am in no hurry.</p>"},cbook:{t:"Cloakroom book",k:"paper type",h:`<h2>Garden door, tonight</h2>${Lh(["Ticket","Remarks"],[["36","Very tall. Ducks for the lantern, then forgets and ducks for the door as well."],["37","A lady. Quick little steps, as if the floor were hot. One hatbox."],["38",'"Mind the step, sir." Bad knee. Said nothing, and said it rudely.'],["39","Heavy. Stops on the path to see who is behind him. Nobody ever is."],["40","Nothing to remark. I doubt that anybody ever remarks him."]])}<p class="hand">They all go home in each other's hats. I've given up. The grey coat on 37 has been there since Tuesday and isn't hers.</p>`},rules:{t:"Card on the deposit boxes",k:"paper serif",h:"<h2>Deposit boxes</h2><p>The number of the box is the number of the cloakroom ticket.</p><p>A guest's box stays <b>unlocked for as long as the guest is in the house</b>. It locks when he goes home.</p><p>Should anyone try a box that is not open to them, the whole cabinet will lock for a while, to give them time to reflect.</p>"},visiting:{t:"Visiting card",k:"paper serif",h:'<h2>The Hon. Rupert Quill</h2><p>Press Secretary to the Household</p><p class="hand">Give the bearer whatever he asks for. He is there on my account. If you find the film, burn it.</p>'},yard:{t:"Yard gate book, 14 May",k:"paper type",h:`<h2>Tower of London, Mint Yard</h2><p><b>Sunday 14 May, three years ago</b></p><p>Dry until half past four, with a low sun. Then rain, hard, until ten to five. It took the light with it. The yard lamp goes on after the rain and never before.</p><p>One van in the yard all afternoon, <b>HLC 209</b>. Doors shut when it came. It left as soon as they had finished.</p><p>Two hatboxes. The <b>red lid</b> was brought out to the crate while it was still dry. The <b>gold lid</b> came in the van.</p><p>They were side by side on the crate for one minute, in the wet. I thought nothing of it.</p><p class="hand">The baker's van is KYN 74. He comes on Saturdays.</p>`},letters:{t:"Letters tied with ribbon",k:"paper serif",h:"<h2>Sir Julian to Miss Vale</h2><p><i>Thursday, very late</i></p><p>You asked who was where. I remember it exactly, because I spent four hours wishing that I were somewhere else.</p><p>Cressida had one corner of the table and Quill had the corner furthest from her, and they talked <b>from corner to corner</b> all night, straight over everybody else's dinner. She was on the <b>side by the door</b>.</p><p>Quill's husband, the doctor, had <b>the Church at his elbow</b> and drank accordingly.</p><p>I had <b>Thorne beside me</b>, sweating through his shirt. He has the only keys to the Jewel House and he looked as if he had swallowed them.</p><p>The Canon told me afterwards that he thanked heaven he had <b>not been put next to my wife</b>.</p><p>J.</p>"},kitchen:{t:"Kitchen sheet, Wednesday",k:"paper type",h:`<h2>Private dinner, eight covers</h2><p>Seat 1 is beneath the bird. Count <b>clockwise</b> from there. 2, 3 and 4 are on the side by the door, 5 is the foot, and 6, 7 and 8 have their backs to the windows.</p>${Lh(["Guest","What they do"],[["Lady Cressida Ashcombe","Pays the bill"],["Sir Julian Ashcombe","Comptroller. Signs for things"],["The Hon. Rupert Quill","Press secretary. Speaks for everybody"],["Dr Alan Quill","A doctor"],["Mr Adrian Thorne","Keeper of the Jewel House"],["Sir James Callow","Horses"],["Lord Percival Strand","Nobody knows"],["Canon Jerome Lyle","Grace, and seconds"]])}<p>The Canon always sits <b>beneath the bird</b>. He says it is nearer to God.</p><p>Nobody is put <b>beside the person they married</b>. House rule since 1911.</p><p>Sir James to have the <b>middle of a side</b>, for his leg.</p><p>Lord Strand asked for a <b>window seat</b>, and fell asleep in it.</p>`},stubs:{t:"Cheque stubs",k:"paper type",h:`<h2>Lady C. Ashcombe, private account</h2>${Lh(["Date","Paid to","For"],[["2 March","Miss I. Vale","Eleven weeks, one copy, glass"],["14 May","A. Thorne","One Sunday, one gate left open"],["15 May","The Hon. R. Quill","His silence"],["16 May","The Hon. R. Quill","His silence, again"],["1 June","The Moat House","Rent, one cellar, paid three years in advance"]])}<p class="hand">You will notice who isn't here. He signed for it and he never asked what it cost. C.</p>`},nightcard:{t:"Night call card",k:"paper serif",h:"<h2>For the use of members leaving in haste</h2><p>Behind the long clock in the garden corridor there is a stair to the lane.</p><p>It opens to the house tune, rung on the five pulls in Room 9. The lodge hears the bells. The member does not.</p><p>One wrong note and the tune must be begun again.</p>"}},Kr={above:[{id:"locksmith",on:"begin",after:45,until:"key",keep:1},{id:"feb",on:"key",after:12,until:"mirror",keep:1}],below:[{id:"slip",on:"key",after:120,until:"mirror"},{id:"letters",on:"reel",after:12,until:"table",keep:1}]},_f={dark:"Get into Room 9. One of us can see the lock. The other has every key in the building.",key:"Put the five pictures back in the order they were in, in February.",mirror:"Five people came in by the garden door tonight. Work out who never left, and open their box.",tape:"Put the film back together. Five strips, in order.",reel:"Work out who sat where on Wednesday. Then open the safe in the dining room.",table:"Ring the tune on the bell pulls in Room 9.",bells:"The house telephone is ringing in the lodge. Answer it as Pym.",ring:"Keep Quill happy, and keep out of the way of his man.",bluff:"The stair behind the long clock is open. Go."},xf={below:{dark:["Go to the door at the far end and look closely at the lock.","Tell the lodge three things: the creature on the plate, the number of pips, and the shape in the red wax. There is a rub of yellow metal round the keyhole too.","The wax was pressed with the key itself. Where the key is cut away, the wax stands up."],key:["Something in here is out of order, and it is hanging on the wall.","The lodge has a photograph, or soon will. Ask what is in the mirror in it.","A mirror swaps left and right. Hang them the opposite way round from the way the photograph shows them."],mirror:["The cloakroom book in the corridor says something about each of the five.","Read the remarks to the lodge. Forget hats and coats. People swap those.","Ask the lodge which of the five walks in and never walks out. Then find the remark that fits, and use that ticket number."],tape:["The projector is by the fire. Look at each strip closely before you use it.","Read the number plates. One van is the wrong van, and one plate cannot be read at all.","Dry and shut, dry and open, rain, lamp, and then the hand."],reel:["There were letters in this room, tied up with ribbon. Read them to the lodge.","Corner to corner means the far corners of the long table.","Everything you need to say is in bold."],table:["Wind the music box in the cupboard behind the mirror and hum what it plays.","Pull each cord once and ask the lodge how high the note was.","Give every pull a number from high to low, then pull them in the order of the tune."],bells:["Nothing to do for a moment. The lodge has a telephone to answer."],ring:["Your notebook has some of the answers that Quill wants.","Only hold your breath while the man with the bad knee is outside Room 9. The lodge can see where he is."],bluff:["Go back into the corridor, to where the long clock used to stand."]},above:{dark:["Ask what is on the lock. Then read the locksmith's page in the lodge book.","The creature on the plate is not the shape of the handle you want. The page tells you which one is.","Count the collars, then match the teeth. The wax is the opposite of the key, so where the wax stands up, the key is cut away. Yellow metal means brass."],key:["A photograph has come for you, or soon will. It is in the pigeon holes.","Never mind the two of them. Look past them, into the mirror, and tap the picture to see it larger.","Read the pictures out from left to right. Then remind Room 9 that you are looking in a mirror."],mirror:["Watch the garden door tape. Five go in. How many come out?","Hats, coats and umbrellas change hands. Watch how each of them walks.","One of them limps on the way in. Nobody limps on the way out."],tape:["Pym has sent you the yard book. Read it out.","The weather puts the strips in order. So does the lamp.","Only one van was there that afternoon. Ask for the number plate on every strip."],reel:["The dining room is behind you. Start with the Canon, because you know where he sits.","Two people had opposite corners. One was on the door side. Neither of them could sit next to a husband or a wife.","The safe asks for four people. Press the numbers of their seats."],table:["Go back to the lodge and look at the bell board. Room 9 cannot hear the bells.","Tell Room 9 which bell rings each time, counting from the smallest.","When a lamp stays lit under the board, that note was right."],bells:["The house telephone is on the wall in the lodge."],ring:["Two of the answers are upstairs. Ask for them.","Watch the lamps. When he is at Room 9, tell them to hold their breath. When he moves on, tell them to breathe."],bluff:["Tell them to go. The stair is behind the clock."]}},Sl={above:[{id:"pym",on:"begin",after:18,until:"key",who:"Pym",sub:"Mobile",c:"#8a6a22",say:"m1",asks:[["What do I say to them?","m2a"],["Who rings at this hour?","m2b"]],then:"m3",vm:["m1","m3"]}],below:[{id:"imo",on:"key",after:22,until:"mirror",who:"Imogen",sub:"Mobile",c:"#7a4b2e",say:"j1",asks:[["They look straight to me.","j2a"],["I think somebody has moved them.","j2b"]],then:"j3",vm:["j1","j3"]},{id:"cross",on:"mirror",after:75,until:"tape",who:"House telephone",sub:"A crossed line",c:"#2d3440",say:"n1",asks:[],vm:["n1"]},{id:"cress",on:"reel",after:40,until:"table",who:"Private number",sub:"",c:"#5a2030",say:"x1",asks:[["Did you know about the crown?","x2a"],["Why are you helping us?","x2b"]],then:"x3",vm:["x1","x3"]}]},jr={below:[{id:"t1",on:"tape",after:70,until:"reel",who:"07700 900 142",msgs:["Old film is terribly bad for the eyes.","I should leave it in its tin."],asks:[["Who is this?","You had supper with me this evening. You just didn't know it."],["We've nearly finished it.","Then I shall have to hurry."]]}],above:[{id:"t2",on:"mirror",after:60,until:"tape",who:"Pym",msgs:["40 years on that door","they swap hats, they swap coats, they swap wives","never once seen one swap his walk"],asks:[["That helps. Thank you.","biscuits in the FUSES tin"],["Who was here tonight?","rule 1. the porter has seen nobody"]]}]};var vf=["ship","horse","rose","fish","bird"],wl={Lyle:"Canon Lyle",Thorne:"Mr Thorne",Quill:"Mr Quill",Alan:"Dr Alan Quill",Julian:"Sir Julian",Cressida:"Lady Cressida",Strand:"Lord Strand",Callow:"Sir James Callow"},Qr={seg:4.2,at:["20:41","21:08","21:15","21:22","21:30","23:02","23:19","23:40","23:55"]},Tl=[3,0,4,1,2],Dh=[1046.5,880,698.5,587.3,440],Nh=[{q:"b1",a:["Sir Julian Ashcombe","Canon Lyle","Lord Strand","Nobody, sir. It fell"]},{q:"b2",a:["Lady Cressida","Mr Thorne","Dr Quill, sir. Your husband","Sir James Callow"]},{q:"b3",a:["A hatbox","An umbrella","A letter for Sir Julian","A gold watch"]},{q:"b4",a:["31","36","37","39"]},{q:"b5",a:["Five in, five gone home","Five in, four gone home","Four in, four gone home","Six in, five gone home"]}],ys={o1:3.18,o2:4.19,o3:4.35,o4:4.91,o5:4.9,o6:5.51,m1:8.48,m2a:3.31,m2b:2.11,m3:6.63,j1:5.31,j2a:4.48,j2b:4.24,j3:5.74,n1:8.57,x1:7.24,x2a:3.84,x2b:3.07,x3:7.49,b0:8.41,b1:3.17,b2:2.85,b3:4.27,b4:2.4,b5:4.76,by1:1.19,by2:1.37,by3:2.7,bn1:3.8,bn2:3.67,bx:1.85,bz:5.75,e1:2.61,e2:5.06,e3:5.74},yf={o1:"You got off that platform. I wasn't sure that you would.",o2:"So now you know. The crown in the Tower is glass, and I am the one who made it.",o3:"This is the Halcyon. Six hundred members, and not one of them was ever here.",o4:"The night porter owes me a favour. He has left us his lodge, his keys, and his kettle.",o5:"One of you goes in by the garden door. The other keeps the lodge, and answers to his name.",o6:"Room Nine. What I couldn't carry, I left in there. Be out by four. That is when he wakes the house.",m1:"Pym here. I'm in the all night cafe, so I'm not in the building, if anybody asks. If the house telephone rings, you are me.",m2a:"As little as you can. That's the whole of the job.",m2b:"At this hour? Nobody good.",m3:"Keys go up in the dumb waiter. Look at them properly before you send one. The rope sticks if you hurry it.",j1:"You're in. Don't sit on the bed, it can be heard in the dining room. Has anybody straightened the pictures?",j2a:"They would be. The maids can't bear them. Put them back the way they were in February.",j2b:"Then somebody has been in before you. Put them back the way they were in February.",j3:"He kept a photograph of the two of us in there. Look past us. I was never the interesting part.",n1:"I'm in the house. No, nobody saw me. They think I left with the others. Then stay where you are. And do try not to drag that foot.",x1:"Good evening. You are in my husband's room, so I shan't ask your name. I have been paying for it long enough to ask you a favour.",x2a:"Married to him, darling. It's not at all the same thing as knowing.",x2b:"I'm the only person in this story who can count.",x3:"There is a safe in the dining room with my cheque stubs in it. I should like somebody to read them out loud. Just once.",b0:"Pym? You took your time. This is Mr Quill. I have a man in the house and a car on the way, and I should like to be sure that I am speaking to the porter.",b1:"Humour me. Who sat beneath the bird tonight?",b2:"And whom did I have the pleasure of facing?",b3:"A lady left something with you at ten past nine. What was it?",b4:"What was the number on her ticket?",b5:"Last one. How many came in by the garden tonight, and how many have gone home?",by1:"Quite right.",by2:"So it was.",by3:"You always did have a memory, Pym.",bn1:"Is that so? How odd. I remember it differently.",bn2:"No. No, that isn't it at all. Think again, Pym.",bx:"You are not Pym.",bz:"Good man. Then send my fellow home by the garden door, lock up, and forget that I rang.",e1:"You've watched the film. So you've seen my hands.",e2:"I told you that I never asked what was in the van. It is the only lie I have told you.",e3:"The crown is real, and it is not where I left it. Come to the Moat House. And come before he does."};De();var rr=function(i,t){let s=i,r=to[t],o=null,a=0,l=null,c=[],u={},f=function(h,x){a=s*4+17,o=(function(w){let M=new Array(w);for(let E=0;E<w;E+=1){M[E]=new Array(w);for(let D=0;D<w;D+=1)M[E][D]=null}return M})(a),d(0,0),d(a-7,0),d(0,a-7),b(),_(),m(h,x),s>=7&&p(h),l==null&&(l=R(s,r,c)),S(l,x)},d=function(h,x){for(let w=-1;w<=7;w+=1)if(!(h+w<=-1||a<=h+w))for(let M=-1;M<=7;M+=1)x+M<=-1||a<=x+M||(0<=w&&w<=6&&(M==0||M==6)||0<=M&&M<=6&&(w==0||w==6)||2<=w&&w<=4&&2<=M&&M<=4?o[h+w][x+M]=!0:o[h+w][x+M]=!1)},g=function(){let h=0,x=0;for(let w=0;w<8;w+=1){f(!0,w);let M=Zi.getLostPoint(u);(w==0||h>M)&&(h=M,x=w)}return x},_=function(){for(let h=8;h<a-8;h+=1)o[h][6]==null&&(o[h][6]=h%2==0);for(let h=8;h<a-8;h+=1)o[6][h]==null&&(o[6][h]=h%2==0)},b=function(){let h=Zi.getPatternPosition(s);for(let x=0;x<h.length;x+=1)for(let w=0;w<h.length;w+=1){let M=h[x],E=h[w];if(o[M][E]==null)for(let D=-2;D<=2;D+=1)for(let P=-2;P<=2;P+=1)D==-2||D==2||P==-2||P==2||D==0&&P==0?o[M+D][E+P]=!0:o[M+D][E+P]=!1}},p=function(h){let x=Zi.getBCHTypeNumber(s);for(let w=0;w<18;w+=1){let M=!h&&(x>>w&1)==1;o[Math.floor(w/3)][w%3+a-8-3]=M}for(let w=0;w<18;w+=1){let M=!h&&(x>>w&1)==1;o[w%3+a-8-3][Math.floor(w/3)]=M}},m=function(h,x){let w=r<<3|x,M=Zi.getBCHTypeInfo(w);for(let E=0;E<15;E+=1){let D=!h&&(M>>E&1)==1;E<6?o[E][8]=D:E<8?o[E+1][8]=D:o[a-15+E][8]=D}for(let E=0;E<15;E+=1){let D=!h&&(M>>E&1)==1;E<8?o[8][a-E-1]=D:E<9?o[8][15-E-1+1]=D:o[8][15-E-1]=D}o[a-8][8]=!h},S=function(h,x){let w=-1,M=a-1,E=7,D=0,P=Zi.getMaskFunction(x);for(let O=a-1;O>0;O-=2)for(O==6&&(O-=1);;){for(let B=0;B<2;B+=1)if(o[M][O-B]==null){let q=!1;D<h.length&&(q=(h[D]>>>E&1)==1),P(M,O-B)&&(q=!q),o[M][O-B]=q,E-=1,E==-1&&(D+=1,E=7)}if(M+=w,M<0||a<=M){M-=w,w=-w;break}}},I=function(h,x){let w=0,M=0,E=0,D=new Array(x.length),P=new Array(x.length);for(let U=0;U<x.length;U+=1){let $=x[U].dataCount,V=x[U].totalCount-$;M=Math.max(M,$),E=Math.max(E,V),D[U]=new Array($);for(let Vt=0;Vt<D[U].length;Vt+=1)D[U][Vt]=255&h.getBuffer()[Vt+w];w+=$;let Q=Zi.getErrorCorrectPolynomial(V),St=eo(D[U],Q.getLength()-1).mod(Q);P[U]=new Array(Q.getLength()-1);for(let Vt=0;Vt<P[U].length;Vt+=1){let K=Vt+St.getLength()-P[U].length;P[U][Vt]=K>=0?St.getAt(K):0}}let O=0;for(let U=0;U<x.length;U+=1)O+=x[U].totalCount;let B=new Array(O),q=0;for(let U=0;U<M;U+=1)for(let $=0;$<x.length;$+=1)U<D[$].length&&(B[q]=D[$][U],q+=1);for(let U=0;U<E;U+=1)for(let $=0;$<x.length;$+=1)U<P[$].length&&(B[q]=P[$][U],q+=1);return B},R=function(h,x,w){let M=bf.getRSBlocks(h,x),E=Mf();for(let P=0;P<w.length;P+=1){let O=w[P];E.put(O.getMode(),4),E.put(O.getLength(),Zi.getLengthInBits(O.getMode(),h)),O.write(E)}let D=0;for(let P=0;P<M.length;P+=1)D+=M[P].dataCount;if(E.getLengthInBits()>D*8)throw"code length overflow. ("+E.getLengthInBits()+">"+D*8+")";for(E.getLengthInBits()+4<=D*8&&E.put(0,4);E.getLengthInBits()%8!=0;)E.putBit(!1);for(;!(E.getLengthInBits()>=D*8||(E.put(236,8),E.getLengthInBits()>=D*8));)E.put(17,8);return I(E,M)};u.addData=function(h,x){x=x||"Byte";let w=null;switch(x){case"Numeric":w=Pv(h);break;case"Alphanumeric":w=Lv(h);break;case"Byte":w=Dv(h);break;case"Kanji":w=Nv(h);break;default:throw"mode:"+x}c.push(w),l=null},u.isDark=function(h,x){if(h<0||a<=h||x<0||a<=x)throw h+","+x;return o[h][x]},u.getModuleCount=function(){return a},u.make=function(){if(s<1){let h=1;for(;h<40;h++){let x=bf.getRSBlocks(h,r),w=Mf();for(let E=0;E<c.length;E++){let D=c[E];w.put(D.getMode(),4),w.put(D.getLength(),Zi.getLengthInBits(D.getMode(),h)),D.write(w)}let M=0;for(let E=0;E<x.length;E++)M+=x[E].dataCount;if(w.getLengthInBits()<=M*8)break}s=h}f(!1,g())},u.createTableTag=function(h,x){h=h||2,x=typeof x>"u"?h*4:x;let w="";w+='<table style="',w+=" border-width: 0px; border-style: none;",w+=" border-collapse: collapse;",w+=" padding: 0px; margin: "+x+"px;",w+='">',w+="<tbody>";for(let M=0;M<u.getModuleCount();M+=1){w+="<tr>";for(let E=0;E<u.getModuleCount();E+=1)w+='<td style="',w+=" border-width: 0px; border-style: none;",w+=" border-collapse: collapse;",w+=" padding: 0px; margin: 0px;",w+=" width: "+h+"px;",w+=" height: "+h+"px;",w+=" background-color: ",w+=u.isDark(M,E)?"#000000":"#ffffff",w+=";",w+='"/>';w+="</tr>"}return w+="</tbody>",w+="</table>",w},u.createSvgTag=function(h,x,w,M){let E={};typeof arguments[0]=="object"&&(E=arguments[0],h=E.cellSize,x=E.margin,w=E.alt,M=E.title),h=h||2,x=typeof x>"u"?h*4:x,w=typeof w=="string"?{text:w}:w||{},w.text=w.text||null,w.id=w.text?w.id||"qrcode-description":null,M=typeof M=="string"?{text:M}:M||{},M.text=M.text||null,M.id=M.text?M.id||"qrcode-title":null;let D=u.getModuleCount()*h+x*2,P,O,B,q,U="",$;for($="l"+h+",0 0,"+h+" -"+h+",0 0,-"+h+"z ",U+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',U+=E.scalable?"":' width="'+D+'px" height="'+D+'px"',U+=' viewBox="0 0 '+D+" "+D+'" ',U+=' preserveAspectRatio="xMinYMin meet"',U+=M.text||w.text?' role="img" aria-labelledby="'+C([M.id,w.id].join(" ").trim())+'"':"",U+=">",U+=M.text?'<title id="'+C(M.id)+'">'+C(M.text)+"</title>":"",U+=w.text?'<description id="'+C(w.id)+'">'+C(w.text)+"</description>":"",U+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',U+='<path d="',B=0;B<u.getModuleCount();B+=1)for(q=B*h+x,P=0;P<u.getModuleCount();P+=1)u.isDark(B,P)&&(O=P*h+x,U+="M"+O+","+q+$);return U+='" stroke="transparent" fill="black"/>',U+="</svg>",U},u.createDataURL=function(h,x){h=h||2,x=typeof x>"u"?h*4:x;let w=u.getModuleCount()*h+x*2,M=x,E=w-x;return Bv(w,w,function(D,P){if(M<=D&&D<E&&M<=P&&P<E){let O=Math.floor((D-M)/h),B=Math.floor((P-M)/h);return u.isDark(B,O)?0:1}else return 1})},u.createImgTag=function(h,x,w){h=h||2,x=typeof x>"u"?h*4:x;let M=u.getModuleCount()*h+x*2,E="";return E+="<img",E+=' src="',E+=u.createDataURL(h,x),E+='"',E+=' width="',E+=M,E+='"',E+=' height="',E+=M,E+='"',w&&(E+=' alt="',E+=C(w),E+='"'),E+="/>",E};let C=function(h){let x="";for(let w=0;w<h.length;w+=1){let M=h.charAt(w);switch(M){case"<":x+="&lt;";break;case">":x+="&gt;";break;case"&":x+="&amp;";break;case'"':x+="&quot;";break;default:x+=M;break}}return x},T=function(h){h=typeof h>"u"?2:h;let w=u.getModuleCount()*1+h*2,M=h,E=w-h,D,P,O,B,q,U={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},$={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},V="";for(D=0;D<w;D+=2){for(O=Math.floor((D-M)/1),B=Math.floor((D+1-M)/1),P=0;P<w;P+=1)q="\u2588",M<=P&&P<E&&M<=D&&D<E&&u.isDark(O,Math.floor((P-M)/1))&&(q=" "),M<=P&&P<E&&M<=D+1&&D+1<E&&u.isDark(B,Math.floor((P-M)/1))?q+=" ":q+="\u2588",V+=h<1&&D+1>=E?$[q]:U[q];V+=`
`}return w%2&&h>0?V.substring(0,V.length-w-1)+Array(w+1).join("\u2580"):V.substring(0,V.length-1)};return u.createASCII=function(h,x){if(h=h||1,h<2)return T(x);h-=1,x=typeof x>"u"?h*2:x;let w=u.getModuleCount()*h+x*2,M=x,E=w-x,D,P,O,B,q=Array(h+1).join("\u2588\u2588"),U=Array(h+1).join("  "),$="",V="";for(D=0;D<w;D+=1){for(O=Math.floor((D-M)/h),V="",P=0;P<w;P+=1)B=1,M<=P&&P<E&&M<=D&&D<E&&u.isDark(O,Math.floor((P-M)/h))&&(B=0),V+=B?q:U;for(O=0;O<h;O+=1)$+=V+`
`}return $.substring(0,$.length-1)},u.renderTo2dContext=function(h,x){x=x||2;let w=u.getModuleCount();for(let M=0;M<w;M++)for(let E=0;E<w;E++)h.fillStyle=u.isDark(M,E)?"black":"white",h.fillRect(E*x,M*x,x,x)},u};rr.stringToBytes=function(i){let t=[];for(let e=0;e<i.length;e+=1){let n=i.charCodeAt(e);t.push(n&255)}return t};rr.createStringToBytes=function(i,t){let e=(function(){let s=Fv(i),r=function(){let l=s.read();if(l==-1)throw"eof";return l},o=0,a={};for(;;){let l=s.read();if(l==-1)break;let c=r(),u=r(),f=r(),d=String.fromCharCode(l<<8|c),g=u<<8|f;a[d]=g,o+=1}if(o!=t)throw o+" != "+t;return a})(),n=63;return function(s){let r=[];for(let o=0;o<s.length;o+=1){let a=s.charCodeAt(o);if(a<128)r.push(a);else{let l=e[s.charAt(o)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(n)}}return r}};var je={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},to={L:1,M:0,Q:3,H:2},Ji={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},Zi=(function(){let i=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,n=21522,s={},r=function(o){let a=0;for(;o!=0;)a+=1,o>>>=1;return a};return s.getBCHTypeInfo=function(o){let a=o<<10;for(;r(a)-r(t)>=0;)a^=t<<r(a)-r(t);return(o<<10|a)^n},s.getBCHTypeNumber=function(o){let a=o<<12;for(;r(a)-r(e)>=0;)a^=e<<r(a)-r(e);return o<<12|a},s.getPatternPosition=function(o){return i[o-1]},s.getMaskFunction=function(o){switch(o){case Ji.PATTERN000:return function(a,l){return(a+l)%2==0};case Ji.PATTERN001:return function(a,l){return a%2==0};case Ji.PATTERN010:return function(a,l){return l%3==0};case Ji.PATTERN011:return function(a,l){return(a+l)%3==0};case Ji.PATTERN100:return function(a,l){return(Math.floor(a/2)+Math.floor(l/3))%2==0};case Ji.PATTERN101:return function(a,l){return a*l%2+a*l%3==0};case Ji.PATTERN110:return function(a,l){return(a*l%2+a*l%3)%2==0};case Ji.PATTERN111:return function(a,l){return(a*l%3+(a+l)%2)%2==0};default:throw"bad maskPattern:"+o}},s.getErrorCorrectPolynomial=function(o){let a=eo([1],0);for(let l=0;l<o;l+=1)a=a.multiply(eo([1,Ki.gexp(l)],0));return a},s.getLengthInBits=function(o,a){if(1<=a&&a<10)switch(o){case je.MODE_NUMBER:return 10;case je.MODE_ALPHA_NUM:return 9;case je.MODE_8BIT_BYTE:return 8;case je.MODE_KANJI:return 8;default:throw"mode:"+o}else if(a<27)switch(o){case je.MODE_NUMBER:return 12;case je.MODE_ALPHA_NUM:return 11;case je.MODE_8BIT_BYTE:return 16;case je.MODE_KANJI:return 10;default:throw"mode:"+o}else if(a<41)switch(o){case je.MODE_NUMBER:return 14;case je.MODE_ALPHA_NUM:return 13;case je.MODE_8BIT_BYTE:return 16;case je.MODE_KANJI:return 12;default:throw"mode:"+o}else throw"type:"+a},s.getLostPoint=function(o){let a=o.getModuleCount(),l=0;for(let f=0;f<a;f+=1)for(let d=0;d<a;d+=1){let g=0,_=o.isDark(f,d);for(let b=-1;b<=1;b+=1)if(!(f+b<0||a<=f+b))for(let p=-1;p<=1;p+=1)d+p<0||a<=d+p||b==0&&p==0||_==o.isDark(f+b,d+p)&&(g+=1);g>5&&(l+=3+g-5)}for(let f=0;f<a-1;f+=1)for(let d=0;d<a-1;d+=1){let g=0;o.isDark(f,d)&&(g+=1),o.isDark(f+1,d)&&(g+=1),o.isDark(f,d+1)&&(g+=1),o.isDark(f+1,d+1)&&(g+=1),(g==0||g==4)&&(l+=3)}for(let f=0;f<a;f+=1)for(let d=0;d<a-6;d+=1)o.isDark(f,d)&&!o.isDark(f,d+1)&&o.isDark(f,d+2)&&o.isDark(f,d+3)&&o.isDark(f,d+4)&&!o.isDark(f,d+5)&&o.isDark(f,d+6)&&(l+=40);for(let f=0;f<a;f+=1)for(let d=0;d<a-6;d+=1)o.isDark(d,f)&&!o.isDark(d+1,f)&&o.isDark(d+2,f)&&o.isDark(d+3,f)&&o.isDark(d+4,f)&&!o.isDark(d+5,f)&&o.isDark(d+6,f)&&(l+=40);let c=0;for(let f=0;f<a;f+=1)for(let d=0;d<a;d+=1)o.isDark(d,f)&&(c+=1);let u=Math.abs(100*c/a/a-50)/5;return l+=u*10,l},s})(),Ki=(function(){let i=new Array(256),t=new Array(256);for(let n=0;n<8;n+=1)i[n]=1<<n;for(let n=8;n<256;n+=1)i[n]=i[n-4]^i[n-5]^i[n-6]^i[n-8];for(let n=0;n<255;n+=1)t[i[n]]=n;let e={};return e.glog=function(n){if(n<1)throw"glog("+n+")";return t[n]},e.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return i[n]},e})(),eo=function(i,t){if(typeof i.length>"u")throw i.length+"/"+t;let e=(function(){let s=0;for(;s<i.length&&i[s]==0;)s+=1;let r=new Array(i.length-s+t);for(let o=0;o<i.length-s;o+=1)r[o]=i[o+s];return r})(),n={};return n.getAt=function(s){return e[s]},n.getLength=function(){return e.length},n.multiply=function(s){let r=new Array(n.getLength()+s.getLength()-1);for(let o=0;o<n.getLength();o+=1)for(let a=0;a<s.getLength();a+=1)r[o+a]^=Ki.gexp(Ki.glog(n.getAt(o))+Ki.glog(s.getAt(a)));return eo(r,0)},n.mod=function(s){if(n.getLength()-s.getLength()<0)return n;let r=Ki.glog(n.getAt(0))-Ki.glog(s.getAt(0)),o=new Array(n.getLength());for(let a=0;a<n.getLength();a+=1)o[a]=n.getAt(a);for(let a=0;a<s.getLength();a+=1)o[a]^=Ki.gexp(Ki.glog(s.getAt(a))+r);return eo(o,0).mod(s)},n},bf=(function(){let i=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(s,r){let o={};return o.totalCount=s,o.dataCount=r,o},e={},n=function(s,r){switch(r){case to.L:return i[(s-1)*4+0];case to.M:return i[(s-1)*4+1];case to.Q:return i[(s-1)*4+2];case to.H:return i[(s-1)*4+3];default:return}};return e.getRSBlocks=function(s,r){let o=n(s,r);if(typeof o>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let a=o.length/3,l=[];for(let c=0;c<a;c+=1){let u=o[c*3+0],f=o[c*3+1],d=o[c*3+2];for(let g=0;g<u;g+=1)l.push(t(f,d))}return l},e})(),Mf=function(){let i=[],t=0,e={};return e.getBuffer=function(){return i},e.getAt=function(n){let s=Math.floor(n/8);return(i[s]>>>7-n%8&1)==1},e.put=function(n,s){for(let r=0;r<s;r+=1)e.putBit((n>>>s-r-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(n){let s=Math.floor(t/8);i.length<=s&&i.push(0),n&&(i[s]|=128>>>t%8),t+=1},e},Pv=function(i){let t=je.MODE_NUMBER,e=i,n={};n.getMode=function(){return t},n.getLength=function(o){return e.length},n.write=function(o){let a=e,l=0;for(;l+2<a.length;)o.put(s(a.substring(l,l+3)),10),l+=3;l<a.length&&(a.length-l==1?o.put(s(a.substring(l,l+1)),4):a.length-l==2&&o.put(s(a.substring(l,l+2)),7))};let s=function(o){let a=0;for(let l=0;l<o.length;l+=1)a=a*10+r(o.charAt(l));return a},r=function(o){if("0"<=o&&o<="9")return o.charCodeAt(0)-48;throw"illegal char :"+o};return n},Lv=function(i){let t=je.MODE_ALPHA_NUM,e=i,n={};n.getMode=function(){return t},n.getLength=function(r){return e.length},n.write=function(r){let o=e,a=0;for(;a+1<o.length;)r.put(s(o.charAt(a))*45+s(o.charAt(a+1)),11),a+=2;a<o.length&&r.put(s(o.charAt(a)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return n},Dv=function(i){let t=je.MODE_8BIT_BYTE,e=i,n=rr.stringToBytes(i),s={};return s.getMode=function(){return t},s.getLength=function(r){return n.length},s.write=function(r){for(let o=0;o<n.length;o+=1)r.put(n[o],8)},s},Nv=function(i){let t=je.MODE_KANJI,e=i,n=rr.stringToBytes;(function(o,a){let l=n(o);if(l.length!=2||(l[0]<<8|l[1])!=a)throw"sjis not supported."})("\u53CB",38726);let s=n(i),r={};return r.getMode=function(){return t},r.getLength=function(o){return~~(s.length/2)},r.write=function(o){let a=s,l=0;for(;l+1<a.length;){let c=(255&a[l])<<8|255&a[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),o.put(c,13),l+=2}if(l<a.length)throw"illegal char at "+(l+1)},r},Sf=function(){let i=[],t={};return t.writeByte=function(e){i.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,n,s){n=n||0,s=s||e.length;for(let r=0;r<s;r+=1)t.writeByte(e[r+n])},t.writeString=function(e){for(let n=0;n<e.length;n+=1)t.writeByte(e.charCodeAt(n))},t.toByteArray=function(){return i},t.toString=function(){let e="";e+="[";for(let n=0;n<i.length;n+=1)n>0&&(e+=","),e+=i[n];return e+="]",e},t},Uv=function(){let i=0,t=0,e=0,n="",s={},r=function(a){n+=String.fromCharCode(o(a&63))},o=function(a){if(a<0)throw"n:"+a;if(a<26)return 65+a;if(a<52)return 97+(a-26);if(a<62)return 48+(a-52);if(a==62)return 43;if(a==63)return 47;throw"n:"+a};return s.writeByte=function(a){for(i=i<<8|a&255,t+=8,e+=1;t>=6;)r(i>>>t-6),t-=6},s.flush=function(){if(t>0&&(r(i<<6-t),i=0,t=0),e%3!=0){let a=3-e%3;for(let l=0;l<a;l+=1)n+="="}},s.toString=function(){return n},s},Fv=function(i){let t=i,e=0,n=0,s=0,r={};r.read=function(){for(;s<8;){if(e>=t.length){if(s==0)return-1;throw"unexpected end of file./"+s}let l=t.charAt(e);if(e+=1,l=="=")return s=0,-1;if(l.match(/^\s$/))continue;n=n<<6|o(l.charCodeAt(0)),s+=6}let a=n>>>s-8&255;return s-=8,a};let o=function(a){if(65<=a&&a<=90)return a-65;if(97<=a&&a<=122)return a-97+26;if(48<=a&&a<=57)return a-48+52;if(a==43)return 62;if(a==47)return 63;throw"c:"+a};return r},Ov=function(i,t){let e=i,n=t,s=new Array(i*t),r={};r.setPixel=function(c,u,f){s[u*e+c]=f},r.write=function(c){c.writeString("GIF87a"),c.writeShort(e),c.writeShort(n),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(e),c.writeShort(n),c.writeByte(0);let u=2,f=a(u);c.writeByte(u);let d=0;for(;f.length-d>255;)c.writeByte(255),c.writeBytes(f,d,255),d+=255;c.writeByte(f.length-d),c.writeBytes(f,d,f.length-d),c.writeByte(0),c.writeString(";")};let o=function(c){let u=c,f=0,d=0,g={};return g.write=function(_,b){if(_>>>b)throw"length over";for(;f+b>=8;)u.writeByte(255&(_<<f|d)),b-=8-f,_>>>=8-f,d=0,f=0;d=_<<f|d,f=f+b},g.flush=function(){f>0&&u.writeByte(d)},g},a=function(c){let u=1<<c,f=(1<<c)+1,d=c+1,g=l();for(let S=0;S<u;S+=1)g.add(String.fromCharCode(S));g.add(String.fromCharCode(u)),g.add(String.fromCharCode(f));let _=Sf(),b=o(_);b.write(u,d);let p=0,m=String.fromCharCode(s[p]);for(p+=1;p<s.length;){let S=String.fromCharCode(s[p]);p+=1,g.contains(m+S)?m=m+S:(b.write(g.indexOf(m),d),g.size()<4095&&(g.size()==1<<d&&(d+=1),g.add(m+S)),m=S)}return b.write(g.indexOf(m),d),b.write(f,d),b.flush(),_.toByteArray()},l=function(){let c={},u=0,f={};return f.add=function(d){if(f.contains(d))throw"dup key:"+d;c[d]=u,u+=1},f.size=function(){return u},f.indexOf=function(d){return c[d]},f.contains=function(d){return typeof c[d]<"u"},f};return r},Bv=function(i,t,e){let n=Ov(i,t);for(let a=0;a<t;a+=1)for(let l=0;l<i;l+=1)n.setPixel(l,a,e(l,a));let s=Sf();n.write(s);let r=Uv(),o=s.toByteArray();for(let a=0;a<o.length;a+=1)r.writeByte(o[a]);return r.flush(),"data:image/gif;base64,"+r},wf=rr,bS=rr.stringToBytes;var cn={have:{QR0_open:"py",QR1_open:"py",QR2_open:"py",QR3_open:"py"},room:{H:{nodes:[[.05,-2.4,1.5],[.05,-.6,1.5],[.05,1,1.5],[.05,2.35,1.5]],rect:[-.62,.55,-2.85,2.65],pts:{nine:[.2,3.4,1.1,.5],pegs:[-1.35,-.55,1.45,1],boxes:[1.35,-.9,1.62,.68],cbook:[1.09,-.55,.98,.24],lift:[1.35,2.35,1.28,.42],clock:[-1.15,1.55,1.4,.5],gmirror:[-1.35,2.55,1.75,.35],garden:[0,-3.4,1.2,.55],vase:[1.13,-1.62,1.1,.22]},objs:["c2cts","c2gck","c2gtb","c2cbk"]},R:{nodes:[[-.35,-.35,1.45],[-1.15,.55,1.45],[.75,.45,1.45],[.55,-1.25,1.45]],rect:[-1.45,1,-1.45,.95],pts:{pics:[-.2,-2.2,1.62,1],mirror:[-.35,2.2,1.98,.55],pulls:[2.6,-1.22,1.52,.5],letters:[-2,-1.3,.95,.45],projector:[-1.55,1.35,.95,.35],door:[1.92,-2.2,1.1,.55],fire:[-.35,2,.4,.5],mclock:[-.35,2.03,1.3,.2],bed:[1.55,.62,.7,.7],window:[-2.6,.2,1.5,.8],chair:[-2.02,.22,.6,.4],frame:[2.28,-.42,.82,.18],horse:[-.93,2.03,1.32,.15]},objs:["c2bed","c2chr","c2prj","c2dsk","c2nst","c2mtl","c2chd"],holes:[[.3,9,-.22,9]]},L:{nodes:[[0,0,1.45],[-.95,.25,1.45],[.95,-.25,1.45]],rect:[-1.15,1.15,-.95,.7],pts:{keys:[-1.95,.15,1.62,.62],tape:[-.35,1.3,1.15,.38],vcr:[.28,1.3,1,.22],book:[.62,1.25,.96,.25],bells:[1.95,.1,1.78,.62],lift:[1.95,-1.08,1.28,.42],holes:[-.75,-1.7,1.62,.55],door:[1.15,-1.7,1.1,.5],phone:[1.55,1.7,1.62,.28],wallclock:[.55,1.7,2.12,.2],tea:[-.95,1.28,.98,.13],hatch:[-.35,1.7,1.95,.4],stool:[.15,.45,.4,.3]},objs:["c2tv","c2cgl","c2dk2","c2stl","c2bin"]},D:{nodes:[[2.05,-1.7,1.5],[2.05,.55,1.5],[.1,-2.25,1.5],[-1.95,-1.5,1.5],[-1.95,.9,1.5]],rect:[-2.1,2.15,-2.35,1.3],pts:{table:[0,0,1.1,1],bird:[0,2.5,1.65,.35],safe:[1.25,-2.7,1.55,.38],wine:[2.66,-1.6,.85,.4],windows:[-2.9,1.1,1.5,.6],windows2:[-2.9,-1.1,1.5,.6],door:[2.9,.2,1.1,.5],cab:[-1.65,2.4,.8,.5]},objs:["c2tbl","c2set","c2chs","c2cdl","c2sdb","c2cab","c2chd2","c2brd"],holes:[[-1.5,1.5,-2,9]]}},pics:[{p:[-1.44,-2.178,1.62],w:.4,h:.5,rz:3.141592653589793},{p:[-.82,-2.178,1.62],w:.4,h:.5,rz:3.141592653589793},{p:[-.2,-2.178,1.62],w:.4,h:.5,rz:3.141592653589793},{p:[.42,-2.178,1.62],w:.4,h:.5,rz:3.141592653589793},{p:[1.04,-2.178,1.62],w:.4,h:.5,rz:3.141592653589793}],c2_keys:{"0":[.1068,.1446],"1":[.2641,.1446],"2":[.4214,.1446],"3":[.5786,.1446],"4":[.7359,.1446],"5":[.8932,.1446],"6":[.1076,.3442],"7":[.2646,.3442],"8":[.4215,.3442],"9":[.5785,.3442],"10":[.7354,.3442],"11":[.8924,.3442],"12":[.1085,.5428],"13":[.2651,.5428],"14":[.4217,.5428],"15":[.5783,.5428],"16":[.7349,.5428],"17":[.8915,.5428],"18":[.1094,.7407],"19":[.2656,.7407],"20":[.4219,.7407],"21":[.5781,.7407],"22":[.7344,.7407],"23":[.8906,.7407]},c2_wall:{"0a":[.8193,.3343],"0b":[.9416,.6411],"1a":[.6289,.3343],"1b":[.7514,.6411],"2a":[.4386,.3343],"2b":[.5613,.6411],"3a":[.2483,.3343],"3b":[.3712,.6411],"4a":[.0579,.3343],"4b":[.1811,.6411]},c2_cup:{cans:[.3135,.9139],box:[.6333,.8128],music:[.3103,.3732]},c2_boxes:{"31":[.1107,.1951],"32":[.3053,.1951],"33":[.5,.1951],"34":[.6947,.1951],"35":[.8893,.1951],"36":[.1107,.4782],"37":[.3053,.4782],"38":[.5,.4782],"39":[.6947,.4782],"40":[.8893,.4782],"41":[.1107,.7614],"42":[.3053,.7614],"43":[.5,.7614],"44":[.6947,.7614],"45":[.8893,.7614]},c2_boxopen:{film:[.4382,.685],card:[.6085,.5916]},c2_table:{"1":[.5,.7502],"2":[.3458,.6887],"3":[.3458,.5002],"4":[.3458,.3118],"5":[.5,.2503],"6":[.6542,.3118],"7":[.6542,.5002],"8":[.6542,.6887]},c2_safe:{"1":[.3381,.3609],"2":[.5,.3609],"3":[.6619,.3609],"4":[.338,.5277],"5":[.5,.5277],"6":[.662,.5277],"7":[.3379,.6947],"8":[.5,.6947],"9":[.6621,.6947],led:[.5,.1958]},c2_pulls:{"0":[.1712,.6985],"1":[.3356,.6985],"2":[.5,.6985],"3":[.6644,.6985],"4":[.8288,.6985]},c2_bells:{"0":[.1408,.4202],"1":[.3204,.4202],"2":[.5,.4202],"3":[.6796,.4202],"4":[.8592,.4202],l0:[.162,.618],l1:[.331,.618],l2:[.5,.618],l3:[.669,.618],l4:[.838,.618]}};var G=(i,t=document)=>t.querySelector(i),We=i=>{let t=document.createElement("template");return t.innerHTML=i.trim(),t.content.firstChild},se=i=>new Promise(t=>setTimeout(t,i)),Ln=G("#app"),Ss=new URLSearchParams(location.search),hr=Ss.has("local"),_e=Ss.has("fast"),it={room:"",role:"",with:""},rt=ro(),hn={},mt,Se="",Ie=null,ae=null,Dn=!1,Xe=!1;function ro(){return{epoch:0,flags:{},seen:{},papers:[],hints:{},got:{},calls:{},txt:{},drop:{},played:{}}}var wt=i=>!!rt.flags[i],Dt=()=>it.role==="screen",oo=()=>!Dt()&&!!it.with&&Yn("s."+it.with),Wh="off",Bh=!1,Qi=i=>{Wh=i,Bh=oo(),pf(Bh?"off":i)};setInterval(()=>{Xe&&!Dt()&&oo()!==Bh&&!document.querySelector("#film")&&Qi(Wh)},1e3);var Qe={},Tf={below:"inside",above:"the lodge"},kh=()=>Array.from({length:4},()=>"ABCDEFGHJKMNPQRSTUVWXYZ"[Math.random()*23|0]).join(""),Nn=Ss.get("sid")||"";if(!Nn)try{Nn=localStorage.crown_sid||=kh()}catch{Nn=kh()}var Cl=(()=>{try{return localStorage.crown_sname||""}catch{return""}})(),Zn={},Nl=i=>(Zn[i]?.nm||"Big screen")+(di().filter(t=>(Zn[t]?.nm||"")===(Zn[i]?.nm||"")).length>1?" "+i:""),Gf=()=>({ready:!1,cast:0,sent:null,tray:null,ret:0,pics:null,slots:null,seats:null,pull:null,man:null,hold:0,heard:0,q:-1,slips:0}),Ct=Gf(),Af={sent:"above",seats:"above",man:"above",q:"above",slips:"above",tray:"below",ret:"below",pics:"below",slots:"below",pull:"below",hold:"below",heard:"below"},pi=i=>it.role===Af[i]?Ct[i]:((Dt()?Qe[Af[i]]:hn.v)||{})[i],zv=(i=Date.now())=>(gf*60+(rt.flags.begin?Math.max(0,(i-rt.flags.begin)/1e3):0))*1e3,Xh=(i,t)=>{let e=zv(i)/1e3|0,n=s=>String(s).padStart(2,"0");return n((e/3600|0)%24)+":"+n((e/60|0)%60)+(t?":"+n(e%60):"")};var Vf=()=>`crown_v2_${it.room}_${it.role}`,ue=()=>{try{localStorage.setItem(Vf(),JSON.stringify(rt)),localStorage.setItem("crown_me2",JSON.stringify(it))}catch{}},Il=["begin","key","mirror","tape","reel","table","bells","ring","bluff","out"],Wf=()=>{if(wt("out"))return"out";for(let i=Il.length-2;i>0;i--)if(wt(Il[i]))return Il[i];return"dark"};function Kn(i,t=!0){rt.flags[i]||(rt.flags[i]=Date.now(),ue(),t&&ie(!0),Tp(i))}function ts(i,t=""){let e=We(`<div class="toast ${t}" role="status"><span></span></div>`);e.firstChild.textContent=i,G("#toasts").append(e),setTimeout(()=>{e.classList.add("bye"),setTimeout(()=>e.remove(),400)},4600)}var Ef;function Nt(i,t="",e=5200){let n=G("#caption");if(clearTimeout(Ef),n.innerHTML="",!i){n.classList.remove("on");return}if(t){let s=document.createElement("b");s.textContent=t,n.append(s)}n.append(document.createTextNode(i)),n.classList.add("on"),Ef=setTimeout(()=>n.classList.remove("on"),e)}function zl(){let i=G("#link");if(!i)return;let t=Yn();i.className=t?"on":"",i.lastChild.textContent=t?"Together":cf()?"Waiting for the other phone":"Connecting"}setInterval(zl,1500);var ji=document,Pl=()=>ji.fullscreenElement||ji.webkitFullscreenElement,Hv=()=>ji.fullscreenEnabled||ji.webkitFullscreenEnabled,Ul=()=>navigator.standalone||matchMedia("(display-mode:fullscreen),(display-mode:standalone)").matches,Gv=matchMedia("(pointer:coarse)").matches,Xf=/iPhone|iPod/.test(navigator.userAgent),Vv=window!==window.top;async function qf(i=!0){try{let t=ji.documentElement;return i?(Pl()||Ul()||await(t.requestFullscreen?t.requestFullscreen({navigationUI:"hide"}):t.webkitRequestFullscreen()),!0):(await(ji.exitFullscreen||ji.webkitExitFullscreen).call(ji),!0)}catch{return!1}}var $f='<ol class="how"><li>Tap the Share button in Safari.</li><li>Choose <b>Add to Home Screen</b>.</li><li>Open The Crown from its new icon, and type the same room code.</li></ol>';function Yf(){gl(),sr(),Xe=!1;try{sessionStorage.setItem("crown_home","1")}catch{}location.href=location.pathname+(hr?"?local":"")}async function Jf(){let i=rt.epoch+1;rt=ro(),rt.epoch=i,Object.assign(Ct,Gf()),ue(),ie(!0),await se(500),location.reload()}function Wv(){yn("list menu",`<header>${jn}<h2>Menu</h2></header><div class="body rows">${Hv()&&!Ul()?`<button data-k="full">${Pl()?"Leave full screen":"Full screen"}<small>${Pl()?"Bring the browser bars back":"Hide the browser bars"}</small></button>`:Xf&&!Ul()?'<button data-k="ios">Hide the browser bars<small>How to do it on an iPhone</small></button>':""}${Yn("screen")?'<button data-k="scr">Big screens<small>Choose what each one shows</small></button>':""}<button data-k="home">Go to the start screen<small>Your place is kept under the code ${it.room}</small></button><button data-k="again">Start this game again<small>Clears it on both phones</small></button><a class="prv" href="https://prxcess.com/privacy/#escape-details" target="_blank" rel="noopener">Privacy</a></div>`),G("#sheet .rows").onclick=async i=>{let t=i.target.closest("button");if(!t)return;let e=t.dataset.k;bt.tap(),e==="full"?(await qf(!Pl()),un()):e==="ios"?G("#sheet .body").innerHTML=$f:e==="scr"?lp():e==="home"?Yf():t.dataset.s?Jf():(t.dataset.s=1,t.firstChild.textContent="Tap again to clear it on both phones")}}var Zf=(i,t)=>{let e=location.origin+location.pathname+"?room="+i;(navigator.clipboard?navigator.clipboard.writeText(e):Promise.reject()).then(()=>{t.textContent="Link copied"},()=>{t.textContent=e})};function Kf(){let i=(()=>{try{return JSON.parse(localStorage.getItem("crown_me2"))}catch{}})(),t=()=>Array.from({length:4},()=>"ABCDEFGHJKMNPQRSTUVWXYZ"[Math.random()*23|0]).join(""),e=(Ss.get("room")||i?.room||t()).toUpperCase().slice(0,8),n=o=>{let a=null;for(let l of["below","above"])try{let c=JSON.parse(localStorage.getItem("crown_v2_"+o+"_"+l));c?.flags?.begin&&(a={r:l,out:!!c.flags.out,at:c.flags.begin})}catch{}return a};Ln.innerHTML=`<main id="lobby"><video id="bgv" muted playsinline loop autoplay poster="img/lobby.webp" src="img/c2club.mp4"></video><div class="veil"></div><div class="lob"><h1>The Crown</h1><p class="sub">Chapter two: The Halcyon</p>
 <div class="pick"><button data-r="below"><img src="img/r_below.webp" alt=""><span><b>Go in</b>The garden door, the corridor, and Room 9.</span></button><button data-r="above"><img src="img/r_above.webp" alt=""><span><b>Keep the lodge</b>The night porter's keys, tapes, bells and telephone.</span></button><button data-r="screen" class="scr"><img src="img/lobby.webp" alt=""><span><b>Big screen</b>Optional, for a PC or TV. Have one each if you are apart.</span></button></div>
 <div class="codes"><label class="room">Your room code<input id="room" maxlength="8" autocomplete="off" autocapitalize="characters" spellcheck="false" value="${e.replace(/[^A-Z0-9]/g,"")}"></label><div class="saved" hidden><span></span><button type="button" id="fresh">New game</button></div></div><label class="room" id="snl" hidden>Name this screen<input id="snm" maxlength="18" autocomplete="off" placeholder="Living room"></label><button class="go" id="go" disabled>Choose a side</button><p class="fine">Two people, two phones, an hour or more. Type the same code on both. Sit together, or call each other, and don't look at each other's phone unless you mean to. Sound on, and iPhones off silent. <button class="lnk" id="inv">Copy a link for your friend</button>${Xf&&!Ul()?' <button class="lnk" id="ios">Hide the browser bars</button>':""}</p><p class="fine"><a class="lnk" id="chap" href="../${hr?"?local":""}">Not played chapter one yet? Start there</a></p><p class="fine"><a class="lnk" id="chap3" href="../three/${hr?"?local":""}">Finished this one? Go to chapter three</a></p><p class="fine"><a class="lnk" href="../../">More escape rooms</a></p></div></main>`;let s=Ss.get("role")||n(e)?.r||"",r=()=>{Ln.querySelectorAll("[data-r]").forEach(c=>c.setAttribute("aria-pressed",c.dataset.r===s)),G("#snl").hidden=s!=="screen";let o=G("#go");o.disabled=!s||G("#room").value.length<3,o.textContent={below:"Go in",above:"Keep the lodge",screen:"Open the big screen"}[s]||"Choose a side";let a=n(G("#room").value),l=G(".saved");l.hidden=!a,a&&(G("span",l).textContent=a.out?"You two finished this one.":`You have a game going with this code. You ${a.r==="below"?"went in":"kept the lodge"}.`)};Ln.querySelectorAll("[data-r]").forEach(o=>o.onclick=()=>{s=o.dataset.r,Ch(),bt.tap(),r()}),G("#room").oninput=o=>{o.target.value=o.target.value.toUpperCase().replace(/[^A-Z0-9]/g,""),r()},G("#fresh").onclick=()=>{G("#room").value=t(),bt.tap(),r()},G("#ios")&&(G("#ios").onclick=()=>{G("#lobby").append(We(`<div class="howto"><div><h2>Hide the browser bars</h2>${$f}<button class="go">Got it</button></div></div>`)),G(".howto .go").onclick=()=>G(".howto").remove()}),G("#snm").value=Cl,G("#snm").oninput=o=>{Cl=o.target.value.replace(/[<>&]/g,"").trim();try{localStorage.crown_sname=Cl}catch{}},G("#inv").onclick=()=>Zf(G("#room").value,G("#inv")),G("#go").onclick=()=>{(Gv||s==="screen")&&!Vv&&!_e&&qf(),Ch(),bt.lever(),it.role=s,it.room=G("#room").value,it.with=Ss.get("with")||(i?.room===it.room?i.with:"")||"",Xv()},r()}var jf=()=>({y:+mt.yaw.toFixed(3),p:+mt.pit.toFixed(3),z:+mt.zoom.toFixed(2),at:[+mt.pos.x.toFixed(2),+mt.pos.y.toFixed(2)],n:Se,s:ae?.cls||"",kz:ae?.kz?.(),tv:ae?.tv?.(),cd:ae?.cls==="safe"?Ms:"",d:Ie?.show||""});function Qf(){lf(it.room+"/2",Dt()?"s."+Nn:it.role,()=>({e:rt.epoch,f:Object.keys(rt.flags),v:{...Ct,with:it.with,nm:Dt()?Cl||"Big screen":void 0,vw:mt&&Se&&!Dt()?jf():0}}),{msg:qv,own:i=>Ll(i)},hr)}function Xv(){rt=ro();try{let i=JSON.parse(localStorage.getItem(Vf()));i&&i.flags&&(rt=Object.assign(ro(),i))}catch{}if(ue(),Qf(),wt("begin"))return np();if(Dt())return tp();Ct.ready=!0,ie(!0),Ln.innerHTML=`<main id="waitr"><img src="img/r_${it.role}.webp" alt=""><div class="veil"></div><div class="lob"><h2>${it.role==="below"?"You are going in":"You are keeping the lodge"}</h2><p class="big">${it.room}</p><div id="wscr" hidden></div><p id="wt">Waiting for the other phone. Enter this code and choose ${it.role==="below"?"Keep the lodge":"Go in"}.</p><button class="go" id="begin" hidden>We're both ready</button><button class="quiet" id="inv">Copy a link for your friend</button><button class="quiet" id="back">Change side</button></div></main>`,G("#inv").onclick=()=>Zf(it.room,G("#inv")),G("#back").onclick=()=>{Ct.ready=!1,ie(!0),gl(),Kf()},G("#begin").onclick=()=>Kn("begin"),ao()}function tp(){let i=location.origin+location.pathname+"?room="+it.room+"&with="+Nn,t=wf(0,"M");t.addData(i),t.make(),Ln.innerHTML=`<main id="waits"><video muted playsinline loop autoplay poster="img/lobby.webp" src="img/c2club.mp4"></video><div class="veil"></div><div class="wide"><div><h1>The Crown</h1><p class="sub">Chapter two: The Halcyon</p><ol><li>Point your phone at this code. Both phones, if you are in the same room.</li><li>One of you goes in. One of you keeps the lodge.</li><li>Playing over a call? Your friend opens the big screen on their own computer, with the same room code, and points their phone at that one.</li><li>Dim the room, and turn this up. Use headphones if you are on a call.</li></ol><div class="who"><span data-w="below"><i></i>In</span><span data-w="above"><i></i>Lodge</span></div></div><div class="qr">${t.createSvgTag({cellSize:8,margin:2,scalable:!0})}<p>${it.room}</p></div></div></main>`,G("#waits .who").insertAdjacentHTML("beforeend",'<span class="os"></span>')}setInterval(()=>document.querySelectorAll("#waits [data-w]").forEach(i=>i.classList.toggle("on",Yn(i.dataset.w))),700);setInterval(()=>{let i=G("#waits .os");if(!i)return;let t=di().length;i.textContent=t?`${t} other big screen${t>1?"s":""}`:"",i.classList.toggle("on",t>0)},900);function ao(){if(!G("#begin"))return;let i=Yn()&&hn.v?.ready,t=ly();G("#begin").hidden=!i||t,G("#wt").textContent=i?t?"The other phone is here.":"The other phone is here. Lights down, sound on.":Yn()&&hn.same?"The other phone picked the same side. One of you needs to change.":`Waiting for the other phone. Enter this code and choose ${it.role==="below"?"Keep the lodge":"Go in"}.`}setInterval(ao,700);function Ll(i){if(!(i.e<rt.epoch)){if(i.e>rt.epoch&&(rt=ro(),rt.epoch=i.e,ue(),Xe)){location.reload();return}for(let t of Il)i.f?.includes(t)&&!rt.flags[t]&&(Xe||t==="begin"?(rt.flags[t]=Date.now(),ue(),Tp(t)):rt.flags[t]=Date.now());ue()}}var Rf=0;function qv(i,t,e){if(t&&Dt()){if(e&&i.id<Jr){Nn=kh();try{localStorage.crown_sid=Nn}catch{}Qf(),G("#waits")&&tp()}return}let n=i.r.startsWith("s.")&&i.r.slice(2);if(n){let r=!Zn[n];if(Zn[n]=i.v||{},it.with==="any"&&(it.with=n),i.e>=rt.epoch&&Ll(i),Dt()){Xe&&co();return}n===it.with&&(Hl=i.v||{}),r&&ay(n);return}if(Dt()){Qe[i.r]=i.v||{},i.e>=rt.epoch&&Ll(i),Xe&&co();return}if(t){e&&i.v?.ready!==void 0&&(hn.same=!0,G("#waitr")?ao():Date.now()-Rf>2e4&&Xe&&(Rf=Date.now(),ts("Your side is open on another phone or tab. Close the one you are not using.","bad")));return}let s=hn.v||{};hn={...i,same:!1},i.e>=rt.epoch?Ll(i):ie(),ao(),zl(),gy(s,i.v||{})}var Hl={};function $v(){let i=ti||Math.min(screen.width,screen.height)<700?"_s":"",t=it.role==="above"?"QL0":"QH0";fetch(`img/${t}.bin`).catch(()=>{});for(let e of["px","nx","py","ny","pz","nz"])fetch(`img/${t}_${e}${i}.webp`).catch(()=>{})}var Yv={open:[["c2club",1200,"o1",700],["",0,"o2",900],["c2hall",500,"o3",900],["c2lodge",500,"o4",900],["c2door",400,"o5",900],["c2nine",400,"o6",1e3]],end:[["c2end",800,"e1",600],["",0,"e2",1200],["c2go",800,"e3",1200]]},Jv={c2club:"rain",c2hall:"hall",c2lodge:"lodge",c2door:"hall",c2nine:"room9",c2end:"rain",c2go:"rain"};async function Gl(i,t="open"){if(!Dt()&&t==="open"&&$v(),oo()&&!i){Ln.innerHTML='<main id="waitr"><div class="lob"><h2>Look at the big screen</h2><p>Your phone wakes up when the film ends.</p><button class="quiet" id="skp">Skip ahead</button></div></main>';let p=Date.now(),m=t==="open"?2:4;return Promise.race([new Promise(S=>G("#skp").onclick=S),(async()=>{for(;Date.now()-p<9e4;)if(await se(150),Hl.film>=m||Date.now()-p>6e3&&!Yn("screen"))return})()])}let e=Yv[t],n=[...new Set(e.map(p=>p[0]).filter(Boolean))];vl(e.map(p=>p[2]));let s=i?G("#reel"):Ln;cu(),s.innerHTML='<div id="film"><div class="grain"></div><div class="ttl" id="t1"></div><p class="subs" id="sb" aria-live="polite"></p><button class="quiet skip">Skip</button></div>';let r=G("#film",s),o=new po(r,n),a=G("#t1",s),l=G("#sb",s),c,u=!1,f=new Promise(p=>c=()=>{u=!0,p()});G(".skip",s).onclick=c;let d=p=>{u||(o.show(p),Qi(Jv[p]))},g=async(p,m)=>{if(u)return;let S=lo(p).match(/[^.]+\.(?:\s|$)/g)||[lo(p)],I=S.join("").length;(async()=>{for(let R of S){if(u)return;l.textContent=R.trim(),l.classList.add("on"),await se(ys[p]*1e3*R.length/I)}l.classList.remove("on")})(),await Promise.race([Promise.all([Zr(p,{phone:!1,secs:ys[p]}),se(ys[p]*1e3)]),f]),u||await Promise.race([se(m),f])};(async()=>{for(let[p,m,S,I]of e){if(u)return;p&&d(p),await Promise.race([se(m),f]),await g(S,I)}u||(r.classList.add("black"),await se(900),!u&&(Qi("off"),t==="open"&&(bt.sting(),await se(300),a.innerHTML="<h1>The Halcyon</h1>",a.classList.add("on"),await se(3400)),c()))})();let _=0,b=!i&&!Dt()?setInterval(()=>{oo()&&!u&&(_=1,c())},300):0;if(await f,clearInterval(b),o.stop(),sr(),Qi("off"),_)return Gl(!1,t)}var zh={c2mir:{t:"Behind the mirror",ms:5e3,snd:"door"},c2reel:{t:"The film, put back together",ms:24e3,snd:"reel"},c2clk:{t:"Behind the long clock",ms:5e3,snd:"door"}};async function no(i){cr(),rt.played[i]=1,ue();let t=zh[i],e=We(`<div id="clip" class="${i==="c2reel"?"old":""}"><video src="img/${i}.mp4" muted playsinline autoplay preload="auto"></video><div class="grain"></div><button class="quiet skip">Skip</button></div>`),n=G("video",e);G("#game").append(e);let s=mt&&!mt.off&&(Dt()||ti);s&&(mt.off=!0),oo()||bt[t.snd](),n.play().catch(()=>{}),await Promise.race([new Promise(r=>{n.onended=r,n.onerror=()=>setTimeout(r,900),G(".skip",e).onclick=r}),se(_e?700:t.ms+2500)]),i==="c2reel"&&bt.reelOff(),s&&(mt.off=!1,mt.lt=0),e.classList.add("bye"),setTimeout(()=>{mi(n),e.remove(),Wl()},450)}var Cf=()=>it.role==="above"?"L":"H",Zv={H:["nine","pegs","boxes","cbook","lift","clock"],R:["pics","mirror","pulls","letters","projector","door"],L:["keys","tape","vcr","book","bells","lift","holes","door","phone"],D:["table","safe","door"]},If={H:{garden:["The garden door. Somebody is standing on the other side of it, smoking."],gmirror:["You look like somebody who should not be here."],vase:["Lilies, three days past their best."]},R:{fire:["Laid and lit for somebody. Not for you."],mclock:["A mantel clock. It is right, which is more than can be said for the one in the corridor."],bed:["Better not. The whole house would hear it."],window:["The garden, and the back of the palace beyond it. Across the lane, a long lens could see straight in."],chair:["A dent in the cushion, still warm."],frame:["A wedding photograph, turned to face the wall."],horse:["A little china horse. It has lost an ear."]},L:{wallclock:["It keeps good time. Everything else in here is late."],tea:["Still hot. Milk, three sugars."],hatch:["Frosted glass. Nobody is behind it. Probably."],stool:["Pym has sat here for forty years, and the stool looks it."]},D:{bird:["A gilt kingfisher on a plinth. The halcyon, who keeps the storms away."],wine:["Two bottles of something good, and one of something better."],windows:["Rain, and the garden."],windows2:["Rain, and the garden, and one lit cigarette."],cab:["Silver, counted every night. Somebody has put a fork back the wrong way round."]}},Kv={H:1.9,R:1.9,L:1.9,D:1.8},jv={pegs:2.4,pics:3.2,boxes:2.3,garden:3.2,window:2.8,windows:3,windows2:3,wallclock:2.6,bird:3.4,table:3,fire:2.6,mirror:2.6,mclock:2.4,horse:2.4,bed:2.6,hatch:2.4,keys:2.2,bells:2.3},Qv=i=>cn.room[Se].pts[i];var ty=(i,t,e)=>({x:i,y:t,z:e,length:()=>Math.hypot(i,t,e)}),ey='<button id="tel"><svg viewBox="0 0 24 24"><path d="M7 2h10a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM10.500 18.500h3"/></svg><span>Phone</span><em hidden></em></button><button id="mail"><svg viewBox="0 0 24 24"><path d="M3 6h18v13H3zM3 7l9 7 9-7"/></svg><span>Post</span><em hidden></em></button><button id="papers"><svg viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6zM15 3v5h4M9 12h7M9 16h7"/></svg><span>Notebook</span></button><button id="hint"><svg viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg><span>Hint</span></button>';function ep(){mt=new dl(G("#view"),cn.have),mt.alts={open:""},mt.auto=Dt(),mt.foot=()=>bt.foot("C"),window.__view=mt}async function np(){if(Xe)return;if(Xe=!0,!rt.seen.film&&!_e&&!wt("key")&&(Dt()&&(Ct.film=1,ie(!0)),await Gl(),rt.seen.film=1,ue()),Dt()&&(Ct.film=2,ie(!0)),Dt())return yy();Ln.innerHTML=`<div id="game"><div id="view"></div><div id="spots"></div><div class="vig"></div><div id="stick" aria-label="Walk"><i></i></div><div id="still" hidden></div><div id="hud"><div id="link"><i></i><span></span></div><span class="hr"><button id="cast" hidden></button><button id="snd" aria-label="Sound"></button><button id="menu" aria-label="Menu"><svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button></span></div><div id="caption" role="status" aria-live="polite"></div><nav id="bar">${ey}</nav><div id="sheet" hidden></div></div>`,ep(),mt.moved=()=>{mt.bob>1.5&&G("#tip")?.classList.add("bye")},mt.tap=rp,cy(),rt.pics&&(Ct.pics=rt.pics),rt.seats&&(Ct.seats=rt.seats),G("#mail").onclick=()=>so(),G("#papers").onclick=()=>Ep(),G("#cast").onclick=ry,ho(),G("#tel").onclick=()=>Xl(),G("#hint").onclick=Ip,G("#menu").onclick=()=>Wv();let i=G("#snd"),t=()=>{i.innerHTML=`<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z${xl()?"M17 9l5 6M22 9l-5 6":"M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"}"/></svg>`,i.setAttribute("aria-pressed",xl())};i.onclick=()=>{df(!xl()),t()},t(),zl();let e=rt.at&&(rt.at===Cf()||rt.at==="R"&&wt("key")||rt.at==="D"&&wt("reel"));if(await Jn(e?rt.at:Cf(),!0),Rp(),Wl(),wt("out"))return Zh(1);ur(it.role==="below"?"brief_b":"brief_a"),wt("bells")&&!wt("bluff")&&Sp(),wt("key")||Nt(it.role==="below"?"The garden corridor of the Halcyon. A long way down it, a brass number nine.":"The night porter's lodge. The kettle has just boiled.","",6500)}var ny={H:{R:[.05,2.1,0,-1],"":[.05,-2.4,0,1]},R:{"":[1,-1.2,-.55,1]},L:{"":[0,-.35,-.1,1],D:[.7,-.4,-.5,1]},D:{"":[2.05,.45,-1,-.12]}},ip=i=>i==="R"&&wt("mirror")?{a:"open"}:{a:""};async function Jn(i,t,e){if(!Dn){Dn=!0;try{ze(!0),mt.lock=!0,t||(bt.latch(),await se(200)),mt.target.dim=0,await se(t?50:480);let n=Se,s=ny[i],r=s[n]||s[""],o=t&&rt.xy&&rt.at===i&&!Dt();if(mt.shift=i==="H"&&wt("bells")?{c2gck:[0,-.92,0]}:null,await mt.room("Q"+i,cn.room[i],ip(i)),Se=i,await mt.arrive(e||(o?rt.xy:r)),qh(),Dt()||(rt.at=i,rt.seen["at"+i]=1,ue()),mt.zoom=1,mt.speed=.95,mt.face(ty(r[2],r[3],-.04)),iy(),mt.target.dim=1,Qi({H:"hall",R:"room9",L:"lodge",D:"dining"}[i]),mt.lock=!1,t&&!Dt()&&!rt.seen.tip){let a=We(`<div id="tip">${innerWidth<innerHeight&&innerWidth<760?"This is easier with your phone on its side. ":""}Walk with the stick, look by dragging, and touch whatever you want a closer look at. Nothing is marked.</div>`);G("#game").append(a),rt.seen.tip=1,ue(),setTimeout(()=>a.classList.add("bye"),14e3)}}catch(n){console.error(n),mt.lock=!1,mt.target.dim=1,ts("A room did not load. Check your connection and refresh the page.","bad")}Dn=!1}}var Fl=()=>pi("pics")||vf;function qh(){mt&&mt.deco(Se==="R"?Fl().map((i,t)=>({img:`img/art_${i}.webp`,...cn.pics[t]})):[])}setInterval(()=>{Xe&&mt&&Se&&!Dt()&&mt.R&&(rt.xy=[+mt.pos.x.toFixed(2),+mt.pos.y.toFixed(2)],ue())},4e3);function iy(){if(Dt()||!Se)return;let i=G("#spots");i.innerHTML="",mt.spots=[];let t=cn.room[Se].pts;for(let e of Zv[Se]){let n=We('<b class="glint"></b>');n.dataset.id=e,i.append(n),mt.spots.push({id:e,p:t[e],el:n})}for(let e in If[Se])mt.spots.push({id:e,p:t[e],look:If[Se][e]})}function sp(){let i=G("#spots");i.classList.remove("show"),i.offsetWidth,i.classList.add("show"),setTimeout(()=>i.classList.remove("show"),4200)}function rp(i,t){if(Dn||ae||Ie||G("#clip")||G("#reel")||G("#ring"))return;let e=mt.pick(i,t);if(!e||!mt.aim)return;let n=e.s.id,s=mt.to(e.s.p);if(e.dist>(jv[n]||Kv[Se]))return Nt("Too far away. Walk up to it.","",1900);if(e.s.look)return bt.tap(),Nt(e.s.look[0],"",4600);sy(n,s)}async function sy(i,t){if(Dn||ae||Ie)return;bt.tap();let e=Se+i;if(e==="Hnine"&&wt("key"))return Jn("R");if(e==="Rdoor")return Jn("H");if(e==="Ddoor")return Jn("L");if(e==="Ldoor")return wt("reel")?Jn("D"):Nt("The private dining room. Locked, and Pym has the key on him.");if(e==="Hclock")return wt("bluff")?Kn("out"):wt("bells")?Nt("Cold air, and steps going down. Not yet. His man is still in the house."):Nt("A very tall clock, stopped at ten to three. There is a draught coming from behind it.");if(e==="Hlift")return wt("key")||Ct.tray==null&&(hn.v?.sent==null||hn.v.sent.back)?Nt("A dumb waiter. The rope goes down to the lodge."):Nt(pi("tray")==null?"The rope is moving.":"A key in the tray. It is in your hand now. Try it in the lock.");if(e==="Llift")return Nt(wt("key")?"The dumb waiter. It has done its bit.":Ct.sent&&!Ct.sent.back?"It is on its way up. It groans the whole way.":"The dumb waiter goes up to the garden corridor. Choose a key from the board, and send it.");if(e==="Rmirror"&&!wt("mirror"))return Nt("A heavy gilt mirror. There are hinges down one side of it, and no handle.");if(e==="Rprojector"&&!wt("tape"))return Nt(wt("mirror")?"A projector. There are two empty loops where strips of film should be.":"A projector, still warm. There is no film in it.");if(e==="Hboxes"&&!wt("mirror"))return Nt("Fifteen brass doors. You have no reason to open one of them yet.");if((e==="Ltape"||e==="Lvcr")&&!wt("mirror"))return Nt("The garden door, live. Tonight's tape is still going round.");if(e==="Rpulls"&&!wt("table"))return Nt("Five bell pulls in a row. Pulling one now would only bring somebody.");if(e==="Lphone"&&!(wt("bells")&&!wt("bluff")))return Nt("The house telephone. Pym answers it on the third ring.");if(e==="Rletters"&&!Pi("drop","letters"))return Nt("A writing table. The blotter has been torn off.");if(e==="Lholes"&&!Kr.above.some(s=>Pi("drop",s.id)))return Nt("Pigeon holes for the post. All of them empty.");Dn=!0,mt.lock=!0,await mt.flyTo(t,e==="Dtable"?1.3:1.8,620),Dn=!1;let n=()=>{mt.flyTo(t,1,500),mt.lock=!1};if(e==="Hcbook")return ns("cbook",n);if(e==="Lbook")return Vl(["locksmith","standing","snag"].filter(s=>s!=="locksmith"||wt("begin")),"The lodge book",n);if(e==="Rletters")return ns("letters",n);if(e==="Lholes")return py(n);if(e==="Lphone")return n(),Kn("ring");({Hnine:cp,Hpegs:fp,Hboxes:Yh,Rpics:up,Rmirror:dp,Rpulls:_p,Rprojector:pp,Lkeys:hp,Ltape:Hh,Lvcr:Hh,Lbells:xp,Dtable:mp,Dsafe:Jh})[e](n)}var op=()=>Dt()?[Ct.cast,Qe.below?.cast,Qe.above?.cast,...Object.values(Zn).map(i=>i.cast)]:[Ct.cast,hn.v?.cast,...Object.values(Zn).map(i=>i.cast)];function fi(i){let t=null;for(let n of op())if(n&&typeof n=="object")for(let s of["*",i])n[s]&&(!t||n[s][0]>t[0])&&(t=n[s]);if(t)return t[1];let e={below:(Dt()?Qe.below:it.role==="below"?it:hn.v)?.with,above:(Dt()?Qe.above:it.role==="above"?it:hn.v)?.with};return e.above===i&&e.below!==i?"above":"below"}var $h=(i,t)=>{let e=Math.max(Date.now(),...op().flatMap(n=>n&&typeof n=="object"?Object.values(n).map(s=>s[0]+1):[0]));Ct.cast={...typeof Ct.cast=="object"?Ct.cast:{},[i]:[e,t]},ie(!0)},Pf=()=>it.role==="below"?"above":"below",ap=()=>fi(it.with&&Yn("s."+it.with)?it.with:di()[0])===it.role;function ry(){let i=di();if(i.length!==1||it.with!==i[0])return lp();if(ap()){ts("You are already on the big screen. The other phone can take over with the same button.");return}$h(i[0],it.role),ho(),bt.tap(),ts("The big screen is following your phone.")}function lp(){bt.tap();let i=()=>di().map(o=>o+Zn[o]?.nm+fi(o)).join()+it.with,t=()=>{let o=di(),a=(l,c,u)=>`<div class="scrow"><span>${c}</span><span class="seg"><button data-s="${l}" data-w="${it.role}" aria-pressed="${u===it.role}">My phone</button><button data-s="${l}" data-w="${Pf()}" aria-pressed="${u===Pf()}">The other phone</button></span></div>`;return o.length?`<h3>What each one shows</h3>${o.map(l=>a(l,Nl(l)+(l===it.with?" (yours)":""),fi(l))).join("")}${o.length>1?a("*","All of them",o.every(l=>fi(l)===fi(o[0]))?fi(o[0]):""):""}<p class="tipl">Either of you can change these at any time, so you can take turns.</p><h3>Which one can you see?</h3><div class="rows">${o.map(l=>`<button data-me="${l}" aria-pressed="${it.with===l}">${Nl(l)}</button>`).join("")}<button data-me="-" aria-pressed="${!o.includes(it.with)}">None of them<small>Films and sound play on this phone</small></button></div>`:'<p class="none">No big screen is open. On a PC or TV, go to this page, type the same room code, and choose Big screen. You can each have one.</p>'};yn("list scr",`<header>${jn}<h2>Big screens</h2></header><div class="body">${t()}</div>`);let e=G("#sheet .body"),n=i(),s=()=>{n=i(),e.innerHTML=t()},r=setInterval(()=>{if(!e.isConnected)return clearInterval(r);i()!==n&&s()},500);e.onclick=o=>{let a=o.target.closest("button");a&&(bt.tap(),a.dataset.s&&($h(a.dataset.s,a.dataset.w),ho()),a.dataset.me&&oy(a.dataset.me),s())}}function oy(i){it.with=i,Hl=Zn[i]||{},ue(),ie(!0),Xe&&mt&&Qi(Wh),ho()}function ay(i){!Xe||Dt()||i!==it.with&&ts(`${Nl(i)} has joined. Use the screen button at the top to say what it shows.`)}var Lf="";function ly(){let i=G("#wscr");if(!i)return!1;let t=di(),e=t.length>0&&it.with!=="-"&&!t.includes(it.with),n=t.map(s=>s+Zn[s]?.nm).join()+it.with;return(n!==Lf||!i.innerHTML&&t.length)&&(Lf=n,i.hidden=!t.length,i.innerHTML=t.length?`<p>Which big screen can you see?</p><div class="seg">${t.map(s=>`<button data-me="${s}" aria-pressed="${it.with===s}">${Nl(s)}</button>`).join("")}<button data-me="-" aria-pressed="${it.with==="-"}">None, just my phone</button></div>`:"",i.onclick=s=>{let r=s.target.closest("[data-me]");r&&(bt.tap(),it.with=r.dataset.me,Hl=Zn[it.with]||{},ue(),ie(!0),ao())}),e}setInterval(()=>{if(!Dt()||!Xe)return;let i=G(".bigscreen #hud");if(!i)return;let t=G("#swap");if(!t){t=We('<button id="swap"></button>'),i.append(t),t.onclick=()=>{$h(Nn,fi(Nn)==="below"?"above":"below"),co(),Df()};let e,n=()=>{t.classList.add("on"),clearTimeout(e),e=setTimeout(()=>t.classList.remove("on"),3500)};addEventListener("pointermove",n),n()}Df()},1e3);function Df(){let i=G("#swap");i&&(i.textContent=`Showing ${Tf[fi(Nn)]}. Switch to ${Tf[fi(Nn)==="below"?"above":"below"]}`)}function ho(){let i=G("#cast");if(!i)return;let t=di();i.hidden=!t.length;let e=ap();i.getAttribute("aria-pressed")==="true"&&!e&&t.includes(it.with)&&!Ie&&ts("Your big screen is showing the other phone now."),i.setAttribute("aria-pressed",e),i.innerHTML=`<svg viewBox="0 0 24 24"><path d="M3 5h18v11H3zM8 20h8M12 16v4${e?"M8 10.5l2.500 2.500 5-5":""}"/></svg>${t.length>1||!t.includes(it.with)?"Big screens":e?"On the big screen":"Show on big screen"}`}setInterval(ho,1500);function cy(){let i=G("#stick"),t=G("i",i),e=null,n=(r,o)=>{mt.walk={x:r,y:-o},t.style.transform=`translate(${r*34}px,${o*34}px)`};i.onpointerdown=r=>{e=r.pointerId;try{i.setPointerCapture(e)}catch{}s(r)};let s=r=>{let o=i.getBoundingClientRect(),a=(r.clientX-o.left-o.width/2)/(o.width/2),l=(r.clientY-o.top-o.height/2)/(o.height/2),c=Math.max(1,Math.hypot(a,l));n(a/c,l/c)};i.onpointermove=r=>{r.pointerId===e&&s(r)},i.onpointerup=i.onpointercancel=()=>{e=null,n(0,0)}}function vn(i,t,e,n,s){Dt()||Nt("");let r=G("#still");return r.hidden=!1,r.className=i,r.innerHTML=`<div class="frame" style="--r:${t}" role="group" aria-label="${s}">${e}</div><button class="close"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>Back</button>`,requestAnimationFrame(()=>r.classList.add("in")),document.body.classList.add("close-up"),ae={back:n,cls:i},G(".close",r).onclick=()=>ze(),G(".frame",r)}function ze(i){if(!ae)return;let t=ae;ae=null,t.end&&t.end();let e=G("#still");e.classList.remove("in"),document.body.classList.remove("close-up"),setTimeout(()=>{ae||(e.hidden=!0,e.innerHTML="")},280),i?mt&&!Dt()&&(mt.lock=!1,mt.flyTo(mt.dir(),1,300)):(bt.tap(),t.back&&t.back())}var tn=i=>(i*100).toFixed(3)+"%",fr=i=>{let t=2166136261;for(let e of"halcyon"+i)t=Math.imul(t^e.charCodeAt(0),16777619);return t>>>0},pr={key:3077295280,pics:2784053331,reel:1377796389,box:3281323731,safe:465854845,ask:[878921603,929401555,3211304834,3345672881,3429708071]},es=(i,t,e)=>`left:${tn(i[0]-t/2)};top:${tn(i[1]-e/2)};width:${tn(t)};height:${tn(e)}`;function cp(i){let t=vn("nine",1.3333333333333333,'<img src="img/c2_lock.webp" alt="A brass lock plate with an owl on it and three pips beneath. Beside it a seal of red wax, pressed with the shape of a key lying on its side. Along the bottom of the shape, the first, third and fourth marks stand up. The second is sunk."><button class="go lift" id="try" hidden>Try the key</button>',i,"The lock of Room 9"),e=G("#try",t),n=()=>{e.hidden=pi("tray")==null||wt("key")};ae.paint=n,n(),Ct.tray==null&&Nt("Somebody has pressed a key into red wax beside the lock. There is a rub of yellow metal round the keyhole.","",7e3),e.onclick=async()=>{let s=Ct.tray;if(e.hidden=!0,bt.plug(),await se(700),fr("key"+s)===pr.key)return bt.open(),Ct.tray=null,Kn("key");bt.wrong(),Ct.tray=null,Ct.ret=(Ct.ret||0)+1,ie(!0),Nt("It goes in, and it will not turn. You send it back down.")}}function hp(i){let t=cn.c2_keys,e=vn("keys",4/3,'<img src="img/c2_keys.webp" alt="Twenty four keys on hooks">'+Object.keys(t).map(o=>`<button class="hit" data-i="${o}" aria-label="Key ${+o+1}" style="${es(t[o],.14,.21)}"></button>`).join("")+'<div class="zoomk" hidden><div class="kimg"></div><span><button class="go" id="send">Send this one up</button><button class="quiet" id="putb">Put it back</button></span></div>',i,"The key board"),n=null,s=G(".zoomk",e),r=()=>{if(Dt()&&(n=Qe.above?.vw?.kz??null),s.hidden=n==null,n!=null){let a=t[n],l=6.2,c=l*.78;G(".kimg",s).style.cssText=`background-image:url(img/c2_keys.webp);background-size:${l*100}% auto;background-position:${tn((a[0]*l-.5)/(l-1))} ${tn((a[1]*l*.75-.46)/(l*.75-.92))}`}let o=G("#send",e);o.disabled=!!(Ct.sent&&!Ct.sent.back)||wt("key"),o.textContent=wt("key")?"Not needed now":o.disabled?"One is already going up":"Send this one up"};ae.paint=r,ae.kz=()=>n,r(),e.onclick=o=>{if(Dt())return;let a=o.target.closest(".hit");if(o.target.closest("#putb"))return n=null,bt.tap(),r();if(o.target.closest("#send"))return Ct.sent={k:+n,n:Date.now(),back:0},ie(!0),bt.lift2(),n=null,r(),Nt("The key goes into the dumb waiter, and up it goes, groaning.");a&&n==null&&(n=+a.dataset.i,bt.keys(),r())}}function hy(i){!i||i.back||wt("key")||Ct.got===i.n||(Ct.got=i.n,setTimeout(()=>{wt("key")||(Ct.tray=i.k,ie(!0),bt.lift2(),Nt("Something groans in the wall. The dumb waiter has come up, with a key in it.","",6e3),ae?.paint?.())},_e?150:5200))}var Ii=null;function up(i){let t=cn.c2_wall,e=vn("pics",2,'<img src="img/c2_wall.webp" alt="">'+[0,1,2,3,4].map(r=>{let o=t[r+"a"],a=t[r+"b"],l=Math.min(o[0],a[0]),c=Math.min(o[1],a[1]);return`<button class="hit pic5" data-i="${r}" style="left:${tn(l)};top:${tn(c)};width:${tn(Math.abs(o[0]-a[0]))};height:${tn(Math.abs(o[1]-a[1]))}"><img alt=""></button>`}).join(""),i,"Five pictures on the wall");Ii=null;let n=wt("mirror"),s=()=>e.querySelectorAll(".pic5").forEach(r=>{let o=Fl()[r.dataset.i],a=G("img",r);a.src.endsWith(`art_${o}.webp`)||(a.src=`img/art_${o}.webp`),r.setAttribute("aria-label",o),r.classList.toggle("in",Ii===+r.dataset.i)});ae.paint=s,s(),!n&&!wt("mirror")&&!Dt()&&Nt("They lift off their hooks quite easily.","",3500),e.onclick=async r=>{let o=r.target.closest(".pic5");if(!o||Dt())return;if(wt("mirror"))return Nt("That did the trick. Better leave them as they are.");if(n)return;let a=+o.dataset.i;if(Ii===null)return Ii=a,bt.tap(),s();if(Ii===a)return Ii=null,s();let l=[...Fl()];[l[a],l[Ii]]=[l[Ii],l[a]],Ii=null,Ct.pics=rt.pics=l,ue(),ie(!0),bt.plug(),s(),qh(),fr("pics"+l.join(""))===pr.pics&&(n=!0,await se(700),bt.open(),Kn("mirror"))}}function dp(i){let t=cn.c2_cup,e=vn("cup",4/3,'<img src="img/c2_cup.webp" alt="A cupboard behind the mirror. Three film cans, a grey hatbox with a gold lid, and a small wooden music box.">'+[["cans","Film cans"],["box","Hatbox"],["music","Music box"]].map(([n,s])=>`<button class="hit" data-k="${n}" aria-label="${s}" style="${es(t[n],n==="box"?.3:.22,n==="box"?.4:.2)}"></button>`).join(""),i,"Behind the mirror");e.onclick=n=>{let s=n.target.closest(".hit")?.dataset.k;if(!(!s||Dt())){if(s==="box")return Nt("Her hatbox. There is nothing in it but tissue paper, folded round a shape. A round shape, with points.","",5200);if(s==="cans")return Nt(wt("tape")?"Empty now. The strips are laid out by the projector.":"Three cans. Loose strips of film, cut with scissors. Going by the numbers on the lids, some of them are missing.","",5200);uy()}}}var Uh=0;async function uy(){if(!Uh){Uh=1,Nt("You wind it, and it plays five notes.","",4200),bt.keys(),await se(700);for(let i of Dl)bt.note(Dh[i]),await se(720);await se(300),Uh=0}}var Dl=[2,4,0,3,1];function fp(i){vn("pegs",16/11,'<img src="img/c2_pegs.webp" alt="Five numbered pegs, 36 to 40. A grey overcoat and a silk hat on 37, a tan coat with a fur collar on 39, a stick beneath 40.">',i,"Coat pegs")}var Nf=0;function Yh(i){let t=cn[wt("tape")?"c2_boxopen":"c2_boxes"];if(wt("tape")){let s=vn("boxes",1.3333333333333333,'<img src="img/c2_boxopen.webp" alt="An open deposit box with a small film can and a card in it">'+[["film","Film can"],["card","Card"]].map(([r,o])=>`<button class="hit" data-k="${r}" aria-label="${o}" style="${es(t[r],.2,.26)}"></button>`).join(""),i,"Inside the box");s.onclick=r=>{let o=r.target.closest(".hit")?.dataset.k;if(!(!o||Dt())){if(o==="card")return ns("visiting");Nt("The missing strips. Somebody meant to take these home with him.")}};return}let e=vn("boxes",16/11,'<img src="img/c2_boxes.webp" alt="Fifteen brass doors, numbered 31 to 45">'+Object.keys(t).map(s=>`<button class="hit" data-n="${s}" aria-label="Box ${s}" style="${es(t[s],.18,.265)}"></button>`).join("")+'<button class="go lift rd">Read the card</button>',i,"Deposit boxes"),n=!1;G(".rd",e).onclick=s=>{s.stopPropagation(),ns("rules")},e.onclick=async s=>{let r=s.target.closest(".hit");if(!r||n||Dt())return;let o=Math.ceil((Nf-Date.now())/1e3);if(o>0)return bt.tick(),Nt(`Every door is held fast. ${o} seconds to reflect.`);let a=r.dataset.n;if(bt.plug(),fr("box"+a)===pr.box)return n=!0,await se(500),bt.open(),Kn("tape");bt.trip(),Nf=Date.now()+(_e?300:3e4),Nt(`Number ${a} is locked. A bolt drops behind all fifteen doors.`)}}function Hh(i){let t=vn("cam tape",1.3333333333333333,'<div class="crt"><video id="tv" src="img/c2tape.mp4" muted playsinline preload="auto"></video><canvas id="cn" width="240" height="180"></canvas><div class="osd"><b id="cl">GARDEN DOOR</b><span id="ct"></span></div><div class="scan"></div></div><div class="cams"><button data-a="-1" aria-label="Previous person">\u23EE</button><button data-a="p" id="pp">Play</button><button data-a="1" aria-label="Next person">\u23ED</button></div>',i,"Garden door tape"),e=G("#tv"),n=G("#cn").getContext("2d"),s=n.createImageData(240,180),r=!0,o=0,a=Qr.at.length,l=()=>Math.min(a-1,Math.floor((e.currentTime+.02)/Qr.seg)),c=u=>{if(!r||(requestAnimationFrame(c),u-o<60))return;o=u;for(let d=0;d<s.data.length;d+=4){let g=Math.random()*255;s.data[d]=s.data[d+1]=s.data[d+2]=g,s.data[d+3]=30}n.putImageData(s,0,0);let f=l();G("#ct").textContent=Qr.at[f]+(f<5?"  IN":"  OUT"),G("#pp").textContent=e.paused?"Play":"Pause"};requestAnimationFrame(c),ae.end=()=>{r=!1,e.pause()},ae.tv=()=>[+e.currentTime.toFixed(1),e.paused?0:1],Dt()?ae.paint=()=>{let u=Qe.above?.vw?.tv;u&&(Math.abs(e.currentTime-u[0])>.7&&(e.currentTime=u[0]),u[1]?e.play().catch(()=>{}):e.pause())}:e.play().catch(()=>{}),t.onclick=u=>{let f=u.target.closest("[data-a]")?.dataset.a;if(!(!f||Dt())){if(bt.tick(),f==="p")return e.paused?(e.ended&&(e.currentTime=0),e.play()):e.pause();e.currentTime=(l()+ +f+a)%a*Qr.seg+.03,e.play().catch(()=>{})}}}var bs=[3,6,0,4,5,2,1],Pn=[null,null,null,null,null];function pp(i){let t=vn("reelr",1.6,`<div class="desk2"><div class="slots">${[0,1,2,3,4].map(o=>`<button data-s="${o}" aria-label="Place ${o+1}"></button>`).join("")}</div><div class="strips">${bs.map((o,a)=>`<button data-i="${a}" aria-label="Strip ${a+1}"><img src="img/c2_s${o}.webp" alt=""></button>`).join("")}</div><div class="bigs" hidden><img alt=""><span><button class="go" id="use">Use this strip</button><button class="quiet" id="nouse">Put it down</button></span></div><button class="go" id="run" disabled>Run it</button></div>`,i,"The editing table"),e=null,n=wt("reel"),s=G(".bigs",t),r=()=>{let o=pi("slots")||Pn;if(t.querySelectorAll(".slots button").forEach((a,l)=>{a.innerHTML=o[l]==null?`<i>${l+1}</i>`:`<img class="${bs[o[l]]===6?"fl":""}" src="img/c2_s${bs[o[l]]}.webp" alt="Strip ${o[l]+1}">`}),t.querySelectorAll(".strips button").forEach((a,l)=>a.classList.toggle("in",o.includes(l))),G("#run",t).disabled=o.includes(null)||n,s.hidden=e==null,e!=null){let a=G("img",s);a.src=`img/c2_s${bs[e]}.webp`,a.className=bs[e]===6?"fl":""}};t.querySelectorAll(".strips img").forEach((o,a)=>o.classList.toggle("fl",bs[a]===6)),wt("reel")&&(Pn=[2,6,5,0,3]),Ct.slots=Pn,ae.paint=r,r(),t.onclick=async o=>{if(Dt())return;let a=o.target.closest("button");if(!a)return;let l=()=>{Ct.slots=Pn,ie(!0),r()};if(wt("reel"))return a.closest(".desk2")?Nt("The film is back in one piece. It does not need cutting again."):void 0;if(a.dataset.i!=null)return Pn.includes(+a.dataset.i)?void 0:(e=+a.dataset.i,bt.paper(),r());if(a.id==="nouse")return e=null,bt.tap(),r();if(a.id==="use"){let c=Pn.indexOf(null);return c<0?(e=null,r(),Nt("There is only room for five. Take one out first.")):(Pn=Pn.map((u,f)=>f===c?e:u),e=null,bt.plug(),l())}if(a.dataset.s!=null)return Pn[a.dataset.s]==null?void 0:(Pn=Pn.map((c,u)=>u===+a.dataset.s?null:c),bt.tap(),l());if(a.id==="run"&&!n){if(n=!0,r(),bt.reelShort(),await se(_e?100:1500),fr("reel"+Pn.map(c=>bs[c]).join(""))===pr.reel)return Kn("reel");bt.wrong(),n=!1,r(),Nt("It runs for a second and jams. Those pieces do not belong together, or not in that order.")}}}var or=1,Al=()=>pi("seats")||{};function mp(i){let t=cn.c2_table,e=vn("table",4/5,'<img src="img/c2_table.webp" alt="A long table laid for eight, seen from above">'+Object.keys(t).map(o=>`<button class="hit plc" data-n="${o}" style="${es(t[o],.25,.105)}"><u></u></button>`).join("")+'<em class="bird">the bird</em><em class="wdw">windows</em><em class="dr">door</em>',i,"The dining table"),n=We(`<div class="names"><p>Touch a place, then a name.</p>${Object.entries(wl).map(([o,a])=>`<button data-p="${o}">${a}</button>`).join("")}</div>`);G("#still").append(n);let s=()=>{let o=Al();e.querySelectorAll(".plc").forEach(a=>{let l=a.dataset.n;G("u",a).innerHTML=`<b>${l}</b>${o[l]?wl[o[l]]:""}`,a.classList.toggle("in",+l===or),a.setAttribute("aria-label",`Seat ${l}, ${o[l]?wl[o[l]]:"empty"}`)}),n.querySelectorAll("button").forEach(a=>a.classList.toggle("used",Object.values(o).includes(a.dataset.p)))};ae.paint=s,s();let r=o=>{Ct.seats=rt.seats=o,ue(),ie(!0),s()};e.onclick=o=>{let a=o.target.closest(".plc");if(!a||Dt())return;let l=+a.dataset.n;if(bt.tap(),l===or&&Al()[l]){let c={...Al()};return delete c[l],r(c)}or=l,s()},n.onclick=o=>{let a=o.target.closest("[data-p]")?.dataset.p;if(!a||Dt())return;let l=Object.fromEntries(Object.entries(Al()).filter(([,c])=>c!==a));l[or]=a,bt.plug();for(let c=1;c<9;c++){let u=(or+c-1)%8+1;if(!l[u]){or=u;break}}r(l)}}var Ms="";function Jh(i){let t=cn.c2_safe,e=vn("safe",4/3,'<img src="img/c2_safe.webp" alt="A small safe with nine brass keys">'+[1,2,3,4,5,6,7,8,9].map(r=>`<button class="hit" data-n="${r}" aria-label="${r}" style="${es(t[r],.125,.125)}"></button>`).join("")+`<output class="led" style="left:${tn(t.led[0])};top:${tn(t.led[1])}"></output><p class="eng">Who holds the keys. Who signs. Who speaks. Who pays.</p>`,i,"The safe"),n=wt("table"),s=()=>{Dt()&&(Ms=Qe.above?.vw?.cd||""),G(".led",e).textContent=wt("table")?"OPEN":Ms.padEnd(4,"\xB7")};if(ae.paint=s,s(),wt("table")&&!Dt()){let r=We('<button class="go lift">What was inside</button>');r.onclick=()=>Vl(["stubs","nightcard"],"From the safe"),e.append(r)}e.onclick=async r=>{let o=r.target.closest(".hit");if(!(!o||Dt())){if(wt("table"))return Nt("It is open already.");if(!n&&(Ms+=o.dataset.n,bt.key(),o.classList.add("hit1"),setTimeout(()=>o.classList.remove("hit1"),160),s(),!(Ms.length<4))){if(n=!0,await se(500),fr("safe"+Ms)===pr.safe)return bt.open(),Kn("table");bt.wrong(),Ms="",n=!1,s(),Nt("It thinks about it, and says no.")}}}}var ar=[],gp=(i,t,e,n,s,r)=>`<i class="${r}" data-i="${s}" style="${es(t,e,n)};background-image:url(img/${i}.webp);background-size:${100/e}% ${100/n}%;background-position:${tn((t[0]-e/2)/(1-e))} ${tn((t[1]-n/2)/(1-n))}"></i>`;function _p(i){let t=cn.c2_pulls,e=vn("pulls",4/3,'<img src="img/c2_pulls.webp" alt="Five bell pulls on red cords">'+[0,1,2,3,4].map(r=>gp("c2_pulls",[t[r][0],t[r][1]-.12],.13,.5,r,"cord")).join("")+[0,1,2,3,4].map(r=>`<button class="hit" data-i="${r}" aria-label="Bell pull ${r+1}" style="${es([t[r][0],t[r][1]-.1],.16,.62)}"></button>`).join(""),i,"Bell pulls"),n=r=>{let o=e.querySelector(`.cord[data-i="${r}"]`);o.classList.remove("go1"),o.offsetWidth,o.classList.add("go1")},s=pi("pull")?.n;ae.paint=()=>{let r=pi("pull");Dt()&&r&&r.n!==s&&(s=r.n,n(r.i))},!wt("bells")&&!Dt()&&Nt("You pull, and hear nothing at all. The bells are a long way off, in the lodge.","",4600),e.onclick=r=>{let o=r.target.closest(".hit");if(!o||Dt())return;let a=+o.dataset.i;if(bt.cord(),navigator.vibrate?.(14),n(a),wt("bells"))return Nt("They heard you the first time.");ar.push(Tl[a]),ar.every((c,u)=>c===Dl[u])||(ar=Tl[a]===Dl[0]?[Dl[0]]:[]),Ct.pull={i:a,b:Tl[a],n:Date.now(),lit:ar.length},ie(!0),ar.length===5&&(ar=[],setTimeout(()=>Kn("bells"),_e?50:900))}}function xp(i){let t=cn.c2_bells,e=vn("bells",16/9,'<img src="img/c2_bells.webp" alt="Five bells on a board, small to large, with a lamp under each">'+[0,1,2,3,4].map(s=>gp("c2_bells",t[s],.13,.2,s,"bell")).join("")+[0,1,2,3,4].map(s=>`<i class="lampx" data-i="${s}" style="left:${tn(t["l"+s][0])};top:${tn(t["l"+s][1])}"></i>`).join(""),i,"Bell board"),n=()=>{let s=pi("pull"),r=wt("bells")?5:s?.lit||0,o=wt("ring")&&!wt("bluff")?pi("man"):null;e.querySelectorAll(".lampx").forEach((a,l)=>a.classList.toggle("on",o!=null?l===o:l<r))};ae.paint=n,n()}function vp(i){if(!i||it.role==="below"&&!Dt())return;bt.bell(Dh[i.b]);let t=G(`#still.bells .bell[data-i="${i.b}"]`);t?(t.classList.remove("go1"),t.offsetWidth,t.classList.add("go1"),ae?.paint?.()):Dt()||ts("A bell is ringing on the board in the lodge.")}var Pi=(i,t)=>rt[i][t]&&rt[i][t]!=="skip",dy=()=>(Kr[it.role]||[]).filter(i=>Pi("drop",i.id)&&!rt.papers.includes(i.id)),Fh=0,yp=0;addEventListener("pointerdown",()=>yp=Date.now(),!0);var fy=()=>[...vs[it.role].filter(i=>i.on).map(i=>[i,"got"]),...Kr[it.role].map(i=>[i,"drop"]),...Sl[it.role].map(i=>[i,"calls"]),...jr[it.role].map(i=>[i,"txt"])];function bp(){if(Dt()||!Xe||!rt.flags.begin)return;let i=Date.now(),t=_e?20:1e3,e=fy().filter(([r,o])=>!rt[o][r.id]&&wt(r.on)),n=0;for(let[r,o]of e)r.until&&wt(r.until)&&(n=1,rt[o][r.id]=o==="calls"||!r.keep?"skip":o==="got"?rt.flags[r.until]:i,r.keep&&(o==="got"?rt.seen[r.id]=1:o==="drop"&&ur(r.id)));if(n&&(ue(),Bl(),dr()),i<Fh||Dn||wt("ring")&&!wt("bluff")||Kh||G("#clip")||G("#reel")||!G("#game"))return;let s=e.filter(([r,o])=>!rt[o][r.id]&&rt.flags[r.on]+r.after*t<=i).sort((r,o)=>rt.flags[r[0].on]+r[0].after*t-rt.flags[o[0].on]-o[0].after*t);for(let[r,o]of s){if(o==="calls"){if(!_e&&(Ie||ae||i-yp<2500))continue;return Fh=i+(_e?200:6e3),xy(r)}if(Fh=i+(_e?200:16e3),o==="got")rt.got[r.id]=i,ue(),Cp(r),Bl();else if(o==="txt")rt.txt[r.id]={at:i},ue(),bt.mail(),Of(r.who,r.msgs[0],"#1f5b45",()=>kl(r)),dr();else{rt.drop[r.id]=i,ue();let a=it.role==="above";bt.slip(),navigator.vibrate?.([30,60,30]),Of(a?"Pigeon holes":"Under the door",a?"Something has been left for you.":"Somebody has pushed something under the door.",a?"#8a6a22":"#40352a",()=>{un(),ze(!0),Mp(r.id)})}return}}setInterval(bp,_e?90:700);function Mp(i,t){ur(i),ns(i,t)}function py(i){let t=dy();if(t.length)return Mp(t[0].id,i);Vl(Kr[it.role].filter(e=>Pi("drop",e.id)).map(e=>e.id),"In the pigeon holes",i)}var io=0;function Sp(){if(Dt()||(clearInterval(io),it.role!=="above"))return;let i=()=>{if(wt("ring"))return clearInterval(io);!G("#ring")&&!G("#clip")&&bt.house()};i(),io=setInterval(i,3400),Nt("The house telephone is ringing. It is on the wall in the lodge.","",7e3)}var my=["Garden","Room 9","Dining","Stair","Cellar"],Ol=0;async function wp(){cr(),un(),ze(!0),clearInterval(io);let i=++Ol,t=()=>i===Ol&&!wt("bluff");for(;Dn;)await se(80);if(Dt())return;if(it.role==="below"){Se!=="R"&&await Jn("R");let p=We('<div id="breath"><p></p><div class="air"><i></i></div><button class="go" id="hold">Hold your breath</button></div>');G("#breath")?.remove(),G("#game").append(p);let m=1,S=Date.now(),I=0,R=0,C=0,T=G("#hold",p),h=G("p",p),x=M=>{Ct.hold!==M&&(Ct.hold=M,ie(!0),T.classList.toggle("on",!!M),M&&bt.breath())};T.onpointerdown=M=>{try{T.setPointerCapture(M.pointerId)}catch{}m>.12&&x(1)},T.onpointerup=T.onpointercancel=T.onlostpointercapture=()=>x(0),T.oncontextmenu=M=>M.preventDefault(),T.onkeydown=M=>{(M.key===" "||M.key==="Enter")&&!M.repeat&&m>.12&&x(1)},T.onkeyup=()=>x(0),h.textContent="Listen for him. If he stops outside, hold your breath.";let w=setInterval(()=>{if(!t()){clearInterval(w),p.remove(),Ct.hold=0;return}let M=Date.now(),E=(M-S)/1e3;S=M,m=Math.max(0,Math.min(1,m+(Ct.hold?-E/12:E/4))),G(".air i",p).style.width=m*100+"%",p.classList.toggle("low",m<.3),!m&&Ct.hold&&(x(0),bt.gasp(),Nt("You have to breathe."));let D=pi("man"),P=D==null?9:D===1?0:D===3||D===0?1:2;M-C>(D===1?1500:900)&&(C=M,P<3&&bt.limp(P===0?.9:P===1?.35:.12)),D===1?(I||(I=M),!Ct.hold&&M-I>1500&&R!==I&&(R=I,Ct.heard=(Ct.heard||0)+1,ie(!0),bt.sting(),navigator.vibrate?.([60,40,120]),Nt("A floorboard. He has stopped, and he is listening at the door."))):I=0},100);return}mt.lock=!0,G("#quill")?.remove();let e=We(`<div id="quill"><header><b>The Hon. Rupert Quill</b><span class="slips"><i></i><i></i><i></i></span></header><p class="ln" aria-live="polite"></p><div class="opts"></div><div class="tm"><i></i></div><div class="wh"><small>The bell board. His man is at</small><span>${my.map(p=>`<u>${p}</u>`).join("")}</span></div></div>`);G("#game").append(e);let n=G(".ln",e),s=G(".opts",e),r=G(".tm i",e),o=e.querySelectorAll(".wh u");Ct.slips=0,Ct.man=0,Ct.q=-1;let a=hn.v?.heard||0,l=0;ie(!0);let c=()=>{Ct.slips++,e.querySelectorAll(".slips i").forEach((p,m)=>p.classList.toggle("on",m<Ct.slips)),ie(!0)},u=()=>o.forEach((p,m)=>p.classList.toggle("on",m===Ct.man));u();let f=async p=>{n.textContent=lo(p),await(_e?se(120):Zr(p,{secs:ys[p]}))},d=0,g=()=>{!t()||l||(d++,Ct.man=d%3===0?1:[0,3,2,4,3,2][d%6],u(),bt.tick(),ie(!0),setTimeout(g,_e?500:Ct.man===1?5200+Math.random()*1800:3800+Math.random()*1800))},_=setInterval(()=>{if(!t()||l)return clearInterval(_);let p=hn.v?.heard||0;p>a&&(a=p,c(),Nt("He heard something in Room 9."))},150);if(await f("b0"),!t())return;setTimeout(g,_e?200:2500);let b=async()=>Ct.slips<3?!1:(l=1,Ct.man=null,ie(!0),s.innerHTML="",await f("bx"),t()&&(e.remove(),Nt("The line goes dead. A minute later it begins to ring again.","",5e3),await se(_e?200:4500),t()&&wp()),!0);for(let p=0;p<Nh.length;p++){let m=Nh[p];Ct.q=p,ie(!0);let S=[];for(;;){if(await f(m.q),!t()||await b())return;let I=Date.now(),R=_e?4e3:32e3;s.innerHTML=m.a.map((T,h)=>`<button data-k="${h}" ${S.includes(h)?"disabled":""}>${T}</button>`).join("");let C=await new Promise(T=>{s.onclick=w=>{let M=w.target.closest("button");M&&T(+M.dataset.k)};let h=setInterval(()=>{let w=1-(Date.now()-I)/R;r.style.width=Math.max(0,w*100)+"%",(w<=0||!t()||Ct.slips>=3)&&(clearInterval(h),T(-1))},100),x=s.onclick;s.onclick=w=>{w.target.closest("button")&&clearInterval(h),x(w)}});if(s.innerHTML="",r.style.width="0",!t()||await b())return;if(bt.tap(),C>=0&&fr("ask"+p+C)===pr.ask[p]){await f(["by1","by2","by3","by1","by2"][p]);break}if(C>=0&&S.push(C),c(),await b()||(await f(S.length%2?"bn1":"bn2"),!t()))return}if(!t()||await b())return}l=1,Ct.man=null,ie(!0),await f("bz"),t()&&(e.remove(),mt.lock=!1,Kn("bluff"))}async function Zh(i){if(Ol++,cr(),clearInterval(io),ze(!0),un(),G("#quill")?.remove(),G("#breath")?.remove(),Qi("off"),mt&&(mt.target.dim=0),i||(bt.latch(),await se(900),Dt()&&(Ct.film=3,ie(!0)),mt&&(mt.off=!0),_e||await Gl(!1,"end")),Dt()&&(Ct.film=4,ie(!0)),mt&&(mt.off=!0),Dt()){Ln.innerHTML=`<main id="end" class="big-end"><video muted playsinline loop autoplay src="img/c2club.mp4"></video><div class="veil"></div><div class="lob"><h1>The Crown</h1><p class="sub">You have both got post.</p><h2>Chapter three: The Moat House</h2><a class="go" id="next" href="../three/?room=${it.room}&role=${it.role}${it.with?"&with="+it.with:""}${hr?"&local":""}">Play chapter three</a></div></main>`;return}Ln.innerHTML=`<main id="end"><img src="img/end.webp" alt=""><div class="veil"></div><div class="lob"><p class="sub">${it.role==="below"?"The stair comes out in the lane, behind the bins. It has stopped raining.":"You put the keys back, all but one, and wash up the cup."}</p><article class="lastmail"><header><b>Imogen Vale</b><time>${Xh()}</time></header><p>I should have told you before you went in. I thought that you mightn't go.</p><p>I carried it out of the Tower with my own hands, and I was told it would be safe. It was, for three years. Then the rent stopped being paid.</p><p>${it.role==="below"?"Look at the last line on the cheque stubs. Ask the lodge to read it to you.":"Look at the last line on the cheque stubs, and read it to the other one of you."}</p></article><h2>Chapter three: The Moat House</h2><a class="go" id="next" href="../three/?room=${it.room}&role=${it.role}${it.with?"&with="+it.with:""}${hr?"&local":""}">Play chapter three</a><p class="fine">That is the end of the second chapter.</p><button class="quiet" id="again">Play again from the start</button><button class="quiet" id="hm">Go to the start screen</button></div></main>`,bt.mail(),G("#again").onclick=async t=>{let e=t.target;if(!e.dataset.s){e.dataset.s=1,e.textContent="Tap again to restart both phones";return}Jf()},G("#hm").onclick=Yf}async function El(){for(;Dn;)await se(80)}function Tp(i){if(i==="begin")return np();if(!Xe||!mt)return;Rp(),Wl();let t=it.role==="below",e=Dt();if(e&&(lr=""),i==="key"&&(async()=>(ze(!0),t||e?(Nt("It turns."),await se(500),t&&(await El(),await Jn("R"))):(bt.latch(),ae?.paint?.(),Nt("Somewhere above you, a lock turns over.","",5e3))))(),i==="mirror"&&(async()=>{if(un(),ze(!0),!t&&!e)return Nt("Upstairs, something heavy swings away from a wall.","",5e3);await se(300),await El(),await Promise.all([no("c2mir"),Se==="R"?mt.relayer(ip("R")).catch(()=>{}):0]),t&&Nt("There is a cupboard behind the mirror.","",6e3)})(),i==="tape")if(t){let n=ae?.back;ze(!0),se(320).then(()=>Yh(n))}else e?ze(!0):Nt("A small brass door swings open, somewhere above you.","",5e3);if(i==="reel"&&(async()=>(un(),ze(!0),await se(350),await El(),await no("c2reel"),Nt(t?"You know those hands.":"The film runs out. Whoever that was, she had been burned.","",8e3)))(),i==="table")if(t)Nt("You hear the lodge laugh, once.","",4e3);else if(e)ze(!0);else{ur("stubs"),ur("nightcard");let n=ae?.back;ze(!0),se(320).then(()=>Jh(n))}i==="bells"&&(async()=>(un(),ze(!0),t||e?(await se(300),await El(),await no("c2clk"),Se==="H"&&mt.move("c2gck",0,-.92,0),t&&Nt("The long clock in the corridor has moved. There is a stair behind it.","",7e3)):(Nt("All five lamps stay lit. Something slides, a long way up.","",4e3),await se(_e?100:3600),Sp())))(),i==="ring"&&wp(),i==="bluff"&&(Ol++,G("#breath")?.remove(),G("#quill")?.remove(),mt.lock=!1,bt.latch(),Nt(t?"He has gone down to the garden door. Now. The stair behind the clock.":"He has rung off. Tell them to go.","",7e3)),i==="out"&&Zh()}var Uf=0;function gy(i,t){if(!(!Xe||!mt)){if(it.role==="above"){if((t.ret||0)>(i.ret||0)&&Ct.sent&&!Ct.sent.back&&(Ct.sent={...Ct.sent,back:1},ie(),bt.lift2(),ts("The dumb waiter has come back down, with your key in it.")),t.pull&&t.pull.n!==Uf){let e=Date.now()-t.pull.n<6e3;Uf=t.pull.n,e&&vp(t.pull)}}else hy(t.sent);ae?.paint?.()}}var jn='<button class="bk"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>Back</button>';function yn(i,t,e,n=""){Ie&&(Ie.end&&Ie.end(),e=e||Ie.back);let s=G("#sheet");s.hidden=!1,s.className=i,s.innerHTML=`<div class="card" role="dialog" aria-modal="true">${t}</div>`,Ie={k:i,back:e,show:n},requestAnimationFrame(()=>s.classList.add("in")),s.onclick=r=>{(r.target===s||r.target.closest(".bk")&&!r.target.closest(".bk").onclick)&&un()},G(".bk",s)?.focus({preventScroll:!0})}function un(){if(!Ie)return;let i=Ie;Ie=null,i.end&&i.end();let t=G("#sheet");t.classList.remove("in"),setTimeout(()=>{Ie||(t.hidden=!0,t.innerHTML="")},260),bt.tap(),i.back&&i.back()}addEventListener("keydown",i=>{i.key==="Escape"&&(Ie?un():ae&&ze())});var ur=i=>{rt.papers.includes(i)||(rt.papers.push(i),ue())},Ap=i=>{let t=Yi[i];return`<div class="${t.k}">${t.img?`<img src="img/${t.img}.webp" alt=""><details><summary>Read as text</summary>${t.h}</details>`:t.h}</div>`};function ns(i,t,e){ur(i),bt.paper(),yn("doc",`<header>${jn}<h2>${Yi[i].t}</h2></header><div class="body">${Ap(i)}</div>`,t,"doc:"+i),Yi[i].k.includes("lens")&&_y(),e&&(G("#sheet .bk").onclick=()=>{let n=Ie.back;Ie.back=null,e(n)})}function Vl(i,t,e){yn("list",`<header>${jn}<h2>${t}</h2></header><div class="body rows">${i.map(n=>`<button data-d="${n}">${Yi[n].t}</button>`).join("")||'<p class="none">Nothing yet. Anything you look at closely is kept here.</p>'}</div>`,e),G("#sheet .rows").onclick=n=>{let s=n.target.closest("[data-d]");s&&ns(s.dataset.d,null,r=>Vl(i,t,r))}}function _y(){let i=G("#sheet .lens img"),t=G("#sheet .body");if(!i)return;let e=We('<p class="tipl">Tap to look closer</p>');i.after(e),i.onclick=n=>{let s=i.getBoundingClientRect(),r=(n.clientX-s.left)/s.width,o=(n.clientY-s.top)/s.height,a=i.parentNode.classList.toggle("near");e.textContent=a?"Drag to look around. Tap to step back.":"Tap to look closer",a&&(t.scrollLeft=r*i.clientWidth-t.clientWidth/2,t.scrollTop=o*i.clientHeight-t.clientHeight/2)}}function Ep(){let i=[["prologue","The film at the beginning"],...Object.keys(zh).filter(e=>rt.played[e]).map(e=>[e,zh[e].t])],t=(it.role==="below"?[["H","The garden corridor",wt("key")],["R","Room 9",wt("key")]]:[["L","The lodge",wt("reel")],["D","The dining room",wt("reel")]]).filter(e=>e[2]&&e[0]!==Se&&!(wt("ring")&&!wt("bluff")));yn("list book",`<header>${jn}<h2>Notebook</h2></header><div class="body"><p class="now"><b>${Xh()}</b>${_f[Wf()]||""}</p>${t.length?'<h3>Go to</h3><div class="rows">'+t.map(e=>`<button data-g="${e[0]}">${e[1]}</button>`).join("")+"</div>":""}<h3>Papers and finds</h3><div class="rows">${[...rt.papers].reverse().map(e=>`<button data-d="${e}">${Yi[e].t}</button>`).join("")}</div><h3>Watch and listen again</h3><div class="rows">${i.map(e=>`<button data-f="${e[0]}">${e[1]}</button>`).join("")}<button data-ph="1">Calls and texts</button></div></div>`),G("#sheet .body").onclick=async e=>{let n=e.target.closest("button");if(!n)return;let s=n.dataset;if(s.d)return ns(s.d,null,r=>Ep());if(s.g)return un(),ze(!0),Jn(s.g);if(s.ph)return Xl();if(s.f){if(wt("ring")&&!wt("bluff"))return Nt("Not now.");un();let r={H:"hall",R:"room9",L:"lodge",D:"dining"}[Se];s.f==="prologue"?(G("#game").append(We('<div id="reel"></div>')),await Gl(!0),G("#reel").remove(),Qi(r)):await no(s.f)}}}function Rp(){if(!Dt()){for(let i of vs[it.role])!i.on&&!rt.got[i.id]&&(rt.got[i.id]=Date.now(),i.old||Cp(i));ue(),Bl()}}var Ff=()=>vs[it.role].filter(i=>Pi("got",i.id)&&!rt.seen[i.id]&&!i.old).length;function Bl(){let i=G("#mail em");i&&(i.hidden=!Ff(),i.textContent=Ff())}function Cp(i){bt.mail(),navigator.vibrate?.(40),G(".push")?.remove();let t=We(`<button class="push"><i style="background:${i.from.c}">${i.from.n[0]}</i><span><b>${i.from.n}</b>${i.subject}</span></button>`);t.onclick=()=>{t.remove(),so(i.id)},G("#game").append(t),setTimeout(()=>{t.classList.add("bye"),setTimeout(()=>t.remove(),400)},9e3)}function so(i,t){let e=vs[it.role].filter(r=>Pi("got",r.id)).sort((r,o)=>(r.old?1:0)-(o.old?1:0)||rt.got[o.id]-rt.got[r.id]),n=r=>r.time||Xh(rt.got[r.id]),s=e.find(r=>r.id===i);if(!s){yn("mail",`<header>${jn}<h2>Post</h2></header><div class="body inbox">${e.map(r=>`<button data-m="${r.id}" class="${rt.seen[r.id]||r.old&&rt.seen[r.id]?"":"new"}"><i style="background:${r.from.c}">${r.from.n.replace("The ","")[0]}</i><span><b>${r.from.n}</b><time>${n(r)}</time><strong>${r.subject}</strong><small>${r.html.replace(/<h3>.*?<\/h3>|<p class="kick">.*?<\/p>/g,"").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim().slice(0,90)}</small></span></button>`).join("")}</div>`,t),G(".inbox").onclick=r=>{let o=r.target.closest("[data-m]");o&&(bt.tap(),so(o.dataset.m))};return}rt.seen[s.id]=1,ue(),Bl(),yn("mail",`<header>${jn}<h2>Post</h2></header><div class="body msg"><h1>${s.subject}</h1><div class="from"><i style="background:${s.from.c}">${s.from.n.replace("The ","")[0]}</i><span><b>${s.from.n}</b><small>${s.from.a}</small></span><time>${n(s)}</time></div><div class="mbody">${s.html}</div></div>`,null,"mail:"+s.id),G("#sheet .bk").onclick=()=>so(),G(".mbody").onclick=r=>{let o=r.target.closest("[data-doc]");o&&ns(o.dataset.doc,null,a=>so(s.id,a))}}function Ip(){let i=Wf(),t=xf[it.role][i]||[],e=rt.hints[i]||0;yn("hint",`<header>${jn}<h2>Hints</h2></header><div class="body">${t.slice(0,e).map(s=>`<p>${s}</p>`).join("")||'<p class="none">Try each other first. Read out what you can see, even the dull parts.</p>'}${e<t.length?`<button class="go" id="more">${e?"Tell us more":"Give us a hint"}</button>`:'<p class="none">That is every hint for this part.</p>'}<button class="quiet dk" id="gl">Show me what I can touch here</button></div>`),G("#gl").onclick=()=>{un(),ze(!0),mt.lock=!1,sp()};let n=G("#more");n&&(n.onclick=()=>{rt.hints[i]=e+1,ue(),bt.tap(),Ip()})}window.__t={dues:Wl,touch:rp,glint:sp,shut:()=>{un(),ze()},busy:()=>Dn,pt:Qv,clip:no,scr:()=>Qe,node:()=>Se,still:()=>ae?.cls,S:()=>rt,live:Ct,flag:Kn,me:it,go:i=>Jn(i),peer:()=>hn,view:()=>mt};var Gh,Kh=null,Vh=0,lo=i=>yf[i]||"";function cr(){Vh++,Kh=null,clearTimeout(Gh),yl(!1);let i=G("#ring");i&&(sr(),i.remove())}function Wl(){bp(),!Dt()&&Xe&&dr()}var dr=()=>{let i=G("#tel em");if(!i)return;let t=jr[it.role].filter(e=>Pi("txt",e.id)&&!rt.txt[e.id].read).length+Sl[it.role].filter(e=>rt.calls[e.id]==="vm").length;i.hidden=!t,i.textContent=t};function Of(i,t,e,n){G(".push")?.remove();let s=We('<button class="push"><i></i><span><b></b><u></u></span></button>');G("i",s).style.background=e,G("i",s).textContent=/^\d/.test(i)?"?":i[0],G("b",s).textContent=i,G("u",s).textContent=t,s.onclick=()=>{s.remove(),n()},G("#game").append(s),setTimeout(()=>{s.classList.add("bye"),setTimeout(()=>s.remove(),400)},9e3)}function xy(i){Kh=i.id;let t=++Vh;vl([i.say,...i.asks.map(s=>s[1]),i.then].filter(Boolean));let e=We(`<div id="ring" role="dialog" aria-label="Incoming call"><div class="av" style="background:${i.c}"><svg viewBox="0 0 24 24"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 3.600-6 8-6s8 2 8 6"/></svg></div><h2>${i.who}</h2><p id="cst">${i.sub||"Incoming call"}</p><div class="lines" aria-live="polite"></div><div class="btns"><button class="no"><i></i>Decline</button><button class="yes"><i></i>Answer</button></div></div>`);G("#game").append(e),yl(!0);let n=()=>{rt.calls[i.id]="vm",ue(),cr(),dr(),Nt("Missed call. They are leaving a message.")};Gh=setTimeout(n,_e?6e3:24e3),G(".no",e).onclick=n,G(".yes",e).onclick=async()=>{clearTimeout(Gh),yl(!1),bt.tap(),rt.calls[i.id]="done",ue(),e.classList.add("live");let s=()=>t===Vh,r=Date.now(),o=G("#cst",e),a=setInterval(()=>{if(!s())return clearInterval(a);let f=(Date.now()-r)/1e3|0;o.textContent=`${f/60|0}:${String(f%60).padStart(2,"0")}`},500),l=G(".lines",e),c=G(".btns",e),u=async f=>{l.textContent=lo(f),await(_e?se(250):Zr(f,{secs:ys[f]}))};if(c.innerHTML='<button class="no"><i></i>Hang up</button>',G(".no",c).onclick=cr,await se(_e?50:500),await u(i.say),!!s()){if(i.asks.length){let f=We('<div class="asks"></div>');i.asks.forEach(([g],_)=>{let b=We("<button></button>");b.textContent=g,b.dataset.a=_,f.append(b)}),e.insertBefore(f,c);let d=await new Promise(g=>f.onclick=_=>{let b=_.target.closest("button");b&&g(+b.dataset.a)});if(bt.tap(),f.remove(),!s()||(await u(i.asks[d][1]),!s())||(await se(_e?50:450),await u(i.then),!s()))return}o.textContent="Call ended",clearInterval(a),await se(_e?100:1100),s()&&cr()}}}function Xl(){let i=Sl[it.role].filter(e=>Pi("calls",e.id)),t=jr[it.role].filter(e=>Pi("txt",e.id));yn("list tel",`<header>${jn}<h2>Phone</h2></header><div class="body rows">${t.map(e=>`<button data-t="${e.id}"><b>${e.who}</b><small>${rt.txt[e.id].r!==void 0?e.asks[rt.txt[e.id].r][1]:e.msgs.at(-1)}</small></button>`).join("")}${i.map(e=>{let n=rt.calls[e.id];return`<button data-v="${e.id}"><b>${e.who}</b><small>${n==="vm"?"New voicemail":n==="heard"?"Voicemail":"Play the call back"}</small></button>`}).join("")}${!t.length&&!i.length?'<p class="none">No calls and no texts yet.</p>':""}</div>`),G("#sheet .rows").onclick=e=>{let n=e.target.closest("button");n&&(n.dataset.t?kl(jr[it.role].find(s=>s.id===n.dataset.t)):vy(i.find(s=>s.id===n.dataset.v)))}}function vy(i){rt.calls[i.id]==="vm"&&(rt.calls[i.id]="heard"),ue(),dr(),yn("list vm",`<header>${jn}<h2>${i.who}</h2></header><div class="body"><div class="wave">${Array.from({length:44},(t,e)=>`<i style="height:${14+Math.abs(Math.sin(e*1.7)*Math.cos(e*.6))*46|0}px"></i>`).join("")}</div><button class="go" id="pl">Play message</button><details><summary>Read as text</summary>${i.vm.map(t=>`<p>${lo(t)}</p>`).join("")}</details></div>`),Ie.end=()=>{Rl++,sr()},G("#sheet .bk").onclick=Xl,G("#pl").onclick=async()=>{let t=++Rl,e=G(".wave"),n=G("#pl");e.classList.add("on"),n.textContent="Playing";for(let s of i.vm){if(t!==Rl)return;await Zr(s,{secs:ys[s]})}t===Rl&&(e.classList.remove("on"),n.textContent="Play again")}}var Rl=0;function kl(i){let t=rt.txt[i.id];t.read=1,ue(),dr();let e=t.r!==void 0;yn("sms",`<header>${jn}<h2>${i.who}</h2></header><div class="body chat">${i.msgs.map(s=>`<p>${s}</p>`).join("")}${e?`<p class="me">${i.asks[t.r][0]}</p>${t.back?`<p>${i.asks[t.r][1]}</p>`:'<p class="dots"><i></i><i></i><i></i></p>'}`:""}</div>${e?"":`<footer class="asks">${i.asks.map((s,r)=>`<button data-a="${r}">${s[0]}</button>`).join("")}</footer>`}`),G("#sheet .bk").onclick=Xl;let n=G("#sheet footer");n&&(n.onclick=s=>{let r=s.target.closest("[data-a]");r&&(t.r=+r.dataset.a,ue(),bt.tap(),kl(i),setTimeout(()=>{t.back=1,ue(),Ie?.k==="sms"&&(bt.mail(),kl(i))},_e?200:2100))})}var Pp=()=>{let i=fi(Nn),t=i==="below"?"above":"below";return Qe[i]?.vw&&(Yn(i)||!Qe[t]?.vw)?Qe[i].vw:Qe[t]?.vw||Qe[i]?.vw};async function yy(){Ln.innerHTML='<div id="game" class="bigscreen"><div id="view"></div><div class="vig"></div><div id="still" hidden></div><div id="hud"><div id="link"><i></i><span></span></div></div><div id="caption" role="status"></div><div id="sheet" hidden></div></div>',ep();let i=Pp();if(await Jn(i?.n||"H",!0,i?.at),mt.lock=!0,zl(),wt("out"))return Zh(1);co()}var Bf={nine:cp,keys:hp,pics:up,cup:dp,pegs:fp,boxes:Yh,"cam tape":Hh,reelr:pp,table:mp,safe:Jh,pulls:_p,bells:xp},lr="",kf="",Oh=0,zf="";function co(){let i=Pp();if(!i||!mt||wt("out")||mt.off)return;if(mt.lock=!0,mt.remote=i,i.n&&i.n!==Se){if(Dn)return;mt.remote=null,lr="",Jn(i.n,!1,i.at).then(()=>{mt.lock=!0,co()});return}let t=Qe.below?.pull;t&&t.n!==Oh&&(Oh&&Se==="L"&&vp(t),Oh=t.n);let e=Fl().join("");if(e!==zf&&(zf=e,qh()),i.s!==lr&&(lr=i.s,ze(!0),Bf[lr]&&(Bf[lr](),G("#still").inert=!0)),ae?.paint?.(),i.d!==kf){kf=i.d,Ie&&un();let[n,s]=(i.d||"").split(":");if(n==="doc"&&Yi[s])yn("doc",`<header><h2>${Yi[s].t}</h2></header><div class="body">${Ap(s)}</div>`);else if(n==="mail"){let r=[...vs.below,...vs.above].find(o=>o.id===s);r&&yn("mail",`<header><h2>Post</h2></header><div class="body msg"><h1>${r.subject}</h1><div class="mbody">${r.html}</div></div>`)}}}setInterval(()=>{if(Dt()||!mt||!Se||!Yn("screen"))return;let i=JSON.stringify(jf());i!==Hf&&(Hf=i,ie())},100);var Hf="";if(Ss.has("preview")){document.body.classList.add("preview");let i="T"+Math.random().toString(36).slice(2,7).toUpperCase();Ln.innerHTML=["below","screen","above"].map(t=>`<iframe class="${t}" title="${t}" src="?local&room=${i}&role=${t}&with=any" allow="autoplay"></iframe>`).join("")}else"ontouchstart"in window&&document.addEventListener("gesturestart",i=>i.preventDefault()),Kf();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
