import {
  FIG,
  figure,
  makeSky,
  tilt
} from "./c/chunk-OC66RULP.js";
import {
  PerspectiveCamera,
  Scene,
  WebGLRenderer
} from "./c/chunk-UIAJ7QCY.js";

// src/skytest.js
var q = new URLSearchParams(location.search);
var r = new WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
r.setPixelRatio(devicePixelRatio);
r.setSize(innerWidth, innerHeight);
document.body.append(r.domElement);
var s = new Scene();
var c = new PerspectiveCamera(+q.get("fov") || 60, innerWidth / innerHeight, 0.01, 100);
var k = await makeSky();
s.add(k);
if (q.get("place") === "pad") {
  k.quaternion.copy(tilt(28.5, 18));
  k.U.air.value = 1;
  k.U.tw.value = 0.35;
  k.B.low.value.set(0.014, 0.015, 0.018);
  k.B.zen.value.set(6e-4, 1e-3, 22e-4);
}
if (q.get("place") === "mars") {
  k.quaternion.copy(tilt(18, 18.2));
  k.U.air.value = 0.35;
  k.B.low.value.set(9e-3, 6e-3, 4e-3);
}
if (q.has("fig")) for (const f in FIG) k.add(figure(f));
var y = (+q.get("yaw") || 0) * Math.PI / 180;
var p = (+q.get("pit") || 0) * Math.PI / 180;
c.lookAt(Math.sin(y) * Math.cos(p), Math.sin(p), Math.cos(y) * Math.cos(p));
k.tick(1, c, innerHeight, devicePixelRatio);
r.render(s, c);
document.title = "ok";
