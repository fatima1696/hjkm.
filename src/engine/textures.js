import * as THREE from 'three';

function texFromCanvas(c, rx = 1, ry = 1) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx, ry);
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.generateMipmaps = true;
  t.needsUpdate = true;
  return t;
}

export function makeBrickTex(base = '#b36b3e', mortar = '#3b2618', rx = 2, ry = 2) {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = base; ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = mortar; ctx.lineWidth = 4;
  const rows = 8, rh = 256 / rows;
  for (let r = 0; r < rows; r++) {
    const y = r * rh;
    ctx.fillStyle = r % 2 === 0 ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.05)';
    ctx.fillRect(0, y, 256, rh);
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(256, y); ctx.stroke();
    const off = (r % 2) * 32;
    for (let x = off; x < 256; x += 64) {
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + rh); ctx.stroke();
    }
  }
  return texFromCanvas(c, rx, ry);
}

export function makeWoodPlankTex(base = '#8f6038', dark = '#4c3018', rx = 1, ry = 1) {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = base; ctx.fillRect(0, 0, 256, 256);
  for (let x = 0; x < 256; x += 42) {
    ctx.fillStyle = (x / 42) % 2 === 0 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.06)';
    ctx.fillRect(x, 0, 42, 256);
    ctx.strokeStyle = dark; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 256); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(0,0,0,0.12)'; ctx.lineWidth = 2;
  for (let y = 18; y < 256; y += 26) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.quadraticCurveTo(128, y + 6, 256, y); ctx.stroke();
  }
  return texFromCanvas(c, rx, ry);
}

export function makeSidingTex(base = '#f2efe6', line = '#b8b2a2') {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = base; ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = line; ctx.lineWidth = 4;
  for (let y = 0; y < 256; y += 24) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(256, y); ctx.stroke();
  }
  return texFromCanvas(c, 1, 1);
}

export function makeSoilStrataTex() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0.0, '#7c5330');
  g.addColorStop(0.28, '#a07043');
  g.addColorStop(0.62, '#8b5c34');
  g.addColorStop(1.0, '#623f23');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 256, 256);
  // Subtle rounded pebbles
  const rng = (i) => Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
  for (let i = 0; i < 42; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(60,36,18,0.28)' : 'rgba(220,185,140,0.18)';
    ctx.beginPath();
    ctx.ellipse(rng(i) * 256, rng(i + 7) * 256, 4 + rng(i + 3) * 8, 3 + rng(i + 5) * 4, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  return texFromCanvas(c, 2, 1);
}

export function makeConcreteTex(base = '#adb5bd', rx = 2, ry = 1) {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = base; ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = 'rgba(40,48,56,0.22)'; ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, 124, 124);
  ctx.strokeRect(130, 2, 124, 124);
  ctx.strokeRect(2, 130, 124, 124);
  ctx.strokeRect(130, 130, 124, 124);
  return texFromCanvas(c, rx, ry);
}

export function makeWaterTex(base = '#2da7d6', ripple = '#82d8f7', rx = 2, ry = 2) {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = base; ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = ripple; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (let y = 24; y < 256; y += 44) {
    ctx.beginPath();
    ctx.moveTo(16, y);
    ctx.quadraticCurveTo(64, y - 10, 128, y);
    ctx.quadraticCurveTo(192, y + 10, 240, y);
    ctx.stroke();
  }
  return texFromCanvas(c, rx, ry);
}

export function makeWindowTex() {
  const c = document.createElement('canvas');
  c.width = 128; c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#5bb0e5'; ctx.fillRect(0, 0, 128, 128);
  ctx.fillStyle = 'rgba(255,255,255,0.38)';
  ctx.beginPath(); ctx.moveTo(10, 110); ctx.lineTo(50, 10); ctx.lineTo(75, 10); ctx.lineTo(35, 110); ctx.fill();
  ctx.strokeStyle = '#2d2926'; ctx.lineWidth = 10; ctx.strokeRect(5, 5, 118, 118);
  ctx.beginPath(); ctx.moveTo(64, 0); ctx.lineTo(64, 128); ctx.moveTo(0, 64); ctx.lineTo(128, 64); ctx.stroke();
  return texFromCanvas(c, 1, 1);
}
