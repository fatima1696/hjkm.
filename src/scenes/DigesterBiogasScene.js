import * as THREE from 'three';
import { createCelMesh, createBacteriumMesh } from '../engine/toonMaterials.js';
import { makeConcreteTex } from '../engine/textures.js';

export class DigesterBiogasScene {
  constructor() {
    this.group = new THREE.Group();
    const grass = createCelMesh(new THREE.BoxGeometry(22, 0.3, 18), 0x45a32d, { noOutline: true });
    grass.position.y = -0.15;
    this.group.add(grass);

    // Sculpted egg-shaped digester profile via LatheGeometry
    const pts = [];
    for (let i = 0; i <= 24; i++) {
      const t = i / 24;
      const y = t * 5.0;
      const r = Math.max(0.38, Math.sin(t * Math.PI) * 2.15 + (1 - Math.abs(t - 0.45)) * 0.15);
      pts.push(new THREE.Vector2(r, y));
    }
    const shell = createCelMesh(new THREE.LatheGeometry(pts, 28), 0xb8c5d9, { transparent: true, opacity: 0.42 });
    shell.position.set(-0.9, 0.2, 0);
    const pedestal = createCelMesh(new THREE.CylinderGeometry(1.05, 1.35, 0.55, 18), 0xffffff, { map: makeConcreteTex('#8e969e', 2, 1) });
    pedestal.position.set(-0.9, 0.28, 0);
    const sludge = createCelMesh(new THREE.CylinderGeometry(1.9, 1.15, 2.25, 22), 0x704623, { noOutline: true });
    sludge.position.set(-0.9, 1.55, 0.08);
    this.group.add(pedestal, sludge, shell);

    this.purpleMicrobes = [];
    for (let i = 0; i < 4; i++) {
      const b = createBacteriumMesh(0xb25cf2);
      b.scale.setScalar(0.62);
      b.position.set(-1.35 + (i % 2) * 0.9, 1.15 + i * 0.36, 1.35);
      this.group.add(b);
      this.purpleMicrobes.push(b);
    }

    // Yellow methane gas pipe routing smoothly into generator skid
    const pipeCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.9, 5.15, 0),
      new THREE.Vector3(2.55, 5.15, 0),
      new THREE.Vector3(2.55, 1.75, 0),
      new THREE.Vector3(2.95, 1.75, 0)
    ]);
    const methanePipe = createCelMesh(new THREE.TubeGeometry(pipeCurve, 28, 0.16, 10, false), 0xf2c94c);
    this.group.add(methanePipe);

    this.gasBubbles = [];
    for (let i = 0; i < 10; i++) {
      const g = createCelMesh(new THREE.SphereGeometry(0.14, 10, 8), 0xd8f04a, { isThin: true, noOutline: true });
      g.position.set(-1.45 + (i % 4) * 0.38, 3.0 + Math.floor(i / 4) * 0.32, 0.9);
      this.group.add(g);
      this.gasBubbles.push(g);
    }

    // Detailed biogas generator skid
    const genGroup = new THREE.Group();
    const skid = createCelMesh(new THREE.BoxGeometry(2.4, 0.28, 1.8), 0x454e56);
    skid.position.y = 0.14;
    const body = createCelMesh(new THREE.BoxGeometry(2.1, 1.55, 1.5), 0xd94b3b);
    body.position.y = 1.05;
    const stack = createCelMesh(new THREE.CylinderGeometry(0.16, 0.18, 1.15, 12), 0x626c75);
    stack.position.set(0.65, 2.35, -0.3);
    const panel = createCelMesh(new THREE.BoxGeometry(0.85, 0.65, 0.12), 0x263238, { isThin: true });
    panel.position.set(-0.3, 1.12, 0.78);
    this.bolt = createCelMesh(new THREE.OctahedronGeometry(0.32, 0), 0xffe44d, { noOutline: true });
    this.bolt.position.set(-0.25, 2.45, 0);
    genGroup.add(skid, body, stack, panel, this.bolt);
    genGroup.position.set(3.15, 0, 0);
    this.group.add(genGroup);
  }

  update(_shot, localTime) {
    this.purpleMicrobes.forEach((b, i) => {
      b.position.x = -0.95 + Math.sin(localTime * 2.1 + i * 1.4) * 0.48;
    });
    this.gasBubbles.forEach((g, i) => {
      g.position.y = 2.7 + ((localTime * 0.9 + i * 0.3) % 1.95);
    });
    this.bolt.rotation.y = localTime * 3.5;
  }
}
