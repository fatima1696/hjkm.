import * as THREE from 'three';
import { createCelMesh, createBacteriumMesh } from '../engine/toonMaterials.js';
import { makeConcreteTex, makeWaterTex } from '../engine/textures.js';

export class TreatmentPlantScene {
  constructor() {
    this.group = new THREE.Group();
    this._buildBarScreen();
    this._buildSettling();
    this._buildAeration();
    this._buildCleanOutflow();
  }

  _buildBarScreen() {
    this.screenGroup = new THREE.Group();
    const concrete = makeConcreteTex('#adb5bd', 3, 1);
    const basinFront = createCelMesh(new THREE.BoxGeometry(10.5, 1.35, 0.3), 0xffffff, { map: concrete });
    basinFront.position.set(0, 0.55, 1.15);
    const basinBack = basinFront.clone();
    basinBack.position.z = -1.15;
    this.screenFlowTex = makeWaterTex('#845730', '#ad7e52', 3, 1);
    const water = createCelMesh(new THREE.BoxGeometry(10.2, 0.95, 2.0), 0xffffff, { map: this.screenFlowTex, noOutline: true });
    water.position.y = 0.65;
    this.screenGroup.add(basinFront, basinBack, water);

    // Angled steel grate bars + header beam (no shadows on thin bars)
    const header = createCelMesh(new THREE.BoxGeometry(0.45, 0.32, 2.4), 0x4b5563);
    header.position.set(0.55, 2.42, 0);
    this.screenGroup.add(header);
    for (let i = -3; i <= 3; i++) {
      const bar = createCelMesh(new THREE.BoxGeometry(0.11, 2.45, 0.1), 0xd4dbe0, { isThin: true });
      bar.position.set(0.1, 1.35, i * 0.28);
      bar.rotation.z = -0.38;
      this.screenGroup.add(bar);
    }

    // Floating rags/bottles caught upstream
    const items = [
      [-0.85, 1.18, -0.5, 0xf2f2f2],
      [-0.65, 1.22, 0.25, 0xe8b949],
      [-1.15, 1.16, 0.55, 0x5ca6e6],
      [-1.4, 1.18, -0.2, 0xf2f2f2],
      [-0.9, 1.2, 0.0, 0xd66a47]
    ];
    for (const [x, y, z, col] of items) {
      const d = createCelMesh(new THREE.DodecahedronGeometry(0.22, 0), col, { isThin: true });
      d.position.set(x, y, z);
      this.screenGroup.add(d);
    }
    this.group.add(this.screenGroup);
  }

  _buildSettling() {
    this.settlingGroup = new THREE.Group();
    const concrete = makeConcreteTex('#adb5bd', 3, 1);
    const floor = createCelMesh(new THREE.BoxGeometry(10.2, 0.4, 2.4), 0xffffff, { map: concrete });
    floor.position.y = -0.25;
    const water = createCelMesh(new THREE.BoxGeometry(9.8, 2.3, 1.8), 0x825e3b, { noOutline: true, transparent: true, opacity: 0.88 });
    water.position.y = 0.95;
    this.settlingGroup.add(floor, water);

    this.grease = [];
    for (let i = 0; i < 6; i++) {
      const g = createCelMesh(new THREE.SphereGeometry(0.32, 12, 10), 0xf2ca30);
      g.scale.set(1.3, 0.55, 0.95);
      g.position.set(-2.6 + i * 1.05, 2.02, 0.92);
      this.settlingGroup.add(g);
      this.grease.push(g);
    }

    for (let i = 0; i < 4; i++) {
      const s = createCelMesh(new THREE.SphereGeometry(0.42, 12, 10), 0x5c3a1c);
      s.scale.set(1.45, 0.58, 0.9);
      s.position.set(-2.2 + i * 1.48, -0.02, 0.92);
      this.settlingGroup.add(s);
    }
    this.group.add(this.settlingGroup);
  }

  _buildAeration() {
    this.aerationGroup = new THREE.Group();
    const water = createCelMesh(new THREE.BoxGeometry(10.6, 3.0, 1.8), 0x7a5735, { noOutline: true });
    water.position.y = 1.1;
    const airPipe = createCelMesh(new THREE.CylinderGeometry(0.14, 0.14, 9.6, 12), 0xcfd6dc);
    airPipe.rotation.z = Math.PI / 2;
    airPipe.position.set(0, -0.2, 0.92);
    this.aerationGroup.add(water, airPipe);

    this.greenMicrobes = [];
    for (let i = 0; i < 3; i++) {
      const b = createBacteriumMesh(0x37c847);
      b.position.set(-1.7 + i * 1.7, 1.05 + (i % 2) * 0.45, 1.02);
      this.aerationGroup.add(b);
      this.greenMicrobes.push(b);
    }

    this.bubbles = [];
    for (let i = 0; i < 20; i++) {
      const bub = createCelMesh(new THREE.SphereGeometry(0.08 + (i % 3) * 0.025, 8, 8), 0xeaf8ff, { isThin: true, noOutline: true });
      bub.position.set(-2.8 + (i * 0.3), (i % 5) * 0.45, 1.06);
      this.aerationGroup.add(bub);
      this.bubbles.push(bub);
    }
    this.group.add(this.aerationGroup);
  }

  _buildCleanOutflow() {
    this.cleanGroup = new THREE.Group();
    const slab = createCelMesh(new THREE.BoxGeometry(14, 0.4, 16), 0xffffff, { map: makeConcreteTex('#cfd4d8', 3, 3), noOutline: true });
    slab.position.y = -0.2;
    this.cleanTex = makeWaterTex('#2da7d6', '#a3ebff', 1, 4);
    const chute = createCelMesh(new THREE.BoxGeometry(1.8, 0.28, 9.5), 0xffffff, { map: this.cleanTex, noOutline: true });
    chute.position.set(0, 0.14, 0.2);
    const river = createCelMesh(new THREE.BoxGeometry(18, 0.38, 4.2), 0xffffff, { map: makeWaterTex('#1e8ab8', '#7ed7f5', 4, 1), noOutline: true });
    river.position.set(0, 0.06, -5.6);
    const bank = createCelMesh(new THREE.BoxGeometry(18, 0.55, 4.0), 0x45a32d, { noOutline: true });
    bank.position.set(0, 0.1, -9.2);
    this.cleanGroup.add(slab, chute, river, bank);
    this.group.add(this.cleanGroup);
  }

  update(shot, localTime) {
    this.screenGroup.visible = shot.mode === 'bar_screen';
    this.settlingGroup.visible = shot.mode === 'settling';
    this.aerationGroup.visible = shot.mode === 'aeration';
    this.cleanGroup.visible = shot.mode === 'clean_outflow';

    if (shot.mode === 'bar_screen') {
      this.screenFlowTex.offset.x = -localTime * 0.7;
    } else if (shot.mode === 'settling') {
      this.grease.forEach((g, i) => { g.position.y = 2.0 + Math.sin(localTime * 2.4 + i) * 0.05; });
    } else if (shot.mode === 'aeration') {
      this.greenMicrobes.forEach((b, i) => {
        b.position.x = -1.6 + i * 1.6 + Math.sin(localTime * 2.2 + i) * 0.2;
        b.position.y = 1.0 + Math.cos(localTime * 2.6 + i) * 0.18;
      });
      this.bubbles.forEach((bub, i) => {
        bub.position.y = ((localTime * 1.3 + i * 0.22) % 2.6) - 0.1;
      });
    } else if (shot.mode === 'clean_outflow') {
      this.cleanTex.offset.y = localTime * 1.0;
    }
  }
}
