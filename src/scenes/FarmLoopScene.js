import * as THREE from 'three';
import { createCelMesh, createHeartMesh } from '../engine/toonMaterials.js';
import { makeWoodPlankTex } from '../engine/textures.js';

export class FarmLoopScene {
  constructor() {
    this.group = new THREE.Group();
    this._buildBeltPress();
    this._buildHarvestAndTable();
  }

  _buildBeltPress() {
    this.pressGroup = new THREE.Group();
    const grass = createCelMesh(new THREE.BoxGeometry(22, 0.3, 18), 0x45a32d, { noOutline: true });
    grass.position.y = -0.15;
    this.pressGroup.add(grass);

    // Steel blue side rails + support legs
    for (const z of [-0.95, 0.95]) {
      const rail = createCelMesh(new THREE.BoxGeometry(7.6, 0.45, 0.22), 0x265ce8);
      rail.position.set(0, 1.65, z);
      this.pressGroup.add(rail);
    }
    for (const x of [-3.2, 3.2]) {
      const leg = createCelMesh(new THREE.BoxGeometry(0.28, 1.55, 2.0), 0x1b3fa8);
      leg.position.set(x, 0.78, 0);
      this.pressGroup.add(leg);
    }

    // Properly aligned cylindrical rollers spinning around Z axis (their true axle!)
    this.rollers = [];
    for (let i = 0; i < 4; i++) {
      const r = createCelMesh(new THREE.CylinderGeometry(0.38, 0.38, 2.05, 18), 0xedf2f5);
      r.rotation.x = Math.PI / 2;
      r.position.set(-2.15 + i * 1.42, 1.65 + (i % 2) * 0.24, 0);
      this.pressGroup.add(r);
      this.rollers.push(r);
    }

    // Continuous brown biosolids belt squeezed through rollers + output bin
    const cake = createCelMesh(new THREE.BoxGeometry(6.8, 0.14, 1.5), 0x704623);
    cake.position.set(0, 1.68, 0);
    const bin = createCelMesh(new THREE.BoxGeometry(1.75, 0.95, 1.85), 0x5c6773);
    bin.position.set(4.15, 0.48, 0);
    this.pressGroup.add(cake, bin);
    this.group.add(this.pressGroup);
  }

  _buildHarvestAndTable() {
    this.tableGroup = new THREE.Group();
    const floor = createCelMesh(new THREE.BoxGeometry(18, 0.3, 18), 0xc9965c, { noOutline: true });
    floor.position.y = -0.15;
    this.tableGroup.add(floor);

    // Growing wheat stalks well behind the dining table (no clipping!)
    this.sprouts = [];
    for (let i = -2; i <= 2; i++) {
      const stem = createCelMesh(new THREE.CylinderGeometry(0.055, 0.08, 1.25, 8), 0x45b832, { isThin: true });
      stem.position.set(i * 0.95, 0.62, -2.9);
      this.tableGroup.add(stem);
      this.sprouts.push(stem);
    }

    // Warm wooden dining table + plate + golden scored bread loaf
    const wood = makeWoodPlankTex('#bf6f2c', '#733b0f');
    const top = createCelMesh(new THREE.BoxGeometry(3.6, 0.22, 1.9), 0xffffff, { map: wood });
    top.position.set(0, 1.25, 0.6);
    for (const [lx, lz] of [[-1.5, -0.15], [1.5, -0.15], [-1.5, 1.35], [1.5, 1.35]]) {
      const leg = createCelMesh(new THREE.BoxGeometry(0.22, 1.2, 0.22), 0x8a4814);
      leg.position.set(lx, 0.6, lz);
      this.tableGroup.add(leg);
    }

    const plate = createCelMesh(new THREE.CylinderGeometry(0.62, 0.52, 0.09, 20), 0xf8f9fa);
    plate.position.set(0, 1.4, 0.6);
    const loaf = createCelMesh(new THREE.SphereGeometry(0.42, 16, 14), 0xc47d3b);
    loaf.scale.set(1.28, 0.72, 0.85);
    loaf.position.set(0, 1.59, 0.6);
    this.tableGroup.add(top, plate, loaf);

    // Proper extruded heart floating above wheat & bread
    this.heart = createHeartMesh(0xff6b9e);
    this.heart.position.set(0, 2.55, -0.6);
    this.tableGroup.add(this.heart);
    this.group.add(this.tableGroup);
  }

  update(shot, localTime, progress) {
    const isPress = shot.mode === 'belt_press';
    this.pressGroup.visible = isPress;
    this.tableGroup.visible = !isPress;

    if (isPress) {
      // Rotate around Z (axle pointing down the cylinder length after rotation.x = PI/2)
      this.rollers.forEach((r, i) => {
        r.rotation.z = (i % 2 === 0 ? 1 : -1) * localTime * 2.8;
      });
    } else {
      this.sprouts.forEach((s) => { s.scale.y = 0.65 + progress * 0.7; });
      this.heart.position.y = 2.45 + Math.sin(localTime * 3.0) * 0.2;
      this.heart.rotation.y = localTime * 2.2;
    }
  }
}
