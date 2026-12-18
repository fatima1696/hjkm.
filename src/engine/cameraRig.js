import * as THREE from 'three';

function ease(t) {
  const x = Math.max(0, Math.min(1, t));
  return x * x * (3 - 2 * x);
}

const PRESETS = {
  street_pan:       { sp: [0, 3.6, 11.4],   ep: [0, 4.1, 9.6],    sl: [0, 1.4, -1.5],  el: [0, 1.3, -3.5] },
  outhouse_cutaway: { sp: [0, 1.1, 10.6],   ep: [0, 0.9, 9.4],    sl: [0, 0.35, 0],    el: [0, 0.25, 0] },
  trench_follow:    { sp: [0, 4.0, 10.8],   ep: [0, 3.3, 8.8],    sl: [0, 0.6, -1.5],  el: [0, 0.6, -2.5] },
  river_pullback:   { sp: [0, 3.0, 9.2],    ep: [0.4, 3.9, 11.6], sl: [0, 0.6, -0.8],  el: [0, 0.5, -1.2] },
  pipe_slide:       { sp: [-1.8, 1.3, 9.2], ep: [1.8, 0.4, 9.2],  sl: [-0.8, 0.4, 0],  el: [0.8, -0.1, 0] },
  pump_push:        { sp: [0, 2.3, 10.6],   ep: [0, 2.0, 9.0],    sl: [0, 1.5, 0],     el: [0, 1.55, 0] },
  screen_closeup:   { sp: [-0.8, 2.9, 9.8], ep: [0.7, 2.4, 8.4],  sl: [0, 1.1, 0],     el: [0, 1.1, 0] },
  settling_cutaway: { sp: [0, 1.9, 9.6],    ep: [0.3, 1.7, 8.5],  sl: [0, 1.0, 0],     el: [0, 0.95, 0] },
  bacteria_macro:   { sp: [-0.6, 1.5, 7.6], ep: [0.6, 1.6, 7.2],  sl: [-0.2, 1.1, 0],  el: [0.2, 1.1, 0] },
  outflow_glide:    { sp: [0, 4.1, 10.4],   ep: [0, 3.0, 8.2],    sl: [0, 0.6, -2.0],  el: [0, 0.5, -3.5] },
  digester_cutaway: { sp: [0, 2.8, 10.8],   ep: [0, 2.7, 9.5],    sl: [0.2, 2.2, 0],   el: [0.2, 2.2, 0] },
  generator_pan:    { sp: [0.2, 2.8, 11.4], ep: [2.2, 2.4, 9.8],  sl: [0.8, 2.0, 0],   el: [2.0, 1.8, 0] },
  rollers_pan:      { sp: [-1.4, 2.7, 10.2],ep: [1.4, 2.5, 9.2],  sl: [-0.3, 1.5, 0],  el: [0.3, 1.5, 0] },
  loop_pullback:    { sp: [0, 2.3, 7.6],    ep: [0, 2.7, 9.4],    sl: [0, 1.4, -0.5],  el: [0, 1.5, -0.5] }
};

const _a = new THREE.Vector3();
const _b = new THREE.Vector3();
const _la = new THREE.Vector3();
const _lb = new THREE.Vector3();

export function applyCameraPreset(camera, name, progress) {
  const p = PRESETS[name] || PRESETS.street_pan;
  const k = ease(progress);
  _a.set(...p.sp); _b.set(...p.ep);
  camera.position.lerpVectors(_a, _b, k);
  _la.set(...p.sl); _lb.set(...p.el);
  _la.lerp(_lb, k);
  camera.lookAt(_la);
}
