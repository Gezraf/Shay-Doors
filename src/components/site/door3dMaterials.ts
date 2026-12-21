import * as THREE from "three";

export type DoorFinishId = "wood-slat" | "matte-black" | "porcelain" | "glass";

export type DoorMaterialsBundle = {
  wallPortal: THREE.MeshStandardMaterial;
  floorStone: THREE.MeshStandardMaterial;
  threshold: THREE.MeshStandardMaterial;
  interiorWall: THREE.MeshStandardMaterial;
  interiorFloor: THREE.MeshStandardMaterial;
  interiorCeiling: THREE.MeshStandardMaterial;
  hiddenFrame: THREE.MeshStandardMaterial;
  gasket: THREE.MeshStandardMaterial;
  steel: THREE.MeshStandardMaterial;
  pullHandle: THREE.MeshPhysicalMaterial;
  doorInterior: THREE.MeshStandardMaterial;
  woodSlat: THREE.MeshPhysicalMaterial;
  matteBlackSlat: THREE.MeshPhysicalMaterial;
  slatBack: THREE.MeshStandardMaterial;
  porcelain: THREE.MeshPhysicalMaterial;
  glass: THREE.MeshPhysicalMaterial;
  glassTrim: THREE.MeshStandardMaterial;
  downlightBezel: THREE.MeshStandardMaterial;
  downlightLens: THREE.MeshStandardMaterial;
  dispose: () => void;
};

/** Deterministic pseudo-random generator for reproducible procedural textures */
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  return [canvas, ctx];
}

function configureTexture(
  canvas: HTMLCanvasElement,
  isColor: boolean,
  anisotropy = 4,
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = anisotropy;
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/** Rich espresso-walnut horizontal wood grain matching Shay's alu_32 / alu_30 doors */
function createWoodTextures() {
  const size = 512;
  const rand = mulberry32(1337);
  const [colCanvas, col] = makeCanvas(size, size);
  const [bumpCanvas, bump] = makeCanvas(size, size);

  col.fillStyle = "#4d2a1b";
  col.fillRect(0, 0, size, size);
  bump.fillStyle = "#808080";
  bump.fillRect(0, 0, size, size);

  // Broad warm tonal bands along horizontal grain
  for (let y = 0; y < size; y += 2) {
    const wave =
      Math.sin((y / size) * Math.PI * 10) * 0.5 +
      Math.sin((y / size) * Math.PI * 26 + 1.3) * 0.3 +
      (rand() - 0.5) * 0.45;
    const r = Math.round(74 + wave * 20);
    const g = Math.round(42 + wave * 12);
    const b = Math.round(28 + wave * 8);
    col.fillStyle = `rgb(${r},${g},${b})`;
    col.fillRect(0, y, size, 2);

    const bv = Math.round(128 + wave * 34);
    bump.fillStyle = `rgb(${bv},${bv},${bv})`;
    bump.fillRect(0, y, size, 2);
  }

  // Fine elongated wood fiber streaks
  for (let i = 0; i < 650; i++) {
    const y = rand() * size;
    const h = 0.6 + rand() * 1.9;
    const dark = rand() > 0.38;
    const alpha = 0.08 + rand() * 0.2;
    col.fillStyle = dark
      ? `rgba(28, 13, 8, ${alpha})`
      : `rgba(128, 76, 48, ${alpha * 0.85})`;
    const x = rand() * size;
    const len = 70 + rand() * 340;
    col.fillRect(x, y, len, h);
    if (x + len > size) col.fillRect(0, y, x + len - size, h);

    bump.fillStyle = dark
      ? `rgba(60, 60, 60, ${alpha * 0.9})`
      : `rgba(195, 195, 195, ${alpha * 0.65})`;
    bump.fillRect(x, y, len, h);
    if (x + len > size) bump.fillRect(0, y, x + len - size, h);
  }

  // Subtle architectural cathedral wood grain curves
  col.lineWidth = 1.1;
  bump.lineWidth = 1.1;
  for (let i = 0; i < 24; i++) {
    const baseY = rand() * size;
    const amp = 2 + rand() * 6;
    const freq = 1 + Math.floor(rand() * 2);
    const phase = rand() * Math.PI * 2;
    col.strokeStyle = `rgba(26, 12, 7, ${0.1 + rand() * 0.14})`;
    bump.strokeStyle = `rgba(75, 75, 75, ${0.14 + rand() * 0.14})`;
    col.beginPath();
    bump.beginPath();
    for (let x = 0; x <= size; x += 8) {
      const yy = baseY + Math.sin((x / size) * Math.PI * 2 * freq + phase) * amp;
      if (x === 0) {
        col.moveTo(x, yy);
        bump.moveTo(x, yy);
      } else {
        col.lineTo(x, yy);
        bump.lineTo(x, yy);
      }
    }
    col.stroke();
    bump.stroke();
  }

  return {
    map: configureTexture(colCanvas, true),
    bumpMap: configureTexture(bumpCanvas, false),
  };
}

/** Fine anodized brushed-metal micro texture for matte black aluminum */
function createBrushedMetalBump() {
  const size = 256;
  const rand = mulberry32(4242);
  const [canvas, ctx] = makeCanvas(size, size);
  ctx.fillStyle = "#808080";
  ctx.fillRect(0, 0, size, size);
  for (let y = 0; y < size; y++) {
    const v = 114 + Math.round(rand() * 28);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(0, y, size, 1);
  }
  for (let i = 0; i < 220; i++) {
    const v = rand() > 0.5 ? 165 : 92;
    ctx.fillStyle = `rgba(${v},${v},${v},0.16)`;
    ctx.fillRect(rand() * size, rand() * size, 40 + rand() * 140, 1);
  }
  return configureTexture(canvas, false);
}

/** Sintered dark basalt granite porcelain matching Shay's porc_lrxcgv door */
function createPorcelainTextures() {
  const size = 512;
  const rand = mulberry32(9001);
  const [colCanvas, col] = makeCanvas(size, size);
  const [roughCanvas, rough] = makeCanvas(size, size);
  const [bumpCanvas, bump] = makeCanvas(size, size);

  col.fillStyle = "#262b33";
  col.fillRect(0, 0, size, size);
  rough.fillStyle = "#868686";
  rough.fillRect(0, 0, size, size);
  bump.fillStyle = "#808080";
  bump.fillRect(0, 0, size, size);

  // Soft mineral clouding across the slab
  for (let i = 0; i < 190; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 24 + rand() * 96;
    const light = rand() > 0.45;
    const grad = col.createRadialGradient(x, y, 0, x, y, r);
    if (light) {
      grad.addColorStop(0, `rgba(68, 76, 88, ${0.06 + rand() * 0.08})`);
    } else {
      grad.addColorStop(0, `rgba(22, 26, 32, ${0.08 + rand() * 0.1})`);
    }
    grad.addColorStop(1, "rgba(0,0,0,0)");
    col.fillStyle = grad;
    col.fillRect(x - r, y - r, r * 2, r * 2);

    const rg = rough.createRadialGradient(x, y, 0, x, y, r);
    const rv = light ? 156 : 108;
    rg.addColorStop(0, `rgba(${rv},${rv},${rv},0.18)`);
    rg.addColorStop(1, "rgba(0,0,0,0)");
    rough.fillStyle = rg;
    rough.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // Subtle sintered-stone mineral flecks
  for (let i = 0; i < 3200; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const s = 1 + rand() * 2.2;
    const bright = rand() > 0.52;
    col.fillStyle = bright
      ? `rgba(110, 118, 130, ${0.04 + rand() * 0.08})`
      : `rgba(15, 18, 22, ${0.06 + rand() * 0.1})`;
    col.fillRect(x, y, s, s);
    bump.fillStyle = bright ? "rgba(160,160,160,0.18)" : "rgba(95,95,95,0.18)";
    bump.fillRect(x, y, s, s);
  }

  // Delicate architectural hairline stone veins
  for (let i = 0; i < 9; i++) {
    let x = rand() * size;
    let y = rand() * size;
    const angle = (rand() - 0.5) * 0.9;
    col.strokeStyle = `rgba(128, 138, 152, ${0.07 + rand() * 0.09})`;
    col.lineWidth = 0.8 + rand() * 1.4;
    col.beginPath();
    col.moveTo(x, y);
    for (let s = 0; s < 16; s++) {
      x += Math.cos(angle) * 28 + (rand() - 0.5) * 18;
      y += Math.sin(angle) * 28 + (rand() - 0.5) * 16;
      col.lineTo(x, y);
    }
    col.stroke();
  }

  return {
    map: configureTexture(colCanvas, true),
    roughnessMap: configureTexture(roughCanvas, false),
    bumpMap: configureTexture(bumpCanvas, false),
  };
}

/** Warm architectural troweled ivory stucco texture for recessed alcove wall */
function createStuccoTextures(baseHex: string, seed: number) {
  const size = 512;
  const rand = mulberry32(seed);
  const [colCanvas, col] = makeCanvas(size, size);
  const [bumpCanvas, bump] = makeCanvas(size, size);

  col.fillStyle = baseHex;
  col.fillRect(0, 0, size, size);
  bump.fillStyle = "#808080";
  bump.fillRect(0, 0, size, size);

  for (let i = 0; i < 240; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 18 + rand() * 68;
    const g = col.createRadialGradient(x, y, 0, x, y, r);
    const bright = rand() > 0.48;
    g.addColorStop(0, bright ? "rgba(255,252,246,0.06)" : "rgba(155,146,132,0.06)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    col.fillStyle = g;
    col.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // Fine mineral plaster grains
  for (let i = 0; i < 4500; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const s = 1 + rand() * 1.8;
    const light = rand() > 0.5;
    col.fillStyle = light ? "rgba(255,255,255,0.06)" : "rgba(120,112,100,0.06)";
    col.fillRect(x, y, s, s);
    bump.fillStyle = light ? "rgba(175,175,175,0.22)" : "rgba(85,85,85,0.22)";
    bump.fillRect(x, y, s, s);
  }

  return {
    map: configureTexture(colCanvas, true),
    bumpMap: configureTexture(bumpCanvas, false),
  };
}

/** Pale limestone / travertine tile surface */
function createStoneFloorTextures() {
  const size = 512;
  const rand = mulberry32(7711);
  const [colCanvas, col] = makeCanvas(size, size);
  const [bumpCanvas, bump] = makeCanvas(size, size);

  col.fillStyle = "#cbc3b5";
  col.fillRect(0, 0, size, size);
  bump.fillStyle = "#808080";
  bump.fillRect(0, 0, size, size);

  for (let i = 0; i < 180; i++) {
    const y = rand() * size;
    const h = 4 + rand() * 18;
    const bright = rand() > 0.5;
    col.fillStyle = bright
      ? `rgba(228, 222, 210, ${0.06 + rand() * 0.1})`
      : `rgba(148, 138, 122, ${0.06 + rand() * 0.1})`;
    col.fillRect(0, y, size, h);
    bump.fillStyle = bright ? "rgba(148,148,148,0.14)" : "rgba(104,104,104,0.14)";
    bump.fillRect(0, y, size, h);
  }

  for (let i = 0; i < 2400; i++) {
    const x = rand() * size;
    const y = rand() * size;
    col.fillStyle =
      rand() > 0.5 ? "rgba(250,246,238,0.08)" : "rgba(118,108,94,0.09)";
    col.fillRect(x, y, 2 + rand() * 4, 1 + rand() * 2);
  }

  return {
    map: configureTexture(colCanvas, true),
    bumpMap: configureTexture(bumpCanvas, false),
  };
}

export function createDoorMaterials(): DoorMaterialsBundle {
  const wood = createWoodTextures();
  const brushedBump = createBrushedMetalBump();
  const porc = createPorcelainTextures();
  const stucco = createStuccoTextures("#cec6ba", 5150);
  const intWallTex = createStuccoTextures("#dfd6c7", 6260);
  const stoneFloor = createStoneFloorTextures();

  const textures: THREE.Texture[] = [
    wood.map,
    wood.bumpMap,
    brushedBump,
    porc.map,
    porc.roughnessMap,
    porc.bumpMap,
    stucco.map,
    stucco.bumpMap,
    intWallTex.map,
    intWallTex.bumpMap,
    stoneFloor.map,
    stoneFloor.bumpMap,
  ];

  const wallPortal = new THREE.MeshStandardMaterial({
    map: stucco.map,
    bumpMap: stucco.bumpMap,
    bumpScale: 0.008,
    roughness: 0.88,
    metalness: 0.0,
    envMapIntensity: 0.45,
  });

  const floorStone = new THREE.MeshStandardMaterial({
    map: stoneFloor.map,
    bumpMap: stoneFloor.bumpMap,
    bumpScale: 0.007,
    color: "#bdb4a6",
    roughness: 0.76,
    metalness: 0.0,
    envMapIntensity: 0.42,
  });

  const threshold = new THREE.MeshStandardMaterial({
    color: "#151a24",
    metalness: 0.72,
    roughness: 0.34,
    bumpMap: brushedBump,
    bumpScale: 0.001,
    envMapIntensity: 1.0,
  });

  const interiorWall = new THREE.MeshStandardMaterial({
    map: intWallTex.map,
    bumpMap: intWallTex.bumpMap,
    bumpScale: 0.004,
    roughness: 0.86,
    metalness: 0.0,
    envMapIntensity: 0.35,
  });

  const interiorFloor = new THREE.MeshStandardMaterial({
    color: "#c6bdae",
    bumpMap: stoneFloor.bumpMap,
    bumpScale: 0.004,
    roughness: 0.68,
    metalness: 0.0,
    envMapIntensity: 0.4,
  });

  const interiorCeiling = new THREE.MeshStandardMaterial({
    color: "#e2dad0",
    roughness: 0.92,
    metalness: 0.0,
    envMapIntensity: 0.22,
  });

  const hiddenFrame = new THREE.MeshStandardMaterial({
    color: "#111620",
    metalness: 0.62,
    roughness: 0.42,
    envMapIntensity: 0.85,
  });

  const gasket = new THREE.MeshStandardMaterial({
    color: "#090c12",
    roughness: 0.9,
    metalness: 0.0,
  });

  const steel = new THREE.MeshStandardMaterial({
    color: "#d4dae2",
    metalness: 0.94,
    roughness: 0.22,
    bumpMap: brushedBump,
    bumpScale: 0.0012,
    envMapIntensity: 1.35,
  });

  const pullHandle = new THREE.MeshPhysicalMaterial({
    color: "#1a202c",
    metalness: 0.74,
    roughness: 0.24,
    clearcoat: 0.28,
    clearcoatRoughness: 0.24,
    bumpMap: brushedBump,
    bumpScale: 0.0012,
    envMapIntensity: 1.5,
  });

  const doorInterior = new THREE.MeshStandardMaterial({
    color: "#222731",
    metalness: 0.22,
    roughness: 0.48,
    envMapIntensity: 0.65,
  });

  const woodSlat = new THREE.MeshPhysicalMaterial({
    map: wood.map,
    bumpMap: wood.bumpMap,
    bumpScale: 0.005,
    roughness: 0.36,
    metalness: 0.08,
    clearcoat: 0.28,
    clearcoatRoughness: 0.3,
    envMapIntensity: 0.85,
  });

  const matteBlackSlat = new THREE.MeshPhysicalMaterial({
    color: "#19202b",
    bumpMap: brushedBump,
    bumpScale: 0.0022,
    roughness: 0.34,
    metalness: 0.68,
    clearcoat: 0.16,
    clearcoatRoughness: 0.32,
    envMapIntensity: 1.35,
  });

  const slatBack = new THREE.MeshStandardMaterial({
    color: "#0b0e14",
    roughness: 0.82,
    metalness: 0.12,
    envMapIntensity: 0.3,
  });

  const porcelain = new THREE.MeshPhysicalMaterial({
    map: porc.map,
    roughnessMap: porc.roughnessMap,
    bumpMap: porc.bumpMap,
    bumpScale: 0.006,
    roughness: 0.62,
    metalness: 0.06,
    clearcoat: 0.1,
    clearcoatRoughness: 0.45,
    envMapIntensity: 0.72,
  });

  const glass = new THREE.MeshPhysicalMaterial({
    color: "#0e1d30",
    metalness: 0.18,
    roughness: 0.05,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    reflectivity: 0.98,
    envMapIntensity: 1.95,
  });

  const glassTrim = new THREE.MeshStandardMaterial({
    color: "#bcc6d4",
    metalness: 0.92,
    roughness: 0.22,
    bumpMap: brushedBump,
    bumpScale: 0.0008,
    envMapIntensity: 1.4,
  });

  const downlightBezel = new THREE.MeshStandardMaterial({
    color: "#161b24",
    metalness: 0.78,
    roughness: 0.32,
  });

  const downlightLens = new THREE.MeshStandardMaterial({
    color: "#fff1d6",
    emissive: new THREE.Color("#ffdca6"),
    emissiveIntensity: 2.2,
    roughness: 0.18,
    metalness: 0.0,
  });

  const allMaterials: THREE.Material[] = [
    wallPortal,
    floorStone,
    threshold,
    interiorWall,
    interiorFloor,
    interiorCeiling,
    hiddenFrame,
    gasket,
    steel,
    pullHandle,
    doorInterior,
    woodSlat,
    matteBlackSlat,
    slatBack,
    porcelain,
    glass,
    glassTrim,
    downlightBezel,
    downlightLens,
  ];

  return {
    wallPortal,
    floorStone,
    threshold,
    interiorWall,
    interiorFloor,
    interiorCeiling,
    hiddenFrame,
    gasket,
    steel,
    pullHandle,
    doorInterior,
    woodSlat,
    matteBlackSlat,
    slatBack,
    porcelain,
    glass,
    glassTrim,
    downlightBezel,
    downlightLens,
    dispose: () => {
      allMaterials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
    },
  };
}
