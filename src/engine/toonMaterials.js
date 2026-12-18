import * as THREE from 'three';

let sharedGrad = null;
const outlineCache = new Map();

export function getToonGradientMap() {
  if (sharedGrad) return sharedGrad;
  const data = new Uint8Array([
    120, 120, 120, 255,
    202, 202, 202, 255,
    255, 255, 255, 255
  ]);
  const tex = new THREE.DataTexture(data, 3, 1, THREE.RGBAFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  sharedGrad = tex;
  return tex;
}

export function makeToonMat(color, opts = {}) {
  return new THREE.MeshToonMaterial({
    color: new THREE.Color(color),
    gradientMap: getToonGradientMap(),
    map: opts.map || null,
    transparent: Boolean(opts.transparent),
    opacity: opts.opacity ?? 1,
    side: opts.side ?? THREE.FrontSide
  });
}

export function getOutlineMat(hex = 0x1a1715) {
  if (!outlineCache.has(hex)) {
    outlineCache.set(hex, new THREE.MeshBasicMaterial({ color: hex, side: THREE.BackSide }));
  }
  return outlineCache.get(hex);
}

export function createCelMesh(geo, color, opts = {}) {
  const {
    map = null,
    outlineScale = 1.038,
    outlineColor = 0x1a1715,
    noOutline = false,
    isThin = false,
    transparent = false,
    opacity = 1
  } = opts;

  const mesh = new THREE.Mesh(geo, makeToonMat(color, { map, transparent, opacity }));
  mesh.castShadow = !isThin;
  mesh.receiveShadow = true;

  if (!noOutline) {
    const out = new THREE.Mesh(geo, getOutlineMat(outlineColor));
    out.scale.setScalar(outlineScale);
    out.castShadow = false;
    out.receiveShadow = false;
    mesh.add(out);
  }
  return mesh;
}

export function createBacteriumMesh(bodyHex = 0x39c44b) {
  const group = new THREE.Group();
  const body = createCelMesh(new THREE.CapsuleGeometry(0.24, 0.48, 8, 16), bodyHex, { outlineScale: 1.07 });
  body.rotation.z = Math.PI / 2;
  group.add(body);

  const whiteMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const darkMat = new THREE.MeshBasicMaterial({ color: 0x111111 });
  for (const ex of [-0.14, 0.14]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.088, 10, 10), whiteMat);
    eye.position.set(ex, 0.08, 0.22);
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.044, 8, 8), darkMat);
    pupil.position.set(ex, 0.08, 0.295);
    group.add(eye, pupil);
  }
  // Happy smile curve
  const smileCurve = new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(-0.14, -0.07, 0.24),
    new THREE.Vector3(0.0, -0.17, 0.27),
    new THREE.Vector3(0.14, -0.07, 0.24)
  );
  const smile = new THREE.Mesh(new THREE.TubeGeometry(smileCurve, 10, 0.02, 6, false), darkMat);
  group.add(smile);
  return group;
}

export function createHeartMesh(color = 0xff6b9e) {
  const s = new THREE.Shape();
  s.moveTo(0, 0.12);
  s.bezierCurveTo(0, 0.34, -0.32, 0.38, -0.32, 0.12);
  s.bezierCurveTo(-0.32, -0.08, -0.14, -0.22, 0, -0.36);
  s.bezierCurveTo(0.14, -0.22, 0.32, -0.08, 0.32, 0.12);
  s.bezierCurveTo(0.32, 0.38, 0, 0.34, 0, 0.12);
  const geo = new THREE.ExtrudeGeometry(s, { depth: 0.14, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 2 });
  geo.center();
  return createCelMesh(geo, color, { outlineScale: 1.08 });
}
