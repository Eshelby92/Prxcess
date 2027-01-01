var Jy=Object.defineProperty;var Ni=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var $E=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},L0=(i,t)=>{for(var e in t)Jy(i,e,{get:t[e],enumerable:!0})};function Ky(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function D0(i,t){let e=i.length;for(i.push(t);e>0;){let n=e-1>>1;if(i[n]<=t)break;i[e]=i[n],e=n}i[e]=t}function N0(i){let t=i[0],e=i.pop(),n=i.length;if(n===0)return t;let s=0,r;for(;(r=2*s+1)<n&&(r+1<n&&i[r+1]<i[r]&&r++,!(i[r]>=e));)i[s]=i[r],s=r;return i[s]=e,t}function da(i,t){return new Xx[i](t)}function qx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function va(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function rm(){let i=va("canvas");return i.style.display="block",i}function Yx(i){Ts=i}function $x(){return Ts}function Ma(...i){let t="THREE."+i.shift();Ts?Ts("log",t,...i):console.log(t,...i)}function Zx(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function vt(...i){i=Zx(i);let t="THREE."+i.shift();if(Ts)Ts("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ut(...i){i=Zx(i);let t="THREE."+i.shift();if(Ts)Ts("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function fn(...i){let t=i.join(" ");t in U0||(U0[t]=!0,vt(...i))}function Jx(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function oi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[t&255]+vn[t>>8&255]+"-"+vn[t>>16&15|64]+vn[t>>24&255]+"-"+vn[e&63|128]+vn[e>>8&255]+"-"+vn[e>>16&255]+vn[e>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function qt(i,t,e){return Math.max(t,Math.min(e,i))}function am(i,t){return(i%t+t)%t}function jy(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Qy(i,t,e){return i!==t?(e-i)/(t-i):0}function Yo(i,t,e){return(1-e)*i+e*t}function tv(i,t,e,n){return Yo(i,t,1-Math.exp(-e*n))}function ev(i,t=1){return t-Math.abs(am(i,t*2)-t)}function nv(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function iv(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function sv(i,t){return i+Math.floor(Math.random()*(t-i+1))}function rv(i,t){return i+Math.random()*(t-i)}function av(i){return i*(.5-Math.random())}function ov(i){i!==void 0&&(F0=i);let t=F0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function lv(i){return i*cr}function cv(i){return i*ur}function hv(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function uv(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function qc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function dv(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*f,o*h,o*c);break;default:vt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function kd(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function om(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=kd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function lm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=kd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function fv(){let i={enabled:!0,workingColorSpace:_a,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Se&&(s.r=rs(s.r),s.g=rs(s.g),s.b=rs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Se&&(s.r=pa(s.r),s.g=pa(s.g),s.b=pa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qi?ya:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_a]:{primaries:t,whitePoint:n,transfer:ya,toXYZ:B0,fromXYZ:z0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:t,whitePoint:n,transfer:Se,toXYZ:B0,fromXYZ:z0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),i}function rs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function pa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Cf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(vt("Texture: Unable to serialize Texture."),{})}function Nf(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function Gf(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){tr.fromArray(i,r);let o=s.x*Math.abs(tr.x)+s.y*Math.abs(tr.y)+s.z*Math.abs(tr.z),l=t.dot(tr),c=e.dot(tr),h=n.dot(tr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function $0(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=oi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}function bh(i,t,e,n,s,r){ra.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Oo.x=r*ra.x-s*ra.y,Oo.y=s*ra.x+r*ra.y):Oo.copy(ra),i.copy(t),i.x+=Oo.x,i.y+=Oo.y,i.applyMatrix4(t_)}function Iv(i,t,e,n,s,r,a,o){let l;if(t.side===un?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===us,o),l===null)return null;Uh.copy(o),Uh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Uh);return c<e.near||c>e.far?null:{distance:c,point:Uh.clone(),object:i}}function Fh(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Rh),i.getVertexAttribute("position",l,Ch),i.getVertexAttribute("position",c,Ih);let h=Iv(i,t,e,n,Rh,Ch,Ih,ig);if(h){let u=new P;Es.getBarycoord(ig,Rh,Ch,Ih,u),s&&(i.getVertexAttribute("uv",o,Ph),i.getVertexAttribute("uv",l,Lh),i.getVertexAttribute("uv",c,Dh),h.uv=new tt().addScaledVector(Ph,u.x).addScaledVector(Lh,u.y).addScaledVector(Dh,u.z)),r&&(i.getVertexAttribute("uv1",o,Ph),i.getVertexAttribute("uv1",l,Lh),i.getVertexAttribute("uv1",c,Dh),h.uv1=new tt().addScaledVector(Ph,u.x).addScaledVector(Lh,u.y).addScaledVector(Dh,u.z)),a&&(i.getVertexAttribute("normal",o,tg),i.getVertexAttribute("normal",l,eg),i.getVertexAttribute("normal",c,ng),h.normal=new P().addScaledVector(tg,u.x).addScaledVector(eg,u.y).addScaledVector(ng,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new P,materialIndex:0};Es.getNormal(Rh,Ch,Ih,d.normal),h.face=d,h.barycoord=u}return h}function Nv(i,t){return i-t}function Uv(i,t){return i.z-t.z}function Fv(i,t){return t.z-i.z}function Vv(i,t,e=0){let n=t.itemSize;if(i.isInterleavedBufferAttribute||i.array.constructor!==t.array.constructor){let s=i.count;for(let r=0;r<s;r++)for(let a=0;a<n;a++)t.setComponent(r+e,a,i.getComponent(r,a))}else t.array.set(i.array,e*n);t.needsUpdate=!0}function Oi(i,t){if(i.constructor!==t.constructor){let e=Math.min(i.length,t.length);for(let n=0;n<e;n++)t[n]=i[n]}else{let e=Math.min(i.length,t.length);t.set(new i.constructor(i.buffer,0,e))}}function Hh(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(_u.fromBufferAttribute(o,s),yu.fromBufferAttribute(o,r),e.distanceSqToSegment(_u,yu,Qf,mg)>n)return;Qf.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Qf);if(!(c<t.near||c>t.far))return{distance:c,point:mg.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}function yg(i,t,e,n,s,r,a){let o=dp.distanceSqToPoint(i);if(o<e){let l=new P;dp.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}function cm(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}function Sg(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Gv(i,t){let e=1-i;return e*e*t}function Hv(i,t){return 2*(1-i)*i*t}function Wv(i,t){return i*i*t}function $o(i,t,e,n){return Gv(i,t)+Hv(i,e)+Wv(i,n)}function Xv(i,t){let e=1-i;return e*e*e*t}function qv(i,t){let e=1-i;return 3*e*e*i*t}function Yv(i,t){return 3*(1-i)*i*i*t}function $v(i,t){return i*i*i*t}function Zo(i,t,e,n,s){return Xv(i,t)+qv(i,e)+Yv(i,n)+$v(i,s)}function Zv(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=e_(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=t1(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let d=e;d<s;d+=e){let f=i[d],p=i[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return wl(r,a,e,o,l,c,0),a}function e_(i,t,e,n,s){let r;if(s===u1(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=bg(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=bg(a/n|0,i[a],i[a+1],r);return r&&Ba(r,r.next)&&(El(r),r=r.next),r}function vr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ba(e,e.next)||ze(e.prev,e,e.next)===0)){if(El(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function wl(i,t,e,n,s,r,a){if(!i)return;!a&&r&&r1(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Kv(i,n,s,r):Jv(i)){t.push(l.i,i.i,c.i),El(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=jv(vr(i),t),wl(i,t,e,n,s,r,2)):a===2&&Qv(i,t,e,n,s,r):wl(vr(i),t,e,n,s,r,1);break}}}function Jv(i){let t=i.prev,e=i,n=i.next;if(ze(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Wo(s,o,r,l,a,c,p.x,p.y)&&ze(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Kv(i,t,e,n){let s=i.prev,r=i,a=i.next;if(ze(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),x=Math.max(o,l,c),m=Math.max(h,u,d),g=fp(f,p,t,e,n),y=fp(x,m,t,e,n),M=i.prevZ,v=i.nextZ;for(;M&&M.z>=g&&v&&v.z<=y;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Wo(o,h,l,u,c,d,M.x,M.y)&&ze(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=f&&v.x<=x&&v.y>=p&&v.y<=m&&v!==s&&v!==a&&Wo(o,h,l,u,c,d,v.x,v.y)&&ze(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=g;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Wo(o,h,l,u,c,d,M.x,M.y)&&ze(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=m&&v!==s&&v!==a&&Wo(o,h,l,u,c,d,v.x,v.y)&&ze(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function jv(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ba(n,s)&&i_(n,e,e.next,s)&&Tl(n,s)&&Tl(s,n)&&(t.push(n.i,e.i,s.i),El(e),El(e.next),e=i=s),e=e.next}while(e!==i);return vr(e)}function Qv(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&l1(a,o)){let l=s_(a,o);a=vr(a,a.next),l=vr(l,l.next),wl(a,t,e,n,s,r,0),wl(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function t1(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=e_(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(o1(c))}s.sort(e1);for(let r=0;r<s.length;r++)e=n1(s[r],e);return e}function e1(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function n1(i,t){let e=i1(i,t);if(!e)return t;let n=s_(e,i);return vr(n,n.next),vr(e,e.next)}function i1(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Ba(i,e))return e;do{if(Ba(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&n_(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Tl(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&s1(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function s1(i,t){return ze(i.prev,i,t.prev)<0&&ze(t.next,i,i.next)<0}function r1(i,t,e,n){let s=i;do s.z===0&&(s.z=fp(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,a1(s)}function a1(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function fp(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function o1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function n_(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Wo(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&n_(i,t,e,n,s,r,a,o)}function l1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!c1(i,t)&&(Tl(i,t)&&Tl(t,i)&&h1(i,t)&&(ze(i.prev,i,t.prev)||ze(i,t.prev,t))||Ba(i,t)&&ze(i.prev,i,i.next)>0&&ze(t.prev,t,t.next)>0)}function ze(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ba(i,t){return i.x===t.x&&i.y===t.y}function i_(i,t,e,n){let s=Jh(ze(i,t,e)),r=Jh(ze(i,t,n)),a=Jh(ze(e,n,i)),o=Jh(ze(e,n,t));return!!(s!==r&&a!==o||s===0&&Zh(i,e,t)||r===0&&Zh(i,n,t)||a===0&&Zh(e,i,n)||o===0&&Zh(e,t,n))}function Zh(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Jh(i){return i>0?1:i<0?-1:0}function c1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&i_(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Tl(i,t){return ze(i.prev,i,i.next)<0?ze(i,t,i.next)>=0&&ze(i,i.prev,t)>=0:ze(i,t,i.prev)<0||ze(i,i.next,t)<0}function h1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function s_(i,t){let e=pp(i.i,i.x,i.y),n=pp(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function bg(i,t,e,n){let s=pp(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function El(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function pp(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function u1(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}function wg(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Tg(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function f1(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function p1(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}function Eg(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}function Br(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Rg(s))s.isRenderTargetTexture?(vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Rg(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function wn(i){let t={};for(let e=0;e<i.length;e++){let n=Br(i[e]);for(let s in n)t[s]=n[s]}return t}function Rg(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function m1(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function hm(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}function _i(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function fa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function r_(i){function t(s,r){return i[s]-i[r]}let e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function gp(i,t,e){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=e[r]*t;for(let l=0;l!==t;++l)s[a++]=i[o+l]}return s}function a_(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(t.push(r.time),e.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(t.push(r.time),e.push(a)),r=i[s++];while(r!==void 0)}function _1(i,t,e,n,s=30){let r=i.clone();r.name=t;let a=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],h=c.getValueSize(),u=[],d=[];for(let f=0;f<c.times.length;++f){let p=c.times[f]*s;if(!(p<e||p>=n)){u.push(c.times[f]);for(let x=0;x<h;++x)d.push(c.values[f*h+x])}}u.length!==0&&(c.times=_i(u,c.times.constructor),c.values=_i(d,c.values.constructor),a.push(c))}r.tracks=a;let o=1/0;for(let l=0;l<r.tracks.length;++l)o>r.tracks[l].times[0]&&(o=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*o);return r.resetDuration(),r}function y1(i,t=0,e=i,n=30){n<=0&&(n=30);let s=e.tracks.length,r=t/n;for(let a=0;a<s;++a){let o=e.tracks[a],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let c=i.tracks.find(function(g){return g.name===o.name&&g.ValueTypeName===l});if(c===void 0)continue;let h=0,u=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let d=0,f=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(d=f/3);let p=o.times.length-1,x;if(r<=o.times[0]){let g=h,y=u-h;x=o.values.slice(g,y)}else if(r>=o.times[p]){let g=p*u+h,y=g+u-h;x=o.values.slice(g,y)}else{let g=o.createInterpolant();g.evaluate(r),x=g.resultBuffer.slice()}l==="quaternion"&&new Ye().fromArray(x).normalize().conjugate().toArray(x);let m=c.times.length;for(let g=0;g<m;++g)if(l==="quaternion")for(let y=0;y<f;y+=4){let M=g*f+y;Ye.multiplyQuaternionsFlat(c.values,M,x,0,c.values,M)}else{let y=g*f+d,M=f-d*2;for(let v=0;v<M;++v)c.values[y+v]-=x[v]}}return i.blendMode=Ud,i}function o_(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function v1(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function M1(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=o_(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=v1(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function Cg(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Ig(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function S1(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return br;case"vector":case"vector2":case"vector3":case"vector4":return qa;case"color":return Xa;case"quaternion":return wr;case"bool":case"boolean":return Gi;case"string":return Hi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function b1(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=S1(i.type);if(i.times===void 0){let n=[],s=[];a_(i.keys,n,s,"value"),i.times=n,i.values=s}let e;return t.parse!==void 0?e=t.parse(i):e=new t(i.name,i.times,i.values,i.interpolation),fa(i.settings)&&(e.settings={inTangents:_i(i.settings.inTangents,Float32Array),outTangents:_i(i.settings.outTangents,Float32Array)}),e}function Pg(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}function T1(){this._document.hidden===!1&&this.reset()}function Hg(i,t){return i.distance-t.distance}function Sp(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Sp(r[a],t,e,!0)}}function l_(i){let t=[];i.isBone===!0&&t.push(i);for(let e=0;e<i.children.length;e++)t.push(...l_(i.children[e]));return t}function Xe(i,t,e,n,s,r,a){su.set(s,r,a).unproject(n);let o=t[i];if(o!==void 0){let l=e.getAttribute("position");for(let c=0,h=o.length;c<h;c++)l.setXYZ(o[c],su.x,su.y,su.z)}}function V1(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function G1(i){Math.abs(i)>65504&&vt("DataUtils.toHalfFloat(): Value out of range."),i=qt(i,-65504,65504),ss.floatView[0]=i;let t=ss.uint32View[0],e=t>>23&511;return ss.baseTable[e]+((t&8388607)>>ss.shiftTable[e])}function H1(i){let t=i>>10;return ss.uint32View[0]=ss.mantissaTable[ss.offsetTable[t]+(i&1023)]+ss.exponentTable[t],ss.floatView[0]}function W1(i,t){let e=i.image&&i.image.width?i.image.width/i.image.height:1;return e>t?(i.repeat.x=1,i.repeat.y=e/t,i.offset.x=0,i.offset.y=(1-i.repeat.y)/2):(i.repeat.x=t/e,i.repeat.y=1,i.offset.x=(1-i.repeat.x)/2,i.offset.y=0),i}function X1(i,t){let e=i.image&&i.image.width?i.image.width/i.image.height:1;return e>t?(i.repeat.x=t/e,i.repeat.y=1,i.offset.x=(1-i.repeat.x)/2,i.offset.y=0):(i.repeat.x=1,i.repeat.y=e/t,i.offset.x=0,i.offset.y=(1-i.repeat.y)/2),i}function q1(i){return i.repeat.x=1,i.repeat.y=1,i.offset.x=0,i.offset.y=0,i}function Vd(i,t,e,n){let s=Y1(n);switch(e){case Dd:return i*t;case Or:return i*t/s.components*s.byteLength;case to:return i*t/s.components*s.byteLength;case ds:return i*t*2/s.components*s.byteLength;case dc:return i*t*2/s.components*s.byteLength;case Nd:return i*t*3/s.components*s.byteLength;case Pn:return i*t*4/s.components*s.byteLength;case fc:return i*t*4/s.components*s.byteLength;case eo:case no:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case io:case so:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case mc:case xc:return Math.max(i,16)*Math.max(t,8)/4;case pc:case gc:return Math.max(i,8)*Math.max(t,8)/2;case _c:case yc:case Mc:case Sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vc:case ro:case bc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ec:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Pc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Fc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Oc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Bc:case zc:case kc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Vc:case Gc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ao:case Hc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Y1(i){switch(i){case Dn:case Cd:return{byteLength:1,components:1};case Fr:case Id:case Qn:return{byteLength:2,components:1};case hc:case uc:return{byteLength:2,components:4};case jn:case cc:case pn:return{byteLength:4,components:1};case Pd:case Ld:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var bp,jg,Qg,wp,gd,Tp,tx,ex,Us,Ep,Lr,us,un,bi,Fs,Dr,xd,_d,yd,Ap,nx,Os,Rp,Cp,Ip,Pp,Lp,Dp,Np,Up,vd,Md,Fp,Op,Bp,zp,kp,Vp,Gp,Hp,Wp,Jo,Ko,jo,hr,Qo,tl,el,nl,Ka,Xp,qp,wi,Sd,bd,wd,Td,Ed,Ad,ja,ou,Yp,oc,ri,Wi,Nr,Ur,bs,Cn,ma,Pe,Qa,ix,lc,sx,Ne,Rd,rx,ai,ax,Dn,Cd,Id,Fr,cc,jn,pn,Qn,hc,uc,Bs,Pd,Ld,Dd,Nd,Pn,vi,Ti,Or,to,ds,dc,ox,fc,eo,no,io,so,pc,mc,gc,xc,_c,yc,vc,Mc,Sc,ro,bc,wc,Tc,Ec,Ac,Rc,Cc,Ic,Pc,Lc,Dc,Nc,Uc,Fc,Oc,Bc,zc,kc,Vc,Gc,ao,Hc,$p,Zp,Jp,ga,il,Xo,lu,Ms,Ss,xa,Wc,Ud,lx,cx,hx,Kp,ux,dx,fx,Xi,jp,qi,cn,_a,ya,Se,px,mx,gx,xx,qo,_x,yx,vx,Mx,Sx,bx,wx,Tx,Ex,Ax,Rx,Cx,Ix,Qp,tm,em,nm,Fd,im,sm,Od,Bd,Xc,Px,Lx,Dx,Nx,Ux,Fx,Ox,Bx,zx,zd,kn,ws,kx,Vx,Gx,Hx,Wx,Xx,U0,Ts,Kx,Vn,vn,F0,cr,ur,jx,mm,tt,Ye,gm,P,Af,O0,xm,jt,Rf,B0,z0,ue,qr,sl,pv,Zn,cu,mv,If,We,_m,xe,Sa,mn,as,hu,dr,uu,md,Yt,Yr,pi,gv,xv,gs,fh,Yn,k0,V0,Gn,fr,_v,G0,$r,ji,ph,Lo,yv,vv,H0,W0,X0,q0,Mv,Zr,Pf,Lf,Df,Ee,Jn,Sv,pr,Qx,mi,js,_t,Mn,mr,rl,gr,gi,Qi,Uf,ts,Jr,Kr,Y0,Ff,Of,Bf,zf,kf,Vf,Es,sn,es,xi,mh,jr,Qr,ta,xs,_s,Qs,Do,gh,xh,tr,bv,Ke,_h,wv,Te,du,fu,pu,mu,ba,gu,wa,xu,Rt,Tv,No,Hf,je,Ev,ei,Wf,ea,$n,Uo,Ui,yh,vh,te,xr,Rn,As,Xf,Av,Rv,ni,Cv,Qe,Ta,na,Fo,ia,sa,ra,Oo,t_,Mh,Bo,Sh,Z0,qf,J0,al,wh,K0,ol,ns,Yf,Th,Eh,os,Hn,j0,er,Ah,Q0,Rh,Ch,Ih,tg,eg,ng,Ph,Lh,Dh,$f,Nh,ig,Uh,Le,zo,sg,rg,ag,ko,Oh,Zf,og,Jf,ll,Ea,In,lg,Pv,cl,ls,aa,cg,Bh,hg,Lv,Vo,Go,hl,nr,Dv,zh,zi,ug,Aa,up,zn,Ov,Bv,zv,kh,Fi,Kf,dg,fg,kv,jf,Sn,Vh,ul,hn,_u,yu,pg,Ho,Gh,Qf,mg,Mi,gg,xg,Kn,dl,Ra,_g,dp,Wh,Xh,fl,pl,vu,Mu,_r,Su,bu,Rs,wu,Tu,ki,Ca,Ia,Cs,ml,gl,Pa,La,cs,xl,qh,Yh,tp,$h,_l,Wn,yr,yl,vg,Mg,ep,np,ip,vl,Da,Ml,Na,Sl,Ua,Fa,Oa,Eu,bl,Is,Ps,mp,ii,Al,d1,Mr,Rl,za,Vi,Cl,Il,Ls,Pl,Ll,Dl,Nl,Ul,Ag,Fl,um,g1,x1,bn,ka,Va,Ol,Bl,zl,kl,Sr,Ga,Ha,Vl,Gl,Au,hs,Hl,Wa,Wl,Xl,Ln,Gi,Xa,br,ql,wr,Hi,qa,Ds,yi,Ya,dm,gn,is,xp,si,Ru,Cu,oa,Ns,Iu,Pu,Lu,Si,Tr,sp,Lg,Dg,Er,Kh,jh,Bi,Ar,ys,Ng,Ug,qe,_p,Yl,yp,Rr,Cr,vp,Ir,$l,Zl,$a,Jl,Fg,Kl,Za,jl,Ql,tc,rp,Du,w1,Og,Bg,ap,Nu,Qh,Ja,Uu,zg,kg,ir,Fu,la,ca,Pr,ec,nc,sr,op,E1,rr,ar,Ou,ic,or,Vg,A1,lr,Bu,zu,sc,fm,R1,pm,C1,I1,P1,L1,D1,N1,U1,tu,Mp,we,ku,rc,F1,Vu,Gu,Hu,O1,Wu,Xu,Gg,qu,Yu,$u,Zu,ym,Ju,Wg,ac,Xg,eu,ha,ua,lp,B1,z1,Ku,qg,ju,vs,nu,cp,Qu,td,k1,Yg,$g,ed,nd,id,Zg,iu,Jg,sd,su,He,rd,ru,ad,od,ld,Kg,au,hp,cd,hd,ud,dd,ss,fd,pd,vm=Ni(()=>{bp="188",jg={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Qg={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},wp=0,gd=1,Tp=2,tx=3,ex=0,Us=1,Ep=2,Lr=3,us=0,un=1,bi=2,Fs=0,Dr=1,xd=2,_d=3,yd=4,Ap=5,nx=6,Os=100,Rp=101,Cp=102,Ip=103,Pp=104,Lp=200,Dp=201,Np=202,Up=203,vd=204,Md=205,Fp=206,Op=207,Bp=208,zp=209,kp=210,Vp=211,Gp=212,Hp=213,Wp=214,Jo=0,Ko=1,jo=2,hr=3,Qo=4,tl=5,el=6,nl=7,Ka=0,Xp=1,qp=2,wi=0,Sd=1,bd=2,wd=3,Td=4,Ed=5,Ad=6,ja=7,ou="attached",Yp="detached",oc=300,ri=301,Wi=302,Nr=303,Ur=304,bs=1e3,Cn=1001,ma=1002,Pe=1003,Qa=1004,ix=1004,lc=1005,sx=1005,Ne=1006,Rd=1007,rx=1007,ai=1008,ax=1008,Dn=1009,Cd=1010,Id=1011,Fr=1012,cc=1013,jn=1014,pn=1015,Qn=1016,hc=1017,uc=1018,Bs=1020,Pd=35902,Ld=35899,Dd=1021,Nd=1022,Pn=1023,vi=1026,Ti=1027,Or=1028,to=1029,ds=1030,dc=1031,ox=1032,fc=1033,eo=33776,no=33777,io=33778,so=33779,pc=35840,mc=35841,gc=35842,xc=35843,_c=36196,yc=37492,vc=37496,Mc=37488,Sc=37489,ro=37490,bc=37491,wc=37808,Tc=37809,Ec=37810,Ac=37811,Rc=37812,Cc=37813,Ic=37814,Pc=37815,Lc=37816,Dc=37817,Nc=37818,Uc=37819,Fc=37820,Oc=37821,Bc=36492,zc=36494,kc=36495,Vc=36283,Gc=36284,ao=36285,Hc=36286,$p=2200,Zp=2201,Jp=2202,ga=2300,il=2301,Xo=2302,lu=2303,Ms=2400,Ss=2401,xa=2402,Wc=2500,Ud=2501,lx=0,cx=1,hx=2,Kp=3200,ux=3201,dx=3202,fx=3203,Xi=0,jp=1,qi="",cn="srgb",_a="srgb-linear",ya="linear",Se="srgb",px="",mx="rg",gx="ga",xx=0,qo=7680,_x=7681,yx=7682,vx=7683,Mx=34055,Sx=34056,bx=5386,wx=512,Tx=513,Ex=514,Ax=515,Rx=516,Cx=517,Ix=518,Qp=519,tm=512,em=513,nm=514,Fd=515,im=516,sm=517,Od=518,Bd=519,Xc=35044,Px=35048,Lx=35040,Dx=35045,Nx=35049,Ux=35041,Fx=35046,Ox=35050,Bx=35042,zx="100",zd="300 es",kn=2e3,ws=2001,kx={COMPUTE:"compute",RENDER:"render"},Vx={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},Gx={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},Hx={TEXTURE_COMPARE:"depthTextureCompare"},Wx={NONE:0,SHARED:1,FULL:2};Xx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Xx.Float16Array=Float16Array);U0={},Ts=null;Kx={[Jo]:Jo,[jo]:el,[Qo]:Qo,[hr]:tl,[Ko]:Ko,[el]:jo,[nl]:nl,[tl]:hr},Vn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],F0=1234567,cr=Math.PI/180,ur=180/Math.PI;jx={DEG2RAD:cr,RAD2DEG:ur,generateUUID:oi,clamp:qt,euclideanModulo:am,mapLinear:jy,inverseLerp:Qy,lerp:Yo,damp:tv,pingpong:ev,smoothstep:nv,smootherstep:iv,randInt:sv,randFloat:rv,randFloatSpread:av,seededRandom:ov,degToRad:lv,radToDeg:cv,isPowerOfTwo:hv,ceilPowerOfTwo:uv,floorPowerOfTwo:qc,setQuaternionFromProperEuler:dv,normalize:lm,denormalize:om},mm=class mm{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};mm.prototype.isVector2=!0;tt=mm,Ye=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let y=Math.acos(m),M=Math.sin(y);g=Math.sin(g*y)/M,o=Math.sin(o*y)/M,l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+x*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+x*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-o*f,t[e+2]=c*p+h*f+o*d-l*u,t[e+3]=h*p-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:vt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},gm=class gm{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(O0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(O0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Af.copy(this).projectOnVector(t),this.sub(Af)}reflect(t){return this.sub(Af.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};gm.prototype.isVector3=!0;P=gm,Af=new P,O0=new Ye,xm=class xm{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=s[0],m=s[3],g=s[6],y=s[1],M=s[4],v=s[7],w=s[2],b=s[5],_=s[8];return r[0]=a*x+o*y+l*w,r[3]=a*m+o*M+l*b,r[6]=a*g+o*v+l*_,r[1]=c*x+h*y+u*w,r[4]=c*m+h*M+u*b,r[7]=c*g+h*v+u*_,r[2]=d*x+f*y+p*w,r[5]=d*m+f*M+p*b,r[8]=d*g+f*v+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=e*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return fn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Rf.makeScale(t,e)),this}rotate(t){return fn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Rf.makeRotation(-t)),this}translate(t,e){return fn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Rf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};xm.prototype.isMatrix3=!0;jt=xm,Rf=new jt,B0=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),z0=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ue=fv();sl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{qr===void 0&&(qr=va("canvas")),qr.width=t.width,qr.height=t.height;let s=qr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=qr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=va("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=rs(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(rs(e[n]/255)*255):e[n]=rs(e[n]);return{data:e,width:t.width,height:t.height}}else return vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},pv=0,Zn=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pv++}),this.uuid=oi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Cf(s[a].image)):r.push(Cf(s[a]))}else r=Cf(s);n.url=r}return e||(t.images[this.uuid]=n),n}};cu=class extends Zn{constructor(t=null){fn('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.'),super(t),this.isSource=!0}},mv=0,If=new P,We=class i extends Vn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Cn,s=Cn,r=Ne,a=ai,o=Pn,l=Dn,c=i.DEFAULT_ANISOTROPY,h=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mv++}),this.uuid=oi(),this.name="",this.source=new Zn(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(If).x}get height(){return this.source.getSize(If).y}get depth(){return this.source.getSize(If).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){vt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==oc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bs:t.x=t.x-Math.floor(t.x);break;case Cn:t.x=t.x<0?0:1;break;case ma:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bs:t.y=t.y-Math.floor(t.y);break;case Cn:t.y=t.y<0?0:1;break;case ma:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=oc;We.DEFAULT_ANISOTROPY=1;_m=class _m{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=qt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(f+1)/2,w=(g+1)/2,b=(h+d)/4,_=(u+x)/4,S=(p+m)/4;return M>v&&M>w?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=b/n,r=_/n):v>w?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=b/s,r=S/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=_/r,s=S/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this.w=qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this.w=qt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};_m.prototype.isVector4=!0;xe=_m,Sa=class extends Vn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ne,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new We({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ne,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Zn(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends Sa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},as=class extends We{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},hu=class extends mn{constructor(t=1,e=1,n=1,s={}){super(t,e,s),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new as(null,t,e,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},dr=class extends We{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},uu=class extends mn{constructor(t=1,e=1,n=1,s={}){super(t,e,s),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new dr(null,t,e,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},md=class md{constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,p,x,m)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new md().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Yr.setFromMatrixColumn(t,0).length(),r=1/Yr.setFromMatrixColumn(t,1).length(),a=1/Yr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d+x*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gv,t,xv)}lookAt(t,e,n){let s=this.elements;return Yn.subVectors(t,e),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),gs.crossVectors(n,Yn),gs.lengthSq()===0&&(Math.abs(n.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),gs.crossVectors(n,Yn)),gs.normalize(),fh.crossVectors(Yn,gs),s[0]=gs.x,s[4]=fh.x,s[8]=Yn.x,s[1]=gs.y,s[5]=fh.y,s[9]=Yn.y,s[2]=gs.z,s[6]=fh.z,s[10]=Yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],y=n[3],M=n[7],v=n[11],w=n[15],b=s[0],_=s[4],S=s[8],R=s[12],T=s[1],C=s[5],N=s[9],L=s[13],O=s[2],B=s[6],H=s[10],z=s[14],J=s[3],X=s[7],Q=s[11],dt=s[15];return r[0]=a*b+o*T+l*O+c*J,r[4]=a*_+o*C+l*B+c*X,r[8]=a*S+o*N+l*H+c*Q,r[12]=a*R+o*L+l*z+c*dt,r[1]=h*b+u*T+d*O+f*J,r[5]=h*_+u*C+d*B+f*X,r[9]=h*S+u*N+d*H+f*Q,r[13]=h*R+u*L+d*z+f*dt,r[2]=p*b+x*T+m*O+g*J,r[6]=p*_+x*C+m*B+g*X,r[10]=p*S+x*N+m*H+g*Q,r[14]=p*R+x*L+m*z+g*dt,r[3]=y*b+M*T+v*O+w*J,r[7]=y*_+M*C+v*B+w*X,r[11]=y*S+M*N+v*H+w*Q,r[15]=y*R+M*L+v*z+w*dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15],y=l*f-c*d,M=o*f-c*u,v=o*d-l*u,w=a*f-c*h,b=a*d-l*h,_=a*u-o*h;return e*(x*y-m*M+g*v)-n*(p*y-m*w+g*b)+s*(p*M-x*w+g*_)-r*(p*v-x*b+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],y=e*o-n*a,M=e*l-s*a,v=e*c-r*a,w=n*l-s*o,b=n*c-r*o,_=s*c-r*l,S=h*x-u*p,R=h*m-d*p,T=h*g-f*p,C=u*m-d*x,N=u*g-f*x,L=d*g-f*m,O=y*L-M*N+v*C+w*T-b*R+_*S;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/O;return t[0]=(o*L-l*N+c*C)*B,t[1]=(s*N-n*L-r*C)*B,t[2]=(x*_-m*b+g*w)*B,t[3]=(d*b-u*_-f*w)*B,t[4]=(l*T-a*L-c*R)*B,t[5]=(e*L-s*T+r*R)*B,t[6]=(m*v-p*_-g*M)*B,t[7]=(h*_-d*v+f*M)*B,t[8]=(a*N-o*T+c*S)*B,t[9]=(n*T-e*N-r*S)*B,t[10]=(p*b-x*v+g*y)*B,t[11]=(u*v-h*b-f*y)*B,t[12]=(o*R-a*C-l*S)*B,t[13]=(e*C-n*R+s*S)*B,t[14]=(x*M-p*w-m*y)*B,t[15]=(h*w-u*M+d*y)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,x=a*h,m=a*u,g=o*u,y=l*c,M=l*h,v=l*u,w=n.x,b=n.y,_=n.z;return s[0]=(1-(x+g))*w,s[1]=(f+v)*w,s[2]=(p-M)*w,s[3]=0,s[4]=(f-v)*b,s[5]=(1-(d+g))*b,s[6]=(m+y)*b,s[7]=0,s[8]=(p+M)*_,s[9]=(m-y)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Yr.set(s[0],s[1],s[2]).length(),o=Yr.set(s[4],s[5],s[6]).length(),l=Yr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),pi.copy(this);let c=1/a,h=1/o,u=1/l;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=h,pi.elements[5]*=h,pi.elements[6]*=h,pi.elements[8]*=u,pi.elements[9]*=u,pi.elements[10]*=u,e.setFromRotationMatrix(pi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=kn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===kn)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===ws)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=kn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===kn)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===ws)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};md.prototype.isMatrix4=!0;Yt=md,Yr=new P,pi=new Yt,gv=new P(0,0,0),xv=new P(1,1,1),gs=new P,fh=new P,Yn=new P,k0=new Yt,V0=new Ye,Gn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return k0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(k0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return V0.setFromEuler(this),this.setFromQuaternion(V0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";fr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},_v=0,G0=new P,$r=new Ye,ji=new Yt,ph=new P,Lo=new P,yv=new P,vv=new Ye,H0=new P(1,0,0),W0=new P(0,1,0),X0=new P(0,0,1),q0={type:"added"},Mv={type:"removed"},Zr={type:"childadded",child:null},Pf={type:"childremoved",child:null},Lf=!0,Df=!0,Ee=class i extends Vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_v++}),this.uuid=oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new P,e=new Gn,n=new Ye,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Yt},normalMatrix:{value:new jt}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=Lf,this.matrixWorldAutoUpdate=Df,this.matrixWorldNeedsUpdate=!1,this.layers=new fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $r.setFromAxisAngle(t,e),this.quaternion.multiply($r),this}rotateOnWorldAxis(t,e){return $r.setFromAxisAngle(t,e),this.quaternion.premultiply($r),this}rotateX(t){return this.rotateOnAxis(H0,t)}rotateY(t){return this.rotateOnAxis(W0,t)}rotateZ(t){return this.rotateOnAxis(X0,t)}translateOnAxis(t,e){return G0.copy(t).applyQuaternion(this.quaternion),this.position.add(G0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(H0,t)}translateY(t){return this.translateOnAxis(W0,t)}translateZ(t){return this.translateOnAxis(X0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ph.copy(t):ph.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(Lo,ph,this.up):ji.lookAt(ph,Lo,this.up),this.quaternion.setFromRotationMatrix(ji),s&&(ji.extractRotation(s.matrixWorld),$r.setFromRotationMatrix(ji),this.quaternion.premultiply($r.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ut("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(q0),Zr.child=t,this.dispatchEvent(Zr),Zr.child=null):Ut("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Mv),Pf.child=t,this.dispatchEvent(Pf),Pf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(q0),Zr.child=t,this.dispatchEvent(Zr),Zr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,t,yv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,vv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return fn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Lf}static set DEFAULT_MATRIX_AUTO_UPDATE(t){fn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Lf=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return fn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Df}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){fn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Df=t}};Ee.DEFAULT_UP=new P(0,1,0);Jn=class extends Ee{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sv={type:"move"},pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Jn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Qx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},js={h:0,s:0,l:0};_t=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ue.workingColorSpace){if(t=am(t,1),e=qt(e,0,1),n=qt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Nf(a,r,t+1/3),this.g=Nf(a,r,t),this.b=Nf(a,r,t-1/3)}return ue.colorSpaceToWorking(this,s),this}setStyle(t,e=cn){function n(r){r!==void 0&&parseFloat(r)<1&&vt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:vt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=cn){let n=Qx[t.toLowerCase()];return n!==void 0?this.setHex(n,e):vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=rs(t.r),this.g=rs(t.g),this.b=rs(t.b),this}copyLinearToSRGB(t){return this.r=pa(t.r),this.g=pa(t.g),this.b=pa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=cn){return ue.workingToColorSpace(Mn.copy(this),t),Math.round(qt(Mn.r*255,0,255))*65536+Math.round(qt(Mn.g*255,0,255))*256+Math.round(qt(Mn.b*255,0,255))}getHexString(t=cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(Mn.copy(this),e);let n=Mn.r,s=Mn.g,r=Mn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(Mn.copy(this),e),t.r=Mn.r,t.g=Mn.g,t.b=Mn.b,t}getStyle(t=cn){ue.workingToColorSpace(Mn.copy(this),t);let e=Mn.r,n=Mn.g,s=Mn.b;return t!==cn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(mi),this.setHSL(mi.h+t,mi.s+e,mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(mi),t.getHSL(js),mi.s===0&&(mi.h=js.h),js.s===0&&(js.h=mi.h);let n=Yo(mi.h,js.h,e),s=Yo(mi.s,js.s,e),r=Yo(mi.l,js.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new _t;_t.NAMES=Qx;mr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new _t(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},rl=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new _t(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},gr=class extends Ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},gi=new P,Qi=new P,Uf=new P,ts=new P,Jr=new P,Kr=new P,Y0=new P,Ff=new P,Of=new P,Bf=new P,zf=new xe,kf=new xe,Vf=new xe,Es=class i{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),gi.subVectors(t,e),s.cross(gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){gi.subVectors(s,e),Qi.subVectors(n,e),Uf.subVectors(t,e);let a=gi.dot(gi),o=gi.dot(Qi),l=gi.dot(Uf),c=Qi.dot(Qi),h=Qi.dot(Uf),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ts)===null?!1:ts.x>=0&&ts.y>=0&&ts.x+ts.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ts.x),l.addScaledVector(a,ts.y),l.addScaledVector(o,ts.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return zf.setScalar(0),kf.setScalar(0),Vf.setScalar(0),zf.fromBufferAttribute(t,e),kf.fromBufferAttribute(t,n),Vf.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(zf,r.x),a.addScaledVector(kf,r.y),a.addScaledVector(Vf,r.z),a}static isFrontFacing(t,e,n,s){return gi.subVectors(n,e),Qi.subVectors(t,e),gi.cross(Qi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gi.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),gi.cross(Qi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Jr.subVectors(s,n),Kr.subVectors(r,n),Ff.subVectors(t,n);let l=Jr.dot(Ff),c=Kr.dot(Ff);if(l<=0&&c<=0)return e.copy(n);Of.subVectors(t,s);let h=Jr.dot(Of),u=Kr.dot(Of);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Jr,a);Bf.subVectors(t,r);let f=Jr.dot(Bf),p=Kr.dot(Bf);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Kr,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Y0.subVectors(r,s),o=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(Y0,o);let g=1/(m+x+d);return a=x*g,o=d*g,e.copy(n).addScaledVector(Jr,a).addScaledVector(Kr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},sn=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,xi):xi.fromBufferAttribute(r,a),xi.applyMatrix4(t.matrixWorld),this.expandByPoint(xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),mh.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mh.copy(n.boundingBox)),mh.applyMatrix4(t.matrixWorld),this.union(mh)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,xi),xi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Do),gh.subVectors(this.max,Do),jr.subVectors(t.a,Do),Qr.subVectors(t.b,Do),ta.subVectors(t.c,Do),!Gf(bv,jr,Qr,ta,gh)))return!1;xs.subVectors(Qr,jr),_s.subVectors(ta,Qr),Qs.subVectors(jr,ta);let e=[0,-xs.z,xs.y,0,-_s.z,_s.y,0,-Qs.z,Qs.y,xs.z,0,-xs.x,_s.z,0,-_s.x,Qs.z,0,-Qs.x,-xs.y,xs.x,0,-_s.y,_s.x,0,-Qs.y,Qs.x,0];return Gf(e,jr,Qr,ta,gh)?(xh.crossVectors(xs,_s),e=[xh.x,xh.y,xh.z],Gf(e,jr,Qr,ta,gh)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(es),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},es=[new P,new P,new P,new P,new P,new P,new P,new P],xi=new P,mh=new sn,jr=new P,Qr=new P,ta=new P,xs=new P,_s=new P,Qs=new P,Do=new P,gh=new P,xh=new P,tr=new P,bv=[1,0,0,0,1,0,0,0,1];Ke=new P,_h=new tt,wv=0,Te=class extends Vn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xc,this.updateRanges=[],this.gpuType=pn,this.version=0,this._normalizationScale=t!==void 0?kd(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)_h.fromBufferAttribute(this,e),_h.applyMatrix3(t),this.setXY(e,_h.x,_h.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix3(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):om(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):lm(t,this.array)}},du=class extends Te{constructor(t,e,n){super(new Int8Array(t),e,n)}},fu=class extends Te{constructor(t,e,n){super(new Uint8Array(t),e,n)}},pu=class extends Te{constructor(t,e,n){super(new Uint8ClampedArray(t),e,n)}},mu=class extends Te{constructor(t,e,n){super(new Int16Array(t),e,n)}},ba=class extends Te{constructor(t,e,n){super(new Uint16Array(t),e,n)}},gu=class extends Te{constructor(t,e,n){super(new Int32Array(t),e,n)}},wa=class extends Te{constructor(t,e,n){super(new Uint32Array(t),e,n)}},xu=class extends Te{constructor(t,e,n){typeof Float16Array<"u"?super(new Float16Array(t),e,n):(fn("Float16BufferAttribute: Float16Array is not supported. Falling back to Float32Array."),super(new Float32Array(t),e,n)),this.isFloat16BufferAttribute=!0}},Rt=class extends Te{constructor(t,e,n){super(new Float32Array(t),e,n)}},Tv=new sn,No=new P,Hf=new P,je=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Tv.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;No.subVectors(t,this.center);let e=No.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(No,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(No.copy(t.center).add(Hf)),this.expandByPoint(No.copy(t.center).sub(Hf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ev=0,ei=new Yt,Wf=new Ee,ea=new P,$n=new sn,Uo=new sn,Ui=new P,yh=new P,vh=new P,te=class i extends Vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ev++}),this.uuid=oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ky(t)?wa:ba)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ei.makeRotationFromQuaternion(t),this.applyMatrix4(ei),this}rotateX(t){return ei.makeRotationX(t),this.applyMatrix4(ei),this}rotateY(t){return ei.makeRotationY(t),this.applyMatrix4(ei),this}rotateZ(t){return ei.makeRotationZ(t),this.applyMatrix4(ei),this}translate(t,e,n){return ei.makeTranslation(t,e,n),this.applyMatrix4(ei),this}scale(t,e,n){return ei.makeScale(t,e,n),this.applyMatrix4(ei),this}lookAt(t){return Wf.lookAt(t),Wf.updateMatrix(),this.applyMatrix4(Wf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ea).negate(),this.translate(ea.x,ea.y,ea.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Rt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(yh.addVectors(this.boundingBox.min,$n.min),vh.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(yh),this.boundingBox.expandByPoint(vh)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new je);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if($n.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Uo.setFromBufferAttribute(o),this.morphTargetsRelative?(yh.addVectors($n.min,Uo.min),vh.addVectors($n.max,Uo.max),$n.expandByPoint(yh),$n.expandByPoint(vh)):($n.expandByPoint(Uo.min),$n.expandByPoint(Uo.max))}$n.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ui.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ui));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ui.fromBufferAttribute(o,c),l&&(ea.fromBufferAttribute(t,c),Ui.add(ea)),s=Math.max(s,n.distanceToSquared(Ui))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Te(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new P,l[R]=new P;let h=new P,u=new P,d=new P,f=new tt,p=new tt,x=new tt,m=new P,g=new P;function y(R,T,C){c[R]=c[T]=c[C]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,T),d.fromBufferAttribute(n,C),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,T),x.fromBufferAttribute(r,C),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let N=1/(p.x*x.y-x.x*p.y);isFinite(N)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(N),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(N),o[R].add(m),o[T].add(m),o[C].add(m),l[R].add(g),l[T].add(g),l[C].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,T=M.length;R<T;++R){let C=M[R],N=C.start,L=C.count;for(let O=N,B=Math.min(t.count,N+L);O<B;O+=3)y(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let v=new P,w=new P,b=new P,_=new P;function S(R){b.fromBufferAttribute(s,R),_.copy(b);let T=o[R];v.copy(T),v.sub(b.multiplyScalar(b.dot(T))).normalize(),v.lengthSq()===0&&(Math.abs(_.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(_,v).normalize()),w.crossVectors(_,T);let N=w.dot(l[R])<0?-1:1;a.setXYZW(R,v.x,v.y,v.z,N)}for(let R=0,T=n.count;R<T;++R)c[R]&&S(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Te(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ui.fromBufferAttribute(t,e),Ui.normalize(),t.setXYZ(e,Ui.x,Ui.y,Ui.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new Te(d,h,u)}if(this.index===null)return vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},xr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Xc,this.updateRanges=[],this.version=0,this.uuid=oi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=$0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=$0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};Rn=new P,As=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?kd(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Rn.fromBufferAttribute(this,e),Rn.applyMatrix4(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Rn.fromBufferAttribute(this,e),Rn.applyNormalMatrix(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Rn.fromBufferAttribute(this,e),Rn.transformDirection(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ma("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Te(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ma("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):om(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):lm(t,this.data.array)}},Xf=new P,Av=new P,Rv=new jt,ni=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Xf.subVectors(n,e).cross(Av.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Xf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Rv.getNormalMatrix(t),s=this.coplanarPoint(Xf).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Cv=0,Qe=class extends Vn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cv++}),this.uuid=oi(),this.name="",this.type="Material",this.blending=Dr,this.side=us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vd,this.blendDst=Md,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _t(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qo,this.stencilZFail=qo,this.stencilZPass=qo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){vt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new _t().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ni().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new tt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new tt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ta=class extends Qe{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new _t(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fo=new P,ia=new P,sa=new P,ra=new tt,Oo=new tt,t_=new Yt,Mh=new P,Bo=new P,Sh=new P,Z0=new tt,qf=new tt,J0=new tt,al=class extends Ee{constructor(t=new Ta){if(super(),this.isSprite=!0,this.type="Sprite",na===void 0){na=new te;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new xr(e,5);na.setIndex([0,1,2,0,2,3]),na.setAttribute("position",new As(n,3,0,!1)),na.setAttribute("uv",new As(n,2,3,!1))}this.geometry=na,this.material=t,this.center=new tt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ut('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ia.setFromMatrixScale(this.matrixWorld),t_.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),sa.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ia.multiplyScalar(-sa.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;bh(Mh.set(-.5,-.5,0),sa,a,ia,s,r),bh(Bo.set(.5,-.5,0),sa,a,ia,s,r),bh(Sh.set(.5,.5,0),sa,a,ia,s,r),Z0.set(0,0),qf.set(1,0),J0.set(1,1);let o=t.ray.intersectTriangle(Mh,Bo,Sh,!1,Fo);if(o===null&&(bh(Bo.set(-.5,.5,0),sa,a,ia,s,r),qf.set(0,1),o=t.ray.intersectTriangle(Mh,Sh,Bo,!1,Fo),o===null))return;let l=t.ray.origin.distanceTo(Fo);l<t.near||l>t.far||e.push({distance:l,point:Fo.clone(),uv:Es.getInterpolation(Fo,Mh,Bo,Sh,Z0,qf,J0,new tt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};wh=new P,K0=new P,ol=class extends Ee{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,s=e.length;n<s;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this.transition=t.transition,this}addLevel(t,e=0,n=0){e=Math.abs(e);let s=this.levels,r;for(r=0;r<s.length&&!(e<s[r].distance);r++);return s.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let s=e.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,s;for(n=1,s=e.length;n<s;n++){let r=e[n].distance;if(e[n].object.visible&&this.transition===!1&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){wh.setFromMatrixPosition(this.matrixWorld);let s=t.ray.origin.distanceTo(wh);this.getObjectForDistance(s).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){wh.setFromMatrixPosition(t.matrixWorld),K0.setFromMatrixPosition(this.matrixWorld);let n=wh.distanceTo(K0)/t.zoom;e[0].object.visible=!0;let s,r;for(s=1,r=e.length;s<r;s++){let a=e[s].distance;if(e[s].object.visible&&this.transition===!1&&(a-=a*e[s].hysteresis),n>=a)e[s-1].object.visible=!1,e[s].object.visible=!0;else break}if(this._currentLevel=s-1,this._transitionProgress=0,this.transition===!0&&s<r&&e[s].hysteresis>0){let a=e[s].distance,o=a*(1-Math.min(e[s].hysteresis,1));n>o&&(e[s].object.visible=!0,this._transitionProgress=(n-o)/(a-o),s++)}for(;s<r;s++)e[s].object.visible=!1}}toJSON(t){let e=super.toJSON(t);e.object.autoUpdate=this.autoUpdate,e.object.transition=this.transition,e.object.levels=[];let n=this.levels;for(let s=0,r=n.length;s<r;s++){let a=n[s];e.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return e}},ns=new P,Yf=new P,Th=new P,Eh=new P,os=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ns)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ns.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ns.copy(this.origin).addScaledVector(this.direction,e),ns.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Yf.copy(t).add(e).multiplyScalar(.5),Th.copy(e).sub(t).normalize(),Eh.copy(this.origin).sub(Yf);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Th),o=Eh.dot(this.direction),l=-Eh.dot(Th),c=Eh.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Yf).addScaledVector(Th,d),f}intersectSphere(t,e){if(t.radius<0)return null;ns.subVectors(t.center,this.origin);let n=ns.dot(this.direction),s=ns.dot(ns)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ns)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=n.x-a.x,y=n.y-a.y,M=n.z-a.z,v=Math.abs(l),w=Math.abs(c),b=Math.abs(h),_,S,R,T,C,N,L,O,B,H,z,J;if(v>=w&&v>=b?(R=l,N=u,B=p,J=g,l>=0?(_=c,S=h,T=d,C=f,L=x,O=m,H=y,z=M):(_=h,S=c,T=f,C=d,L=m,O=x,H=M,z=y)):w>=b?(R=c,N=d,B=x,J=y,c>=0?(_=h,S=l,T=f,C=u,L=m,O=p,H=M,z=g):(_=l,S=h,T=u,C=f,L=p,O=m,H=g,z=M)):(R=h,N=f,B=m,J=M,h>=0?(_=l,S=c,T=u,C=d,L=p,O=x,H=g,z=y):(_=c,S=l,T=d,C=u,L=x,O=p,H=y,z=g)),R===0)return null;let X=_/R,Q=S/R,dt=1/R,Ct=T-X*N,Qt=C-Q*N,Y=L-X*B,St=O-Q*B,Pt=H-X*J,Gt=z-Q*J,bt=Pt*St-Gt*Y,Ht=Ct*Gt-Qt*Pt,Fe=Y*Qt-St*Ct;if(s){if(bt<0||Ht<0||Fe<0)return null}else if((bt<0||Ht<0||Fe<0)&&(bt>0||Ht>0||Fe>0))return null;let Wt=bt+Ht+Fe;if(Wt===0)return null;let ae=dt*(bt*N+Ht*B+Fe*J);return(Wt>0?ae<0:ae>0)?null:this.at(ae/Wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Hn=class extends Qe{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=Ka,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},j0=new Yt,er=new os,Ah=new je,Q0=new P,Rh=new P,Ch=new P,Ih=new P,tg=new P,eg=new P,ng=new P,Ph=new tt,Lh=new tt,Dh=new tt,$f=new xe,Nh=new xe,ig=new P,Uh=new P,Le=class extends Ee{constructor(t=new te,e=new Hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Nh.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&($f.fromBufferAttribute(a[c],e),o?Nh.addScaledVector($f,u):Nh.addScaledVector($f.sub(n),u))}n.add(Nh)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ah.copy(n.boundingSphere),Ah.applyMatrix4(r),er.copy(t.ray).recast(t.near),!(Ah.containsPoint(er.origin)===!1&&(er.intersectSphere(Ah,Q0)===null||er.origin.distanceToSquared(Q0)>(t.far-t.near)**2))&&(j0.copy(r).invert(),er.copy(t.ray).applyMatrix4(j0),!(n.boundingBox!==null&&er.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,er)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,w=M;v<w;v+=3){let b=o.getX(v),_=o.getX(v+1),S=o.getX(v+2);s=Fh(this,g,t,n,c,h,u,b,_,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let y=o.getX(m),M=o.getX(m+1),v=o.getX(m+2);s=Fh(this,a,t,n,c,h,u,y,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,w=M;v<w;v+=3){let b=v,_=v+1,S=v+2;s=Fh(this,g,t,n,c,h,u,b,_,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let y=m,M=m+1,v=m+2;s=Fh(this,a,t,n,c,h,u,y,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};zo=new xe,sg=new xe,rg=new xe,ag=new xe,ko=new xe,Oh=new P,Zf=new je,og=new Yt,Jf=new os,ll=class extends Le{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ou,this.bindMatrix=new Yt,this.bindMatrixInverse=new Yt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new sn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Oh),this.boundingBox.expandByPoint(Oh)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new je),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Oh),this.boundingSphere.expandByPoint(Oh)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zf.copy(this.boundingSphere),Zf.applyMatrix4(s),t.ray.intersectsSphere(Zf)!==!1&&(og.copy(s).invert(),Jf.copy(t.ray).applyMatrix4(og),!(this.boundingBox!==null&&Jf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Jf)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(ko.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,ko),n.x=ko.x,n.y=ko.y,n.z=ko.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new xe,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===ou?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Yp?this.bindMatrixInverse.copy(this.bindMatrix).invert():vt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;sg.fromBufferAttribute(s.attributes.skinIndex,t),rg.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(zo.copy(e),e.set(0,0,0,0)):(zo.set(e.x,e.y,e.z,1),e.set(0,0,0)),zo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=rg.getComponent(r);if(a!==0){let o=sg.getComponent(r);ag.copy(zo).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(ag,a)}}return e.isVector4&&(e.w=zo.w),e.applyMatrix4(this.bindMatrixInverse)}},Ea=class extends Ee{constructor(){super(),this.isBone=!0,this.type="Bone"}},In=class extends We{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Pe,h=Pe,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},lg=new Yt,Pv=new Yt,cl=class i{constructor(t=[],e=[]){this.uuid=oi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){vt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Yt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Yt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Pv;lg.multiplyMatrices(o,e[r]),lg.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new In(e,t,t,Pn,pn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(vt("Skeleton: No bone found with UUID:",r),a=new Ea),this.bones.push(a),this.boneInverses.push(new Yt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},ls=class extends Te{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},aa=new Yt,cg=new Yt,Bh=[],hg=new sn,Lv=new Yt,Vo=new Le,Go=new je,hl=class extends Le{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ls(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Lv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new sn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,aa),hg.copy(t.boundingBox).applyMatrix4(aa),this.boundingBox.union(hg)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new je),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,aa),Go.copy(t.boundingSphere).applyMatrix4(aa),this.boundingSphere.union(Go)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Vo.geometry=this.geometry,Vo.material=this.material,Vo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Go.copy(this.boundingSphere),Go.applyMatrix4(n),t.ray.intersectsSphere(Go)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,aa),cg.multiplyMatrices(n,aa),Vo.matrixWorld=cg,Vo.raycast(t,Bh);for(let a=0,o=Bh.length;a<o;a++){let l=Bh[a];l.instanceId=r,l.object=this,e.push(l)}Bh.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ls(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new In(new Float32Array(s*this.count),s,this.count,Or,pn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},nr=new je,Dv=new tt(.5,.5),zh=new P,zi=class{constructor(t=new ni,e=new ni,n=new ni,s=new ni,r=new ni,a=new ni){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=kn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],y=r[12],M=r[13],v=r[14],w=r[15];if(s[0].setComponents(c-a,f-h,g-p,w-y).normalize(),s[1].setComponents(c+a,f+h,g+p,w+y).normalize(),s[2].setComponents(c+o,f+u,g+x,w+M).normalize(),s[3].setComponents(c-o,f-u,g-x,w-M).normalize(),n)s[4].setComponents(l,d,m,v).normalize(),s[5].setComponents(c-l,f-d,g-m,w-v).normalize();else if(s[4].setComponents(c-l,f-d,g-m,w-v).normalize(),e===kn)s[5].setComponents(c+l,f+d,g+m,w+v).normalize();else if(e===ws)s[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),nr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),nr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(nr)}intersectsSprite(t){nr.center.set(0,0,0);let e=Dv.distanceTo(t.center);return nr.radius=.7071067811865476+e,nr.applyMatrix4(t.matrixWorld),this.intersectsSphere(nr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(zh.x=s.normal.x>0?t.max.x:t.min.x,zh.y=s.normal.y>0?t.max.y:t.min.y,zh.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(zh)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ug=new Yt,Aa=class i{constructor(){this.coordinateSystem=kn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ug.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new zi),n[s].setFromProjectionMatrix(ug,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new zi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};up=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,s){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=t,o.count=e,o.z=n,o.index=s}reset(){this.list.length=0,this.index=0}},zn=new Yt,Ov=new _t(1,1,1),Bv=new zi,zv=new Aa,kh=new sn,Fi=new je,Kf=new P,dg=new P,fg=new P,kv=new P,jf=new up,Sn=new Le,Vh=[];ul=class extends Le{constructor(t,e,n=e*2,s){super(new te,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(t),this._mergedDrawStarts=new Int32Array(t),this._mergedDrawInstanceCounts=new Int32Array(t),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(t){if(t===0)return this._indirectTexture;let e=this._indirectTextures,n=e[t-1];return n===void 0&&(n=this._createIndirectTexture(),e[t-1]=n),n}_createIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t);return new In(e,t,t,to,jn)}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new In(e,t,t,Pn,pn);this._matricesTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),n=new In(e,t,t,Pn,pn);n.colorSpace=ue.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let a=t.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,h=new o.constructor(n*l),u=new Te(h,l,c);e.setAttribute(r,u)}if(t.getIndex()!==null){let r=n>65535?new Uint32Array(s):new Uint16Array(s);e.setIndex(new Te(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(!t.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let s=t.getAttribute(n),r=e.getAttribute(n);if(s.itemSize!==r.itemSize||s.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sn);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,s=e.length;n<s;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,zn),this.getBoundingBoxAt(r,kh).applyMatrix4(zn),t.union(kh)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new je);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,s=e.length;n<s;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,zn),this.getBoundingSphereAt(r,Fi).applyMatrix4(zn),t.union(Fi)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:t},s=null;this._availableInstanceIds.length>0?(s=N0(this._availableInstanceIds),this._instanceInfo[s]=n):(s=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;zn.identity().toArray(r.image.data,s*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(Ov.toArray(a.image.data,s*4),a.needsUpdate=!0),this._visibilityChanged=!0,s}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);let s={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;s.vertexStart=this._nextVertexStart,s.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let a=t.getIndex();if(a!==null&&(s.indexStart=this._nextIndexStart,s.reservedIndexCount=n===-1?a.count:n),s.indexStart!==-1&&s.indexStart+s.reservedIndexCount>this._maxIndexCount||s.vertexStart+s.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(l=N0(this._availableGeometryIds),r[l]=s):(l=this._geometryCount,this._geometryCount++,r.push(s)),this.setGeometryAt(l,t),this._nextIndexStart=s.indexStart+s.reservedIndexCount,this._nextVertexStart=s.vertexStart+s.reservedVertexCount,l}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,s=n.getIndex()!==null,r=n.getIndex(),a=e.getIndex(),o=this._geometryInfo[t];if(s&&a.count>o.reservedIndexCount||e.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=e.getAttribute("position").count;for(let h in n.attributes){let u=e.getAttribute(h),d=n.getAttribute(h);Vv(u,d,l);let f=u.itemSize;for(let p=u.count,x=c;p<x;p++){let m=l+p;for(let g=0;g<f;g++)d.setComponent(m,g,0)}d.needsUpdate=!0,d.addUpdateRange(l*f,c*f)}if(s){let h=o.indexStart,u=o.reservedIndexCount;o.indexCount=e.getIndex().count;for(let d=0;d<a.count;d++)r.setX(h+d,l+a.getX(d));for(let d=a.count,f=u;d<f;d++)r.setX(h+d,l);r.needsUpdate=!0,r.addUpdateRange(h,o.reservedIndexCount)}return o.start=s?o.indexStart:o.vertexStart,o.count=s?o.indexCount:o.vertexCount,o.boundingBox=null,e.boundingBox!==null&&(o.boundingBox=e.boundingBox.clone()),o.boundingSphere=null,e.boundingSphere!==null&&(o.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let n=this._instanceInfo;for(let s=0,r=n.length;s<r;s++)n[s].active&&n[s].geometryIndex===t&&this.deleteInstance(s);return e[t].active=!1,D0(this._availableGeometryIds,t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,D0(this._availableInstanceIds,t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,n=this._geometryInfo,s=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),r=this.geometry;for(let a=0,o=n.length;a<o;a++){let l=s[a],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==e){let{indexStart:h,vertexStart:u,reservedIndexCount:d}=c,f=r.index,p=f.array,x=t-u;for(let m=h;m<h+d;m++)p[m]=p[m]+x;f.array.copyWithin(e,h,h+d),f.addUpdateRange(e,d),f.needsUpdate=!0,c.indexStart=e}e+=c.reservedIndexCount}if(c.vertexStart!==t){let{vertexStart:h,reservedVertexCount:u}=c,d=r.attributes;for(let f in d){let p=d[f],{array:x,itemSize:m}=p;x.copyWithin(t*m,h*m,(h+u)*m),p.addUpdateRange(t*m,u*m),p.needsUpdate=!0}c.vertexStart=t}t+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=e,this._nextVertexStart=t,this._visibilityChanged=!0,this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[t];if(s.boundingBox===null){let r=new sn,a=n.index,o=n.attributes.position;for(let l=s.start,c=s.start+s.count;l<c;l++){let h=l;a&&(h=a.getX(h)),r.expandByPoint(Kf.fromBufferAttribute(o,h))}s.boundingBox=r}return e.copy(s.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[t];if(s.boundingSphere===null){let r=new je;this.getBoundingBoxAt(t,kh),kh.getCenter(r.center);let a=n.index,o=n.attributes.position,l=0;for(let c=s.start,h=s.start+s.count;c<h;c++){let u=c;a&&(u=a.getX(u)),Kf.fromBufferAttribute(o,u),l=Math.max(l,r.center.distanceToSquared(Kf))}r.radius=Math.sqrt(l),s.boundingSphere=r}return e.copy(s.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let n=this._matricesTexture,s=this._matricesTexture.image.data;return e.toArray(s,t*16),n.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null?e.isVector4?e.set(1,1,1,1):e.setRGB(1,1,1):e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this._visibilityChanged=!0,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){let e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(Nv);e[e.length-1]===n.length-1;)n.pop(),e.pop();if(t<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let s=new Int32Array(t),r=new Int32Array(t);Oi(this._multiDrawCounts,s),Oi(this._multiDrawStarts,r),this._multiDrawCounts=s,this._multiDrawStarts=r;let a=new Int32Array(t),o=new Int32Array(t),l=new Int32Array(t);Oi(this._mergedDrawCounts,a),Oi(this._mergedDrawStarts,o),Oi(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=t;let c=this._indirectTexture,h=this._matricesTexture,u=this._colorsTexture;c.dispose(),this._indirectTexture=this._createIndirectTexture(),Oi(c.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),h.dispose(),this._initMatricesTexture(),Oi(h.image.data,this._matricesTexture.image.data),u&&(u.dispose(),this._initColorsTexture(),Oi(u.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(t,e){let n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new te,this._initializeGeometry(r));let a=this.geometry;r.index&&Oi(r.index.array,a.index.array);for(let o in r.attributes)Oi(r.attributes[o].array,a.attributes[o].array);this._visibilityChanged=!0}raycast(t,e){let n=this._instanceInfo,s=this._geometryInfo,r=this.matrixWorld,a=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),Fi.copy(this.boundingSphere),Fi.applyMatrix4(r),t.ray.intersectsSphere(Fi)!==!1){Sn.material=this.material,Sn.geometry.index=a.index,Sn.geometry.attributes=a.attributes,Sn.geometry.boundingBox===null&&(Sn.geometry.boundingBox=new sn),Sn.geometry.boundingSphere===null&&(Sn.geometry.boundingSphere=new je);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;let c=n[o].geometryIndex,h=s[c];Sn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(o,Sn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,Sn.geometry.boundingBox),this.getBoundingSphereAt(c,Sn.geometry.boundingSphere),Sn.raycast(t,Vh);for(let u=0,d=Vh.length;u<d;u++){let f=Vh[u];f.object=this,f.batchId=o,e.push(f)}Vh.length=0}Sn.material=null,Sn.geometry.index=null,Sn.geometry.attributes={},Sn.geometry.setDrawRange(0,1/0)}}copy(t,e){return super.copy(t,e),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this.customSort=t.customSort,this._geometryInfo=t._geometryInfo.map(n=>({...n,boundingBox:n.boundingBox!==null?n.boundingBox.clone():null,boundingSphere:n.boundingSphere!==null?n.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(n=>({...n})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._multiDrawBytesPerElement=t._multiDrawBytesPerElement,this._mergedDrawCounts=t._mergedDrawCounts.slice(),this._mergedDrawStarts=t._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=t._mergedDrawInstanceCounts.slice(),this._multiDrawCount=t._multiDrawCount,this._mergedDrawCount=t._mergedDrawCount,this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),t._colorsTexture!==null?(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let t of this._indirectTextures)t!==void 0&&t.dispose();this._indirectTextures=[]}_updateDrawParameters(t,e,n,s="multiDraw",r=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=e.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,l=1;n.wireframe&&(l=2,o=e.attributes.position.count>65535?4:2);let c=this._instanceInfo,h=this._multiDrawStarts,u=this._multiDrawCounts,d=this._mergedDrawStarts,f=this._mergedDrawCounts,p=this._mergedDrawInstanceCounts,x=this._geometryInfo,m=this.perObjectFrustumCulled,g=r.image.data,y=t.isArrayCamera?zv:Bv;m&&(t.isArrayCamera?y.setFromArrayCamera(t):(zn.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(this.matrixWorld),y.setFromProjectionMatrix(zn,t.coordinateSystem,t.reversedDepth)));let M=0,v=0;if(this.sortObjects){zn.copy(this.matrixWorld).invert(),dg.setFromMatrixPosition(t.matrixWorld).applyMatrix4(zn),fg.set(0,0,-1).transformDirection(t.matrixWorld).transformDirection(zn);for(let _=0,S=c.length;_<S;_++)if(c[_].visible&&c[_].active){let R=c[_].geometryIndex;this.getMatrixAt(_,zn),this.getBoundingSphereAt(R,Fi).applyMatrix4(zn);let T=!1;if(m&&(T=!y.intersectsSphere(Fi)),!T){let C=x[R],N=kv.subVectors(Fi.center,dg).dot(fg);jf.push(C.start,C.count,N,_)}}let w=jf.list,b=this.customSort;b===null?w.sort(n.transparent?Fv:Uv):b.call(this,w,t);for(let _=0,S=w.length;_<S;_++){let R=w[_],T=R.start*o*l,C=R.count*l;s==="merged"?v>0&&d[v-1]===T&&f[v-1]===C?p[v-1]++:(d[v]=T,f[v]=C,p[v]=1,v++):(h[M]=T,u[M]=C),g[M]=R.index,M++}jf.reset()}else for(let w=0,b=c.length;w<b;w++)if(c[w].visible&&c[w].active){let _=c[w].geometryIndex,S=!1;if(m&&(this.getMatrixAt(w,zn),this.getBoundingSphereAt(_,Fi).applyMatrix4(zn),S=!y.intersectsSphere(Fi)),!S){let R=x[_],T=R.start*o*l,C=R.count*l;s==="merged"?v>0&&d[v-1]===T&&f[v-1]===C?p[v-1]++:(d[v]=T,f[v]=C,p[v]=1,v++):(h[M]=T,u[M]=C),g[M]=w,M++}}r.needsUpdate=!0,this._multiDrawCount=M,this._mergedDrawCount=v,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(t,e,n,s,r){t.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,s,r)}onBeforeShadow(t,e,n,s,r,a){t.isWebGPURenderer!==!0&&this._updateDrawParameters(s,r,a)}},hn=class extends Qe{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},_u=new P,yu=new P,pg=new Yt,Ho=new os,Gh=new je,Qf=new P,mg=new P,Mi=class extends Ee{constructor(t=new te,e=new hn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)_u.fromBufferAttribute(e,s-1),yu.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=_u.distanceTo(yu);t.setAttribute("lineDistance",new Rt(n,1))}else vt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Gh.copy(n.boundingSphere),Gh.applyMatrix4(s),Gh.radius+=r,t.ray.intersectsSphere(Gh)===!1)return;pg.copy(s).invert(),Ho.copy(t.ray).applyMatrix4(pg);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=f,m=p-1;x<m;x+=c){let g=h.getX(x),y=h.getX(x+1),M=Hh(this,t,Ho,l,g,y,x);M&&e.push(M)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(f),g=Hh(this,t,Ho,l,x,m,p-1);g&&e.push(g)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=f,m=p-1;x<m;x+=c){let g=Hh(this,t,Ho,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=Hh(this,t,Ho,l,p-1,f,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};gg=new P,xg=new P,Kn=class extends Mi{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)gg.fromBufferAttribute(e,s),xg.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+gg.distanceTo(xg);t.setAttribute("lineDistance",new Rt(n,1))}else vt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},dl=class extends Mi{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Ra=class extends Qe{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_g=new Yt,dp=new os,Wh=new je,Xh=new P,fl=class extends Ee{constructor(t=new te,e=new Ra){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wh.copy(n.boundingSphere),Wh.applyMatrix4(s),Wh.radius+=r,t.ray.intersectsSphere(Wh)===!1)return;_g.copy(s).invert(),dp.copy(t.ray).applyMatrix4(_g);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,x=f;p<x;p++){let m=c.getX(p);Xh.fromBufferAttribute(u,m),yg(Xh,m,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,x=f;p<x;p++)Xh.fromBufferAttribute(u,p),yg(Xh,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};pl=class extends We{constructor(t,e,n,s,r=Ne,a=Ne,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function u(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=t.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in t&&(this._requestVideoFrameCallbackId=t.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},vu=class extends pl{constructor(t,e,n,s,r,a,o,l){super({},t,e,n,s,r,a,o,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(t){this.image=t,this.needsUpdate=!0}},Mu=class extends We{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=Pe,this.minFilter=Pe,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new Zn(Object.assign({},t.image)),this}},_r=class extends We{constructor(t=[],e,n,s,r,a,o,l,c,h,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},Su=class extends _r{constructor(t,e,n,s,r,a){super(t,e,n,r,a),this.isCompressedArrayTexture=!0,this.image.depth=s,this.wrapR=Cn,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},bu=class extends _r{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,ri),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},Rs=class extends We{constructor(t=[],e=ri,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},wu=class extends We{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Tu=class extends We{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let h=t?t.parentNode:null;h!==null&&"requestPaint"in h&&(h.onpaint=()=>{this.needsUpdate=!0},h.requestPaint())}dispose(){let t=this.image?this.image.parentNode:null;t!==null&&"onpaint"in t&&(t.onpaint=null),super.dispose()}},ki=class extends We{constructor(t,e,n=jn,s,r,a,o=Pe,l=Pe,c,h=vi,u=1){if(h!==vi&&h!==Ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zn(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ca=class extends ki{constructor(t,e=jn,n=ri,s,r,a=Pe,o=Pe,l,c=vi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ia=class extends We{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Cs=class i extends te{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Rt(c,3)),this.setAttribute("normal",new Rt(h,3)),this.setAttribute("uv",new Rt(u,2));function p(x,m,g,y,M,v,w,b,_,S,R){let T=v/_,C=w/S,N=v/2,L=w/2,O=b/2,B=_+1,H=S+1,z=0,J=0,X=new P;for(let Q=0;Q<H;Q++){let dt=Q*C-L;for(let Ct=0;Ct<B;Ct++){let Qt=Ct*T-N;X[x]=Qt*y,X[m]=dt*M,X[g]=O,c.push(X.x,X.y,X.z),X[x]=0,X[m]=0,X[g]=b>0?1:-1,h.push(X.x,X.y,X.z),u.push(Ct/_),u.push(1-Q/S),z+=1}}for(let Q=0;Q<S;Q++)for(let dt=0;dt<_;dt++){let Ct=d+dt+B*Q,Qt=d+dt+B*(Q+1),Y=d+(dt+1)+B*(Q+1),St=d+(dt+1)+B*Q;l.push(Ct,Qt,St),l.push(Qt,Y,St),J+=6}o.addGroup(f,J,R),f+=J,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ml=class i extends te{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,p=n*2+r,x=s+1,m=new P,g=new P;for(let y=0;y<=p;y++){let M=0,v=0,w=0,b=0;if(y<=n){let R=y/n,T=R*Math.PI/2;v=-h-t*Math.cos(T),w=t*Math.sin(T),b=-t*Math.cos(T),M=R*u}else if(y<=n+r){let R=(y-n)/r;v=-h+R*e,w=t,b=0,M=u+R*d}else{let R=(y-n-r)/n,T=R*Math.PI/2;v=h+t*Math.sin(T),w=t*Math.cos(T),b=t*Math.sin(T),M=u+d+R*u}let _=Math.max(0,Math.min(1,M/f)),S=0;y===0?S=-.5/s:y===p&&(S=.5/s);for(let R=0;R<=s;R++){let T=R/s,C=T*Math.PI*2,N=Math.sin(C),L=Math.cos(C);g.x=-w*L,g.y=v,g.z=w*N,o.push(g.x,g.y,g.z),m.set(-w*L,b,w*N),m.normalize(),l.push(m.x,m.y,m.z),c.push(T+S,_)}if(y>0){let R=(y-1)*x;for(let T=0;T<s;T++){let C=R+T,N=R+T+1,L=y*x+T,O=y*x+T+1;a.push(C,N,L),a.push(N,O,L)}}}this.setIndex(a),this.setAttribute("position",new Rt(o,3)),this.setAttribute("normal",new Rt(l,3)),this.setAttribute("uv",new Rt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},gl=class i extends te{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new P,h=new tt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Rt(a,3)),this.setAttribute("normal",new Rt(o,3)),this.setAttribute("uv",new Rt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Pa=class i extends te{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,x=[],m=n/2,g=0;y(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Rt(u,3)),this.setAttribute("normal",new Rt(d,3)),this.setAttribute("uv",new Rt(f,2));function y(){let v=new P,w=new P,b=0,_=(e-t)/n;for(let S=0;S<=r;S++){let R=[],T=S/r,C=T*(e-t)+t;for(let N=0;N<=s;N++){let L=N/s,O=L*l+o,B=Math.sin(O),H=Math.cos(O);w.x=C*B,w.y=-T*n+m,w.z=C*H,u.push(w.x,w.y,w.z),v.set(B,_,H).normalize(),d.push(v.x,v.y,v.z),f.push(L,1-T),R.push(p++)}x.push(R)}for(let S=0;S<s;S++)for(let R=0;R<r;R++){let T=x[R][S],C=x[R+1][S],N=x[R+1][S+1],L=x[R][S+1];(t>0||R!==0)&&(h.push(T,C,L),b+=3),(e>0||R!==r-1)&&(h.push(C,N,L),b+=3)}c.addGroup(g,b,0),g+=b}function M(v){let w=p,b=new tt,_=new P,S=0,R=v===!0?t:e,T=v===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*T,0),d.push(0,T,0),f.push(.5,.5),p++;let C=p;for(let N=0;N<=s;N++){let O=N/s*l+o,B=Math.cos(O),H=Math.sin(O);_.x=R*H,_.y=m*T,_.z=R*B,u.push(_.x,_.y,_.z),d.push(0,T,0),b.x=B*.5+.5,b.y=H*.5*T+.5,f.push(b.x,b.y),p++}for(let N=0;N<s;N++){let L=w+N,O=C+N;v===!0?h.push(O,O+1,L):h.push(O+1,O,L),S+=3}c.addGroup(g,S,v===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},La=class i extends Pa{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},cs=class i extends te{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Rt(r,3)),this.setAttribute("normal",new Rt(r.slice(),3)),this.setAttribute("uv",new Rt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let M=new P,v=new P,w=new P;for(let b=0;b<e.length;b+=3)f(e[b+0],M),f(e[b+1],v),f(e[b+2],w),l(M,v,w,y)}function l(y,M,v,w){let b=w+1,_=[];for(let S=0;S<=b;S++){_[S]=[];let R=y.clone().lerp(v,S/b),T=M.clone().lerp(v,S/b),C=b-S;for(let N=0;N<=C;N++)N===0&&S===b?_[S][N]=R:_[S][N]=R.clone().lerp(T,N/C)}for(let S=0;S<b;S++)for(let R=0;R<2*(b-S)-1;R++){let T=Math.floor(R/2);R%2===0?(d(_[S][T+1]),d(_[S+1][T]),d(_[S][T])):(d(_[S][T+1]),d(_[S+1][T+1]),d(_[S+1][T]))}}function c(y){let M=new P;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(y),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let y=new P;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let v=m(y)/2/Math.PI+.5,w=g(y)/Math.PI+.5;a.push(v,1-w)}p(),u()}function u(){for(let y=0;y<a.length;y+=6){let M=a[y+0],v=a[y+2],w=a[y+4],b=Math.max(M,v,w),_=Math.min(M,v,w);b>.9&&_<.1&&(M<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),w<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,M){let v=y*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function p(){let y=new P,M=new P,v=new P,w=new P,b=new tt,_=new tt,S=new tt;for(let R=0,T=0;R<r.length;R+=9,T+=6){y.set(r[R+0],r[R+1],r[R+2]),M.set(r[R+3],r[R+4],r[R+5]),v.set(r[R+6],r[R+7],r[R+8]),b.set(a[T+0],a[T+1]),_.set(a[T+2],a[T+3]),S.set(a[T+4],a[T+5]),w.copy(y).add(M).add(v).divideScalar(3);let C=m(w);x(b,T+0,y,C),x(_,T+2,M,C),x(S,T+4,v,C)}}function x(y,M,v,w){w<0&&y.x===1&&(a[M]=y.x-1),v.x===0&&v.z===0&&(a[M]=w/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},xl=class i extends cs{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},qh=new P,Yh=new P,tp=new P,$h=new Es,_l=class extends te{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(cr*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d=new Map,f=[];for(let p=0;p<l;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:x,b:m,c:g}=$h;if(x.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),$h.getNormal(tp),u[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let y=0;y<3;y++){let M=(y+1)%3,v=u[y],w=u[M],b=$h[h[y]],_=$h[h[M]],S=`${v}_${w}`,R=`${w}_${v}`,T=d.get(R);T?(tp.dot(T.normal)<=r&&(f.push(b.x,b.y,b.z),f.push(_.x,_.y,_.z)),d.set(R,null)):d.has(S)||d.set(S,{index0:c[y],index1:c[M],normal:tp.clone()})}}for(let p of d.values())if(p){let{index0:x,index1:m}=p;qh.fromBufferAttribute(o,x),Yh.fromBufferAttribute(o,m),f.push(qh.x,qh.y,qh.z),f.push(Yh.x,Yh.y,Yh.z)}this.setAttribute("position",new Rt(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){vt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new tt:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new P,s=[],r=[],a=[],o=new P,l=new Yt;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(qt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(qt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},yr=class extends Wn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new tt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},yl=class extends yr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};vg=new P,Mg=new P,ep=new cm,np=new cm,ip=new cm,vl=class extends Wn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Mg.subVectors(s[0],s[1]).add(s[0]),c=Mg);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(vg.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=vg),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),ep.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,x,m),np.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,x,m),ip.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(ep.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),np.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),ip.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(ep.calc(l),np.calc(l),ip.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};Da=class extends Wn{constructor(t=new tt,e=new tt,n=new tt,s=new tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new tt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zo(t,s.x,r.x,a.x,o.x),Zo(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ml=class extends Wn{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zo(t,s.x,r.x,a.x,o.x),Zo(t,s.y,r.y,a.y,o.y),Zo(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Na=class extends Wn{constructor(t=new tt,e=new tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new tt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sl=class extends Wn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ua=class extends Wn{constructor(t=new tt,e=new tt,n=new tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new tt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set($o(t,s.x,r.x,a.x),$o(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fa=class extends Wn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set($o(t,s.x,r.x,a.x),$o(t,s.y,r.y,a.y),$o(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oa=class extends Wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new tt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Sg(o,l.x,c.x,h.x,u.x),Sg(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new tt().fromArray(s))}return this}},Eu=Object.freeze({__proto__:null,ArcCurve:yl,CatmullRomCurve3:vl,CubicBezierCurve:Da,CubicBezierCurve3:Ml,EllipseCurve:yr,LineCurve:Na,LineCurve3:Sl,QuadraticBezierCurve:Ua,QuadraticBezierCurve3:Fa,SplineCurve:Oa}),bl=class extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Eu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Eu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Is=class extends bl{constructor(t){super(),this.type="Path",this.currentPoint=new tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Na(this.currentPoint.clone(),new tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ua(this.currentPoint.clone(),new tt(t,e),new tt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Da(this.currentPoint.clone(),new tt(t,e),new tt(n,s),new tt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Oa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new yr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ps=class extends Is{constructor(t){super(t),this.uuid=oi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Is().fromJSON(s))}return this}};mp=class{static triangulate(t,e,n=2){return Zv(t,e,n)}},ii=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];wg(t),Tg(n,t);let a=t.length;e.forEach(wg);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Tg(n,e[l]);let o=mp.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};Al=class i extends te{constructor(t=new Ps([new tt(.5,.5),new tt(-.5,.5),new tt(-.5,-.5),new tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Rt(s,3)),this.setAttribute("uv",new Rt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:d1,M,v=!1,w,b,_,S;if(g){M=g.getSpacedPoints(h),v=!0,d=!1;let j=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,j),b=new P,_=new P,S=new P}d||(m=0,f=0,p=0,x=0);let R=o.extractPoints(c),T=R.shape,C=R.holes;!ii.isClockWise(T)&&(T=T.reverse());for(let j=0,ct=C.length;j<ct;j++){let at=C[j];ii.isClockWise(at)&&(C[j]=at.reverse())}function L(j){let at=10000000000000001e-36,It=j[0];for(let xt=1;xt<=j.length;xt++){let ne=xt%j.length,Bt=j[ne],le=Bt.x-It.x,fe=Bt.y-It.y,_e=le*le+fe*fe,F=Math.max(Math.abs(Bt.x),Math.abs(Bt.y),Math.abs(It.x),Math.abs(It.y)),Ze=at*F*F;if(_e<=Ze){j.splice(ne,1),xt--;continue}It=Bt}}L(T),C.forEach(L);let O=C.length,B=T;for(let j=0;j<O;j++){let ct=C[j];T=T.concat(ct)}function H(j,ct,at){return ct||Ut("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(ct,at)}let z=T.length;function J(j,ct,at){let It,xt,ne,Bt=j.x-ct.x,le=j.y-ct.y,fe=at.x-j.x,_e=at.y-j.y,F=Bt*Bt+le*le,Ze=Bt*_e-le*fe;if(Math.abs(Ze)>Number.EPSILON){let ce=Math.sqrt(F),Ce=Math.sqrt(fe*fe+_e*_e),ot=ct.x-le/ce,Ve=ct.y+Bt/ce,Xt=at.x-_e/Ce,Kt=at.y+fe/Ce,I=((Xt-ot)*_e-(Kt-Ve)*fe)/(Bt*_e-le*fe);It=ot+Bt*I-j.x,xt=Ve+le*I-j.y;let E=It*It+xt*xt;if(E<=2)return new tt(It,xt);ne=Math.sqrt(E/2)}else{let ce=!1;Bt>Number.EPSILON?fe>Number.EPSILON&&(ce=!0):Bt<-Number.EPSILON?fe<-Number.EPSILON&&(ce=!0):Math.sign(le)===Math.sign(_e)&&(ce=!0),ce?(It=-le,xt=Bt,ne=Math.sqrt(F)):(It=Bt,xt=le,ne=Math.sqrt(F/2))}return new tt(It/ne,xt/ne)}let X=[];for(let j=0,ct=B.length,at=ct-1,It=j+1;j<ct;j++,at++,It++)at===ct&&(at=0),It===ct&&(It=0),X[j]=J(B[j],B[at],B[It]);let Q=[],dt,Ct=X.concat();for(let j=0,ct=O;j<ct;j++){let at=C[j];dt=[];for(let It=0,xt=at.length,ne=xt-1,Bt=It+1;It<xt;It++,ne++,Bt++)ne===xt&&(ne=0),Bt===xt&&(Bt=0),dt[It]=J(at[It],at[ne],at[Bt]);Q.push(dt),Ct=Ct.concat(dt)}let Qt;if(m===0)Qt=ii.triangulateShape(B,C);else{let j=[],ct=[];for(let at=0;at<m;at++){let It=at/m,xt=f*Math.cos(It*Math.PI/2),ne=p*Math.sin(It*Math.PI/2)+x;for(let Bt=0,le=B.length;Bt<le;Bt++){let fe=H(B[Bt],X[Bt],ne);Ht(fe.x,fe.y,-xt),It===0&&j.push(fe)}for(let Bt=0,le=O;Bt<le;Bt++){let fe=C[Bt];dt=Q[Bt];let _e=[];for(let F=0,Ze=fe.length;F<Ze;F++){let ce=H(fe[F],dt[F],ne);Ht(ce.x,ce.y,-xt),It===0&&_e.push(ce)}It===0&&ct.push(_e)}}Qt=ii.triangulateShape(j,ct)}let Y=Qt.length,St=p+x;for(let j=0;j<z;j++){let ct=d?H(T[j],Ct[j],St):T[j];v?(_.copy(w.normals[0]).multiplyScalar(ct.x),b.copy(w.binormals[0]).multiplyScalar(ct.y),S.copy(M[0]).add(_).add(b),Ht(S.x,S.y,S.z)):Ht(ct.x,ct.y,0)}for(let j=1;j<=h;j++)for(let ct=0;ct<z;ct++){let at=d?H(T[ct],Ct[ct],St):T[ct];v?(_.copy(w.normals[j]).multiplyScalar(at.x),b.copy(w.binormals[j]).multiplyScalar(at.y),S.copy(M[j]).add(_).add(b),Ht(S.x,S.y,S.z)):Ht(at.x,at.y,u/h*j)}for(let j=m-1;j>=0;j--){let ct=j/m,at=f*Math.cos(ct*Math.PI/2),It=p*Math.sin(ct*Math.PI/2)+x;for(let xt=0,ne=B.length;xt<ne;xt++){let Bt=H(B[xt],X[xt],It);Ht(Bt.x,Bt.y,u+at)}for(let xt=0,ne=C.length;xt<ne;xt++){let Bt=C[xt];dt=Q[xt];for(let le=0,fe=Bt.length;le<fe;le++){let _e=H(Bt[le],dt[le],It);v?Ht(_e.x,_e.y+M[h-1].y,M[h-1].x+at):Ht(_e.x,_e.y,u+at)}}}Pt(),Gt();function Pt(){let j=s.length/3;if(d){let ct=0,at=z*ct;for(let It=0;It<Y;It++){let xt=Qt[It];Fe(xt[2]+at,xt[1]+at,xt[0]+at)}ct=h+m*2,at=z*ct;for(let It=0;It<Y;It++){let xt=Qt[It];Fe(xt[0]+at,xt[1]+at,xt[2]+at)}}else{for(let ct=0;ct<Y;ct++){let at=Qt[ct];Fe(at[2],at[1],at[0])}for(let ct=0;ct<Y;ct++){let at=Qt[ct];Fe(at[0]+z*h,at[1]+z*h,at[2]+z*h)}}n.addGroup(j,s.length/3-j,0)}function Gt(){let j=s.length/3,ct=0;bt(B,ct),ct+=B.length;for(let at=0,It=C.length;at<It;at++){let xt=C[at];bt(xt,ct),ct+=xt.length}n.addGroup(j,s.length/3-j,1)}function bt(j,ct){let at=j.length;for(;--at>=0;){let It=at,xt=at-1;xt<0&&(xt=j.length-1);for(let ne=0,Bt=h+m*2;ne<Bt;ne++){let le=z*ne,fe=z*(ne+1),_e=ct+It+le,F=ct+xt+le,Ze=ct+xt+fe,ce=ct+It+fe;Wt(_e,F,Ze,ce)}}}function Ht(j,ct,at){l.push(j),l.push(ct),l.push(at)}function Fe(j,ct,at){ae(j),ae(ct),ae(at);let It=s.length/3,xt=y.generateTopUV(n,s,It-3,It-2,It-1);me(xt[0]),me(xt[1]),me(xt[2])}function Wt(j,ct,at,It){ae(j),ae(ct),ae(It),ae(ct),ae(at),ae(It);let xt=s.length/3,ne=y.generateSideWallUV(n,s,xt-6,xt-3,xt-2,xt-1);me(ne[0]),me(ne[1]),me(ne[3]),me(ne[1]),me(ne[2]),me(ne[3])}function ae(j){s.push(l[j*3+0]),s.push(l[j*3+1]),s.push(l[j*3+2])}function me(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return f1(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Eu[s.type]().fromJSON(s)),new i(n,t.options)}},d1={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new tt(r,a),new tt(o,l),new tt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],p=t[s*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new tt(a,1-l),new tt(c,1-u),new tt(d,1-p),new tt(x,1-g)]:[new tt(o,1-l),new tt(h,1-u),new tt(f,1-p),new tt(m,1-g)]}};Mr=class i extends cs{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Rl=class i extends te{constructor(t=[new tt(0,-.5),new tt(.5,0),new tt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=qt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new P,d=new tt,f=new P,p=new P,x=new P,m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let y=0;y<=e;y++){let M=n+y*h*s,v=Math.sin(M),w=Math.cos(M);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*v,u.y=t[b].y,u.z=t[b].x*w,a.push(u.x,u.y,u.z),d.x=y/e,d.y=b/(t.length-1),o.push(d.x,d.y);let _=l[3*b+0]*v,S=l[3*b+1],R=l[3*b+0]*w;c.push(_,S,R)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){let v=M+y*t.length,w=v,b=v+t.length,_=v+t.length+1,S=v+1;r.push(w,b,S),r.push(_,S,b)}this.setIndex(r),this.setAttribute("position",new Rt(a,3)),this.setAttribute("uv",new Rt(o,2)),this.setAttribute("normal",new Rt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},za=class i extends cs{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Vi=class i extends te{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let y=g*d-a;for(let M=0;M<c;M++){let v=M*u-r;p.push(v,-y,0),x.push(0,0,1),m.push(M/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let M=y+c*g,v=y+c*(g+1),w=y+1+c*(g+1),b=y+1+c*g;f.push(M,v,b),f.push(v,w,b)}this.setIndex(f),this.setAttribute("position",new Rt(p,3)),this.setAttribute("normal",new Rt(x,3)),this.setAttribute("uv",new Rt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Cl=class i extends te{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new P,p=new tt;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let g=r+m/n*a;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let x=0;x<s;x++){let m=x*(n+1);for(let g=0;g<n;g++){let y=g+m,M=y,v=y+n+1,w=y+n+2,b=y+1;o.push(M,v,b),o.push(v,w,b)}}this.setIndex(o),this.setAttribute("position",new Rt(l,3)),this.setAttribute("normal",new Rt(c,3)),this.setAttribute("uv",new Rt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Il=class i extends te{constructor(t=new Ps([new tt(0,.5),new tt(-.5,-.5),new tt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Rt(s,3)),this.setAttribute("normal",new Rt(r,3)),this.setAttribute("uv",new Rt(a,2));function c(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,p=d.holes;ii.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let y=p[m];ii.isClockWise(y)===!0&&(p[m]=y.reverse())}let x=ii.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let y=p[m];f=f.concat(y)}for(let m=0,g=f.length;m<g;m++){let y=f[m];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let m=0,g=x.length;m<g;m++){let y=x[m],M=y[0]+u,v=y[1]+u,w=y[2]+u;n.push(M,v,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return p1(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};Ls=class i extends te{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new P,d=new P,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let y=[],M=g/n,v=a+M*o,w=t*Math.cos(v),b=Math.sqrt(t*t-w*w),_=0;g===0&&a===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let S=0;S<=e;S++){let R=S/e,T=s+R*r;u.x=-b*Math.cos(T),u.y=w,u.z=b*Math.sin(T),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(R+_,1-M),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let M=h[g][y+1],v=h[g][y],w=h[g+1][y],b=h[g+1][y+1];(g!==0||a>0)&&f.push(M,v,b),(g!==n-1||l<Math.PI)&&f.push(v,w,b)}this.setIndex(f),this.setAttribute("position",new Rt(p,3)),this.setAttribute("normal",new Rt(x,3)),this.setAttribute("uv",new Rt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Pl=class i extends cs{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ll=class i extends te{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new P,f=new P,p=new P;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let g=0;g<=s;g++){let y=g/s*r;f.x=(t+e*Math.cos(m))*Math.cos(y),f.y=(t+e*Math.cos(m))*Math.sin(y),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,y=(s+1)*(x-1)+m-1,M=(s+1)*(x-1)+m,v=(s+1)*x+m;l.push(g,y,v),l.push(y,M,v)}this.setIndex(l),this.setAttribute("position",new Rt(c,3)),this.setAttribute("normal",new Rt(h,3)),this.setAttribute("uv",new Rt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Dl=class i extends te{constructor(t=1,e=.4,n=64,s=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:s,p:r,q:a},n=Math.floor(n),s=Math.floor(s);let o=[],l=[],c=[],h=[],u=new P,d=new P,f=new P,p=new P,x=new P,m=new P,g=new P;for(let M=0;M<=n;++M){let v=M/n*r*Math.PI*2;y(v,r,a,t,f),y(v+.01,r,a,t,p),m.subVectors(p,f),g.addVectors(p,f),x.crossVectors(m,g),g.crossVectors(x,m),x.normalize(),g.normalize();for(let w=0;w<=s;++w){let b=w/s*Math.PI*2,_=-e*Math.cos(b),S=e*Math.sin(b);u.x=f.x+(_*g.x+S*x.x),u.y=f.y+(_*g.y+S*x.y),u.z=f.z+(_*g.z+S*x.z),l.push(u.x,u.y,u.z),d.subVectors(u,f).normalize(),c.push(d.x,d.y,d.z),h.push(M/n),h.push(w/s)}}for(let M=1;M<=n;M++)for(let v=1;v<=s;v++){let w=(s+1)*(M-1)+(v-1),b=(s+1)*M+(v-1),_=(s+1)*M+v,S=(s+1)*(M-1)+v;o.push(w,b,S),o.push(b,_,S)}this.setIndex(o),this.setAttribute("position",new Rt(l,3)),this.setAttribute("normal",new Rt(c,3)),this.setAttribute("uv",new Rt(h,2));function y(M,v,w,b,_){let S=Math.cos(M),R=Math.sin(M),T=w/v*M,C=Math.cos(T);_.x=b*(2+C)*.5*S,_.y=b*(2+C)*R*.5,_.z=b*Math.sin(T)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},Nl=class i extends te{constructor(t=new Fa(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new tt,h=new P,u=[],d=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Rt(u,3)),this.setAttribute("normal",new Rt(d,3)),this.setAttribute("uv",new Rt(f,2));function x(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),y(),g()}function m(M){h=t.getPointAt(M/e,h);let v=a.normals[M],w=a.binormals[M];for(let b=0;b<=s;b++){let _=b/s*Math.PI*2,S=Math.sin(_),R=-Math.cos(_);l.x=R*v.x+S*w.x,l.y=R*v.y+S*w.y,l.z=R*v.z+S*w.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let M=1;M<=e;M++)for(let v=1;v<=s;v++){let w=(s+1)*(M-1)+(v-1),b=(s+1)*M+(v-1),_=(s+1)*M+v,S=(s+1)*(M-1)+v;p.push(w,b,S),p.push(b,_,S)}}function y(){for(let M=0;M<=e;M++)for(let v=0;v<=s;v++)c.x=M/e,c.y=v/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Eu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Ul=class extends te{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new P,r=new P;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start,f=u.count;for(let p=d,x=Math.min(o.count,d+f);p<x;p+=3)for(let m=0;m<3;m++){let g=o.getX(p+m),y=o.getX(p+(m+1)%3);s.fromBufferAttribute(a,g),r.fromBufferAttribute(a,y),Eg(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;s.fromBufferAttribute(a,h),r.fromBufferAttribute(a,u),Eg(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new Rt(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};Ag=Object.freeze({__proto__:null,BoxGeometry:Cs,CapsuleGeometry:ml,CircleGeometry:gl,ConeGeometry:La,CylinderGeometry:Pa,DodecahedronGeometry:xl,EdgesGeometry:_l,ExtrudeGeometry:Al,IcosahedronGeometry:Mr,LatheGeometry:Rl,OctahedronGeometry:za,PlaneGeometry:Vi,PolyhedronGeometry:cs,RingGeometry:Cl,ShapeGeometry:Il,SphereGeometry:Ls,TetrahedronGeometry:Pl,TorusGeometry:Ll,TorusKnotGeometry:Dl,TubeGeometry:Nl,WireframeGeometry:Ul}),Fl=class extends Qe{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new _t(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};um={clone:Br,merge:wn},g1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,x1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bn=class extends Qe{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=g1,this.fragmentShader=x1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Br(t.uniforms),this.uniformsGroups=m1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new _t().setHex(s.value);break;case"v2":this.uniforms[n].value=new tt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new xe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Yt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ka=class extends bn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Va=class extends Qe{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xi,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ol=class extends Va{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new tt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new _t(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _t(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _t(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return qt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return fn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){fn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Bl=class extends Qe{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new _t(16777215),this.specular=new _t(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xi,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=Ka,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},zl=class extends Qe{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new _t(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xi,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},kl=class extends Qe{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xi,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},Sr=class extends Qe{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xi,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=Ka,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ga=class extends Qe{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ha=class extends Qe{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Vl=class extends Qe{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new _t(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xi,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}},Gl=class extends hn{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};Au=class{static convertArray(t,e){return _i(t,e)}static isTypedArray(t){return qx(t)}static hasTangents(t){return fa(t)}static getKeyframeOrder(t){return r_(t)}static sortedArray(t,e,n){return gp(t,e,n)}static flattenJSON(t,e,n,s){a_(t,e,n,s)}static subclip(t,e,n,s,r=30){return _1(t,e,n,s,r)}static makeClipAdditive(t,e=0,n=t,s=30){return y1(t,e,n,s)}},hs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break e}a=e.length;break n}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Hl=class extends hs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ms,endingEnd:Ms}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ss:r=t,o=2*e-n;break;case xa:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ss:a=t,l=2*n-e;break;case xa:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,y=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,M=(-1-f)*m+(1.5+f)*x+.5*p,v=f*m-f*x;for(let w=0;w!==o;++w)r[w]=g*a[h+w]+y*a[c+w]+M*a[l+w]+v*a[u+w];return r}},Wa=class extends hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Wl=class extends hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xl=class extends hs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),x=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=f*d+p*2,y=u[g],M=u[g+1],v=t*d+p*2,w=h[v],b=h[v+1],_=M1(n,e,y,w,s);r[p]=o_(_,x,M,b,m)}return r}};Ln=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_i(e,this.TimeBufferType),this.values=_i(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:_i(t.times,Array),values:_i(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),fa(t.settings)&&(n.settings={inTangents:_i(t.settings.inTangents,Array),outTangents:_i(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Xl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ga:e=this.InterpolantFactoryMethodDiscrete;break;case il:e=this.InterpolantFactoryMethodLinear;break;case Xo:e=this.InterpolantFactoryMethodSmooth;break;case lu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return vt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ga;case this.InterpolantFactoryMethodLinear:return il;case this.InterpolantFactoryMethodSmooth:return Xo;case this.InterpolantFactoryMethodBezier:return lu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;fa(this.settings)&&(Cg(this.settings.inTangents,t),Cg(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;fa(this.settings)&&(Ig(this.settings.inTangents,t),Ig(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ut("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ut("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ut("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ut("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&qx(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ut("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Xo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let x=e[u+p];if(x!==e[d+p]||x!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,fa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=il;Gi=class extends Ln{constructor(t,e,n){super(t,e,n)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=ga;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;Xa=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};Xa.prototype.ValueTypeName="color";br=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};br.prototype.ValueTypeName="number";ql=class extends hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ye.slerpFlat(r,0,a,c-o,a,c,l);return r}},wr=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ql(this.times,this.values,this.getValueSize(),t)}};wr.prototype.ValueTypeName="quaternion";wr.prototype.InterpolantFactoryMethodSmooth=void 0;Hi=class extends Ln{constructor(t,e,n){super(t,e,n)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=ga;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;qa=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};qa.prototype.ValueTypeName="vector";Ds=class{constructor(t="",e=-1,n=[],s=Wc){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=oi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,s=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(b1(n[a]).scale(s));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,a=n.length;r!==a;++r)e.push(Ln.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){let r=e.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=r_(l);l=gp(l,1,h),c=gp(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new br(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){let c=t[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],e,n));return a}resetDuration(){let t=this.tracks,e=0;for(let n=0,s=t.length;n!==s;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};yi={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Pg(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Pg(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};Ya=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},dm=new Ya,gn=class{constructor(t){this.manager=t!==void 0?t:dm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};gn.DEFAULT_MATERIAL_NAME="__DEFAULT";is={},xp=class extends Error{constructor(t,e){super(t),this.response=e}},si=class extends gn{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=yi.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(is[t]!==void 0){is[t].push({onLoad:e,onProgress:n,onError:s});return}is[t]=[],is[t].push({onLoad:e,onProgress:n,onError:s});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&vt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=is[t],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,x=0,m=new ReadableStream({start(g){y();function y(){u.read().then(({done:M,value:v})=>{if(M)g.close();else{x+=v.byteLength;let w=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let b=0,_=h.length;b<_;b++){let S=h[b];S.onProgress&&S.onProgress(w)}g.enqueue(v),y()}},M=>{g.error(M)})}}});return new Response(m)}else throw new xp(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{yi.add(`file:${t}`,c);let h=is[t];delete is[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=is[t];if(h===void 0)throw this.manager.itemError(t),c;delete is[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Ru=class extends gn{constructor(t){super(t)}load(t,e,n,s){let r=this,a=new si(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){s?s(l):Ut(l),r.manager.itemError(t)}},n,s)}parse(t){let e=[];for(let n=0;n<t.length;n++){let s=Ds.parse(t[n]);e.push(s)}return e}},Cu=class extends gn{constructor(t){super(t)}load(t,e,n,s){let r=this,a=[],o=new _r,l=new si(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function h(u){l.load(t[u],function(d){let f=r.parse(d,!0);a[u]={width:f.width,height:f.height,format:f.format,mipmaps:f.mipmaps},c+=1,c===6&&(f.mipmapCount===1&&(o.minFilter=Ne),o.image=a,o.format=f.format,o.needsUpdate=!0,e&&e(o))},n,s)}if(Array.isArray(t))for(let u=0,d=t.length;u<d;++u)h(u);else l.load(t,function(u){let d=r.parse(u,!0);if(d.isCubemap){let f=d.mipmaps.length/d.mipmapCount;for(let p=0;p<f;p++){a[p]={mipmaps:[]};for(let x=0;x<d.mipmapCount;x++)a[p].mipmaps.push(d.mipmaps[p*d.mipmapCount+x]),a[p].format=d.format,a[p].width=d.width,a[p].height=d.height}o.image=a}else o.image.width=d.width,o.image.height=d.height,o.mipmaps=d.mipmaps;d.mipmapCount===1&&(o.minFilter=Ne),o.format=d.format,o.needsUpdate=!0,e&&e(o)},n,s);return o}},oa=new WeakMap,Ns=class extends gn{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=yi.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=oa.get(a);u===void 0&&(u=[],oa.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=va("img");function l(){h(),e&&e(this);let u=oa.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}oa.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),yi.remove(`image:${t}`);let d=oa.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}oa.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),yi.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}},Iu=class extends gn{constructor(t){super(t)}load(t,e,n,s){let r=new Rs;r.colorSpace=cn;let a=new Ns(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function l(c){a.load(t[c],function(h){r.images[c]=h,o++,o===6&&(r.needsUpdate=!0,e&&e(r))},void 0,s)}for(let c=0;c<t.length;++c)l(c);return r}},Pu=class extends gn{constructor(t){super(t)}load(t,e,n,s){let r=this,a=new In,o=new si(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(t,function(l){let c;try{c=r.parse(l)}catch(h){s!==void 0?s(h):Ut(h);return}r._applyTexData(a,c),e&&e(a,c)},n,s),a}createDataTexture(t){let e=new In;return this._applyTexData(e,this.parse(t)),e}_applyTexData(t,e){e.image!==void 0?t.image=e.image:e.data!==void 0&&(t.image.width=e.width,t.image.height=e.height,t.image.data=e.data),t.wrapS=e.wrapS!==void 0?e.wrapS:Cn,t.wrapT=e.wrapT!==void 0?e.wrapT:Cn,t.magFilter=e.magFilter!==void 0?e.magFilter:Ne,t.minFilter=e.minFilter!==void 0?e.minFilter:Ne,t.anisotropy=e.anisotropy!==void 0?e.anisotropy:1,e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.mipmaps!==void 0&&(t.mipmaps=e.mipmaps,t.minFilter=ai),e.mipmapCount===1&&(t.minFilter=Ne),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),t.needsUpdate=!0}},Lu=class extends gn{constructor(t){super(t)}load(t,e,n,s){let r=new We,a=new Ns(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Si=class extends Ee{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new _t(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Tr=class extends Si{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},sp=new Yt,Lg=new P,Dg=new P,Er=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zi,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Lg.setFromMatrixPosition(t.matrixWorld),e.position.copy(Lg),Dg.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Dg),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){sp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(sp,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ws||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(sp)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Kh=new P,jh=new Ye,Bi=new P,Ar=class extends Ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Kh,jh,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kh,jh,Bi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Kh,jh,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kh,jh,Bi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ys=new P,Ng=new tt,Ug=new tt,qe=class extends Ar{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ur*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(cr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ur*2*Math.atan(Math.tan(cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ys.x,ys.y).multiplyScalar(-t/ys.z),ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ys.x,ys.y).multiplyScalar(-t/ys.z)}getViewSize(t,e){return this.getViewBounds(t,Ng,Ug),e.subVectors(Ug,Ng)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(cr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},_p=class extends Er{constructor(){super(new qe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=ur*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Yl=class extends Si{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new _p}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},yp=class extends Er{constructor(){super(new qe(90,1,.5,500)),this.isPointLightShadow=!0}},Rr=class extends Si{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new yp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Cr=class extends Ar{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},vp=class extends Er{constructor(){super(new Cr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ir=class extends Si{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.shadow=new vp}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},$l=class extends Si{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}},Zl=class extends Si{constructor(t,e,n=10,s=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=s}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t,e){return super.copy(t,e),this.width=t.width,this.height=t.height,this}toJSON(t){let e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}},$a=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let t=0;t<9;t++)this.coefficients.push(new P)}set(t){for(let e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this}zero(){for(let t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this}getAt(t,e){let n=t.x,s=t.y,r=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.282095),e.addScaledVector(a[1],.488603*s),e.addScaledVector(a[2],.488603*r),e.addScaledVector(a[3],.488603*n),e.addScaledVector(a[4],1.092548*(n*s)),e.addScaledVector(a[5],1.092548*(s*r)),e.addScaledVector(a[6],.315392*(3*r*r-1)),e.addScaledVector(a[7],1.092548*(n*r)),e.addScaledVector(a[8],.546274*(n*n-s*s)),e}getIrradianceAt(t,e){let n=t.x,s=t.y,r=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.886227),e.addScaledVector(a[1],2*.511664*s),e.addScaledVector(a[2],2*.511664*r),e.addScaledVector(a[3],2*.511664*n),e.addScaledVector(a[4],2*.429043*n*s),e.addScaledVector(a[5],2*.429043*s*r),e.addScaledVector(a[6],.743125*r*r-.247708),e.addScaledVector(a[7],2*.429043*n*r),e.addScaledVector(a[8],.429043*(n*n-s*s)),e}add(t){for(let e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this}addScaledSH(t,e){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(t.coefficients[n],e);return this}scale(t){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this}lerp(t,e){for(let n=0;n<9;n++)this.coefficients[n].lerp(t.coefficients[n],e);return this}equals(t){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0}copy(t){return this.set(t.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(t,e=0){let n=this.coefficients;for(let s=0;s<9;s++)n[s].fromArray(t,e+s*3);return this}toArray(t=[],e=0){let n=this.coefficients;for(let s=0;s<9;s++)n[s].toArray(t,e+s*3);return t}static getBasisAt(t,e){let n=t.x,s=t.y,r=t.z;e[0]=.282095,e[1]=.488603*s,e[2]=.488603*r,e[3]=.488603*n,e[4]=1.092548*n*s,e[5]=1.092548*s*r,e[6]=.315392*(3*r*r-1),e[7]=1.092548*n*r,e[8]=.546274*(n*n-s*s)}},Jl=class extends Si{constructor(t=new $a,e=1){super(void 0,e),fn('LightProbe: "LightProbe" has been removed. Use "LightProbeGrid" or "Scene.environment" instead.'),this.isLightProbe=!0,this.type="LightProbe",this.sh=t}copy(t,e){return super.copy(t,e),this.sh.copy(t.sh),this}toJSON(t){let e=super.toJSON(t);return e.object.sh=this.sh.toArray(),e}},Fg={},Kl=class i extends gn{constructor(t){super(t),this.textures={}}load(t,e,n,s){let r=this,a=new si(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){s?s(l):Ut(l),r.manager.itemError(t)}},n,s)}parse(t){let e=this.createMaterialFromType(t.type);return e.fromJSON(t,this.textures),e}setTextures(t){return this.textures=t,this}createMaterialFromType(t){return i.createMaterialFromType(t)}static createMaterialFromType(t){let n={ShadowMaterial:Fl,SpriteMaterial:Ta,RawShaderMaterial:ka,ShaderMaterial:bn,PointsMaterial:Ra,MeshPhysicalMaterial:Ol,MeshStandardMaterial:Va,MeshPhongMaterial:Bl,MeshToonMaterial:zl,MeshNormalMaterial:kl,MeshLambertMaterial:Sr,MeshDepthMaterial:Ga,MeshDistanceMaterial:Ha,MeshBasicMaterial:Hn,MeshMatcapMaterial:Vl,LineDashedMaterial:Gl,LineBasicMaterial:hn,Material:Qe,...Fg}[t],s;return n===void 0?(fn(`MaterialLoader: Unknown material type "${t}". Use .registerMaterial() before starting the deserialization process.`),s=new Qe):s=new n,s}static registerMaterial(t,e){Fg[t]=e}},Za=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},jl=class extends te{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Ql=class extends xr{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},tc=class extends gn{constructor(t){super(t)}load(t,e,n,s){let r=this,a=new si(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){s?s(l):Ut(l),r.manager.itemError(t)}},n,s)}parse(t){let e={},n={};function s(f,p){if(e[p]!==void 0)return e[p];let m=f.interleavedBuffers[p],g=r(f,m.buffer),y=da(m.type,g),M;return m.isInstancedInterleavedBuffer?M=new Ql(y,m.stride,m.meshPerAttribute):M=new xr(y,m.stride),M.uuid=m.uuid,m.usage!==void 0&&M.setUsage(m.usage),e[p]=M,M}function r(f,p){if(n[p]!==void 0)return n[p];let m=f.arrayBuffers[p],g=new Uint32Array(m).buffer;return n[p]=g,g}let a=t.isInstancedBufferGeometry?new jl:new te;t.isInstancedBufferGeometry&&typeof t.instanceCount=="number"&&(a.instanceCount=t.instanceCount);let o=t.data.index;if(o!==void 0){let f=da(o.type,o.array);a.setIndex(new Te(f,1))}let l=t.data.attributes;for(let f in l){let p=l[f],x;if(p.isInterleavedBufferAttribute){let m=s(t.data,p.data);x=new As(m,p.itemSize,p.offset,p.normalized)}else{let m=da(p.type,p.array);p.isInstancedBufferAttribute?x=new ls(m,p.itemSize,p.normalized,p.meshPerAttribute):x=new Te(m,p.itemSize,p.normalized)}p.name!==void 0&&(x.name=p.name),p.usage!==void 0&&x.setUsage(p.usage),p.gpuType!==void 0&&(x.gpuType=p.gpuType),a.setAttribute(f,x)}let c=t.data.morphAttributes;if(c)for(let f in c){let p=c[f],x=[];for(let m=0,g=p.length;m<g;m++){let y=p[m],M;if(y.isInterleavedBufferAttribute){let v=s(t.data,y.data);M=new As(v,y.itemSize,y.offset,y.normalized)}else{let v=da(y.type,y.array);M=new Te(v,y.itemSize,y.normalized)}y.name!==void 0&&(M.name=y.name),y.usage!==void 0&&M.setUsage(y.usage),y.gpuType!==void 0&&(M.gpuType=y.gpuType),x.push(M)}a.morphAttributes[f]=x}t.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);let u=t.data.groups||t.data.drawcalls||t.data.offsets;if(u!==void 0)for(let f=0,p=u.length;f!==p;++f){let x=u[f],m=x.count===null?1/0:x.count;a.addGroup(x.start,m,x.materialIndex)}let d=t.data.boundingSphere;return d!==void 0&&(a.boundingSphere=new je().fromJSON(d)),t.name&&(a.name=t.name),t.userData&&(a.userData=t.userData),a}},rp={},Du=class extends gn{constructor(t){super(t)}load(t,e,n,s){let r=this,a=this.path===""?Za.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||a;let o=new si(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(l){let c=null;try{c=JSON.parse(l)}catch(u){s!==void 0&&s(u),Ut("ObjectLoader: Can't parse "+t+".",u.message);return}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){s!==void 0&&s(new Error("THREE.ObjectLoader: Can't load "+t)),Ut("ObjectLoader: Can't load "+t);return}r.parse(c,e)},n,s)}async loadAsync(t,e){let n=this,s=this.path===""?Za.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||s;let r=new si(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let a=await r.loadAsync(t,e),o;try{o=JSON.parse(a)}catch(c){throw new Error("THREE.ObjectLoader: Can't parse "+t+". "+c.message)}let l=o.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+t);return await n.parseAsync(o)}parse(t,e){let n=this.parseAnimations(t.animations),s=this.parseShapes(t.shapes),r=this.parseGeometries(t.geometries,s),a=this.parseImages(t.images,function(){e!==void 0&&e(c)}),o=this.parseTextures(t.textures,a),l=this.parseMaterials(t.materials,o),c=this.parseObject(t.object,r,l,o,n),h=this.parseSkeletons(t.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),e!==void 0){let u=!1;for(let d in a)if(a[d].data instanceof HTMLImageElement){u=!0;break}u===!1&&e(c)}return c}async parseAsync(t){let e=this.parseAnimations(t.animations),n=this.parseShapes(t.shapes),s=this.parseGeometries(t.geometries,n),r=await this.parseImagesAsync(t.images),a=this.parseTextures(t.textures,r),o=this.parseMaterials(t.materials,a),l=this.parseObject(t.object,s,o,a,e),c=this.parseSkeletons(t.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}static registerGeometry(t,e){rp[t]=e}parseShapes(t){let e={};if(t!==void 0)for(let n=0,s=t.length;n<s;n++){let r=new Ps().fromJSON(t[n]);e[r.uuid]=r}return e}parseSkeletons(t,e){let n={},s={};if(e.traverse(function(r){r.isBone&&(s[r.uuid]=r)}),t!==void 0)for(let r=0,a=t.length;r<a;r++){let o=new cl().fromJSON(t[r],s);n[o.uuid]=o}return n}parseGeometries(t,e){let n={};if(t!==void 0){let s=new tc;for(let r=0,a=t.length;r<a;r++){let o,l=t[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":o=s.parse(l);break;default:l.type in Ag?o=Ag[l.type].fromJSON(l,e):l.type in rp?o=rp[l.type].fromJSON(l,e):vt(`ObjectLoader: Unknown geometry type "${l.type}". Use .registerGeometry() before starting the deserialization process.`)}o.uuid=l.uuid,l.name!==void 0&&(o.name=l.name),l.userData!==void 0&&(o.userData=l.userData),n[l.uuid]=o}}return n}parseMaterials(t,e){let n={},s={};if(t!==void 0){let r=new Kl;r.setTextures(e);for(let a=0,o=t.length;a<o;a++){let l=t[a];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),s[l.uuid]=n[l.uuid]}}return s}parseAnimations(t){let e={};if(t!==void 0)for(let n=0;n<t.length;n++){let s=t[n],r=Ds.parse(s);e[r.uuid]=r}return e}parseImages(t,e){let n=this,s={},r;function a(l){return l=n.manager.resolveURL(l),n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function o(l){if(typeof l=="string"){let c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return a(h)}else return l.data?{data:da(l.type,l.data),width:l.width,height:l.height}:null}if(t!==void 0&&t.length>0){let l=new Ya(e);r=new Ns(l),r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin);for(let c=0,h=t.length;c<h;c++){let u=t[c],d=u.url;if(Array.isArray(d)){let f=[];for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o(m);g!==null&&(g instanceof HTMLImageElement?f.push(g):f.push(new In(g.data,g.width,g.height)))}s[u.uuid]=new Zn(f)}else{let f=o(u.url);s[u.uuid]=new Zn(f)}}}return s}async parseImagesAsync(t){let e=this,n={},s;async function r(a){if(typeof a=="string"){let o=a,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:e.resourcePath+o;return await s.loadAsync(l)}else return a.data?{data:da(a.type,a.data),width:a.width,height:a.height}:null}if(t!==void 0&&t.length>0){s=new Ns(this.manager),s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin);for(let a=0,o=t.length;a<o;a++){let l=t[a],c=l.url;if(Array.isArray(c)){let h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u],p=await r(f);p!==null&&(p instanceof HTMLImageElement?h.push(p):h.push(new In(p.data,p.width,p.height)))}n[l.uuid]=new Zn(h)}else{let h=await r(l.url);n[l.uuid]=new Zn(h)}}}return n}parseTextures(t,e){function n(r,a){return typeof r=="number"?r:(vt("ObjectLoader.parseTexture: Constant should be in numeric form.",r),a[r])}let s={};if(t!==void 0)for(let r=0,a=t.length;r<a;r++){let o=t[r];o.image===void 0&&vt('ObjectLoader: No "image" specified for',o.uuid),e[o.image]===void 0&&vt("ObjectLoader: Undefined image",o.image);let l=e[o.image],c=l.data,h;Array.isArray(c)?(h=new Rs,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new In:h=new We,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=o.uuid,o.name!==void 0&&(h.name=o.name),o.mapping!==void 0&&(h.mapping=n(o.mapping,w1)),o.channel!==void 0&&(h.channel=o.channel),o.offset!==void 0&&h.offset.fromArray(o.offset),o.repeat!==void 0&&h.repeat.fromArray(o.repeat),o.center!==void 0&&h.center.fromArray(o.center),o.rotation!==void 0&&(h.rotation=o.rotation),o.wrap!==void 0&&(h.wrapS=n(o.wrap[0],Og),h.wrapT=n(o.wrap[1],Og)),o.format!==void 0&&(h.format=o.format),o.internalFormat!==void 0&&(h.internalFormat=o.internalFormat),o.type!==void 0&&(h.type=o.type),o.colorSpace!==void 0&&(h.colorSpace=o.colorSpace),o.minFilter!==void 0&&(h.minFilter=n(o.minFilter,Bg)),o.magFilter!==void 0&&(h.magFilter=n(o.magFilter,Bg)),o.anisotropy!==void 0&&(h.anisotropy=o.anisotropy),o.flipY!==void 0&&(h.flipY=o.flipY),o.generateMipmaps!==void 0&&(h.generateMipmaps=o.generateMipmaps),o.mipmapsAutoUpdate!==void 0&&(h.mipmapsAutoUpdate=o.mipmapsAutoUpdate),o.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(h.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(h.compareFunction=o.compareFunction),o.normalized!==void 0&&(h.normalized=o.normalized),o.userData!==void 0&&(h.userData=o.userData),s[o.uuid]=h}return s}parseObject(t,e,n,s,r){let a;function o(d){return e[d]===void 0&&vt("ObjectLoader: Undefined geometry",d),e[d]}function l(d){if(d!==void 0){if(Array.isArray(d)){let f=[];for(let p=0,x=d.length;p<x;p++){let m=d[p];n[m]===void 0&&vt("ObjectLoader: Undefined material",m),f.push(n[m])}return f}return n[d]===void 0&&vt("ObjectLoader: Undefined material",d),n[d]}}function c(d){return s[d]===void 0&&vt("ObjectLoader: Undefined texture",d),s[d]}let h,u;switch(t.type){case"Scene":a=new gr,t.background!==void 0&&(Number.isInteger(t.background)?a.background=new _t(t.background):a.background=c(t.background)),t.environment!==void 0&&(a.environment=c(t.environment)),t.fog!==void 0&&(t.fog.type==="Fog"?a.fog=new rl(t.fog.color,t.fog.near,t.fog.far):t.fog.type==="FogExp2"&&(a.fog=new mr(t.fog.color,t.fog.density)),t.fog.name!==""&&(a.fog.name=t.fog.name)),t.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=t.backgroundBlurriness),t.backgroundIntensity!==void 0&&(a.backgroundIntensity=t.backgroundIntensity),t.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(t.backgroundRotation),t.environmentIntensity!==void 0&&(a.environmentIntensity=t.environmentIntensity),t.environmentRotation!==void 0&&a.environmentRotation.fromArray(t.environmentRotation);break;case"PerspectiveCamera":a=new qe(t.fov,t.aspect,t.near,t.far),t.focus!==void 0&&(a.focus=t.focus),t.zoom!==void 0&&(a.zoom=t.zoom),t.filmGauge!==void 0&&(a.filmGauge=t.filmGauge),t.filmOffset!==void 0&&(a.filmOffset=t.filmOffset),t.view!==void 0&&(a.view=Object.assign({},t.view)),a.updateProjectionMatrix();break;case"OrthographicCamera":a=new Cr(t.left,t.right,t.top,t.bottom,t.near,t.far),t.zoom!==void 0&&(a.zoom=t.zoom),t.view!==void 0&&(a.view=Object.assign({},t.view)),a.updateProjectionMatrix();break;case"AmbientLight":a=new $l(t.color,t.intensity);break;case"DirectionalLight":a=new Ir(t.color,t.intensity),a.target=t.target||"";break;case"PointLight":a=new Rr(t.color,t.intensity,t.distance,t.decay);break;case"RectAreaLight":a=new Zl(t.color,t.intensity,t.width,t.height);break;case"SpotLight":a=new Yl(t.color,t.intensity,t.distance,t.angle,t.penumbra,t.decay),a.target=t.target||"",t.map!==void 0&&(a.map=c(t.map));break;case"HemisphereLight":a=new Tr(t.color,t.groundColor,t.intensity);break;case"LightProbe":let d=new $a().fromArray(t.sh);a=new Jl(d,t.intensity);break;case"SkinnedMesh":h=o(t.geometry),u=l(t.material),a=new ll(h,u),t.bindMode!==void 0&&(a.bindMode=t.bindMode),t.bindMatrix!==void 0&&a.bindMatrix.fromArray(t.bindMatrix),t.skeleton!==void 0&&(a.skeleton=t.skeleton);break;case"Mesh":h=o(t.geometry),u=l(t.material),a=new Le(h,u);break;case"InstancedMesh":h=o(t.geometry),u=l(t.material);let f=t.count,p=t.instanceMatrix,x=t.instanceColor;a=new hl(h,u,f),a.instanceMatrix=new ls(new Float32Array(p.array),16),x!==void 0&&(a.instanceColor=new ls(new Float32Array(x.array),x.itemSize)),t.morphTexture!==void 0&&(a.morphTexture=c(t.morphTexture.uuid));break;case"BatchedMesh":h=o(t.geometry),u=l(t.material),a=new ul(t.maxInstanceCount,t.maxVertexCount,t.maxIndexCount,u),a.geometry=h,a.perObjectFrustumCulled=t.perObjectFrustumCulled,a.sortObjects=t.sortObjects,a._drawRanges=t.drawRanges,a._reservedRanges=t.reservedRanges,a._geometryInfo=t.geometryInfo.map(m=>{let g=null,y=null;return m.boundingBox!==void 0&&(g=new sn().fromJSON(m.boundingBox)),m.boundingSphere!==void 0&&(y=new je().fromJSON(m.boundingSphere)),{...m,boundingBox:g,boundingSphere:y}}),a._instanceInfo=t.instanceInfo,a._availableInstanceIds=t.availableInstanceIds.slice().sort((m,g)=>m-g),a._availableGeometryIds=t.availableGeometryIds.slice().sort((m,g)=>m-g),a._nextIndexStart=t.nextIndexStart,a._nextVertexStart=t.nextVertexStart,a._geometryCount=t.geometryCount,a._maxInstanceCount=t.maxInstanceCount,a._maxVertexCount=t.maxVertexCount,a._maxIndexCount=t.maxIndexCount,a._geometryInitialized=t.geometryInitialized,a._matricesTexture=c(t.matricesTexture.uuid),a._indirectTexture=c(t.indirectTexture.uuid),t.colorsTexture!==void 0&&(a._colorsTexture=c(t.colorsTexture.uuid)),t.boundingSphere!==void 0&&(a.boundingSphere=new je().fromJSON(t.boundingSphere)),t.boundingBox!==void 0&&(a.boundingBox=new sn().fromJSON(t.boundingBox));break;case"LOD":a=new ol;break;case"Line":a=new Mi(o(t.geometry),l(t.material));break;case"LineLoop":a=new dl(o(t.geometry),l(t.material));break;case"LineSegments":a=new Kn(o(t.geometry),l(t.material));break;case"PointCloud":case"Points":a=new fl(o(t.geometry),l(t.material));break;case"Sprite":a=new al(l(t.material)),t.center!==void 0&&a.center.fromArray(t.center);break;case"Group":a=new Jn;break;case"Bone":a=new Ea;break;default:a=new Ee}if(a.uuid=t.uuid,t.name!==void 0&&(a.name=t.name),t.pivot!==void 0&&(a.pivot=new P().fromArray(t.pivot)),t.matrix!==void 0?(a.matrix.fromArray(t.matrix),t.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=t.matrixAutoUpdate),a.matrixAutoUpdate&&(a.matrix.decompose(a.position,a.quaternion,a.scale),a.pivot!==null&&a.position.copy(a.pivot).applyMatrix4(a.matrix).sub(a.pivot))):(t.position!==void 0&&a.position.fromArray(t.position),t.rotation!==void 0&&a.rotation.fromArray(t.rotation),t.quaternion!==void 0&&a.quaternion.fromArray(t.quaternion),t.scale!==void 0&&a.scale.fromArray(t.scale)),t.matrixWorldAutoUpdate!==void 0&&(a.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate),t.up!==void 0&&a.up.fromArray(t.up),t.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),t.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=t.morphTargetInfluences.slice()),t.castShadow!==void 0&&(a.castShadow=t.castShadow),t.receiveShadow!==void 0&&(a.receiveShadow=t.receiveShadow),t.shadow&&(t.shadow.intensity!==void 0&&(a.shadow.intensity=t.shadow.intensity),t.shadow.bias!==void 0&&(a.shadow.bias=t.shadow.bias),t.shadow.normalBias!==void 0&&(a.shadow.normalBias=t.shadow.normalBias),t.shadow.radius!==void 0&&(a.shadow.radius=t.shadow.radius),t.shadow.autoUpdate!==void 0&&(a.shadow.autoUpdate=t.shadow.autoUpdate),t.shadow.blurSamples!==void 0&&(a.shadow.blurSamples=t.shadow.blurSamples),t.shadow.focus!==void 0&&(a.shadow.focus=t.shadow.focus),t.shadow.aspect!==void 0&&(a.shadow.aspect=t.shadow.aspect),t.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(t.shadow.mapSize),t.shadow.mapType!==void 0&&(a.shadow.mapType=t.shadow.mapType),t.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(t.shadow.camera))),t.visible!==void 0&&(a.visible=t.visible),t.frustumCulled!==void 0&&(a.frustumCulled=t.frustumCulled),t.renderOrder!==void 0&&(a.renderOrder=t.renderOrder),t.static!==void 0&&(a.static=t.static),t.count!==void 0&&(a.count=t.count),t.userData!==void 0&&(a.userData=t.userData),t.layers!==void 0&&(a.layers.mask=t.layers),t.children!==void 0){let d=t.children;for(let f=0;f<d.length;f++)a.add(this.parseObject(d[f],e,n,s,r))}if(t.animations!==void 0){let d=t.animations;for(let f=0;f<d.length;f++){let p=d[f];a.animations.push(r[p])}}if(t.type==="LOD"){t.autoUpdate!==void 0&&(a.autoUpdate=t.autoUpdate),t.transition!==void 0&&(a.transition=t.transition);let d=t.levels;for(let f=0;f<d.length;f++){let p=d[f],x=a.getObjectByProperty("uuid",p.object);x!==void 0&&a.addLevel(x,p.distance,p.hysteresis)}}return a}bindSkeletons(t,e){Object.keys(e).length!==0&&t.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let s=e[n.skeleton];s===void 0?vt("ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(s,n.bindMatrix)}})}bindLightTargets(t){t.traverse(function(e){if(e.isDirectionalLight||e.isSpotLight){let n=e.target,s=t.getObjectByProperty("uuid",n);s!==void 0?e.target=s:e.target=new Ee}})}},w1={UVMapping:oc,CubeReflectionMapping:ri,CubeRefractionMapping:Wi,EquirectangularReflectionMapping:Nr,EquirectangularRefractionMapping:Ur},Og={RepeatWrapping:bs,ClampToEdgeWrapping:Cn,MirroredRepeatWrapping:ma},Bg={NearestFilter:Pe,NearestMipmapNearestFilter:Qa,NearestMipmapLinearFilter:lc,LinearFilter:Ne,LinearMipmapNearestFilter:Rd,LinearMipmapLinearFilter:ai},ap=new WeakMap,Nu=class extends gn{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&vt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&vt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=yi.get(`image-bitmap:${t}`);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(c=>{ap.has(a)===!0?(s&&s(ap.get(a)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(c),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(t,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return yi.add(`image-bitmap:${t}`,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){s&&s(c),ap.set(l,c),yi.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});yi.add(`image-bitmap:${t}`,l),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Ja=class{static getContext(){return Qh===void 0&&(Qh=new(window.AudioContext||window.webkitAudioContext)),Qh}static setContext(t){Qh=t}},Uu=class extends gn{constructor(t){super(t)}load(t,e,n,s){let r=this,a=new si(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(l){try{let c=l.slice(0),h=Ja.getContext(),u=t+"#decode";r.manager.itemStart(u),h.decodeAudioData(c,function(d){e(d),r.manager.itemEnd(u)}).catch(function(d){o(d),r.manager.itemEnd(u)})}catch(c){o(c)}},n,s);function o(l){s?s(l):Ut(l),r.manager.itemError(t)}}},zg=new Yt,kg=new Yt,ir=new Yt,Fu=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new qe,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new qe,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(t){let e=this._cache;if(e.focus!==t.focus||e.fov!==t.fov||e.aspect!==t.aspect*this.aspect||e.near!==t.near||e.far!==t.far||e.zoom!==t.zoom||e.eyeSep!==this.eyeSep){e.focus=t.focus,e.fov=t.fov,e.aspect=t.aspect*this.aspect,e.near=t.near,e.far=t.far,e.zoom=t.zoom,e.eyeSep=this.eyeSep,ir.copy(t.projectionMatrix);let s=e.eyeSep/2,r=s*e.near/e.focus,a=e.near*Math.tan(cr*e.fov*.5)/e.zoom,o,l;kg.elements[12]=-s,zg.elements[12]=s,o=-a*e.aspect+r,l=a*e.aspect+r,ir.elements[0]=2*e.near/(l-o),ir.elements[8]=(l+o)/(l-o),this.cameraL.projectionMatrix.copy(ir),o=-a*e.aspect-r,l=a*e.aspect-r,ir.elements[0]=2*e.near/(l-o),ir.elements[8]=(l+o)/(l-o),this.cameraR.projectionMatrix.copy(ir)}this.cameraL.matrix.copy(t.matrixWorld).multiply(kg),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(t.matrixWorld).multiply(zg),this.cameraR.matrixWorldNeedsUpdate=!0}},la=-90,ca=1,Pr=class extends Ee{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qe(la,ca,t,e);s.layers=this.layers,this.add(s);let r=new qe(la,ca,t,e);r.layers=this.layers,this.add(r);let a=new qe(la,ca,t,e);a.layers=this.layers,this.add(a);let o=new qe(la,ca,t,e);o.layers=this.layers,this.add(o);let l=new qe(la,ca,t,e);l.layers=this.layers,this.add(l);let c=new qe(la,ca,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ws)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ec=class extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},nc=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=T1.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};sr=new P,op=new Ye,E1=new P,rr=new P,ar=new P,Ou=class extends Ee{constructor(){super(),this.type="AudioListener",this.context=Ja.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new nc}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(t){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=t,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}updateMatrixWorld(t){super.updateMatrixWorld(t),this._timer.update();let e=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(sr,op,E1),rr.set(0,0,-1).applyQuaternion(op),ar.set(0,1,0).applyQuaternion(op),e.positionX){let n=this.context.currentTime+this.timeDelta;e.positionX.linearRampToValueAtTime(sr.x,n),e.positionY.linearRampToValueAtTime(sr.y,n),e.positionZ.linearRampToValueAtTime(sr.z,n),e.forwardX.linearRampToValueAtTime(rr.x,n),e.forwardY.linearRampToValueAtTime(rr.y,n),e.forwardZ.linearRampToValueAtTime(rr.z,n),e.upX.linearRampToValueAtTime(ar.x,n),e.upY.linearRampToValueAtTime(ar.y,n),e.upZ.linearRampToValueAtTime(ar.z,n)}else e.setPosition(sr.x,sr.y,sr.z),e.setOrientation(rr.x,rr.y,rr.z,ar.x,ar.y,ar.z)}},ic=class extends Ee{constructor(t){super(),this.type="Audio",this.listener=t,this.context=t.context,this.gain=this.context.createGain(),this.gain.connect(t.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(t){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=t,this.connect(),this}setMediaElementSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(t),this.connect(),this}setMediaStreamSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(t),this.connect(),this}setBuffer(t){return this.buffer=t,this.sourceType="buffer",this.autoplay&&this.play(),this}play(t=0){if(this.isPlaying===!0){vt("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){vt("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+t;let e=this.context.createBufferSource();return e.buffer=this.buffer,e.loop=this.loop,e.loopStart=this.loopStart,e.loopEnd=this.loopEnd,e.onended=this.onEnded.bind(this),e.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=e,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){vt("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(t=0){if(this.hasPlaybackControl===!1){vt("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+t),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].connect(this.filters[t]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].disconnect(this.filters[t]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(t){return t||(t=[]),this._connected===!0?(this.disconnect(),this.filters=t.slice(),this.connect()):this.filters=t.slice(),this}setDetune(t){return this.detune=t,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(t){return this.setFilters(t?[t]:[])}setPlaybackRate(t){if(this.hasPlaybackControl===!1){vt("Audio: this Audio has no playback control.");return}return this.playbackRate=t,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(vt("Audio: this Audio has no playback control."),!1):this.loop}setLoop(t){if(this.hasPlaybackControl===!1){vt("Audio: this Audio has no playback control.");return}return this.loop=t,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(t){return this.loopStart=t,this}setLoopEnd(t){return this.loopEnd=t,this}getVolume(){return this.gain.gain.value}setVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}copy(t,e){return super.copy(t,e),t.sourceType!=="buffer"?(vt("Audio: Audio source type cannot be copied."),this):(this.autoplay=t.autoplay,this.buffer=t.buffer,this.detune=t.detune,this.loop=t.loop,this.loopStart=t.loopStart,this.loopEnd=t.loopEnd,this.offset=t.offset,this.duration=t.duration,this.playbackRate=t.playbackRate,this.hasPlaybackControl=t.hasPlaybackControl,this.sourceType=t.sourceType,this.filters=t.filters.slice(),this)}clone(t){return new this.constructor(this.listener).copy(this,t)}},or=new P,Vg=new Ye,A1=new P,lr=new P,Bu=class extends ic{constructor(t){super(t),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(t){return this.panner.refDistance=t,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(t){return this.panner.rolloffFactor=t,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(t){return this.panner.distanceModel=t,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(t){return this.panner.maxDistance=t,this}setDirectionalCone(t,e,n){return this.panner.coneInnerAngle=t,this.panner.coneOuterAngle=e,this.panner.coneOuterGain=n,this}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(or,Vg,A1),lr.set(0,0,1).applyQuaternion(Vg);let e=this.panner;if(e.positionX){let n=this.context.currentTime+this.listener.timeDelta;e.positionX.linearRampToValueAtTime(or.x,n),e.positionY.linearRampToValueAtTime(or.y,n),e.positionZ.linearRampToValueAtTime(or.z,n),e.orientationX.linearRampToValueAtTime(lr.x,n),e.orientationY.linearRampToValueAtTime(lr.y,n),e.orientationZ.linearRampToValueAtTime(lr.z,n)}else e.setPosition(or.x,or.y,or.z),e.setOrientation(lr.x,lr.y,lr.z)}},zu=class{constructor(t,e=2048){this.analyser=t.context.createAnalyser(),this.analyser.fftSize=e,this.data=new Uint8Array(this.analyser.frequencyBinCount),t.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let t=0,e=this.getFrequencyData();for(let n=0;n<e.length;n++)t+=e[n];return t/e.length}},sc=class{constructor(t,e,n){this.binding=t,this.valueSize=n;let s,r,a;switch(e){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let n=this.buffer,s=this.valueSize,r=t*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=e}else{a+=e;let o=e/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(t){let e=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,s,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,n=this.buffer,s=t*e+e,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=e*this._origIndex;this._mixBufferRegion(n,s,l,1-r,e)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){o.setValue(n,s);break}}saveOriginalState(){let t=this.binding,e=this.buffer,n=this.valueSize,s=n*this._origIndex;t.getValue(e,s);for(let r=n,a=s;r!==a;++r)e[r]=e[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)t[e+a]=t[n+a]}_slerp(t,e,n,s){Ye.slerpFlat(t,e,t,e,t,n,s)}_slerpAdditive(t,e,n,s,r){let a=this._workIndex*r;Ye.multiplyQuaternionsFlat(t,a,t,e,t,n),Ye.slerpFlat(t,e,t,e,t,a,s)}_lerp(t,e,n,s,r){let a=1-s;for(let o=0;o!==r;++o){let l=e+o;t[l]=t[l]*a+t[n+o]*s}}_lerpAdditive(t,e,n,s,r){for(let a=0;a!==r;++a){let o=e+a;t[o]=t[o]+t[n+a]*s}}},fm="\\[\\]\\.:\\/",R1=new RegExp("["+fm+"]","g"),pm="[^"+fm+"]",C1="[^"+fm.replace("\\.","")+"]",I1=/((?:WC+[\/:])*)/.source.replace("WC",pm),P1=/(WCOD+)?/.source.replace("WCOD",C1),L1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pm),D1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pm),N1=new RegExp("^"+I1+P1+L1+D1+"$"),U1=["material","materials","bones","map"],tu=["__proto__","constructor","prototype"],Mp=class{constructor(t,e,n){let s=n||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},we=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(R1,"")}static parseTrackName(t){let e=N1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);U1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(tu.includes(n)||tu.includes(e.objectIndex)||tu.includes(s)||tu.includes(r)){Ut("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ut("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ut("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=Mp;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];ku=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=oi(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let t={};this._indicesByUUID=t;for(let n=0,s=arguments.length;n!==s;++n)t[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let e=this;this.stats={objects:{get total(){return e._objects.length},get inUse(){return this.total-e.nCachedObjects_}},get bindingsPerObject(){return e._bindings.length}}}add(){let t=this._objects,e=this._indicesByUUID,n=this._paths,s=this._parsedPaths,r=this._bindings,a=r.length,o,l=t.length,c=this.nCachedObjects_;for(let h=0,u=arguments.length;h!==u;++h){let d=arguments[h],f=d.uuid,p=e[f];if(p===void 0){p=l++,e[f]=p,t.push(d);for(let x=0,m=a;x!==m;++x)r[x].push(new we(d,n[x],s[x]))}else if(p<c){o=t[p];let x=--c,m=t[x];e[m.uuid]=p,t[p]=m,e[f]=x,t[x]=d;for(let g=0,y=a;g!==y;++g){let M=r[g],v=M[x],w=M[p];M[p]=v,w===void 0&&(w=new we(d,n[g],s[g])),M[x]=w}}else t[p]!==o&&Ut("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,s=n.length,r=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let l=arguments[a],c=l.uuid,h=e[c];if(h!==void 0&&h>=r){let u=r++,d=t[u];e[d.uuid]=h,t[h]=d,e[c]=u,t[u]=l;for(let f=0,p=s;f!==p;++f){let x=n[f],m=x[u],g=x[h];x[h]=m,x[u]=g}}}this.nCachedObjects_=r}uncache(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,s=n.length,r=this.nCachedObjects_,a=t.length;for(let o=0,l=arguments.length;o!==l;++o){let c=arguments[o],h=c.uuid,u=e[h];if(u!==void 0)if(delete e[h],u<r){let d=--r,f=t[d],p=--a,x=t[p];u!==d&&(e[f.uuid]=u),t[u]=f,d!==p&&(e[x.uuid]=d),t[d]=x,t.pop();for(let m=0,g=s;m!==g;++m){let y=n[m],M=y[d],v=y[p];y[u]=M,y[d]=v,y.pop()}}else{let d=--a,f=t[d];u!==d&&(e[f.uuid]=u),t[u]=f,t.pop();for(let p=0,x=s;p!==x;++p){let m=n[p];m[u]=m[d],m.pop()}}}this.nCachedObjects_=r}subscribe_(t,e){let n=this._bindingsIndicesByPath,s=n[t],r=this._bindings;if(s!==void 0)return r[s];let a=this._paths,o=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,u=new Array(c);s=r.length,n[t]=s,a.push(t),o.push(e),r.push(u);for(let d=h,f=l.length;d!==f;++d){let p=l[d];u[d]=new we(p,t,e)}return u}unsubscribe_(t){let e=this._bindingsIndicesByPath,n=e[t];if(n!==void 0){let s=this._paths,r=this._parsedPaths,a=this._bindings,o=a.length-1,l=a[o],c=s[o];e[c]=n,a[n]=l,a.pop(),r[n]=r[o],r.pop(),s[n]=s[o],s.pop()}}},rc=class{constructor(t,e,n=null,s=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=s;let r=e.tracks,a=r.length,o=new Array(a),l={endingStart:Ms,endingEnd:Ms};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Zp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n=!1){if(t.fadeOut(e),this.fadeIn(e),n===!0){let s=this._clip.duration,r=t._clip.duration,a=r/s,o=s/r;t._restoreTimeScale=t.timeScale,this._restoreTimeScale=this.timeScale,t.warp(1,a,e),this.warp(o,1,e)}return this}crossFadeTo(t,e,n=!1){return t.crossFadeFrom(this,e,n)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=t/a,c[1]=e/a,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,s){if(!this.enabled){this._updateWeight(t);return}let r=this._startTime;if(r!==null){let l=(t-r)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);let a=this._updateTime(e),o=this._updateWeight(t);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Ud:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case Wc:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(s,o)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(e===0?this.paused=!0:(this._restoreTimeScale!==null&&(e=this._restoreTimeScale),this.timeScale=e),this.stopWarping())}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,n=this.loop,s=this.time+t,r=this._loopCount,a=n===Jp;if(t===0)return r===-1?s:a&&(r&1)===1?e-s:s;if(n===$p){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(s>=e)s=e;else if(s<0)s=0;else{this.time=s;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=e||s<0){let o=Math.floor(s/e);s-=e*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=t>0?e:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){let c=t<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return e-s}return s}_setEndings(t,e,n){let s=this._interpolantSettings,r=s.endingStart,a=s.endingEnd;if(n?(s.endingStart=Ss,s.endingEnd=Ss):(t?s.endingStart=this.zeroSlopeAtStart?Ss:Ms:s.endingStart=xa,e?s.endingEnd=this.zeroSlopeAtEnd?Ss:Ms:s.endingEnd=xa),s.endingStart!==r||s.endingEnd!==a){let o=this._interpolants;for(let l=0,c=o.length;l!==c;++l)o[l]._cachedIndex=0}}_scheduleFading(t,e,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=e,o[1]=r+t,l[1]=n,this}},F1=new Float32Array(1),Vu=class extends Vn{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(t,e){let n=t._localRoot||this._root,s=t._clip.tracks,r=s.length,a=t._propertyBindings,o=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c.get(l);h===void 0&&(h=new Map,c.set(l,h));for(let u=0;u!==r;++u){let d=s[u],f=d.name,p=h.get(f);if(p!==void 0)++p.referenceCount,a[u]=p;else{if(p=a[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}let x=e&&e._propertyBindings[u].binding.parsedPath;p=new sc(we.create(n,f,x),d.ValueTypeName,d.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),a[u]=p}o[u].resultBuffer=p.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let n=(t._localRoot||this._root).uuid,s=t._clip.uuid,r=this._actionsByClip.get(s);this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,s,n)}let e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){let r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){let r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){let s=this._actions,r=this._actionsByClip,a=r.get(e);if(a===void 0)a={knownActions:[t],actionByRoot:new Map},t._byClipCacheIndex=0,r.set(e,a);else{let o=a.knownActions;t._byClipCacheIndex=o.length,o.push(t)}t._cacheIndex=s.length,s.push(t),a.actionByRoot.set(n,t)}_removeInactiveAction(t){let e=this._actions,n=e[e.length-1],s=t._cacheIndex;n._cacheIndex=s,e[s]=n,e.pop(),t._cacheIndex=null;let r=t._clip.uuid,a=this._actionsByClip,o=a.get(r),l=o.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;let u=o.actionByRoot,d=(t._localRoot||this._root).uuid;u.delete(d),l.length===0&&a.delete(r),this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){let r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){let e=this._actions,n=t._cacheIndex,s=this._nActiveActions++,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){let e=this._actions,n=t._cacheIndex,s=--this._nActiveActions,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s.get(e);a===void 0&&(a=new Map,s.set(e,a)),a.set(n,t),t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){let e=this._bindings,n=t.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a.get(s),l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),o.delete(r),o.size===0&&a.delete(s)}_lendBinding(t){let e=this._bindings,n=t._cacheIndex,s=this._nActiveBindings++,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){let e=this._bindings,n=t._cacheIndex,s=--this._nActiveBindings,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=t[e];return n===void 0&&(n=new Wa(new Float32Array(2),new Float32Array(2),1,F1),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){let e=this._controlInterpolants,n=t.__cacheIndex,s=--this._nActiveControlInterpolants,r=e[s];t.__cacheIndex=s,e[s]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){let s=e||this._root,r=s.uuid,a=typeof t=="string"?Ds.findByName(s,t):t,o=a!==null?a.uuid:t,l=this._actionsByClip.get(o),c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Wc),l!==void 0){let u=l.actionByRoot.get(r);if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new rc(this,a,e,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(t,e){let n=e||this._root,s=n.uuid,r=typeof t=="string"?Ds.findByName(n,t):t,a=r?r.uuid:t,o=this._actionsByClip.get(a);return o!==void 0&&o.actionByRoot.get(s)||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;let e=this._actions,n=this._nActiveActions,s=this.time+=t,r=Math.sign(t),a=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(s,t,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0,this._actions[e]._loopCount=-1;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,n=t.uuid,s=this._actionsByClip,r=s.get(n);if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,u=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(c)}s.delete(n)}}uncacheRoot(t){let e=t.uuid,n=this._actionsByClip;for(let a of n.values()){let o=a.actionByRoot.get(e);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let s=this._bindingsByRootAndName,r=s.get(e);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(t,e){let n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},Gu=class extends Sa{constructor(t=1,e=1,n=1,s={}){super(t,e,s),this.isRenderTarget3D=!0,this.depth=n;for(let r=0;r<this.textures.length;r++){let a=new dr(null,t,e,n);a.isRenderTargetTexture=!0,a.renderTarget=this,this.textures[r]=a}this._setTextureOptions(s)}},Hu=class i{constructor(t){this.value=t}clone(){return new i(this.value.clone===void 0?this.value:this.value.clone())}},O1=0,Wu=class extends Vn{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:O1++}),this.name="",this.usage=Xc,this.uniforms=[]}add(t){return this.uniforms.push(t),this}remove(t){let e=this.uniforms.indexOf(t);return e!==-1&&this.uniforms.splice(e,1),this}setName(t){return this.name=t,this}setUsage(t){return this.usage=t,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(t){this.name=t.name,this.usage=t.usage;let e=t.uniforms;this.uniforms.length=0;for(let n=0,s=e.length;n<s;n++){let r=e[n];Array.isArray(r)?this.uniforms.push(r.map(a=>a.clone())):this.uniforms.push(r.clone())}return this}clone(){return new this.constructor().copy(this)}},Xu=class{constructor(t,e,n,s,r,a=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=t,this.type=e,this.itemSize=n,this.elementSize=s,this.count=r,this.normalized=a,this.version=0}set needsUpdate(t){t===!0&&this.version++}setBuffer(t){return this.buffer=t,this}setType(t,e){return this.type=t,this.elementSize=e,this}setItemSize(t){return this.itemSize=t,this}setCount(t){return this.count=t,this}},Gg=new Yt,qu=class{constructor(t,e,n=0,s=1/0){this.ray=new os(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new fr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ut("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Gg.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Gg),this}intersectObject(t,e=!0,n=[]){return Sp(t,this,n,e),n.sort(Hg),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Sp(t[s],this,n,e);return n.sort(Hg),n}};Yu=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,vt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}},$u=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=qt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(qt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Zu=class{constructor(t=1,e=0,n=0){this.radius=t,this.theta=e,this.y=n}set(t,e,n){return this.radius=t,this.theta=e,this.y=n,this}copy(t){return this.radius=t.radius,this.theta=t.theta,this.y=t.y,this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+n*n),this.theta=Math.atan2(t,n),this.y=e,this}clone(){return new this.constructor().copy(this)}},ym=class ym{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};ym.prototype.isMatrix2=!0;Ju=ym,Wg=new tt,ac=class{constructor(t=new tt(1/0,1/0),e=new tt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Wg.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wg).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Xg=new P,eu=new P,ha=new P,ua=new P,lp=new P,B1=new P,z1=new P,Ku=class{constructor(t=new P,e=new P){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Xg.subVectors(t,this.start),eu.subVectors(this.end,this.start);let n=eu.dot(eu);if(n===0)return 0;let r=eu.dot(Xg)/n;return e&&(r=qt(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=B1,n=z1){let s=10000000000000001e-32,r,a,o=this.start,l=t.start,c=this.end,h=t.end;ha.subVectors(c,o),ua.subVectors(h,l),lp.subVectors(o,l);let u=ha.dot(ha),d=ua.dot(ua),f=ua.dot(lp);if(u<=s&&d<=s)return e.copy(o),n.copy(l),e.distanceToSquared(n);if(u<=s)r=0,a=f/d,a=qt(a,0,1);else{let p=ha.dot(lp);if(d<=s)a=0,r=qt(-p/u,0,1);else{let x=ha.dot(ua),m=u*d-x*x;m!==0?r=qt((x*f-p*d)/m,0,1):r=0,a=(x*r+f)/d,a<0?(a=0,r=qt(-p/u,0,1)):a>1&&(a=1,r=qt((x-p)/u,0,1))}}return e.copy(o).addScaledVector(ha,r),n.copy(l).addScaledVector(ua,a),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},qg=new P,ju=class extends Ee{constructor(t,e){super(),this.light=t,this.matrixAutoUpdate=!1,this.color=e,this.type="SpotLightHelper";let n=new te,s=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,l=32;a<l;a++,o++){let c=a/l*Math.PI*2,h=o/l*Math.PI*2;s.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new Rt(s,3));let r=new hn({fog:!1,toneMapped:!1});this.cone=new Kn(n,r),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;let t=this.light.distance?this.light.distance:1e3,e=t*Math.tan(this.light.angle);this.cone.scale.set(e,e,t),qg.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(qg),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},vs=new P,nu=new Yt,cp=new Yt,Qu=class extends Kn{constructor(t){let e=l_(t),n=new te,s=[],r=[];for(let c=0;c<e.length;c++){let h=e[c];h.parent&&h.parent.isBone&&(s.push(0,0,0),s.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new Rt(s,3)),n.setAttribute("color",new Rt(r,3));let a=new hn({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,a),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=t,this.bones=e,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1;let o=new _t(255),l=new _t(65280);this.setColors(o,l)}updateMatrixWorld(t){let e=this.bones,n=this.geometry,s=n.getAttribute("position");cp.copy(this.root.matrixWorld).invert();for(let r=0,a=0;r<e.length;r++){let o=e[r];o.parent&&o.parent.isBone&&(nu.multiplyMatrices(cp,o.matrixWorld),vs.setFromMatrixPosition(nu),s.setXYZ(a,vs.x,vs.y,vs.z),nu.multiplyMatrices(cp,o.parent.matrixWorld),vs.setFromMatrixPosition(nu),s.setXYZ(a+1,vs.x,vs.y,vs.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(t)}setColors(t,e){let s=this.geometry.getAttribute("color");for(let r=0;r<s.count;r+=2)s.setXYZ(r,t.r,t.g,t.b),s.setXYZ(r+1,e.r,e.g,e.b);return s.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};td=class extends Le{constructor(t,e,n){let s=new Ls(e,4,2),r=new Hn({wireframe:!0,fog:!1,toneMapped:!1});super(s,r),this.light=t,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},k1=new P,Yg=new _t,$g=new _t,ed=class extends Ee{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let s=new za(e);s.rotateY(Math.PI*.5),this.material=new Hn({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=s.getAttribute("position"),a=new Float32Array(r.count*3);s.setAttribute("color",new Te(a,3)),this.add(new Le(s,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let t=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let e=t.geometry.getAttribute("color");Yg.copy(this.light.color),$g.copy(this.light.groundColor);for(let n=0,s=e.count;n<s;n++){let r=n<s/2?Yg:$g;e.setXYZ(n,r.r,r.g,r.b)}e.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),t.lookAt(k1.setFromMatrixPosition(this.light.matrixWorld).negate())}},nd=class extends Kn{constructor(t=10,e=10,n=4473924,s=8947848){n=new _t(n),s=new _t(s);let r=e/2,a=t/e,o=t/2,l=[],c=[];for(let d=0,f=0,p=-o;d<=e;d++,p+=a){l.push(-o,0,p,o,0,p),l.push(p,0,-o,p,0,o);let x=d===r?n:s;x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3}let h=new te;h.setAttribute("position",new Rt(l,3)),h.setAttribute("color",new Rt(c,3));let u=new hn({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},id=class extends Kn{constructor(t=10,e=16,n=8,s=64,r=4473924,a=8947848){r=new _t(r),a=new _t(a);let o=[],l=[];if(e>1)for(let u=0;u<e;u++){let d=u/e*(Math.PI*2),f=Math.sin(d)*t,p=Math.cos(d)*t;o.push(0,0,0),o.push(f,0,p);let x=u&1?r:a;l.push(x.r,x.g,x.b),l.push(x.r,x.g,x.b)}for(let u=0;u<n;u++){let d=u&1?r:a,f=t-t/n*u;for(let p=0;p<s;p++){let x=p/s*(Math.PI*2),m=Math.sin(x)*f,g=Math.cos(x)*f;o.push(m,0,g),l.push(d.r,d.g,d.b),x=(p+1)/s*(Math.PI*2),m=Math.sin(x)*f,g=Math.cos(x)*f,o.push(m,0,g),l.push(d.r,d.g,d.b)}}let c=new te;c.setAttribute("position",new Rt(o,3)),c.setAttribute("color",new Rt(l,3));let h=new hn({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Zg=new P,iu=new P,Jg=new P,sd=class extends Ee{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",e===void 0&&(e=1);let s=new te;s.setAttribute("position",new Rt([-e,e,0,e,e,0,e,-e,0,-e,-e,0,-e,e,0],3));let r=new hn({fog:!1,toneMapped:!1});this.lightPlane=new Mi(s,r),this.add(this.lightPlane),s=new te,s.setAttribute("position",new Rt([0,0,0,0,0,1],3)),this.targetLine=new Mi(s,r),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),Zg.setFromMatrixPosition(this.light.matrixWorld),iu.setFromMatrixPosition(this.light.target.matrixWorld),Jg.subVectors(iu,Zg),this.lightPlane.lookAt(iu),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(iu),this.targetLine.scale.z=Jg.length()}},su=new P,He=new Ar,rd=class extends Kn{constructor(t){let e=new te,n=new hn({color:16777215,vertexColors:!0,toneMapped:!1}),s=[],r=[],a={};o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4");function o(p,x){l(p),l(x)}function l(p){s.push(0,0,0),r.push(0,0,0),a[p]===void 0&&(a[p]=[]),a[p].push(s.length/3-1)}e.setAttribute("position",new Rt(s,3)),e.setAttribute("color",new Rt(r,3)),super(e,n),this.type="CameraHelper",this.camera=t,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let c=new _t(16755200),h=new _t(16711680),u=new _t(43775),d=new _t(16777215),f=new _t(3355443);this.setColors(c,h,u,d,f)}setColors(t,e,n,s,r){let o=this.geometry.getAttribute("color");return o.setXYZ(0,t.r,t.g,t.b),o.setXYZ(1,t.r,t.g,t.b),o.setXYZ(2,t.r,t.g,t.b),o.setXYZ(3,t.r,t.g,t.b),o.setXYZ(4,t.r,t.g,t.b),o.setXYZ(5,t.r,t.g,t.b),o.setXYZ(6,t.r,t.g,t.b),o.setXYZ(7,t.r,t.g,t.b),o.setXYZ(8,t.r,t.g,t.b),o.setXYZ(9,t.r,t.g,t.b),o.setXYZ(10,t.r,t.g,t.b),o.setXYZ(11,t.r,t.g,t.b),o.setXYZ(12,t.r,t.g,t.b),o.setXYZ(13,t.r,t.g,t.b),o.setXYZ(14,t.r,t.g,t.b),o.setXYZ(15,t.r,t.g,t.b),o.setXYZ(16,t.r,t.g,t.b),o.setXYZ(17,t.r,t.g,t.b),o.setXYZ(18,t.r,t.g,t.b),o.setXYZ(19,t.r,t.g,t.b),o.setXYZ(20,t.r,t.g,t.b),o.setXYZ(21,t.r,t.g,t.b),o.setXYZ(22,t.r,t.g,t.b),o.setXYZ(23,t.r,t.g,t.b),o.setXYZ(24,e.r,e.g,e.b),o.setXYZ(25,e.r,e.g,e.b),o.setXYZ(26,e.r,e.g,e.b),o.setXYZ(27,e.r,e.g,e.b),o.setXYZ(28,e.r,e.g,e.b),o.setXYZ(29,e.r,e.g,e.b),o.setXYZ(30,e.r,e.g,e.b),o.setXYZ(31,e.r,e.g,e.b),o.setXYZ(32,n.r,n.g,n.b),o.setXYZ(33,n.r,n.g,n.b),o.setXYZ(34,n.r,n.g,n.b),o.setXYZ(35,n.r,n.g,n.b),o.setXYZ(36,n.r,n.g,n.b),o.setXYZ(37,n.r,n.g,n.b),o.setXYZ(38,s.r,s.g,s.b),o.setXYZ(39,s.r,s.g,s.b),o.setXYZ(40,r.r,r.g,r.b),o.setXYZ(41,r.r,r.g,r.b),o.setXYZ(42,r.r,r.g,r.b),o.setXYZ(43,r.r,r.g,r.b),o.setXYZ(44,r.r,r.g,r.b),o.setXYZ(45,r.r,r.g,r.b),o.setXYZ(46,r.r,r.g,r.b),o.setXYZ(47,r.r,r.g,r.b),o.setXYZ(48,r.r,r.g,r.b),o.setXYZ(49,r.r,r.g,r.b),o.needsUpdate=!0,this}update(){let t=this.geometry,e=this.pointMap,n=1,s=1,r,a;if(He.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,a=0;else if(this.camera.coordinateSystem===kn)r=-1,a=1;else if(this.camera.coordinateSystem===ws)r=0,a=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);Xe("c",e,t,He,0,0,r),Xe("t",e,t,He,0,0,a),Xe("n1",e,t,He,-n,-s,r),Xe("n2",e,t,He,n,-s,r),Xe("n3",e,t,He,-n,s,r),Xe("n4",e,t,He,n,s,r),Xe("f1",e,t,He,-n,-s,a),Xe("f2",e,t,He,n,-s,a),Xe("f3",e,t,He,-n,s,a),Xe("f4",e,t,He,n,s,a),Xe("u1",e,t,He,n*.7,s*1.1,r),Xe("u2",e,t,He,-n*.7,s*1.1,r),Xe("u3",e,t,He,0,s*2,r),Xe("cf1",e,t,He,-n,0,a),Xe("cf2",e,t,He,n,0,a),Xe("cf3",e,t,He,0,-s,a),Xe("cf4",e,t,He,0,s,a),Xe("cn1",e,t,He,-n,0,r),Xe("cn2",e,t,He,n,0,r),Xe("cn3",e,t,He,0,-s,r),Xe("cn4",e,t,He,0,s,r),t.getAttribute("position").needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};ru=new sn,ad=class extends Kn{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new te;r.setIndex(new Te(n,1)),r.setAttribute("position",new Te(s,3)),super(r,new hn({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&ru.setFromObject(this.object),ru.isEmpty())return;let t=ru.min,e=ru.max,n=this.geometry.attributes.position,s=n.array;s[0]=e.x,s[1]=e.y,s[2]=e.z,s[3]=t.x,s[4]=e.y,s[5]=e.z,s[6]=t.x,s[7]=t.y,s[8]=e.z,s[9]=e.x,s[10]=t.y,s[11]=e.z,s[12]=e.x,s[13]=e.y,s[14]=t.z,s[15]=t.x,s[16]=e.y,s[17]=t.z,s[18]=t.x,s[19]=t.y,s[20]=t.z,s[21]=e.x,s[22]=t.y,s[23]=t.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},od=class extends Kn{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new te;r.setIndex(new Te(n,1)),r.setAttribute("position",new Rt(s,3)),super(r,new hn({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){let e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},ld=class extends Mi{constructor(t,e=1,n=16776960){let s=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],a=new te;a.setAttribute("position",new Rt(r,3)),a.computeBoundingSphere(),super(a,new hn({color:s,toneMapped:!1})),this.type="PlaneHelper",this.plane=t,this.size=e;let o=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new te;l.setAttribute("position",new Rt(o,3)),l.computeBoundingSphere(),this.add(new Le(l,new Hn({color:s,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(t){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(t)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},Kg=new P,cd=class extends Ee{constructor(t=new P(0,0,1),e=new P(0,0,0),n=1,s=16776960,r=n*.2,a=r*.2){super(),this.type="ArrowHelper",au===void 0&&(au=new te,au.setAttribute("position",new Rt([0,0,0,0,1,0],3)),hp=new La(.5,1,5,1),hp.translate(0,-.5,0)),this.position.copy(e),this.line=new Mi(au,new hn({color:s,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Le(hp,new Hn({color:s,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(n,r,a)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{Kg.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(Kg,e)}}setLength(t,e=t*.2,n=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(n,e,n),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},hd=class extends Kn{constructor(t=1){let e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],s=new te;s.setAttribute("position",new Rt(e,3)),s.setAttribute("color",new Rt(n,3));let r=new hn({vertexColors:!0,toneMapped:!1});super(s,r),this.type="AxesHelper"}setColors(t,e,n){let s=new _t,r=this.geometry.attributes.color.array;return s.set(t),s.toArray(r,0),s.toArray(r,3),s.set(e),s.toArray(r,6),s.toArray(r,9),s.set(n),s.toArray(r,12),s.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},ud=class{constructor(){this.type="ShapePath",this.color=new _t,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new Is,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,s){return this.currentPath.quadraticCurveTo(t,e,n,s),this}bezierCurveTo(t,e,n,s,r,a){return this.currentPath.bezierCurveTo(t,e,n,s,r,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(l,c){let h=!1,u=c.length;for(let d=0,f=u-1;d<u;f=d++){let p=c[d],x=c[f];p.y>l.y!=x.y>l.y&&l.x<(x.x-p.x)*(l.y-p.y)/(x.y-p.y)+p.x&&(h=!h)}return h}function e(l,c){let h=c.getCenter(new tt);if(t(h,l))return h;let u=h.y,d=[],f=l.length;for(let p=0;p<f;p++){let x=l[p],m=l[(p+1)%f];if(x.y>u!=m.y>u){let g=x.x+(u-x.y)*(m.x-x.x)/(m.y-x.y);d.push(g)}}return d.length>1&&(d.sort((p,x)=>p-x),h.x=(d[0]+d[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(vt('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=ii.area(c);if(h===0)continue;let u=new ac;for(let d=0;d<c.length;d++)u.expandByPoint(c[d]);r.push({subPath:l,points:c,boundingBox:u,interiorPoint:e(c,u),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let u=l-1;u>=0;u--){let d=r[u];if(d.boundingBox.containsBox(c.boundingBox)&&t(c.interiorPoint,d.points)){c.container=d.exclude?d.container:d,h=d.winding,c.winding+=h;break}}s(c.winding)===s(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new Ps;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new Is;h.curves=l.subPath.curves,c.holes.push(h)}return a}},dd=class extends Vn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}},ss=V1();fd=class{static toHalfFloat(t){return G1(t)}static fromHalfFloat(t){return H1(t)}};pd=class{static contain(t,e){return W1(t,e)}static cover(t,e){return X1(t,e)}static fill(t){return q1(t)}static getByteLength(t,e,n,s){return Vd(t,e,n,s)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});var Mt={};L0(Mt,{ACESFilmicToneMapping:()=>Td,AddEquation:()=>Os,AddOperation:()=>qp,AdditiveAnimationBlendMode:()=>Ud,AdditiveBlending:()=>xd,AgXToneMapping:()=>Ad,AlphaFormat:()=>Dd,AlwaysCompare:()=>Bd,AlwaysDepth:()=>Ko,AlwaysStencilFunc:()=>Qp,AmbientLight:()=>$l,AnimationAction:()=>rc,AnimationClip:()=>Ds,AnimationLoader:()=>Ru,AnimationMixer:()=>Vu,AnimationObjectGroup:()=>ku,AnimationUtils:()=>Au,ArcCurve:()=>yl,ArrayCamera:()=>ec,ArrowHelper:()=>cd,AttachedBindMode:()=>ou,Audio:()=>ic,AudioAnalyser:()=>zu,AudioContext:()=>Ja,AudioListener:()=>Ou,AudioLoader:()=>Uu,AxesHelper:()=>hd,BackSide:()=>un,BasicDepthPacking:()=>Kp,BasicShadowMap:()=>ex,BatchedMesh:()=>ul,BezierInterpolant:()=>Xl,Bone:()=>Ea,BooleanKeyframeTrack:()=>Gi,Box2:()=>ac,Box3:()=>sn,Box3Helper:()=>od,BoxGeometry:()=>Cs,BoxHelper:()=>ad,BufferAttribute:()=>Te,BufferGeometry:()=>te,BufferGeometryLoader:()=>tc,ByteType:()=>Cd,Cache:()=>yi,Camera:()=>Ar,CameraHelper:()=>rd,CanvasTexture:()=>wu,CapsuleGeometry:()=>ml,CatmullRomCurve3:()=>vl,CineonToneMapping:()=>wd,CircleGeometry:()=>gl,ClampToEdgeWrapping:()=>Cn,Clock:()=>Yu,Color:()=>_t,ColorKeyframeTrack:()=>Xa,ColorManagement:()=>ue,Compatibility:()=>Hx,CompressedArrayTexture:()=>Su,CompressedCubeTexture:()=>bu,CompressedTexture:()=>_r,CompressedTextureLoader:()=>Cu,ConeGeometry:()=>La,ConstantAlphaFactor:()=>Hp,ConstantColorFactor:()=>Vp,Controls:()=>dd,CubeCamera:()=>Pr,CubeDepthTexture:()=>Ca,CubeReflectionMapping:()=>ri,CubeRefractionMapping:()=>Wi,CubeTexture:()=>Rs,CubeTextureLoader:()=>Iu,CubicBezierCurve:()=>Da,CubicBezierCurve3:()=>Ml,CubicInterpolant:()=>Hl,CullFaceBack:()=>gd,CullFaceFront:()=>Tp,CullFaceFrontBack:()=>tx,CullFaceNone:()=>wp,Curve:()=>Wn,CurvePath:()=>bl,CustomBlending:()=>Ap,CustomToneMapping:()=>Ed,CylinderGeometry:()=>Pa,Cylindrical:()=>Zu,Data3DTexture:()=>dr,DataArrayTexture:()=>as,DataTexture:()=>In,DataTextureLoader:()=>Pu,DataUtils:()=>fd,DecrementStencilOp:()=>vx,DecrementWrapStencilOp:()=>Sx,DefaultLoadingManager:()=>dm,DepthFormat:()=>vi,DepthStencilFormat:()=>Ti,DepthTexture:()=>ki,DetachedBindMode:()=>Yp,DirectionalLight:()=>Ir,DirectionalLightHelper:()=>sd,DiscreteInterpolant:()=>Wl,DodecahedronGeometry:()=>xl,DoubleSide:()=>bi,DstAlphaFactor:()=>Fp,DstColorFactor:()=>Bp,DynamicCopyUsage:()=>Ox,DynamicDrawUsage:()=>Px,DynamicReadUsage:()=>Nx,EdgesGeometry:()=>_l,EllipseCurve:()=>yr,EqualCompare:()=>nm,EqualDepth:()=>Qo,EqualStencilFunc:()=>Ex,EquirectangularReflectionMapping:()=>Nr,EquirectangularRefractionMapping:()=>Ur,Euler:()=>Gn,EventDispatcher:()=>Vn,ExternalTexture:()=>Ia,ExtrudeGeometry:()=>Al,FileLoader:()=>si,Float16BufferAttribute:()=>xu,Float32BufferAttribute:()=>Rt,FloatType:()=>pn,Fog:()=>rl,FogExp2:()=>mr,FramebufferTexture:()=>Mu,FrontSide:()=>us,Frustum:()=>zi,FrustumArray:()=>Aa,GLBufferAttribute:()=>Xu,GLSL1:()=>zx,GLSL3:()=>zd,GreaterCompare:()=>im,GreaterDepth:()=>el,GreaterEqualCompare:()=>Od,GreaterEqualDepth:()=>tl,GreaterEqualStencilFunc:()=>Ix,GreaterStencilFunc:()=>Rx,GridHelper:()=>nd,Group:()=>Jn,HTMLTexture:()=>Tu,HalfFloatType:()=>Qn,HemisphereLight:()=>Tr,HemisphereLightHelper:()=>ed,IcosahedronGeometry:()=>Mr,ImageBitmapLoader:()=>Nu,ImageLoader:()=>Ns,ImageUtils:()=>sl,IncrementStencilOp:()=>yx,IncrementWrapStencilOp:()=>Mx,InstancedBufferAttribute:()=>ls,InstancedBufferGeometry:()=>jl,InstancedInterleavedBuffer:()=>Ql,InstancedMesh:()=>hl,Int16BufferAttribute:()=>mu,Int32BufferAttribute:()=>gu,Int8BufferAttribute:()=>du,IntType:()=>cc,InterleavedBuffer:()=>xr,InterleavedBufferAttribute:()=>As,Interpolant:()=>hs,InterpolateBezier:()=>lu,InterpolateDiscrete:()=>ga,InterpolateLinear:()=>il,InterpolateSmooth:()=>Xo,InterpolationSamplingMode:()=>Gx,InterpolationSamplingType:()=>Vx,InvertStencilOp:()=>bx,KeepStencilOp:()=>qo,KeyframeTrack:()=>Ln,LOD:()=>ol,LatheGeometry:()=>Rl,Layers:()=>fr,LessCompare:()=>em,LessDepth:()=>jo,LessEqualCompare:()=>Fd,LessEqualDepth:()=>hr,LessEqualStencilFunc:()=>Ax,LessStencilFunc:()=>Tx,Light:()=>Si,LightProbe:()=>Jl,LightShadow:()=>Er,Line:()=>Mi,Line3:()=>Ku,LineBasicMaterial:()=>hn,LineCurve:()=>Na,LineCurve3:()=>Sl,LineDashedMaterial:()=>Gl,LineLoop:()=>dl,LineSegments:()=>Kn,LinearFilter:()=>Ne,LinearInterpolant:()=>Wa,LinearMipMapLinearFilter:()=>ax,LinearMipMapNearestFilter:()=>rx,LinearMipmapLinearFilter:()=>ai,LinearMipmapNearestFilter:()=>Rd,LinearSRGBColorSpace:()=>_a,LinearToneMapping:()=>Sd,LinearTransfer:()=>ya,Loader:()=>gn,LoaderUtils:()=>Za,LoadingManager:()=>Ya,LoopOnce:()=>$p,LoopPingPong:()=>Jp,LoopRepeat:()=>Zp,MOUSE:()=>jg,Material:()=>Qe,MaterialBlending:()=>nx,MaterialLoader:()=>Kl,MathUtils:()=>jx,Matrix2:()=>Ju,Matrix3:()=>jt,Matrix4:()=>Yt,MaxEquation:()=>Pp,Mesh:()=>Le,MeshBasicMaterial:()=>Hn,MeshDepthMaterial:()=>Ga,MeshDistanceMaterial:()=>Ha,MeshLambertMaterial:()=>Sr,MeshMatcapMaterial:()=>Vl,MeshNormalMaterial:()=>kl,MeshPhongMaterial:()=>Bl,MeshPhysicalMaterial:()=>Ol,MeshStandardMaterial:()=>Va,MeshToonMaterial:()=>zl,MinEquation:()=>Ip,MirroredRepeatWrapping:()=>ma,MixOperation:()=>Xp,MultiplyBlending:()=>yd,MultiplyOperation:()=>Ka,NearestFilter:()=>Pe,NearestMipMapLinearFilter:()=>sx,NearestMipMapNearestFilter:()=>ix,NearestMipmapLinearFilter:()=>lc,NearestMipmapNearestFilter:()=>Qa,NeutralToneMapping:()=>ja,NeverCompare:()=>tm,NeverDepth:()=>Jo,NeverStencilFunc:()=>wx,NoBlending:()=>Fs,NoColorSpace:()=>qi,NoNormalPacking:()=>px,NoToneMapping:()=>wi,NormalAnimationBlendMode:()=>Wc,NormalBlending:()=>Dr,NormalGAPacking:()=>gx,NormalRGPacking:()=>mx,NotEqualCompare:()=>sm,NotEqualDepth:()=>nl,NotEqualStencilFunc:()=>Cx,NumberKeyframeTrack:()=>br,Object3D:()=>Ee,ObjectLoader:()=>Du,ObjectSpaceNormalMap:()=>jp,OctahedronGeometry:()=>za,OneFactor:()=>Dp,OneMinusConstantAlphaFactor:()=>Wp,OneMinusConstantColorFactor:()=>Gp,OneMinusDstAlphaFactor:()=>Op,OneMinusDstColorFactor:()=>zp,OneMinusSrcAlphaFactor:()=>Md,OneMinusSrcColorFactor:()=>Up,OrthographicCamera:()=>Cr,PCFShadowMap:()=>Us,PCFSoftShadowMap:()=>Ep,PMREMGenerator:()=>Zc,Path:()=>Is,PerspectiveCamera:()=>qe,Plane:()=>ni,PlaneGeometry:()=>Vi,PlaneHelper:()=>ld,PointLight:()=>Rr,PointLightHelper:()=>td,Points:()=>fl,PointsMaterial:()=>Ra,PolarGridHelper:()=>id,PolyhedronGeometry:()=>cs,PositionalAudio:()=>Bu,PropertyBinding:()=>we,PropertyMixer:()=>sc,QuadraticBezierCurve:()=>Ua,QuadraticBezierCurve3:()=>Fa,Quaternion:()=>Ye,QuaternionKeyframeTrack:()=>wr,QuaternionLinearInterpolant:()=>ql,R11_EAC_Format:()=>Mc,RED_GREEN_RGTC2_Format:()=>ao,RED_RGTC1_Format:()=>Vc,REVISION:()=>bp,RG11_EAC_Format:()=>ro,RGBADepthPacking:()=>ux,RGBAFormat:()=>Pn,RGBAIntegerFormat:()=>fc,RGBA_ASTC_10x10_Format:()=>Uc,RGBA_ASTC_10x5_Format:()=>Lc,RGBA_ASTC_10x6_Format:()=>Dc,RGBA_ASTC_10x8_Format:()=>Nc,RGBA_ASTC_12x10_Format:()=>Fc,RGBA_ASTC_12x12_Format:()=>Oc,RGBA_ASTC_4x4_Format:()=>wc,RGBA_ASTC_5x4_Format:()=>Tc,RGBA_ASTC_5x5_Format:()=>Ec,RGBA_ASTC_6x5_Format:()=>Ac,RGBA_ASTC_6x6_Format:()=>Rc,RGBA_ASTC_8x5_Format:()=>Cc,RGBA_ASTC_8x6_Format:()=>Ic,RGBA_ASTC_8x8_Format:()=>Pc,RGBA_BPTC_Format:()=>Bc,RGBA_ETC2_EAC_Format:()=>vc,RGBA_PVRTC_2BPPV1_Format:()=>xc,RGBA_PVRTC_4BPPV1_Format:()=>gc,RGBA_S3TC_DXT1_Format:()=>no,RGBA_S3TC_DXT3_Format:()=>io,RGBA_S3TC_DXT5_Format:()=>so,RGBDepthPacking:()=>dx,RGBFormat:()=>Nd,RGBIntegerFormat:()=>ox,RGB_BPTC_SIGNED_Format:()=>zc,RGB_BPTC_UNSIGNED_Format:()=>kc,RGB_ETC1_Format:()=>_c,RGB_ETC2_Format:()=>yc,RGB_PVRTC_2BPPV1_Format:()=>mc,RGB_PVRTC_4BPPV1_Format:()=>pc,RGB_S3TC_DXT1_Format:()=>eo,RGDepthPacking:()=>fx,RGFormat:()=>ds,RGIntegerFormat:()=>dc,RawShaderMaterial:()=>ka,Ray:()=>os,Raycaster:()=>qu,RectAreaLight:()=>Zl,RedFormat:()=>Or,RedIntegerFormat:()=>to,ReinhardToneMapping:()=>bd,RenderObjectRefreshType:()=>Wx,RenderTarget:()=>Sa,RenderTarget3D:()=>Gu,RepeatWrapping:()=>bs,ReplaceStencilOp:()=>_x,ReverseSubtractEquation:()=>Cp,RingGeometry:()=>Cl,SIGNED_R11_EAC_Format:()=>Sc,SIGNED_RED_GREEN_RGTC2_Format:()=>Hc,SIGNED_RED_RGTC1_Format:()=>Gc,SIGNED_RG11_EAC_Format:()=>bc,SRGBColorSpace:()=>cn,SRGBTransfer:()=>Se,Scene:()=>gr,ShaderChunk:()=>se,ShaderLib:()=>Ei,ShaderMaterial:()=>bn,ShadowMaterial:()=>Fl,Shape:()=>Ps,ShapeGeometry:()=>Il,ShapePath:()=>ud,ShapeUtils:()=>ii,ShortType:()=>Id,Skeleton:()=>cl,SkeletonHelper:()=>Qu,SkinnedMesh:()=>ll,Source:()=>cu,Sphere:()=>je,SphereGeometry:()=>Ls,Spherical:()=>$u,SphericalHarmonics3:()=>$a,SplineCurve:()=>Oa,SpotLight:()=>Yl,SpotLightHelper:()=>ju,Sprite:()=>al,SpriteMaterial:()=>Ta,SrcAlphaFactor:()=>vd,SrcAlphaSaturateFactor:()=>kp,SrcColorFactor:()=>Np,StaticCopyUsage:()=>Fx,StaticDrawUsage:()=>Xc,StaticReadUsage:()=>Dx,StereoCamera:()=>Fu,StreamCopyUsage:()=>Bx,StreamDrawUsage:()=>Lx,StreamReadUsage:()=>Ux,StringKeyframeTrack:()=>Hi,SubtractEquation:()=>Rp,SubtractiveBlending:()=>_d,TOUCH:()=>Qg,TangentSpaceNormalMap:()=>Xi,TetrahedronGeometry:()=>Pl,Texture:()=>We,TextureLoader:()=>Lu,TextureSource:()=>Zn,TextureUtils:()=>pd,Timer:()=>nc,TimestampQuery:()=>kx,TorusGeometry:()=>Ll,TorusKnotGeometry:()=>Dl,Triangle:()=>Es,TriangleFanDrawMode:()=>hx,TriangleStripDrawMode:()=>cx,TrianglesDrawMode:()=>lx,TubeGeometry:()=>Nl,UVMapping:()=>oc,Uint16BufferAttribute:()=>ba,Uint32BufferAttribute:()=>wa,Uint8BufferAttribute:()=>fu,Uint8ClampedBufferAttribute:()=>pu,Uniform:()=>Hu,UniformsGroup:()=>Wu,UniformsLib:()=>Et,UniformsUtils:()=>um,UnsignedByteType:()=>Dn,UnsignedInt101111Type:()=>Ld,UnsignedInt248Type:()=>Bs,UnsignedInt5999Type:()=>Pd,UnsignedIntType:()=>jn,UnsignedShort4444Type:()=>hc,UnsignedShort5551Type:()=>uc,UnsignedShortType:()=>Fr,VSMShadowMap:()=>Lr,Vector2:()=>tt,Vector3:()=>P,Vector4:()=>xe,VectorKeyframeTrack:()=>qa,VideoFrameTexture:()=>vu,VideoTexture:()=>pl,WebGL3DRenderTarget:()=>uu,WebGLArrayRenderTarget:()=>hu,WebGLCoordinateSystem:()=>kn,WebGLCubeRenderTarget:()=>lo,WebGLRenderTarget:()=>mn,WebGLRenderer:()=>Jc,WebGLUtils:()=>k_,WebGPUCoordinateSystem:()=>ws,WebXRController:()=>pr,WireframeGeometry:()=>Ul,WrapAroundEnding:()=>xa,ZeroCurvatureEnding:()=>Ms,ZeroFactor:()=>Lp,ZeroSlopeEnding:()=>Ss,ZeroStencilOp:()=>xx,createCanvasElement:()=>rm,error:()=>Ut,getConsoleFunction:()=>$x,log:()=>Ma,setConsoleFunction:()=>Yx,warn:()=>vt,warnOnce:()=>fn});function I_(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function $1(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let x=d[f],m=d[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,x=d.length;p<x;p++){let m=d[p];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}function Xd(i,t,e){return new lo(i,{minFilter:ai,generateMipmaps:t,type:Qn,colorSpace:_a,depthBuffer:e})}function co(i,t,e){return new bn({name:i,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:un,blending:Fs,depthTest:!1,depthWrite:!1})}function c_(i){return co(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function h_(i){return co(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function Ib(){return co("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function Lb(i,t,e,n,s,r){let a=new _t(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function x(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let _=b.mapping;(_===ri||_===Wi||_===Nr||_===Ur)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(w):b=t.get(b)}return b}function m(w){let b=w.background,_=f.get(w);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(w,_));let S=w.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==S){let R=b.image;if(!(R&&(b.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new bm(i)),_.renderTarget=p.fromTexture(b,S,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=S}return _.renderTarget.texture}function g(w){let b=!1,_=x(w);_===null?M(a,o):_&&_.isColor&&(M(_,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(w,b){let _=x(b);_&&_.isCubeTexture?(c===void 0&&(c=new Le(new Cs(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:Br(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,R,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Pb.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(P_),c.material.toneMapped=ue.getTransfer(_.colorSpace)!==Se,(h!==_||u!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Le(new Vi(2,2),new bn({name:"BackgroundMaterial",uniforms:Br(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ue.getTransfer(_.colorSpace)!==Se,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function M(w,b){w.getRGB(Gd,hm(i)),e.buffers.color.setClear(Gd.r,Gd.g,Gd.b,b,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),o=b,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,M(a,o)},render:g,addToRenderList:y,dispose:v}}function Db(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(C,N,L,O,B){let H=!1,z=u(C,O,L,N);r!==z&&(r=z,c(r.object)),H=f(C,O,L,B),H&&p(C,O,L,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,v(C,N,L,O),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function u(C,N,L,O){let B=O.wireframe===!0,H=n[N.id];H===void 0&&(H={},n[N.id]=H);let z=C.isInstancedMesh===!0?C.id:0,J=H[z];J===void 0&&(J={},H[z]=J);let X=J[L.id];X===void 0&&(X={},J[L.id]=X);let Q=X[B];return Q===void 0&&(Q=d(l()),X[B]=Q),Q}function d(C){let N=[],L=[],O=[];for(let B=0;B<e;B++)N[B]=0,L[B]=0,O[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:L,attributeDivisors:O,object:C,attributes:{},index:null}}function f(C,N,L,O){let B=r.attributes,H=N.attributes,z=0,J=L.getAttributes();for(let X in J)if(J[X].location>=0){let dt=B[X],Ct=H[X];if(Ct===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(Ct=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(Ct=C.instanceColor)),dt===void 0||dt.attribute!==Ct||Ct&&dt.data!==Ct.data)return!0;z++}return r.attributesNum!==z||r.index!==O}function p(C,N,L,O){let B={},H=N.attributes,z=0,J=L.getAttributes();for(let X in J)if(J[X].location>=0){let dt=H[X];dt===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(dt=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(dt=C.instanceColor));let Ct={};Ct.attribute=dt,dt&&dt.data&&(Ct.data=dt.data),B[X]=Ct,z++}r.attributes=B,r.attributesNum=z,r.index=O}function x(){let C=r.newAttributes;for(let N=0,L=C.length;N<L;N++)C[N]=0}function m(C){g(C,0)}function g(C,N){let L=r.newAttributes,O=r.enabledAttributes,B=r.attributeDivisors;L[C]=1,O[C]===0&&(i.enableVertexAttribArray(C),O[C]=1),B[C]!==N&&(i.vertexAttribDivisor(C,N),B[C]=N)}function y(){let C=r.newAttributes,N=r.enabledAttributes;for(let L=0,O=N.length;L<O;L++)N[L]!==C[L]&&(i.disableVertexAttribArray(L),N[L]=0)}function M(C,N,L,O,B,H,z){z===!0?i.vertexAttribIPointer(C,N,L,B,H):i.vertexAttribPointer(C,N,L,O,B,H)}function v(C,N,L,O){x();let B=O.attributes,H=L.getAttributes(),z=N.defaultAttributeValues;for(let J in H){let X=H[J];if(X.location>=0){let Q=B[J];if(Q===void 0&&(J==="instanceMatrix"&&C.instanceMatrix&&(Q=C.instanceMatrix),J==="instanceColor"&&C.instanceColor&&(Q=C.instanceColor)),Q!==void 0){let dt=Q.normalized,Ct=Q.itemSize,Qt=t.get(Q);if(Qt===void 0)continue;let Y=Qt.buffer,St=Qt.type,Pt=Qt.bytesPerElement,Gt=St===i.INT||St===i.UNSIGNED_INT||Q.gpuType===cc;if(Q.isInterleavedBufferAttribute){let bt=Q.data,Ht=bt.isInterleavedBuffer===!0?bt.stride:bt.itemSize,Fe=Q.offset;if(bt.isInstancedInterleavedBuffer||bt.isInstancedBufferAttribute){for(let Wt=0;Wt<X.locationSize;Wt++)g(X.location+Wt,bt.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let Wt=0;Wt<X.locationSize;Wt++)m(X.location+Wt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Wt=0;Wt<X.locationSize;Wt++)M(X.location+Wt,Ct/X.locationSize,St,dt,Ht*Pt,(Fe+Ct/X.locationSize*Wt)*Pt,Gt)}else{if(Q.isInstancedBufferAttribute){for(let bt=0;bt<X.locationSize;bt++)g(X.location+bt,Q.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let bt=0;bt<X.locationSize;bt++)m(X.location+bt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let bt=0;bt<X.locationSize;bt++)M(X.location+bt,Ct/X.locationSize,St,dt,Ct*Pt,Ct/X.locationSize*bt*Pt,Gt)}}else if(z!==void 0){let dt=z[J];if(dt!==void 0)switch(dt.length){case 2:i.vertexAttrib2fv(X.location,dt);break;case 3:i.vertexAttrib3fv(X.location,dt);break;case 4:i.vertexAttrib4fv(X.location,dt);break;default:i.vertexAttrib1fv(X.location,dt)}}}}y()}function w(){R();for(let C in n){let N=n[C];for(let L in N){let O=N[L];for(let B in O){let H=O[B];for(let z in H)h(H[z].object),delete H[z];delete O[B]}}delete n[C]}}function b(C){if(n[C.id]===void 0)return;let N=n[C.id];for(let L in N){let O=N[L];for(let B in O){let H=O[B];for(let z in H)h(H[z].object),delete H[z];delete O[B]}}delete n[C.id]}function _(C){for(let N in n){let L=n[N];for(let O in L){let B=L[O];if(B[C.id]===void 0)continue;let H=B[C.id];for(let z in H)h(H[z].object),delete H[z];delete B[C.id]}}}function S(C){for(let N in n){let L=n[N],O=C.isInstancedMesh===!0?C.id:0,B=L[O];if(B!==void 0){for(let H in B){let z=B[H];for(let J in z)h(z[J].object),delete z[J];delete B[H]}delete L[O],Object.keys(L).length===0&&delete n[N]}}}function R(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function Nb(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ub(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Pn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let S=_===Qn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Dn&&_!==pn&&!S&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(vt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:v,maxSamples:w,samples:b}}function Fb(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ni,o=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,M=y*4,v=g.clippingState||null;l.value=v,v=h(p,d,M,f);for(let w=0;w!==M;++w)v[w]=e[w];g.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,v=f;M!==x;++M,v+=4)a.copy(u[M]).applyMatrix4(y,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Gb(){return co("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${L_}u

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
	`)}function Hb(){return co("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:D_}},`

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
	`)}function Wb(){return co("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Bb}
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
	`)}function Xb(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Nr||f===Ur)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new lo(p.height);return x.fromEquirectangularTexture(i,d),t.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Nr||f===Ur,x=f===ri||f===Wi;if(p||x){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Zc(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return p&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new Zc(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===Nr?d.mapping=ri:f===Ur&&(d.mapping=Wi),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function qb(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&fn("WebGLRenderer: "+n+" extension not supported."),s}}}function Yb(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=x!==null?x.count:m.count-1,M=m.count>=65535?wa:ba,v=new M(Math.ceil(y/3)*6,1),w=v.array;if(x!==null){let _=x.array;g=x.version;for(let S=0,R=0;S<y;S+=3){let T=_[S+0],C=_[S+1],N=_[S+2];w[R++]=T,w[R++]=C,w[R++]=C,w[R++]=N,w[R++]=N,w[R++]=T}}else{g=m.version;for(let _=0,S=0;_<y;_+=3){let R=_+0,T=_+1,C=_+2;w[S++]=R,w[S++]=T,w[S++]=T,w[S++]=C,w[S++]=C,w[S++]=R}}v.version=g;let b=r.get(p);b&&t.remove(b),r.set(p,v)}function d(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function $b(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Zb(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ut("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Jb(i,t,e){let n=new WeakMap,s=new xe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let R=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let v=o.attributes.position.count*M,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let b=new Float32Array(v*w*4*u),_=new as(b,v,w,u);_.type=pn,_.needsUpdate=!0;let S=M*4;for(let T=0;T<u;T++){let C=m[T],N=g[T],L=y[T],O=v*w*4*T;for(let B=0;B<C.count;B++){let H=B*S;f===!0&&(s.fromBufferAttribute(C,B),b[O+H+0]=s.x,b[O+H+1]=s.y,b[O+H+2]=s.z,b[O+H+3]=0),p===!0&&(s.fromBufferAttribute(N,B),b[O+H+4]=s.x,b[O+H+5]=s.y,b[O+H+6]=s.z,b[O+H+7]=0),x===!0&&(s.fromBufferAttribute(L,B),b[O+H+8]=s.x,b[O+H+9]=s.y,b[O+H+10]=s.z,b[O+H+11]=L.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new tt(v,w)},n.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Kb(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}function Qb(i,t,e,n,s,r){let a=new mn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new te;h.setAttribute("position",new Rt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Rt([0,2,0,0,2,0],2));let u=new ka({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Le(h,u),f=new Cr(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,y=null,M=[],v=!1,w=performance.now();this.setSize=function(b,_){a.setSize(b,_),o!==null&&o.setSize(b,_),l!==null&&l.setSize(b,_);for(let S=0;S<M.length;S++){let R=M[S];R.setSize&&R.setSize(b,_)}},this.setEffects=function(b){M=b,v=M.length>0&&M[0].isRenderPass===!0;let _=a.width,S=a.height;M.length>0&&o===null&&(o=new mn(_,S,{type:Qn,depthBuffer:!1,stencilBuffer:!1}),l=new mn(_,S,{type:Qn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&M.some(T=>T.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new ki(_,S),r===!0&&(c.format=Ti,c.type=Bs)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let T=0;T<M.length;T++){let C=M[T];C.setSize&&C.setSize(_,S),R&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(b,_){if(m||b.toneMapping===wi&&M.length===0)return!1;if(y=_,_!==null){let S=_.width,R=_.height;(a.width!==S||a.height!==R)&&this.setSize(S,R)}return v===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=wi,!0},this.hasRenderPass=function(){return v},this.end=function(b){b.toneMapping=g,m=!0;let _=performance.now(),S=(_-w)/1e3;w=_;let R=a,T=o;for(let C=0;C<M.length;C++){let N=M[C];N.enabled!==!1&&(N.render(b,T,R,S),N.needsSwap!==!1&&(R=T,T=T===o?l:o))}if(p!==b.outputColorSpace||x!==b.toneMapping){p=b.outputColorSpace,x=b.toneMapping,u.defines={},ue.getTransfer(p)===Se&&(u.defines.SRGB_TRANSFER="");let C=jb[x];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,b.setRenderTarget(y),b.render(d,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}function ho(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=f_[s];if(r===void 0&&(r=new Float32Array(s),f_[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function rn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function an(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function qd(i,t){let e=p_[t];e===void 0&&(e=new Int32Array(t),p_[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function tw(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ew(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2fv(this.addr,t),an(e,t)}}function nw(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(rn(e,t))return;i.uniform3fv(this.addr,t),an(e,t)}}function iw(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4fv(this.addr,t),an(e,t)}}function sw(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),an(e,t)}else{if(rn(e,n))return;x_.set(n),i.uniformMatrix2fv(this.addr,!1,x_),an(e,n)}}function rw(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),an(e,t)}else{if(rn(e,n))return;g_.set(n),i.uniformMatrix3fv(this.addr,!1,g_),an(e,n)}}function aw(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),an(e,t)}else{if(rn(e,n))return;m_.set(n),i.uniformMatrix4fv(this.addr,!1,m_),an(e,n)}}function ow(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function lw(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2iv(this.addr,t),an(e,t)}}function cw(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3iv(this.addr,t),an(e,t)}}function hw(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4iv(this.addr,t),an(e,t)}}function uw(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function dw(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2uiv(this.addr,t),an(e,t)}}function fw(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3uiv(this.addr,t),an(e,t)}}function pw(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4uiv(this.addr,t),an(e,t)}}function Yd(i){return i.version===0&&(i.compareFunction=Bd,i.needsUpdate=!0),i}function mw(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Yd(U_):r=N_,e.setTexture2D(t||r,s)}function gw(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||B_,s)}function xw(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Yd(F_):r=z_,e.setTextureCube(t||r,s)}function _w(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||O_,s)}function yw(i){switch(i){case 5126:return tw;case 35664:return ew;case 35665:return nw;case 35666:return iw;case 35674:return sw;case 35675:return rw;case 35676:return aw;case 5124:case 35670:return ow;case 35667:case 35671:return lw;case 35668:case 35672:return cw;case 35669:case 35673:return hw;case 5125:return uw;case 36294:return dw;case 36295:return fw;case 36296:return pw;case 35678:case 36198:case 36298:case 36306:case 35682:return mw;case 35679:case 36299:case 36307:return gw;case 35680:case 36300:case 36308:case 36293:return xw;case 36289:case 36303:case 36311:case 36292:return _w}}function vw(i,t){i.uniform1fv(this.addr,t)}function Mw(i,t){let e=ho(t,this.size,2);i.uniform2fv(this.addr,e)}function Sw(i,t){let e=ho(t,this.size,3);i.uniform3fv(this.addr,e)}function bw(i,t){let e=ho(t,this.size,4);i.uniform4fv(this.addr,e)}function ww(i,t){let e=ho(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Tw(i,t){let e=ho(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ew(i,t){let e=ho(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Aw(i,t){i.uniform1iv(this.addr,t)}function Rw(i,t){i.uniform2iv(this.addr,t)}function Cw(i,t){i.uniform3iv(this.addr,t)}function Iw(i,t){i.uniform4iv(this.addr,t)}function Pw(i,t){i.uniform1uiv(this.addr,t)}function Lw(i,t){i.uniform2uiv(this.addr,t)}function Dw(i,t){i.uniform3uiv(this.addr,t)}function Nw(i,t){i.uniform4uiv(this.addr,t)}function Uw(i,t,e){let n=this.cache,s=t.length,r=qd(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Yd(U_):a=N_;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Fw(i,t,e){let n=this.cache,s=t.length,r=qd(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||B_,r[a])}function Ow(i,t,e){let n=this.cache,s=t.length,r=qd(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Yd(F_):a=z_;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Bw(i,t,e){let n=this.cache,s=t.length,r=qd(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||O_,r[a])}function zw(i){switch(i){case 5126:return vw;case 35664:return Mw;case 35665:return Sw;case 35666:return bw;case 35674:return ww;case 35675:return Tw;case 35676:return Ew;case 5124:case 35670:return Aw;case 35667:case 35671:return Rw;case 35668:case 35672:return Cw;case 35669:case 35673:return Iw;case 5125:return Pw;case 36294:return Lw;case 36295:return Dw;case 36296:return Nw;case 35678:case 36198:case 36298:case 36306:case 35682:return Uw;case 35679:case 36299:case 36307:return Fw;case 35680:case 36300:case 36308:case 36293:return Ow;case 36289:case 36303:case 36311:case 36292:return Bw}}function __(i,t){i.seq.push(t),i.map[t.id]=t}function kw(i,t,e){let n=i.name,s=n.length;for(Mm.lastIndex=0;;){let r=Mm.exec(n),a=Mm.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){__(e,c===void 0?new wm(o,i,t):new Tm(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Em(o),__(e,u)),e=u}}}function y_(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function Hw(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function Ww(i){ue._getMatrix(v_,ue.workingColorSpace,i);let t=`mat3( ${v_.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(i)){case ya:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return vt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function M_(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Hw(i.getShaderSource(t),o)}else return r}function Xw(i,t){let e=Ww(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function Yw(i,t){let e=qw[t];return e===void 0?(vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function $w(){ue.getLuminanceCoefficients(Hd);let i=Hd.x.toFixed(4),t=Hd.y.toFixed(4),e=Hd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zw(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($c).join(`
`)}function Jw(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Kw(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function $c(i){return i!==""}function S_(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function b_(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Am(i){return i.replace(jw,Qw)}function Qw(i,t){let e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Am(e)}function w_(i){return i.replace(tT,eT)}function eT(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function T_(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function iT(i){return nT[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function rT(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":sT[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function oT(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":aT[i.combine]||"ENVMAP_BLENDING_NONE"}function lT(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=iT(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=rT(e),u=oT(e),d=Zw(e),f=Jw(r),p=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter($c).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter($c).join(`
`),m.length>0&&(m+=`
`)):(x=[T_(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($c).join(`
`),m=[T_(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wi?"#define TONE_MAPPING":"",e.toneMapping!==wi?se.tonemapping_pars_fragment:"",e.toneMapping!==wi?Yw("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,Xw("linearToOutputTexel",e.outputColorSpace),$w(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($c).join(`
`)),a=Am(a),a=S_(a,e),a=b_(a,e),o=Am(o),o=S_(o,e),o=b_(o,e),a=w_(a),o=w_(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===zd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+x+a,M=g+m+o,v=y_(s,s.VERTEX_SHADER,y),w=y_(s,s.FRAGMENT_SHADER,M);s.attachShader(p,v),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(T){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(p)||"",N=s.getShaderInfoLog(v)||"",L=s.getShaderInfoLog(w)||"",O=C.trim(),B=N.trim(),H=L.trim(),z=!0,J=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,v,w);else{let X=M_(s,v,"vertex"),Q=M_(s,w,"fragment");Ut("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+O+`
`+X+`
`+Q)}else O!==""?vt("WebGLProgram: Program Info Log:",O):(B===""||H==="")&&(J=!1);J&&(T.diagnostics={runnable:z,programLog:O,vertexShader:{log:B,prefix:x},fragmentShader:{log:H,prefix:m}})}s.deleteShader(v),s.deleteShader(w),_=new oo(s,p),S=Kw(s,p)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,Vw)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Gw++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=w,this}function hT(i){return i===ds||i===ro||i===ao}function uT(i,t,e,n,s,r){let a=new fr,o=new Rm,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,S,R,T,C,N){let L=T.fog,O=C.geometry,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?T.environment:null,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=t.get(_.envMap||B,H),J=d[_.type],X=n.precision;_.precision!==null&&(X=n.getMaxPrecision(_.precision),X!==_.precision&&vt("WebGLProgram.getParameters:",_.precision,"not supported, using",X,"instead."));let Q=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,dt=Q!==void 0?Q.length:0,Ct=0;O.morphAttributes.position!==void 0&&(Ct=1),O.morphAttributes.normal!==void 0&&(Ct=2),O.morphAttributes.color!==void 0&&(Ct=3);let Qt,Y,St,Pt;if(J){let Tt=Ei[J];Qt=Tt.vertexShader,Y=Tt.fragmentShader}else{Qt=_.vertexShader,Y=_.fragmentShader;let Tt=o.getVertexShaderStage(_),re=o.getFragmentShaderStage(_);o.update(_,Tt,re),St=Tt.id,Pt=re.id}let Gt=i.getRenderTarget(),bt=i.state.buffers.depth.getReversed(),Ht=C.isInstancedMesh===!0,Fe=C.isBatchedMesh===!0,Wt=!!_.map,ae=!!_.matcap,me=!!z,j=me&&z.isPMREMTexture===!0,ct=!!_.aoMap,at=!!_.lightMap,It=!!_.bumpMap&&_.wireframe===!1,xt=!!_.normalMap,ne=!!_.displacementMap,Bt=!!_.emissiveMap,le=!!_.metalnessMap,fe=!!_.roughnessMap,_e=_.anisotropy>0,F=_.clearcoat>0,Ze=_.diffuseRoughness>0,ce=_.dispersion>0,Ce=_.retroreflectivity>0,ot=_.iridescence>0,Ve=_.sheen>0,Xt=_.transmission>0,Kt=_e&&!!_.anisotropyMap,I=F&&!!_.clearcoatMap,E=F&&!!_.clearcoatNormalMap,k=F&&!!_.clearcoatRoughnessMap,et=Ze&&!!_.diffuseRoughnessMap,K=ot&&!!_.iridescenceMap,lt=ot&&!!_.iridescenceThicknessMap,ft=Ve&&!!_.sheenColorMap,$=Ve&&!!_.sheenRoughnessMap,Z=!!_.specularMap,ht=!!_.specularColorMap,Lt=!!_.specularIntensityMap,D=Xt&&!!_.transmissionMap,q=Xt&&!!_.thicknessMap,nt=!!_.gradientMap,rt=!!_.alphaMap,yt=_.alphaTest>0,wt=!!_.alphaHash,$t=!!_.extensions,it=wi;_.toneMapped&&(Gt===null||Gt.isXRRenderTarget===!0)&&(it=i.toneMapping);let ie=j?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Ot={shaderID:J,shaderType:_.type,shaderName:_.name,vertexShader:Qt,fragmentShader:Y,defines:_.defines,customVertexShaderID:St,customFragmentShaderID:Pt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:X,batching:Fe,batchingColor:Fe&&C._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&C.instanceColor!==null,instancingMorph:Ht&&C.morphTexture!==null,outputColorSpace:Gt===null?i.outputColorSpace:Gt.isXRRenderTarget===!0?Gt.texture.colorSpace:ue.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Wt,matcap:ae,envMap:me,envMapMode:me&&z.mapping,envMapPMREM:j,envMapMaxLod:j?ie.length-1:null,envMapSize:j?ie[0].width:null,aoMap:ct,lightMap:at,bumpMap:It,normalMap:xt,displacementMap:ne,emissiveMap:Bt,normalMapObjectSpace:xt&&_.normalMapType===jp,normalMapTangentSpace:xt&&_.normalMapType===Xi,packedNormalMap:xt&&_.normalMapType===Xi&&hT(_.normalMap.format),metalnessMap:le,roughnessMap:fe,anisotropy:_e,anisotropyMap:Kt,clearcoat:F,clearcoatMap:I,clearcoatNormalMap:E,clearcoatRoughnessMap:k,diffuseRoughness:Ze,diffuseRoughnessMap:et,dispersion:ce,retroreflection:Ce,iridescence:ot,iridescenceMap:K,iridescenceThicknessMap:lt,sheen:Ve,sheenColorMap:ft,sheenRoughnessMap:$,specularMap:Z,specularColorMap:ht,specularIntensityMap:Lt,transmission:Xt,transmissionMap:D,thicknessMap:q,gradientMap:nt,opaque:_.transparent===!1&&_.blending===Dr&&_.alphaToCoverage===!1,alphaMap:rt,alphaTest:yt,alphaHash:wt,combine:_.combine,mapUv:Wt&&f(_.map.channel),aoMapUv:ct&&f(_.aoMap.channel),lightMapUv:at&&f(_.lightMap.channel),bumpMapUv:It&&f(_.bumpMap.channel),normalMapUv:xt&&f(_.normalMap.channel),displacementMapUv:ne&&f(_.displacementMap.channel),emissiveMapUv:Bt&&f(_.emissiveMap.channel),metalnessMapUv:le&&f(_.metalnessMap.channel),roughnessMapUv:fe&&f(_.roughnessMap.channel),anisotropyMapUv:Kt&&f(_.anisotropyMap.channel),clearcoatMapUv:I&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:K&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(_.sheenRoughnessMap.channel),specularMapUv:Z&&f(_.specularMap.channel),specularColorMapUv:ht&&f(_.specularColorMap.channel),specularIntensityMapUv:Lt&&f(_.specularIntensityMap.channel),transmissionMapUv:D&&f(_.transmissionMap.channel),thicknessMapUv:q&&f(_.thicknessMap.channel),alphaMapUv:rt&&f(_.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(xt||_e),vertexNormals:!!O.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!O.attributes.uv&&(Wt||rt),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||O.attributes.normal===void 0&&xt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:bt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:Ct,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:Wt&&_.map.isVideoTexture===!0&&ue.getTransfer(_.map.colorSpace)===Se,decodeVideoTextureEmissive:Bt&&_.emissiveMap.isVideoTexture===!0&&ue.getTransfer(_.emissiveMap.colorSpace)===Se,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===bi,flipSided:_.side===un,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:$t&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&_.extensions.multiDraw===!0||Fe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function x(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)S.push(R),S.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(m(S,_),g(S,_)),S.push(_.customProgramCacheKey),S.join()}function m(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function g(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){let S=d[_.type],R;if(S){let T=Ei[S];R=um.clone(T.uniforms)}else R=_.uniforms;return R}function M(_,S){let R=h.get(S);return R!==void 0?++R.usedTimes:(R=new lT(i,S,_,s),c.push(R),h.set(S,R)),R}function v(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:M,releaseProgram:v,releaseShaderCache:w,programs:c,dispose:b}}function dT(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function fT(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function E_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function A_(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,m,g){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},i[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=p,y.materialVariant=a(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=m,y.group=g),t++,y}function l(d,f,p,x,m,g,y){y.reversedDepth===!0&&(m=-m);let M=o(d,f,p,x,m,g);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):e.push(M)}function c(d,f,p,x,m,g){let y=o(d,f,p,x,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function h(d,f){e.length>1&&e.sort(d||fT),n.length>1&&n.sort(f||E_),s.length>1&&s.sort(f||E_)}function u(){for(let d=t,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function pT(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new A_,i.set(n,[a])):s>=r.length?(a=new A_,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function mT(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new _t};break;case"SpotLight":e={position:new P,direction:new P,color:new _t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new _t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new _t,groundColor:new _t};break;case"RectAreaLight":e={color:new _t,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function gT(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function _T(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function yT(i){let t=new mT,e=gT(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,r=new Yt,a=new Yt;function o(c){let h=0,u=0,d=0,f=0,p=0,x=0,m=0,g=0,y=0,M=0,v=0,w=0,b=0,_=0,S=0,R=0;c.sort(_T);for(let C=0,N=c.length;C<N;C++){let L=c[C],O=L.color,B=L.intensity,H=L.distance,z=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ds?z=L.shadow.map.texture:z=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=O.r*B,u+=O.g*B,d+=O.b*B;else if(L.isSunLight){let J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,Q=e.get(L);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[p]=Q,n.sunShadowMap[p]=z;let dt=X.getViewportCount();for(let Ct=0;Ct<dt;Ct++)n.sunShadowMatrix[x+Ct]=X.getMatrix(Ct),n.sunShadowCascade[x+Ct]=X._cascadeData[Ct];x+=dt,p++}n.sun[f]=J,f++}else if(L.isDirectionalLight){let J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,Q=e.get(L);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,n.directionalShadow[m]=Q,n.directionalShadowMap[m]=z,n.directionalShadowMatrix[m]=L.shadow.matrix,w++}n.directional[m]=J,m++}else if(L.isSpotLight){let J=t.get(L);J.position.setFromMatrixPosition(L.matrixWorld),J.color.copy(O).multiplyScalar(B),J.distance=H,J.coneCos=Math.cos(L.angle),J.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),J.decay=L.decay,n.spot[y]=J;let X=L.shadow;if(L.map&&(n.spotLightMap[S]=L.map,S++,X.updateMatrices(L),L.castShadow&&R++),n.spotLightMatrix[y]=X.matrix,L.castShadow){let Q=e.get(L);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,n.spotShadow[y]=Q,n.spotShadowMap[y]=z,_++}y++}else if(L.isRectAreaLight){let J=t.get(L);J.color.copy(O).multiplyScalar(B),J.halfWidth.set(L.width*.5,0,0),J.halfHeight.set(0,L.height*.5,0),n.rectArea[M]=J,M++}else if(L.isPointLight){let J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),J.distance=L.distance,J.decay=L.decay,L.castShadow){let X=L.shadow,Q=e.get(L);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,Q.shadowCameraNear=X.camera.near,Q.shadowCameraFar=X.camera.far,n.pointShadow[g]=Q,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=L.shadow.matrix,b++}n.point[g]=J,g++}else if(L.isHemisphereLight){let J=t.get(L);J.skyColor.copy(L.color).multiplyScalar(B),J.groundColor.copy(L.groundColor).multiplyScalar(B),n.hemi[v]=J,v++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let T=n.hash;(T.sunLength!==f||T.directionalLength!==m||T.pointLength!==g||T.spotLength!==y||T.rectAreaLength!==M||T.hemiLength!==v||T.numSunShadows!==p||T.numDirectionalShadows!==w||T.numPointShadows!==b||T.numSpotShadows!==_||T.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=m,n.spot.length=y,n.rectArea.length=M,n.point.length=g,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-R,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=R,T.sunLength=f,T.directionalLength=m,T.pointLength=g,T.spotLength=y,T.rectAreaLength=M,T.hemiLength=v,T.numSunShadows=p,T.numDirectionalShadows=w,T.numPointShadows=b,T.numSpotShadows=_,T.numSpotMaps=S,n.version=xT++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let v=c[y];if(v.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(g),u++}else if(v.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),d++}else if(v.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function R_(i){let t=new yT(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function vT(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new R_(i),t.set(s,[o])):r>=a.length?(o=new R_(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function TT(i,t,e){let n=new zi,s=new tt,r=new tt,a=new xe,o=new Ga,l=new Ha,c={},h=e.maxTextureSize,u={[us]:un,[un]:us,[bi]:bi},d=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:MT,fragmentShader:ST}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new te;p.setAttribute("position",new Te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Le(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Us;let g=this.type;this.render=function(b,_,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Ep&&(vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Us);let R=i.getRenderTarget(),T=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Fs),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let L=g!==this.type;L&&_.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(B=>B.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,B=b.length;O<B;O++){let H=b[O],z=H.shadow;if(z===void 0){vt("WebGLShadowMap:",H,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let J=z.getFrameExtents();s.multiply(J),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,z.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=X,z.map===null||L===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Lr){if(H.isPointLight){vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new mn(s.x,s.y,{format:ds,type:Qn,minFilter:Ne,magFilter:Ne,generateMipmaps:!1}),z.map.texture.name=H.name+".shadowMap",z.map.depthTexture=new ki(s.x,s.y,pn),z.map.depthTexture.name=H.name+".shadowMapDepth",z.map.depthTexture.format=vi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Pe,z.map.depthTexture.magFilter=Pe}else H.isPointLight?(z.map=new lo(s.x),z.map.depthTexture=new Ca(s.x,jn)):(z.map=new mn(s.x,s.y),z.map.depthTexture=new ki(s.x,s.y,jn)),z.map.depthTexture.name=H.name+".shadowMap",z.map.depthTexture.format=vi,this.type===Us?(z.map.depthTexture.compareFunction=X?Od:Fd,z.map.depthTexture.minFilter=Ne,z.map.depthTexture.magFilter=Ne):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Pe,z.map.depthTexture.magFilter=Pe);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let Q=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();H.isPointLight!==!0&&z.updateMatrices(H,S);let dt=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:S.layers;for(let Ct=0;Ct<Q;Ct++){let Qt=z.getCamera(Ct);if(H.isPointLight){let Y=z.camera,St=z.matrix,Pt=H.distance||Y.far;Pt!==Y.far&&(Y.far=Pt,Y.updateProjectionMatrix()),Yc.setFromMatrixPosition(H.matrixWorld),Y.position.copy(Yc),Sm.copy(Y.position),Sm.add(bT[Ct]),Y.up.copy(wT[Ct]),Y.lookAt(Sm),Y.updateMatrixWorld(),St.makeTranslation(-Yc.x,-Yc.y,-Yc.z),C_.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),z._frustum.setFromProjectionMatrix(C_,Y.coordinateSystem,Y.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,Ct),i.clear();else{Ct===0&&(i.setRenderTarget(z.map),i.clear());let Y=z.getViewport(Ct);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),N.viewport(a)}n=z.getFrustum(Ct),v(_,S,Qt,H,dt,this.type)}z.isPointLightShadow!==!0&&this.type===Lr&&y(z,S),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(R,T,C)};function y(b,_){let S=t.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new mn(s.x,s.y,{format:ds,type:Qn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(_,null,S,d,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(_,null,S,f,x,null)}function M(b,_,S,R){let T=null,C=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)T=C;else if(T=S.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let N=T.uuid,L=_.uuid,O=c[N];O===void 0&&(O={},c[N]=O);let B=O[L];B===void 0&&(B=T.clone(),O[L]=B,_.addEventListener("dispose",w)),T=B}if(T.visible=_.visible,T.wireframe=_.wireframe,R===Lr?T.side=_.shadowSide!==null?_.shadowSide:_.side:T.side=_.shadowSide!==null?_.shadowSide:u[_.side],T.alphaMap=_.alphaMap,T.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,T.map=_.map,T.clipShadows=_.clipShadows,T.clippingPlanes=_.clippingPlanes,T.clipIntersection=_.clipIntersection,T.displacementMap=_.displacementMap,T.displacementScale=_.displacementScale,T.displacementBias=_.displacementBias,T.wireframeLinewidth=_.wireframeLinewidth,T.linewidth=_.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let N=i.properties.get(T);N.light=S}return T}function v(b,_,S,R,T,C){if(b.visible===!1)return;if(b.layers.test(T)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&C===Lr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let O=t.update(b),B=b.material;if(Array.isArray(B)){let H=O.groups;for(let z=0,J=H.length;z<J;z++){let X=H[z],Q=B[X.materialIndex];if(Q&&Q.visible){let dt=M(b,Q,R,C);b.onBeforeShadow(i,b,_,S,O,dt,X),i.renderBufferDirect(S,null,O,dt,b,X),b.onAfterShadow(i,b,_,S,O,dt,X)}}}else if(B.visible){let H=M(b,B,R,C);b.onBeforeShadow(i,b,_,S,O,H,null),i.renderBufferDirect(S,null,O,H,b,null),b.onAfterShadow(i,b,_,S,O,H,null)}}let L=b.children;for(let O=0,B=L.length;O<B;O++)v(L[O],_,S,R,T,C)}function w(b){b.target.removeEventListener("dispose",w);for(let S in c){let R=c[S],T=b.target.uuid;T in R&&(R[T].dispose(),delete R[T])}}}function ET(i,t){function e(){let D=!1,q=new xe,nt=null,rt=new xe(0,0,0,0);return{setMask:function(yt){nt!==yt&&!D&&(i.colorMask(yt,yt,yt,yt),nt=yt)},setLocked:function(yt){D=yt},setClear:function(yt,wt,$t,it,ie){ie===!0&&(yt*=it,wt*=it,$t*=it),q.set(yt,wt,$t,it),rt.equals(q)===!1&&(i.clearColor(yt,wt,$t,it),rt.copy(q))},reset:function(){D=!1,nt=null,rt.set(-1,0,0,0)}}}function n(){let D=!1,q=!1,nt=null,rt=null,yt=null;return{setReversed:function(wt){if(q!==wt){let $t=t.get("EXT_clip_control");wt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),q=wt;let it=yt;yt=null,this.setClear(it)}},getReversed:function(){return q},setTest:function(wt){wt?bt(i.DEPTH_TEST):Ht(i.DEPTH_TEST)},setMask:function(wt){nt!==wt&&!D&&(i.depthMask(wt),nt=wt)},setFunc:function(wt){if(q&&(wt=Kx[wt]),rt!==wt){switch(wt){case Jo:i.depthFunc(i.NEVER);break;case Ko:i.depthFunc(i.ALWAYS);break;case jo:i.depthFunc(i.LESS);break;case hr:i.depthFunc(i.LEQUAL);break;case Qo:i.depthFunc(i.EQUAL);break;case tl:i.depthFunc(i.GEQUAL);break;case el:i.depthFunc(i.GREATER);break;case nl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=wt}},setLocked:function(wt){D=wt},setClear:function(wt){yt!==wt&&(yt=wt,q&&(wt=1-wt),i.clearDepth(wt))},reset:function(){D=!1,nt=null,rt=null,yt=null,q=!1}}}function s(){let D=!1,q=null,nt=null,rt=null,yt=null,wt=null,$t=null,it=null,ie=null;return{setTest:function(Ot){D||(Ot?bt(i.STENCIL_TEST):Ht(i.STENCIL_TEST))},setMask:function(Ot){q!==Ot&&!D&&(i.stencilMask(Ot),q=Ot)},setFunc:function(Ot,Tt,re){(nt!==Ot||rt!==Tt||yt!==re)&&(i.stencilFunc(Ot,Tt,re),nt=Ot,rt=Tt,yt=re)},setOp:function(Ot,Tt,re){(wt!==Ot||$t!==Tt||it!==re)&&(i.stencilOp(Ot,Tt,re),wt=Ot,$t=Tt,it=re)},setLocked:function(Ot){D=Ot},setClear:function(Ot){ie!==Ot&&(i.clearStencil(Ot),ie=Ot)},reset:function(){D=!1,q=null,nt=null,rt=null,yt=null,wt=null,$t=null,it=null,ie=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,y=null,M=null,v=null,w=null,b=null,_=null,S=new _t(0,0,0),R=0,T=!1,C=null,N=null,L=null,O=null,B=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,J=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=J>=1):X.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=J>=2);let Q=null,dt={},Ct=i.getParameter(i.SCISSOR_BOX),Qt=i.getParameter(i.VIEWPORT),Y=new xe().fromArray(Ct),St=new xe().fromArray(Qt);function Pt(D,q,nt,rt){let yt=new Uint8Array(4),wt=i.createTexture();i.bindTexture(D,wt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<nt;$t++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(q,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(q+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return wt}let Gt={};Gt[i.TEXTURE_2D]=Pt(i.TEXTURE_2D,i.TEXTURE_2D,1),Gt[i.TEXTURE_CUBE_MAP]=Pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Gt[i.TEXTURE_2D_ARRAY]=Pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Gt[i.TEXTURE_3D]=Pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),bt(i.DEPTH_TEST),a.setFunc(hr),xt(!1),ne(gd),bt(i.CULL_FACE),at(Fs);function bt(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Ht(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Fe(D,q){return D===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===q&&d[i.READ_FRAMEBUFFER]===q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,q),d[i.DRAW_FRAMEBUFFER]=q,d[i.READ_FRAMEBUFFER]=q,!0):d[D]===q?!1:(i.bindFramebuffer(D,q),d[D]=q,!0)}function Wt(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),d[D]||null}function ae(D,q){let nt=p,rt=!1;if(D){nt=f.get(q),nt===void 0&&(nt=[],f.set(q,nt));let yt=D.textures;if(nt.length!==yt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let wt=0,$t=yt.length;wt<$t;wt++)nt[wt]=i.COLOR_ATTACHMENT0+wt;nt.length=yt.length,rt=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,rt=!0);rt&&i.drawBuffers(nt)}function me(D){return x!==D?(i.useProgram(D),x=D,!0):!1}let j={[Os]:i.FUNC_ADD,[Rp]:i.FUNC_SUBTRACT,[Cp]:i.FUNC_REVERSE_SUBTRACT};j[Ip]=i.MIN,j[Pp]=i.MAX;let ct={[Lp]:i.ZERO,[Dp]:i.ONE,[Np]:i.SRC_COLOR,[vd]:i.SRC_ALPHA,[kp]:i.SRC_ALPHA_SATURATE,[Bp]:i.DST_COLOR,[Fp]:i.DST_ALPHA,[Up]:i.ONE_MINUS_SRC_COLOR,[Md]:i.ONE_MINUS_SRC_ALPHA,[zp]:i.ONE_MINUS_DST_COLOR,[Op]:i.ONE_MINUS_DST_ALPHA,[Vp]:i.CONSTANT_COLOR,[Gp]:i.ONE_MINUS_CONSTANT_COLOR,[Hp]:i.CONSTANT_ALPHA,[Wp]:i.ONE_MINUS_CONSTANT_ALPHA};function at(D,q,nt,rt,yt,wt,$t,it,ie,Ot){if(D===Fs){m===!0&&(Ht(i.BLEND),m=!1);return}if(m===!1&&(bt(i.BLEND),m=!0),D!==Ap){if(D!==g||Ot!==T){if((y!==Os||w!==Os)&&(i.blendEquation(i.FUNC_ADD),y=Os,w=Os),Ot)switch(D){case Dr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xd:i.blendFunc(i.ONE,i.ONE);break;case _d:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ut("WebGLState: Invalid blending: ",D);break}else switch(D){case Dr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xd:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case _d:Ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yd:Ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ut("WebGLState: Invalid blending: ",D);break}M=null,v=null,b=null,_=null,S.set(0,0,0),R=0,g=D,T=Ot}return}yt=yt||q,wt=wt||nt,$t=$t||rt,(q!==y||yt!==w)&&(i.blendEquationSeparate(j[q],j[yt]),y=q,w=yt),(nt!==M||rt!==v||wt!==b||$t!==_)&&(i.blendFuncSeparate(ct[nt],ct[rt],ct[wt],ct[$t]),M=nt,v=rt,b=wt,_=$t),(it.equals(S)===!1||ie!==R)&&(i.blendColor(it.r,it.g,it.b,ie),S.copy(it),R=ie),g=D,T=!1}function It(D,q){D.side===bi?Ht(i.CULL_FACE):bt(i.CULL_FACE);let nt=D.side===un;q&&(nt=!nt),xt(nt),D.blending===Dr&&D.transparent===!1?at(Fs):at(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let rt=D.stencilWrite;o.setTest(rt),rt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),le(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?bt(i.SAMPLE_ALPHA_TO_COVERAGE):Ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function xt(D){C!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),C=D)}function ne(D){D!==wp?(bt(i.CULL_FACE),D!==N&&(D===gd?i.cullFace(i.BACK):D===Tp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ht(i.CULL_FACE),N=D}function Bt(D){D!==L&&(z&&i.lineWidth(D),L=D)}function le(D,q,nt){D?(bt(i.POLYGON_OFFSET_FILL),(O!==q||B!==nt)&&(O=q,B=nt,a.getReversed()&&(q=-q,nt=-nt),i.polygonOffset(q,nt))):Ht(i.POLYGON_OFFSET_FILL)}function fe(D){D?bt(i.SCISSOR_TEST):Ht(i.SCISSOR_TEST)}function _e(D){D===void 0&&(D=i.TEXTURE0+H-1),Q!==D&&(i.activeTexture(D),Q=D)}function F(D,q,nt){nt===void 0&&(Q===null?nt=i.TEXTURE0+H-1:nt=Q);let rt=dt[nt];rt===void 0&&(rt={type:void 0,texture:void 0},dt[nt]=rt),(rt.type!==D||rt.texture!==q)&&(Q!==nt&&(i.activeTexture(nt),Q=nt),i.bindTexture(D,q||Gt[D]),rt.type=D,rt.texture=q)}function Ze(){let D=dt[Q];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ce(){try{i.compressedTexImage2D(...arguments)}catch(D){Ut("WebGLState:",D)}}function Ce(){try{i.compressedTexImage3D(...arguments)}catch(D){Ut("WebGLState:",D)}}function ot(){try{i.texSubImage2D(...arguments)}catch(D){Ut("WebGLState:",D)}}function Ve(){try{i.texSubImage3D(...arguments)}catch(D){Ut("WebGLState:",D)}}function Xt(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Ut("WebGLState:",D)}}function Kt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Ut("WebGLState:",D)}}function I(){try{i.texStorage2D(...arguments)}catch(D){Ut("WebGLState:",D)}}function E(){try{i.texStorage3D(...arguments)}catch(D){Ut("WebGLState:",D)}}function k(){try{i.texImage2D(...arguments)}catch(D){Ut("WebGLState:",D)}}function et(){try{i.texImage3D(...arguments)}catch(D){Ut("WebGLState:",D)}}function K(D){return u[D]!==void 0?u[D]:i.getParameter(D)}function lt(D,q){u[D]!==q&&(i.pixelStorei(D,q),u[D]=q)}function ft(D){Y.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Y.copy(D))}function $(D){St.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),St.copy(D))}function Z(D,q){let nt=c.get(q);nt===void 0&&(nt=new WeakMap,c.set(q,nt));let rt=nt.get(D);rt===void 0&&(rt=i.getUniformBlockIndex(q,D.name),i.uniformBlockBinding(q,rt,rt),nt.set(D,rt))}function ht(D,q,nt){let yt=c.get(q).get(D);l[yt]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,yt,nt),l[yt]=nt)}function Lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Q=null,dt={},d={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,y=null,M=null,v=null,w=null,b=null,_=null,S=new _t(0,0,0),R=0,T=!1,C=null,N=null,L=null,O=null,B=null,Y.set(0,0,i.canvas.width,i.canvas.height),St.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:bt,disable:Ht,bindFramebuffer:Fe,getBoundFramebuffer:Wt,drawBuffers:ae,useProgram:me,setBlending:at,setMaterial:It,setFlipSided:xt,setCullFace:ne,setLineWidth:Bt,setPolygonOffset:le,setScissorTest:fe,activeTexture:_e,bindTexture:F,unbindTexture:Ze,compressedTexImage2D:ce,compressedTexImage3D:Ce,texImage2D:k,texImage3D:et,pixelStorei:lt,getParameter:K,updateUBOMapping:Z,uniformBlockBinding:ht,texStorage2D:I,texStorage3D:E,texSubImage2D:ot,texSubImage3D:Ve,compressedTexSubImage2D:Xt,compressedTexSubImage3D:Kt,scissor:ft,viewport:$,reset:Lt}}function AT(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new tt,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,E){return m?new OffscreenCanvas(I,E):va("canvas")}function y(I,E,k){let et=1,K=Kt(I);if((K.width>k||K.height>k)&&(et=k/Math.max(K.width,K.height)),et<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let lt=Math.floor(et*K.width),ft=Math.floor(et*K.height);d===void 0&&(d=g(lt,ft));let $=E?g(lt,ft):d;return $.width=lt,$.height=ft,$.getContext("2d").drawImage(I,0,0,lt,ft),vt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+lt+"x"+ft+")."),$}else return"data"in I&&vt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),I;return I}function M(I){return I.type===pn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function v(I){i.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(I,E,k,et,K,lt=!1){if(I!==null){if(i[I]!==void 0)return i[I];vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ft;et&&(ft=t.get("EXT_texture_norm16"),ft||vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=E;if(E===i.RED&&(k===i.FLOAT&&($=i.R32F),k===i.HALF_FLOAT&&($=i.R16F),k===i.UNSIGNED_BYTE&&($=i.R8),k===i.UNSIGNED_SHORT&&ft&&($=ft.R16_EXT),k===i.SHORT&&ft&&($=ft.R16_SNORM_EXT)),E===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.R8UI),k===i.UNSIGNED_SHORT&&($=i.R16UI),k===i.UNSIGNED_INT&&($=i.R32UI),k===i.BYTE&&($=i.R8I),k===i.SHORT&&($=i.R16I),k===i.INT&&($=i.R32I)),E===i.RG&&(k===i.FLOAT&&($=i.RG32F),k===i.HALF_FLOAT&&($=i.RG16F),k===i.UNSIGNED_BYTE&&($=i.RG8),k===i.UNSIGNED_SHORT&&ft&&($=ft.RG16_EXT),k===i.SHORT&&ft&&($=ft.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RG8UI),k===i.UNSIGNED_SHORT&&($=i.RG16UI),k===i.UNSIGNED_INT&&($=i.RG32UI),k===i.BYTE&&($=i.RG8I),k===i.SHORT&&($=i.RG16I),k===i.INT&&($=i.RG32I)),E===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RGB8UI),k===i.UNSIGNED_SHORT&&($=i.RGB16UI),k===i.UNSIGNED_INT&&($=i.RGB32UI),k===i.BYTE&&($=i.RGB8I),k===i.SHORT&&($=i.RGB16I),k===i.INT&&($=i.RGB32I)),E===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RGBA8UI),k===i.UNSIGNED_SHORT&&($=i.RGBA16UI),k===i.UNSIGNED_INT&&($=i.RGBA32UI),k===i.BYTE&&($=i.RGBA8I),k===i.SHORT&&($=i.RGBA16I),k===i.INT&&($=i.RGBA32I)),E===i.RGB&&(k===i.UNSIGNED_SHORT&&ft&&($=ft.RGB16_EXT),k===i.SHORT&&ft&&($=ft.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),E===i.RGBA){let Z=lt?ya:ue.getTransfer(K);k===i.FLOAT&&($=i.RGBA32F),k===i.HALF_FLOAT&&($=i.RGBA16F),k===i.UNSIGNED_BYTE&&($=Z===Se?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&ft&&($=ft.RGBA16_EXT),k===i.SHORT&&ft&&($=ft.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function _(I,E){let k;return I?E===null||E===jn||E===Bs?k=i.DEPTH24_STENCIL8:E===pn?k=i.DEPTH32F_STENCIL8:E===Fr&&(k=i.DEPTH24_STENCIL8,vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===jn||E===Bs?k=i.DEPTH_COMPONENT24:E===pn?k=i.DEPTH_COMPONENT32F:E===Fr&&(k=i.DEPTH_COMPONENT16),k}function S(I,E){return M(I)===!0||I.isFramebufferTexture&&I.minFilter!==Pe&&I.minFilter!==Ne?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function R(I){let E=new WeakRef(I);n.get(I).__ref=E,p.add(E),x.register(I,E,E)}function T(I){let E=n.get(I).__ref;E!==void 0&&(p.delete(E),x.unregister(E))}function C(I){L(I.target)}function N(I){O(I.target)}function L(I){I.removeEventListener("dispose",C),T(I),H(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function O(I){I.removeEventListener("dispose",N),T(I),J(I)}function B(){for(let I of p){let E=I.deref();E!==void 0&&(E.isRenderTarget===!0?O(E):L(E))}p.clear(),u.clear()}function H(I){let E=n.get(I);if(E.__webglInit===void 0)return;let k=I.source,et=f.get(k);if(et){let K=et[E.__cacheKey];K.usedTimes--,K.usedTimes===0&&z(I),Object.keys(et).length===0&&f.delete(k)}n.remove(I)}function z(I){let E=n.get(I);i.deleteTexture(E.__webglTexture);let k=I.source,et=f.get(k);delete et[E.__cacheKey],a.memory.textures--}function J(I){let E=n.get(I);E.__depthDisposeCallback&&E.__depthDisposeCallback();let k=I.depthTexture;if(k&&k.renderTarget===I&&L(k),I.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(E.__webglFramebuffer[K]))for(let lt=0;lt<E.__webglFramebuffer[K].length;lt++)i.deleteFramebuffer(E.__webglFramebuffer[K][lt]);else i.deleteFramebuffer(E.__webglFramebuffer[K]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[K])}else{if(Array.isArray(E.__webglFramebuffer))for(let K=0;K<E.__webglFramebuffer.length;K++)i.deleteFramebuffer(E.__webglFramebuffer[K]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let K=0;K<E.__webglColorRenderbuffer.length;K++)E.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[K]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let et=I.textures;for(let K=0,lt=et.length;K<lt;K++){let ft=n.get(et[K]);ft.__webglTexture&&(i.deleteTexture(ft.__webglTexture),a.memory.textures--),n.remove(et[K])}n.remove(I)}let X=0;function Q(){X=0}function dt(){return X}function Ct(I){X=I}function Qt(){let I=X;return I>=s.maxTextures&&vt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,I}function Y(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.mipmapsAutoUpdate),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function St(I,E){let k=n.get(I);if(I.isVideoTexture&&Ve(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&k.__version!==I.version){let et=I.image;if(et===null)vt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)vt("WebGLRenderer: Texture marked for update but image is incomplete");else{at(k,I,E);return}}else I.isExternalTexture&&(k.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+E)}function Pt(I,E){let k=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&k.__version!==I.version){at(k,I,E);return}else I.isExternalTexture&&(k.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+E)}function Gt(I,E){let k=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&k.__version!==I.version){at(k,I,E);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+E)}function bt(I,E){let k=n.get(I);if(I.version>0&&k.__version!==I.version){It(k,I,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+E)}let Ht={[bs]:i.REPEAT,[Cn]:i.CLAMP_TO_EDGE,[ma]:i.MIRRORED_REPEAT},Fe={[Pe]:i.NEAREST,[Qa]:i.NEAREST_MIPMAP_NEAREST,[lc]:i.NEAREST_MIPMAP_LINEAR,[Ne]:i.LINEAR,[Rd]:i.LINEAR_MIPMAP_NEAREST,[ai]:i.LINEAR_MIPMAP_LINEAR},Wt={[tm]:i.NEVER,[Bd]:i.ALWAYS,[em]:i.LESS,[Fd]:i.LEQUAL,[nm]:i.EQUAL,[Od]:i.GEQUAL,[im]:i.GREATER,[sm]:i.NOTEQUAL};function ae(I,E){let k=E.magFilter,et=E.minFilter;if(E.type===pn&&E.format!==vi&&E.format!==Ti&&t.has("OES_texture_float_linear")===!1&&((k!==Pe||et!==Pe&&et!==Qa)&&fn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=Pe,et=et!==Pe&&et!==Ne&&E.mipmaps.length>0?Qa:Pe),i.texParameteri(I,i.TEXTURE_WRAP_S,Ht[E.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Ht[E.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Ht[E.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Fe[k]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Fe[et]),E.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Wt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Pe||E.minFilter!==lc&&E.minFilter!==ai||E.type===pn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function me(I,E){let k=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",C),R(E));let et=E.source,K=f.get(et);K===void 0&&(K={},f.set(et,K));let lt=Y(E);if(lt!==I.__cacheKey){K[lt]===void 0&&(K[lt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),K[lt].usedTimes++;let ft=K[I.__cacheKey];ft!==void 0&&(K[I.__cacheKey].usedTimes--,ft.usedTimes===0&&z(E)),I.__cacheKey=lt,I.__webglTexture=K[lt].texture}return k}function j(I,E,k){return Math.floor(Math.floor(I/k)/E)}function ct(I,E,k,et){let lt=I.updateRanges;if(lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,k,et,E.data);else{lt.sort((Lt,D)=>Lt.start-D.start);let ft=0;for(let Lt=1;Lt<lt.length;Lt++){let D=lt[ft],q=lt[Lt],nt=D.start+D.count,rt=j(q.start,E.width,4),yt=j(D.start,E.width,4);q.start<=nt+1&&rt===yt&&j(q.start+q.count-1,E.width,4)===rt?D.count=Math.max(D.count,q.start+q.count-D.start):(++ft,lt[ft]=q)}lt.length=ft+1;let $=e.getParameter(i.UNPACK_ROW_LENGTH),Z=e.getParameter(i.UNPACK_SKIP_PIXELS),ht=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Lt=0,D=lt.length;Lt<D;Lt++){let q=lt[Lt],nt=Math.floor(q.start/4),rt=Math.ceil(q.count/4),yt=nt%E.width,wt=Math.floor(nt/E.width),$t=rt,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(i.UNPACK_SKIP_ROWS,wt),e.texSubImage2D(i.TEXTURE_2D,0,yt,wt,$t,it,k,et,E.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,$),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(i.UNPACK_SKIP_ROWS,ht)}}function at(I,E,k){let et=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(et=i.TEXTURE_3D);let K=me(I,E),lt=E.source;e.bindTexture(et,I.__webglTexture,i.TEXTURE0+k);let ft=n.get(lt);if(lt.version!==ft.__version||K===!0){if(e.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let it=ue.getPrimaries(ue.workingColorSpace),ie=E.colorSpace===qi?null:ue.getPrimaries(E.colorSpace),Ot=E.colorSpace===qi||it===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let Z=y(E.image,!1,s.maxTextureSize);Z=Xt(E,Z);let ht=r.convert(E.format,E.colorSpace),Lt=r.convert(E.type),D=b(E.internalFormat,ht,Lt,E.normalized,E.colorSpace,E.isVideoTexture);ae(et,E);let q,nt=E.mipmaps,rt=E.isVideoTexture!==!0,yt=ft.__version===void 0||K===!0,wt=lt.dataReady,$t=S(E,Z);if(E.isDepthTexture)D=_(E.format===Ti,E.type),yt&&(rt?e.texStorage2D(i.TEXTURE_2D,1,D,Z.width,Z.height):e.texImage2D(i.TEXTURE_2D,0,D,Z.width,Z.height,0,ht,Lt,null));else if(E.isDataTexture)if(nt.length>0){rt&&yt&&e.texStorage2D(i.TEXTURE_2D,$t,D,nt[0].width,nt[0].height);for(let it=0,ie=nt.length;it<ie;it++)q=nt[it],rt?wt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,q.width,q.height,ht,Lt,q.data):e.texImage2D(i.TEXTURE_2D,it,D,q.width,q.height,0,ht,Lt,q.data);E.generateMipmaps=!1}else rt?(yt&&e.texStorage2D(i.TEXTURE_2D,$t,D,Z.width,Z.height),wt&&ct(E,Z,ht,Lt)):e.texImage2D(i.TEXTURE_2D,0,D,Z.width,Z.height,0,ht,Lt,Z.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){rt&&yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,D,nt[0].width,nt[0].height,Z.depth);for(let it=0,ie=nt.length;it<ie;it++)if(q=nt[it],E.format!==Pn)if(ht!==null)if(rt){if(wt)if(E.layerUpdates.size>0){let Ot=Vd(q.width,q.height,E.format,E.type);for(let Tt of E.layerUpdates){let re=q.data.subarray(Tt*Ot/q.data.BYTES_PER_ELEMENT,(Tt+1)*Ot/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,Tt,q.width,q.height,1,ht,re)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,q.width,q.height,Z.depth,ht,q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,D,q.width,q.height,Z.depth,0,q.data,0,0);else vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?wt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,q.width,q.height,Z.depth,ht,Lt,q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,D,q.width,q.height,Z.depth,0,ht,Lt,q.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{rt&&yt&&e.texStorage2D(i.TEXTURE_2D,$t,D,nt[0].width,nt[0].height);for(let it=0,ie=nt.length;it<ie;it++)q=nt[it],E.format!==Pn?ht!==null?rt?wt&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,q.width,q.height,ht,q.data):e.compressedTexImage2D(i.TEXTURE_2D,it,D,q.width,q.height,0,q.data):vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?wt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,q.width,q.height,ht,Lt,q.data):e.texImage2D(i.TEXTURE_2D,it,D,q.width,q.height,0,ht,Lt,q.data)}else if(E.isDataArrayTexture)if(rt){if(yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,D,Z.width,Z.height,Z.depth),wt)if(E.layerUpdates.size>0){let it=Vd(Z.width,Z.height,E.format,E.type);for(let ie of E.layerUpdates){let Ot=Z.data.subarray(ie*it/Z.data.BYTES_PER_ELEMENT,(ie+1)*it/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,Z.width,Z.height,1,ht,Lt,Ot)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,ht,Lt,Z.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,D,Z.width,Z.height,Z.depth,0,ht,Lt,Z.data);else if(E.isData3DTexture)rt?(yt&&e.texStorage3D(i.TEXTURE_3D,$t,D,Z.width,Z.height,Z.depth),wt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,ht,Lt,Z.data)):e.texImage3D(i.TEXTURE_3D,0,D,Z.width,Z.height,Z.depth,0,ht,Lt,Z.data);else if(E.isFramebufferTexture){if(yt)if(rt)e.texStorage2D(i.TEXTURE_2D,$t,D,Z.width,Z.height);else{let it=Z.width,ie=Z.height;for(let Ot=0;Ot<$t;Ot++)e.texImage2D(i.TEXTURE_2D,Ot,D,it,ie,0,ht,Lt,null),it>>=1,ie>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let it=i.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==it){it.appendChild(Z),u.add(E),it.onpaint=re=>{let Je=re.changedElements;for(let di of u)Je.includes(di.image)&&(di.needsUpdate=!0)},it.requestPaint();return}let ie;try{ie=it.getElementImageDefaultSize(Z)}catch(re){if(re.name!=="InvalidStateError")throw re;it.requestPaint();return}let Ot=Math.ceil(ie.width),Tt=Math.ceil(ie.height);if(Ot===0||Tt===0)return;(yt||I.__width!==Ot||I.__height!==Tt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ot,Tt,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Ot,I.__height=Tt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Z,{width:Ot,height:Tt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(nt.length>0){if(rt&&yt){let it=Kt(nt[0]);e.texStorage2D(i.TEXTURE_2D,$t,D,it.width,it.height)}for(let it=0,ie=nt.length;it<ie;it++)q=nt[it],rt?wt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,ht,Lt,q):e.texImage2D(i.TEXTURE_2D,it,D,ht,Lt,q);E.generateMipmaps=!1}else if(rt){if(yt){let it=Kt(Z);e.texStorage2D(i.TEXTURE_2D,$t,D,it.width,it.height)}wt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,Lt,Z)}else e.texImage2D(i.TEXTURE_2D,0,D,ht,Lt,Z);M(E)&&E.mipmapsAutoUpdate===!0&&v(et),ft.__version=lt.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function It(I,E,k){if(E.image.length!==6)return;let et=me(I,E),K=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+k);let lt=n.get(K);if(K.version!==lt.__version||et===!0){e.activeTexture(i.TEXTURE0+k);let ft=ue.getPrimaries(ue.workingColorSpace),$=E.colorSpace===qi?null:ue.getPrimaries(E.colorSpace),Z=E.colorSpace===qi||ft===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let ht=E.isCompressedTexture||E.image[0].isCompressedTexture,Lt=E.image[0]&&E.image[0].isDataTexture,D=[];for(let Tt=0;Tt<6;Tt++)!ht&&!Lt?D[Tt]=y(E.image[Tt],!0,s.maxCubemapSize):D[Tt]=Lt?E.image[Tt].image:E.image[Tt],D[Tt]=Xt(E,D[Tt]);let q=D[0],nt=r.convert(E.format,E.colorSpace),rt=r.convert(E.type),yt=b(E.internalFormat,nt,rt,E.normalized,E.colorSpace),wt=E.isVideoTexture!==!0,$t=lt.__version===void 0||et===!0,it=K.dataReady,ie=S(E,q);ae(i.TEXTURE_CUBE_MAP,E);let Ot;if(E.isDepthTexture){if(yt=_(E.format===Ti,E.type),$t)if(wt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,yt,q.width,q.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,yt,q.width,q.height,0,nt,rt,null)}else if(ht){wt&&$t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ie,yt,q.width,q.height);for(let Tt=0;Tt<6;Tt++){Ot=D[Tt].mipmaps;for(let re=0;re<Ot.length;re++){let Je=Ot[re];E.format!==Pn?nt!==null?wt?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,re,0,0,Je.width,Je.height,nt,Je.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,re,yt,Je.width,Je.height,0,Je.data):vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):wt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,re,0,0,Je.width,Je.height,nt,rt,Je.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,re,yt,Je.width,Je.height,0,nt,rt,Je.data)}}}else{if(Ot=E.mipmaps,wt&&$t){Ot.length>0&&ie++;let Tt=Kt(D[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ie,yt,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(Lt){wt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,D[Tt].width,D[Tt].height,nt,rt,D[Tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,yt,D[Tt].width,D[Tt].height,0,nt,rt,D[Tt].data);for(let re=0;re<Ot.length;re++){let di=Ot[re].image[Tt].image;wt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,re+1,0,0,di.width,di.height,nt,rt,di.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,re+1,yt,di.width,di.height,0,nt,rt,di.data)}}else{wt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,nt,rt,D[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,yt,nt,rt,D[Tt]);for(let re=0;re<Ot.length;re++){let Je=Ot[re];wt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,re+1,0,0,nt,rt,Je.image[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,re+1,yt,nt,rt,Je.image[Tt])}}}M(E)&&E.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),lt.__version=K.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function xt(I,E,k,et,K,lt){let ft=r.convert(k.format,k.colorSpace),$=r.convert(k.type),Z=b(k.internalFormat,ft,$,k.normalized,k.colorSpace),ht=n.get(E),Lt=n.get(k);if(Lt.__renderTarget=E,!ht.__hasExternalTextures){let D=Math.max(1,E.width>>lt),q=Math.max(1,E.height>>lt);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,lt,Z,D,q,E.depth,0,ft,$,null):e.texImage2D(K,lt,Z,D,q,0,ft,$,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),ot(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,K,Lt.__webglTexture,0,Ce(E)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,K,Lt.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(I,E,k){if(i.bindRenderbuffer(i.RENDERBUFFER,I),E.depthBuffer){let et=E.depthTexture,K=et&&et.isDepthTexture?et.type:null,lt=_(E.stencilBuffer,K),ft=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ot(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce(E),lt,E.width,E.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce(E),lt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,lt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,I)}else{let et=E.textures;for(let K=0;K<et.length;K++){let lt=et[K],ft=r.convert(lt.format,lt.colorSpace),$=r.convert(lt.type),Z=b(lt.internalFormat,ft,$,lt.normalized,lt.colorSpace);ot(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce(E),Z,E.width,E.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce(E),Z,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Z,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Bt(I,E,k){let et=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(E.depthTexture);K.__renderTarget=E;let lt=et?E.depthTexture.image[0]:E.depthTexture.image;(!K.__webglTexture||lt.width!==E.width||lt.height!==E.height)&&(lt.width=E.width,lt.height=E.height,E.depthTexture.needsUpdate=!0),et?bt(E.depthTexture,0):St(E.depthTexture,0);let ft=K.__webglTexture,$=Ce(E),Z=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,ht=E.depthTexture.format===Ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===vi)ot(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,Z,ft,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,ht,Z,ft,0);else if(E.depthTexture.format===Ti)ot(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,Z,ft,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,ht,Z,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function le(I){let E=n.get(I),k=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let et=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),et){let K=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,et.removeEventListener("dispose",K)};et.addEventListener("dispose",K),E.__depthDisposeCallback=K}E.__boundDepthTexture=et}if(I.depthTexture&&!E.__autoAllocateDepthBuffer)if(k)for(let et=0;et<6;et++)Bt(E.__webglFramebuffer[et],I,et);else I.texture.mipmaps.length>0?Bt(E.__webglFramebuffer[0],I,0):Bt(E.__webglFramebuffer,I,0);else if(k){E.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[et]),E.__webglDepthbuffer[et]===void 0)E.__webglDepthbuffer[et]=i.createRenderbuffer(),ne(E.__webglDepthbuffer[et],I,!1);else{let K=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=E.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,lt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),ne(E.__webglDepthbuffer,I,!1);else{let K=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(I,E,k){let et=n.get(I);E!==void 0&&xt(et.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&le(I)}function _e(I){let E=I.texture,k=n.get(I),et=n.get(E);I.addEventListener("dispose",N),R(I);let K=I.textures,lt=I.isWebGLCubeRenderTarget===!0,ft=K.length>1;if(ft||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=E.version,a.memory.textures++),lt){k.__webglFramebuffer=[];for(let $=0;$<6;$++)if(E.mipmaps.length>0){k.__webglFramebuffer[$]=[];for(let Z=0;Z<E.mipmaps.length;Z++)k.__webglFramebuffer[$][Z]=i.createFramebuffer()}else k.__webglFramebuffer[$]=i.createFramebuffer()}else{if(E.mipmaps.length>0){k.__webglFramebuffer=[];for(let $=0;$<E.mipmaps.length;$++)k.__webglFramebuffer[$]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(ft)for(let $=0,Z=K.length;$<Z;$++){let ht=n.get(K[$]);ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&ot(I)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let $=0;$<K.length;$++){let Z=K[$];k.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[$]);let ht=r.convert(Z.format,Z.colorSpace),Lt=r.convert(Z.type),D=b(Z.internalFormat,ht,Lt,Z.normalized,Z.colorSpace,I.isXRRenderTarget===!0),q=Ce(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,D,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,k.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),ne(k.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),ae(i.TEXTURE_CUBE_MAP,E);for(let $=0;$<6;$++)if(E.mipmaps.length>0)for(let Z=0;Z<E.mipmaps.length;Z++)xt(k.__webglFramebuffer[$][Z],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Z);else xt(k.__webglFramebuffer[$],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);M(E)?v(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let $=0,Z=K.length;$<Z;$++){let ht=K[$],Lt=n.get(ht),D=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(D=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(D,Lt.__webglTexture),ae(D,ht),xt(k.__webglFramebuffer,I,ht,i.COLOR_ATTACHMENT0+$,D,0),M(ht)&&v(D)}e.unbindTexture()}else{let $=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&($=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,et.__webglTexture),ae($,E),E.mipmaps.length>0)for(let Z=0;Z<E.mipmaps.length;Z++)xt(k.__webglFramebuffer[Z],I,E,i.COLOR_ATTACHMENT0,$,Z);else xt(k.__webglFramebuffer,I,E,i.COLOR_ATTACHMENT0,$,0);M(E)?v($):E.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&le(I)}function F(I){let E=I.textures;for(let k=0,et=E.length;k<et;k++){let K=E[k];if(M(K)&&K.mipmapsAutoUpdate===!0){let lt=w(I),ft=n.get(K).__webglTexture;e.bindTexture(lt,ft),v(lt),e.unbindTexture()}}}let Ze=[];function ce(I){if(I.samples>0){if(ot(I)===!1){let E=I.textures,k=I.width,et=I.height,K=i.COLOR_BUFFER_BIT,lt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=n.get(I),$=E.length>1;if($)for(let ht=0;ht<E.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let ht=0;ht<E.length;ht++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ft.__webglColorRenderbuffer[ht]);let Lt=n.get(E[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Lt,0)}i.blitFramebuffer(0,0,k,et,0,0,k,et,K,i.NEAREST),l===!0&&(Ze.length=0,Ze.push(i.COLOR_ATTACHMENT0+ht),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Ze.push(lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ze))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let ht=0;ht<E.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,ft.__webglColorRenderbuffer[ht]);let Lt=n.get(E[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,Lt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let E=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Ce(I){return Math.min(s.maxSamples,I.samples)}function ot(I){let E=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ve(I){let E=a.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function Xt(I,E){let k=I.colorSpace,et=I.format,K=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||k!==_a&&k!==qi&&(ue.getTransfer(k)===Se?(et!==Pn||K!==Dn)&&vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ut("WebGLTextures: Unsupported texture color space:",k)),E}function Kt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Qt,this.resetTextureUnits=Q,this.getTextureUnits=dt,this.setTextureUnits=Ct,this.setTexture2D=St,this.setTexture2DArray=Pt,this.setTexture3D=Gt,this.setTextureCube=bt,this.rebindTextures=fe,this.setupRenderTarget=_e,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=ot,this.dispose=B}function k_(i,t){function e(n,s=qi){let r,a=ue.getTransfer(s);if(n===Dn)return i.UNSIGNED_BYTE;if(n===hc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===uc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ld)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Cd)return i.BYTE;if(n===Id)return i.SHORT;if(n===Fr)return i.UNSIGNED_SHORT;if(n===cc)return i.INT;if(n===jn)return i.UNSIGNED_INT;if(n===pn)return i.FLOAT;if(n===Qn)return i.HALF_FLOAT;if(n===Dd)return i.ALPHA;if(n===Nd)return i.RGB;if(n===Pn)return i.RGBA;if(n===vi)return i.DEPTH_COMPONENT;if(n===Ti)return i.DEPTH_STENCIL;if(n===Or)return i.RED;if(n===to)return i.RED_INTEGER;if(n===ds)return i.RG;if(n===dc)return i.RG_INTEGER;if(n===fc)return i.RGBA_INTEGER;if(n===eo||n===no||n===io||n===so)if(a===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pc||n===mc||n===gc||n===xc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===pc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===mc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_c||n===yc||n===vc||n===Mc||n===Sc||n===ro||n===bc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_c||n===yc)return a===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Mc)return r.COMPRESSED_R11_EAC;if(n===Sc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ro)return r.COMPRESSED_RG11_EAC;if(n===bc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===wc||n===Tc||n===Ec||n===Ac||n===Rc||n===Cc||n===Ic||n===Pc||n===Lc||n===Dc||n===Nc||n===Uc||n===Fc||n===Oc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Tc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ec)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ac)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Rc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Cc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ic)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Lc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Dc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Nc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Uc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Oc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bc||n===zc||n===kc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Bc)return a===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vc||n===Gc||n===ao||n===Hc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Gc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ao)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function PT(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,hm(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,M,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,y,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===un&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===un&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),M=y.envMap,v=y.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(IT.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(V_),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===un&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function LT(i,t,e,n){let s={},r={};function a(y,M){let v=M.program;n.uniformBlockBinding(y,v,s[y.id])}function o(y,M){let v=s[y.id];v===void 0&&(p(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",m));let w=M.program;n.updateUBOMapping(y,w);let b=t.render.frame;r[y.id]!==b&&(c(y),r[y.id]=b)}function l(y){let M=i.createBuffer(),v=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,v,w),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(y){let M=s[y.id],v=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,_=v.length;b<_;b++){let S=v[b];if(Array.isArray(S))for(let R=0,T=S.length;R<T;R++)h(S[R],b,R,w);else h(S,b,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,M,v,w){if(d(y,M,v,w)===!0){let b=y.__offset,_=y.value;if(Array.isArray(_)){let S=0;for(let R=0;R<_.length;R++){let T=_[R],C=x(T,!0);u(T,y.__data,S),S+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,y.__data)}}function u(y,M,v){typeof y=="number"||typeof y=="boolean"?M[v]=y:y.isMatrix3?(M[v]=y.elements[0],M[v+1]=y.elements[1],M[v+2]=y.elements[2],M[v+3]=0,M[v+4]=y.elements[3],M[v+5]=y.elements[4],M[v+6]=y.elements[5],M[v+7]=0,M[v+8]=y.elements[6],M[v+9]=y.elements[7],M[v+10]=y.elements[8],M[v+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-v),v):y.toArray(M,v)}function d(y,M,v,w){let b=y.value,_=M+"_"+v;if(Array.isArray(b)){w[_]===void 0&&(w[_]=[]);let S=w[_],R=!1;for(let T=0;T<b.length;T++)f(b[T],S,T)===!0&&(R=!0);return R}return f(b,w,_)}function f(y,M,v){if(M[v]===void 0)return typeof y=="number"||typeof y=="boolean"?M[v]=y:ArrayBuffer.isView(y)?M[v]=y.slice():M[v]=y.clone(),!0;{let w=M[v];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return M[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function p(y){let M=y.uniforms,v=0,w=16;for(let _=0,S=M.length;_<S;_++){let R=Array.isArray(M[_])?M[_]:[M[_]];for(let T=0,C=R.length;T<C;T++){let N=R[T],L=Array.isArray(N.value)?N.value:[N.value],O=Array.isArray(M[_])||Array.isArray(N.value),B=v;for(let z=0,J=L.length;z<J;z++){let X=L[z],Q=x(X,O),dt=v%w,Ct=dt%Q.boundary,Qt=dt+Ct;v+=Ct,Qt!==0&&w-Qt<Q.storage&&(v+=w-Qt),z===0&&(B=v),v+=Q.storage}let H=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new H((v-B)/Float32Array.BYTES_PER_ELEMENT),N.__offset=B}}let b=v%w;return b>0&&(v+=w-b),y.__size=v,y.__cache={},this}function x(y,M){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):vt("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(y){let M=y.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}function NT(){return Yi===null&&(Yi=new In(DT,16,16,ds,Qn),Yi.name="DFG_LUT",Yi.minFilter=Ne,Yi.magFilter=Ne,Yi.wrapS=Cn,Yi.wrapT=Cn,Yi.generateMipmaps=!1,Yi.needsUpdate=!0),Yi}var Z1,J1,K1,j1,Q1,tM,eM,nM,iM,sM,rM,aM,oM,lM,cM,hM,uM,dM,fM,pM,mM,gM,xM,_M,yM,vM,MM,SM,bM,wM,TM,EM,AM,RM,CM,IM,PM,LM,DM,NM,UM,FM,OM,BM,zM,kM,VM,GM,HM,WM,XM,qM,YM,$M,ZM,JM,KM,jM,QM,tS,eS,nS,iS,sS,rS,aS,oS,lS,cS,hS,uS,dS,fS,pS,mS,gS,xS,_S,yS,vS,MS,SS,bS,wS,TS,ES,AS,RS,CS,IS,PS,LS,DS,NS,US,FS,OS,BS,zS,kS,VS,GS,HS,WS,XS,qS,YS,$S,ZS,JS,KS,jS,QS,tb,eb,nb,ib,sb,rb,ab,ob,lb,cb,hb,ub,db,fb,pb,mb,gb,xb,_b,yb,vb,Mb,Sb,bb,wb,Tb,Eb,Ab,se,lo,Wd,Rb,u_,Cb,bm,Et,Ei,Gd,Pb,P_,d_,Ob,Bb,L_,D_,zb,kb,Vb,Zc,jb,N_,U_,F_,O_,B_,z_,f_,p_,m_,g_,x_,wm,Tm,Em,Mm,oo,Vw,Gw,v_,qw,Hd,jw,tT,nT,sT,aT,cT,Rm,Cm,xT,MT,ST,bT,wT,C_,Yc,Sm,RT,CT,Im,Pm,IT,V_,DT,Yi,Jc,Lm=Ni(()=>{vm();vm();Z1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,J1=`#ifdef USE_ALPHAHASH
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
#endif`,K1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,j1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Q1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,eM=`#ifdef USE_AOMAP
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
#endif`,nM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,iM=`#ifdef USE_BATCHING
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
#endif`,sM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,aM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,oM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lM=`#ifdef USE_IRIDESCENCE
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
#endif`,cM=`#ifdef USE_BUMPMAP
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
#endif`,hM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,uM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_M=`#define PI 3.141592653589793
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
} // validated`,yM=`vec3 transformedNormal = objectNormal;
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
#endif`,vM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,MM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,SM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wM="gl_FragColor = linearToOutputTexel( gl_FragColor );",TM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,EM=`#ifdef USE_ENVMAP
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
#endif`,AM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,RM=`#ifdef USE_ENVMAP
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
#endif`,CM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,IM=`#ifdef USE_ENVMAP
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
#endif`,PM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,LM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,DM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,NM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,UM=`#ifdef USE_GRADIENTMAP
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
}`,FM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,OM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,BM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,kM=`#ifdef USE_ANISOTROPY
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
#endif`,VM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,GM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,HM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,WM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,XM=`PhysicalMaterial material;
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
#endif`,qM=`uniform sampler2D dfgLUT;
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
}`,YM=`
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
#endif`,$M=`#if defined( RE_IndirectDiffuse )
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
#endif`,ZM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,JM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,KM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,QM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,eS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,iS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sS=`#if defined( USE_POINTS_UV )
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
#endif`,rS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,aS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,oS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lS=`#if defined( USE_MORPHCOLORS )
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
#endif`,cS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hS=`#ifdef USE_MORPHTARGETS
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
#endif`,uS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,xS=`#ifdef USE_NORMALMAP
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
#endif`,_S=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,MS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,SS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,TS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ES=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,AS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,RS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,CS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,IS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,PS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,LS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,DS=`float getShadowMask() {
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
}`,NS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,US=`#ifdef USE_SKINNING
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
#endif`,FS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,OS=`#ifdef USE_SKINNING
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
#endif`,BS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,VS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,GS=`#ifdef USE_TRANSMISSION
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
#endif`,HS=`#ifdef USE_TRANSMISSION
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
#endif`,WS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,XS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,YS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$S=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ZS=`uniform sampler2D t2D;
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
}`,JS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,KS=`uniform float backgroundBlurriness;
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
}`,jS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,QS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tb=`#include <common>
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
}`,eb=`#if DEPTH_PACKING == 3200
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
}`,nb=`#define DISTANCE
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
}`,ib=`#define DISTANCE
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
}`,sb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ab=`uniform float scale;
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
}`,ob=`uniform vec3 diffuse;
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
}`,lb=`#include <common>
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
}`,cb=`uniform vec3 diffuse;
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
}`,hb=`#define LAMBERT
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
}`,ub=`#define LAMBERT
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
}`,db=`#define MATCAP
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
}`,fb=`#define MATCAP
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
}`,pb=`#define NORMAL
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
}`,mb=`#define NORMAL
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
}`,gb=`#define PHONG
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
}`,xb=`#define PHONG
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
}`,_b=`#define STANDARD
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
}`,yb=`#define STANDARD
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
}`,vb=`#define TOON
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
}`,Mb=`#define TOON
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
}`,Sb=`uniform float size;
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
}`,bb=`uniform vec3 diffuse;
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
}`,wb=`#include <common>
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
}`,Tb=`uniform vec3 color;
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
}`,Eb=`uniform float rotation;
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
}`,Ab=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:Z1,alphahash_pars_fragment:J1,alphamap_fragment:K1,alphamap_pars_fragment:j1,alphatest_fragment:Q1,alphatest_pars_fragment:tM,aomap_fragment:eM,aomap_pars_fragment:nM,batching_pars_vertex:iM,batching_vertex:sM,begin_vertex:rM,beginnormal_vertex:aM,bsdfs:oM,iridescence_fragment:lM,bumpmap_pars_fragment:cM,clipping_planes_fragment:hM,clipping_planes_pars_fragment:uM,clipping_planes_pars_vertex:dM,clipping_planes_vertex:fM,color_fragment:pM,color_pars_fragment:mM,color_pars_vertex:gM,color_vertex:xM,common:_M,defaultnormal_vertex:yM,displacementmap_pars_vertex:vM,displacementmap_vertex:MM,emissivemap_fragment:SM,emissivemap_pars_fragment:bM,colorspace_fragment:wM,colorspace_pars_fragment:TM,envmap_fragment:EM,envmap_common_pars_fragment:AM,envmap_pars_fragment:RM,envmap_pars_vertex:CM,envmap_physical_pars_fragment:kM,envmap_vertex:IM,fog_vertex:PM,fog_pars_vertex:LM,fog_fragment:DM,fog_pars_fragment:NM,gradientmap_pars_fragment:UM,lightmap_pars_fragment:FM,lights_lambert_fragment:OM,lights_lambert_pars_fragment:BM,lights_pars_begin:zM,lights_toon_fragment:VM,lights_toon_pars_fragment:GM,lights_phong_fragment:HM,lights_phong_pars_fragment:WM,lights_physical_fragment:XM,lights_physical_pars_fragment:qM,lights_fragment_begin:YM,lights_fragment_maps:$M,lights_fragment_end:ZM,lightprobes_pars_fragment:JM,logdepthbuf_fragment:KM,logdepthbuf_pars_fragment:jM,logdepthbuf_pars_vertex:QM,logdepthbuf_vertex:tS,map_fragment:eS,map_pars_fragment:nS,map_particle_fragment:iS,map_particle_pars_fragment:sS,metalnessmap_fragment:rS,metalnessmap_pars_fragment:aS,morphinstance_vertex:oS,morphcolor_vertex:lS,morphnormal_vertex:cS,morphtarget_pars_vertex:hS,morphtarget_vertex:uS,normal_fragment_begin:dS,normal_fragment_maps:fS,normal_pars_fragment:pS,normal_pars_vertex:mS,normal_vertex:gS,normalmap_pars_fragment:xS,clearcoat_normal_fragment_begin:_S,clearcoat_normal_fragment_maps:yS,clearcoat_pars_fragment:vS,iridescence_pars_fragment:MS,opaque_fragment:SS,packing:bS,premultiplied_alpha_fragment:wS,project_vertex:TS,dithering_fragment:ES,dithering_pars_fragment:AS,roughnessmap_fragment:RS,roughnessmap_pars_fragment:CS,shadowmap_pars_fragment:IS,shadowmap_pars_vertex:PS,shadowmap_vertex:LS,shadowmask_pars_fragment:DS,skinbase_vertex:NS,skinning_pars_vertex:US,skinning_vertex:FS,skinnormal_vertex:OS,specularmap_fragment:BS,specularmap_pars_fragment:zS,tonemapping_fragment:kS,tonemapping_pars_fragment:VS,transmission_fragment:GS,transmission_pars_fragment:HS,uv_pars_fragment:WS,uv_pars_vertex:XS,uv_vertex:qS,worldpos_vertex:YS,background_vert:$S,background_frag:ZS,backgroundCube_vert:JS,backgroundCube_frag:KS,cube_vert:jS,cube_frag:QS,depth_vert:tb,depth_frag:eb,distance_vert:nb,distance_frag:ib,equirect_vert:sb,equirect_frag:rb,linedashed_vert:ab,linedashed_frag:ob,meshbasic_vert:lb,meshbasic_frag:cb,meshlambert_vert:hb,meshlambert_frag:ub,meshmatcap_vert:db,meshmatcap_frag:fb,meshnormal_vert:pb,meshnormal_frag:mb,meshphong_vert:gb,meshphong_frag:xb,meshphysical_vert:_b,meshphysical_frag:yb,meshtoon_vert:vb,meshtoon_frag:Mb,points_vert:Sb,points_frag:bb,shadow_vert:wb,shadow_frag:Tb,sprite_vert:Eb,sprite_frag:Ab},lo=class extends mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Rs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cs(5,5,5),r=new bn({name:"CubemapFromEquirect",uniforms:Br(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:Fs});r.uniforms.tEquirect.value=e;let a=new Le(s,r),o=e.minFilter;return e.minFilter===ai&&(e.minFilter=Ne),new Pr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Wd=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Pr(1,10,null),this._boxMesh=new Le(new Cs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ri||t.mapping===Wi?(this._cubemapMaterial===null&&(this._cubemapMaterial=h_(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=c_(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=h_(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=c_(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};Rb=256,u_=256,Cb=512,bm=class{constructor(t){this._cubeMapGenerator=new Wd(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(qc(6/r),16),Rb),o=Math.min(2*a,u_),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Xd(a,!1,!1),n.texture.minFilter=Ne);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Ib());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ri||t.mapping===Wi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(qc(s),u_),Cb);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Xd(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};Et={common:{diffuse:{value:new _t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _t(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new _t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new _t(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Ei={basic:{uniforms:wn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:wn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new _t(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:wn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new _t(0)},specular:{value:new _t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:wn([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new _t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:wn([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new _t(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:wn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:wn([Et.points,Et.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:wn([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:wn([Et.common,Et.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:wn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:wn([Et.sprite,Et.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:wn([Et.common,Et.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:wn([Et.lights,Et.fog,{color:{value:new _t(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Ei.physical={uniforms:wn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new _t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new _t(0)},specularColor:{value:new _t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};Gd={r:0,b:0,g:0},Pb=new Yt,P_=new jt;P_.set(-1,0,0,0,1,0,0,0,1);d_=256,Ob=3,Bb=20,L_=256,D_=16,zb=3,kb=new P,Vb=new _t,Zc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Wd(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=kb}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Vb));let m=new Pr(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(d_,qc(t))}_fromTexture(t,e){t.mapping===ri||t.mapping===Wi?this._setSize(t.image.length===0?d_:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Xd(t,!1,!1),n=Math.log2(t)-Ob;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Xd(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Gb(),this._integrationMaterial=Hb());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/D_);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-zb)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(L_*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Wb());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};jb={[Sd]:"LINEAR_TONE_MAPPING",[bd]:"REINHARD_TONE_MAPPING",[wd]:"CINEON_TONE_MAPPING",[Td]:"ACES_FILMIC_TONE_MAPPING",[Ad]:"AGX_TONE_MAPPING",[ja]:"NEUTRAL_TONE_MAPPING",[Ed]:"CUSTOM_TONE_MAPPING"};N_=new We,U_=new ki(1,1),F_=new Ca(1),O_=new as,B_=new dr,z_=new Rs,f_=[],p_=[],m_=new Float32Array(16),g_=new Float32Array(9),x_=new Float32Array(4);wm=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=yw(e.type)}},Tm=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=zw(e.type)}},Em=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Mm=/(\w+)(\])?(\[|\.)?/g;oo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);kw(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};Vw=37297,Gw=0;v_=new jt;qw={[Sd]:"Linear",[bd]:"Reinhard",[wd]:"Cineon",[Td]:"ACESFilmic",[Ad]:"AgX",[ja]:"Neutral",[Ed]:"Custom"};Hd=new P;jw=/^[ \t]*#include +<([\w\d./]+)>/gm;tT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;nT={[Us]:"SHADOWMAP_TYPE_PCF",[Lr]:"SHADOWMAP_TYPE_VSM"};sT={[Wi]:"ENVMAP_MODE_REFRACTION"};aT={[Ka]:"ENVMAP_BLENDING_MULTIPLY",[Xp]:"ENVMAP_BLENDING_MIX",[qp]:"ENVMAP_BLENDING_ADD"};cT=0,Rm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Cm(t),e.set(t,n)),n}},Cm=class{constructor(t){this.id=cT++,this.code=t,this.usedTimes=0}};xT=0;MT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ST=`uniform sampler2D shadow_pass;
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
}`,bT=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],wT=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],C_=new Yt,Yc=new P,Sm=new P;RT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,CT=`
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

}`,Im=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ia(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new bn({vertexShader:RT,fragmentShader:CT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Le(new Vi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pm=class extends Vn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new Im,g={},y=e.getContextAttributes(),M=null,v=null,w=[],b=[],_=new tt,S=null,R=null,T=new qe;T.viewport=new xe;let C=new qe;C.viewport=new xe;let N=[T,C],L=new ec,O=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let St=w[Y];return St===void 0&&(St=new pr,w[Y]=St),St.getTargetRaySpace()},this.getControllerGrip=function(Y){let St=w[Y];return St===void 0&&(St=new pr,w[Y]=St),St.getGripSpace()},this.getHand=function(Y){let St=w[Y];return St===void 0&&(St=new pr,w[Y]=St),St.getHandSpace()};function H(Y){let St=b.indexOf(Y.inputSource);if(St===-1)return;let Pt=w[St];Pt!==void 0&&(Pt.update(Y.inputSource,Y.frame,c||a),Pt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function z(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",J);for(let Y=0;Y<w.length;Y++){let St=b[Y];St!==null&&(b[Y]=null,w[Y].disconnect(St))}O=null,B=null,m.reset();for(let Y in g)delete g[Y];if(t.setRenderTarget(M),f=null,d=null,u=null,s=null,v=null,Qt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(_.width,_.height,!1),R!==null){let Y=R.camera;Y.fov=R.fov,Y.zoom=R.zoom,Y.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",z),s.addEventListener("inputsourceschange",J),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pt=null,Gt=null,bt=null;y.depth&&(bt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Pt=y.stencil?Ti:vi,Gt=y.stencil?Bs:jn);let Ht={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ht),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new mn(d.textureWidth,d.textureHeight,{format:Pn,type:Dn,depthTexture:new ki(d.textureWidth,d.textureHeight,Gt,void 0,void 0,void 0,void 0,void 0,void 0,Pt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Pt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Pt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new mn(f.framebufferWidth,f.framebufferHeight,{format:Pn,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Qt.setContext(s),Qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(Y){for(let St=0;St<Y.removed.length;St++){let Pt=Y.removed[St],Gt=b.indexOf(Pt);Gt>=0&&(b[Gt]=null,w[Gt].disconnect(Pt))}for(let St=0;St<Y.added.length;St++){let Pt=Y.added[St],Gt=b.indexOf(Pt);if(Gt===-1){for(let Ht=0;Ht<w.length;Ht++)if(Ht>=b.length){b.push(Pt),Gt=Ht;break}else if(b[Ht]===null){b[Ht]=Pt,Gt=Ht;break}if(Gt===-1)break}let bt=w[Gt];bt&&bt.connect(Pt)}}function X(Y,St){St===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(St.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let St=Y.near,Pt=Y.far;m.texture!==null&&(m.depthNear>0&&(St=m.depthNear),m.depthFar>0&&(Pt=m.depthFar)),L.near=C.near=T.near=St,L.far=C.far=T.far=Pt,(O!==L.near||B!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),O=L.near,B=L.far),L.layers.mask=Y.layers.mask|6,T.layers.mask=L.layers.mask&-5,C.layers.mask=L.layers.mask&-3;let Gt=Y.parent,bt=L.cameras;X(L,Gt);for(let Ht=0;Ht<bt.length;Ht++)X(bt[Ht],Gt);L.projectionMatrix.copy(T.projectionMatrix),L.projectionMatrixInverse.copy(T.projectionMatrixInverse),R===null&&Y.isPerspectiveCamera&&(R={camera:Y,fov:Y.fov,zoom:Y.zoom}),Q(Y,L,Gt)};function Q(Y,St,Pt){Pt===null?Y.matrix.copy(St.matrixWorld):(Y.matrix.copy(Pt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(St.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(St.projectionMatrix),Y.projectionMatrixInverse.copy(St.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ur*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(Y){return g[Y]};let dt=null;function Ct(Y,St){if(h=St.getViewerPose(c||a),p=St,h!==null){let Pt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let Gt=!1;Pt.length!==L.cameras.length&&(L.cameras.length=0,Gt=!0);for(let Wt=0;Wt<Pt.length;Wt++){let ae=Pt[Wt],me=null;if(f!==null)me=f.getViewport(ae);else{let ct=u.getViewSubImage(d,ae);me=ct.viewport,Wt===0&&(t.setRenderTargetTextures(v,ct.colorTexture,ct.depthStencilTexture),t.setRenderTarget(v))}let j=N[Wt];j===void 0&&(j=new qe,j.layers.enable(Wt),j.viewport=new xe,N[Wt]=j),j.matrix.fromArray(ae.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(ae.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(me.x,me.y,me.width,me.height),Wt===0&&(L.matrix.copy(j.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Gt===!0&&L.cameras.push(j)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Wt=u.getDepthInformation(Pt[0]);Wt&&Wt.isValid&&Wt.texture&&m.init(Wt,s.renderState)}if(bt&&bt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Wt=0;Wt<Pt.length;Wt++){let ae=Pt[Wt].camera;if(ae){let me=g[ae];me||(me=new Ia,g[ae]=me);let j=u.getCameraImage(ae);me.sourceTexture=j}}}}for(let Pt=0;Pt<w.length;Pt++){let Gt=b[Pt],bt=w[Pt];Gt!==null&&bt!==void 0&&bt.update(Gt,St,c||a)}dt&&dt(Y,St),St.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:St}),p=null}let Qt=new I_;Qt.setAnimationLoop(Ct),this.setAnimationLoop=function(Y){dt=Y},this.dispose=function(){}}},IT=new Yt,V_=new jt;V_.set(-1,0,0,0,1,0,0,0,1);DT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Yi=null;Jc=class{constructor(t={}){let{canvas:e=rm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Dn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=f,m=new Set([fc,dc,to]),g=new Set([Dn,jn,Fr,Bs,hc,uc]),y=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,_=[],S=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,C=!1,N=null,L=null,O=null,B=null;this._outputColorSpace=cn;let H=0,z=0,J=null,X=-1,Q=null,dt=new xe,Ct=new xe,Qt=null,Y=new _t(0),St=0,Pt=e.width,Gt=e.height,bt=1,Ht=null,Fe=null,Wt=new xe(0,0,Pt,Gt),ae=new xe(0,0,Pt,Gt),me=!1,j=new zi,ct=new Aa,at=!1,It=!1,xt=new Yt,ne=new P,Bt=new xe,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fe=!1;function _e(){return J===null?bt:1}let F=n;function Ze(A,U){return e.getContext(A,U)}let ce,Ce,ot,Ve,Xt,Kt,I,E,k,et,K,lt,ft,$,Z,ht,Lt,D,q,nt,rt,yt,wt;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ie,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),F===null){let U="webgl2";if(F=Ze(U,A),F===null)throw Ze(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(A){throw e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Ut("WebGLRenderer: "+A.message),A}function $t(){ce=new qb(F),ce.init(),rt=new k_(F,ce),Ce=new Ub(F,ce,t,rt),ot=new ET(F,ce),Ce.reversedDepthBuffer&&d&&ot.buffers.depth.setReversed(!0),L=F.createFramebuffer(),O=F.createFramebuffer(),B=F.createFramebuffer(),Ve=new Zb(F),Xt=new dT,Kt=new AT(F,ce,ot,Xt,Ce,rt,Ve),I=new Xb(T),E=new $1(F),yt=new Db(F,E),k=new Yb(F,E,Ve,yt),et=new Kb(F,k,E,yt,Ve),D=new Jb(F,Ce,Kt),Z=new Fb(Xt),K=new uT(T,I,ce,Ce,yt,Z),lt=new PT(T,Xt),ft=new pT,$=new vT(ce),Lt=new Lb(T,I,ot,et,p,l),ht=new TT(T,et,Ce),wt=new LT(F,Ve,Ce,ot),q=new Nb(F,ce,Ve),nt=new $b(F,ce,Ve),Ve.programs=K.programs,T.capabilities=Ce,T.extensions=ce,T.properties=Xt,T.renderLists=ft,T.shadowMap=ht,T.state=ot,T.info=Ve}x!==Dn&&(R=new Qb(x,e.width,e.height,o,s,r));let it=new Pm(T,F);this.xr=it,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let A=ce.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ce.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return bt},this.setPixelRatio=function(A){A===void 0||A===bt||(bt=A,this.setSize(Pt,Gt,!1))},this.getSize=function(A){return A.set(Pt,Gt)},this.setSize=function(A,U,W=!0){if(it.isPresenting){vt("WebGLRenderer: Can't change size while VR device is presenting.");return}Pt=A,Gt=U,e.width=Math.floor(A*bt),e.height=Math.floor(U*bt),W===!0&&(e.style.width=A+"px",e.style.height=U+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,A,U)},this.getDrawingBufferSize=function(A){return A.set(Pt*bt,Gt*bt).floor()},this.setDrawingBufferSize=function(A,U,W){Pt=A,Gt=U,bt=W,e.width=Math.floor(A*W),e.height=Math.floor(U*W),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,A,U)},this.setEffects=function(A){if(x===Dn){Ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let U=0;U<A.length;U++)if(A[U].isOutputPass===!0){vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(dt)},this.getViewport=function(A){return A.copy(Wt)},this.setViewport=function(A,U,W,V){A.isVector4?Wt.set(A.x,A.y,A.z,A.w):Wt.set(A,U,W,V),ot.viewport(dt.copy(Wt).multiplyScalar(_e()).round())},this.getScissor=function(A){return A.copy(ae)},this.setScissor=function(A,U,W,V){A.isVector4?ae.set(A.x,A.y,A.z,A.w):ae.set(A,U,W,V),ot.scissor(Ct.copy(ae).multiplyScalar(_e()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(A){ot.setScissorTest(me=A)},this.setOpaqueSort=function(A){Ht=A},this.setTransparentSort=function(A){Fe=A},this.getClearColor=function(A){return A.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(A=!0,U=!0,W=!0){let V=0;if(A){let G=!1;if(J!==null){let pt=J.texture.format;G=m.has(pt)}if(G){let pt=J.texture.type,Dt=g.has(pt),mt=Lt.getClearColor(),At=Lt.getClearAlpha(),Vt=mt.r,Zt=mt.g,pe=mt.b;Dt?(y[0]=Vt,y[1]=Zt,y[2]=pe,y[3]=At,F.clearBufferuiv(F.COLOR,0,y)):(M[0]=Vt,M[1]=Zt,M[2]=pe,M[3]=At,F.clearBufferiv(F.COLOR,0,M))}else V|=F.COLOR_BUFFER_BIT}U&&(V|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(V|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&F.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),N=A},this.dispose=function(){e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),R!==null&&R.dispose(),Lt.dispose(),ft.dispose(),$.dispose(),Kt.dispose(),Xt.dispose(),I.dispose(),et.dispose(),k.dispose(),yt.dispose(),wt.dispose(),K.dispose(),it.dispose(),it.removeEventListener("sessionstart",S0),it.removeEventListener("sessionend",b0),Zs.stop()};function ie(A){A.preventDefault(),Ma("WebGLRenderer: Context Lost."),C=!0}function Ot(){Ma("WebGLRenderer: Context Restored."),C=!1;let A=Ve.autoReset,U=ht.enabled,W=ht.autoUpdate,V=ht.needsUpdate,G=ht.type;$t(),Ve.autoReset=A,ht.enabled=U,ht.autoUpdate=W,ht.needsUpdate=V,ht.type=G}function Tt(A){Ut("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function re(A){let U=A.target;U.removeEventListener("dispose",re),Je(U)}function Je(A){di(A),Xt.remove(A)}function di(A){let U=Xt.get(A).programs;U!==void 0&&(U.forEach(function(W){K.releaseProgram(W)}),(A.isShaderMaterial||A.isNodeMaterial)&&K.releaseShaderCache(A))}this.renderBufferDirect=function(A,U,W,V,G,pt){U===null&&(U=le);let Dt=G.isMesh&&G.matrixWorld.determinantAffine()<0,mt=Yy(A,U,W,V,G);ot.setMaterial(V,Dt);let At=W.index,Vt=1;if(V.wireframe===!0){if(At=k.getWireframeAttribute(W),At===void 0)return;Vt=2}let Zt=W.drawRange,pe=W.attributes.position,Ft=Zt.start*Vt,he=(Zt.start+Zt.count)*Vt;pt!==null&&(Ft=Math.max(Ft,pt.start*Vt),he=Math.min(he,(pt.start+pt.count)*Vt)),At!==null?(Ft=Math.max(Ft,0),he=Math.min(he,At.count)):pe!=null&&(Ft=Math.max(Ft,0),he=Math.min(he,pe.count));let Ge=he-Ft;if(Ge<0||Ge===1/0)return;yt.setup(G,V,mt,W,At);let De,Ie=q;if(At!==null&&(De=E.get(At),Ie=nt,Ie.setIndex(De)),G.isMesh)V.wireframe===!0?(ot.setLineWidth(V.wireframeLinewidth*_e()),Ie.setMode(F.LINES)):Ie.setMode(F.TRIANGLES);else if(G.isLine){let _n=V.linewidth;_n===void 0&&(_n=1),ot.setLineWidth(_n*_e()),G.isLineSegments?Ie.setMode(F.LINES):G.isLineLoop?Ie.setMode(F.LINE_LOOP):Ie.setMode(F.LINE_STRIP)}else G.isPoints?Ie.setMode(F.POINTS):G.isSprite&&Ie.setMode(F.TRIANGLES);if(G.isBatchedMesh)if(ce.get("WEBGL_multi_draw"))Ie.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let _n=G._multiDrawStarts,Nt=G._multiDrawCounts,An=G._multiDrawCount,Me=At?E.get(At).bytesPerElement:1,Js=Xt.get(V).currentProgram.getUniforms();for(let yn=0;yn<An;yn++)Js.setValue(F,"_gl_DrawID",yn),Ie.render(_n[yn]/Me,Nt[yn])}else if(G.isInstancedMesh)Ie.renderInstances(Ft,Ge,G.count);else if(W.isInstancedBufferGeometry){let _n=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Nt=Math.min(W.instanceCount,_n);Ie.renderInstances(Ft,Ge,Nt)}else Ie.render(Ft,Ge)};function M0(A,U,W,V){N!==null&&A.isNodeMaterial&&N.setObject(V,A),at===!0&&Z.setState(A,W,!1),A.transparent===!0&&A.side===bi&&A.forceSinglePass===!1?(A.side=un,A.needsUpdate=!0,Po(A,U,V),A.side=us,A.needsUpdate=!0,Po(A,U,V),A.side=bi):Po(A,U,V)}this.compile=function(A,U,W=null){W===null&&(W=A),N!==null&&N.renderStart(A,U,W),b=$.get(W),b.init(U),S.push(b),W.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(b.pushLight(G),G.castShadow&&b.pushShadow(G))}),A!==W&&A.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(b.pushLight(G),G.castShadow&&b.pushShadow(G))}),b.setupLights(),N!==null&&N.updateLights(b.state.lightsArray),It=this.localClippingEnabled,at=Z.init(this.clippingPlanes,It),at===!0&&Z.setGlobalState(this.clippingPlanes,U),N!==null&&ht.render(b.state.shadowsArray,W,U);let V=new Set;return A.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let pt=G.material;if(pt)if(Array.isArray(pt))for(let Dt=0;Dt<pt.length;Dt++){let mt=pt[Dt];M0(mt,W,U,G),V.add(mt)}else M0(pt,W,U,G),V.add(pt)}),b=S.pop(),N!==null&&N.renderEnd(),V},this.compileAsync=function(A,U,W=null){let V=this.compile(A,U,W);return new Promise(G=>{function pt(){if(V.forEach(function(Dt){let At=Xt.get(Dt).currentProgram;(At===void 0||At.isReady())&&V.delete(Dt)}),V.size===0){G(A);return}setTimeout(pt,10)}ce.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let Tf=null;function Xy(A){Tf&&Tf(A)}function S0(){Zs.stop()}function b0(){Zs.start()}let Zs=new I_;Zs.setAnimationLoop(Xy),typeof self<"u"&&Zs.setContext(self),this.setAnimationLoop=function(A){Tf=A,it.setAnimationLoop(A),A===null?Zs.stop():Zs.start()},it.addEventListener("sessionstart",S0),it.addEventListener("sessionend",b0),this.render=function(A,U){if(U!==void 0&&U.isCamera!==!0){Ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;N!==null&&N.renderStart(A,U);let W=it.enabled===!0&&it.isPresenting===!0,V=R!==null&&(J===null||W)&&R.begin(T,J);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(U),U=it.getCamera()),A.isScene===!0&&A.onBeforeRender(T,A,U,J),b=$.get(A,S.length),b.init(U),b.state.textureUnits=Kt.getTextureUnits(),S.push(b),xt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?ct.setFromArrayCamera(U):j.setFromProjectionMatrix(xt,kn,U.reversedDepth),It=this.localClippingEnabled,at=Z.init(this.clippingPlanes,It),w=ft.get(A,_.length),w.init(),_.push(w),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let Dt=T.xr.getDepthSensingMesh();Dt!==null&&Ef(Dt,U,-1/0,T.sortObjects)}Ef(A,U,0,T.sortObjects),w.finish(),N!==null&&N.updateLights(b.state.lightsArray),T.sortObjects===!0&&w.sort(Ht,Fe),fe=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,fe&&Lt.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),at===!0&&Z.beginShadows();let G=b.state.shadowsArray;if(ht.render(G,A,U),at===!0&&Z.endShadows(),(V&&R.hasRenderPass())===!1){let Dt=w.opaque,mt=w.transmissive;if(b.setupLights(),U.isArrayCamera){let At=U.cameras;if(mt.length>0)for(let Vt=0,Zt=At.length;Vt<Zt;Vt++){let pe=At[Vt];T0(Dt,mt,A,pe)}fe&&Lt.render(A);for(let Vt=0,Zt=At.length;Vt<Zt;Vt++){let pe=At[Vt];w0(w,A,pe,pe.viewport)}}else mt.length>0&&T0(Dt,mt,A,U),fe&&Lt.render(A),w0(w,A,U)}J!==null&&z===0&&(Kt.updateMultisampleRenderTarget(J),Kt.updateRenderTargetMipmap(J)),V&&R.end(T),A.isScene===!0&&A.onAfterRender(T,A,U),yt.resetDefaultState(),X=-1,Q=null,S.pop(),S.length>0?(b=S[S.length-1],Kt.setTextureUnits(b.state.textureUnits),at===!0&&Z.setGlobalState(T.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,N!==null&&N.renderEnd()};function Ef(A,U,W,V){if(A.visible===!1)return;if(A.layers.test(U.layers)){if(A.isGroup)W=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(U);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){let Dt=U.isArrayCamera?ct:j;if(!A.frustumCulled||A.intersectsFrustum(Dt)){V&&Bt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(xt);let mt=et.update(A),At=A.material;At.visible&&w.push(A,mt,At,W,Bt.z,null,U)}}else if(A.isMesh||A.isLine||A.isPoints){let Dt=U.isArrayCamera?ct:j;if(!A.frustumCulled||A.intersectsFrustum(Dt)){let mt=et.update(A),At=A.material;if(V&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Bt.copy(A.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Bt.copy(mt.boundingSphere.center)),Bt.applyMatrix4(A.matrixWorld).applyMatrix4(xt)),Array.isArray(At)){let Vt=mt.groups;for(let Zt=0,pe=Vt.length;Zt<pe;Zt++){let Ft=Vt[Zt],he=At[Ft.materialIndex];he&&he.visible&&w.push(A,mt,he,W,Bt.z,Ft,U)}}else At.visible&&w.push(A,mt,At,W,Bt.z,null,U)}}}let pt=A.children;for(let Dt=0,mt=pt.length;Dt<mt;Dt++)Ef(pt[Dt],U,W,V)}function w0(A,U,W,V){let{opaque:G,transmissive:pt,transparent:Dt}=A;b.setupLightsView(W),at===!0&&Z.setGlobalState(T.clippingPlanes,W),V&&ot.viewport(dt.copy(V)),G.length>0&&uh(G,U,W),pt.length>0&&uh(pt,U,W),Dt.length>0&&uh(Dt,U,W),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function T0(A,U,W,V){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[V.id]===void 0){let Ft=ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[V.id]=new mn(1,1,{generateMipmaps:!0,type:Ft?Qn:Dn,minFilter:ai,samples:Math.max(4,Ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ue.workingColorSpace})}let pt=b.state.transmissionRenderTarget[V.id],Dt=V.viewport||dt;pt.setSize(Dt.z*T.transmissionResolutionScale,Dt.w*T.transmissionResolutionScale);let mt=T.getRenderTarget(),At=T.getActiveCubeFace(),Vt=T.getActiveMipmapLevel();T.setRenderTarget(pt),T.getClearColor(Y),St=T.getClearAlpha(),St<1&&T.setClearColor(16777215,.5),T.clear(),fe&&Lt.render(W);let Zt=T.toneMapping;T.toneMapping=wi;let pe=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),b.setupLightsView(V),at===!0&&Z.setGlobalState(T.clippingPlanes,V),uh(A,W,V),Kt.updateMultisampleRenderTarget(pt),Kt.updateRenderTargetMipmap(pt),ce.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let he=0,Ge=U.length;he<Ge;he++){let De=U[he],{object:Ie,geometry:_n,material:Nt,group:An}=De;if(Nt.side===bi&&Ie.layers.test(V.layers)){let Me=Nt.side;Nt.side=un,Nt.needsUpdate=!0,E0(Ie,W,V,_n,Nt,An),Nt.side=Me,Nt.needsUpdate=!0,Ft=!0}}Ft===!0&&(Kt.updateMultisampleRenderTarget(pt),Kt.updateRenderTargetMipmap(pt))}T.setRenderTarget(mt,At,Vt),T.setClearColor(Y,St),pe!==void 0&&(V.viewport=pe),T.toneMapping=Zt}function uh(A,U,W){let V=U.isScene===!0?U.overrideMaterial:null;for(let G=0,pt=A.length;G<pt;G++){let Dt=A[G],{object:mt,geometry:At,group:Vt}=Dt,Zt=Dt.material;Zt.allowOverride===!0&&V!==null&&(Zt=V),mt.layers.test(W.layers)&&E0(mt,U,W,At,Zt,Vt)}}function E0(A,U,W,V,G,pt){N!==null&&G.isNodeMaterial&&N.setObject(A,G),A.onBeforeRender(T,U,W,V,G,pt),A.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),G.onBeforeRender(T,U,W,V,A,pt),G.transparent===!0&&G.side===bi&&G.forceSinglePass===!1?(G.side=un,G.needsUpdate=!0,T.renderBufferDirect(W,U,V,G,A,pt),G.side=us,G.needsUpdate=!0,T.renderBufferDirect(W,U,V,G,A,pt),G.side=bi):T.renderBufferDirect(W,U,V,G,A,pt),A.onAfterRender(T,U,W,V,G,pt)}function A0(A){let U=0;for(let W of A)W.texture!==null&&U++;return U}function Po(A,U,W){U.isScene!==!0&&(U=le);let V=Xt.get(A),G=b.state.lights,pt=b.state.shadowsArray,Dt=G.state.version,mt=K.getParameters(A,G.state,pt,U,W,b.state.lightProbeGridArray),At=K.getProgramCacheKey(mt),Vt=V.programs;V.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;let Zt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;V.envMap=I.get(A.envMap||V.environment,Zt),V.envMapRotation=V.environment!==null&&A.envMap===null?U.environmentRotation:A.envMapRotation,Vt===void 0&&(A.addEventListener("dispose",re),Vt=new Map,V.programs=Vt,V.programVariants=new Map);let pe=Vt.get(At);if(pe!==void 0){if(V.currentProgram===pe&&V.lightsStateVersion===Dt)return C0(A,mt),pe}else mt.uniforms=K.getUniforms(A),N!==null&&A.isNodeMaterial&&N.build(A,W,mt),A.onBeforeCompile(mt,T),pe=K.acquireProgram(mt,At),Vt.set(At,pe),V.uniforms=mt.uniforms;let Ft=V.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ft.clippingPlanes=Z.uniform),C0(A,mt),V.needsLights=Zy(A),V.lightsStateVersion=Dt,V.needsLights&&(Ft.ambientLightColor.value=G.state.ambient,Ft.sunLights.value=G.state.sun,Ft.sunLightShadows.value=G.state.sunShadow,Ft.directionalLights.value=G.state.directional,Ft.directionalLightShadows.value=G.state.directionalShadow,Ft.spotLights.value=G.state.spot,Ft.spotLightShadows.value=G.state.spotShadow,Ft.rectAreaLights.value=G.state.rectArea,Ft.ltc_1.value=G.state.rectAreaLTC1,Ft.ltc_2.value=G.state.rectAreaLTC2,Ft.pointLights.value=G.state.point,Ft.pointLightShadows.value=G.state.pointShadow,Ft.hemisphereLights.value=G.state.hemi,Ft.sunShadowMatrix.value=G.state.sunShadowMatrix,Ft.sunShadowCascade.value=G.state.sunShadowCascade,Ft.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ft.spotLightMatrix.value=G.state.spotLightMatrix,Ft.spotLightMap.value=G.state.spotLightMap,Ft.pointShadowMatrix.value=G.state.pointShadowMatrix),V.numLightProbeGrids=A0(b.state.lightProbeGridArray),V.currentProgram=pe,V.uniformsList=null,pe}function qy(A,U,W,V,G){let pt=Xt.get(A),Dt=pt.currentProgram.id+","+V+","+G,mt=pt.programVariants.get(Dt);return mt===void 0?(mt=Po(A,U,W),pt.programVariants.set(Dt,mt)):(pt.currentProgram=mt,pt.uniformsList=null,pt.outputColorSpace=V,pt.toneMapping=G),mt}function R0(A){if(A.uniformsList===null){let U=A.currentProgram.getUniforms();A.uniformsList=oo.seqWithValue(U.seq,A.uniforms)}return A.uniformsList}function C0(A,U){let W=Xt.get(A);W.outputColorSpace=U.outputColorSpace,W.batching=U.batching,W.batchingColor=U.batchingColor,W.instancing=U.instancing,W.instancingColor=U.instancingColor,W.instancingMorph=U.instancingMorph,W.skinning=U.skinning,W.morphTargets=U.morphTargets,W.morphNormals=U.morphNormals,W.morphColors=U.morphColors,W.morphTargetsCount=U.morphTargetsCount,W.numClippingPlanes=U.numClippingPlanes,W.numIntersection=U.numClipIntersection,W.vertexAlphas=U.vertexAlphas,W.vertexTangents=U.vertexTangents,W.toneMapping=U.toneMapping}function Yy(A,U,W,V,G){U.isScene!==!0&&(U=le),Kt.resetTextureUnits();let pt=U.fog,Dt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,mt=J===null?T.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ue.workingColorSpace,At=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Vt=I.get(V.envMap||Dt,At),Zt=V.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pe=!!W.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ft=!!W.morphAttributes.position,he=!!W.morphAttributes.normal,Ge=!!W.morphAttributes.color,De=wi;V.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(De=T.toneMapping);let Ie=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,_n=Ie!==void 0?Ie.length:0,Nt=Xt.get(V),An=b.state.lights;if(at===!0&&(It===!0||A!==Q)){let Oe=A===Q&&V.id===X;Z.setState(V,A,Oe)}let Me=!1,Js=!1;V.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==An.state.version||G.isBatchedMesh&&Nt.batching===!1||!G.isBatchedMesh&&Nt.batching===!0||G.isBatchedMesh&&Nt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Nt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Nt.instancing===!1||!G.isInstancedMesh&&Nt.instancing===!0||G.isSkinnedMesh&&Nt.skinning===!1||!G.isSkinnedMesh&&Nt.skinning===!0||G.isInstancedMesh&&Nt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Nt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Nt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Nt.instancingMorph===!1&&G.morphTexture!==null||Nt.envMap!==Vt||V.fog===!0&&Nt.fog!==pt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==Z.numPlanes||Nt.numIntersection!==Z.numIntersection)||Nt.vertexAlphas!==Zt||Nt.vertexTangents!==pe||Nt.morphTargets!==Ft||Nt.morphNormals!==he||Nt.morphColors!==Ge||Nt.morphTargetsCount!==_n||Nt.numLightProbeGrids!==A0(b.state.lightProbeGridArray)?Me=!0:(Nt.outputColorSpace!==mt||Nt.toneMapping!==De)&&(Js=!0):(Me=!0,Nt.__version=V.version);let yn=Nt.currentProgram;(Me===!0||Js===!0)&&(yn=Js===!0?qy(V,U,G,mt,De):Po(V,U,G),N&&V.isNodeMaterial&&N.onUpdateProgram(V,yn,Nt));let dh=!1,ms=!1,Ks=!1,ge=yn.getUniforms(),ln=Nt.uniforms;if(ot.useProgram(yn.program)&&(dh=!0,ms=!0,Ks=!0),V.id!==X&&(X=V.id,ms=!0),dh||Q!==A){ot.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ge.setValue(F,"projectionMatrix",A.projectionMatrix),ge.setValue(F,"viewMatrix",A.matrixWorldInverse);let nn=ge.map.cameraPosition;nn!==void 0&&nn.setValue(F,ne.setFromMatrixPosition(A.matrixWorld)),Ce.logarithmicDepthBuffer&&ge.setValue(F,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ge.setValue(F,"isOrthographic",A.isOrthographicCamera===!0),Q!==A&&(Q=A,ms=!0,Ks=!0)}if(Nt.needsLights&&(An.state.sunShadowMap.length>0&&ge.setValue(F,"sunShadowMap",An.state.sunShadowMap,Kt),An.state.directionalShadowMap.length>0&&ge.setValue(F,"directionalShadowMap",An.state.directionalShadowMap,Kt),An.state.spotShadowMap.length>0&&ge.setValue(F,"spotShadowMap",An.state.spotShadowMap,Kt),An.state.pointShadowMap.length>0&&ge.setValue(F,"pointShadowMap",An.state.pointShadowMap,Kt)),G.isSkinnedMesh){ge.setOptional(F,G,"bindMatrix"),ge.setOptional(F,G,"bindMatrixInverse");let Oe=G.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),ge.setValue(F,"boneTexture",Oe.boneTexture,Kt))}G.isBatchedMesh&&(ge.setOptional(F,G,"batchingTexture"),ge.setValue(F,"batchingTexture",G._matricesTexture,Kt),ge.setOptional(F,G,"batchingIdTexture"),ge.setValue(F,"batchingIdTexture",G._indirectTexture,Kt),ge.setOptional(F,G,"batchingColorTexture"),G._colorsTexture!==null&&ge.setValue(F,"batchingColorTexture",G._colorsTexture,Kt));let fi=W.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&D.update(G,W,yn),(ms||Nt.receiveShadow!==G.receiveShadow)&&(Nt.receiveShadow=G.receiveShadow,ge.setValue(F,"receiveShadow",G.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null&&(ln.envMapIntensity.value=U.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=NT()),ms){if(ge.setValue(F,"toneMappingExposure",T.toneMappingExposure),Nt.needsLights&&$y(ln,Ks),pt&&V.fog===!0&&lt.refreshFogUniforms(ln,pt),lt.refreshMaterialUniforms(ln,V,bt,Gt,b.state.transmissionRenderTarget[A.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let Oe=v,nn=0;for(let Di of b.state.lightProbeGridArray)Di.texture!==null&&(Oe.textures[nn]=Di.texture,Oe.min[nn]=Di.boundingBox.min,Oe.max[nn]=Di.boundingBox.max,Oe.resolution[nn]=Di.resolution,Oe.intensity[nn]=Di.intensity,nn++);for(let Di in Oe)Oe[Di].length=nn;ln.probesSH.value=Oe.textures,ln.probesMin.value=Oe.min,ln.probesMax.value=Oe.max,ln.probesResolution.value=Oe.resolution,ln.probesIntensity.value=Oe.intensity}oo.upload(F,R0(Nt),ln,Kt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(oo.upload(F,R0(Nt),ln,Kt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ge.setValue(F,"center",G.center),ge.setValue(F,"modelViewMatrix",G.modelViewMatrix),ge.setValue(F,"normalMatrix",G.normalMatrix),ge.setValue(F,"modelMatrix",G.matrixWorld),V.uniformsGroups!==void 0){let Oe=V.uniformsGroups;for(let nn=0,Di=Oe.length;nn<Di;nn++){let P0=Oe[nn];wt.update(P0,yn),wt.bind(P0,yn)}}return yn}function $y(A,U){A.ambientLightColor.needsUpdate=U,A.sunLights.needsUpdate=U,A.sunLightShadows.needsUpdate=U,A.directionalLights.needsUpdate=U,A.directionalLightShadows.needsUpdate=U,A.pointLights.needsUpdate=U,A.pointLightShadows.needsUpdate=U,A.spotLights.needsUpdate=U,A.spotLightShadows.needsUpdate=U,A.rectAreaLights.needsUpdate=U,A.hemisphereLights.needsUpdate=U}function Zy(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(A,U,W){let V=Xt.get(A);V.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Xt.get(A.texture).__webglTexture=U,Xt.get(A.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:W,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,U){let W=Xt.get(A);W.__webglFramebuffer=U,W.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(A,U=0,W=0){J=A,H=U,z=W;let V=null,G=!1,pt=!1;if(A){let mt=Xt.get(A);if(mt.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(F.FRAMEBUFFER,mt.__webglFramebuffer),dt.copy(A.viewport),Ct.copy(A.scissor),Qt=A.scissorTest,ot.viewport(dt),ot.scissor(Ct),ot.setScissorTest(Qt),X=-1;return}else if(mt.__webglFramebuffer===void 0)Kt.setupRenderTarget(A);else if(mt.__hasExternalTextures)Kt.rebindTextures(A,Xt.get(A.texture).__webglTexture,Xt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Zt=A.depthTexture;if(mt.__boundDepthTexture!==Zt){if(Zt!==null&&Xt.has(Zt)&&(A.width!==Zt.image.width||A.height!==Zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(A)}}let At=A.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(pt=!0);let Vt=Xt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Vt[U])?V=Vt[U][W]:V=Vt[U],G=!0):A.samples>0&&Kt.useMultisampledRTT(A)===!1?V=Xt.get(A).__webglMultisampledFramebuffer:Array.isArray(Vt)?V=Vt[W]:V=Vt,dt.copy(A.viewport),Ct.copy(A.scissor),Qt=A.scissorTest}else dt.copy(Wt).multiplyScalar(bt).round(),Ct.copy(ae).multiplyScalar(bt).round(),Qt=me;if(W!==0&&(V=L),ot.bindFramebuffer(F.FRAMEBUFFER,V)&&ot.drawBuffers(A,V),ot.viewport(dt),ot.scissor(Ct),ot.setScissorTest(Qt),G){let mt=Xt.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,mt.__webglTexture,W)}else if(pt){let mt=U;for(let At=0;At<A.textures.length;At++){let Vt=Xt.get(A.textures[At]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+At,Vt.__webglTexture,W,mt)}}else if(A!==null&&W!==0){let mt=Xt.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,mt.__webglTexture,W)}X=-1};function I0(A){let U=Xt.get(A);return(U.__readFormat!==A.format||U.__readType!==A.type)&&(U.__readFormat=A.format,U.__readType=A.type,U.__formatReadable=Ce.textureFormatReadable(A.format),U.__typeReadable=Ce.textureTypeReadable(A.type)),U}this.readRenderTargetPixels=function(A,U,W,V,G,pt,Dt,mt=0){if(!(A&&A.isWebGLRenderTarget)){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Xt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Dt!==void 0&&(At=At[Dt]),Array.isArray(At)&&(At=At[0]),At){let Vt=ot.getBoundFramebuffer(F.READ_FRAMEBUFFER);ot.bindFramebuffer(F.READ_FRAMEBUFFER,At);try{let Zt=A.textures[mt],pe=Zt.format,Ft=Zt.type;A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+mt);let he=I0(Zt);if(he.__formatReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(he.__typeReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=A.width-V&&W>=0&&W<=A.height-G&&F.readPixels(U,W,V,G,rt.convert(pe),rt.convert(Ft),pt)}finally{ot.bindFramebuffer(F.READ_FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(A,U,W,V,G,pt,Dt,mt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Xt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Dt!==void 0&&(At=At[Dt]),Array.isArray(At)&&(At=At[0]),At)if(U>=0&&U<=A.width-V&&W>=0&&W<=A.height-G){let Vt=ot.getBoundFramebuffer(F.READ_FRAMEBUFFER);ot.bindFramebuffer(F.READ_FRAMEBUFFER,At);let Zt=A.textures[mt],pe=Zt.format,Ft=Zt.type;A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+mt);let he=I0(Zt);if(he.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(he.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ge=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ge),F.bufferData(F.PIXEL_PACK_BUFFER,pt.byteLength,F.STREAM_READ),F.readPixels(U,W,V,G,rt.convert(pe),rt.convert(Ft),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),ot.bindFramebuffer(F.READ_FRAMEBUFFER,Vt);let De=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Jx(F,De,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ge),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,pt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Ge),F.deleteSync(De),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,U=null,W=0){let V=Math.pow(2,-W),G=Math.floor(A.image.width*V),pt=Math.floor(A.image.height*V),Dt=U!==null?U.x:0,mt=U!==null?U.y:0;Kt.setTexture2D(A,0),ot.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,W,0,0,Dt,mt,G,pt),ot.unbindTexture()},this.copyTextureToTexture=function(A,U,W=null,V=null,G=0,pt=0){let Dt,mt,At,Vt,Zt,pe,Ft,he,Ge,De=A.isCompressedTexture?A.mipmaps[pt]:A.image;if(W!==null)Dt=W.max.x-W.min.x,mt=W.max.y-W.min.y,At=W.isBox3?W.max.z-W.min.z:1,Vt=W.min.x,Zt=W.min.y,pe=W.isBox3?W.min.z:0;else{let ge=Math.pow(2,-G);Dt=Math.floor(A.width*ge),mt=Math.floor(A.height*ge),A.isDataArrayTexture?At=De.depth:A.isData3DTexture?At=Math.floor(De.depth*ge):At=1,Vt=0,Zt=0,pe=0}V!==null?(Ft=V.x,he=V.y,Ge=V.z):(Ft=0,he=0,Ge=0);let Ie=rt.convert(U.format),_n=rt.convert(U.type),Nt;U.isData3DTexture?(Kt.setTexture3D(U,0),Nt=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Kt.setTexture2DArray(U,0),Nt=F.TEXTURE_2D_ARRAY):(Kt.setTexture2D(U,0),Nt=F.TEXTURE_2D),ot.activeTexture(F.TEXTURE0),ot.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),ot.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ot.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let An=ot.getParameter(F.UNPACK_ROW_LENGTH),Me=ot.getParameter(F.UNPACK_IMAGE_HEIGHT),Js=ot.getParameter(F.UNPACK_SKIP_PIXELS),yn=ot.getParameter(F.UNPACK_SKIP_ROWS),dh=ot.getParameter(F.UNPACK_SKIP_IMAGES);ot.pixelStorei(F.UNPACK_ROW_LENGTH,De.width),ot.pixelStorei(F.UNPACK_IMAGE_HEIGHT,De.height),ot.pixelStorei(F.UNPACK_SKIP_PIXELS,Vt),ot.pixelStorei(F.UNPACK_SKIP_ROWS,Zt),ot.pixelStorei(F.UNPACK_SKIP_IMAGES,pe);let ms=A.isDataArrayTexture||A.isData3DTexture,Ks=U.isDataArrayTexture||U.isData3DTexture;if(A.isDepthTexture){let ge=Xt.get(A),ln=Xt.get(U),fi=Xt.get(ge.__renderTarget),Oe=Xt.get(ln.__renderTarget);ot.bindFramebuffer(F.READ_FRAMEBUFFER,fi.__webglFramebuffer),ot.bindFramebuffer(F.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let nn=0;nn<At;nn++)ms&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Xt.get(A).__webglTexture,G,pe+nn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Xt.get(U).__webglTexture,pt,Ge+nn)),F.blitFramebuffer(Vt,Zt,Vt+Dt,Zt+mt,Ft,he,Ft+Dt,he+mt,F.DEPTH_BUFFER_BIT,F.NEAREST);ot.bindFramebuffer(F.READ_FRAMEBUFFER,null),ot.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(G!==0||A.isRenderTargetTexture||Xt.has(A)){let ge=Xt.get(A),ln=Xt.get(U);ot.bindFramebuffer(F.READ_FRAMEBUFFER,O),ot.bindFramebuffer(F.DRAW_FRAMEBUFFER,B);for(let fi=0;fi<At;fi++)ms?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ge.__webglTexture,G,pe+fi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ge.__webglTexture,G),Ks?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ln.__webglTexture,pt,Ge+fi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ln.__webglTexture,pt),G!==0?F.blitFramebuffer(Vt,Zt,Vt+Dt,Zt+mt,Ft,he,Ft+Dt,he+mt,F.COLOR_BUFFER_BIT,F.NEAREST):Ks?F.copyTexSubImage3D(Nt,pt,Ft,he,Ge+fi,Vt,Zt,Dt,mt):F.copyTexSubImage2D(Nt,pt,Ft,he,Vt,Zt,Dt,mt);ot.bindFramebuffer(F.READ_FRAMEBUFFER,null),ot.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Ks?A.isDataTexture||A.isData3DTexture?F.texSubImage3D(Nt,pt,Ft,he,Ge,Dt,mt,At,Ie,_n,De.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(Nt,pt,Ft,he,Ge,De.width,De.height,At,Ie,De.data):F.texSubImage3D(Nt,pt,Ft,he,Ge,Dt,mt,At,Ie,_n,De):A.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,pt,Ft,he,Dt,mt,Ie,_n,De.data):A.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,pt,Ft,he,De.width,De.height,Ie,De.data):F.texSubImage2D(F.TEXTURE_2D,pt,Ft,he,Dt,mt,Ie,_n,De);ot.pixelStorei(F.UNPACK_ROW_LENGTH,An),ot.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Me),ot.pixelStorei(F.UNPACK_SKIP_PIXELS,Js),ot.pixelStorei(F.UNPACK_SKIP_ROWS,yn),ot.pixelStorei(F.UNPACK_SKIP_IMAGES,dh),pt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&F.generateMipmap(Nt),ot.unbindTexture()},this.initRenderTarget=function(A){Xt.get(A).__webglFramebuffer===void 0&&Kt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Kt.setTextureCube(A,0):A.isData3DTexture?Kt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Kt.setTexture2DArray(A,0):Kt.setTexture2D(A,0),ot.unbindTexture()},this.resetState=function(){H=0,z=0,J=null,ot.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}}});var zs,Vs,ks,tn,uo,fs,$d,zt,fo,G_,UT,Dm,po,Zd,mo,Nm=Ni(()=>{Lm();zs=128,Vs=(i,t,e)=>{let n=Math.imul(i,374761393)+Math.imul(t,668265263)+Math.imul(e,2147483647)|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967295},ks=(i,t,e,n,s=e)=>{let r=i*e,a=t*s,o=Math.floor(r),l=Math.floor(a),c=r-o,h=a-l,u=c*c*(3-2*c),d=h*h*(3-2*h),f=(p,x)=>Vs((p%e+e)%e,(x%s+s)%s,n);return(f(o,l)*(1-u)+f(o+1,l)*u)*(1-d)+(f(o,l+1)*(1-u)+f(o+1,l+1)*u)*d},tn=(i,t,e,n,s=3,r=e)=>{let a=0,o=1,l=0;for(let c=0;c<s;c++)a+=ks(i,t,e<<c,n+c*17,r<<c)*o,l+=o,o*=.55;return a/l},uo=(i,t,e,n)=>{let s=i*e,r=t*e,a=Math.floor(s),o=Math.floor(r),l=9,c=9,h=0;for(let u=-1;u<2;u++)for(let d=-1;d<2;d++){let f=((a+d)%e+e)%e,p=((o+u)%e+e)%e,x=a+d+.5+(Vs(f,p,n)-.5)*.8-s,m=o+u+.5+(Vs(f,p,n+9)-.5)*.8-r,g=Math.hypot(x,m);g<l?(c=l,l=g,h=Vs(f,p,n+5)):g<c&&(c=g)}return[c-l,h,l]},fs=(i,t,e)=>(e=Math.max(0,Math.min(1,(e-i)/(t-i))),e*e*(3-2*e)),$d=(i,t,e,n,s,r)=>{let a=Math.floor(t*e),o=a%2*.5/n,l=(i+o)*n,c=Math.floor(l),h=l-c,u=t*e-a,d=Vs((c%n+n)%n,a,s),f=(ks(i,t,8,s)-.5)*.1,p=Math.min(h,1-h)/n*e+f,x=Math.min(u,1-u)+f;return[fs(r*.3,r,Math.min(p,x)),d,u]},zt={plain:0,wood:1,stone:2,leaf:3,brick:4,plaster:5,roof:6,cloth:7,grass:8,dirt:9,flag:10,board:11,rock:12,scale:13,bark:14,ripple:15,crust:16,sand:17,fur:18},fo=[(i,t)=>.97+.06*tn(i,t,6,1),(i,t)=>.8+.26*tn(i,t,20,2,2,2)+.14*Math.sin((i*6+tn(i,t,3,3)*1.1)*6.283)**2,(i,t)=>{let e=uo(i,t,4,4);return .78+.3*tn(i,t,8,5,4)-.16*(1-fs(0,.05,e[0]))*fs(.45,.6,ks(i,t,3,8))},(i,t)=>{let e=uo(i,t,13,6),n=uo(i+.31,t+.17,8,36);return .6+.26*e[1]+.2*n[1]+.18*(1-e[2])+.14*tn(i,t,5,7)},(i,t)=>{let[e,n]=$d(i,t,4,2,8,.1);return(.52+.48*e)*(.82+.24*n)*(.88+.22*tn(i,t,12,9,3))},(i,t)=>.86+.18*tn(i,t,4,10,4)+.05*(ks(i,t,40,11)-.5),(i,t)=>{let[e,n,s]=$d(i,t,6,6,12,.09);return(.5+.5*e)*(.76+.32*n)*(.78+.3*s)},(i,t)=>.9+.1*(Math.sin(i*6.283*32)*Math.sin(t*6.283*32)*.35+.5)+.1*tn(i,t,5,13,2),(i,t)=>{let e=tn(i,t,5,14,3),n=ks(i,t,40,15,18),s=ks(i+.3,t,26,16,44);return .66+.34*e+.2*n*n+.16*s*s},(i,t)=>{let e=uo(i,t,9,17);return .74+.34*tn(i,t,7,18,4)+.12*(e[1]>.72?1-fs(.1,.34,e[2]):0)},(i,t)=>{let[e,n]=$d(i,t,2,2,19,.045);return(.6+.4*e)*(.84+.22*n)*(.86+.24*tn(i,t,9,20,4))},(i,t)=>{let e=Math.floor(i*6),n=i*6-e,s=Math.min(n,1-n),r=Math.abs((t+Vs(e,1,3))%1-.5);return(.55+.45*fs(0,.07,s))*(.6+.4*fs(0,.01,r))*(.84+.22*Vs(e,2,4+((t+Vs(e,1,3))%1>.5?1:0)))*(.84+.26*tn(i,t,24,21,2,2))},(i,t)=>{let e=uo(i,t,3,22);return .62+.36*tn(i,t,5,23,4)+.2*fs(0,.25,e[0])*(.6+.4*e[1])},(i,t)=>{let[e,n,s]=$d(i,t,10,10,24,.22);return(.62+.38*e)*(.9+.16*n)*(.84+.24*(1-s))},(i,t)=>{let e=Math.abs(ks(i,t,12,25,3)-.5)*2;return .55+.5*fs(.05,.6,e)+.14*tn(i,t,16,26,2,6)},(i,t)=>{let e=1-Math.abs(tn(i,t,4,27,3)*2-1),n=1-Math.abs(tn(i+.37,t+.2,6,28,2)*2-1);return .25+.45*e**3+.35*n**4},(i,t)=>{let e=uo(i+.05*tn(i,t,6,2),t,4,29);return fs(.02,.26,e[0])*(.75+.25*e[1])},(i,t)=>.9+.1*tn(i,t,5,30,2)+.07*Math.sin((t*9+tn(i,t,3,31)*1.6)*6.283)+.08*(ks(i,t,60,32)-.5),(i,t)=>.7+.42*tn(i,t,22,33,2,5)],G_=fo.map((i,t)=>[[.3,1],[.55,1],[.35,1.08],[.2,1.2],[.72,1.12],[.3,1],[.7,1.12],[0,1],[.18,1],[.22,1],[.6,1.04],[.6,1.14],[.28,1.1],[.35,1.1],[.35,1.2],[1,1],[1,1],[.2,1],[.2,1]][t]),UT=(()=>{let i=new Uint8Array(zs*zs*fo.length),t=0;for(let n of fo)for(let s=0;s<zs;s++)for(let r=0;r<zs;r++)i[t++]=Math.max(0,Math.min(255,(1+(n(r/zs,s/zs)*G_[fo.indexOf(n)][1]-1)*G_[fo.indexOf(n)][0])*127.5));let e=new as(i,zs,zs,fo.length);return e.format=Or,e.wrapS=e.wrapT=bs,e.minFilter=ai,e.magFilter=Ne,e.generateMipmaps=!0,e.anisotropy=4,e.unpackAlignment=1,e.needsUpdate=!0,e})(),Dm={},po=(i,...t)=>t.forEach(e=>Dm[e]=i);po(zt.wood,"#7a5330","#94683e","#6b4526","#74502e","#8a613a","#a8803a","#b49a6a","#9a7448","#3a2618","#2a1b12","#241710");po(zt.bark,"#5d3d22","#6d6144","#57504a","#4a2f1a");po(zt.stone,"#7c7872","#605c58","#a09a90","#8f8a83","#9a958c","#a59a86","#4a4038","#5a5049","#6b6058","#6a645e","#77706a","#625c57","#3b3836","#ddd6c4");po(zt.roof,"#7c3a2c");po(zt.cloth,"#e2d6b8","#d8cfb8","#8c2f24","#7c2f2b","#efe8d6");po(zt.fur,"#c8a75c","#d5b76c","#d8b262","#c9a04e");Zd={fs:"float ly=floor(vTx.z+.5);bool hot=ly==16.;vec4 tq=texture(uT,vec3(vTx.xy*(hot?.55:1.),ly));float emb=0.;if(hot){float c=tq.r*2.;emb=1.-smoothstep(.01,.19,c);diffuseColor.rgb*=(.45+.6*c)*(.7+.35*texture(uT,vec3(vTx.xy,12.)).r*2.);}else diffuseColor.rgb*=tq.r*2.;",em:`#include <emissivemap_fragment>
totalEmissiveRadiance+=vec3(.85,.20,.02)*emb;`},mo=(i,t,{vs:e="",fs:n,em:s,pars:r="",u:a={}}={})=>(i.onBeforeCompile=o=>{o.uniforms.uT={value:UT},Object.assign(o.uniforms,a),o.vertexShader=`attribute vec3 tx;varying vec3 vTx;varying vec3 vWp;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vTx=tx;{vec4 q=vec4(transformed,1.);
#ifdef USE_INSTANCING
q=instanceMatrix*q;
#endif
vWp=(modelMatrix*q).xyz;}`+e),o.fragmentShader=`uniform lowp sampler2DArray uT;varying vec3 vTx;varying vec3 vWp;
`+r+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+(n||"diffuseColor.rgb*=texture(uT,vec3(vTx.xy,floor(vTx.z+.5))).r*2.;")),s&&(o.fragmentShader=o.fragmentShader.replace("#include <emissivemap_fragment>",s))},i.customProgramCacheKey=()=>t,i)});function Fm(i=1,t=["#dc5f14","#f2a02a","#ffe27a"]){let e=new Jn,n=t.length>2?t:[t[0],t[0],t.at(-1)],s=de()*50,r=[];return[[0,0,.13,.62,0],[.1,.04,.09,.42,0],[-.1,.05,.09,.46,0],[.02,-.1,.09,.5,0],[.03,.07,.085,.44,1],[-.05,-.03,.08,.36,1],[0,.05,.05,.26,2]].forEach(([a,o,l,c,h],u)=>{let d=gt(f=>f.cyl(l*.62,c*.32,n[h],{n:4,t:1.6,a0:u}).cyl(l,c*.68,n[h],{y:c*.32,n:4,t:0,a0:u}),Hs);d.position.set(a,0,o),d.renderOrder=h,e.add(d),r.push([d,u])}),e.scale.setScalar(i),e.tick=a=>{let o=Math.floor(a*12)/12;for(let[l,c]of r)l.scale.y=.84+.3*Math.abs(Math.sin(o*6.3+c*2.1+s)),l.rotation.z=Math.sin(o*5.1+c*1.7+s)*.16,l.rotation.x=Math.sin(o*4.3+c*2.9+s)*.12},e.tick(0),e}function X_(i){let t=new Mr(i*.95,0),e=t.attributes.position;for(let s=0;s<e.count;s++){let r=e.getX(s),a=e.getY(s),o=e.getZ(s),l=1+.28*Math.sin(r*31+a*17+o*23);e.setXYZ(s,r*l,a*l,o*l)}let n=new Le(t,new bn({uniforms:{p:{value:Math.random()*40}},vertexShader:kT,fragmentShader:VT,transparent:!0,depthWrite:!1}));return n.rotation.set(Math.random()*6,Math.random()*6,Math.random()*6),n.renderOrder=4,n.frustumCulled=!1,n}function e2(i,t){return new Le(new Vi(i,t),new bn({uniforms:{t:{value:0}},vertexShader:zT,fragmentShader:`uniform float t;varying vec2 q;float h(vec2 v){return fract(sin(dot(v,vec2(41.3,289.1)))*43758.5);}float n(vec2 v){vec2 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}void main(){float r=length(q);if(r>1.)discard;float a=r*4.2-t*1.1,c=cos(a),s=sin(a);vec2 p=mat2(c,-s,s,c)*q;float k=n(p*3.2+t*.15)*.6+n(p*7.)*.4;k=smoothstep(.28,.78,k+.16*(1.-r));vec3 l=mix(vec3(.10,.035,.34),vec3(.16,.42,.95),k);l=mix(l,vec3(.80,.96,1.),smoothstep(.62,1.,k)*.8+smoothstep(.34,0.,r)*.55);gl_FragColor=vec4(l,(1.-smoothstep(.86,1.,r))*.95);
#include <colorspace_fragment>
}`,transparent:!0,depthWrite:!1,side:2}))}function q_(i){let t=$i(i).clone().multiplyScalar(1.15),e=new Le(new Ls(120,12,8),new Hn({color:t,side:un,depthWrite:!1,fog:!1}));return e.horizon=t.clone(),e.renderOrder=-9,e.raycast=()=>{},e.frustumCulled=!1,e}function n2(i,t,e){let n=new Le(new Vi(i*1.5,t*2.2).rotateX(-Math.PI/2),new bn({uniforms:{c:{value:new _t(e)}},vertexShader:"varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 c;varying vec2 q;void main(){float a=(1.-smoothstep(.35,1.,abs(q.x)))*(1.-smoothstep(.1,1.,abs(q.y)));gl_FragColor=vec4(c,a*.62);
#include <colorspace_fragment>
}`,transparent:!0,depthWrite:!1}));n.position.y=.03;let s=new Jn;return s.add(n),s}var Gs,Hs,W_,xo,jd,de,H_,go,$i,Kc,Be,Jd,FT,OT,Um,Tn,gt,BT,zT,kT,VT,Kd,jc=Ni(()=>{Lm();Nm();Gs=mo(new Sr({vertexColors:!0}),"ew",Zd),Hs=new Hn({vertexColors:!0}),W_=new Hn({vertexColors:!0,transparent:!0,opacity:.55,depthWrite:!1}),xo=7,jd=i=>xo=i,de=()=>(xo=xo*16807%2147483647,xo/2147483647),H_=new Map,go={},$i=i=>{let t=H_.get(i);if(!t){t=new _t(i),t.getHSL(go,cn);let e=Math.round(go.h*64)/64,n=Math.round(go.s*(go.s>.5?.66:.78)*14)/14,s=Math.round(go.l*(go.l>.7?.9:.95)*48)/48;t.setHSL(e,n,s,cn),H_.set(i,t)}return t},Kc=new _t,Be=(i,t,e)=>new P(i,t,e),Jd=1,FT=i=>i,OT=i=>i>=16?9:i>=12?8:i>=9?7:i,Um=class{constructor(t=.05){this.p=[],this.c=[],this.t=[],this.g=[],this.m=new Yt,this.j=t,this.ly=null}at(t=0,e=0,n=0,s=0,r=0,a=0,o=1){return this.m.compose(Be(t,e,n),new Ye().setFromEuler(new Gn(r,s,a,"YXZ")),typeof o=="number"?Be(o,o,o):Be(...o)),this}of(t=null){return this.ly=t,this}tri(t,e,n,s,r=this.j,a){Kc.copy(this.raw?Kc.set(s):$i(s));let o=1+(de()-.5)*2*(a?.g?.035:r),l=this.ly??Dm[s]??0,c=a?.uv;if(!c){let h=e.clone().sub(t).cross(n.clone().sub(t)),u=Math.abs(h.x),d=Math.abs(h.y),f=Math.abs(h.z);c=[t,e,n].map(p=>d>=u&&d>=f?[p.x,p.z]:u>=f?[p.z,p.y]:[p.x,p.y])}[t,e,n].forEach((h,u)=>{let d=h.clone().applyMatrix4(this.m),f=o*(a?.k?.[u]??1);this.p.push(d.x,d.y,d.z),this.c.push(Kc.r*f,Kc.g*f,Kc.b*f),this.t.push(c[u][0],c[u][1],l)}),this.g.push(a?.g||0)}quad(t,e,n,s,r,a,o){let l=xo,c=(...h)=>o&&{g:o.g,uv:o.uv&&h.map(u=>o.uv[u]),k:o.k&&h.map(u=>o.k[u])};return this.tri(t,e,n,r,a,c(0,1,2)),xo=l,this.tri(t,n,s,r,a,c(0,2,3)),this}box(t,e,n,s,r={}){let{x:a=0,y:o=0,z:l=0,t:c=1,tx:h=c,tz:u=c,top:d=s,sx:f=0,sz:p=0}=r,x=t/2,m=n/2,g=(R,T,C)=>Be(a+R,o+T,l+C),y=[g(-x,0,m),g(x,0,m),g(x,0,-m),g(-x,0,-m)],M=[g(-x*h+f,e,m*u+p),g(x*h+f,e,m*u+p),g(x*h+f,e,-m*u+p),g(-x*h+f,e,-m*u+p)],v=Math.max(t,e,n),w=de(),b=e>.12?.8:1;for(let R=0;R<4;R++){let T=(R+1)%4,C=R%2?n:t,N=R%2?l:a,O=v===e||v!==C?[[N,o],[N+C,o],[N+C,o+e],[N,o+e]]:[[o,N],[o,N+C],[o+e,N+C],[o+e,N]];this.quad(y[R],y[T],M[T],M[R],s,this.j,{uv:O.map(([B,H])=>[B+w,H+w*3]),k:[b,b,1,1]})}let _=R=>R.map(T=>n>t?[T.x+w,T.z+w]:[T.z+w,T.x+w]);this.quad(M[0],M[1],M[2],M[3],d,this.j,{uv:_(M),k:[1.05,1.05,1.05,1.05]});let S=[y[3],y[2],y[1],y[0]];return this.quad(...S,s,this.j,{uv:_(S),k:[.7,.7,.7,.7]}),this}loft(t,e,n={}){let s=OT(n.n||10),{x:r=0,y:a=0,z:o=0,q:l=1,a0:c=Math.PI/s,cap:h=3,uv:u=2}=n,d=++Jd,f=Array.isArray(e)?e:t.map(()=>e),p=(m,g)=>{let y=c+g/s*Math.PI*2,M=Math.cos(y),v=Math.sin(y);return Be(r+(m[3]||0)+Math.sign(M)*Math.abs(M)**l*m[1],a+m[0],o+(m[4]||0)+Math.sign(v)*Math.abs(v)**l*m[2])};for(let m=0;m<t.length-1;m++){let g=t[m],y=t[m+1],M=g[5]??1,v=y[5]??1,w=(g[1]+g[2]+y[1]+y[2])*1.6;for(let b=0;b<s;b++){let _=b/s*w*u/2,S=(b+1)/s*w*u/2;this.quad(p(g,b+1),p(g,b),p(y,b),p(y,b+1),f[m],0,{g:d,uv:[[S,g[0]],[_,g[0]],[_,y[0]],[S,y[0]]],k:[M,M,v,v]})}}let x=(m,g,y)=>{let M=Be(r+(m[3]||0),a+m[0],o+(m[4]||0)),v=++Jd;for(let w=0;w<s;w++)g?this.tri(M,p(m,w+1),p(m,w),y,0,{g:v}):this.tri(M,p(m,w),p(m,w+1),y,0,{g:v})};return h&1&&t[0][1]>.004&&x(t[0],0,f[0]),h&2&&t.at(-1)[1]>.004&&x(t.at(-1),1,n.top||f.at(-2)||f[0]),this}cyl(t,e,n,s={}){let{x:r=0,y:a=0,z:o=0,t:l=1,top:c=n,a0:h=0,w:u=0}=s,d=FT(s.n||6),f=++Jd,p=de(),x=(y,M,v)=>{let w=h+y/d*Math.PI*2,b=u?1+Math.sin(w*3+h)*u:1;return Be(r+Math.cos(w)*M*b,a+v,o-Math.sin(w)*M*b)},m=Math.max(.5,t*6.28),g=e>.2?.82:1;for(let y=0;y<d;y++){let M=x(y,t,0),v=x(y+1,t,0),w=x(y+1,t*l,e),b=x(y,t*l,e),_=p+y/d*m,S=p+(y+1)/d*m;l>.001?(this.quad(M,v,w,b,n,0,{g:f,uv:[[_,a],[S,a],[S,a+e],[_,a+e]],k:[g,g,1,1]}),this.tri(Be(r,a+e,o),b,w,c)):this.tri(M,v,Be(r,a+e,o),n,0,d<6?void 0:{g:f,uv:[[_,0],[S,0],[_,e]],k:[g,g,1]}),t>.05&&this.tri(Be(r,a,o),v,M,n,0,{k:[.7,.7,.7]})}return this}ball(t,e,n={}){let{x:s=0,y:r=0,z:a=0,sx:o=1,sy:l=1,sz:c=1,w:h=0}=n,u=t>.3?Math.max(8,n.n||8):t>.06?n.n||6:5,d=t>.3?Math.max(5,n.m||5):t>.06?n.m||4:3,f=++Jd,p=s*7+r*5+a*3,x=(M,v)=>{let w=M/u*Math.PI*2,b=v/d*Math.PI,_=1+(Math.sin(w*2+p+b*2)+Math.sin(w*3-p*2)*.8+Math.sin(w*5+b*6+p))*h*.75*Math.sin(b);return Be(s+Math.sin(b)*Math.cos(w)*t*o*_,r+Math.cos(b)*t*l*_,a-Math.sin(b)*Math.sin(w)*t*c*_)},m=Math.max(1,Math.round(t*6)),g=(M,v)=>[M/u*m,-v/d*m/2],y=M=>1.06-.3*(M/d)**2;for(let M=0;M<d;M++)for(let v=0;v<u;v++){let w=x(v,M),b=x(v+1,M),_=x(v+1,M+1),S=x(v,M+1);M&&this.tri(w,S,b,e,0,{g:f,uv:[g(v,M),g(v,M+1),g(v+1,M)],k:[y(M),y(M+1),y(M)]}),M<d-1&&this.tri(b,S,_,e,0,{g:f,uv:[g(v+1,M),g(v,M+1),g(v+1,M+1)],k:[y(M),y(M+1),y(M+1)]})}return this}bar(t,e,n,s,r={}){let a=Be(...t),o=Be(...e),l=a.distanceTo(o),c=this.m.clone(),h=new Ye().setFromUnitVectors(Be(0,1,0),o.clone().sub(a).normalize());return this.m.multiply(new Yt().compose(a,h,Be(1,1,1))),this.cyl(n,l,s,{n:n>.05?6:r.n||5,t:r.t??1}),this.m=c,this}leaf(t,e,n={}){let{x:s=0,y:r=0,z:a=0,sy:o=.8,n:l=10}=n,c=this.ly;this.of(zt.plain);let h=s*7+r*5+a*3,u=7,d=5,f=new _t(e),p=[.8,.94,1.08].map(m=>"#"+f.clone().multiplyScalar(m).getHexString()),x=(m,g)=>{let y=m%u/u*6.283+g%2*.45,M=g/d*Math.PI,v=1+.17*Math.sin(m%u*2.7+g*1.9+h)+.12*Math.sin(m%u*5.1-g*2.3+h*2);return Be(s+Math.sin(M)*Math.cos(y)*t*v,r+Math.cos(M)*t*o*(g%d?v:1),a-Math.sin(M)*Math.sin(y)*t*v)};for(let m=0;m<d;m++)for(let g=0;g<u;g++){let y=x(g,m),M=x(g+1,m),v=x(g+1,m+1),w=x(g,m+1),b=1.14-.42*(m/d);m&&this.tri(y,w,M,p[de()*3|0],.06,{k:[b,b-.08,b]}),m<d-1&&this.tri(M,w,v,p[de()*3|0],.06,{k:[b,b-.08,b-.08]})}for(let m=0;m<l;m++){let g=m/l*6.283+de()*.5,y=.55-1.1*de(),M=Math.sqrt(1-y*y),v=Be(Math.cos(g)*M,y*o,Math.sin(g)*M),w=Be(s,r,a).addScaledVector(v,t*.88),b=Be(-Math.sin(g),0,Math.cos(g)).multiplyScalar(t*.22),_=w.clone().addScaledVector(v,t*.38).add(Be(0,-t*.16,0)),S=.9-.3*(.5-y),R=w.clone().add(b),T=w.clone().sub(b),C=w.clone().add(Be(0,t*.16,0));this.tri(R,C,_,p[2],0,{k:[S,S,S]}),this.tri(C,T,_,p[1],0,{k:[S,S,S]}),this.tri(T,R,_,p[0],0,{k:[S*.7,S*.7,S*.7]})}return this.of(c)}geo(){let t=new te,e=this.p,n=new Float32Array(e.length),s=new Map;for(let r=0;r<this.g.length;r++){let a=r*9,o=e[a+3]-e[a],l=e[a+4]-e[a+1],c=e[a+5]-e[a+2],h=e[a+6]-e[a],u=e[a+7]-e[a+1],d=e[a+8]-e[a+2],f=l*d-c*u,p=c*h-o*d,x=o*u-l*h,m=this.g[r];for(let g=0;g<9;g+=3){if(!m){let v=Math.hypot(f,p,x)||1;n[a+g]=f/v,n[a+g+1]=p/v,n[a+g+2]=x/v;continue}let y=m+"_"+Math.round(e[a+g]*2e3)+"_"+Math.round(e[a+g+1]*2e3)+"_"+Math.round(e[a+g+2]*2e3),M=s.get(y);M||s.set(y,M=[0,0,0,[]]),M[0]+=f,M[1]+=p,M[2]+=x,M[3].push(a+g)}}for(let r of s.values()){let a=Math.hypot(r[0],r[1],r[2])||1;for(let o of r[3])n[o]=r[0]/a,n[o+1]=r[1]/a,n[o+2]=r[2]/a}for(let r=0;r<this.g.length;r++){if(!this.g[r])continue;let a=r*9,o=[0,1,2].map(u=>e[a+3+u]-e[a+u]),l=[0,1,2].map(u=>e[a+6+u]-e[a+u]),c=[o[1]*l[2]-o[2]*l[1],o[2]*l[0]-o[0]*l[2],o[0]*l[1]-o[1]*l[0]],h=Math.hypot(...c)||1;for(let u=0;u<9;u+=3){let d=[0,1,2].map(p=>n[a+u+p]*.42+c[p]/h*.58),f=Math.hypot(...d)||1;for(let p=0;p<3;p++)n[a+u+p]=d[p]/f}}return t.setAttribute("position",new Rt(e,3)),t.setAttribute("color",new Rt(this.c,3)),t.setAttribute("normal",new Te(n,3)),t.setAttribute("tx",new Rt(this.t,3)),t}mesh(t=Gs,e=!0){let n=new Le(this.geo(),t);return n.castShadow=e&&t===Gs,n.receiveShadow=t===Gs,n}},Tn=(...i)=>{let t=new Jn;return i.flat().forEach(e=>e&&t.add(e)),t},gt=(i,t,e)=>{let n=new Um(e);return n.raw=t&&t!==Gs,i(n),n.mesh(t)};BT=new _t("#ffd9a8"),zT="varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",kT="varying vec3 q;varying float f,y;void main(){q=position;float s=length(modelMatrix[0].xyz);f=clamp((s-1.)/3.,0.,1.);y=normalize((modelMatrix*vec4(normal,0.)).xyz).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",VT=`uniform float p;varying vec3 q;varying float f,y;float h(vec3 v){return fract(sin(dot(v,vec3(41.3,289.1,97.7)))*43758.5);}void main(){vec3 n=normalize(cross(dFdx(q),dFdy(q)));float k=h(floor(n*3.+p)),e=1.05-f*1.25+(k-.5)*.45;vec3 c=mix(vec3(.13,.05,.03),vec3(.62,.13,.02),smoothstep(.0,.35,e));c=mix(c,vec3(.90,.38,.05),smoothstep(.30,.68,e));c=mix(c,vec3(1.,.78,.28),smoothstep(.70,1.05,e));gl_FragColor=vec4(c*(.86+.14*y),(1.-f*f)*.78);
#include <colorspace_fragment>
}`;Kd=class{constructor(t,e){this.hi=e;let n=this.r=new Jc({antialias:!0,powerPreference:"high-performance"});n.shadowMap.enabled=!0,n.shadowMap.type=Us,n.toneMapping=ja,n.toneMappingExposure=1.25,t.append(n.domElement),this.el=t,this.cam=new qe(42,1,.1,160),this.yaw=.7,this.pit=.86,this.dist=11.5,this.look=Be(0,0,0),this.ease=1,this.lights=[],this.slow=[0,0],new ResizeObserver(()=>this.size()).observe(t),this.fresh()}fresh(){this.fn=0;let t=this.scene=new gr;this.hemi=new Tr("#8fa6d8","#2a2118",.55),this.sun=new Ir("#9db9ff",.9),this.sun.castShadow=!0;let e=this.sun.shadow;e.mapSize.set(this.hi?2048:1024,this.hi?2048:1024),Object.assign(e.camera,{left:-16,right:16,top:16,bottom:-16,near:1,far:60}),e.bias=-5e-4,e.normalBias=.07,e.radius=3,t.add(this.hemi,this.sun,this.sun.target),this.lights=[],this.pool=[];for(let n=0;n<(this.hi?6:5);n++){let s=new Rr("#ff9a3c",0,11,1.6);this.hi&&n<2&&(s.castShadow=!0,s.shadow.mapSize.set(512,512),s.shadow.bias=-.004,s.shadow.normalBias=.05,s.shadow.camera.near=.12),t.add(s),this.pool.push(s)}this.size()}mood({sky:t="#0b1220",fog:e=.028,hemi:n=.55,hs:s="#a9b6d6",hg:r="#4a3c30",sun:a=.9,sc:o="#9db9ff",sa:l=[-7,14,5],exp:c=1.25}={}){let h=this.scene;h.background=$i(t).clone(),h.fog=new mr(h.background,e);let u=new _t("#f4ead8");this.hemi.intensity=1.05+n*3.1,this.hemi.color.set(s).lerp(u,.72),this.hemi.groundColor.set(r).lerp(u,.34),this.sun.intensity=.35+a*2.1,this.sun.color.set(o).lerp(u,.74),this.sa=l,this.r.toneMappingExposure=c}size(){let t=this.el.clientWidth||1,e=this.el.clientHeight||1,n=Math.min(devicePixelRatio||1,this.hi?1.5:2)*this.ease;this.r.setPixelRatio(n),this.r.setSize(t,e),this.comp?.setPixelRatio(n),this.comp?.setSize(t,e),this.cam.aspect=t/e,this.cam.fov=t<e?54:42;let s=document.querySelector("#side")?.getBoundingClientRect(),r=0,a=0;s&&s.width&&!this.cine&&(s.width>t*.7?a=(e-s.top)*.42:t<1150&&(r=(t-s.left)*.5)),r||a?this.cam.setViewOffset(t,e,r,a,t,e):this.cam.clearViewOffset(),this.cam.updateProjectionMatrix()}light(t,e="#ff9a3c",n=16,s=11,r=1){let a={o:t,col:new _t(e),pow:n,dist:s,fl:r,ph:de()*99,on:!0};return this.lights.push(a),a}render(t,e,n){let s=this.lights.filter(o=>o.on&&o.pow>0),r=Be(0,0,0);for(let o of s)o.w=o.o.isVector3?o.o.clone():o.o.getWorldPosition(new P),o.d=o.w.distanceTo(n)-(o.pri||0);if(s.sort((o,l)=>o.d-l.d),this.pool.forEach((o,l)=>{let c=s[l];if(!c){o.intensity=0;return}if(o.position.copy(c.w),c.fl){let u=t*7+c.ph;o.position.x+=Math.sin(u*1.7)*.03,o.position.y+=Math.sin(u*2.1)*.03}let h=c.fl?1+(Math.sin(t*11+c.ph)*.07+Math.sin(t*23.7+c.ph*3)*.06+Math.sin(t*5.1+c.ph)*.06)*c.fl:1;o.color.copy(c.col).lerp(BT,.58),o.intensity=c.pow*h*.92,o.distance=c.dist}),this.sun.target.position.copy(n),this.sun.position.copy(n).add(Be(...this.sa||[-7,14,5])),!this.cine){this.look.lerp(n,1-Math.exp(-e*9));let o=Math.cos(this.pit),l=this.dist;this.cam.position.set(this.look.x+Math.sin(this.yaw)*o*l,this.look.y+.9+Math.sin(this.pit)*l,this.look.z+Math.cos(this.yaw)*o*l),this.cam.lookAt(this.look.x,this.look.y+.9,this.look.z)}this.shake>0&&(this.cam.position.x+=(Math.random()-.5)*this.shake,this.cam.position.y+=(Math.random()-.5)*this.shake,this.shake=Math.max(0,this.shake-e*.5));{let o=this.fn=(this.fn||0)+1,l=[this.sun,...this.pool.filter(h=>h.castShadow)],c=this.cine;l.forEach((h,u)=>{h.shadow.autoUpdate=!1,(c||o<12||(u?o%4===u*2-1:o%2===0))&&(h.shadow.needsUpdate=!0)})}this.hi&&this.comp?this.comp.render(e):this.r.render(this.scene,this.cam);let a=this.slow;a[0]++,e>.03&&a[1]++,a[0]>90&&(a[1]>55&&this.ease>.5&&!this.keep&&(this.ease*=.84,this.size()),this.slow=[0,0])}}});function yo(i={}){let{shirt:t="#7d3b2c",legs:e="#4b4a3a",skin:n="#c9976c",hair:s="#4a2f1c",boots:r="#3f2e20",belt:a="#2c2018",vest:o=t,hat:l,beard:c,skirt:h,cape:u,big:d=1,gloves:f=n,tall:p=1,trim2:x=Ue(t,.74)}=i,m={},g=(v,w,b,_)=>{let S=new Mt.Group;return S.position.set(v,w,b),_&&S.add(gt(_)),S},y=8;m.body=g(0,.74,0,v=>{if(v.of(zt.plain).loft([[.02,.148,.104],[.11,.14,.098],[.24,.172,.118],[.37,.212,.132,0,.008],[.455,.214,.118],[.52,.13,.088],[.545,.07,.062]],[o,o,o,o,Ue(o,1.08),Ue(o,.9)],{n:y}),v.loft([[-.15,.186,.142,0,0,.8],[.03,.152,.11]],[Ue(o,.9)],{n:y,cap:1}),v.loft([[.005,.16,.118],[.07,.155,.113]],a,{n:y}),v.box(.058,.05,.014,"#8f7434",{y:.012,z:.109}),o!==t){v.box(.085,.36,.012,t,{y:.1,z:.108,sz:.012,tx:1.5});for(let w of[.16,.24,.32])v.box(.07,.012,.014,Ue(o,.7),{y:w,z:.114+(w-.16)*.06})}v.loft([[.49,.06,.058],[.62,.054,.054,0,.01]],Ue(n,.88),{n:6,cap:0})}),m.head=g(0,.58,0,v=>{v.of(zt.plain).loft([[0,.044,.046,0,.034],[.034,.068,.076,0,.024],[.1,.086,.096,0,.008],[.17,.09,.101],[.225,.082,.092],[.262,.045,.05]],[Ue(n,.84),n,n,n,n],{n:y}),v.box(.026,.05,.028,Ue(n,.9),{y:.074,z:.098,tz:.25,tx:.6}),v.box(.044,.008,.008,Ue(n,.52),{y:.05,z:.092});for(let w of[-1,1])v.box(.028,.015,.008,"#1d1713",{x:w*.036,y:.128,z:.0925}),v.box(.042,.011,.012,Ue(s,.8),{x:w*.037,y:.152,z:.0925}),v.box(.014,.045,.03,Ue(n,.86),{x:w*.088,y:.1,z:-.006});if(!l||l==="straw"||l==="hood"){let w=Ue(s,.82),b=Ue(s,1.14);if(l!=="hood"&&v.loft([[.15,.096,.098,0,-.022],[.198,.1,.116,0,-.012],[.248,.086,.1,0,-.01],[.288,.04,.05,0,-.014]],[w,s,b],{n:y,top:b}),v.loft([[-.005,.06,.026,0,-.07],[.06,.084,.044,0,-.062],[.14,.098,.06,0,-.046],[.2,.1,.08,0,-.03]],[w,w,s],{n:y}),l!=="hood")for(let[_,S,R]of[[-.05,.05,.045],[.004,.056,.032],[.054,.046,.052]]){let T=.101-Math.abs(_)*.18;v.tri(en(_-S/2,.214,T-.004),en(_-S*.1,.214-R,T+.004),en(_+S/2,.214,T-.004),w,0)}for(let _ of[-1,1])v.box(.016,.07,.034,w,{x:_*.088,y:.085,z:.022})}if(c&&v.loft([[-.085,.02,.018,0,.072],[-.03,.056,.04,0,.06],[.03,.078,.056,0,.046],[.075,.091,.052,0,.04]],[Ue(c,.8),c,c],{n:y}).box(.09,.016,.016,c,{y:.06,z:.094}),v.of(zt.plain),l==="pot"&&v.loft([[.15,.124,.134,0,-.004],[.172,.126,.136,0,-.004],[.2,.116,.126,0,-.006],[.262,.096,.106,0,-.008],[.3,.052,.06,0,-.01],[.318,.012,.014,0,-.01]],["#787d84","#9aa0a6","#9aa0a6","#a6acb2","#a6acb2","#a6acb2"],{n:14}).box(.022,.11,.02,"#787d84",{y:.085,z:.128}),l==="point"&&v.of(zt.cloth).loft([[.205,.25,.25],[.222,.24,.24],[.235,.118,.124],[.33,.08,.086,0,-.01],[.45,.04,.044,0,-.05],[.56,.006,.006,.02,-.1]],s,{n:16}),l==="straw"&&v.of(zt.fur).loft([[.205,.255,.255],[.216,.252,.252],[.226,.128,.134],[.285,.112,.118],[.325,.06,.066],[.33,.01,.01]],["#c9a04e","#d8b262","#d8b262","#d8b262","#d8b262"],{n:18}).of(zt.cloth).loft([[.222,.134,.14],[.25,.127,.133]],"#7c3a2c",{n:16,cap:0}),l==="hood"){let w=i.hood||t;v.of(zt.cloth);let b=(_,S,R,T,C=1)=>[_,S,R,0,T,C];v.loft([b(-.05,.15,.125,-.02,.8),b(.01,.118,.1,-.045),b(.1,.126,.094,-.052),b(.19,.128,.098,-.048),b(.262,.106,.112,-.022),b(.312,.06,.076,-.036),b(.332,.012,.016,-.07)],w,{n:14}),v.loft([b(.205,.122,.118,-.004),b(.262,.108,.126,-.01),b(.3,.066,.09,-.02)],w,{n:14});for(let _ of[-1,1])v.bar([_*.104,.035,.05],[_*.112,.225,.072],.02,Ue(w,.86),{t:.9})}});for(let v of[-1,1]){let w=v<0?"R":"L",b=Ue(t,1.06),_=m["arm"+w]=g(v*.222,.468,0,T=>T.of(zt.plain).loft([[-.285,.043,.047,0,0,.84],[-.15,.06,.064],[-.03,.076,.08],[.03,.066,.074,-v*.012],[.066,.03,.04,-v*.034]],[x,t,t,b],{n:6})),S=m["fore"+w]=g(0,-.262,0,T=>{T.of(zt.plain).loft([[-.095,.049,.052,0,.002],[.03,.045,.048]],t,{n:6}).loft([[-.118,.052,.055,0,.002],[-.088,.052,.055,0,.002]],x,{n:6}),T.loft([[-.245,.03,.034,0,.002],[-.1,.04,.043]],Ue(f,.92),{n:6}),T.loft([[-.345,.024,.032,0,.01],[-.305,.038,.046,0,.008],[-.255,.036,.042,0,.004],[-.232,.027,.031]],f,{n:6}).bar([-v*.026,-.262,.026],[-v*.03,-.318,.046],.014,Ue(f,.9),{n:4})});_.add(S),m.body.add(_),(m["leg"+w]=g(v*.092,.74,0,T=>T.of(zt.plain).loft([[-.37,.06,.066,0,.004,.82],[-.2,.076,.084],[-.02,.09,.1],[.04,.07,.08]],e,{n:6}))).add(m["shin"+w]=g(0,-.355,0,T=>{T.of(zt.plain).loft([[-.17,.052,.058,0,-.004,.86],[-.05,.064,.07,0,-.006],[.03,.06,.066]],e,{n:6}).loft([[-.345,.047,.054,0,-.002,.85],[-.2,.06,.066,0,-.004],[-.14,.07,.076,0,-.004]],r,{n:6,top:Ue(r,1.3)}).loft([[-.165,.073,.079,0,-.004],[-.13,.074,.08,0,-.004]],Ue(r,1.35),{n:6}),T.at(0,-.385,0).loft([[0,.056,.118,0,.046,.75],[.045,.052,.104,0,.036],[.09,.042,.056,0,0]],r,{n:6}).at()}))}h&&m.body.add(gt(v=>v.of(zt.plain).loft([[-.7,.28,.25,0,0,.72],[-.4,.225,.195,0,0,.9],[.04,.156,.112]],[Ue(h,.9),h],{n:y,cap:0}).loft([[-.705,.285,.255],[-.64,.274,.244]],Ue(h,.7),{n:y,cap:0}))),u&&(m.cape=g(0,.5,-.105,v=>{v.of(zt.plain);let w=3,b=4,_=(S,R)=>{let T=S/w*2-1,C=R/b;return en(T*(.15+.075*C),.03-.8*C,-.02-.05*(1-T*T)*(.5+C)+(1-C)*Math.abs(T)*.05)};for(let S=0;S<b;S++)for(let R=0;R<w;R++){let T=S===b-1?i.trim||Ue(u,.72):Ue(u,R===1?1:.88),C=Array(4).fill(1.04-.07*S);v.quad(_(R,S),_(R+1,S),_(R+1,S+1),_(R,S+1),Ue(T,.62),0,{k:C}),v.quad(_(R,S+1),_(R+1,S+1),_(R+1,S),_(R,S),T,0,{k:C})}v.box(.33,.045,.05,Ue(u,.8),{y:0,z:.02})}),m.body.add(m.cape)),m.hand=new Mt.Group,m.hand.position.set(0,-.29,.008),m.foreR.add(m.hand),m.off=new Mt.Group,m.off.position.set(0,-.29,.008),m.foreL.add(m.off),m.body.add(m.head);let M=Tn([m.body,m.legL,m.legR]);return M.P=m,M.scale.set(d,d*p,d),M.anim="idle",M.at0=0,M.play=(v,w)=>{M.anim===v&&!w||(M.anim=v,M.at0=null,M.once=w)},M.hold=(v,w)=>{!w&&v?.kind==="bow"?(m.hand.clear(),m.hand.kind=0,w=1):!w&&m.off.kind==="bow"&&(m.off.clear(),m.off.kind=0);let b=w?m.off:m.hand;return w&&!v&&b.kind==="bow"||(b.clear(),b.kind=v?v.kind||"thing":0,v&&b.add(v)),M},M.tick=v=>{M.at0==null&&(M.at0=v),XT(M,v-M.at0,v)},M}function $_(i,t,e,n){let s=K_[t],r=e.clone().sub(s),a=Math.min(_o+Bm-.006,Math.max(.1,r.length()));r.normalize();let o=(n||en(t==="L"?.55:-.55,-1,-.35)).clone();o.addScaledVector(r,-o.dot(r)).normalize();let l=(_o*_o+a*a-Bm*Bm)/(2*_o*a),c=Math.sqrt(Math.max(0,1-l*l)),h=r.clone().multiplyScalar(_o*l).addScaledVector(o,_o*c),u=r.clone().multiplyScalar(a),d=h.clone().normalize().negate(),f=u.clone().sub(h).normalize(),p=f.clone().addScaledVector(d,-f.dot(d)).normalize(),x=d.clone().cross(p);i["arm"+t].quaternion.copy(j_(x,d,p));let m=-Math.acos(Math.max(-1,Math.min(1,-f.dot(d))));return i["fore"+t].rotation.set(m,0,0),u.add(s)}function XT(i,t,e){let n=i.P,s=i.anim,r=(y,M=0,v=0,w=0)=>y&&y.rotation.set(M,v,w),a=n.hand.kind,o=n.off.kind,l=0,c=0,h=0,u=xn(e*.7)*.12,d=0,f=null,p=null,x={l:0,r:0,ll:0,lr:0,lz:.1,rz:-.1,ly:0,ry:0,el:-.2,er:-.2,kl:.04,kr:.04},m=(y=0,M=0)=>a==="staff"?[-.27,.2+M,.2+y,0,1,.1+y,0,0,1]:[-.27,.045+M,.17+y,0,.42,.9,0,-.9,.42];if(s==="walk"||s==="run"){let y=s==="run",M=y?11.5:7.5,v=y?.8:.42,w=xn(t*M),b=Om(t*M);x.l=-w*v,x.r=w*v,x.ll=w*v,x.lr=-w*v,l=Math.abs(b)*.035,c=y?.15:.03,x.el=y?-1.35:-.35,x.er=y?-1.35:-.35,x.kl=.1+Math.max(0,b)*(y?1.3:.75),x.kr=.1+Math.max(0,-b)*(y?1.3:.75),h=-w*(y?.13:.08),a&&(f=m(w*.1,y?.06:0))}else if(Z_[s]){let y=s==="mine"&&a==="spade",M=t/(s==="slash"?.62:1.2)%1,v=WT(Z_[y?"dig":s],M);f=v,c=v[9],h=v[10],d=-c*.45,p=s==="mine"||s==="chop"?"grip":s==="smith"?[.13,.1+c*.1,.36]:null,s==="slash"&&(x.l=-.5,x.el=-1.1,x.lz=.35),x.ll=-.3,x.kl=.34,x.lr=.26,x.kr=.16,l=-.035-.03*Ws(M,.45,.58)*(1-Ws(M,.7,1))}else if(s==="fish"){let y=xn(t*1.3);a==="net"?(f=[-.05,.1+y*.02,.36,0,-.3,.95,1,0,0],p="grip",c=.3):(f=[-.05,.2+y*.012,.33,0,.55+y*.03,.83,0,-.83,.55],p="grip",c=.05),d=.12,x.ll=-.16,x.lr=.14,x.kl=.16}else if(s==="crouch"||s==="light"){let y=s==="light"?xn(t*14)*.04:xn(t*3)*.02;l=-.31,c=.5,x.ll=-1.3,x.kl=1.42,x.lr=.3,x.kr=1.45,f=[-.07+y,.08,.4,0,.5,.8,0,-.8,.5],p=[.09,.08,.38],d=.1}else if(s==="cook"&&a==="pipe")f=[-.01,.47,.34,0,-.5,.87,0,-.87,-.5],p="fore",c=.04,x.ll=-.14,x.lr=.12;else if(s==="cook")f=[-.1+xn(t*5)*.03,.17,.42,0,.05,1,0,-1,.05],p=[.2,.02,.2],c=.12,d=.15;else if(s==="stir")f=[-.05+Om(t*4)*.07,.17,.4+xn(t*4)*.05,0,-1,.2,0,0,1],p=[.15,.12,.32],c=.18,d=.18;else if(s==="cast"){let y=Qc(Ws(t,0,.35)),M=Qc(Ws(t,.48,.66)),v=(w,b,_)=>w+(b-w)*y+(_-b)*M;f=[v(-.27,-.25,-.1),v(.2,.66,.44),v(.2,.1,.44),0,v(1,1,.42),v(.1,-.35,.9),0,v(0,.3,-.9),1],p=[v(.27,.3,.16),v(.02,.6,.42),v(.14,.12,.4)],c=-.12*y+.26*M,x.ll=-.24*M,x.kl=.24*M,x.lr=.2*M}else if(s==="shoot"){let y=t/1%1,M=Qc(Ws(y,.1,.52))*(1-Ws(y,.58,.62));h=-.95;let v=en(xn(.95),.02,Om(.95)),w=K_.L.clone().addScaledVector(v,.53).setY(.5),b=w.clone().addScaledVector(v,-.1-.5*M);b.y+=.03,p=[w.x,w.y,w.z],f=[b.x,b.y,b.z,0,0,1,0,-1,0],n.bowDir=v,u=.95,x.ll=-.1,x.lr=.22}else if(s==="block")p=o==="shield"?[.05,.3,.34]:[.06,.42,.3],f=[-.27,.12,.16,-.1,.5,.85,0,-.85,.5],c=.16,l=-.07,x.ll=-.55,x.lr=.38,x.kl=.72,x.kr=.36;else if(s==="cheer"){let y=Math.abs(xn(t*6));l=y*.2,x.l=x.r=-2.75-xn(t*12)*.15,x.lz=.3,x.rz=-.3,x.el=x.er=-.3-.3*y,x.kl=x.kr=.1+y*.6,x.ll=x.lr=-y*.4}else if(s==="wave")x.r=-2.6,x.rz=-.35-xn(t*8)*.15,x.er=-.5-xn(t*8)*.35;else if(s==="sit")l=-.42,x.ll=x.lr=-1.5,x.l=x.r=-.45,x.el=x.er=-.5,x.kl=x.kr=1.45;else if(s==="dead"){let y=Qc(Ws(t,0,.8));i.rotation.x=-y*1.5,n.body.position.y=.74;return}else if(s==="think")f=[-.02,.565,.15,0,1,.1,0,0,1],p=[-.1,.27,.19],d=.1,u=.1;else{let y=xn(e*1.9);l=y*.006,x.l=y*.03,x.r=-y*.03,h=xn(e*.5)*.03,a&&(f=m(0,y*.006))}i.rotation.x&&s!=="dead"&&(i.rotation.x=0);let g=s==="mine"&&a==="pick"?-.13:s==="chop"?-.04:s==="smith"?.22:0;if(n.body.position.z=n.legL.position.z=n.legR.position.z=g,n.body.position.y=.74+l,r(n.body,c,h),r(n.head,d-c*.35,u-h*.7),r(n.armL,x.l-c*.5,x.ly,x.lz),r(n.armR,x.r-c*.5,x.ry,x.rz),n.foreL.rotation.set(x.el,0,0),n.foreR.rotation.set(x.er,0,0),n.hand.quaternion.copy(Y_),n.off.quaternion.copy(Y_),f){let y=en(f[3],f[4],f[5]).normalize(),M=$_(n,"R",en(f[0],f[1],f[2]));zm(n,"R",km(y,en(f[6],f[7],f[8]))),p==="grip"&&(p=M.clone().addScaledVector(y,-.215).toArray()),p==="fore"&&(p=M.clone().addScaledVector(y,.17).toArray())}if(o==="shield"&&!p&&(p=[.3,.1+(s==="run"?.06:0),.16]),o==="bow"&&!p&&(p=[.27,.04,.15]),p&&$_(n,"L",en(...p),o==="shield"?en(.9,-.6,-.2):null),o==="shield"){let y=s==="block"?0:1.15;zm(n,"L",new J_().setFromAxisAngle(en(0,1,0),y))}else o==="bow"&&zm(n,"L",km(s==="shoot"?en(0,1,0):en(0,.35,.94),s==="shoot"?n.bowDir:en(0,-.94,.35)));n.legL.position.y=n.legR.position.y=.74+l,r(n.legL,x.ll),r(n.legR,x.lr),n.shinL.rotation.x=x.kl,n.shinR.rotation.x=x.kr,n.cape&&r(n.cape,.05+(s==="run"?.48+xn(t*9)*.09:s==="walk"?.2+xn(t*7)*.06:xn(e*1.3)*.02)-(c>0?c*.6:0)*-1),i.once&&t>i.once&&(i.once=0,i.play("idle"))}var GT,en,J_,Ue,xn,Om,Qc,Ws,l2,_o,Bm,K_,HT,j_,km,Y_,zm,WT,Z_,Q_=Ni(()=>{jc();GT=Mt.Vector3,en=(i,t,e)=>new GT(i,t,e),J_=Mt.Quaternion,Ue=(i,t)=>"#"+new Mt.Color(i).multiplyScalar(t).getHexString();xn=Math.sin,Om=Math.cos,Qc=i=>i*i*(3-2*i),Ws=(i,t,e)=>Math.max(0,Math.min(1,(i-t)/(e-t))),l2=en(1,0,0),_o=.262,Bm=.29,K_={L:en(.222,.468,0),R:en(-.222,.468,0)},HT=new Mt.Matrix4,j_=(i,t,e)=>new J_().setFromRotationMatrix(HT.makeBasis(i,t,e)),km=(i,t)=>{let e=i.clone().normalize(),n=t.clone().addScaledVector(e,-t.dot(e)).normalize();return j_(n,e,n.clone().cross(e))},Y_=km(en(0,0,1),en(0,-1,0));zm=(i,t,e)=>{(t==="R"?i.hand:i.off).quaternion.copy(i["arm"+t].quaternion).multiply(i["fore"+t].quaternion).invert().multiply(e)},WT=(i,t)=>{let e=0;for(;e<i.length-2&&t>i[e+1][0];)e++;let n=i[e],s=i[e+1],r=Ws(t,n[0],s[0]),a=s[12]===1?r*r:Qc(r);return n.slice(1,12).map((o,l)=>o+(s[l+1]-o)*a)},Z_={mine:[[0,-.05,.24,.34,0,.7,.7,0,-.7,.7,.06,0],[.4,-.15,.66,.1,-.1,.62,-.78,0,.78,.62,-.14,-.12],[.58,-.04,.16,.38,0,-.22,1,0,-1,-.22,.4,0,1],[.7,-.04,.17,.38,0,-.2,1,0,-1,-.2,.38,0],[1,-.05,.24,.34,0,.7,.7,0,-.7,.7,.06,0]],chop:[[0,-.08,.26,.34,-.05,.45,.85,.8,-.4,.3,.08,-.1],[.4,-.28,.44,.06,-.62,.5,-.45,.55,0,.85,.02,-.62],[.58,-.02,.2,.38,.1,.02,1,1,-.3,0,.16,.34,1],[.7,-.02,.2,.38,.1,.02,1,1,-.3,0,.16,.32],[1,-.08,.26,.34,-.05,.45,.85,.8,-.4,.3,.08,-.1]],smith:[[0,-.2,.3,.3,0,.7,.7,0,-.7,.7,.14,0],[.4,-.27,.62,.1,-.05,.9,-.42,0,.42,.9,.02,-.16],[.58,-.12,.22,.4,.05,0,1,0,-1,0,.28,.06,1],[.66,-.13,.25,.39,.05,.16,1,0,-1,.16,.26,.05],[1,-.2,.3,.3,0,.7,.7,0,-.7,.7,.14,0]],dig:[[0,-.05,.2,.36,0,-.8,.6,0,.6,.8,.16,0],[.35,-.05,.36,.34,0,-.9,.42,0,.42,.9,.1,0],[.58,-.05,.06,.34,0,-.95,.3,0,.3,.95,.42,0,1],[.72,-.05,.08,.36,0,-.7,.7,0,.7,.7,.4,0],[.88,-.1,.3,.36,-.25,-.25,.95,0,.95,.25,.12,-.3],[1,-.05,.2,.36,0,-.8,.6,0,.6,.8,.16,0]],slash:[[0,-.24,.24,.3,-.1,.6,.8,.3,-.8,.6,.08,-.1],[.38,-.28,.64,.02,-.35,.65,-.65,.3,.6,.75,-.04,-.48],[.58,.02,.22,.42,.55,-.05,.85,.5,-.85,-.3,.24,.4,1],[.68,.05,.18,.38,.7,-.15,.7,.5,-.85,-.3,.22,.44],[1,-.24,.24,.3,-.1,.6,.8,.3,-.8,.6,.08,-.1]]}});var li,ee,Ae,$e,Nn,ke,Qd,qT,Re,Vm,YT,th,vo,ty=Ni(()=>{jc();li="#7a5330",ee="#5d3d22",Ae="#94683e",$e="#7c7872",Nn="#605c58",ke="#4a4d52",Qd="#d9a33c",qT="#55732f",Re=Math.PI,Vm={oak:()=>gt(i=>{i.of(zt.bark).loft([[-.05,.34,.32],[.1,.23,.22],[.45,.17,.17,.02],[.95,.15,.15,-.02,.02],[1.72,.11,.11,.03]],"#6a4c30",{n:9,uv:3});for(let t=0;t<4;t++){let e=t*1.57+.5;i.bar([Math.cos(e)*.16,.06,Math.sin(e)*.16],[Math.cos(e)*.4,-.05,Math.sin(e)*.4],.075,"#6a4c30",{t:.4})}i.bar([0,1.22,0],[.52,1.78,.14],.085,"#6a4c30",{t:.5}).bar([0,1.3,0],[-.46,1.86,-.2],.08,"#6a4c30",{t:.5}).of();for(let[t,e,n,s,r]of[[0,2.43,0,.7,qT],[.55,2,.22,.5,"#4b682b"],[-.55,2.04,-.18,.54,"#617f36"],[.08,2,-.56,.48,"#4b682b"],[-.12,1.98,.56,.47,"#5a7832"]])i.leaf(s,r,{x:t,y:e,z:n,sy:.78})}),willow:()=>gt(i=>{i.of(zt.bark).loft([[-.05,.32,.3],[.12,.21,.2],[.6,.15,.15,.05],[1.2,.13,.13,.02],[1.6,.08,.08]],"#77694a",{n:9,uv:3}).of(),i.leaf(.58,"#7b8f48",{y:1.82,sy:.55}),i.leaf(.36,"#8a9d52",{x:.34,y:1.68,z:.2,sy:.6}).leaf(.36,"#6d813f",{x:-.34,y:1.68,z:-.2,sy:.6}),i.of(zt.leaf);let t=(e,n,s)=>new Mt.Vector3(e,n,s);for(let e=0;e<34;e++){let n=e/34*Re*2+de()*.15,s=.34+de()*.28,r=s+.3+de()*.12,a=.35+de()*.55,o=.055+de()*.03,l=Math.cos(n),c=Math.sin(n),h=e%3?"#8a9d52":"#6d813f",u=[];for(let d=0;d<5;d++){let f=d/4,p=s+(r-s)*Math.sin(f*1.5),x=1.86-(1.86-a)*f*f*.35-(1.86-a)*f*.65;u.push([t(l*p-c*o*(1-f*.75),x,c*p+l*o*(1-f*.75)),t(l*p+c*o*(1-f*.75),x,c*p-l*o*(1-f*.75))])}for(let d=0;d<4;d++){let f=1.1-.12*d;i.quad(u[d][0],u[d][1],u[d+1][1],u[d+1][0],h,0,{k:[f,f,f-.1,f-.1]}),i.quad(u[d][1],u[d][0],u[d+1][0],u[d+1][1],h,0,{k:[f,f,f-.1,f-.1]})}}}),pine:()=>gt(i=>{i.of(zt.bark).cyl(.13,.9,"#5d4128",{n:6,t:.8,y:-.05}),i.of(zt.leaf);for(let t=0;t<6;t++){let e=.42+.37*t,n=.78-.115*t,s=13,r=.56,a=(l,c,h)=>new Mt.Vector3(Math.cos(c)*l,h,Math.sin(c)*l),o=["#35573a","#3f6541"][t%2];for(let l=0;l<s;l++){let c=(l+t*.5)/s*Re*2,h=Re/s,u=n*(.84+de()*.3),d=a(n*.72,c-h,e+.07),f=a(n*.72,c+h,e+.07),p=a(u,c,e-.11),x=new Mt.Vector3(0,e+r,0),m=.86+de()*.25;i.tri(d,x,f,o,0,{k:[m*.8,m*1.12,m*.8]}),i.tri(d,f,p,o,0,{k:[m*.8,m*.8,m*1.1]}),i.tri(f,d,p,o,0,{k:[.45,.45,.55]})}}}),birch:()=>gt(i=>{i.of(zt.plaster).loft([[-.05,.13,.13],[.3,.1,.1],[1,.085,.085,.03],[1.75,.05,.05,.01]],"#d9d5c6",{n:9}).of();for(let[t,e]of[[.28,0],[.52,2],[.74,4],[.98,1],[1.22,3]])i.at(0,t,0,e).box(.11,.03,.03,"#3b3a36",{z:.085-t*.02}).at();for(let[t,e,n,s,r]of[[0,2.12,0,.46,"#a3a04a"],[.28,1.72,.16,.36,"#b0a850"],[-.28,1.78,-.1,.38,"#8f9443"],[.02,1.55,-.3,.3,"#a3a04a"]])i.leaf(s,r,{x:t,y:e,z:n,sy:1.05,l:.2})}),dead:()=>gt(i=>{i.of(zt.bark);let t="#625950";i.loft([[-.05,.26,.24],[.12,.16,.15],[.6,.12,.12,.05],[1.2,.09,.09,-.02]],t,{n:9,uv:3});let e=(n,s,r)=>{i.bar(n,s,r,t,{t:.55});let a=s.map((o,l)=>o+(o-n[l])*.55+(l===1?.12:0));i.bar(s,[a[0]+.08,a[1],a[2]-.06],r*.5,t,{t:.15}),i.bar(s,[a[0]-.16,a[1]-.06,a[2]+.12],r*.4,t,{t:.15})};e([0,1.1,0],[.34,1.62,.1],.06),e([.02,.85,0],[-.36,1.32,.1],.06),e([0,1.15,0],[-.05,1.7,-.24],.06),e([.03,.6,0],[.3,.95,-.16],.045)}),stump:()=>gt(i=>{i.of(zt.bark).loft([[-.03,.33,.31],[.08,.24,.23],[.26,.2,.2]],"#6a4c30",{n:10,top:"#c79a62",uv:3}).of(zt.wood).cyl(.13,.005,"#b0834e",{y:.258,n:8}).cyl(.06,.006,"#c79a62",{y:.261,n:8})}),rock:(i="#8a5a3c",t)=>gt(e=>{if(e.ball(.46,"#6a645e",{y:.2,sy:.8,w:.1,n:6}),e.ball(.3,"#77706a",{x:.3,y:.12,z:.15,sy:.8,w:.1}),e.ball(.26,"#625c57",{x:-.3,y:.12,z:-.12,w:.1}),!t)for(let[n,s,r]of[[.12,.5,.2],[-.2,.42,.22],[.3,.3,.28],[-.02,.56,-.1],[-.36,.24,.1],[.05,.3,.42]])e.ball(.095,i,{x:n,y:s,z:r,n:5,m:3})}),torch:()=>Tn(gt(i=>{i.box(.1,.2,.05,ke,{y:1.15,z:-.42}),i.bar([0,1.2,-.4],[0,1.52,-.24],.035,ee,{t:1.4}),i.cyl(.075,.07,ke,{x:0,y:1.5,z:-.23,n:6,t:1.25})})),post:()=>gt(i=>{i.cyl(.06,1.5,ee,{n:5}),i.cyl(.1,.14,ke,{y:1.45,n:6,t:1.4})}),brazier:()=>gt(i=>{for(let t=0;t<3;t++){let e=t/3*Re*2;i.bar([Math.cos(e)*.3,0,Math.sin(e)*.3],[Math.cos(e)*.14,.62,Math.sin(e)*.14],.03,ke)}i.cyl(.2,.22,ke,{y:.58,n:8,t:1.55,top:"#1d1815"})}),fire:()=>gt(i=>{for(let t=0;t<4;t++){let e=t/4*Re;i.bar([Math.cos(e)*.36,.04,Math.sin(e)*.36],[-Math.cos(e)*.36,.1,-Math.sin(e)*.36],.055,t%2?ee:"#2a1d14")}for(let t=0;t<8;t++){let e=t/8*Re*2;i.ball(.1,Nn,{x:Math.cos(e)*.46,y:.05,z:Math.sin(e)*.46,n:5,m:3})}}),chest:(i=Ae)=>{let t=gt(s=>{s.box(.74,.2,.46,i,{z:.23,t:.88});for(let r of[-.26,.26])s.box(.07,.215,.48,ke,{x:r,z:.23,t:.88})}),e=gt(s=>{s.box(.74,.34,.46,i);for(let r of[-.26,.26])s.box(.07,.345,.48,ke,{x:r});s.box(.12,.14,.04,Qd,{y:.24,z:.235})});t.position.set(0,.34,-.23);let n=Tn(e,t);return n.lid=t,n},crate:()=>gt(i=>{i.box(.62,.58,.62,Ae);for(let t of[-1,1])i.box(.66,.08,.66,ee,{y:t>0?.52:0}),i.box(.08,.58,.66,ee,{x:t*.3})}),barrel:()=>gt(i=>{i.cyl(.24,.33,li,{n:8,t:1.16}),i.cyl(.278,.33,li,{y:.33,n:8,t:.86,top:ee});for(let t of[.1,.5])i.cyl(.275,.05,ke,{y:t,n:8})}),table:(i=1.5,t=.8)=>gt(e=>{e.box(i,.08,t,Ae,{y:.62});for(let n of[-1,1])for(let s of[-1,1])e.box(.1,.62,.1,ee,{x:n*(i/2-.1),z:s*(t/2-.1)})}),stool:()=>gt(i=>{i.cyl(.19,.06,Ae,{y:.36,n:7});for(let t=0;t<3;t++){let e=t/3*Re*2;i.bar([Math.cos(e)*.17,0,Math.sin(e)*.17],[Math.cos(e)*.09,.36,Math.sin(e)*.09],.028,ee)}}),bed:(i="#7c2f2b")=>gt(t=>{t.box(.86,.24,1.7,ee,{y:.1}),t.box(.8,.12,1.62,"#d8cfb8",{y:.34}),t.box(.84,.1,1.12,i,{y:.4,z:.26}),t.box(.5,.12,.28,"#efe8d6",{y:.45,z:-.62}),t.box(.9,.85,.08,li,{z:-.86})}),shelf:()=>{let i=["#7c2f2b","#2f5a6b","#4c6a34","#a8803a","#563a66"];return gt(t=>{t.box(1,1.7,.08,ee,{z:-.14});for(let e of[-.5,.5])t.box(.07,1.7,.34,li,{x:e});for(let e=0;e<5;e++)t.box(1,.05,.34,li,{y:e*.4+.03});for(let e=0;e<4;e++){let n=-.43;for(;n<.38;){let s=.06+de()*.06,r=.22+de()*.1;de()>.14&&t.box(s,r,.2,i[de()*5|0],{x:n+s/2,y:e*.4+.08}),n+=s+.008}}})},range:()=>gt(i=>{i.box(1.1,.78,.72,Nn,{top:"#3b3836"}),i.box(.5,.34,.06,"#16110f",{y:.14,z:.35}),i.box(.62,1.2,.5,$e,{y:.78,z:-.1,t:.7}),i.cyl(.15,.1,ke,{x:-.3,y:.78,z:.12,n:7})}),anvil:()=>gt(i=>{i.cyl(.27,.44,ee,{n:7,top:"#9a7448"}),i.box(.26,.1,.22,ke,{y:.44,t:.7}),i.box(.52,.15,.22,"#5b6067",{y:.54,top:"#8a9098"}),i.cyl(.09,.22,"#5b6067",{x:0,y:0,n:5,t:0}),i.at(.26,.61,0,0,0,-Re/2).cyl(.085,.24,"#5b6067",{n:5,t:0}).at()}),furnace:()=>gt(i=>{i.cyl(.72,1.2,Nn,{n:8,t:.82}),i.cyl(.59,.7,$e,{y:1.2,n:8,t:.55}),i.box(.56,.5,.2,"#1a120e",{y:.22,z:.6}),i.box(.74,.1,.22,$e,{y:.72,z:.58});for(let t of[-1,1])i.box(.1,.6,.22,$e,{x:t*.33,y:.14,z:.6})}),sign:()=>gt(i=>{i.box(.09,1,.09,ee),i.box(.8,.46,.06,Ae,{y:.68,z:.05}),i.box(.6,.03,.02,"#3a2616",{y:.98,z:.085}),i.box(.52,.03,.02,"#3a2616",{y:.9,z:.085}),i.box(.56,.03,.02,"#3a2616",{y:.82,z:.085})}),fence:()=>gt(i=>{for(let t of[-.5,0,.5])i.box(.09,.74,.09,ee,{x:t,t:.8});for(let t of[.24,.5])i.box(1.06,.09,.05,li,{y:t})}),gate:(i=ke)=>{let t=a=>{let o=new Mt.Group;o.position.x=-a*.94;let l=gt(c=>{for(let h=0;h<5;h++)c.box(.055,1.5,.055,i,{x:a*(.12+h*.19)});for(let h of[.2,.8,1.36])c.box(.92,.07,.075,i,{x:a*.48,y:h});for(let h=0;h<5;h++)c.cyl(.05,.12,i,{x:a*(.12+h*.19),y:1.5,n:4,t:0})});return o.add(l),o},e=t(1),n=t(-1),s=gt(a=>{for(let o of[-1,1])a.box(.34,1.85,.36,$e,{x:o*1.1,t:.94}),a.box(.42,.12,.44,Nn,{x:o*1.1,y:1.85}),a.ball(.13,$e,{x:o*1.1,y:2.08})}),r=Tn(s,e,n);return r.open=a=>{e.rotation.y=-a*1.5,n.rotation.y=a*1.5},r},door:(i=li)=>{let t=new Mt.Group;t.position.x=-.5,t.add(gt(n=>{for(let s=0;s<5;s++)n.box(.195,1.72,.08,s%2?i:Ae,{x:.1+s*.2});for(let s of[.3,1.3])n.box(1,.1,.1,ke,{x:.5,y:s});n.ball(.055,Qd,{x:.86,y:.85,z:.08,n:5,m:3})}));let e=Tn(t,gt(n=>{for(let s of[-1,1])n.box(.14,2,.36,"#5b3e26",{x:s*.55});n.box(1.24,.32,.37,"#5b3e26",{y:1.8})}));return e.open=n=>{t.rotation.y=-n*1.75},e},cat:()=>gt(i=>{i.box(.8,.5,.8,Nn),i.box(.62,.1,.62,$e,{y:.5}),i.ball(.3,$e,{y:.95,sy:1.3,z:-.05,w:.03}),i.ball(.2,$e,{y:1.42,z:.12});for(let t of[-1,1])i.cyl(.07,.16,$e,{x:t*.11,y:1.55,z:.1,n:4,t:0}),i.cyl(.07,.36,$e,{x:t*.12,y:.58,z:.22,n:5}),i.ball(.035,"#ffd34d",{x:t*.075,y:1.46,z:.29,n:4,m:3});i.cyl(.2,.07,ke,{y:.6,z:.46,n:8,t:1.25})}),hen:()=>gt(t=>{t.ball(.17,"#e8dcc4",{y:.25,sx:.85,sz:1.2}),t.ball(.08,"#e8dcc4",{y:.43,z:.16}),t.box(.03,.06,.07,"#c4362b",{y:.48,z:.16}),t.cyl(.025,.07,"#e0962c",{y:.41,z:.24,n:4,t:.2}),t.box(.05,.16,.12,"#cbb894",{y:.28,z:-.21,t:.5});for(let e of[-1,1])t.box(.02,.12,.02,"#e0962c",{x:e*.06})}),pot:(i="#a8603a")=>gt(t=>{t.cyl(.14,.16,i,{n:8,t:1.35}),t.cyl(.19,.13,i,{y:.16,n:8,t:.62}),t.cyl(.13,.05,i,{y:.29,n:8,t:1.2,top:"#2a1b12"})}),sack:()=>gt(i=>{i.ball(.25,"#b49a6a",{y:.22,sy:.95,w:.05}),i.cyl(.09,.12,"#b49a6a",{y:.42,n:6,t:1.4})}),wheat:()=>gt(i=>{for(let t=0;t<9;t++){let e=(t%3-1)*.27+de()*.1,n=((t/3|0)-1)*.27+de()*.1,s=.55+de()*.15;i.bar([e,0,n],[e+.05,s,n],.014,"#b99a3c",{n:3}),i.ball(.055,"#e0bd55",{x:e+.05,y:s+.05,z:n,sy:1.9,n:4,m:3})}}),dummy:i=>gt(t=>{t.box(.5,.08,.5,ee),t.cyl(.05,.9,ee,{n:5}),t.ball(.22,"#c8a75c",{y:.95,sy:1.25,w:.03}),t.ball(.14,"#d5b76c",{y:1.38}),t.bar([-.5,1.08,0],[.5,1.08,0],.055,"#c8a75c"),t.box(.05,.05,.02,"#1a120c",{x:-.05,y:1.38,z:.13}),t.box(.05,.05,.02,"#1a120c",{x:.05,y:1.38,z:.13}),i==="sword"&&t.at(.5,1.08,.1,0,.4).box(.06,.66,.02,"#b9c0c8",{t:.5}).box(.2,.04,.06,Qd).at(),i==="bow"&&t.at(.5,1.08,.1).bar([0,-.45,0],[.14,0,.1],.022,Ae).bar([.14,0,.1],[0,.45,0],.022,Ae).at(),i==="staff"&&t.at(.5,1.05,.1).bar([0,-.7,0],[0,.55,0],.03,ee).ball(.09,"#5cb4e8",{y:.62}).at()}),rack:()=>gt(i=>{i.box(1.4,.08,.3,ee,{y:.1}),i.box(1.4,.08,.08,ee,{y:.9,z:-.1});for(let t of[-1,1])i.box(.08,1,.3,li,{x:t*.68});i.at(-.42,.15,.02,0,-.12).box(.07,.8,.02,"#b9c0c8",{y:.16,t:.4}).box(.24,.05,.06,Qd,{y:.14}).at(),i.at(0,.15,.02,0,-.12).bar([0,0,0],[.18,.5,0],.025,Ae).bar([.18,.5,0],[0,1,0],.025,Ae).at(),i.at(.42,.15,.02,0,-.12).bar([0,0,0],[0,1.05,0],.03,ee).ball(.1,"#5cb4e8",{y:1.1}).at()}),altar:()=>gt(i=>{i.box(1.3,.62,.62,$e,{t:.9}),i.box(1.44,.1,.74,"#a09a90",{y:.62}),i.box(.5,.02,.5,"#7c2f2b",{y:.725})}),pillar:(i=1)=>gt(t=>{t.box(.62,.14,.62,Nn),t.cyl(.23,i-.28,$e,{y:.14,n:8,t:.9}),t.box(.56,.14,.56,Nn,{y:i-.14,top:"#8f8a83"})}),mill:()=>{let i=gt(e=>{for(let n=0;n<4;n++)e.at(0,0,0,0,0,n*Re/2),e.box(.06,1.3,.05,ee,{y:.08}),e.box(.34,1,.02,"#d8cfb8",{y:.3,x:.16});e.at()});i.position.set(0,2.5,.86);let t=Tn(gt(e=>{e.cyl(.95,2.4,"#a59a86",{n:8,t:.74}),e.cyl(.84,.75,"#7c3a2c",{y:2.4,n:8,t:0}),e.box(.5,1,.1,ee,{z:.9}),e.cyl(.06,.3,ee,{y:2.45,z:.7,n:5})}),i);return t.sails=i,t},well:()=>gt(i=>{for(let t=0;t<8;t++){let e=t/8*Re*2;i.at(Math.cos(e)*.48,0,Math.sin(e)*.48,-e).box(.22,.52,.4,t%2?$e:Nn).at()}i.cyl(.42,.05,"#2b5f8a",{y:.24,n:8});for(let t of[-1,1])i.box(.09,1.4,.09,ee,{x:t*.55});i.bar([-.62,1.3,0],[.62,1.3,0],.05,Ae),i.at(0,1.42,0).box(1.4,.34,.95,"#7c3a2c",{tx:.9,tz:.05}).at(),i.cyl(.09,.16,Ae,{y:.62,n:7,t:1.2}),i.bar([0,.78,0],[0,1.3,0],.012,"#c8ac74",{n:3})}),mouth:()=>gt(i=>{for(let t=0;t<9;t++){let e=t/8*Re;i.ball(.55,t%2?"#5a5049":"#6b6058",{x:Math.cos(e)*1.15,y:.2+Math.sin(e)*1.5,w:.1})}i.box(1.7,1.7,.2,"#050404",{z:-.3})}),grave:(i=0)=>gt(t=>{t.box(.62,.1,1.5,"#4a4038",{z:.7}),t.at(0,0,0,0,i*.12,i*.08).box(.58,.72,.14,$e).cyl(.29,.14,$e,{n:8}).at(0,.72,-.07,0,Math.PI/2).cyl(.29,.14,$e,{n:8}).at(),t.box(.34,.03,.02,Nn,{y:.56,z:.075}),t.box(.28,.03,.02,Nn,{y:.46,z:.075})}),lighthouse:()=>{let i=Tn(gt(e=>{for(let n=0;n<5;n++)e.cyl(1.15-n*.13,1,n%2?"#a8402f":"#ddd6c4",{y:n,n:9,t:.89});e.cyl(.78,.14,ke,{y:5,n:9});for(let n=0;n<6;n++){let s=n/6*Re*2;e.box(.06,.8,.06,ke,{x:Math.cos(s)*.48,y:5.1,z:Math.sin(s)*.48})}e.cyl(.66,.6,"#7c3a2c",{y:5.9,n:9,t:0}),e.box(.6,1.1,.1,ee,{z:1.1})}),gt(e=>e.ball(.26,"#ffe9a0",{y:5.5}),Hs)),t=gt(e=>{e.at(0,5.5,0,0,Re/2).loft([[0,.16,.16,0,0,1],[2.5,.4,.4,0,0,.62],[6,.72,.72,0,0,.26],[11,1.2,1.2,0,0,0]],"#ffe9a0",{n:18,cap:0}).at()},new Mt.MeshBasicMaterial({vertexColors:!0,transparent:!0,opacity:.2,depthWrite:!1,side:2,fog:!1,blending:Mt.AdditiveBlending}));return i.add(t),i.beam=t,i},anchor:()=>gt(i=>{i.at(0,.25,0,0,0,.5),i.bar([0,0,0],[0,1.3,0],.07,ke),i.bar([-.35,1.05,0],[.35,1.05,0],.06,ee),i.bar([0,0,0],[.5,.35,0],.07,ke),i.bar([0,0,0],[-.5,.35,0],.07,ke),i.cyl(.12,.08,ke,{x:.5,y:.35,n:4,t:0}).cyl(.12,.08,ke,{x:-.5,y:.35,n:4,t:0}),i.ball(.1,ke,{y:1.35}).at()}),wheel:()=>{let i=gt(e=>{e.cyl(.36,.06,$e,{n:10})});i.position.y=.66;let t=Tn(gt(e=>{for(let n=0;n<3;n++){let s=n/3*Re*2;e.bar([Math.cos(s)*.35,0,Math.sin(s)*.35],[0,.55,0],.05,ee)}e.cyl(.07,.66,ee,{n:6}),e.cyl(.3,.05,Ae,{y:.14,n:9})}),i);return t.spin=i,t},spinner:()=>{let i=gt(e=>{for(let n=0;n<10;n++){let s=n/10*Re*2,r=(n+1)/10*Re*2;e.bar([0,Math.cos(s)*.4,Math.sin(s)*.4],[0,Math.cos(r)*.4,Math.sin(r)*.4],.035,Ae),n%2&&e.bar([0,0,0],[0,Math.cos(s)*.4,Math.sin(s)*.4],.02,ee)}});i.position.set(0,.68,-.25);let t=Tn(gt(e=>{e.box(.18,.08,1.1,li,{y:.34});for(let n of[-.45,.45])for(let s of[-.08,.08])e.bar([s*2.4,0,n],[s,.36,n],.03,ee);for(let n of[-.09,.09])e.bar([n,.38,-.25],[n,.72,-.25],.03,ee);e.bar([0,.4,.42],[0,.95,.42],.025,ee).ball(.1,"#e8e2d2",{y:.98,z:.42,sy:1.4})}),i);return t.spin=i,t},saw:()=>gt(i=>{i.box(1.7,.1,.5,Ae,{y:.55});for(let t of[-.65,.65])for(let e of[-1,1])i.bar([t,0,e*.3],[t,.56,e*.08],.05,ee);i.at(.1,.66,0,0,0,.25).box(.7,.16,.02,"#b9c0c8",{t:.8}).box(.16,.2,.06,ee,{x:-.42}).at(),i.box(1.1,.04,.18,"#c79a62",{y:.65,z:-.1})}),hive:()=>gt(i=>{i.box(.7,.08,.6,ee,{y:.5});for(let t of[-.28,.28])for(let e of[-.22,.22])i.box(.07,.5,.07,ee,{x:t,z:e});for(let t=0;t<4;t++)i.cyl(.32-.06*t,.17,t%2?"#d8b262":"#c9a04e",{y:.58+t*.16,n:9,t:.9});i.ball(.055,"#1a120c",{y:.68,z:.3,n:5,m:3})}),flax:()=>gt(i=>{for(let t=0;t<8;t++){let e=(t%3-1)*.26+de()*.1,n=((t/3|0)-1)*.26+de()*.1,s=.42+de()*.12;i.bar([e,0,n],[e,s,n],.011,"#5c8a4a",{n:3}),i.ball(.045,"#6f8fe0",{x:e,y:s,z:n,n:5,m:3})}}),herb:(i="#4f8a3c",t="#4f8a3c")=>gt(e=>{for(let n=0;n<7;n++){let s=n/7*Re*2;e.bar([0,0,0],[Math.cos(s)*.24,.3,Math.sin(s)*.24],.018,t,{n:3}),e.ball(.085,i,{x:Math.cos(s)*.25,y:.32,z:Math.sin(s)*.25,sy:.5,n:5,m:3})}}),face:()=>gt(i=>{i.box(.72,.3,.6,Nn),i.box(.56,1,.46,$e,{y:.3,t:.88});for(let t of[-1,1])i.box(.13,.06,.03,"#15110e",{x:t*.12,y:.98,z:.22});i.box(.07,.18,.08,Nn,{y:.82,z:.22}),i.box(.26,.09,.05,"#15110e",{y:.66,z:.215}),i.box(.5,.07,.34,Nn,{y:.5,z:.34}),i.box(.4,.02,.24,"#3b3836",{y:.57,z:.36})}),pile:(i="#d9a33c",t="#f2c85a",e=26)=>gt(n=>{n.cyl(.75,.34,i,{n:9,t:.25,w:.08});for(let s=0;s<e;s++){let r=de()*6.28,a=de()*.72;n.at(Math.cos(r)*a,.34*(1-a)+.03,Math.sin(r)*a,de()*3,de()-.5).cyl(.07,.025,s%3?t:i,{n:6}).at()}}),wreck:()=>gt(i=>{for(let t=0;t<6;t++)i.bar([-.9,.1,t*.5-1.4],[-1.1,1-.12*t,t*.5-1.4],.07,"#2a1b12",{t:.5}),i.bar([.9,.1,t*.5-1.4],[1.15,.8-.1*(t*3%4),t*.5-1.4],.07,"#2a1b12",{t:.5});i.bar([0,.1,-1.8],[0,.1,1.6],.12,"#2a1b12"),i.bar([.3,.1,0],[1.7,2.2,.6],.08,"#241710",{t:.6}),i.box(1,.05,.3,"#3a2618",{y:.14,z:.5,x:.6}),i.box(.9,.05,.26,"#3a2618",{y:.14,z:-.7,x:-.5})}),portal:()=>Tn(gt(i=>{for(let t=0;t<9;t++){let e=t/8*Re,n=Math.atan2(Math.sin(e)/1.55,Math.cos(e)/.95);i.at(Math.cos(e)*.98,.3+Math.sin(e)*1.55,0,0,0,n-Re/2).box(t%8?.56:.5,.42,t===4?.46:.38,t%2?$e:Nn,{tx:1.14,y:-.18,top:"#8f8a83"}).at()}i.box(2.8,.14,1.2,Nn)})),boat:()=>gt(i=>{i.box(.9,.34,2,li,{tx:1.25,tz:1.12}),i.box(.94,.05,2,Ae,{y:.34,tx:1}),i.box(.86,.06,.24,ee,{y:.26,z:.3})}),jetty:()=>gt(i=>{for(let t=0;t<5;t++)i.box(1,.06,.18,t%2?li:Ae,{y:.06,z:-.4+t*.2})}),shroom:()=>gt(i=>{i.cyl(.05,.16,"#e0d6bf",{n:5}),i.cyl(.14,.1,"#b5402f",{y:.15,n:7,t:.2})}),bush:(i="#4b682b")=>gt(t=>{t.leaf(.32,i,{y:.22,sy:.8,l:.2}),t.leaf(.24,i,{x:.26,y:.16,z:.1,l:.2})}),flower:(i="#d85a7a")=>gt(t=>{for(let[e,n]of[[0,0],[.16,.1],[-.13,.13]])t.bar([e,0,n],[e,.2,n],.012,"#4c7a34",{n:3}),t.ball(.055,i,{x:e,y:.23,z:n,n:5,m:3})}),bones:()=>gt(i=>{i.ball(.13,"#dcd4bf",{y:.12,z:.1});for(let t=0;t<4;t++)i.bar([-.16,.04,-.1-t*.1],[.16,.06,-.08-t*.1],.022,"#dcd4bf");i.box(.03,.03,.02,"#15110e",{x:-.045,y:.12,z:.22}),i.box(.03,.03,.02,"#15110e",{x:.045,y:.12,z:.22})}),web:()=>gt(i=>{for(let t=0;t<5;t++){let e=t/5*Re;i.bar([-.5*Math.cos(e),.9-.7*Math.sin(e),0],[.5*Math.cos(e),.9+.7*Math.sin(e),0],.007,"#cfcfd6",{n:3})}},W_),glyph:i=>gt(t=>t.box(.3,.34,.04,"#8f8a83",{y:0}).box(.16,.2,.05,i,{y:.07}))},YT=(i,t="#a2a6a8")=>i.box(.075,.52,.022,t,{y:.1}).box(.075,.12,.022,t,{y:.62,t:.08}).box(.018,.5,.03,"#85898c",{y:.11}).box(.24,.04,.05,"#8f7434",{y:.065}).cyl(.022,.14,ee,{y:-.07,n:5}).box(.05,.045,.05,"#8f7434",{y:-.11}),th={axe:i=>{i.cyl(.021,.66,Ae,{y:-.25,n:5});let t="#8d9196",e=(...s)=>new Mt.Vector3(...s),n=(s,r)=>[e(-.045,.27,s*.9),e(.03,.265,s),e(.165,.195,0),e(.185,.3,0),e(.165,.405,0),e(.03,.345,s),e(-.045,.34,s*.9)];for(let s of[-.022,.022]){let r=n(s),a=e(.02,.305,s*1.1);for(let o=0;o<7;o++){let l=r[o],c=r[(o+1)%7],h=o>1&&o<4?"#b4b8ba":t;s>0?i.tri(a,l,c,h,0):i.tri(a,c,l,h,0)}}i.quad(e(-.045,.27,-.02),e(-.045,.27,.02),e(-.045,.34,.02),e(-.045,.34,-.02),t)},pick:i=>{i.cyl(.021,.68,Ae,{y:-.25,n:5}).box(.08,.075,.06,"#6f7479",{y:.355});for(let t of[-1,1])i.bar([t*.03,.395,0],[t*.16,.37,0],.03,"#8d9196",{n:4,t:.8}).bar([t*.155,.371,0],[t*.285,.295,0],.024,"#a9adb0",{n:4,t:.1})},hammer:i=>i.cyl(.02,.5,Ae,{y:-.18,n:5}).box(.17,.085,.085,"#6f7479",{y:.245}).box(.03,.1,.1,"#8d9196",{x:.095,y:.238}),tinder:i=>i.box(.3,.12,.22,Ae).box(.32,.03,.24,ee,{y:.12}).box(.08,.1,.03,"#9aa2aa",{y:.15}),net:i=>{i.cyl(.02,.4,Ae,{y:-.3,n:5});for(let t=0;t<8;t++){let e=t/8*Re*2,n=(t+1)/8*Re*2;i.bar([Math.cos(e)*.2,.3+Math.sin(e)*.2,0],[Math.cos(n)*.2,.3+Math.sin(n)*.2,0],.015,ee)}for(let t=-2;t<3;t++)i.bar([t*.07,.13,0],[t*.07,.47,0],.006,"#d8cfb8",{n:3}).bar([-.17,.3+t*.07,0],[.17,.3+t*.07,0],.006,"#d8cfb8",{n:3})},rod:i=>i.bar([0,-.3,0],[0,1.05,0],.018,Ae,{t:.35}).bar([0,1.05,0],[.9,.45,0],.004,"#b9b4a6",{n:3}),log:(i,t="#7a5330",e="#c79a62")=>i.at(0,.1,0,.5,0,Re/2).cyl(.09,.56,t,{y:-.28,n:7,top:e}).at().at(.04,-.06,.1,.5,0,Re/2).cyl(.09,.56,t,{y:-.28,n:7,top:e}).at(),fish:(i,t="#8fa7b8")=>i.ball(.13,t,{sx:2,sy:.95,sz:.6}).at(-.28,0,0).box(.02,.24,.05,t,{y:-.12}).box(.14,.05,.04,t,{y:.05,x:-.03}).box(.14,.05,.04,t,{y:-.1,x:-.03}).at().ball(.022,"#14110f",{x:.17,y:.03,z:.07,n:4,m:3}),bread:(i,t="#c98a3c")=>i.ball(.18,t,{sx:1.5,sy:.8}).box(.02,.02,.2,"#f0cf8c",{x:-.1,y:.13}).box(.02,.02,.22,"#f0cf8c",{y:.14}).box(.02,.02,.2,"#f0cf8c",{x:.1,y:.13}),dough:i=>i.ball(.2,"#eadfc6",{sx:1.3,sy:.65,w:.04}),bucket:(i,t="#5cb4e8")=>i.cyl(.14,.28,Ae,{y:-.12,n:8,t:1.25,top:t}).cyl(.16,.03,ke,{y:-.04,n:8}),pail:i=>th.bucket(i,"#2a1b12"),flour:i=>i.cyl(.14,.18,"#a8603a",{y:-.1,n:8,t:1.3,top:"#f4eedd"}).ball(.13,"#f4eedd",{y:.1,sy:.5}),grain:i=>{for(let t=0;t<5;t++)i.bar([(t-2)*.03,-.3,0],[(t-2)*.09,.18,0],.014,"#c9a646").ball(.05,"#e0bd55",{x:(t-2)*.1,y:.24,sy:2})},ore:(i,t="#b5653a")=>i.ball(.2,"#77706a",{w:.12}).ball(.08,t,{x:.1,y:.1,z:.12,n:5,m:3}).ball(.07,t,{x:-.1,y:.02,z:.16,n:5,m:3}).ball(.06,t,{x:.02,y:-.09,z:.17,n:5,m:3}).ball(.07,t,{x:-.03,y:.18,z:.05,n:5,m:3}),bar:(i,t="#b8763a")=>i.at(0,0,0,.6).box(.5,.14,.22,t,{tx:.84,tz:.7}).at(),key:(i,t="#b8763a")=>{for(let e=0;e<7;e++){let n=e/7*Re*2,s=(e+1)/7*Re*2;i.bar([Math.cos(n)*.1,.24+Math.sin(n)*.1,0],[Math.cos(s)*.1,.24+Math.sin(s)*.1,0],.026,t)}i.bar([0,.14,0],[0,-.28,0],.026,t).box(.12,.05,.04,t,{x:.07,y:-.27}).box(.09,.05,.04,t,{x:.055,y:-.17})},sword:i=>YT(i),bow:i=>{let t=[[-.17,-.5],[-.05,-.3],[0,-.1],[0,.1],[-.05,.3],[-.17,.5]];for(let e=0;e<5;e++)i.bar([...t[e],0],[...t[e+1],0],e===2?.024:.018,e===2?ee:Ae);i.bar([-.17,-.5,0],[-.17,.5,0],.004,"#d8d2c0",{n:3})},staff:(i,t="#5cb4e8")=>{i.bar([0,-.76,0],[0,.46,0],.024,ee);for(let e=0;e<3;e++){let n=e*2.1;i.bar([0,.44,0],[Math.cos(n)*.07,.53,Math.sin(n)*.07],.017,ee,{n:4})}i.cyl(.055,.07,t,{y:.48,n:5,t:1.15}).cyl(.063,.11,t,{y:.55,n:5,t:0})},glyph:(i,t="#5cb4e8")=>i.box(.34,.4,.07,"#9a958c",{y:-.2,t:.92}).box(.18,.05,.09,t,{y:.05}).box(.05,.22,.09,t,{y:-.12}).box(.18,.05,.09,t,{y:-.13}),note:i=>i.at(0,-.2,0,.3).box(.34,.44,.02,"#efe3c2").box(.24,.02,.03,"#6a5334",{y:.32}).box(.24,.02,.03,"#6a5334",{y:.24}).box(.18,.02,.03,"#6a5334",{y:.16}).at(),spade:i=>i.cyl(.021,.62,Ae,{y:-.3,n:5}).box(.17,.25,.022,"#8d9196",{y:.29,t:.75}).box(.14,.035,.035,Ae,{y:-.33}),clay:i=>i.ball(.2,"#a79a8c",{w:.08}),jug:(i,t="#a79a8c")=>i.cyl(.13,.16,t,{y:-.2,n:8,t:1.4}).cyl(.18,.16,t,{y:-.04,n:8,t:.5}).cyl(.09,.08,t,{y:.12,n:8,t:1.25,top:"#2a1b12"}).bar([.16,0,0],[.22,.1,0],.02,t).bar([.22,.1,0],[.1,.16,0],.02,t),flax:i=>{for(let t=0;t<5;t++)i.bar([(t-2)*.03,-.3,0],[(t-2)*.08,.2,0],.014,"#5c8a4a").ball(.045,"#6f8fe0",{x:(t-2)*.085,y:.24})},rope:(i,t="#c8ac74")=>{for(let e=0;e<12;e++){let n=e/12*Re*2,s=(e+1)/12*Re*2;i.bar([Math.cos(n)*.2,Math.sin(n)*.2,0],[Math.cos(s)*.2,Math.sin(s)*.2,0],.045,t,{n:5})}},herb:(i,t="#4f8a3c")=>{for(let e=0;e<5;e++){let n=(e-2)*.45;i.bar([0,-.25,0],[Math.sin(n)*.3,-.25+Math.cos(n)*.45,0],.02,t,{t:.5}),i.ball(.07,t,{x:Math.sin(n)*.3,y:-.25+Math.cos(n)*.48,sy:1.5,n:5,m:3})}},vial:(i,t="#58c08a")=>i.cyl(.14,.2,t,{y:-.2,n:7,t:.9}).cyl(.126,.08,t,{y:0,n:7,t:.4}).cyl(.05,.12,"#cfe3e6",{y:.08,n:6}).cyl(.055,.06,Ae,{y:.2,n:6}),candle:i=>i.cyl(.07,.36,"#efe3c2",{y:-.2,n:7}).bar([0,.16,0],[0,.22,0],.01,"#222"),plank:i=>i.at(0,0,0,.5,0,.2).box(.62,.05,.17,Ae).box(.62,.05,.17,li,{y:-.08,z:.05}).at(),nails:i=>{for(let t=0;t<5;t++)i.at((t-2)*.08,-.1+t%2*.06,0,0,0,(t-2)*.2).cyl(.018,.24,"#9aa2aa",{n:4,t:.3}).cyl(.045,.03,"#9aa2aa",{y:.24,n:5}).at()},map:i=>i.at(0,-.2,0,.25).box(.42,.4,.02,"#d9c48e").box(.12,.02,.03,"#8c2f24",{x:-.05,y:.15}).box(.02,.14,.03,"#8c2f24",{x:.02,y:.15}).ball(.03,"#8c2f24",{x:.1,y:.3,z:.02,n:4,m:3}).at(),shield:(i,t="#8c2f24")=>{let e=(...a)=>new Mt.Vector3(...a),n=[[-.21,.24],[0,.28],[.21,.24],[.22,0],[.13,-.2],[0,-.31],[-.13,-.2],[-.22,0]],s=t,r=(a,o,l,c)=>{let h=e(0,0,c);for(let u=0;u<8;u++){let[d,f]=n[u],[p,x]=n[(u+1)%8];i.tri(h,e(p*a,x*a,o),e(d*a,f*a,o),l,0),i.quad(e(d*a,f*a,o),e(p*a,x*a,o),e(p*a,x*a,-.02),e(d*a,f*a,-.02),"#5f5a50",0)}for(let u=0;u<8;u++){let[d,f]=n[u],[p,x]=n[(u+1)%8];i.tri(e(0,0,-.02),e(d*a,f*a,-.02),e(p*a,x*a,-.02),ee,0)}};r(1,.015,"#77746c",.03),r(.86,.026,s,.058),i.box(.05,.4,.012,"#8f7434",{y:-.19,z:.05}).box(.3,.05,.012,"#8f7434",{y:.05,z:.048})},pestle:i=>i.cyl(.13,.16,$e,{y:-.16,n:8,t:1.35,top:"#3b3836"}).bar([.02,0,0],[.14,.3,0],.03,"#cfc8ba"),glass:(i,t="#9fe0e6")=>i.ball(.15,t,{y:0}).cyl(.05,.16,t,{y:.12,n:6}),sand:i=>i.cyl(.14,.2,Ae,{y:-.14,n:8,t:1.25,top:"#e4cf96"}),ash:i=>i.cyl(.14,.2,ke,{y:-.14,n:8,t:1.25,top:"#8d8a86"}),shard:(i,t="#2a2438")=>i.at(0,-.2,0,.4,0,.25).cyl(.12,.5,t,{n:5,t:.1}).at(),blade:i=>i.box(.1,.66,.035,"#231d33",{y:.05,t:.25}).box(.03,.6,.045,"#ff7a2a",{y:.08,t:.3}).box(.24,.06,.08,"#5b4a3a").cyl(.03,.16,ee,{y:-.15,n:5}),pipe:i=>i.bar([0,-.33,0],[0,.55,0],.017,"#8d9196").bar([0,-.33,0],[0,-.22,0],.025,ee).ball(.06,"#d98a3a",{y:.58}),mark:(i,t="#ffb347")=>i.cyl(.19,.05,"#a8803a",{y:-.03,n:8}).ball(.09,t,{y:.03}),wool:i=>i.ball(.2,"#e8e2d2",{w:.07}),scale:i=>i.box(.26,.34,.05,"#3c7a5a",{y:-.15,t:.5}),egg:i=>i.ball(.15,"#efe0c4",{sy:1.3})},vo=(i,...t)=>{let e=Tn(gt(n=>th[i](n,...t)));return e.kind=i,i==="shield"?(e.position.set(0,.02,.075),e.scale.setScalar(1.05)):/axe|pick|hammer|spade|rod|bow/.test(i)&&e.scale.setScalar(1.18),e}});function ny(i){let t=i.map.length,e=Math.max(...i.map.map(S=>S.length)),n=(S,R,T)=>{for(let[C,N]of[[0,0],[-1,0],[0,-1],[-1,-1]])if(T(on(i,S+C,R+N)))return 1;return 0},s=new Map,r=(S,R)=>{let T=S*999+R;return s.has(T)||s.set(T,n(S,R,C=>C==="~")?n(S,R,C=>C!=="~"&&C!==" ")?-.14:-.7:n(S,R,C=>C==="L")?n(S,R,C=>C!=="L")?-.16:-.4:n(S,R,C=>".,".includes(C))&&!n(S,R,C=>"_s:cd#WD".includes(C))?(Mo(S,R)-.5)*.16:0),s.get(T)},a=(S,R)=>{let T=S+.5,C=R+.5,N=Math.floor(T),L=Math.floor(C),O=T-N,B=C-L;return(r(N,L)*(1-O)+r(N+1,L)*O)*(1-B)+(r(N,L+1)*(1-O)+r(N+1,L+1)*O)*B},o=S=>tf[S]&&!ey.includes(S)&&S!=="L"&&S!=="R",l=(S,R)=>{let T=Math.round(S),C=Math.round(R),N=ZT(i,S,R,on(i,T,C));if(!o(N))return N;let L=S-T,O=R-C;if(Math.abs(L)+Math.abs(O)<=.5)return N;let B=on(i,T+Math.sign(L),C),H=on(i,T,C+Math.sign(O));return B===H&&B!==N&&o(B)?B:N},c={},h=new Mt.Color,u=(S,R,T)=>{let C=c[S]||(c[S]=tf[S].slice(0,3).map(L=>$i(L).clone())),N=ps(R*.55,T*.55,9)*.6+ps(R*1.9,T*1.9,8)*.4;return N>.5?h.copy(C[0]).lerp(C[1],ef((N-.5)*4)):h.copy(C[0]).lerp(C[2],ef((.5-N)*4))},d=2,f=[],p=[],x=[],m=[],g=new Mt.Vector3,y=new Mt.Color,M=new Map,v=(S,R)=>{let T=Math.round(S*40)*4001+Math.round(R*40),C=M.get(T);return C===void 0&&M.set(T,C=l(S,R)),C},w=(S,R,T,C)=>{f.push(S,a(S,R),R),g.set(a(S-.05,R)-a(S+.05,R),2*.05,a(S,R-.05)-a(S,R+.05)).normalize(),m.push(g.x,g.y,g.z),u(T,S,R);let L=1;for(let[O,B]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]]){let H=Math.round(S)+O,z=Math.round(R)+B;if(ci.includes(on(i,H,z))){let J=Math.hypot(Math.max(0,Math.abs(S-H)-.5),Math.max(0,Math.abs(R-z)-.5));L=Math.min(L,.66+.34*kr(-.1,.75,J))}}p.push(h.r*L,h.g*L,h.b*L),x.push(S*(T==="."?.9:.5)+(ey.includes(T)?.5:0),R*(T==="."?.9:.5),tf[T][3])};for(let S=0;S<t;S++)for(let R=0;R<e;R++){let T=on(i,R,S);if(T!==" "){if(ci.includes(T)){let C=0;for(let N=-1;N<2;N++)for(let L=-1;L<2;L++)!ci.includes(on(i,R+N,S+L))&&on(i,R+N,S+L)!==" "&&(C=1);if(!C)continue}for(let C=0;C<d;C++)for(let N=0;N<d;N++){let L=R-.5+N/d,O=S-.5+C/d,B=1/d,H=[[L,O],[L,O+B],[L+B,O+B],[L+B,O]];for(let z of(N+C)%2?[[0,1,2],[0,2,3]]:[[0,1,3],[3,1,2]]){let J=l((H[z[0]][0]+H[z[1]][0]+H[z[2]][0])/3,(H[z[0]][1]+H[z[1]][1]+H[z[2]][1])/3);if(!(J===" "||!tf[J]))for(let X of z)w(H[X][0],H[X][1],J,0)}}}}let b=new Mt.BufferGeometry;for(let[S,R]of[["position",f],["color",p],["normal",m],["tx",x]])b.setAttribute(S,new Mt.Float32BufferAttribute(R,3));let _=new Mt.Mesh(b,Gs);return _.receiveShadow=!0,_.extra=JT(i,a,v),_}function JT(i,t,e){jd(5);let n=[],s=[];i.map.forEach((o,l)=>[...o].forEach((c,h)=>{let u=c==="."||c===","||c==="c"||c===":"?1:0;for(let d=0;d<u;d++){let f=h+de()-.5,p=l+de()-.5,x=e(f,p),m=.65+de()*.7,g=de()*6;x==="."&&ps(f*.6,p*.6,12)>.6?n.push([f,p,m,g]):(x===","||x==="c"||x===":")&&de()<.35&&s.push([f,p,m,g])}}));let r=[],a=(o,l,c)=>{if(!l.length)return;let h=gt(o).geometry,u=new Mt.InstancedMesh(h,Gs,l.length),d=new Mt.Matrix4,f=new Mt.Quaternion,p=new Mt.Vector3(0,1,0),x=new Mt.Color;l.forEach(([m,g,y,M],v)=>{u.setMatrixAt(v,d.compose(new Mt.Vector3(m,t(m,g)-.005,g),f.setFromAxisAngle(p,M),new Mt.Vector3(y,y,y))),u.setColorAt(v,x.setScalar(c+de()*(1.15-c)))}),u.receiveShadow=!0,u.frustumCulled=!1,u.raycast=()=>{},r.push(u)};return a(o=>{o.of(zt.plain);for(let l=0;l<6;l++){let c=l*1.05,h=.05+.02*(l%3),u=Math.cos(c)*h,d=Math.sin(c)*h,f=.1+.05*(l%3),p=(...y)=>new Mt.Vector3(...y),x=p(-Math.sin(c)*.016,0,Math.cos(c)*.016),m=p(u*2.1,f,d*2.1),g=p(u,0,d);o.tri(g.clone().add(x),g.clone().sub(x),m,"#6f7c40",0,{k:[.62,.62,1.1]}),o.tri(g.clone().sub(x),g.clone().add(x),m,"#6f7c40",0,{k:[.62,.62,1.1]})}},n,.8),a(o=>o.ball(.065,"#8f8a83",{sy:.55,w:.1}).ball(.04,"#77706a",{x:.1,z:.03,sy:.6}),s,.75),r}function iy(i,t,e){let n=[];i.map.forEach((M,v)=>[...M].forEach((w,b)=>w===t&&n.push([b,v])));let s=t==="~"&&i.sea;if(s)for(let M=-16;M<i.map.length+16;M++)for(let v=-16;v<i.map[0].length+16;v++)(!i.map[M]?.[v]||i.map[M][v]===" ")&&n.push([v,M]);if(!n.length)return null;let r=new Set(n.map(([M,v])=>M+","+v));if(t!=="L")for(let[M,v]of[...n])for(let w=-1;w<2;w++)for(let b=-1;b<2;b++){let _=M+w+","+(v+b),S=on(i,M+w,v+b);!r.has(_)&&S!==" "&&(r.add(_),n.push([M+w,v+b]))}let a=(M,v)=>{let w=9;for(let b=-2;b<3;b++)for(let _=-2;_<3;_++){let S=Math.round(M)+b,R=Math.round(v)+_,T=on(i,S,R);T!==t&&!(T===" "&&s)&&(w=Math.min(w,Math.hypot(Math.max(0,Math.abs(M-S)-.5),Math.max(0,Math.abs(v-R)-.5))))}return w},o=new Map,l=(M,v)=>{let w=Math.round(M*2)*999+Math.round(v*2);return o.has(w)||o.set(w,1-kr(0,t==="L"?.9:1.7,a(M,v))),o.get(w)},c=[],h=[],u=[],d=[];for(let[M,v]of n)for(let[w,b]of[[-.5,-.5],[0,-.5],[-.5,0],[0,0]])for(let[_,S]of[[0,0],[0,.5],[.5,0],[.5,0],[0,.5],[.5,.5]]){let R=M+w+_,T=v+b+S;c.push(R,0,T),h.push(1,1,1),d.push(0,1,0),u.push(l(R,T),0,0)}let f=new Mt.BufferGeometry;for(let[M,v]of[["position",c],["color",h],["normal",d],["tx",u]])f.setAttribute(M,new Mt.Float32BufferAttribute(v,3));let p=t==="L",x=new Mt.Mesh(f,p?jT():KT($i(i.water||"#2b4250").clone().multiplyScalar(.95),$i(i.water2||"#4f6f78").clone().multiplyScalar(i.water?.6:.8)));x.position.y=p?-.07:-.2,x.frustumCulled=!1,x.receiveShadow=!p;let m=f.attributes.position,g=f.attributes.normal,y=-1;return x.tick=M=>{if(Gm.value=M,p)return;let v=Math.floor(M*20);if(v!==y){y=v;for(let w=0;w<m.count;w++){let b=m.getX(w),_=m.getZ(w),S=b*.9+M*.9,R=_*1.3-M*.7,T=(b+_)*.6+M*.5,C=1-.8*(M*0+f.attributes.tx.getX(w));m.setY(w,(Math.sin(S)+Math.sin(R)+Math.sin(T))*.045*C);let N=(Math.cos(S)*.9+Math.cos(T)*.6)*.14*C,L=(Math.cos(R)*1.3+Math.cos(T)*.6)*.14*C,O=Math.hypot(N,1,L);g.setXYZ(w,-N/O,1/O,-L/O)}m.needsUpdate=g.needsUpdate=!0}},p&&n.forEach(([M,v])=>{on(i,M,v)==="L"&&(M*3+v*5)%11===0&&e(new Mt.Vector3(M,.7,v),"#ff6a1e",9,7,.5)}),x}function tE(i,t,e,n,s){let r=[1,2,4,8].filter(d=>e&d).length,a=[[1,0,-1],[2,1,0],[4,0,1],[8,-1,0]].filter(d=>e&d[0]),o=(e&5)===5,l=(e&10)===10,c=t==="W"?QT:zr,h=(d,f,p,x,m)=>{i.at(d,0,f,x?Math.PI/2:0);let g=x?-f:d,y=(M,v,w,b,_)=>i.box(M,v,w,b,_);if(t==="W"){if(i.of(zt.brick),y(p,.42,c*2+.07,"#8a847b",{}),i.of(zt.plaster),m){let M=(p-.52)/2;for(let v of[-1,1])y(M,n-.42,c*2-.05,"#cdbb95",{x:v*(p/2-M/2),y:.42});y(.52,.34,c*2-.05,"#cdbb95",{y:.42}),y(.52,n-1.42,c*2-.05,"#cdbb95",{y:1.42}),i.of(zt.wood);for(let v of[-1,1])y(.06,.74,c*2+.04,"#5f4128",{x:v*.27,y:.72});for(let v of[.7,1.42])y(.66,.06,c*2+.09,"#5f4128",{y:v});y(.5,.66,.03,"#e9b765",{y:.76,top:"#e9b765"}),i.of(zt.plain);for(let v of[-.125,0,.125])y(.016,.66,.06,"#3b352c",{x:v,y:.76});for(let v of[.92,1.08,1.24])y(.5,.016,.06,"#3b352c",{y:v})}else y(p,n-.42,c*2-.05,"#cdbb95",{y:.42});i.of(zt.wood),y(p,.1,c*2+.03,"#63452b",{y:.4}),y(p,.13,c*2+.05,"#63452b",{y:n-.12})}else{let M=t==="D"?"#5d5650":"#8b857c",v=t==="D"?"#6f675f":"#9c958b";i.of(zt.brick),y(p,n,c*2,M,{}),i.of(zt.stone),y(p,.16,c*2+.09,v,{}),y(p,.11,c*2+.1,v,{y:n-.02})}i.at()};if(o&&!(e&10))h(0,0,1,1,s);else if(l&&!(e&5))h(0,0,1,0,s);else for(let[,d,f]of a)h(d*.25,f*.25,.5,f!==0);let u=o&&!(e&10)||l&&!(e&5);if(t==="W")i.of(zt.wood),(!u||s===0)&&i.box(.2,n+.05,.2,"#5b3e26",{x:u&&l?.5:0,z:u&&o?.5:0});else if(!u){let d=t==="D"?"#665e57":"#948d84";i.of(zt.brick).box(zr*2+.1,n+.02,zr*2+.1,d).of(zt.stone).box(zr*2+.22,.14,zr*2+.22,d,{y:n+.02}).box(zr*2+.18,.2,zr*2+.18,d)}i.of()}function sy(i,t=new Set){let e=[],n=i.wallH||2.1;for(let r of"#WD"){let a=new Map;i.map.forEach((o,l)=>[...o].forEach((c,h)=>{if(c!==r)return;let u=0;for(let g=-1;g<2;g++)for(let y=-1;y<2;y++){let M=on(i,h+g,l+y);!ci.includes(M)&&M!==" "&&(u=1)}if(!u)return;let d=(g,y)=>{let M=on(i,h+g,l+y);if(!ci.includes(M))return 0;for(let v=-1;v<2;v++)for(let w=-1;w<2;w++){let b=on(i,h+g+v,l+y+w);if(!ci.includes(b)&&b!==" ")return 1}return 0},f=(d(0,-1)?1:0)|(d(1,0)?2:0)|(d(0,1)?4:0)|(d(-1,0)?8:0);for(let[g,y,M]of[[1,0,-1],[2,1,0],[4,0,1],[8,-1,0]])if(f&g){let v=[[M,y],[-M,-y]].map(([w,b])=>ci.includes(on(i,h+w,l+b))&&ci.includes(on(i,h+y+w,l+M+b)));v[0]&&v[1]&&(f&=~g)}(f===1||f===4)&&(f=5),(f===2||f===8)&&(f=10),f||(f=10);let p=f===5||f===10,x=r==="W"&&p&&!i.nowin&&(h*3+l*5)%4===1&&!t.has(h+","+l)?1:0,m=f+"|"+(r==="W"&&p?x?1:(h+l)%2?0:2:2);a.has(m)||a.set(m,[]),a.get(m).push([h,l])}));for(let[o,l]of a){let[c,h]=o.split("|").map(Number);e.push(eE(gt(u=>tE(u,r,c,n,h===1?1:h===0?0:null)).geometry,l,r))}}let s=nE(i,n);return s&&e.push(s),e}function eE(i,t,e){let n=new Mt.InstancedMesh(i,Gs,t.length),s=new Mt.Matrix4,r=new Mt.Quaternion,a=new Mt.Color;return n.castShadow=n.receiveShadow=!0,n.frustumCulled=!1,n.L=t.map(([o,l])=>({x:o,y:l,h:1})),n.put=o=>{let l=n.L[o];n.setMatrixAt(o,s.compose(new Mt.Vector3(l.x,0,l.y),r,new Mt.Vector3(1,l.h,1)))},n.done=()=>n.instanceMatrix.needsUpdate=!0,n.L.forEach((o,l)=>{n.put(l),n.setColorAt(l,a.setScalar(.93+Mo(o.x,o.y,2)*.12))}),n}function nE(i,t){let e=[],n=new Map;if(i.map.forEach((_,S)=>[..._].forEach((R,T)=>R==="R"&&(n.set(T+","+S,e.length),e.push({x:T,y:S,h:1})))),!e.length)return null;let s=2,r=(_,S)=>{let R=on(i,_,S);return R==="R"||R===" "||_<0||S<0||ci.includes(R)},a=(_,S)=>{let R=2;for(let T=-2;T<3;T++)for(let C=-2;C<3;C++){let N=Math.round(_)+T,L=Math.round(S)+C;!r(N,L)&&!(i.sea&&!i.map[L])&&(R=Math.min(R,Math.hypot(Math.max(0,Math.abs(_-N)-.5),Math.max(0,Math.abs(S-L)-.5))))}return R},o=(_,S)=>{let R=a(_,S),T=ps(_*.8,S*.8,21),C=ps(_*2.3,S*2.3,22);if(R<=.001)return[-.05,_,S];let N=R+(C-.5)*.28;return[t*(.56*kr(-.02,.3,N)+.44*kr(.34,.85,N))*(.8+.42*T)+(C-.5)*.3*kr(.5,1.2,R),_+(ps(_*3,S*3,23)-.5)*.2,S+(ps(_*3,S*3,24)-.5)*.2]},l=new Map,c=[],h=[],u=[],d=[],f=[],p=[],x=$i("#564c44").clone(),m=$i("#7d7264").clone(),g=$i("#5a6338").clone(),y=new Mt.Color,M=(_,S,R)=>{let T=Math.round(_*8)+","+Math.round(S*8);if(l.has(T)){let B=l.get(T);return d[B].includes(R)||d[B].push(R),B}let[C,N,L]=o(_,S),O=c.length/3;return l.set(T,O),c.push(N,C,L),f.push(C),d.push([R]),y.copy(x).lerp(m,ef(C/t*.8+(ps(_*1.5,S*1.5,25)-.5)*.7)),i.sea&&!i.ashy&&C>t*.72&&y.lerp(g,.65*kr(.4,.62,ps(_*.9,S*.9,26))),i.ashy&&y.multiplyScalar(.72),y.multiplyScalar(.7+.3*kr(0,.6,C)),h.push(y.r,y.g,y.b),u.push(N*.55+C*.12,L*.55+C*.55,zt.rock),O};e.forEach((_,S)=>{for(let R=0;R<s;R++)for(let T=0;T<s;T++){let C=_.x-.5+T/s,N=_.y-.5+R/s,L=1/s,O=M(C,N,S),B=M(C,N+L,S),H=M(C+L,N+L,S),z=M(C+L,N,S);(T+R)%2?p.push(O,B,H,O,H,z):p.push(O,B,z,z,B,H)}});let v=new Mt.BufferGeometry;v.setAttribute("position",new Mt.Float32BufferAttribute(c,3)),v.setAttribute("color",new Mt.Float32BufferAttribute(h,3)),v.setAttribute("tx",new Mt.Float32BufferAttribute(u,3)),v.setIndex(p),v.computeVertexNormals();let w=new Mt.Mesh(v,$T);w.castShadow=w.receiveShadow=!0,w.frustumCulled=!1,w.L=e,w.put=()=>{};let b=v.attributes.position;return w.done=()=>{for(let _=0;_<f.length;_++){let S=1;for(let R of d[_])S=Math.min(S,e[R].h);b.setY(_,f[_]*S)}b.needsUpdate=!0},w}var $T,Mo,ps,ef,kr,ey,ci,tf,on,ZT,Gm,KT,jT,QT,zr,ry=Ni(()=>{jc();Nm();$T=mo(new Mt.MeshLambertMaterial({vertexColors:!0,flatShading:!0}),"ewflat",Zd),Mo=(i,t,e=0)=>{let n=Math.imul(i+911,374761393)+Math.imul(t+477,668265263)+e*1013|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967295},ps=(i,t,e=0)=>{let n=Math.floor(i),s=Math.floor(t),r=i-n,a=t-s,o=r*r*(3-2*r),l=a*a*(3-2*a);return(Mo(n,s,e)*(1-o)+Mo(n+1,s,e)*o)*(1-l)+(Mo(n,s+1,e)*(1-o)+Mo(n+1,s+1,e)*o)*l},ef=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),kr=(i,t,e)=>(e=ef((e-i)/(t-i)),e*e*(3-2*e)),ey="_sdf",ci="#WD",tf={".":["#5a6a33","#69753c","#4a5a2b",zt.grass],",":["#b09c70","#bfab7e","#9a875d",zt.sand],":":["#7d6a4a","#8c7856","#69583c",zt.dirt],_:["#7d5c3c","#86653f","#6f5033",zt.board],s:["#85807a","#918b84","#78736d",zt.flag],c:["#665a50","#74685d","#564b43",zt.dirt],d:["#554d47","#60574f","#4a433e",zt.flag],g:["#6a5238","#7a6042","#57432d",zt.dirt],"~":["#b39c6a","#a08a5c","#8c7850",zt.sand],L:["#2b201d","#3a2822","#241a18",zt.rock],R:["#5c5149","#685c53","#4e443d",zt.dirt],f:["#85807a","#918b84","#78736d",zt.flag]},on=(i,t,e)=>i.map[e]?.[t]??" ",ZT=(i,t,e,n)=>{if(!ci.includes(n))return n;let s=Math.round(t),r=Math.round(e),a=t>s?1:-1,o=e>r?1:-1,l=Math.abs(t-s)>Math.abs(e-r);for(let[c,h]of l?[[a,0],[0,o],[a,o]]:[[0,o],[a,0],[a,o]]){let u=on(i,s+c,r+h);if(!ci.includes(u)&&u!==" "&&u!=="~")return u}for(let[c,h]of[[-a,0],[0,-o]]){let u=on(i,s+c,r+h);if(!ci.includes(u)&&u!==" "&&u!=="~")return u}return" "};Gm={value:0},KT=(i,t)=>mo(new Mt.MeshLambertMaterial({vertexColors:!0,transparent:!0}),"ewwater",{u:{uTime:Gm,uA:{value:i},uB:{value:t}},pars:`uniform float uTime;uniform vec3 uA,uB;
`,fs:"float w1=texture(uT,vec3(vWp.xz*.21+vec2(uTime*.018,uTime*.011),15.)).r,w2=texture(uT,vec3(vWp.zx*.34-vec2(uTime*.021,uTime*.008),15.)).r,w=w1*.62+w2*.5;float f=vTx.x;vec3 k=mix(uA,uB,smoothstep(.22,.62,w)*.75+f*.35);k+=vec3(.20,.24,.25)*step(.66,w)*.5;float fo=smoothstep(.80,1.05,f+w*.42-.06+.09*sin(uTime*.9+vWp.x*.7+vWp.z*.5));k=mix(k,vec3(.52,.57,.56),step(.5,fo)*.45);diffuseColor=vec4(k,1.-.32*f*f+fo*.2);"}),jT=()=>mo(new Mt.MeshBasicMaterial({vertexColors:!0}),"ewlava",{u:{uTime:Gm},pars:`uniform float uTime;
`,fs:"vec2 q=vWp.xz*.30;q+=(texture(uT,vec3(q*.6+uTime*.006,15.)).r-.5)*.22;float c=texture(uT,vec3(q+vec2(uTime*.010,uTime*.004),16.)).r*1.0,n=texture(uT,vec3(q*.5-uTime*.012,15.)).r;float h=1.-smoothstep(.02,.40,c);h=clamp(h*.62+n*.42-.02+vTx.x*.12,0.,1.);vec3 k=mix(vec3(.05,.014,.008),vec3(.72,.075,.006),smoothstep(.0,.42,h));k=mix(k,vec3(1.,.36,.03),smoothstep(.36,.75,h));k=mix(k,vec3(1.15,.82,.30),smoothstep(.74,1.,h));diffuseColor=vec4(k*(.94+.06*sin(uTime*1.7+vWp.x)),1.);"});QT=.13,zr=.19});function hy(i,t,e,n,s,r){af(),So=t,bo=e,qm=n,$m=r?1:0,sf=`crown-k7/v1/${rE("crown:"+i)}/`,"BroadcastChannel"in window&&(Vr=new BroadcastChannel(sf),Vr.onmessage=a=>ly(a.data,!1)),s||(Xs=iE.map(a=>new Xm(a,sf,ly,()=>Ai(!0)))),Ai(!0)}function af(){Xs.forEach(i=>i.kill()),Xs=[],Vr&&Vr.close(),Vr=null,bo=null,rf={},Zm={}}var iE,cy,sE,Ym,nf,Wm,rE,Xm,$m,Xs,Vr,sf,So,bo,rf,Hm,ay,oy,Zm,qm,ly,Ai,uy,dy,of,Jm,fy=Ni(()=>{iE=["wss://broker.hivemq.com:8884/mqtt","wss://broker.emqx.io:8084/mqtt"],cy=new TextEncoder,sE=new TextDecoder,Ym=Math.random().toString(36).slice(2,10),nf=i=>{let t=cy.encode(i);return[t.length>>8,t.length&255,...t]},Wm=(i,t)=>{let e=[],n=t.length;do{let s=n%128;n=Math.floor(n/128),e.push(n?s|128:s)}while(n);return new Uint8Array([i,...e,...t])},rE=i=>{let t=3735928559,e=1103547991;for(let n of i){let s=n.charCodeAt(0);t=Math.imul(t^s,2654435761),e=Math.imul(e^s,1597334677)}return(t>>>0).toString(36)+(e>>>0).toString(36)},Xm=class{constructor(t,e,n,s){Object.assign(this,{url:t,base:e,on:n,up:s,wait:1e3}),this.open()}open(){if(clearTimeout(this.t),this.dead)return;this.ready=!1,this.buf=new Uint8Array(0),this.rx=Date.now();let t;try{t=this.ws=new WebSocket(this.url,"mqtt")}catch{return this.again()}t.binaryType="arraybuffer",t.onopen=()=>t.send(Wm(16,[...nf("MQTT"),4,2,0,40,...nf("cr"+Ym+Math.random().toString(36).slice(2,6))])),t.onmessage=e=>{t===this.ws&&this.read(new Uint8Array(e.data))},t.onclose=()=>{t===this.ws&&(this.ready=!1,this.again())}}again(){this.dead||(clearTimeout(this.t),this.t=setTimeout(()=>this.open(),this.wait),this.wait=Math.min(this.wait*1.7,1e4))}restart(){let t=this.ws;this.ws=null;try{t&&t.close()}catch{}this.wait=1e3,this.open()}kill(){this.dead=!0,clearTimeout(this.t);let t=this.ws;this.ws=null;try{t&&t.close()}catch{}}send(t){this.ws&&this.ws.readyState===1&&this.ws.send(t)}read(t){this.rx=Date.now();let e=new Uint8Array(this.buf.length+t.length);e.set(this.buf),e.set(t,this.buf.length);let n=0;for(;;){let s=n+1,r=0,a=1,o=!0;for(;o;){if(s>=e.length){this.buf=e.slice(n);return}r+=(e[s]&127)*a,a*=128,o=e[s++]>127}if(s+r>e.length){this.buf=e.slice(n);return}this.handle(e[n],e.subarray(s,s+r)),n=s+r}}handle(t,e){let n=t>>4;if(n===2){if(e[1])return this.ws.close();this.send(Wm(130,[0,1,...nf(this.base+"+"),0]))}else if(n===9)this.ready=this.acked=!0,this.wait=1e3,this.up();else if(n===3){let s=e[0]*256+e[1],r;try{r=JSON.parse(sE.decode(e.subarray(2+s)))}catch{return}r&&typeof r=="object"&&this.on(r,!!(t&1))}}},$m=0,Xs=[],Vr=null,sf="",So="",bo=null,rf={},Hm=0,ay=0,Zm={},qm=null,ly=(i,t)=>{if(i.id===Ym||!i.r)return;let e=i.r+i.id;if(i.n>(rf[e]||0)){if(!rf[e]&&!t&&setTimeout(()=>Ai(),40+Math.random()*160),rf[e]=i.n,t&&i.r===So)return qm.own(i);i.r!==So&&(!t||Math.abs(Date.now()-i.n)<8e3)&&(Zm[i.r]=Date.now()),qm.msg(i,i.r===So,!t)}},Ai=i=>{if(!bo||$m)return;let t=Date.now()-ay;if(clearTimeout(oy),!i&&t<80){oy=setTimeout(()=>Ai(!0),80-t);return}ay=Date.now(),Hm=Math.max(Date.now(),Hm+1);let e={id:Ym,n:Hm,r:So,...bo()};if(Vr&&Vr.postMessage(e),Xs.length){let n=Wm(49,[...nf(sf+So),...cy.encode(JSON.stringify(e))]);Xs.forEach(s=>s.ready&&s.send(n))}};uy=()=>{$m=0,Ai(!0)},dy=()=>Xs.some(i=>i.ready&&i.acked),of=i=>Date.now()-(Zm[i]||0)<2e4;setInterval(()=>{bo&&(Xs.forEach(i=>{i.ready&&Date.now()-i.rx>16e3&&i.restart()}),Ai(!0))},3e3);Jm=()=>{document.hidden||!bo||(Xs.forEach(i=>{(!i.ready||Date.now()-i.rx>8e3)&&i.restart()}),Ai(!0))};document.addEventListener("visibilitychange",Jm);addEventListener("online",Jm);addEventListener("pageshow",Jm)});var s0={};L0(s0,{at:()=>lE,buses:()=>dE,music:()=>n0,musicOff:()=>hf,mute:()=>e0,muted:()=>cf,noise:()=>ye,offline:()=>cE,score:()=>uE,sfx:()=>hE,start:()=>oE,tone:()=>oe,tune:()=>i0});function e0(i){Qm=i,localStorage.setItem("ew_mute",i?1:0),Zi&&(Zi.gain.value=i?0:.9)}function n0(i){t0=!i,localStorage.setItem("ew_music",i?1:0),hi&&(hi.gain.value=i?.34:0)}function oE(){if(be){be.resume();return}let i=window.AudioContext||window.webkitAudioContext;i&&(be=new i,gy())}function gy(){Zi=be.createGain(),Zi.gain.value=Qm?0:.9;let i=be.createDynamicsCompressor();Zi.connect(i),i.connect(be.destination),jm=be.createBuffer(1,be.sampleRate*2,be.sampleRate);let t=jm.getChannelData(0);for(let s=0;s<t.length;s++)t[s]=Math.random()*2-1;let e=be.createBuffer(2,be.sampleRate*1.8,be.sampleRate);for(let s=0;s<2;s++){let r=e.getChannelData(s);for(let a=0;a<r.length;a++)r[a]=(Math.random()*2-1)*Math.pow(1-a/r.length,3)}wo=be.createConvolver(),wo.buffer=e;let n=be.createGain();n.gain.value=.35,wo.connect(n),n.connect(Zi),hi=be.createGain(),hi.gain.value=t0?0:.34,hi.connect(Zi),hi.connect(wo),be.resume()}function cE(i){return be=new OfflineAudioContext(2,i*48e3,48e3),gy(),be}function oe(i,{to:t,type:e="triangle",g:n=.2,a:s=.005,d:r=.25,t:a=0,w:o=.4,bus:l}={}){if(!be)return;let c=be.currentTime+a+lf,h=be.createOscillator(),u=be.createGain();h.type=e,h.frequency.setValueAtTime(i,c),t&&h.frequency.exponentialRampToValueAtTime(t,c+s+r),xy(u,c,s,n,r),h.connect(u),u.connect(l||Zi),o&&!l&&u.connect(wo),h.start(c),h.stop(c+s+r+.05)}function ye(i,{to:t,type:e="bandpass",q:n=1,g:s=.3,a:r=.004,d:a=.12,t:o=0,w:l=.4}={}){if(!be)return;let c=be.currentTime+o+lf,h=be.createBufferSource(),u=be.createBiquadFilter(),d=be.createGain();h.buffer=jm,h.loop=!0,u.type=e,u.frequency.setValueAtTime(i,c),t&&u.frequency.exponentialRampToValueAtTime(t,c+r+a),u.Q.value=n,xy(d,c,r,s,a),h.connect(u),u.connect(d),d.connect(Zi),l&&d.connect(wo),h.start(c,Math.random()),h.stop(c+r+a+.05)}function yy(i,t,e,n){let s=t[e%t.length],r=i.root;s.forEach((o,l)=>{if(o===".")return;let c=Km(r+12+ +o);oe(c,{g:.2,d:.55,t:n+l*i.b,bus:hi}),oe(c*2,{type:"sine",g:.05,d:.3,t:n+l*i.b,bus:hi}),e%(2*t.length)>=t.length&&oe(c*1.5,{type:"sine",g:.05,a:.05,d:.5,t:n+l*i.b,bus:hi})});let a=i.bass[e%i.bass.length];[0,4].forEach(o=>oe(Km(r-12+a),{type:"triangle",g:.28,a:.02,d:i.b*3,t:n+o*i.b,bus:hi})),[0,7].forEach(o=>oe(Km(r+a+o),{type:"sawtooth",g:.018,a:i.b*2,d:i.b*6,t:n,bus:hi}))}function uE(i,t,e,n=0){let s=_y[i],r=s.lead.split("|").map(a=>a.trim().split(/\s+/));for(let a=n,o=t;o+s.b*4<e;a++,o+=s.b*8)yy(s,r,a,o)}function i0(i){if(my===i)return;my=i,clearInterval(py);let t=_y[i];if(!t||!be)return;let e=t.lead.split("|").map(a=>a.trim().split(/\s+/)),n=0,s=0,r=be.currentTime+.4;py=setInterval(()=>{for(;r<be.currentTime+.6;)yy(t,e,n,r-be.currentTime),n++,r+=t.b*8},200)}var be,Zi,wo,hi,jm,Qm,t0,cf,hf,xy,lf,lE,hE,_y,Km,dE,py,my,vy=Ni(()=>{Qm=localStorage.getItem("ew_mute")==="1",t0=localStorage.getItem("ew_music")==="0",cf=()=>Qm,hf=()=>t0;xy=(i,t,e,n,s)=>{i.gain.setValueAtTime(1e-4,t),i.gain.exponentialRampToValueAtTime(n,t+e),i.gain.exponentialRampToValueAtTime(1e-4,t+e+s)},lf=0,lE=(i,t)=>{lf=i,t(),lf=0};hE={boom(){ye(200,{g:.8,d:.35,w:1}),oe(90,{to:34,type:"sine",g:.7,d:.45})},charge(){ye(300,{to:1500,g:.45,a:1.1,d:.15,w:.8})},swing(){ye(260,{to:900,g:.5,a:.5,d:.3,w:.6})},wind(){ye(420,{to:240,q:.6,g:.25,a:1.6,d:3,w:.6})},dig(){ye(480,{g:.4,d:.14}),ye(1500,{g:.15,d:.1,t:.08})},tick(){ye(1800,{q:4,g:.12,d:.02,w:.1})},step(i){ye(i?900:320,{g:.05,d:.04,w:.1})},chop(){ye(620,{q:1.5,g:.5,d:.07}),oe(150,{to:80,g:.3,d:.08})},mine(){oe(1900+Math.random()*300,{g:.12,d:.16,w:.8}),oe(3100,{g:.05,d:.09}),ye(2600,{g:.25,d:.03})},smith(){oe(1240,{g:.2,d:.5,w:1}),oe(2790,{g:.09,d:.35,w:1}),ye(3e3,{g:.3,d:.03})},light(){for(let i=0;i<3;i++)ye(3400,{q:2,g:.2,d:.03,t:i*.13});ye(500,{to:1400,g:.35,a:.15,d:.5,t:.42})},whoosh(){ye(400,{to:1900,g:.3,a:.1,d:.3})},out(){ye(1500,{to:300,g:.3,a:.02,d:.45})},splash(){ye(900,{to:2600,g:.3,d:.25}),oe(500,{to:900,g:.06,d:.12,t:.1})},sizzle(){ye(5200,{q:.6,g:.14,a:.1,d:1})},pick(){oe(520,{to:780,g:.1,d:.07,w:.1})},drop(){oe(420,{to:240,g:.1,d:.09,w:.1})},bad(){oe(170,{type:"square",g:.07,d:.13}),oe(130,{type:"square",g:.07,d:.2,t:.13})},open(){ye(420,{g:.45,d:.12}),oe(96,{to:70,type:"sawtooth",g:.1,a:.15,d:.9,t:.1,w:.9}),ye(230,{q:3,g:.25,a:.3,d:.8,t:.1})},good(){[523,659,784].forEach((i,t)=>oe(i,{g:.13,d:.35,t:t*.09}))},level(){[392,523,659,784,659,784,1047].forEach((t,e)=>{oe(t,{type:"square",g:.055,d:.2,t:e*.115}),oe(t/2,{g:.12,d:.25,t:e*.115})});for(let t=0;t<4;t++)ye(1800+t*700,{q:.7,g:.14,d:.5,t:.5+t*.22})},quest(){[[0,392],[.18,392],[.36,523],[.72,494],[.9,523],[1.08,659],[1.5,784],[1.5,523],[1.5,659]].forEach(([t,e])=>{oe(e,{type:"square",g:.05,d:t>1.4?1.4:.25,t}),oe(e*.5,{g:.14,d:t>1.4?1.6:.3,t}),oe(e*1.004,{type:"sawtooth",g:.03,d:t>1.4?1.4:.25,t})})},hit(){ye(800,{g:.45,d:.07}),oe(190,{to:90,type:"square",g:.12,d:.1})},miss(){ye(1600,{g:.16,d:.06})},bow(){oe(330,{to:170,type:"sawtooth",g:.09,d:.08}),ye(2400,{to:900,g:.2,a:.01,d:.18})},cast(i=1){oe(440*i,{to:1320*i,type:"sine",g:.15,a:.12,d:.3,w:1}),ye(1400,{to:3600,g:.12,a:.15,d:.3,w:1})},page(){ye(4200,{q:.6,g:.1,a:.03,d:.12,w:.1})},roar(){ye(260,{to:120,q:1.2,g:1,a:.25,d:1.5,w:1}),oe(92,{to:48,type:"sawtooth",g:.4,a:.2,d:1.5,w:1}),oe(139,{to:61,type:"sawtooth",g:.25,a:.25,d:1.3,w:1})},fire(){ye(700,{to:260,q:.5,g:.9,a:.1,d:1.2,w:.8})},stomp(){oe(70,{to:30,type:"sine",g:.9,d:.5}),ye(160,{g:.8,d:.25,w:1})},zap(){oe(1500,{to:220,type:"sawtooth",g:.14,d:.35,w:.8}),ye(4200,{to:900,g:.25,d:.25})},rock(){ye(300,{g:.7,d:.25,w:1}),oe(110,{to:50,g:.4,d:.3})},ward(i=0){oe([523,392,294][i],{type:"sine",g:.16,a:.02,d:.5,w:1}),oe([784,587,440][i],{type:"sine",g:.09,a:.02,d:.5,w:1})},hurt(){oe(260,{to:130,type:"square",g:.1,d:.15}),ye(500,{g:.3,d:.08})},glass(){oe(2093,{g:.14,d:1,w:.9}),oe(3330,{g:.06,d:.7,w:.9})},heal(){oe(392,{to:784,type:"sine",g:.12,a:.1,d:.4,w:1})},crow(){[[720,980,.12],[980,1180,.14],[1180,760,.45]].reduce((i,[t,e,n])=>(oe(t,{to:e,type:"sawtooth",g:.05,d:n,t:i}),i+n),0)}},_y={isle:{b:.34,root:50,lead:"0 . 4 7 9 . 7 4 | 2 . 5 9 7 . 4 . | 0 . 4 7 12 . 11 9 | 7 . 5 4 2 . . . | 9 . 7 9 12 . 9 7 | 5 . 4 5 9 . 7 . | 4 . 2 4 7 . 4 2 | 0 . -3 . 0 . . .",bass:[0,2,0,-5,5,2,-3,0]},harbour:{b:.3,root:45,lead:"0 . 3 5 7 . 5 3 | 7 . 10 12 10 . 7 . | 5 . 3 5 8 . 7 5 | 3 . 2 . 0 . . . | 12 . 10 7 10 . 7 5 | 3 . 5 7 5 . 3 . | 0 . 3 2 0 . -2 . | 0 . . . . . . .",bass:[0,3,5,-5,0,3,-2,0]},lair:{b:.24,root:40,lead:"0 . 0 3 . 0 6 5 | 0 . 0 3 . 1 . . | 0 . 0 3 . 0 8 7 | 6 . 5 . 3 . 1 . ",bass:[0,0,1,-2]},deep:{b:.36,root:43,lead:"0 . . 1 4 . . . | 5 . 4 . 1 . . . | 0 . . 1 7 . 5 . | 4 . 1 . 0 . . . | 8 . 7 . 5 . 4 . | 5 . . 4 1 . . . | 0 . 4 . 5 . 1 . | 0 . . . . . . .",bass:[0,1,0,-4,1,5,-4,0]},pit:{b:.21,root:38,lead:"0 0 . 1 0 . 4 . | 0 0 . 1 0 . 5 4 | 0 0 . 1 0 . 7 . | 8 . 7 . 5 4 1 . ",bass:[0,0,0,1]}},Km=i=>440*Math.pow(2,(i-69)/12);dE=()=>({mus:hi,out:Zi})});function Ro(i,t=1,e){JSON.stringify(qn(i))!==JSON.stringify(t)&&(st.v[i]=[t,Math.max(Date.now(),(st.v[i]?.[1]||0)+1)],yf=Date.now(),g0(),e||Ey(i))}function g0(){try{localStorage.setItem(m0(),JSON.stringify({v:st.v,at:ut?[Math.round(ut.position.x),Math.round(ut.position.z)]:null,lv:ve?.id}))}catch{}}function r0(i){let t=[];for(let e in i)if(!st.v[e]||i[e][1]>st.v[e][1]){let n=JSON.stringify(qn(e));st.v[e]=i[e],JSON.stringify(i[e][0])!==n&&t.push(e)}t.length&&(g0(),t.forEach(e=>Ey(e,!0)))}function Ey(i,t){i.startsWith("i:")&&Uy(i,t),i.startsWith("x:")&&Io();for(let e of Ci)e.show&&Ay(e),e.sync&&e.sync(e);if(ve&&_0(),ve?.on?.[i]&&qn(i)&&ve.on[i](t),i.startsWith("q:")&&Io(),i==="level"&&t&&ve&&qn("level")!==ve.id){let e=qn("level");if(lh()>2&&(ih[e]?.side||ve.side===e))return Li(ih[e]?.side?"Somebody has gone off to "+ih[e].name.toLowerCase()+".":"Somebody has gone back up without you.","blue");h0(e)}}function C2(i,t){let e=qn("x:"+i)||0;Ro("x:"+i,e+t),gE(i,t),df(e+t)>df(e)&&xE(i,df(e+t))}function gE(i,t){let e=ui(`<div class="xp"><img src="${oh(nh[i][1])}" alt="">${t}</div>`);Jt("#xps")?.append(e),setTimeout(()=>e.remove(),1900)}function xE(i,t){ti.level(),Li(`You have reached level ${t} in ${nh[i][0]}.`,"gold"),ut&&Dy(ut.position),_E(`<img src="${oh(nh[i][1])}" alt=""><span><b>${nh[i][0]} level ${t}</b>${["You feel a little less useless.","Your mother would be proud.","That will come in handy.","Somebody, somewhere, lets off a firework."][t%4]}</span>`)}function _E(i,t=3600){Jt("#toast")?.remove();let e=ui(`<div id="toast">${i}</div>`);Jt("#game").append(e),setTimeout(()=>e.remove(),t)}function Li(i,t=""){let e=Jt("#log");if(!e)return;for(e.append(ui(`<p class="${t}">${i}</p>`));e.children.length>40;)e.firstChild.remove();e.scrollTop=1e6;let n=Jt("#last");n&&(n.textContent=e.lastChild.textContent,n.className="on "+t,clearTimeout(n.t),n.t=setTimeout(()=>n.className="",5200))}function oh(i){if(a0[i])return a0[i];if(!Ri){let c=new Mt.WebGLRenderer({alpha:!0,antialias:!0,preserveDrawingBuffer:!0});c.setSize(96,96);let h=new Mt.Scene,u=new Mt.PerspectiveCamera(30,1,.1,10);u.position.set(.5,.55,1.75),u.lookAt(0,.06,0),h.add(new Mt.HemisphereLight("#fff","#6a5a48",2.2));let d=new Mt.DirectionalLight("#fff2d8",3);d.position.set(-1,2,2),h.add(d),Ri={r:c,s:h,c:u}}let[t,e,n]=i.split("/"),s=gt(c=>(th[t]||th.note)(c,e,n)),r=new Mt.Box3().setFromObject(s),a=r.getSize(new Mt.Vector3),o=r.getCenter(new Mt.Vector3),l=.78/Math.max(a.x,a.y,.3);return s.scale.setScalar(l),s.position.copy(o).multiplyScalar(-l).add(new Mt.Vector3(0,.06,0)),Ri.s.add(s),Ri.r.render(Ri.s,Ri.c),Ri.s.remove(s),s.geometry.dispose(),a0[i]=Ri.r.domElement.toDataURL()}function ME(i){if(!ut||Hr)return;let t=ut.position.x,e=ut.position.z,n=Math.sin(kt.yaw),s=Math.cos(kt.yaw);for(let r of Eo){let a=0;r.L.forEach((o,l)=>{let c=o.x-t,h=o.y-e,u=c*n+h*s,d=Math.abs(c*s-h*n),f=u>.3&&u<7.5&&d<2.6+u*.25?.16:1;Math.abs(o.h-f)>.004&&(o.h+=(f-o.h)*Math.min(1,i*8),r.put(l),a=1)}),a&&r.done()}}function _0(){c0=new Map;for(let i of Ci)if(i.m.visible&&(typeof i.block=="function"?i.block():i.block!==0))for(let[t,e]of i.tiles||[i.at])c0.set(Math.round(t)+","+Math.round(e),i)}function Ry(i,t){let e=Math.round(ut.position.x),n=Math.round(ut.position.z),s=(u,d)=>u+","+d,r=new Map([[s(e,n),null]]),a=[[e,n]],o=null,l=1e9;for(let u=0;u<a.length&&u<4e3;u++){let[d,f]=a[u],p=t?t(d,f):Math.hypot(d-i[0],f-i[1]);if(p<l&&(l=p,o=[d,f],p<=0))break;for(let[x,m]of[[0,1],[0,-1],[1,0],[-1,0],[1,1],[1,-1],[-1,1],[-1,-1]]){let g=d+x,y=f+m,M=s(g,y);r.has(M)||!Ki(g,y)||x&&m&&(!Ki(g,f)||!Ki(d,y))||(r.set(M,[d,f]),a.push([g,y]))}}let c=[],h=o;for(;h;)c.unshift(h),h=r.get(s(...h));return{P:c,d:l}}function To(i,t,e,n){if(Pi||!ut||ut.anim==="dead")return;Ii++;let{P:s,d:r}=Ry([i,t],e&&Cy(e));On=s.slice(1),Ao=e?{ob:e,item:n}:null,e&&r>0&&(Ao=null,Li("You can't reach that.")),On.length?ut.play("run"):Iy()}function Iy(){On=[],(ut.anim==="run"||ut.anim==="walk")&&ut.play("idle");let i=Ao;if(Ao=null,!i)return;let t=i.ob;SE(t.at[0],t.at[1]);let e=i.item;if(e)return wE(e,t);bE(t)}function bE(i){if(i.m.visible)try{i.act?i.act(i):Li(Py(i)||"Nothing interesting happens.")}catch(t){console.error(t)}}function wE(i,t){Ys(null);let e=t.use?.[i]||t.use?.any;e?e(i,t):Li("Nothing interesting happens.")}async function P2(i,t,e,{snd:n,every:s=1.2,off:r}={}){let a=++Ii;ut.play(i),ut.hold(t?vo(...[].concat(t)):null),r&&ut.hold(vo(...[].concat(r)),!0);let o=Date.now(),l=0;for(;Date.now()-o<e*1e3*fE;){if(await l0(40),a!==Ii)return gf(),!1;let c=Math.floor((Date.now()-o)/(s*1e3)+.42);n&&c>l&&(l=c,ti[n]())}return gf(),ut.play("idle"),a===Ii}function hh(i,t,{cls:e="",close:n=!0,onclose:s}={}){qs(),ti.page(),Ii++,On=[];let r=ui(`<div class="modal ${e}"><div class="win" role="dialog" aria-label="${i}"><header><h2>${i}</h2>${n?'<button class="x" aria-label="Close">\xD7</button>':""}</header><div class="in">${t}</div></div></div>`);return r.onclose=s,Jt("#game").append(r),r.onclick=a=>{n&&(a.target===r||a.target.closest(".x"))&&(ti.tick(),qs())},r}function qs(){let i=Jt(".modal");i&&(i.remove(),i.onclose?.())}async function N2(i,t,e){Ii++,On=[],ut&&ut.play("idle");for(let n of t){let[s,r,a]=Array.isArray(n)?n:[i,n];Jt("#talk")?.remove();let o=ui(`<div id="talk"><div class="tk"><b>${s==="me"?st.name||"You":s}</b><p>${r}</p>${a?a.map((c,h)=>`<button data-i="${h}">${c}</button>`).join(""):'<button data-i="0" class="nx">Click here to continue</button>'}</div></div>`);Jt("#game").append(o);let l=await new Promise(c=>{o.onclick=h=>{let u=h.target.closest("button");u?c(+u.dataset.i):a||c(0)}});if(ti.tick(),o.remove(),a)return l}return 0}function y0(i,t,e){kt.scene.add(i),Wr.push({o:i,t0:dn,life:t,f:e})}function Dy(i,t=["#ffd34d","#ff7a4d","#6ad4ff","#b6ff7a"],e=26,n=3.2){let s=[];for(let a=0;a<e;a++){let o=gt(l=>l.box(.07,.07,.07,t[a%t.length]),Hs);o.v=new Mt.Vector3((Math.random()-.5)*n,Math.random()*n+1.4,(Math.random()-.5)*n),s.push(o)}let r=Tn(s);r.position.copy(i),r.position.y+=1.5,y0(r,1.3,(a,o,l)=>a.children.forEach(c=>{c.position.addScaledVector(c.v,l),c.v.y-=6*l,c.scale.setScalar(1-o)}))}function EE(i,t,e,n=.45,s=.15,r=0){return new Promise(a=>{let o=gt(u=>u.ball(s,e,{n:6}).ball(s*.6,"#ffffff",{n:5}),Hs),l=i.clone(),c=t.clone(),h=kt.light(o,e,10,7,.3);y0(o,n,(u,d)=>{u.position.lerpVectors(l,c,d),u.position.y+=Math.sin(d*Math.PI)*r,u.rotation.y+=.3,d>=1&&(h.on=!1,kt.lights=kt.lights.filter(f=>f!==h),a())})})}function Ny(i,t,e){let n=ui(`<div class="splat ${t>0?"":"zero"} ${e||""}">${t}</div>`);Jt("#tags").append(n);let s=(i.position||i).clone?.()||new Mt.Vector3,r=i.splatH||1.3,a=dn;Wr.push({el:n,t0:a,life:.95,f:()=>v0(n,(i.isObject3D?i.getWorldPosition(new Mt.Vector3):s).setY((i.isObject3D?i.getWorldPosition(new Mt.Vector3).y:0)+r))})}function U2(i,t,e=3200){let n=ui(`<div class="over">${t}</div>`);Jt("#tags").append(n),Wr.push({el:n,t0:dn,life:e/1e3,f:()=>v0(n,i.getWorldPosition(new Mt.Vector3).setY(i.getWorldPosition(new Mt.Vector3).y+(i.splatH||1.9)+.35))})}function v0(i,t){uf.copy(t).project(kt.cam);let e=kt.el;i.style.display=uf.z>1?"none":"",i.style.transform=`translate(-50%,-50%) translate(${((uf.x+1)/2*e.clientWidth).toFixed(1)}px,${((1-uf.y)/2*e.clientHeight).toFixed(1)}px)`}function PE(i){let t=i.m||Vm[i.k](...i.a||[]);if(t.position.set(i.at[0]+(i.dx||0),i.y||0,i.at[1]+(i.dz||0)),t.rotation.y=(i.ry||0)*Math.PI/2,i.k==="torch"||IE.includes(i.k)){let n=(i.ry||0)*Math.PI/2,s=[Math.round(i.at[0]-Math.sin(n)),Math.round(i.at[1]-Math.cos(n))],r=x0(...s);if("#WD".includes(r)&&r!==" "){let a=i.k==="torch"?r==="W"?.43:.37:.26;t.position.x-=Math.sin(n)*a,t.position.z-=Math.cos(n)*a,i={...i,hang:s.join()}}}i.s&&t.scale.multiplyScalar(i.s);let e={...i,m:t};if(t.traverse(n=>n.userData.ob=e),kt.scene.add(t),Ci.push(e),i.id&&(p0[i.id]=e),i.fire){t.traverse(s=>s.castShadow=!1);let n=Fm(i.fire.s||1);n.position.set(...i.fire.p||[0,1,0]),n.traverse(s=>s.userData.ob=e),t.add(n),e.flame=n,e.glow=kt.light(n,i.fire.c||"#ff9a3c",i.fire.pow||16,i.fire.d||11),e.burn=s=>{n.visible=s,e.glow.on=s}}return i.init?.(e),i.show&&Ay(e),i.sync&&i.sync(e),e}async function h0(i,t){let e=ih[i];Hr&&!e.passing&&(Wy(null),st.sailing=0,st.safe=!1),Pi=!0,qs(),Jt("#fade").classList.add("on"),await l0(rh?30:420),Ly(kt.scene),kt.fresh(),Eo=[],Ci=[],p0={},Wr.length=0,Jt("#tags").innerHTML="",Jt("#talk")?.remove(),HE(),document.querySelectorAll(".hudb").forEach(r=>r.remove()),On=[],Ao=null,Ii++,ve={...e,id:i},kt.mood(e.mood),e.cam&&Object.assign(kt,e.cam);let n=ny(e);if(n.userData.ground=1,kt.scene.add(n),kt.ground=n,e.sea){let r=q_(e.mood.sky);r.position.set(e.map[0].length/2,-1,e.map.length/2),kt.scene.add(r),kt.scene.fog.color.copy(r.horizon)}n.extra.length&&kt.scene.add(...n.extra);for(let r of"~L"){let a=iy(e,r,(...o)=>kt.light(...o));a&&(kt.scene.add(a),Ci.push({m:a,tick:(o,l)=>a.tick(l),block:0,at:[0,0],fluid:1}))}jd(77),ve.build(),Eo=sy(e,new Set(Ci.filter(r=>r.hang).map(r=>r.hang))),Eo.length&&kt.scene.add(...Eo),ut=yo(Co[st.me]),kt.scene.add(ut),Fn={};for(let r of Xr)if(r!==st.me){let a=Fn[r]=yo(Co[r]);a.visible=!1,kt.scene.add(a);let o=a.tag=ui('<div class="nm"></div>');o.style.display="none",Jt("#tags").append(o)}Un=gt(r=>{for(let a of[.785,-.785])r.at(0,.03,0,a).box(.44,.02,.1,"#ffffff").at()},Hs),Un.visible=!1,Un.material=new Mt.MeshBasicMaterial({color:"#ffe23a",transparent:!0}),kt.scene.add(Un);let s=t||e.start;if(ut.position.set(s[0],0,s[1]),ut.rotation.y=s[2]||0,ut.want=ut.rotation.y,gf(),_0(),!st.solo){let r=Xr.indexOf(st.me),a=Math.round(s[0]),o=Math.round(s[1]),l=[[0,0]];for(let[u,d]of[[1,0],[-1,0],[0,1],[0,-1]])Ki(a+u,o+d)&&l.push([u,d]);for(let[u,d]of[[1,1],[-1,1],[1,-1],[-1,-1]])Ki(a+u,o+d)&&Ki(a+u,o)&&Ki(a,o+d)&&l.push([u,d]);let[c,h]=l[r]||[0,0];r>0&&(c||h)&&ut.position.set(a+c,0,o+h)}kt.look.copy(ut.position),DE(),vf(),i0(e.tune),e.passing||Ro("level",i,!0),g0(),Jt("#place").textContent=e.name,Io(),await l0(rh?20:250),Jt("#fade").classList.remove("on"),Pi=!1,ve.enter?.(),wf()}function DE(){let t=ve.map,e=document.createElement("canvas");e.width=Math.max(...t.map(s=>s.length))*8,e.height=t.length*8;let n=e.getContext("2d");t.forEach((s,r)=>[...s].forEach((a,o)=>{let l={"#":"#d8d3c8",W:"#d8c8a0",R:"#2a2420",D:"#191519","~":ve.water||"#2b6290",L:"#ff6a1a"," ":ve.sea?ve.water||"#2b6290":"#000"}[a]||yE[a]?.[0];n.fillStyle=l,n.fillRect(o*8,r*8,8,8)})),u0=e}function NE(){let i=Jt("#mini");if(!i||!ut||!u0)return;let t=i.getContext("2d"),e=i.width,n=1.15;t.save(),t.fillStyle=ve.sea?ve.water||"#2b6290":"#060505",t.fillRect(0,0,e,e),t.translate(e/2,e/2),t.rotate(kt.yaw),t.scale(n,n),t.translate(-(ut.position.x+.5)*8,-(ut.position.z+.5)*8),t.drawImage(u0,0,0);let s=(l,c,h,u=2.6)=>{t.fillStyle=h,t.beginPath(),t.arc((l+.5)*8,(c+.5)*8,u,0,7),t.fill()};for(let l of Ci)l.m.visible&&l.n&&(l.act||l.use)&&s(l.m.position.x,l.m.position.z,l.npc?"#ffe23a":"#ff5a4a",l.npc?3:2);for(let l in Fn)Fn[l].visible&&s(Fn[l].position.x,Fn[l].position.z,Oy[l],3.4);t.restore(),t.fillStyle="#fff",t.fillRect(e/2-2.5,e/2-2.5,5,5);let r=kt.yaw,a=e/2+Math.sin(r)*(e/2-13),o=e/2-Math.cos(r)*(e/2-13);t.fillStyle="#1a110a",t.beginPath(),t.arc(a,o,10,0,7),t.fill(),t.fillStyle="#ffcf4d",t.font="700 15px Ew",t.textAlign="center",t.textBaseline="middle",t.fillText("N",a,o+1)}function Ys(i){Xn=i,document.querySelectorAll("#pack [data-i]").forEach(t=>t.classList.toggle("sel",t.dataset.i===i)),Jt("#using").textContent=i?`Use ${Bn.items[i].n} with\u2026`:""}function Uy(i,t){let e=i?.slice(2);e?(qn(i)>0&&!Gr.includes(e)&&Gr.push(e),Gr=Gr.filter(n=>$s(n)>0)):Gr=Object.keys(st.v).filter(n=>n.startsWith("i:")&&qn(n)>0).map(n=>n.slice(2)),Xn&&!$s(Xn)&&Ys(null),Ji==="pack"&&Io()}function Io(){let i=Jt("#pane");if(!(!i||!Bn)){if(document.querySelectorAll("#tabs button").forEach(t=>t.classList.toggle("on",t.dataset.t===Ji)),i.className=Ji,Ji==="pack"&&(i.innerHTML='<div id="pack">'+Gr.map(t=>`<button data-i="${t}" title="${Bn.items[t].n}" aria-label="${Bn.items[t].n}" class="${Xn===t?"sel":""}"><img src="${oh(Bn.items[t].i)}" alt="">${$s(t)>1?`<em>${$s(t)}</em>`:""}</button>`).join("")+"<i></i>".repeat(Math.max(0,20-Gr.length))+"</div>"),Ji==="skills"&&(i.innerHTML='<div class="sk">'+Object.entries(nh).map(([t,[e,n]])=>{let s=qn("x:"+t)||0;return`<div title="${e}: ${s} experience"><img src="${oh(n)}" alt=""><span>${e}</span><b>${df(s)}</b></div>`}).join("")+"</div>"),Ji==="quest"){let t=Fy(),e=t.findIndex(n=>!ah(n.k));i.innerHTML=`<div class="jr"><h3>${Bn.title}</h3>${t.slice(0,e<0?99:e+1).map(n=>`<p class="${ah(n.k)?"done":""}">${n.t}</p>`).join("")}${e<0?'<p class="gold">Quest complete!</p>':""}</div>`}Ji==="ward"&&(i.innerHTML='<div class="wd">'+["Sky ward|Stops what is thrown down from above.|#7ab8ff","Stone ward|Stops what comes up from below.|#d9a33c","Claw ward|Stops what is right in front of you.|#e0584a"].map((t,e)=>{let[n,s,r]=t.split("|");return`<button data-w="${e}" class="${st.ward===e?"on":""}" style="--c:${r}"><b>${["\u2604","\u25C6","\u2726"][e]}</b><span>${n}<small>${s}</small></span></button>`}).join("")+"</div>")}}function My(i){let t=Bn.items[i];if(Xn&&Xn!==i){let e=Bn.mix?.[Xn+"+"+i]||Bn.mix?.[i+"+"+Xn];return Ys(null),e?e():Li("Nothing interesting happens.")}if(Xn===i)return Ys(null);if(t.act)return t.act();ti.tick(),Ys(i)}function FE(){let i=Fy().find(e=>!ah(e.k));if(!i)return Li("There is nothing left to do here.");st.hk=st.hk||{};let t=st.hk[i.k]=Math.min((st.hk[i.k]||0)+1,i.h.length);hh("Hint",`<div class="scroll">${i.h.slice(0,t).map((e,n)=>`<p><b>${n+1}.</b> ${e}</p>`).join("")}${t<i.h.length?'<p class="dim">Ask again for a little more.</p>':'<p class="dim">That is everything I know.</p>'}</div>`)}function OE(i,t){!ut||ut.anim==="dead"||st.safe||(st.hp=Math.max(0,st.hp-i),Ny(ut,i,t),i?ti.hurt():ti.miss(),vf(),st.hp||(ut.play("dead"),Ii++,On=[],ve.died?.()),zy())}function vf(){let i=Jt("#hp");if(!i)return;i.hidden=!ve?.fight,i.querySelector("b").textContent=st.hp,i.querySelector("i").style.height=st.hp/st.max*100+"%";let t=Jt("#wq");t.hidden=!ve?.wards}function zy(){st.solo||!ut||Ai()}function wf(){let i=Jt("#mate");if(!i)return;i.hidden=st.solo;let t=zE();i.className=t?"on":"";let e=lh()-Sf().length,n=Mf().map(s=>By(s,1));i.textContent=t?`${n.length>1?n.slice(0,-1).join(", ")+" and "+n.at(-1)+" are":n[0]+" is"} here${e>0?`. ${e} to come, code ${st.room}`:""}`:`Waiting for your friend${lh()>2?"s":""}. Code ${st.room}`}function Gy(){let i=st.me;_f[i]=Date.now();let t=Xr.find(e=>!(Date.now()-(_f[e]||0)<2e4)&&!of(e));if(!t){af(),st.full=1,hh("There is no room",'<p>Four people are already playing with this code. Start a game of your own, or ask for a different code.</p><div class="opts"><button data-h="1">Title screen</button></div>',{close:!1}).addEventListener("click",e=>{e.target.dataset.h&&(location.href=location.pathname+(ch?"?local":""))});return}st.me=t;try{localStorage.setItem(Vy(),t)}catch{}af(),delete st.peers[t],Hy(),LE({});for(let e of Xr)if(e!==st.me&&!Fn[e]&&ut){let n=Fn[e]=yo(Co[e]);n.visible=!1,kt.scene.add(n);let s=n.tag=ui('<div class="nm"></div>');s.style.display="none",Jt("#tags").append(s)}Fn[t]&&(kt.scene.remove(Fn[t]),Fn[t].tag.remove(),delete Fn[t]),wf()}function Hy(i){hy("ew2"+st.ch+st.room,st.me,kE,{own:(t,e)=>{t.s&&r0(t.s),t.u!==pf&&Date.now()-t.n<9e3&&(_f[st.me+"?"]=1)},msg:(t,e,n)=>{if(st.full)return;if(e){t.u&&t.u!==pf&&n&&(t.j<d0||t.j===d0&&t.u<pf)&&(t.s&&r0(t.s),Gy());return}t.s&&r0(t.s);let s=st.peers[t.r];st.peers[t.r]=t,(!s||s.u!==t.u)&&(yf=Date.now(),wf(),Li((t.nm||"A friend")+" has logged in.","blue")),ve?.peer?.(t,s||{})}},ch,i)}function VE(){if(st.solo)return;try{let n=localStorage.getItem(Vy());n&&st.me!=="a"&&Xr.includes(n)&&n!=="a"&&(st.me=n)}catch{}let i=st.me!=="a"&&!ch;if(Hy(i),i){let n=Date.now(),s=0,r=setInterval(()=>{!s&&dy()&&(s=Date.now()),(s&&Date.now()-s>700||Date.now()-n>5e3)&&(clearInterval(r),_f[st.me+"?"]?Gy():uy())},100)}setInterval(()=>{st.full||(Ai(),wf())},2500);let t=0,e=0;setInterval(()=>{ut&&!st.full&&(Math.abs(ut.position.x-t)+Math.abs(ut.position.z-e)>.02||Date.now()-yf<1500)&&(t=ut.position.x,e=ut.position.z,Ai())},180)}function sh(i){st.cap||requestAnimationFrame(sh);let t=st.cap||Math.min(.1,(i-by)/1e3||.016);if(by=i,dn+=t,!ut||!ve)return;if(ut.anim!=="block"&&(st.block=!1),On.length&&!Pi){let[n,s]=On[0],r=n-ut.position.x,a=s-ut.position.z,o=Math.hypot(r,a),l=(rh?16:3.5)*t;ut.want=Math.atan2(r,a),o<=l?(ut.position.set(n,0,s),On.shift(),ut.n=(ut.n||0)+1,ti.step("_sd".includes(x0(n,s))),ve.stepped?.(n,s),On.length||Iy()):(ut.position.x+=r/o*l,ut.position.z+=a/o*l)}else if(!Pi&&!xf()&&!Jt("#talk")&&(En.w||En.a||En.s||En.d)&&!Jt("#talk")){let n=kt.yaw,s=(En.w||0)-(En.s||0),r=(En.d||0)-(En.a||0),a=-Math.sin(n)*s+Math.cos(n)*r,o=-Math.cos(n)*s-Math.sin(n)*r,l=Math.round(ut.position.x),c=Math.round(ut.position.z),h=[[Math.round(a),Math.round(o)],[Math.sign(a),0],[0,Math.sign(o)]].find(([u,d])=>(u||d)&&Ki(l+u,c+d)&&(!u||!d||Ki(l+u,c)&&Ki(l,c+d)));h&&(Ii++,Ao=null,On=[[l+h[0],c+h[1]]],ut.play("run"))}let e=n=>{let s=((n.want??n.rotation.y)-n.rotation.y)%(2*Math.PI);s>Math.PI&&(s-=2*Math.PI),s<-Math.PI&&(s+=2*Math.PI),n.rotation.y+=s*Math.min(1,t*13)};e(ut),ut.tick(dn);for(let n in Fn){let s=Fn[n],r=st.peers[n],a=!!r&&r.lv===ve.id&&!st.solo&&of(n);if(s.visible!==a&&(s.visible=a,s.tag.style.display="none"),!a)continue;let o=Math.hypot(r.x-s.position.x,r.y-s.position.z);if(o>6)s.position.set(r.x,0,r.y);else if(o>.01){let l=Math.min(1,4.4*t/o);s.position.x+=(r.x-s.position.x)*l,s.position.z+=(r.y-s.position.z)*l}s.want=r.ro,s.play(o>.12?"run":r.an==="run"?"idle":r.an||"idle"),e(s),s.tick(dn),s.tag.textContent!==r.nm&&(s.tag.textContent=r.nm||"",s.tag.style.color=Oy[n]),Hr?s.tag.style.display="none":v0(s.tag,GE.copy(s.position).setY(2.25))}for(let n of Ci)n.flame?.visible&&n.flame.tick(dn),n.tick&&n.tick(n,dn,t),n.npc&&n.m.tick&&(e(n.m),n.m.tick(dn));for(let n=Wr.length-1;n>=0;n--){let s=Wr[n],r=Math.min(1,(dn-s.t0)/s.life);s.f(s.o,r,t),r>=1&&(s.o&&(kt.scene.remove(s.o),Ly(s.o)),s.el?.remove(),Wr.splice(n,1))}Un.visible&&(Un.material.opacity=Math.max(0,1-(dn-Un.t0)*2),Un.scale.setScalar(1-(dn-Un.t0)*.5),dn-Un.t0>.5&&(Un.visible=!1)),ve.tick?.(dn,t),En.q&&(kt.yaw-=t*1.9),En.e&&(kt.yaw+=t*1.9),En.up&&(kt.pit=Math.min(1.35,kt.pit+t)),En.down&&(kt.pit=Math.max(.34,kt.pit-t)),ME(t),Hr&&Hr(dn,t),kt.render(dn,t,ut.position),(sh.n=(sh.n||0)+1)%4===0&&NE()}function mf(i,t){let e=kt.r.domElement.getBoundingClientRect();wy.set((i-e.left)/e.width*2-1,1-(t-e.top)/e.height*2),o0.setFromCamera(wy,kt.cam);let n=Ci.filter(a=>a.m.visible&&!a.fluid&&(a.act||a.use||a.ex)&&a.n).map(a=>a.m),s=o0.intersectObjects(n,!0)[0],r=o0.intersectObject(kt.ground)[0];if(s&&(!r||s.distance<r.distance+1.2))return{ob:s.object.userData.ob};if(r){let a=[Math.round(r.point.x),Math.round(r.point.z)],o=Ci.filter(l=>l.m.visible&&!l.fluid&&(l.act||l.use)&&l.n&&l.block!==0).find(l=>(l.tiles||[l.at]).some(c=>c[0]===a[0]&&c[1]===a[1]));return o?{ob:o}:{at:a}}return null}function XE(){let i=kt.r.domElement,t=new Map,e=null,n=0,s=0,r;i.style.touchAction="none";let a=(f,p)=>{if(Pi||xf()||Jt("#talk"))return;Jt("#menu3")?.remove();let x=mf(f,p);if(x)if(x.ob){let m=x.ob;if(Xn)return o(m.at,"#ff4a3a"),To(m.at[0],m.at[1],m,Xn);o(m.at,"#ff4a3a"),To(m.at[0],m.at[1],m)}else Xn&&Ys(null),o(x.at,"#ffe23a"),To(...x.at)},o=(f,p)=>{Un.position.set(f[0],0,f[1]),Un.material.color.set(p),Un.t0=dn,Un.visible=!0},l=(f,p)=>{if(Pi||xf())return;let x=mf(f,p);if(Jt("#menu3")?.remove(),!x)return;let m=x.ob,g=m?[[`${m.v||"Look at"} <i>${m.n}</i>`,()=>To(m.at[0],m.at[1],m)],[`Examine <i>${m.n}</i>`,()=>Li(Py(m)||"It looks back at you.")]]:[["Walk here",()=>To(...x.at)]],y=ui(`<div id="menu3"><b>Choose</b>${g.map((v,w)=>`<button data-i="${w}">${v[0]}</button>`).join("")}<button data-i="c">Cancel</button></div>`);Jt("#game").append(y);let M=y.getBoundingClientRect();y.style.left=Math.min(f-M.width/2,innerWidth-M.width-6)+"px",y.style.top=Math.min(p-8,innerHeight-M.height-6)+"px",y.onclick=v=>{let w=v.target.closest("button")?.dataset.i;w!=null&&(y.remove(),g[w]?.[1]())}};i.addEventListener("pointerdown",f=>{if(t.set(f.pointerId,[f.clientX,f.clientY]),n=0,e=[f.clientX,f.clientY],clearTimeout(r),f.pointerType!=="mouse"&&(r=setTimeout(()=>{n<8&&t.size===1&&(n=99,navigator.vibrate?.(12),l(...e))},520)),t.size===2){let[p,x]=[...t.values()];s=Math.hypot(p[0]-x[0],p[1]-x[1])}}),addEventListener("pointermove",f=>{let p=t.get(f.pointerId);if(!p){f.target===i&&f.pointerType==="mouse"&&u(f);return}let x=f.clientX-p[0],m=f.clientY-p[1];if(n+=Math.abs(x)+Math.abs(m),t.set(f.pointerId,[f.clientX,f.clientY]),t.size===2){let[g,y]=[...t.values()],M=Math.hypot(g[0]-y[0],g[1]-y[1]);kt.dist=Math.max(5,Math.min(19,kt.dist*s/M)),s=M,n=99}else n>8&&!Hr&&(kt.yaw-=x*.0062,kt.pit=Math.max(.34,Math.min(1.35,kt.pit+m*.0045)))});let c=f=>{t.has(f.pointerId)&&(t.delete(f.pointerId),clearTimeout(r),n<=8&&f.type==="pointerup"&&f.button===0&&a(f.clientX,f.clientY))};addEventListener("pointerup",c),addEventListener("pointercancel",c),i.addEventListener("contextmenu",f=>{f.preventDefault(),l(f.clientX,f.clientY)}),i.addEventListener("wheel",f=>{f.preventDefault(),kt.dist=Math.max(5,Math.min(19,kt.dist*(1+f.deltaY*9e-4)))},{passive:!1});let h=0,u=f=>{let p=performance.now();if(p-h<70)return;h=p;let x=Pi?null:mf(f.clientX,f.clientY),m=x?.ob;Jt("#hover").innerHTML=m?`${Xn?`Use ${Bn.items[Xn].n} with`:m.v||"Look at"} <i>${m.n}</i>`:"",i.style.cursor=m?"pointer":"default"},d={arrowleft:"q",arrowright:"e",arrowup:"up",arrowdown:"down"};addEventListener("keydown",f=>{if(/INPUT/.test(document.activeElement?.tagName))return;let p=f.key.toLowerCase();p==="escape"&&(qs(),Jt("#menu3")?.remove(),Ys(null)),["1","2","3"].includes(p)&&ve?.wards&&ff(+p-1),p===" "&&Jt("#talk .nx")&&Jt("#talk .nx").click(),En[d[p]||p]=1}),addEventListener("keyup",f=>{let p=f.key.toLowerCase();delete En[d[p]||p]}),addEventListener("blur",()=>{for(let f in En)delete En[f]})}async function q2(i,t,e){Bn=i,ih=t,Object.assign(st,e);let n=(()=>{try{return JSON.parse(localStorage.getItem(m0()))}catch{}})();n?.v&&(st.v=n.v),!e.solo&&e.n&&e.me==="a"&&Ro("n",e.n,!0),pE.innerHTML=`<div id="game"><div id="view"></div><div id="tags"></div><div class="vg"></div><div id="top"><span id="hover"></span><span id="using"></span></div><div id="xps"></div><div id="right"><canvas id="mini" width="132" height="132"></canvas><div id="place"></div></div><div id="mate" hidden></div><div id="hp" hidden><i></i><b></b></div><div id="wq" hidden>${[0,1,2].map(a=>`<button data-w="${a}" aria-label="${["Sky","Stone","Claw"][a]} ward" style="--c:${["#7ab8ff","#d9a33c","#e0584a"][a]}">${["\u2604","\u25C6","\u2726"][a]}<small>${["Sky","Stone","Claw"][a]}</small></button>`).join("")}</div><div id="chat"><div id="log" aria-live="polite"></div></div><div id="last"></div><div id="side"><div id="pane"></div><nav id="tabs">${[["pack","Pack","sack"],["skills","Skills","sword"],["quest","Journal","note"]].map(([a,o,l])=>`<button data-t="${a}"><img src="${oh(l==="sack"?"flour":l)}" alt=""><span>${o}</span></button>`).join("")}<button id="hint"><b>?</b><span>Hint</span></button><button id="opt"><b>\u2261</b><span>Menu</span></button></nav></div><div id="fade" class="on"></div></div>`;let s=!(Math.min(screen.width,screen.height)<700)&&!f0.has("lite");kt=new Kd(Jt("#view"),s),Jt("#tabs").onclick=a=>{let o=a.target.closest("button");if(!o)return;if(ti.tick(),o.id==="hint")return FE();if(o.id==="opt")return qE();let l=innerWidth<innerHeight||innerHeight<560;Ji===o.dataset.t&&l?Jt("#side").classList.toggle("shut"):Jt("#side").classList.remove("shut"),Ji=o.dataset.t,Io(),kt.size()},Jt("#pane").onclick=a=>{let o=a.target.closest("[data-i]")?.dataset.i,l=a.target.closest("[data-w]")?.dataset.w;o&&My(o),l!=null&&ff(+l)},Jt("#wq").onclick=a=>{let o=a.target.closest("[data-w]")?.dataset.w;o!=null&&ff(+o)},Jt("#pane").oncontextmenu=a=>{a.preventDefault();let o=a.target.closest("[data-i]")?.dataset.i;o&&Li(Bn.items[o].ex||Bn.items[o].n+".")},XE(),Uy(),VE(),requestAnimationFrame(sh);let r=qn("level");await h0(r&&t[r]?r:Bn.first,r===n?.lv&&n?.at&&!t[r]?.fight&&t[r]?n.at:null),window.__q={puff:X_,step:()=>sh(0),THREE:Mt,make:gt,grp:Tn,GLOW:Hs,held:vo,person:yo,flame:Fm,kit:TE,G:st,pickUse:UE,pick:mf,near:a=>{let{P:o,d:l}=Ry(a.at,Cy(a));return l>0?null:o.at(-1)},box:a=>{let o=new Mt.Box3().setFromObject(a.m);return[...o.min.toArray(),...o.max.toArray()]},get:qn,set:Ro,has:ah,give:mE,count:$s,thing:CE,me:RE,stage:AE,walkTo:To,go:h0,open:xf,shut:qs,obs:()=>Ci,lvl:()=>ve,busy:()=>Pi||On.length>0,tapItem:My,man:()=>ut,film:Wy,T:Vm,tick:()=>dn,fx:y0,burst:Dy,bolt:EE,splat:Ny,hurt:OE,setWard:ff,heal:BE,seats:Sf,party:lh,mates:()=>Fn,chief:ky}}function qE(){hh("Menu",`<div class="opts"><button data-a="snd">${cf()?"Turn the sound on":"Turn the sound off"}</button><button data-a="mus">${hf()?"Turn the music on":"Turn the music off"}</button><button data-a="full">${document.fullscreenElement?"Leave full screen":"Fill the screen"}</button><button data-a="home">Save and go to the title screen</button><button data-a="reset">Start this chapter again</button></div><p class="dim">${st.solo?"You are playing alone.":`${lh()>2?"Your friends join":"Your friend joins"} with the code <b>${st.room}</b>. <button class="lk" data-a="inv">Copy an invite link</button>`} Drag to turn the camera. Pinch or scroll to zoom. Hold your finger on something, or right-click it, to examine it.</p>`).addEventListener("click",t=>{let e=t.target.closest("[data-a]");if(!e)return;let n=e.dataset.a;if(n==="snd"&&(e0(!cf()),qs()),n==="mus"&&(n0(hf()),qs()),n==="full"&&(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{}),qs()),n==="inv"&&navigator.clipboard?.writeText(Ty(st.ch,st.room)).then(()=>{e.textContent="Copied"},()=>{e.textContent=Ty(st.ch,st.room)}),n==="home"&&(location.href=location.pathname+(ch?"?local":"")),n==="reset"){if(!e.dataset.s){e.dataset.s=1,e.textContent="Tap again to start over";return}localStorage.removeItem(m0()),location.reload()}})}async function Y2(i,t){WE(!0),ti.quest(),localStorage.setItem("ew_done"+st.ch,"1");let e=hh("Quest complete!",`<div class="fin">${i}</div><div class="opts">${t?`<button data-n="1">Play chapter ${t}</button>`:""}<button data-n="0">Title screen</button></div>`,{close:!1,cls:"gold"});e.onclick=n=>{let s=n.target.closest("[data-n]")?.dataset.n;s!=null&&(location.href=location.pathname+"?"+new URLSearchParams({...s==="1"?{ch:t,room:st.room,as:st.me,name:st.name,...st.solo?{solo:1}:{}}:{},...ch?{local:""}:{},...rh?{fast:""}:{}}))}}var ti,Jt,ui,l0,f0,ch,rh,fE,pE,nh,df,st,yf,ve,kt,ut,Fn,Ci,p0,c0,On,Ao,Ii,Pi,dn,Un,Xn,Gr,Hr,qn,ah,m0,Ay,$s,mE,R2,a0,Ri,I2,yE,vE,x0,Ki,Eo,Cy,SE,Py,eh,TE,gf,L2,xf,D2,Wr,Ly,uf,AE,RE,CE,F2,O2,IE,B2,ih,Bn,Co,z2,LE,u0,Ji,ff,UE,Fy,k2,BE,Xr,Oy,Mf,Sf,zE,bf,V2,G2,lh,H2,By,Sy,ky,W2,pf,d0,_f,Vy,kE,GE,by,X2,HE,Wy,WE,En,o0,wy,Ty,YE=Ni(()=>{jc();Q_();ty();ry();fy();vy();({sfx:ti}=s0),Jt=(i,t=document)=>t.querySelector(i),ui=i=>{let t=document.createElement("template");return t.innerHTML=i.trim(),t.content.firstChild},l0=i=>new Promise(t=>setTimeout(t,i)),f0=new URLSearchParams(location.search),ch=f0.has("local"),rh=f0.has("fast"),fE=rh?.12:1,pE=Jt("#app"),nh={wood:["Woodcutting","axe"],fire:["Firemaking","tinder"],fish:["Fishing","fish"],cook:["Cooking","bread"],mine:["Mining","pick"],smith:["Smithing","hammer"],craft:["Crafting","jug"],herb:["Herbcraft","herb"],arch:["Archery","bow"],blade:["Swordplay","sword"],magic:["Magic","glyph"],wits:["Wits","note"]},df=i=>{let t=1;for(;t<99&&i>=Math.floor(28*(Math.pow(1.35,t)-1));)t++;return t},st={v:{},me:"a",name:"",room:"",solo:!0,ch:1,peers:{},items:{},hp:20,max:20,ward:-1,live:{}},yf=0,ve=null,kt=null,Fn={},Ci=[],p0={},c0=new Map,On=[],Ao=null,Ii=0,Pi=!1,dn=0,Xn=null,Gr=[],Hr=!1,qn=i=>st.v[i]?.[0],ah=i=>!!qn(i),m0=()=>`ew_${st.room}_${st.ch}`;Ay=i=>{let t=!!i.show();i.m.visible!==t&&(i.m.visible=t,_0())},$s=i=>qn("i:"+i)||0,mE=(i,t=1,e)=>{Ro("i:"+i,$s(i)+t),e||ti.pick()},R2=(i,t=1)=>$s(i)<t?!1:(Ro("i:"+i,$s(i)-t),!0);a0={};I2=()=>{Ri?.r.dispose(),Ri?.r.forceContextLoss(),Ri=null},yE={".":["#4f7a35","#5b8a3b","#466e30"],",":["#d3b877","#dcc384","#c9ad6c"],":":["#9a8058","#a48a60","#8c744f"],_:["#7d5632","#8a613a","#6f4b2b"],s:["#77736d","#84807a","#6a6661"],c:["#5a4f48","#64584f","#4f453f"],d:["#39343a","#433d44","#302b31"],g:["#6a5130","#745a37","#5f4829"],"~":["#c0a468","#b89c60","#c6ab70"],L:["#2b201d","#2b201d","#2b201d"],"#":["#55514c","#55514c","#55514c"],W:["#5d4a36","#5d4a36","#5d4a36"],R:["#3b332e","#3b332e","#3b332e"],D:["#29242a","#29242a","#29242a"],f:["#77736d","#77736d","#77736d"]," ":null},vE="#WRD~L ",x0=(i,t)=>ve.map[t]?.[i]??" ",Ki=(i,t)=>(!vE.includes(x0(i,t))||ve.bridge?.(i,t))&&!c0.get(i+","+t),Eo=[];Cy=i=>{let t=i.tiles||[i.at],e=i.r||1.45;return(n,s)=>{let r=Math.min(...t.map(([a,o])=>Math.hypot(a-n,o-s)));return r<=e&&(r>.4||i.block===0)?0:r+(r<.4?1:0)}};SE=(i,t,e=ut)=>{e.want=Math.atan2(i-e.position.x,t-e.position.z)},Py=i=>typeof i.ex=="function"?i.ex():i.ex;eh=[],TE=(i,t)=>{eh=[i||null,t||null],gf()},gf=()=>{ut&&(ut.hold(eh[0]?vo(...[].concat(eh[0])):null),ut.hold(eh[1]?vo(...[].concat(eh[1])):null,!0))};L2=()=>Ii++,xf=()=>!!Jt(".modal");D2=(i,t)=>hh(i,`<div class="scroll">${t}</div>`);Wr=[],Ly=i=>i.traverse(t=>t.geometry?.dispose());uf=new Mt.Vector3;AE=()=>kt,RE=()=>ut,CE=i=>p0[i],F2=()=>ve,O2=()=>Pi,IE=["shelf","range","rack","bed"];B2=(i,t,e,n={})=>PE({k:"torch",at:[i,t],ry:e,block:0,fire:{p:[0,1.56,-.23],s:.75},n:"Torch",ex:"It gutters, and the shadows jump.",...n});ih={},Bn=null,Co={a:{shirt:"#5d6b78",vest:"#5a4630",legs:"#4c4738",hair:"#3f2a1b"},b:{shirt:"#85775a",vest:"#47523a",legs:"#54422f",hair:"#8a5a30",skin:"#cfa27a"},c:{shirt:"#6e4a4a",vest:"#3c4856",legs:"#3d3a36",hair:"#1f1a18",skin:"#a9744f"},d:{shirt:"#8c8672",vest:"#6b3d2a",legs:"#3f4636",hair:"#a8843f"}},z2=i=>Object.assign(Co[i],{}),LE=i=>{if(Object.assign(Co[st.me],i),ut){let t=ut.position.clone(),e=ut.rotation.y;kt.scene.remove(ut),ut=yo(Co[st.me]),ut.position.copy(t),ut.rotation.y=ut.want=e,kt.scene.add(ut)}};Ji="pack";ff=i=>{st.ward=st.ward===i?-1:i,ti.ward(Math.max(0,i)),Ji==="ward"&&Io(),document.querySelectorAll("#wq button").forEach((t,e)=>t.classList.toggle("on",e===st.ward)),zy()},UE=i=>Ys(i);Fy=()=>Bn.goals.filter(i=>!i.when||ah(i.k)||i.when());k2=()=>{let i=bf().find(e=>st.peers[e].an!=="dead");if(!i)return!1;st.hp=st.max;let t=ve.start;return ut.position.set(t[0],0,t[1]),ut.rotation.x=0,ut.play("idle"),Ii++,On=[],vf(),Li(By(i,1)+" drags you back onto your feet."),!0},BE=(i=99)=>{st.hp=Math.min(st.max,st.hp+i),vf()};Xr=["a","b","c","d"],Oy={a:"#ffb04a",b:"#5ce07a",c:"#5cc8ff",d:"#e08aff"},Mf=()=>st.solo?[]:Xr.filter(i=>i!==st.me&&st.peers[i]&&of(i)),Sf=()=>[st.me,...Mf()].sort(),zE=()=>Mf().length>0,bf=()=>Mf().filter(i=>st.peers[i].lv===ve?.id),V2=()=>bf().length+1,G2=()=>bf().map(i=>st.peers[i]),lh=()=>st.solo?1:Math.max(+qn("n")||2,Sf().length),H2=()=>Sf().length>2,By=(i,t)=>i===st.me?t?st.name||"You":"you":(st.peers[i]?.nm||"Player "+(Xr.indexOf(i)+1)).replace(/[<>&]/g,""),Sy=0;ky=()=>st.solo?st.me:[st.me,...bf()].sort()[0],W2=()=>ky()===st.me,pf=(()=>{try{return sessionStorage.ew_tab||=Math.random().toString(36).slice(2)}catch{return Math.random().toString(36).slice(2)}})(),d0=Date.now(),_f={},Vy=()=>"ew_seat_"+st.room,kE=()=>({u:pf,j:d0,nm:st.name,lv:ve?.id,x:+ut?.position.x.toFixed(2),y:+ut?.position.z.toFixed(2),ro:+(ut?.want||0).toFixed(2),an:ut?.anim,hp:st.hp,w:st.ward,L:st.live,...Date.now()-yf<4e3||Date.now()-Sy>6e3?(Sy=Date.now(),{s:st.v}):{}});GE=new Mt.Vector3,by=0;X2=(i,t,e)=>{if(Jt("#"+i)?.remove(),!t)return;let n=ui(`<button id="${i}" class="hudb">${t}</button>`);return Jt("#game").append(n),n.onpointerdown=s=>{s.preventDefault(),e(n)},n},HE=(i,t)=>{let e=Jt("#bb");if(!i)return e?.remove();e||(e=ui('<div id="bb"><b></b><div><i></i></div></div>'),Jt("#game").append(e)),e.firstChild.textContent=i,e.querySelector("i").style.width=Math.max(0,t*100)+"%"},Wy=i=>{if(Jt("#game").classList.toggle("cine",!!i),Hr=i,kt.cine=!!i,kt.size(),i)for(let t of Eo)t.L.forEach((e,n)=>{e.h=1,t.put(n)}),t.done()},WE=i=>{Pi=i,i&&(On=[])},En={},o0=new Mt.Raycaster,wy=new Mt.Vector2;Ty=(i,t)=>location.origin+location.pathname+"?ch="+i+"&room="+t+"&as=b"});export{Ni as a,$E as b,Mt as c,zt as d,Gs as e,Hs as f,Tn as g,gt as h,Fm as i,X_ as j,e2 as k,n2 as l,jc as m,yo as n,Q_ as o,Vm as p,th as q,ty as r,oE as s,hE as t,i0 as u,vy as v,Jt as w,ui as x,l0 as y,ch as z,rh as A,fE as B,nh as C,df as D,st as E,qn as F,ah as G,Ro as H,$s as I,mE as J,R2 as K,C2 as L,_E as M,Li as N,oh as O,I2 as P,x0 as Q,To as R,SE as S,TE as T,P2 as U,L2 as V,xf as W,hh as X,qs as Y,D2 as Z,N2 as _,Ly as $,y0 as aa,Dy as ba,EE as ca,Ny as da,U2 as ea,AE as fa,RE as ga,CE as ha,F2 as ia,O2 as ja,PE as ka,B2 as la,h0 as ma,ih as na,Bn as oa,z2 as pa,LE as qa,ff as ra,UE as sa,My as ta,OE as ua,k2 as va,BE as wa,vf as xa,Mf as ya,Sf as za,zE as Aa,bf as Ba,V2 as Ca,G2 as Da,lh as Ea,H2 as Fa,By as Ga,ky as Ha,W2 as Ia,X2 as Ja,HE as Ka,Wy as La,WE as Ma,q2 as Na,Ty as Oa,Y2 as Pa,YE as Qa};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
