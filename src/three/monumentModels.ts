import * as THREE from 'three';
import { ModelKey } from '../types';
import { ProceduralTexturePack } from './proceduralTextures';

export interface BuiltMonument {
  group: THREE.Group;
  cameraPosition: THREE.Vector3;
  cameraTarget: THREE.Vector3;
  minDistance: number;
  maxDistance: number;
  animatedObjects: {
    waterMesh?: THREE.Mesh;
    lampMaterials?: THREE.MeshStandardMaterial[];
  };
}

function makeOnionDomeGeometry(radius: number, height: number, segments = 28): THREE.LatheGeometry {
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(radius * 0.78, 0),
    new THREE.Vector2(radius * 0.9, height * 0.14),
    new THREE.Vector2(radius * 1.0, height * 0.3),
    new THREE.Vector2(radius * 0.94, height * 0.48),
    new THREE.Vector2(radius * 0.72, height * 0.68),
    new THREE.Vector2(radius * 0.36, height * 0.85),
    new THREE.Vector2(radius * 0.14, height * 0.96),
    new THREE.Vector2(0.01, height),
  ];
  return new THREE.LatheGeometry(pts, segments);
}

function addFinial(parent: THREE.Group, x: number, y: number, z: number, scale: number, mat: THREE.Material) {
  const finial = new THREE.Group();
  finial.position.set(x, y, z);
  const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.02 * scale, 0.06 * scale, 0.9 * scale, 10), mat);
  spire.position.y = 0.45 * scale;
  const orb1 = new THREE.Mesh(new THREE.SphereGeometry(0.11 * scale, 12, 10), mat);
  orb1.position.y = 0.18 * scale;
  const orb2 = new THREE.Mesh(new THREE.SphereGeometry(0.08 * scale, 12, 10), mat);
  orb2.position.y = 0.44 * scale;
  const orb3 = new THREE.Mesh(new THREE.SphereGeometry(0.055 * scale, 10, 8), mat);
  orb3.position.y = 0.66 * scale;
  finial.add(spire, orb1, orb2, orb3);
  parent.add(finial);
}

function enableShadows(group: THREE.Object3D, cast = true, receive = true) {
  group.traverse((obj) => {
    if ((obj as THREE.Mesh).isMesh) {
      obj.castShadow = cast;
      obj.receiveShadow = receive;
    }
  });
}

function addContactShadow(group: THREE.Group, tex: THREE.Texture, radiusX: number, radiusZ: number, y = 0.01) {
  const geo = new THREE.PlaneGeometry(radiusX, radiusZ);
  geo.rotateX(-Math.PI / 2);
  const mat = new THREE.MeshBasicMaterial({
    map: tex,
    transparent: true,
    depthWrite: false,
    opacity: 0.72,
  });
  const disc = new THREE.Mesh(geo, mat);
  disc.position.y = y;
  disc.receiveShadow = false;
  disc.castShadow = false;
  group.add(disc);
}

/**
 * 1. MYSORE PALACE (Amba Vilas Palace) — Indo-Saracenic Architectural Model
 */
function buildMysorePalace(tex: ProceduralTexturePack): BuiltMonument {
  const group = new THREE.Group();
  const lampMaterials: THREE.MeshStandardMaterial[] = [];

  const stoneMat = new THREE.MeshStandardMaterial({
    map: tex.graniteWall,
    color: 0xe6dac5,
    roughness: 0.76,
    metalness: 0.04,
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: 0xc9b089,
    roughness: 0.62,
    metalness: 0.08,
  });
  const domeMat = new THREE.MeshStandardMaterial({
    color: 0x7a232b,
    roughness: 0.42,
    metalness: 0.14,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xd4a948,
    roughness: 0.22,
    metalness: 0.9,
  });
  const archGlowMat = new THREE.MeshStandardMaterial({
    color: 0xffd28a,
    emissive: 0xd98a2b,
    emissiveIntensity: 0.55,
    roughness: 0.4,
    metalness: 0.1,
  });
  lampMaterials.push(archGlowMat);

  const plazaMat = new THREE.MeshStandardMaterial({
    color: 0xd9cfc0,
    roughness: 0.85,
    metalness: 0.02,
  });
  const lawnMat = new THREE.MeshStandardMaterial({
    map: tex.lawn,
    color: 0x628c59,
    roughness: 0.92,
    metalness: 0.0,
  });

  // Ground terrace & lawns
  const basePlate = new THREE.Mesh(new THREE.BoxGeometry(22, 0.35, 16), plazaMat);
  basePlate.position.y = -0.175;
  basePlate.receiveShadow = true;
  group.add(basePlate);

  addContactShadow(group, tex.shadowDisc, 17, 11, 0.015);

  const leftLawn = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.08, 4.4), lawnMat);
  leftLawn.position.set(-6.5, 0.04, 4.7);
  const rightLawn = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.08, 4.4), lawnMat);
  rightLawn.position.set(6.5, 0.04, 4.7);
  group.add(leftLawn, rightLawn);

  // Main stepped plinth
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(14.8, 0.65, 6.8), trimMat);
  plinth.position.y = 0.325;
  group.add(plinth);

  // Main 3-story palace body
  const body = new THREE.Mesh(new THREE.BoxGeometry(13.8, 3.1, 5.4), stoneMat);
  body.position.y = 2.2;
  group.add(body);

  // Horizontal cornice bands (creates strong Indo-Saracenic reading)
  for (const y of [1.65, 2.75, 3.78]) {
    const band = new THREE.Mesh(new THREE.BoxGeometry(14.2, 0.16, 5.8), trimMat);
    band.position.y = y;
    group.add(band);
  }

  // Arched front colonnade (ground + upper gallery)
  const archCount = 9;
  for (let i = 0; i < archCount; i++) {
    const x = -5.2 + i * 1.3;
    const isCenter = i === 4;
    const w = isCenter ? 1.15 : 0.78;
    const h = isCenter ? 1.35 : 1.05;

    // Ground floor glowing archway recess
    const archPanel = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.18), archGlowMat);
    archPanel.position.set(x, 1.18, 2.68);
    group.add(archPanel);

    // Upper floor window bay
    const winPanel = new THREE.Mesh(new THREE.BoxGeometry(w * 0.72, 0.7, 0.16), archGlowMat);
    winPanel.position.set(x, 3.22, 2.68);
    group.add(winPanel);

    // Rear matching windows
    const backArch = new THREE.Mesh(new THREE.BoxGeometry(w * 0.78, h * 0.85, 0.14), archGlowMat);
    backArch.position.set(x, 1.25, -2.68);
    group.add(backArch);

    // Pilaster column between bays
    if (i < archCount - 1) {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 3.05, 10), trimMat);
      col.position.set(x + 0.65, 2.2, 2.82);
      group.add(col);
    }
  }

  // Four corner square pavilions with deep red-maroon onion domes
  const cornerCoords: [number, number][] = [
    [-6.3, 2.1],
    [6.3, 2.1],
    [-6.3, -2.1],
    [6.3, -2.1],
  ];
  const cornerDomeGeo = makeOnionDomeGeometry(0.92, 1.45, 24);
  for (const [cx, cz] of cornerCoords) {
    const tower = new THREE.Mesh(new THREE.BoxGeometry(2.2, 4.35, 2.2), stoneMat);
    tower.position.set(cx, 2.8, cz);
    group.add(tower);

    const towerCap = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.22, 2.5), trimMat);
    towerCap.position.set(cx, 5.05, cz);
    group.add(towerCap);

    const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.82, 0.45, 20), trimMat);
    drum.position.set(cx, 5.38, cz);
    group.add(drum);

    const dome = new THREE.Mesh(cornerDomeGeo, domeMat);
    dome.position.set(cx, 5.55, cz);
    group.add(dome);
    addFinial(group, cx, 7.0, cz, 0.72, goldMat);

    // Side glowing arched windows on corner towers
    const twWin = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.85, 2.26), archGlowMat);
    twWin.position.set(cx, 4.28, cz);
    group.add(twWin);
  }

  // Secondary flanking domes on roof terrace
  const midDomeGeo = makeOnionDomeGeometry(0.62, 1.0, 20);
  for (const mx of [-3.2, 3.2]) {
    const base = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.05, 1.5), stoneMat);
    base.position.set(mx, 4.32, 0);
    const roofDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.56, 0.35, 16), trimMat);
    roofDrum.position.set(mx, 5.0, 0);
    const dome = new THREE.Mesh(midDomeGeo, domeMat);
    dome.position.set(mx, 5.15, 0);
    group.add(base, roofDrum, dome);
    addFinial(group, mx, 6.14, 0, 0.48, goldMat);
  }

  // Central five-story tower topped by gilded golden dome
  const centerBase = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.6, 2.8), stoneMat);
  centerBase.position.set(0, 4.55, 0);
  const centerMid = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.35, 2.2), trimMat);
  centerMid.position.set(0, 6.02, 0);
  const centerLantern = new THREE.Mesh(new THREE.CylinderGeometry(0.86, 0.92, 0.95, 8), stoneMat);
  centerLantern.position.set(0, 7.12, 0);
  const centerDome = new THREE.Mesh(makeOnionDomeGeometry(0.95, 1.75, 28), goldMat);
  centerDome.position.set(0, 7.55, 0);
  group.add(centerBase, centerMid, centerLantern, centerDome);
  addFinial(group, 0, 9.28, 0, 0.95, goldMat);

  // Small gilded balcony chhatris flanking the central tower
  for (const fx of [-1.85, 1.85]) {
    const ch = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.85, 0.85), trimMat);
    ch.position.set(fx, 4.75, 1.65);
    const cd = new THREE.Mesh(makeOnionDomeGeometry(0.45, 0.72, 16), domeMat);
    cd.position.set(fx, 5.18, 1.65);
    group.add(ch, cd);
    addFinial(group, fx, 5.9, 1.65, 0.35, goldMat);
  }

  // Ceremonial walkway lamp posts using InstancedMesh-style grouped bollards
  for (const lx of [-1.9, 1.9]) {
    for (const lz of [3.9, 5.5, 6.9]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 0.85, 8), trimMat);
      post.position.set(lx, 0.425, lz);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), archGlowMat);
      bulb.position.set(lx, 0.92, lz);
      group.add(post, bulb);
    }
  }

  // Small manicured garden trees flanking palace wings
  const treeMat = new THREE.MeshStandardMaterial({ color: 0x2c5230, roughness: 0.9 });
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5c4330, roughness: 0.95 });
  const treePositions: [number, number][] = [
    [-9.2, 1.5], [-9.2, -1.6], [9.2, 1.5], [9.2, -1.6],
    [-8.8, 4.8], [8.8, 4.8],
  ];
  for (const [tx, tz] of treePositions) {
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.16, 0.9, 8), trunkMat);
    trunk.position.set(tx, 0.45, tz);
    const crown = new THREE.Mesh(new THREE.SphereGeometry(0.75, 12, 10), treeMat);
    crown.scale.set(1, 1.25, 1);
    crown.position.set(tx, 1.4, tz);
    group.add(trunk, crown);
  }

  enableShadows(group, true, true);

  return {
    group,
    cameraPosition: new THREE.Vector3(14, 7.8, 17.5),
    cameraTarget: new THREE.Vector3(0, 2.7, 0),
    minDistance: 8,
    maxDistance: 36,
    animatedObjects: { lampMaterials },
  };
}

/**
 * 2. MURUDESHWAR TEMPLE — Towering 20-Story Raja Gopura & Monumental Coastal Statue
 */
function buildMurudeshwarTemple(tex: ProceduralTexturePack): BuiltMonument {
  const group = new THREE.Group();

  const seaMat = new THREE.MeshStandardMaterial({
    map: tex.water,
    color: 0x1c698c,
    roughness: 0.24,
    metalness: 0.25,
  });
  const cliffMat = new THREE.MeshStandardMaterial({
    color: 0x5d574f,
    roughness: 0.9,
    metalness: 0.04,
  });
  const headlandGrassMat = new THREE.MeshStandardMaterial({
    map: tex.lawn,
    color: 0x4f7d46,
    roughness: 0.94,
  });
  const gopuraMat = new THREE.MeshStandardMaterial({
    map: tex.gopuraTier,
    color: 0xe6ca91,
    roughness: 0.68,
    metalness: 0.08,
  });
  const graniteMat = new THREE.MeshStandardMaterial({
    color: 0xcfc4b0,
    roughness: 0.78,
    metalness: 0.04,
  });
  const statueMat = new THREE.MeshStandardMaterial({
    color: 0xd3dbe3,
    roughness: 0.52,
    metalness: 0.16,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xd8ae48,
    roughness: 0.24,
    metalness: 0.9,
  });

  // Arabian Sea expanse around the peninsula
  const seaGeo = new THREE.CircleGeometry(22, 48);
  seaGeo.rotateX(-Math.PI / 2);
  const seaMesh = new THREE.Mesh(seaGeo, seaMat);
  seaMesh.position.y = -0.35;
  seaMesh.receiveShadow = true;
  group.add(seaMesh);

  // Subtle white surf ring around Kanduka Hill
  const foamGeo = new THREE.RingGeometry(8.8, 9.6, 40);
  foamGeo.rotateX(-Math.PI / 2);
  const foamMat = new THREE.MeshBasicMaterial({
    color: 0xdbeff5,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
  });
  const foam = new THREE.Mesh(foamGeo, foamMat);
  foam.position.set(0.6, -0.32, 0.2);
  foam.scale.set(1.08, 1, 0.85);
  group.add(foam);

  // Peninsula rocky headland base (Kanduka Hill)
  const cliff = new THREE.Mesh(new THREE.CylinderGeometry(8.2, 9.7, 1.3, 18), cliffMat);
  cliff.scale.set(1.12, 1, 0.86);
  cliff.position.set(0.5, 0.25, 0.1);
  group.add(cliff);

  const grassTop = new THREE.Mesh(new THREE.CylinderGeometry(7.7, 8.1, 0.28, 18), headlandGrassMat);
  grassTop.scale.set(1.12, 1, 0.86);
  grassTop.position.set(0.5, 1.0, 0.1);
  group.add(grassTop);

  // Courtyard stone paving
  const court = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.22, 6.4), graniteMat);
  court.position.set(-2.4, 1.15, 0.4);
  group.add(court);

  // 20-STORY RAJA GOPURA (dramatic tapered multi-tiered Dravidian entrance tower)
  const gopura = new THREE.Group();
  gopura.position.set(-4.2, 1.26, 0.6);

  // Massive granite gateway base with dark portal opening
  const gBase = new THREE.Mesh(new THREE.BoxGeometry(3.8, 2.0, 2.8), graniteMat);
  gBase.position.y = 1.0;
  gopura.add(gBase);
  const portal = new THREE.Mesh(
    new THREE.BoxGeometry(1.05, 1.55, 2.88),
    new THREE.MeshStandardMaterial({ color: 0x1a1c22, roughness: 0.9 })
  );
  portal.position.y = 0.78;
  gopura.add(portal);

  // 12 visually crisp stacked receding storeys evoking the towering 20-story gopura
  const tiers = 12;
  let currY = 2.0;
  for (let i = 0; i < tiers; i++) {
    const t = i / (tiers - 1);
    const w = THREE.MathUtils.lerp(3.55, 1.85, t);
    const d = THREE.MathUtils.lerp(2.55, 1.2, t);
    const h = THREE.MathUtils.lerp(0.62, 0.46, t);
    const tierMesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), gopuraMat);
    tierMesh.position.y = currY + h / 2;
    gopura.add(tierMesh);

    // Subtle protruding cornice ledge per tier
    const ledge = new THREE.Mesh(new THREE.BoxGeometry(w + 0.16, 0.08, d + 0.14), graniteMat);
    ledge.position.y = currY + h;
    gopura.add(ledge);
    currY += h;
  }

  // Barrel-vaulted Shala crowning roof
  const shalaGeo = new THREE.CylinderGeometry(0.66, 0.66, 1.95, 18, 1, false, 0, Math.PI);
  shalaGeo.rotateZ(Math.PI / 2);
  const shala = new THREE.Mesh(shalaGeo, gopuraMat);
  shala.position.y = currY + 0.04;
  gopura.add(shala);

  // Row of 7 gilded kalashas along the summit ridge
  for (let k = -3; k <= 3; k++) {
    addFinial(gopura, k * 0.25, currY + 0.7, 0, 0.34, goldMat);
  }
  group.add(gopura);

  // Inner Temple Sanctum / Mandapa next to Gopura
  const mandapa = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.4, 2.6), graniteMat);
  mandapa.position.set(-0.6, 1.92, -1.2);
  const vimana1 = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.7, 1.8), gopuraMat);
  vimana1.position.set(-0.6, 2.95, -1.2);
  const vimana2 = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.55, 1.2), gopuraMat);
  vimana2.position.set(-0.6, 3.55, -1.2);
  const vDome = new THREE.Mesh(new THREE.SphereGeometry(0.55, 16, 12), gopuraMat);
  vDome.position.set(-0.6, 4.05, -1.2);
  group.add(mandapa, vimana1, vimana2, vDome);
  addFinial(group, -0.6, 4.55, -1.2, 0.36, goldMat);

  // MONUMENTAL SEATED SHIVA STATUE on the eastern cliff mound
  const statueHill = new THREE.Mesh(new THREE.CylinderGeometry(2.9, 3.6, 1.3, 16), headlandGrassMat);
  statueHill.position.set(4.3, 1.65, -0.3);
  group.add(statueHill);

  const lotusPlinth = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 2.2, 0.55, 20), graniteMat);
  lotusPlinth.position.set(4.3, 2.55, -0.3);
  group.add(lotusPlinth);

  const statue = new THREE.Group();
  statue.position.set(4.3, 2.82, -0.3);

  // Crossed meditative legs base
  const legs = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.42, 12, 24), statueMat);
  legs.rotation.x = Math.PI / 2;
  legs.scale.set(1.2, 0.9, 0.8);
  legs.position.y = 0.34;
  const lapFill = new THREE.Mesh(new THREE.CylinderGeometry(0.98, 1.22, 0.65, 18), statueMat);
  lapFill.position.y = 0.32;
  // Torso
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.58, 1.85, 18), statueMat);
  torso.position.y = 1.5;
  // Shoulders
  const shoulders = new THREE.Mesh(new THREE.CapsuleGeometry(0.36, 1.35, 8, 14), statueMat);
  shoulders.rotation.z = Math.PI / 2;
  shoulders.position.y = 2.26;
  // Neck & Head
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.3, 0.35, 14), statueMat);
  neck.position.y = 2.58;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.42, 18, 16), statueMat);
  head.scale.set(0.9, 1.08, 0.95);
  head.position.y = 3.0;
  // Jata matted hair crown + crescent moon accent
  const crown = new THREE.Mesh(new THREE.SphereGeometry(0.3, 14, 12), statueMat);
  crown.scale.set(0.95, 1.25, 0.95);
  crown.position.set(0, 3.45, -0.02);
  const crescent = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.03, 8, 16, Math.PI * 1.1), goldMat);
  crescent.position.set(0.24, 3.48, 0.16);
  crescent.rotation.z = -0.5;
  // Upper arms (4 iconic arms silhouette)
  for (const dir of [-1, 1]) {
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 1.0, 6, 10), statueMat);
    arm.position.set(dir * 0.95, 1.75, 0.1);
    arm.rotation.z = dir * 0.25;
    statue.add(arm);

    const upperArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.85, 6, 10), statueMat);
    upperArm.position.set(dir * 1.25, 2.38, -0.08);
    upperArm.rotation.z = dir * -0.5;
    statue.add(upperArm);
  }
  // Trishul staff held gracefully beside the right side
  const staff = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 4.4, 8), goldMat);
  staff.position.set(-1.62, 2.45, 0.05);
  const trident = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.04, 8, 16, Math.PI), goldMat);
  trident.position.set(-1.62, 4.6, 0.05);
  trident.rotation.z = Math.PI;
  const centerProng = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.45, 8), goldMat);
  centerProng.position.set(-1.62, 4.82, 0.05);

  statue.add(legs, lapFill, torso, shoulders, neck, head, crown, crescent, staff, trident, centerProng);
  group.add(statue);

  // Coastal Coconut Palms
  const palmTrunkMat = new THREE.MeshStandardMaterial({ color: 0x7a5c42, roughness: 0.9 });
  const palmLeafMat = new THREE.MeshStandardMaterial({ color: 0x3b6e3c, roughness: 0.85, side: THREE.DoubleSide });
  const palmLocations: [number, number, number][] = [
    [-1.6, 1.15, 2.9], [0.2, 1.15, 3.2], [1.6, 1.15, 2.3],
    [6.6, 1.15, 1.7], [6.2, 1.15, -2.5], [1.8, 1.15, -3.3],
    [-6.6, 1.15, -2.2], [-6.8, 1.15, 2.2],
  ];
  for (const [px, py, pz] of palmLocations) {
    const h = 2.0 + Math.abs(Math.sin(px * 2.1)) * 0.85;
    const palm = new THREE.Group();
    palm.position.set(px, py, pz);
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.12, h, 8), palmTrunkMat);
    trunk.position.y = h / 2;
    trunk.rotation.z = Math.sin(px + pz) * 0.09;
    palm.add(trunk);
    for (let f = 0; f < 6; f++) {
      const ang = (f / 6) * Math.PI * 2;
      const frond = new THREE.Mesh(new THREE.ConeGeometry(0.24, 1.15, 5), palmLeafMat);
      frond.scale.set(0.7, 1, 0.25);
      frond.position.set(Math.cos(ang) * 0.48, h + 0.05, Math.sin(ang) * 0.48);
      frond.rotation.z = -Math.cos(ang) * 1.15;
      frond.rotation.x = Math.sin(ang) * 1.15;
      palm.add(frond);
    }
    group.add(palm);
  }

  enableShadows(group, true, true);
  seaMesh.castShadow = false;

  return {
    group,
    cameraPosition: new THREE.Vector3(10.5, 7.6, 16.5),
    cameraTarget: new THREE.Vector3(-0.3, 3.6, 0),
    minDistance: 8,
    maxDistance: 36,
    animatedObjects: { waterMesh: seaMesh },
  };
}

/**
 * 3. YANA CAVES — Bhairaveshwara & Mohini Karst Limestone Monoliths
 */
function buildYanaCaves(tex: ProceduralTexturePack): BuiltMonument {
  const group = new THREE.Group();
  const lampMaterials: THREE.MeshStandardMaterial[] = [];

  const rockMat = new THREE.MeshStandardMaterial({
    map: tex.karstRock,
    color: 0x3a404a,
    roughness: 0.92,
    metalness: 0.06,
    flatShading: true,
  });
  const darkCaveMat = new THREE.MeshStandardMaterial({
    color: 0x0d1015,
    roughness: 0.98,
  });
  const forestGroundMat = new THREE.MeshStandardMaterial({
    map: tex.lawn,
    color: 0x345836,
    roughness: 0.96,
  });
  const stairStoneMat = new THREE.MeshStandardMaterial({
    color: 0x8e8679,
    roughness: 0.9,
  });
  const woodMat = new THREE.MeshStandardMaterial({
    color: 0x5d4430,
    roughness: 0.9,
  });
  const shrineGlowMat = new THREE.MeshStandardMaterial({
    color: 0xffc66e,
    emissive: 0xe68422,
    emissiveIntensity: 1.15,
    roughness: 0.3,
  });
  lampMaterials.push(shrineGlowMat);

  // Sculpted Western Ghats sloping terrain mound
  const baseGeo = new THREE.CylinderGeometry(11.5, 13.5, 1.4, 24);
  const base = new THREE.Mesh(baseGeo, forestGroundMat);
  base.position.y = -0.7;
  base.receiveShadow = true;
  group.add(base);

  addContactShadow(group, tex.shadowDisc, 15, 12, 0.02);

  // Helper for jagged karst limestone rock spire using displaced cone geometry
  const makeSpire = (radius: number, height: number, seed: number): THREE.Mesh => {
    const geo = new THREE.CylinderGeometry(radius * 0.16, radius, height, 11, 8);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i);
      const vy = pos.getY(i);
      const vz = pos.getZ(i);
      const t = (vy + height / 2) / height; // 0 bottom .. 1 top
      const angle = Math.atan2(vz, vx);
      const ridge = 1 + Math.sin(angle * 5 + seed) * 0.24 + Math.cos(vy * 0.8 + seed * 2) * 0.14;
      const taper = THREE.MathUtils.lerp(1.05, 0.72, t);
      pos.setXYZ(i, vx * ridge * taper, vy, vz * ridge * taper * 0.88);
    }
    geo.computeVertexNormals();
    return new THREE.Mesh(geo, rockMat);
  };

  // BHAIREVESWARA SHIKHARA (primary central ~120m cluster)
  const mainPeak = makeSpire(2.35, 9.6, 1.2);
  mainPeak.position.set(-0.3, 4.6, -0.4);
  const leftFin = makeSpire(1.45, 7.1, 2.7);
  leftFin.position.set(-2.3, 3.3, -0.1);
  leftFin.rotation.z = 0.08;
  const rightFin = makeSpire(1.3, 6.4, 4.1);
  rightFin.position.set(1.55, 2.9, 0.15);
  rightFin.rotation.z = -0.07;
  const backRidge = makeSpire(1.9, 7.5, 5.5);
  backRidge.position.set(-0.9, 3.6, -1.8);
  group.add(mainPeak, leftFin, rightFin, backRidge);

  // MOHINI SHIKHARA (secondary sharp spire beside it)
  const mohiniMain = makeSpire(1.4, 6.9, 7.3);
  mohiniMain.position.set(4.5, 3.2, -1.1);
  mohiniMain.rotation.z = -0.04;
  const mohiniSide = makeSpire(0.95, 4.8, 9.1);
  mohiniSide.position.set(5.7, 2.2, -0.6);
  group.add(mohiniMain, mohiniSide);

  // Recessed cave entrance arch with sacred shrine lamp
  const caveMouth = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.15, 2.2, 12), darkCaveMat);
  caveMouth.scale.set(1.15, 1, 0.8);
  caveMouth.position.set(-0.1, 0.95, 1.35);
  const caveArchTop = new THREE.Mesh(new THREE.TorusGeometry(0.98, 0.36, 8, 14, Math.PI), rockMat);
  caveArchTop.position.set(-0.1, 1.45, 1.72);
  const shrineLamp = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), shrineGlowMat);
  shrineLamp.position.set(-0.1, 0.85, 1.45);
  group.add(caveMouth, caveArchTop, shrineLamp);

  // Winding stone pilgrimage staircase with timber handrails
  for (let s = 0; s < 10; s++) {
    const step = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.16, 0.52), stairStoneMat);
    const sz = 2.0 + s * 0.48;
    const sx = -0.1 + Math.sin(s * 0.45) * 0.38;
    step.position.set(sx, 0.65 - s * 0.065, sz);
    group.add(step);

    if (s % 2 === 0) {
      for (const side of [-0.92, 0.92]) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.68, 6), woodMat);
        post.position.set(sx + side, 0.95 - s * 0.065, sz);
        group.add(post);
      }
    }
  }

  // Dense Western Ghats Rainforest Canopy (InstancedMesh for crisp performance)
  const treeCount = 46;
  const crownGeo = new THREE.DodecahedronGeometry(0.95, 1);
  const crownMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.9,
    metalness: 0.0,
    flatShading: true,
  });
  const trunkGeo = new THREE.CylinderGeometry(0.11, 0.16, 1.35, 6);
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x4c3a2c, roughness: 0.95 });

  const crowns = new THREE.InstancedMesh(crownGeo, crownMat, treeCount);
  const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, treeCount);
  const dummy = new THREE.Object3D();
  const palette = [0x26512c, 0x326636, 0x1f4226, 0x417440, 0x2c5934];
  const color = new THREE.Color();

  for (let i = 0; i < treeCount; i++) {
    const angle = (i / treeCount) * Math.PI * 2 + (i % 3) * 0.12;
    const dist = 4.6 + (i % 5) * 1.15;
    let tx = Math.cos(angle) * dist;
    let tz = Math.sin(angle) * dist;
    // Keep front staircase corridor clear
    if (tz > 1.8 && Math.abs(tx) < 2.2) {
      tx += tx >= 0 ? 2.8 : -2.8;
    }
    // Keep Mohini rock clear
    if (tx > 3.2 && tx < 6.4 && tz > -2.5 && tz < 0.8) {
      tz += 2.6;
    }
    const sc = 0.78 + ((i * 37) % 10) * 0.06;
    dummy.position.set(tx, 0.65 * sc, tz);
    dummy.scale.set(sc, sc, sc);
    dummy.rotation.set(0, angle, 0);
    dummy.updateMatrix();
    trunks.setMatrixAt(i, dummy.matrix);

    dummy.position.set(tx, 1.45 * sc + (i % 3) * 0.2, tz);
    dummy.scale.set(sc * 1.18, sc * 0.95, sc * 1.15);
    dummy.updateMatrix();
    crowns.setMatrixAt(i, dummy.matrix);
    color.setHex(palette[i % palette.length]);
    crowns.setColorAt(i, color);
  }
  trunks.instanceMatrix.needsUpdate = true;
  crowns.instanceMatrix.needsUpdate = true;
  if (crowns.instanceColor) crowns.instanceColor.needsUpdate = true;
  trunks.computeBoundingSphere();
  crowns.computeBoundingSphere();
  group.add(trunks, crowns);

  enableShadows(group, true, true);

  return {
    group,
    cameraPosition: new THREE.Vector3(10.5, 6.2, 14.5),
    cameraTarget: new THREE.Vector3(0.4, 3.6, -0.4),
    minDistance: 7.5,
    maxDistance: 32,
    animatedObjects: { lampMaterials },
  };
}

/**
 * 4. TAJ MAHAL — Makrana Marble Mausoleum, Minarets & Charbagh Reflecting Pool
 */
function buildTajMahal(tex: ProceduralTexturePack): BuiltMonument {
  const group = new THREE.Group();

  const marbleMat = new THREE.MeshStandardMaterial({
    map: tex.marble,
    color: 0xfaf6ef,
    roughness: 0.42,
    metalness: 0.04,
  });
  const sandstoneMat = new THREE.MeshStandardMaterial({
    map: tex.sandstone,
    color: 0xa6503a,
    roughness: 0.8,
    metalness: 0.02,
  });
  const recessArchMat = new THREE.MeshStandardMaterial({
    color: 0x3b3835,
    roughness: 0.92,
  });
  const trimInlayMat = new THREE.MeshStandardMaterial({
    color: 0xd6c7ad,
    roughness: 0.55,
    metalness: 0.05,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xd4a948,
    roughness: 0.22,
    metalness: 0.92,
  });
  const lawnMat = new THREE.MeshStandardMaterial({
    map: tex.lawn,
    color: 0x4c7446,
    roughness: 0.95,
  });
  const poolMat = new THREE.MeshStandardMaterial({
    map: tex.water,
    color: 0x3f849c,
    roughness: 0.14,
    metalness: 0.3,
  });

  // Outer Charbagh garden terrace
  const gardenBase = new THREE.Mesh(new THREE.BoxGeometry(18, 0.3, 20), sandstoneMat);
  gardenBase.position.set(0, -0.15, 2.2);
  gardenBase.receiveShadow = true;
  group.add(gardenBase);

  // Two symmetric lawn quadrants framing reflecting pool
  const leftGrass = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.06, 9.6), lawnMat);
  leftGrass.position.set(-4.3, 0.03, 6.2);
  const rightGrass = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.06, 9.6), lawnMat);
  rightGrass.position.set(4.3, 0.03, 6.2);
  group.add(leftGrass, rightGrass);

  // Axial Charbagh reflecting pool with raised marble rim
  const poolRim = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.12, 9.6), marbleMat);
  poolRim.position.set(0, 0.06, 6.2);
  const waterMesh = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.14, 9.2), poolMat);
  waterMesh.position.set(0, 0.075, 6.2);
  group.add(poolRim, waterMesh);

  // Small central Al-Hawd al-Kawthar marble tank platform
  const tankRim = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.22, 2.2), marbleMat);
  tankRim.position.set(0, 0.11, 6.2);
  group.add(tankRim);

  // Cypress avenue bordering the reflecting pool
  const cypressMat = new THREE.MeshStandardMaterial({ color: 0x26482b, roughness: 0.9 });
  for (let i = 0; i < 6; i++) {
    const cz = 2.6 + i * 1.45;
    if (Math.abs(cz - 6.2) < 0.7) continue;
    for (const side of [-1.75, 1.75]) {
      const cy = new THREE.Mesh(new THREE.ConeGeometry(0.24, 1.45, 9), cypressMat);
      cy.position.set(side, 0.85, cz);
      group.add(cy);
    }
  }

  // Elevated Red Sandstone Plinth behind garden
  const redPlinth = new THREE.Mesh(new THREE.BoxGeometry(15.6, 0.52, 10.6), sandstoneMat);
  redPlinth.position.set(0, 0.26, -3.2);
  group.add(redPlinth);

  // Iconic square White Makrana Marble Platform
  const marblePlatform = new THREE.Mesh(new THREE.BoxGeometry(11.6, 0.75, 10.0), marbleMat);
  marblePlatform.position.set(0, 0.88, -3.2);
  group.add(marblePlatform);

  addContactShadow(group, tex.shadowDisc, 12.2, 10.8, 1.26);

  // Main Mausoleum (chamfered square body)
  const tombGroup = new THREE.Group();
  tombGroup.position.set(0, 1.25, -3.2);

  const tombShape = new THREE.Shape();
  const s = 3.25;
  const c = 0.9;
  tombShape.moveTo(-s + c, -s);
  tombShape.lineTo(s - c, -s);
  tombShape.lineTo(s, -s + c);
  tombShape.lineTo(s, s - c);
  tombShape.lineTo(s - c, s);
  tombShape.lineTo(-s + c, s);
  tombShape.lineTo(-s, s - c);
  tombShape.lineTo(-s, -s + c);
  tombShape.closePath();

  const tombGeo = new THREE.ExtrudeGeometry(tombShape, {
    depth: 3.8,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.06,
    bevelSegments: 2,
  });
  tombGeo.rotateX(-Math.PI / 2);
  const tombBody = new THREE.Mesh(tombGeo, marbleMat);
  tombGroup.add(tombBody);

  // Four monumental Pishtaq projecting arched frames (N, S, E, W)
  const angles = [0, Math.PI / 2, Math.PI, -Math.PI / 2];
  for (const ang of angles) {
    const face = new THREE.Group();
    face.rotation.y = ang;
    const pishtaq = new THREE.Mesh(new THREE.BoxGeometry(2.65, 4.65, 0.42), marbleMat);
    pishtaq.position.set(0, 2.32, 3.22);
    const frameBand = new THREE.Mesh(new THREE.BoxGeometry(2.42, 4.4, 0.45), trimInlayMat);
    frameBand.position.set(0, 2.28, 3.21);
    const archVoid = new THREE.Mesh(new THREE.BoxGeometry(1.58, 2.95, 0.48), recessArchMat);
    archVoid.position.set(0, 1.48, 3.22);
    const archDomeVoid = new THREE.Mesh(
      new THREE.CylinderGeometry(0.79, 0.79, 0.48, 16, 1, false, 0, Math.PI),
      recessArchMat
    );
    archDomeVoid.rotation.z = Math.PI / 2;
    archDomeVoid.rotation.y = Math.PI / 2;
    archDomeVoid.position.set(0, 2.95, 3.22);

    // Flanking stacked side niche bays
    for (const sx of [-1.85, 1.85]) {
      for (const ny of [0.95, 2.65]) {
        const niche = new THREE.Mesh(new THREE.BoxGeometry(0.68, 1.1, 0.2), recessArchMat);
        niche.position.set(sx, ny, 3.25);
        face.add(niche);
      }
    }
    face.add(pishtaq, frameBand, archVoid, archDomeVoid);
    tombGroup.add(face);
  }

  // Parapet cornice trim
  const roofCap = new THREE.Mesh(new THREE.BoxGeometry(6.0, 0.18, 6.0), trimInlayMat);
  roofCap.position.y = 3.92;
  tombGroup.add(roofCap);

  // High Cylindrical Drum + Iconic Double Onion Dome + Inverted Lotus + Finial
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(1.62, 1.72, 1.45, 32), marbleMat);
  drum.position.y = 4.68;
  const drumBand = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.75, 0.14, 32), trimInlayMat);
  drumBand.position.y = 4.02;
  const dome = new THREE.Mesh(makeOnionDomeGeometry(1.98, 3.05, 36), marbleMat);
  dome.position.y = 5.22;
  tombGroup.add(drum, drumBand, dome);
  addFinial(tombGroup, 0, 8.26, 0, 1.15, goldMat);

  // Four Corner Chhatris (octagonal domed pavilions)
  const chhatriOffsets: [number, number][] = [
    [-2.05, -2.05],
    [2.05, -2.05],
    [-2.05, 2.05],
    [2.05, 2.05],
  ];
  const chDomeGeo = makeOnionDomeGeometry(0.66, 0.92, 20);
  for (const [cx, cz] of chhatriOffsets) {
    const ch = new THREE.Group();
    ch.position.set(cx, 3.95, cz);
    const floor = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.72, 0.16, 8), marbleMat);
    const eave = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.76, 0.12, 8), trimInlayMat);
    eave.position.y = 1.02;
    for (let p = 0; p < 8; p++) {
      const a = (p / 8) * Math.PI * 2;
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.98, 8), marbleMat);
      col.position.set(Math.cos(a) * 0.56, 0.52, Math.sin(a) * 0.56);
      ch.add(col);
    }
    const cd = new THREE.Mesh(chDomeGeo, marbleMat);
    cd.position.y = 1.06;
    ch.add(floor, eave, cd);
    addFinial(ch, 0, 1.98, 0, 0.42, goldMat);
    tombGroup.add(ch);
  }
  group.add(tombGroup);

  // Four Free-Standing Tapering Minarets (tilted very subtly outward for authenticity)
  const minCoords: [number, number, number, number][] = [
    [-5.2, -7.5, -0.025, -0.025],
    [5.2, -7.5, 0.025, -0.025],
    [-5.2, 1.1, -0.025, 0.025],
    [5.2, 1.1, 0.025, 0.025],
  ];
  const minDomeGeo = makeOnionDomeGeometry(0.42, 0.62, 16);
  for (const [mx, mz, tiltX, tiltZ] of minCoords) {
    const minaret = new THREE.Group();
    minaret.position.set(mx, 1.25, mz);
    minaret.rotation.z = -tiltX;
    minaret.rotation.x = tiltZ;

    const mBase = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.62, 0.4, 8), marbleMat);
    mBase.position.y = 0.2;
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.5, 5.2, 20), marbleMat);
    shaft.position.y = 3.0;
    minaret.add(mBase, shaft);

    // Three projecting balconies
    for (const [by, br] of [[2.1, 0.6], [3.8, 0.54], [5.45, 0.48]]) {
      const bal = new THREE.Mesh(new THREE.CylinderGeometry(br, br * 0.85, 0.16, 18), trimInlayMat);
      bal.position.y = by;
      minaret.add(bal);
    }

    // Open chhatri top on minaret
    for (let p = 0; p < 6; p++) {
      const a = (p / 6) * Math.PI * 2;
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.56, 6), marbleMat);
      col.position.set(Math.cos(a) * 0.28, 5.76, Math.sin(a) * 0.28);
      minaret.add(col);
    }
    const md = new THREE.Mesh(minDomeGeo, marbleMat);
    md.position.y = 6.02;
    minaret.add(md);
    addFinial(minaret, 0, 6.64, 0, 0.34, goldMat);

    group.add(minaret);
  }

  enableShadows(group, true, true);
  waterMesh.castShadow = false;

  return {
    group,
    cameraPosition: new THREE.Vector3(11.8, 7.6, 16.5),
    cameraTarget: new THREE.Vector3(0, 3.3, -1.6),
    minDistance: 8,
    maxDistance: 36,
    animatedObjects: { waterMesh },
  };
}

export function buildMonumentModel(key: ModelKey, tex: ProceduralTexturePack): BuiltMonument {
  switch (key) {
    case 'mysore-palace':
      return buildMysorePalace(tex);
    case 'murudeshwar-temple':
      return buildMurudeshwarTemple(tex);
    case 'yana-caves':
      return buildYanaCaves(tex);
    case 'taj-mahal':
      return buildTajMahal(tex);
  }
}

export function disposeObject3D(obj: THREE.Object3D) {
  obj.traverse((child) => {
    const mesh = child as THREE.Mesh;
    if (mesh.isMesh) {
      mesh.geometry?.dispose();
      if (Array.isArray(mesh.material)) {
        mesh.material.forEach((m) => m.dispose());
      } else {
        mesh.material?.dispose();
      }
    }
  });
}
