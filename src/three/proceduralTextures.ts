import * as THREE from 'three';

export interface ProceduralTexturePack {
  marble: THREE.CanvasTexture;
  sandstone: THREE.CanvasTexture;
  graniteWall: THREE.CanvasTexture;
  gopuraTier: THREE.CanvasTexture;
  karstRock: THREE.CanvasTexture;
  lawn: THREE.CanvasTexture;
  water: THREE.CanvasTexture;
  shadowDisc: THREE.CanvasTexture;
  dispose: () => void;
}

function makeCanvas(size = 512): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

function configureTexture(
  canvas: HTMLCanvasElement,
  maxAnisotropy: number,
  repeatX = 1,
  repeatY = 1,
  isColor = true
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = Math.min(8, maxAnisotropy || 1);
  if (isColor) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.needsUpdate = true;
  return tex;
}

function seededRandom(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function createProceduralTexturePack(maxAnisotropy: number): ProceduralTexturePack {
  const rng = seededRandom(42);

  // 1. Makrana White Marble
  const [marbleC, mCtx] = makeCanvas(512);
  mCtx.fillStyle = '#F2EDE3';
  mCtx.fillRect(0, 0, 512, 512);
  // Subtle masonry grid
  mCtx.strokeStyle = 'rgba(182, 170, 152, 0.35)';
  mCtx.lineWidth = 1.5;
  for (let y = 0; y <= 512; y += 64) {
    mCtx.beginPath();
    mCtx.moveTo(0, y);
    mCtx.lineTo(512, y);
    mCtx.stroke();
    const offset = (y / 64) % 2 === 0 ? 0 : 48;
    for (let x = offset; x <= 512; x += 96) {
      mCtx.beginPath();
      mCtx.moveTo(x, y);
      mCtx.lineTo(x, y + 64);
      mCtx.stroke();
    }
  }
  // Delicate veins
  for (let i = 0; i < 36; i++) {
    mCtx.beginPath();
    mCtx.strokeStyle = i % 3 === 0 ? 'rgba(196, 176, 140, 0.16)' : 'rgba(155, 150, 142, 0.14)';
    mCtx.lineWidth = 0.8 + rng() * 1.8;
    let x = rng() * 512;
    let y = rng() * 512;
    mCtx.moveTo(x, y);
    for (let step = 0; step < 6; step++) {
      x += (rng() - 0.3) * 65;
      y += (rng() - 0.5) * 45;
      mCtx.lineTo(x, y);
    }
    mCtx.stroke();
  }
  const marble = configureTexture(marbleC, maxAnisotropy, 2, 2);

  // 2. Red Sandstone Blocks
  const [sandC, sCtx] = makeCanvas(512);
  sCtx.fillStyle = '#964734';
  sCtx.fillRect(0, 0, 512, 512);
  for (let row = 0; row < 16; row++) {
    const y = row * 32;
    const offset = row % 2 === 0 ? 0 : 32;
    for (let col = -1; col < 9; col++) {
      const x = col * 64 + offset;
      const shade = Math.floor((rng() - 0.5) * 28);
      sCtx.fillStyle = `rgb(${152 + shade}, ${72 + Math.floor(shade * 0.55)}, ${54 + Math.floor(shade * 0.4)})`;
      sCtx.fillRect(x + 1, y + 1, 62, 30);
    }
  }
  sCtx.strokeStyle = 'rgba(220, 195, 175, 0.22)';
  sCtx.lineWidth = 1.5;
  for (let row = 0; row <= 16; row++) {
    sCtx.beginPath();
    sCtx.moveTo(0, row * 32);
    sCtx.lineTo(512, row * 32);
    sCtx.stroke();
  }
  const sandstone = configureTexture(sandC, maxAnisotropy, 3, 2);

  // 3. Mysore Palace Granite / Ochre Facade
  const [granC, gCtx] = makeCanvas(512);
  gCtx.fillStyle = '#C9BBA3';
  gCtx.fillRect(0, 0, 512, 512);
  for (let row = 0; row < 16; row++) {
    const y = row * 32;
    const shade = Math.floor((rng() - 0.5) * 14);
    gCtx.fillStyle = `rgb(${201 + shade}, ${186 + shade}, ${161 + shade})`;
    gCtx.fillRect(0, y, 512, 31);
    gCtx.fillStyle = 'rgba(110, 82, 52, 0.14)';
    gCtx.fillRect(0, y + 30, 512, 2);
  }
  // Decorative trim stripes
  for (let i = 0; i < 4; i++) {
    const y = i * 128;
    gCtx.fillStyle = 'rgba(138, 66, 56, 0.25)';
    gCtx.fillRect(0, y, 512, 8);
    gCtx.fillStyle = 'rgba(196, 152, 68, 0.35)';
    gCtx.fillRect(0, y + 8, 512, 3);
  }
  const graniteWall = configureTexture(granC, maxAnisotropy, 2, 1);

  // 4. Murudeshwar Raja Gopura Sculpted Tier Texture
  const [gopC, gpCtx] = makeCanvas(512);
  gpCtx.fillStyle = '#D9BE87';
  gpCtx.fillRect(0, 0, 512, 512);
  for (let row = 0; row < 16; row++) {
    const y = row * 32;
    gpCtx.fillStyle = row % 2 === 0 ? '#DFC690' : '#C8AB70';
    gpCtx.fillRect(0, y, 512, 24);
    gpCtx.fillStyle = '#8F7141';
    gpCtx.fillRect(0, y + 24, 512, 8);
    // Vertical miniature shrine pilasters
    for (let x = 0; x < 512; x += 24) {
      gpCtx.fillStyle = 'rgba(120, 88, 42, 0.35)';
      gpCtx.fillRect(x + 2, y + 3, 6, 19);
      gpCtx.fillStyle = 'rgba(255, 244, 212, 0.45)';
      gpCtx.fillRect(x + 11, y + 4, 8, 17);
    }
  }
  const gopuraTier = configureTexture(gopC, maxAnisotropy, 1, 1);

  // 5. Yana Caves Black Karst Crystalline Limestone
  const [karstC, kCtx] = makeCanvas(512);
  kCtx.fillStyle = '#252930';
  kCtx.fillRect(0, 0, 512, 512);
  // Vertical dissolution flutes
  for (let x = 0; x < 512; x += 6) {
    const w = 3 + rng() * 6;
    const tone = Math.floor(24 + rng() * 34);
    kCtx.fillStyle = `rgb(${tone}, ${tone + 4}, ${tone + 9})`;
    kCtx.fillRect(x, 0, w, 512);
  }
  // Subtle mineral streaks & mossy patches
  for (let i = 0; i < 65; i++) {
    const x = rng() * 512;
    const y = rng() * 512;
    const h = 40 + rng() * 140;
    kCtx.fillStyle = i % 5 === 0
      ? 'rgba(62, 82, 58, 0.24)'
      : 'rgba(120, 128, 138, 0.14)';
    kCtx.fillRect(x, y, 2 + rng() * 5, h);
  }
  const karstRock = configureTexture(karstC, maxAnisotropy, 2, 2);

  // 6. Heritage Lawn & Garden Texture
  const [lawnC, lCtx] = makeCanvas(512);
  lCtx.fillStyle = '#3F6340';
  lCtx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 1600; i++) {
    const x = rng() * 512;
    const y = rng() * 512;
    const g = 88 + Math.floor(rng() * 32);
    lCtx.fillStyle = `rgba(${54 + Math.floor(rng() * 20)}, ${g}, ${52 + Math.floor(rng() * 18)}, 0.45)`;
    lCtx.fillRect(x, y, 3, 6);
  }
  const lawn = configureTexture(lawnC, maxAnisotropy, 4, 4);

  // 7. Subtle Water Surface Texture
  const [waterC, wCtx] = makeCanvas(512);
  wCtx.fillStyle = '#1D4D68';
  wCtx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 90; i++) {
    const y = rng() * 512;
    wCtx.strokeStyle = i % 2 === 0 ? 'rgba(180, 224, 240, 0.18)' : 'rgba(10, 35, 52, 0.25)';
    wCtx.lineWidth = 1 + rng() * 2.5;
    wCtx.beginPath();
    wCtx.moveTo(0, y);
    for (let x = 0; x <= 512; x += 32) {
      wCtx.lineTo(x, y + Math.sin(x * 0.04 + i) * 3.5);
    }
    wCtx.stroke();
  }
  const water = configureTexture(waterC, maxAnisotropy, 3, 3);

  // 8. Soft Radial Contact Shadow Disc
  const [shC, shCtx] = makeCanvas(256);
  const grad = shCtx.createRadialGradient(128, 128, 18, 128, 128, 124);
  grad.addColorStop(0, 'rgba(10, 16, 26, 0.42)');
  grad.addColorStop(0.55, 'rgba(10, 16, 26, 0.2)');
  grad.addColorStop(1, 'rgba(10, 16, 26, 0)');
  shCtx.fillStyle = grad;
  shCtx.fillRect(0, 0, 256, 256);
  const shadowDisc = new THREE.CanvasTexture(shC);
  shadowDisc.needsUpdate = true;

  return {
    marble,
    sandstone,
    graniteWall,
    gopuraTier,
    karstRock,
    lawn,
    water,
    shadowDisc,
    dispose: () => {
      marble.dispose();
      sandstone.dispose();
      graniteWall.dispose();
      gopuraTier.dispose();
      karstRock.dispose();
      lawn.dispose();
      water.dispose();
      shadowDisc.dispose();
    },
  };
}
