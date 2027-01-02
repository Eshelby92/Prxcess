import {
  makeSky
} from "./c/chunk-OC66RULP.js";
import {
  BackSide,
  CustomBlending,
  IcosahedronGeometry,
  LinearMipmapLinearFilter,
  Matrix3,
  Matrix4,
  Mesh,
  NoColorSpace,
  OneFactor,
  OneMinusSrcAlphaFactor,
  PerspectiveCamera,
  Quaternion,
  RepeatWrapping,
  Scene,
  ShaderMaterial,
  TextureLoader,
  Vector3,
  WebGLRenderer
} from "./c/chunk-UIAJ7QCY.js";

// src/earth.js
var TL = new TextureLoader();
var VS = "varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position.z=gl_Position.w*.99998;}";
var FS = `varying vec3 vD;uniform sampler2D day,night,eu;uniform mat3 toI,eR;uniform vec3 sun;uniform float alt,t,small;
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*n3(p);p=p*2.13+vec3(7.1,3.3,5.7);a*=.53;}return s;}
void main(){vec3 d=normalize(toI*normalize(vD));float D=1.+alt,b=-d.y*D,h2=D*D-b*b;vec3 O=vec3(0.,D,0.);vec3 col=vec3(0.);float a=0.;
 if(b>0.&&h2<1.){float q=b-sqrt(1.-h2);vec3 P=O+d*q,N=normalize(P),E=eR*N;float mu=dot(N,sun),cv=max(0.,dot(N,-d));float ang=max(length(dFdx(N)),length(dFdy(N)));
  vec2 uv=vec2(.5+atan(E.y,E.x)/6.2831853,.5+asin(clamp(E.z,-1.,1.))/3.14159265);float lod=max(0.,log2(ang*651.)-.5);
  vec3 dy=textureLod(day,uv,lod).rgb;dy*=dy;vec3 nt=textureLod(night,uv,lod).rgb;vec2 ll=vec2((uv.x-.5)*360.,(uv.y-.5)*180.),e=vec2((ll.x+20.)/80.,(ll.y-20.)/45.);if(e.x>0.&&e.y>0.&&e.x<1.&&e.y<1.){vec3 n2=textureLod(eu,e,max(0.,log2(ang*2148.)-.4)).rgb;float w=smoothstep(0.,.06,min(min(e.x,1.-e.x),min(e.y,1.-e.y)));nt=mix(nt,n2,w);}
  // clouds: stretched and folded, in great sheets with gaps
  vec3 c0=E*5.;float w1=fbm(c0+vec3(0.,0.,t*.002)),w2=fbm(c0*1.7+w1*2.2);float cl=smoothstep(.50,.80,fbm(E*11.+vec3(w1,w2,w1)*2.4)*.72+w2*.38);float fine=ang<.02?fbm(E*95.+w2*3.):.5;cl*=.45+.85*fine;cl=clamp(cl,0.,1.);
  float li=max(0.,max(nt.r,nt.g)-.16);li=pow(li*1.2,2.1)*2.1;float gr=n3(E*2600.)*n3(E*1300.+3.);li*=.55+1.9*gr;vec3 lc=mix(vec3(1.,.47,.13),vec3(1.,.80,.50),clamp(li*.8,0.,1.));
  float nd=1.-smoothstep(-.16,-.02,mu);float sea=smoothstep(.05,.0,dy.r+dy.g-dy.b*1.1);
  vec3 moon=vec3(.0050,.0068,.0105)*(.55+2.2*(dy.r+dy.g));vec3 ng=mix(moon,vec3(.019,.023,.030)*(.5+.9*fine),cl*.85)+lc*li*(1.-cl*.82)*nd;
  float lm=smoothstep(-.05,.35,mu)*max(mu,.03);vec3 tw=mix(vec3(1.,.42,.18),vec3(1.),smoothstep(.0,.28,mu));vec3 dg=mix(dy*1.25,vec3(.86),cl)*lm*tw*1.15;vec3 R=reflect(-sun,N);dg+=sea*(1.-cl)*pow(max(0.,dot(R,-d)),60.)*.7*tw*smoothstep(0.,.1,mu);
  col=ng+dg;float rim=pow(1.-cv,3.2);float sl=smoothstep(-.14,.12,mu);col=col*(1.-rim*.55)+rim*(mix(vec3(.9,.35,.12),vec3(.20,.42,.95),smoothstep(-.05,.18,mu))*sl*.95+vec3(.006,.013,.019));a=1.;}
 else if(b>0.){float h=sqrt(h2)-1.;vec3 C=normalize(O+d*b);float mu=dot(C,sun),near=max(0.,dot(d,sun));float de=exp(-h/.0042),hi=exp(-h/.011);float s=smoothstep(-.34,.06,mu);vec3 tw=mix(vec3(1.,.36,.08),mix(vec3(1.,.72,.42),vec3(.25,.52,1.),smoothstep(.002,.012,h)),smoothstep(-.30,-.02,mu));
  col+=tw*de*s*(.55+2.4*pow(near,6.))+vec3(.10,.26,.75)*hi*s*.55*(.4+1.6*pow(near,4.));col+=vec3(.030,.052,.022)*exp(-pow((h-.0150)/.0026,2.))*(.9+.2*n3(C*30.))+vec3(.010,.020,.030)*de;a=clamp(de*1.2+hi*s*.6,0.,1.);}
 // the sun, when nothing is in front of it
 float sd=dot(d,sun);float hid=b>0.?smoothstep(.985,1.004,h2):1.;if(!(b>0.&&h2<1.)||hid>0.){float an=acos(clamp(sd,-1.,1.));col+=hid*(vec3(1.,.97,.92)*smoothstep(.0088,.0066,an)*9.+vec3(1.,.86,.66)*(.16/(an*26.+.10))*smoothstep(.95,.0,an));}
 col=col/(1.+max(0.,max(col.r,max(col.g,col.b))-.75)*.55);gl_FragColor=vec4(pow(col,vec3(1./2.2)),a);}`;
async function makeEarth({ lat = 40.5, lon = 7, head = 62, alt = 0.078, small = false } = {}) {
  const [d, n, e2] = await Promise.all([small ? "e_day2" : "e_day", "e_night", "e_eu"].map((f) => TL.loadAsync("sky/" + f + ".webp")));
  for (const t of [d, n, e2]) {
    t.colorSpace = NoColorSpace;
    t.generateMipmaps = true;
    t.minFilter = LinearMipmapLinearFilter;
  }
  for (const t of [d, n]) t.wrapS = RepeatWrapping;
  const U = { day: { value: d }, night: { value: n }, eu: { value: e2 }, toI: { value: new Matrix3() }, eR: { value: new Matrix3() }, sun: { value: new Vector3(0.3, -1, 0.2).normalize() }, alt: { value: alt }, t: { value: 0 }, small: { value: small ? 1 : 0 } };
  const o = new Mesh(new IcosahedronGeometry(1, 5), new ShaderMaterial({ uniforms: U, vertexShader: VS, fragmentShader: FS, side: BackSide, transparent: true, depthWrite: false, premultipliedAlpha: true, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor }));
  o.frustumCulled = false;
  o.renderOrder = -8;
  o.raycast = () => {
  };
  const R = Math.PI / 180, up0 = new Vector3(Math.cos(lat * R) * Math.cos(lon * R), Math.cos(lat * R) * Math.sin(lon * R), Math.sin(lat * R)), ea = new Vector3(-Math.sin(lon * R), Math.cos(lon * R), 0), no = new Vector3().crossVectors(up0, ea), f0 = no.clone().multiplyScalar(Math.cos(head * R)).addScaledVector(ea, Math.sin(head * R)), ax = new Vector3().crossVectors(up0, f0), M = new Matrix4(), q = new Quaternion();
  o.U = U;
  o.att = new Quaternion();
  o.go = 0;
  o.tick = (t) => {
    const a = (o.go + t * 0.016) * R, u = up0.clone().applyAxisAngle(ax, a), f = f0.clone().applyAxisAngle(ax, a), z = new Vector3().crossVectors(f, u);
    U.eR.value.set(f.x, u.x, z.x, f.y, u.y, z.y, f.z, u.z, z.z);
    M.makeRotationFromQuaternion(q.copy(o.att).invert());
    U.toI.value.setFromMatrix4(M);
    U.t.value = t;
  };
  return o;
}

// src/earthtest.js
var r = new WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
r.setSize(innerWidth, innerHeight);
document.body.append(r.domElement);
var s = new Scene();
var c = new PerspectiveCamera(60, innerWidth / innerHeight, 0.03, 4e3);
var sky = await makeSky({ base: "sky/" });
var e = await makeEarth({});
sky.quaternion.setFromAxisAngle(new Vector3(1, 0.4, 0.2).normalize(), 1.3);
s.add(sky, e);
window.shot = (look, fov, sun, go = 0) => {
  c.fov = fov;
  c.updateProjectionMatrix();
  c.lookAt(...look);
  c.updateMatrixWorld();
  const a = sun * Math.PI / 180;
  e.U.sun.value.set(Math.sin(a) * 0.94, -Math.cos(a), Math.sin(a) * 0.34).normalize();
  e.go = go;
  e.tick(0);
  sky.tick(0, c, innerHeight, 1);
  r.render(s, c);
};
window.ok = 1;
