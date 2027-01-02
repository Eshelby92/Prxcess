import {
  ACESFilmicToneMapping,
  Bone,
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  Color,
  DirectionalLight,
  Euler,
  Group,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  Quaternion,
  RepeatWrapping,
  Scene,
  Skeleton,
  SkinnedMesh,
  SpotLight,
  TextureLoader,
  Vector3,
  WebGLRenderer
} from "./c/chunk-UIAJ7QCY.js";

// src/world.js
var ENV = "uniform sampler2D envT;vec3 envS(vec3 d,float l){vec3 c=textureLod(envT,vec2(.5+atan(d.x,-d.z)/6.2831853,.5+asin(clamp(d.y,-1.,1.))/3.14159265),l).rgb;return c*c*8.;}";
var TL = new TextureLoader();
var LOW = () => LOW.on;
LOW.on = false;
var unpak = (u) => fetch(u).then((r2) => new Response(r2.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());
var envLit = (m, env2, k2 = 1) => {
  const U = m.userData.U = { envT: { value: env2 }, envK: { value: k2 } }, was = m.onBeforeCompile;
  m.onBeforeCompile = (s2, r2) => {
    was?.call(m, s2, r2);
    Object.assign(s2.uniforms, U);
    s2.fragmentShader = s2.fragmentShader.replace("#include <common>", "#include <common>\n" + ENV + "uniform float envK;").replace("#include <lights_fragment_maps>", "irradiance+=envS(inverseTransformDirection(geometryNormal,viewMatrix),6.)*PI*envK;radiance+=envS(inverseTransformDirection(reflect(-geometryViewDir,geometryNormal),viewMatrix),1.+material.roughness*6.)*envK;");
  };
  return m;
};

// src/crew.js
var PAR = { chest: "pel", neck: "chest", head: "neck", uarmL: "chest", uarmR: "chest", farmL: "uarmL", farmR: "uarmR", handL: "farmL", handR: "farmR", thighL: "pel", thighR: "pel", shinL: "thighL", shinR: "thighR", footL: "shinL", footR: "shinR", toeL: "footL", toeR: "footR" };
var D = {};
var E = new Euler();
var Q = new Quaternion();
var Y = new Vector3(0, 1, 0);
var getSuit = async (k2) => D[k2] ||= (async () => {
  const [J, B] = await Promise.all([fetch(`crew/${k2}.json`).then((r2) => r2.json()), unpak(`crew/${k2}.pak`)]);
  const n = J.v, g = new BufferGeometry();
  let p = 0;
  const S = (T, s2, c2, norm) => {
    const a = new T(B.slice(p, p += n * s2 * T.BYTES_PER_ELEMENT));
    g.setAttribute(c2, new BufferAttribute(a, s2, norm));
  };
  S(Float32Array, 3, "position");
  S(Int8Array, 4, "normal", true);
  S(Uint8Array, 4, "paint", true);
  S(Uint8Array, 4, "skinIndex");
  S(Uint8Array, 4, "skinWeight", true);
  g.setIndex(new BufferAttribute(new Uint32Array(B.slice(p)), 1));
  g.addGroup(0, J.solid, 0);
  g.addGroup(J.solid, J.i - J.solid, 1);
  return { J, g };
})();
var suitMat = () => {
  const m = new MeshStandardMaterial({ roughness: 1, metalness: 0 });
  m.onBeforeCompile = (s2) => {
    s2.vertexShader = s2.vertexShader.replace("#include <common>", "#include <common>\nattribute vec4 paint;varying vec4 vK;varying vec3 vO;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvK=paint;vO=position;");
    s2.fragmentShader = s2.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec4 vK;varying vec3 vO;float hh(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5);}").replace("#include <color_fragment>", "float wv=sin(vO.x*1900.+vO.y*300.)*sin(vO.y*1900.);diffuseColor.rgb*=vK.rgb*vK.rgb*(1.+.10*wv*step(.7,vK.a));").replace("#include <roughnessmap_fragment>", "float roughnessFactor=max(.08,vK.a);");
  };
  return m;
};
var Man = class {
  constructor({ J, g }, env2) {
    const m = this.mat = envLit(suitMat(), null), v2 = this.vis = envLit(new MeshStandardMaterial({ color: "#8a7a5c", roughness: 0.07, metalness: 0.95 }), null);
    const b = this.b = {}, L = [];
    for (const n of J.bones) {
      const o = b[n] = new Bone();
      o.name = n;
      const q = PAR[n];
      o.position.set(...J.J[n]);
      if (q) o.position.sub(new Vector3(...J.J[q]));
      L.push(o);
    }
    for (const n in PAR) b[PAR[n]].add(b[n]);
    const s2 = this.skin = new SkinnedMesh(g, [m, v2]);
    s2.frustumCulled = false;
    this.g = new Group();
    this.g.add(b.pel, s2);
    this.g.updateMatrixWorld(true);
    s2.bind(new Skeleton(L), new Matrix4());
    this.hip = b.pel.position.y;
    this.ph = Math.random();
    this.rig = {};
    for (const S of "LR") {
      const a = J.J["thigh" + S], b2 = J.J["shin" + S], e = J.J["foot" + S], g2 = (p, q) => [q[2] - p[2], q[1] - p[1]], [z1, y1] = g2(a, b2), [z2, y2] = g2(b2, e);
      this.rig[S] = { l1: Math.hypot(z1, y1), l2: Math.hypot(z2, y2), a1: Math.atan2(-z1, -y1), a2: Math.atan2(-z2, -y2), az: z1 + z2, ay: y1 + y2 };
    }
    this.ph0 = Math.random() * 6;
    this.k = {};
    this.pos = new Vector3();
    this.yaw = 0;
    this.head = new Vector3();
    this.amt = 0;
    this.fresh = 1;
    if (env2) this.light(env2, 1);
  }
  light(env2, k2) {
    for (const m of [this.mat, this.vis]) {
      m.userData.U.envT.value = env2;
      m.userData.U.envK.value = k2;
    }
  }
  // angles glide to where they are wanted
  to(T, dt, r2 = 9) {
    const a = 1 - Math.exp(-dt * r2);
    for (const n in this.b) {
      const t = T[n] || [0, 0, 0], c2 = this.k[n] ||= [0, 0, 0];
      for (let i = 0; i < 3; i++) c2[i] += (t[i] - c2[i]) * (this.fresh ? 1 : a);
      this.b[n].rotation.set(c2[0], c2[1], c2[2], "YXZ");
    }
    this.fresh = 0;
  }
  pose(kind, t, dt, { v: v2 = 0, pit = 0, reach = 0, low = 1, wave = 0 } = {}) {
    const T = {}, s2 = Math.sin, c2 = Math.cos;
    let lift = 0;
    const br = s2(t * 1.5) * 0.012;
    if (kind === "walk") {
      const w0 = Math.min(1, v2 / 0.35);
      this.amt += (w0 - this.amt) * (1 - Math.exp(-dt * 7));
      const w = this.amt, lo = low < 1 ? 1.2 : 1, SL = Math.min(1.9, (0.5 + 0.66 * v2) * lo), vv = Math.min(1, v2 / 1.3);
      this.ph = (this.ph + v2 * dt / SL) % 1;
      const P = this.ph, TAU = Math.PI * 2;
      lift = w * (-0.04 + 0.018 * c2(2 * TAU * (P - 0.31))) * (low < 1 ? 1.25 : 1);
      const leg = (u, S) => {
        const G = 0.62;
        let z, y = 0, f;
        if (u < G) {
          const k2 = u / G;
          z = SL * G * (0.5 - k2);
          f = k2 < 0.16 ? -0.3 * (1 - k2 / 0.16) : k2 > 0.62 ? 0.62 * ((k2 - 0.62) / 0.38) ** 1.5 : 0;
        } else {
          const k2 = (u - G) / (1 - G), e = k2 * k2 * (3 - 2 * k2);
          z = SL * G * (-0.5 + e);
          y = (low < 1 ? 0.19 : 0.155) * s2(Math.PI * k2 ** 0.72) ** 1.15;
          f = 0.62 * (1 - k2) ** 1.6 * (1 + k2) - 0.3 * k2 ** 3;
        }
        if (f > 0) {
          y += 0.16 * s2(f) * (u < G ? 1 : 0.55);
          z += 0.16 * (1 - c2(f));
        }
        const R = this.rig[S];
        let Z = R.az + w * (z - 0.02), Yy = R.ay + w * y - lift;
        const D2 = Math.min(Math.hypot(Z, Yy), (R.l1 + R.l2) * 0.9985), ad = Math.atan2(-Z, -Yy), q = ad - Math.acos(Math.max(-1, Math.min(1, (R.l1 * R.l1 + D2 * D2 - R.l2 * R.l2) / (2 * R.l1 * D2)))), kz = -s2(q) * R.l1, ky = -c2(q) * R.l1, tz = -s2(ad) * D2, ty = -c2(ad) * D2, q2 = Math.atan2(-(tz - kz), -(ty - ky)), th = q - R.a1, sh = q2 - R.a2 - th;
        T["thigh" + S] = [th, 0, 0];
        T["shin" + S] = [sh, 0, 0];
        T["foot" + S] = [w * f - th - sh, 0, 0];
        T["toe" + S] = [-w * Math.max(0, u < G ? f * 0.75 : 0), 0, 0];
      };
      leg(P, "L");
      leg((P + 0.5) % 1, "R");
      const m = c2(TAU * P), r2 = (0.16 + 0.24 * vv) * w;
      T.uarmL = [r2 * m + 0.02, 0, -0.2];
      T.uarmR = [-r2 * m + 0.02, 0, 0.2];
      T.farmL = [-0.3 - 0.2 * w + 0.16 * w * m, 0, 0];
      T.farmR = [-0.3 - 0.2 * w - 0.16 * w * m, 0, 0];
      T.pel = [0, -0.07 * w * m, 0.025 * w * s2(TAU * P)];
      T.chest = [0.045 * w + br, 0.13 * w * m, -0.02 * w * s2(TAU * P)];
      T.head = [-pit * 0.55 - 0.03 * w, -0.05 * w * m, 0];
      T.neck = [-pit * 0.25, 0, 0];
    }
    if (kind === "float") {
      const a = s2(t * 0.5 + this.ph0) * 0.08, b = s2(t * 0.37 + 1 + this.ph0) * 0.07;
      T.thighL = [-0.98 + a, 0, 0.1];
      T.thighR = [-0.72 - a, 0, -0.1];
      T.shinL = [1.45 + b, 0, 0];
      T.shinR = [1.3 - b, 0, 0];
      T.footL = [0.42, 0, 0];
      T.footR = [0.5, 0, 0];
      T.uarmL = [-0.62 + b, 0, 0.02];
      T.uarmR = [-0.5 - b, 0, -0.02];
      T.farmL = [-0.95 + a, 0, 0];
      T.farmR = [-0.85 - a, 0, 0];
      T.head = [-pit * 0.4, 0, 0];
      T.chest = [0.1 + br, 0, 0];
    }
    if (kind === "rest") {
      const a = s2(t * 0.5 + this.ph0) * 0.05;
      T.thighL = [-0.1, 0, 0.03];
      T.thighR = [-0.14, 0, -0.03];
      T.shinL = [0.2, 0, 0];
      T.shinR = [0.24, 0, 0];
      T.uarmL = [-0.1 + a * 0.6, 0, -0.34];
      T.uarmR = [-0.1 - a * 0.6, 0, 0.34];
      T.farmL = T.farmR = [-0.62, 0, 0];
      T.chest = [br, 0, 0];
    }
    if (kind === "lie") {
      T.thighL = T.thighR = [-1.28, 0, 0];
      T.shinL = T.shinR = [1.25, 0, 0];
      T.footL = T.footR = [0, 0, 0];
      T.uarmL = [-0.12, 0, -0.1];
      T.uarmR = [-0.12, 0, 0.1];
      T.farmL = T.farmR = [-0.45, 0, 0];
      T.chest = [br, 0, 0];
    }
    if (reach > 0.01) {
      const k2 = reach, u = T.uarmR || [0, 0, 0];
      T.uarmR = [u[0] + (-1.25 - pit * 0.5 - u[0]) * k2, 0, 0.1 * k2 + u[2] * (1 - k2)];
      T.farmR = [(T.farmR?.[0] || 0) * (1 - k2) - 0.42 * k2, 0, 0];
      T.handR = [-0.15 * k2, 0, 0];
    }
    this.to(T, dt, kind === "walk" && this.amt > 0.05 ? 60 : 7);
    this.b.pel.position.y = this.hip + lift;
    const h = this.b.head;
    h.getWorldPosition(this.head);
  }
};
var Crew = class {
  constructor(s2, k2) {
    this.s = s2;
    this.kind = k2;
    this.men = {};
  }
  async load() {
    this.D = await getSuit(this.kind);
  }
  // is somebody between you and the thing that you are leaning in to?
  blocks(w) {
    const a = this.cam, d2 = this.look.clone().sub(a), L = d2.length();
    d2.divideScalar(L);
    for (const n of ["head", "chest", "pel", "handL", "handR", "farmL", "farmR", "shinL", "shinR", "footL", "footR"]) {
      const p = w.b[n].getWorldPosition(new Vector3()).sub(a), t = p.dot(d2);
      if (t > -0.15 && t < L + 0.1 && p.addScaledVector(d2, -t).length() < 0.34 + 0.1 * t) return true;
    }
    return false;
  }
  // nobody has a floor up here, so nobody stands on it: bodies follow the head through a hatch, and every part stays inside the walls
  adrift(w, p, t, dt, LV) {
    const B = LV.body(w), s2 = Math.sin, c2 = Math.cos, a = w.yaw + Math.PI;
    const u = B.u ? B.u.clone() : new Vector3(s2(a) * (0.16 - 0.35 * (p.p || 0)), 1, c2(a) * (0.16 - 0.35 * (p.p || 0))).normalize(), f = (B.f || new Vector3(s2(a), 0, c2(a))).clone();
    f.addScaledVector(u, -f.dot(u)).normalize();
    const x = new Vector3().crossVectors(u, f), q = new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(x, u, f));
    q.multiply(new Quaternion().setFromEuler(E.set(0, 0, s2(t * 0.4 + w.ph0) * 0.04)));
    if (!w.fq || w.far) {
      w.fq = q.clone();
    } else w.fq.slerp(q, 1 - Math.exp(-dt * 4.5));
    w.g.quaternion.copy(w.fq);
    w.g.position.copy(w.pos).sub(new Vector3(0, 1.62, 0.05).applyQuaternion(w.fq));
    w.g.updateMatrixWorld(true);
    const R = { chest: 0.21, pel: 0.19, handL: 0.11, handR: 0.11, farmL: 0.09, farmR: 0.09, shinL: 0.11, shinR: 0.11, footL: 0.13, footR: 0.13, toeL: 0.1, toeR: 0.1 }, lo = new Vector3(9e3, 9e3, 9e3), hi = lo.clone().negate(), v2 = new Vector3(), inc = (r2) => {
      for (const k2 of "xyz") {
        lo[k2] = Math.min(lo[k2], v2[k2] - r2);
        hi[k2] = Math.max(hi[k2], v2[k2] + r2);
      }
    };
    for (const n in R) {
      w.b[n].getWorldPosition(v2);
      inc(R[n]);
    }
    w.b.head.getWorldPosition(v2);
    v2.addScaledVector(new Vector3(0, 1, 0).applyQuaternion(w.fq), 0.08);
    inc(0.18);
    const S = w.sh ||= new Vector3(), T = new Vector3();
    for (const k2 of "xyz") {
      const b = B.box[k2];
      if (!b) continue;
      const L = hi[k2] - lo[k2], M = b[1] - b[0];
      T[k2] = L > M ? (b[0] + b[1] - hi[k2] - lo[k2]) / 2 : lo[k2] < b[0] ? b[0] - lo[k2] : hi[k2] > b[1] ? b[1] - hi[k2] : 0;
    }
    if (w.fs) {
      S.lerp(T, 1 - Math.exp(-dt * 16));
    } else {
      S.copy(T);
      w.fs = 1;
    }
    w.g.position.add(S);
    w.g.updateMatrixWorld(true);
    w.head.add(S);
    w.b.head.getWorldPosition(w.head);
    w.ext = [lo.clone().add(S), hi.clone().add(S)];
  }
  // P: what each of the others last said about themselves
  tick(t, dt, P, LV) {
    const seen = {};
    for (const p of P) {
      seen[p.k] = 1;
      let w = this.men[p.k];
      if (!w) {
        w = this.men[p.k] = new Man(this.D);
        w.g.visible = true;
        this.s.add(w.g);
        w.pos.set(p.x, p.y, p.z);
        w.yaw = p.w;
        w.tl = new SpotLight("#fff1dc", 0, 12, 0.5, 0.65, 1.4);
      }
      w.on = true;
      w.g.visible = true;
      const d2 = Math.hypot(p.x - w.pos.x, p.z - w.pos.z), d3 = Math.hypot(d2, p.y - w.pos.y);
      let v2 = 0;
      if (d3 > 5) w.pos.set(p.x, p.y, p.z);
      else if (d3 > 4e-3) {
        const sp = Math.min(3.6, Math.max(0.5, d3 * 5.2)), k2 = Math.min(1, sp * dt / d3);
        const ox = w.pos.x, oz = w.pos.z;
        w.pos.x += (p.x - w.pos.x) * k2;
        w.pos.y += (p.y - w.pos.y) * k2;
        w.pos.z += (p.z - w.pos.z) * k2;
        v2 = Math.hypot(w.pos.x - ox, w.pos.z - oz) / Math.max(dt, 1e-3);
      }
      w.v = (w.v || 0) + (v2 - (w.v || 0)) * (1 - Math.exp(-dt * 10));
      let dy = p.w - w.yaw;
      dy = Math.atan2(Math.sin(dy), Math.cos(dy));
      w.yaw += dy * (1 - Math.exp(-dt * 6));
      w.rk = (w.rk || 0) + ((p.f && !/^(seat|scope)/.test(p.f) ? 1 : 0) - (w.rk || 0)) * (1 - Math.exp(-dt * 5));
      const S = LV.seat?.(p);
      if (S) {
        w.g.position.copy(S.p);
        w.g.quaternion.copy(S.q);
        w.pose(S.kind || "lie", t, dt);
      } else if (LV.mode === "float") {
        w.pose("float", t, dt, { v: w.v, pit: p.p || 0, reach: w.rk });
        this.adrift(w, p, t, dt, LV);
      } else {
        w.g.position.copy(w.pos);
        w.g.quaternion.setFromAxisAngle(Y, w.yaw + Math.PI);
        w.pose("walk", t, dt, { v: w.v, pit: p.p || 0, reach: w.rk, low: LV.low || 1 });
      }
      if (this.cam && (w.head.distanceTo(this.cam) < 0.42 || this.look && this.blocks(w))) w.g.visible = false;
      const L = LV.lit?.(w.pos);
      if (L) w.light(L.env, L.k);
    }
    for (const k2 in this.men) if (!seen[k2]) {
      this.men[k2].on = false;
      this.men[k2].g.visible = false;
    }
  }
};

// src/mantest.js
var qs = new URLSearchParams(location.search);
var k = qs.get("k") || "launch";
var v = +(qs.get("v") || 1.1);
var r = new WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
r.setSize(innerWidth, innerHeight);
r.toneMapping = ACESFilmicToneMapping;
document.body.append(r.domElement);
var s = new Scene();
var c = new PerspectiveCamera(20, innerWidth / innerHeight, 0.1, 80);
s.background = new Color("#59636a");
var env = await new TextureLoader().loadAsync("ch1/cabin_e.webp");
env.wrapS = RepeatWrapping;
var d = new DirectionalLight("#fff", 1.6);
d.position.set(3, 5, 4);
s.add(d);
var fl = new Mesh(new BoxGeometry(40, 0.02, 3), new MeshBasicMaterial({ color: "#3a4046" }));
fl.position.y = -0.032;
s.add(fl);
var C = new Crew(s, k);
await C.load();
var dip = 9;
for (let i = 0; i < 8; i++) {
  const m = new Man(C.D, env);
  m.light(env, 1.3);
  s.add(m.g);
  m.ph = 0;
  const n = 60, low = k === "surface" ? 0.4 : 1;
  for (let j = 0; j < n; j++) m.pose("walk", j / 60, 1 / 60, { v, low });
  const SL = Math.min(1.9, (0.5 + 0.66 * v) * (low < 1 ? 1.2 : 1));
  m.ph = (i / 8 - v / 60 / SL + 1) % 1;
  for (let j = 0; j < 6; j++) {
    m.ph = (i / 8 - v / 60 / SL + 1) % 1;
    m.pose("walk", 1, 1 / 60, { v, low });
  }
  m.g.position.x = (i - 3.5) * 1.25;
  m.g.rotation.y = Math.PI / 2;
  m.g.updateMatrixWorld(true);
  const p = new Vector3();
  for (const b of ["footL", "footR"]) {
    m.b[b].getWorldPosition(p);
    dip = Math.min(dip, p.y);
  }
}
c.position.set(0, 0.95, 16);
c.lookAt(0, 0.88, 0);
r.render(s, c);
document.title = "lowest ankle " + dip.toFixed(3) + " (standing " + C.D.J.J.footL[1].toFixed(3) + ")";
