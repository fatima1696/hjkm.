import * as THREE from 'three';
import { createCelMesh } from '../engine/toonMaterials.js';
import { makeSoilStrataTex, makeConcreteTex, makeWaterTex } from '../engine/textures.js';

export class PumpStationScene {
  constructor() {
    this.group = new THREE.Group();
    const soilTex = makeSoilStrataTex();
    const soil = createCelMesh(new THREE.BoxGeometry(20, 14, 0.8), 0xffffff, { map: soilTex, noOutline: true });
    soil.position.set(0, 0.6, -2.1);
    this.group.add(soil);

    // Sloped cutaway gravity pipe
    this.pipeGroup = new THREE.Group();
    const pipeOuter = createCelMesh(new THREE.CylinderGeometry(0.85, 0.85, 12, 22, 1, true, 0, Math.PI * 1.3), 0x8e9ba6, { noOutline: true });
    pipeOuter.rotation.set(0, 0, Math.PI / 2 - 0.14);
    const pipeBack = createCelMesh(new THREE.CylinderGeometry(0.82, 0.82, 12, 20), 0x5c6773);
    pipeBack.rotation.z = Math.PI / 2 - 0.14;
    pipeBack.position.z = -0.15;
    this.pipeWaterTex = makeWaterTex('#784c27', '#a67446', 4, 1);
    const flow = createCelMesh(new THREE.BoxGeometry(11.6, 0.48, 0.9), 0xffffff, { map: this.pipeWaterTex, noOutline: true });
    flow.rotation.z = -0.14;
    flow.position.set(0, -0.22, 0.45);
    this.pipeGroup.add(pipeBack, pipeOuter, flow);
    this.group.add(this.pipeGroup);

    // Electric royal-blue lift pumps in concrete sump room
    this.pumpGroup = new THREE.Group();
    const slab = createCelMesh(new THREE.BoxGeometry(9.0, 0.5, 3.6), 0xffffff, { map: makeConcreteTex('#9ea6ad', 2, 1) });
    slab.position.y = -0.25;
    this.pumpGroup.add(slab);

    this.pumps = [];
    for (const px of [-1.6, 1.6]) {
      const unit = new THREE.Group();
      const base = createCelMesh(new THREE.BoxGeometry(1.45, 0.35, 1.35), 0x626b73);
      base.position.y = 0.18;
      const housing = createCelMesh(new THREE.CylinderGeometry(0.62, 0.62, 1.1, 20), 0x265ce8);
      housing.rotation.x = Math.PI / 2;
      housing.position.y = 0.98;
      const cap = createCelMesh(new THREE.CylinderGeometry(0.32, 0.32, 0.25, 14), 0x1b3fa8);
      cap.rotation.x = Math.PI / 2;
      cap.position.set(0, 0.98, 0.62);
      const gauge = createCelMesh(new THREE.CylinderGeometry(0.2, 0.2, 0.1, 16), 0xf5f5f5, { isThin: true });
      gauge.rotation.x = Math.PI / 2;
      gauge.position.set(0.45, 1.72, 0.25);

      const riserCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 1.35, 0),
        new THREE.Vector3(0, 2.55, 0),
        new THREE.Vector3(px > 0 ? 0.65 : -0.65, 3.25, -0.2)
      ]);
      const riser = createCelMesh(new THREE.TubeGeometry(riserCurve, 18, 0.18, 10, false), 0x2d8a4e);
      unit.add(base, housing, cap, gauge, riser);
      unit.position.set(px, 0, 0.15);
      this.pumpGroup.add(unit);
      this.pumps.push(housing);
    }
    this.group.add(this.pumpGroup);
  }

  update(shot, localTime) {
    const isSlope = shot.mode === 'sloped_pipe';
    this.pipeGroup.visible = isSlope;
    this.pumpGroup.visible = !isSlope;
    if (isSlope) {
      this.pipeWaterTex.offset.x = -localTime * 0.9;
    } else {
      this.pumps.forEach((m, i) => { m.position.y = 0.98 + Math.sin(localTime * 22 + i) * 0.02; });
    }
  }
}
