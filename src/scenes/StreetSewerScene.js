import * as THREE from 'three';
import { createCelMesh } from '../engine/toonMaterials.js';
import { makeBrickTex, makeWoodPlankTex, makeSidingTex, makeSoilStrataTex, makeWaterTex, makeWindowTex } from '../engine/textures.js';

export class StreetSewerScene {
  constructor() {
    this.group = new THREE.Group();
    this._buildStreet();
    this._buildOuthouse();
    this._buildBrickChannel();
    this._buildRiver();
  }

  _makeHouse(sidingColor, roofColor) {
    const h = new THREE.Group();
    const siding = createCelMesh(new THREE.BoxGeometry(3.2, 2.6, 3.2), 0xffffff, {
      map: makeSidingTex(sidingColor, '#b5aea0')
    });
    siding.position.y = 1.3;
    const roof = createCelMesh(new THREE.ConeGeometry(2.75, 1.45, 4), roofColor);
    roof.rotation.y = Math.PI / 4;
    roof.position.y = 3.32;
    const winTex = makeWindowTex();
    const w1 = createCelMesh(new THREE.BoxGeometry(0.75, 0.75, 0.1), 0xffffff, { map: winTex, isThin: true });
    w1.position.set(0.65, 1.55, 1.63);
    const w2 = w1.clone();
    w2.position.set(-0.65, 1.55, 1.63);
    const door = createCelMesh(new THREE.BoxGeometry(0.68, 1.25, 0.1), 0x734424, { isThin: true });
    door.position.set(0, 0.65, 1.63);
    h.add(siding, roof, w1, w2, door);
    return h;
  }

  _buildStreet() {
    this.streetGroup = new THREE.Group();
    const grass = createCelMesh(new THREE.BoxGeometry(24, 0.3, 28), 0x45a32d, { noOutline: true });
    grass.position.y = -0.15;
    const curbL = createCelMesh(new THREE.BoxGeometry(0.55, 0.2, 28), 0xcfd4d8, { isThin: true });
    curbL.position.set(-2.35, 0.08, 0);
    const curbR = curbL.clone();
    curbR.position.x = 2.35;
    const road = createCelMesh(new THREE.BoxGeometry(4.2, 0.14, 28), 0xffffff, {
      map: makeWaterTex('#7c4e29', '#5c361a', 1, 4),
      noOutline: true
    });
    road.position.y = 0.03;
    this.streetGroup.add(grass, curbL, curbR, road);

    // Suburban houses facing street
    const palettes = ['#f5f1e6', '#e6c57a', '#d7e3eb', '#e8ccb0'];
    for (const side of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        const house = this._makeHouse(palettes[(i + (side > 0 ? 1 : 0)) % 4], side < 0 ? 0x4a4542 : 0x5c3d32);
        house.position.set(side * 4.7, 0, -5.5 + i * 5.0);
        house.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2;
        this.streetGroup.add(house);
      }
    }

    // Waste mounds in street
    for (let i = 0; i < 10; i++) {
      const m = createCelMesh(new THREE.SphereGeometry(0.28 + (i % 3) * 0.08, 10, 8), 0x6b3f1e);
      m.scale.set(1.2, 0.55, 1.1);
      m.position.set((i % 2 === 0 ? -0.9 : 0.85) + (i % 3 - 1) * 0.25, 0.14, -5.0 + i * 1.25);
      this.streetGroup.add(m);
    }

    // Wavy vertical stink fume ribbons
    this.fumes = [];
    for (let i = 0; i < 5; i++) {
      const pts = [];
      for (let k = 0; k <= 10; k++) {
        pts.push(new THREE.Vector3(Math.sin(k * 0.85) * 0.22, k * 0.26, 0));
      }
      const tube = createCelMesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 20, 0.055, 6, false), 0x76db3b, {
        isThin: true,
        noOutline: true
      });
      tube.position.set(-1.3 + i * 0.68, 0.2, -3.5 + (i % 3) * 2.2);
      this.streetGroup.add(tube);
      this.fumes.push(tube);
    }
    this.group.add(this.streetGroup);
  }

  _buildOuthouse() {
    this.outhouseGroup = new THREE.Group();
    const soilTex = makeSoilStrataTex();
    const woodTex = makeWoodPlankTex('#946238', '#4a2e16');

    // Earthen cutaway soil sides framing pit
    const leftSoil = createCelMesh(new THREE.BoxGeometry(4.2, 4.8, 2.4), 0xffffff, { map: soilTex, noOutline: true });
    leftSoil.position.set(-3.2, -2.4, -0.2);
    const rightSoil = leftSoil.clone();
    rightSoil.position.x = 3.2;
    const bottomSoil = createCelMesh(new THREE.BoxGeometry(2.4, 1.4, 2.4), 0xffffff, { map: soilTex, noOutline: true });
    bottomSoil.position.set(0, -4.1, -0.2);
    const grassStrip = createCelMesh(new THREE.BoxGeometry(11, 0.28, 2.6), 0x45a32d, { noOutline: true });
    grassStrip.position.set(0, 0.05, -0.2);
    this.outhouseGroup.add(leftSoil, rightSoil, bottomSoil, grassStrip);

    // Picket fence behind outhouse
    for (let x = -4.2; x <= 4.2; x += 0.65) {
      if (Math.abs(x) < 1.2) continue;
      const post = createCelMesh(new THREE.BoxGeometry(0.32, 1.65, 0.12), 0xdcb47e, { isThin: true });
      post.position.set(x, 0.85, -1.6);
      this.outhouseGroup.add(post);
    }

    // Open-front cutaway wooden cabin (left, right, back, bench, corrugated roof)
    const backWall = createCelMesh(new THREE.BoxGeometry(2.2, 2.8, 0.18), 0xffffff, { map: woodTex });
    backWall.position.set(0, 1.5, -0.82);
    const leftWall = createCelMesh(new THREE.BoxGeometry(0.18, 2.8, 1.65), 0xffffff, { map: woodTex });
    leftWall.position.set(-1.05, 1.5, -0.05);
    const rightWall = leftWall.clone();
    rightWall.position.x = 1.05;
    const bench = createCelMesh(new THREE.BoxGeometry(1.95, 0.65, 0.9), 0x6f4b2b);
    bench.position.set(0, 0.45, -0.28);
    const roof = createCelMesh(new THREE.BoxGeometry(2.75, 0.24, 2.1), 0x3b444d);
    roof.position.set(0, 2.98, 0);
    roof.rotation.z = -0.09;
    this.outhouseGroup.add(backWall, leftWall, rightWall, bench, roof);

    // Pit interior cavity + animated sludge level
    const pitBack = createCelMesh(new THREE.BoxGeometry(2.2, 3.4, 0.2), 0x3f2814, { noOutline: true });
    pitBack.position.set(0, -1.7, -1.1);
    this.pitFill = createCelMesh(new THREE.BoxGeometry(2.1, 1.0, 1.6), 0x70431d);
    this.pitFill.position.set(0, -2.9, -0.1);
    this.outhouseGroup.add(pitBack, this.pitFill);

    this.group.add(this.outhouseGroup);
  }

  _buildBrickChannel() {
    this.channelGroup = new THREE.Group();
    const brickTex = makeBrickTex('#b0663d', '#3a2214', 2, 2);
    const grass = createCelMesh(new THREE.BoxGeometry(18, 0.4, 18), 0x45a32d, { noOutline: true });
    grass.position.y = -0.2;
    this.channelGroup.add(grass);

    // Brick-lined trench walls
    const wallL = createCelMesh(new THREE.BoxGeometry(1.5, 1.1, 14), 0xffffff, { map: brickTex });
    wallL.position.set(-1.7, 0.35, -1);
    const wallR = wallL.clone();
    wallR.position.x = 1.7;
    const archBridge = createCelMesh(new THREE.TorusGeometry(1.25, 0.36, 10, 20, Math.PI), 0xffffff, { map: brickTex });
    archBridge.position.set(0, 0.55, -2.5);
    this.channelFlowTex = makeWaterTex('#784c27', '#59361a', 1, 3);
    const flow = createCelMesh(new THREE.BoxGeometry(1.9, 0.32, 14), 0xffffff, { map: this.channelFlowTex, noOutline: true });
    flow.position.set(0, 0.14, -1);
    this.channelGroup.add(wallL, wallR, archBridge, flow);

    // Small background houses flanking the street
    for (const side of [-1, 1]) {
      const house = this._makeHouse(side < 0 ? '#f0ece1' : '#e6c57a', 0x4a4542);
      house.position.set(side * 4.5, 0, -4.5);
      house.scale.setScalar(0.85);
      this.channelGroup.add(house);
    }
    this.group.add(this.channelGroup);
  }

  _buildRiver() {
    this.riverGroup = new THREE.Group();
    const bank = createCelMesh(new THREE.BoxGeometry(22, 0.8, 12), 0x45a32d, { noOutline: true });
    bank.position.set(0, -0.1, -4.0);
    this.riverTex = makeWaterTex('#2da7d6', '#8be0ff', 4, 2);
    const river = createCelMesh(new THREE.BoxGeometry(22, 0.45, 9), 0xffffff, { map: this.riverTex, noOutline: true });
    river.position.set(0, -0.25, 3.0);

    // Concrete outfall pipe spilling brown plume into clean river
    const pipe = createCelMesh(new THREE.CylinderGeometry(0.65, 0.65, 2.2, 16), 0x9aa4ad);
    pipe.rotation.x = Math.PI / 2;
    pipe.position.set(-1.5, 0.35, -0.2);

    this.pollutionPlume = createCelMesh(new THREE.CylinderGeometry(1.2, 2.4, 0.48, 16), 0x704b2b, { noOutline: true });
    this.pollutionPlume.position.set(-1.5, -0.2, 1.8);

    // House near bank
    const house = this._makeHouse('#f2eee3', 0x5c3d32);
    house.position.set(2.8, 0.3, -4.2);
    house.scale.setScalar(0.85);

    this.riverGroup.add(bank, river, pipe, this.pollutionPlume, house);
    this.group.add(this.riverGroup);
  }

  update(shot, localTime, progress) {
    this.streetGroup.visible = shot.mode === 'flooded_street';
    this.outhouseGroup.visible = shot.mode === 'outhouse';
    this.channelGroup.visible = shot.mode === 'brick_channel';
    this.riverGroup.visible = shot.mode === 'river_polluted';

    if (shot.mode === 'flooded_street') {
      this.fumes.forEach((f, idx) => {
        f.position.y = 0.25 + ((localTime * 0.7 + idx * 0.3) % 1.8);
        f.rotation.y = Math.sin(localTime * 2 + idx) * 0.5;
      });
    } else if (shot.mode === 'outhouse') {
      const h = 0.5 + progress * 2.75;
      this.pitFill.scale.y = h;
      this.pitFill.position.y = -3.4 + h * 0.5;
    } else if (shot.mode === 'brick_channel') {
      this.channelFlowTex.offset.y = -localTime * 0.8;
    } else if (shot.mode === 'river_polluted') {
      this.riverTex.offset.x = -localTime * 0.25;
      this.pollutionPlume.scale.set(0.7 + progress * 1.15, 1, 0.7 + progress * 1.3);
    }
  }
}
