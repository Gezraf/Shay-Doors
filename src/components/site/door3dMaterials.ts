import * as THREE from "three";
import type { DoorFinishId, FinishKind } from "./door3dFinishes";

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
  downlightBezel: THREE.MeshStandardMaterial;
  downlightLens: THREE.MeshStandardMaterial;
  dispose: () => void;
};

/** Deterministic pseudo-random generator for reproducible procedural textures */
export function mulberry32(seed: number) {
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

type RGB = [number, number, number];

/** Horizontal wood grain around a base tone */
function createWoodTextures([baseR, baseG, baseB]: RGB) {
  const size = 512;
  const rand = mulberry32(1337);
  const [colCanvas, col] = makeCanvas(size, size);
  const [bumpCanvas, bump] = makeCanvas(size, size);

  col.fillStyle = `rgb(${baseR},${baseG},${baseB})`;
  col.fillRect(0, 0, size, size);
  bump.fillStyle = "#808080";
  bump.fillRect(0, 0, size, size);

  // Broad warm tonal bands along horizontal grain
  for (let y = 0; y < size; y += 2) {
    const wave =
      Math.sin((y / size) * Math.PI * 10) * 0.5 +
      Math.sin((y / size) * Math.PI * 26 + 1.3) * 0.3 +
      (rand() - 0.5) * 0.45;
    const r = Math.round(baseR * (1 + wave * 0.27));
    const g = Math.round(baseG * (1 + wave * 0.28));
    const b = Math.round(baseB * (1 + wave * 0.28));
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
      ? `rgba(${baseR * 0.38}, ${baseG * 0.31}, ${baseB * 0.29}, ${alpha})`
      : `rgba(${Math.min(255, baseR * 1.7)}, ${Math.min(255, baseG * 1.7)}, ${Math.min(255, baseB * 1.7)}, ${alpha * 0.7})`;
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
    col.strokeStyle = `rgba(${baseR * 0.35}, ${baseG * 0.3}, ${baseB * 0.27}, ${0.14 + rand() * 0.16})`;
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

type StoneLook = {
  base: RGB;
  light: RGB;
  dark: RGB;
  vein: RGB;
  veins: number;
  veinAlpha: number;
  veinSharp: number;
  roughBase: number;
  roughVar: number;
  bumpScale: number;
  clearcoat: number;
  clearcoatRoughness: number;
  seed: number;
};

/** Fast tileable 2D value-noise hash for organic stone & concrete fBm */
function buildTileableNoise(gridSize: number, seed: number) {
  const rand = mulberry32(seed);
  const grid = new Float32Array(gridSize * gridSize);
  for (let i = 0; i < grid.length; i++) grid[i] = rand();

  return (nx: number, ny: number) => {
    const gx = nx * gridSize;
    const gy = ny * gridSize;
    const x0 = Math.floor(gx) % gridSize;
    const y0 = Math.floor(gy) % gridSize;
    const x1 = (x0 + 1) % gridSize;
    const y1 = (y0 + 1) % gridSize;
    const fx = gx - Math.floor(gx);
    const fy = gy - Math.floor(gy);
    const sx = fx * fx * (3 - 2 * fx);
    const sy = fy * fy * (3 - 2 * fy);
    const n00 = grid[y0 * gridSize + x0];
    const n10 = grid[y0 * gridSize + x1];
    const n01 = grid[y1 * gridSize + x0];
    const n11 = grid[y1 * gridSize + x1];
    const ix0 = n00 + (n10 - n00) * sx;
    const ix1 = n01 + (n11 - n01) * sx;
    return ix0 + (ix1 - ix0) * sy;
  };
}

/**
 * Large-format sintered porcelain slab textures using multi-octave tileable fBm noise,
 * micro-pitted surface grain, and organic feathered mineral veins.
 */
function createPorcelainTextures(look: StoneLook) {
  const size = 384;
  const rand = mulberry32(look.seed);
  const [colCanvas, col] = makeCanvas(size, size);
  const [roughCanvas, rough] = makeCanvas(size, size);
  const [bumpCanvas, bump] = makeCanvas(size, size);

  const oct1 = buildTileableNoise(6, look.seed + 11);
  const oct2 = buildTileableNoise(14, look.seed + 37);
  const oct3 = buildTileableNoise(32, look.seed + 79);
  const oct4 = buildTileableNoise(64, look.seed + 131);

  const colImg = col.createImageData(size, size);
  const roughImg = rough.createImageData(size, size);
  const bumpImg = bump.createImageData(size, size);
  const cd = colImg.data;
  const rd = roughImg.data;
  const bd = bumpImg.data;

  for (let y = 0; y < size; y++) {
    const ny = y / size;
    for (let x = 0; x < size; x++) {
      const nx = x / size;
      // Domain-warped organic stone strata
      const warp = (oct1(nx, ny) - 0.5) * 0.14;
      const fbm =
        oct1((nx + warp + 1) % 1, (ny + warp * 0.7 + 1) % 1) * 0.48 +
        oct2((nx + warp * 0.5 + 1) % 1, ny) * 0.28 +
        oct3(nx, ny) * 0.15 +
        oct4(nx, ny) * 0.09;

      // Subtle sintered mineral grain
      const grit = (oct4((nx + 0.31) % 1, (ny + 0.57) % 1) - 0.5) * 0.18;
      const t = Math.max(0, Math.min(1, fbm * 1.15 - 0.075 + grit * 0.45));

      let r: number;
      let g: number;
      let b: number;
      if (t < 0.5) {
        const k = t * 2;
        r = look.dark[0] + (look.base[0] - look.dark[0]) * k;
        g = look.dark[1] + (look.base[1] - look.dark[1]) * k;
        b = look.dark[2] + (look.base[2] - look.dark[2]) * k;
      } else {
        const k = (t - 0.5) * 2;
        r = look.base[0] + (look.light[0] - look.base[0]) * k;
        g = look.base[1] + (look.light[1] - look.base[1]) * k;
        b = look.base[2] + (look.light[2] - look.base[2]) * k;
      }

      // Organic diagonal marble/quartz mineral vein field (gentle warp prevents closed rings)
      const veinWarp = Math.sin(
        (nx * 1.15 - ny * 0.85 + oct1(nx, ny) * 0.34 + oct2(nx, ny) * 0.12) * Math.PI * 2,
      );
      const veinField = Math.pow(Math.max(0, 1 - Math.abs(veinWarp)), look.veinSharp);
      if (veinField > 0.01) {
        const va = Math.min(1, veinField * look.veinAlpha * 1.25);
        r = r + (look.vein[0] - r) * va;
        g = g + (look.vein[1] - g) * va;
        b = b + (look.vein[2] - b) * va;
      }

      const idx = (y * size + x) * 4;
      cd[idx] = Math.max(0, Math.min(255, Math.round(r)));
      cd[idx + 1] = Math.max(0, Math.min(255, Math.round(g)));
      cd[idx + 2] = Math.max(0, Math.min(255, Math.round(b)));
      cd[idx + 3] = 255;

      const rv = Math.max(
        35,
        Math.min(245, Math.round((look.roughBase + (0.5 - t) * look.roughVar + grit * 0.14) * 255)),
      );
      rd[idx] = rd[idx + 1] = rd[idx + 2] = rv;
      rd[idx + 3] = 255;

      const bv = Math.max(
        0,
        Math.min(255, Math.round(128 + (t - 0.5) * 90 + grit * 75 - veinField * 24)),
      );
      bd[idx] = bd[idx + 1] = bd[idx + 2] = bv;
      bd[idx + 3] = 255;
    }
  }

  col.putImageData(colImg, 0, 0);
  rough.putImageData(roughImg, 0, 0);
  bump.putImageData(bumpImg, 0, 0);

  // Fine branching secondary mineral veins (halo + crisp core + hairline fork)
  col.lineCap = "round";
  for (let i = 0; i < look.veins; i++) {
    let x = rand() * size;
    let y = rand() * size;
    const baseAngle = -0.35 + (rand() - 0.5) * 0.85;
    const steps = 18 + Math.floor(rand() * 14);
    const pts: [number, number][] = [[x, y]];
    for (let s = 0; s < steps; s++) {
      const a = baseAngle + (rand() - 0.5) * 0.9;
      x += Math.cos(a) * (10 + rand() * 14);
      y += Math.sin(a) * (10 + rand() * 14);
      pts.push([x, y]);
    }
    const drawStroke = (points: [number, number][], w: number, alpha: number) => {
      col.strokeStyle = `rgba(${look.vein[0]}, ${look.vein[1]}, ${look.vein[2]}, ${alpha})`;
      col.lineWidth = w;
      col.beginPath();
      points.forEach(([px, py], idx) => (idx === 0 ? col.moveTo(px, py) : col.lineTo(px, py)));
      col.stroke();
    };
    drawStroke(pts, 4.2 + rand() * 3.5, look.veinAlpha * 0.22);
    drawStroke(pts, 0.9 + rand() * 1.1, look.veinAlpha * 0.85);
    // Occasional hairline fork
    if (pts.length > 8 && rand() > 0.35) {
      let [fx, fy] = pts[Math.floor(pts.length * 0.45)];
      const forkAngle = baseAngle + (rand() > 0.5 ? 0.55 : -0.55);
      const forkPts: [number, number][] = [[fx, fy]];
      for (let k = 0; k < 7; k++) {
        fx += Math.cos(forkAngle + (rand() - 0.5) * 0.6) * 12;
        fy += Math.sin(forkAngle + (rand() - 0.5) * 0.6) * 12;
        forkPts.push([fx, fy]);
      }
      drawStroke(forkPts, 0.75, look.veinAlpha * 0.55);
    }
  }

  return {
    map: configureTexture(colCanvas, true),
    roughnessMap: configureTexture(roughCanvas, false),
    bumpMap: configureTexture(bumpCanvas, false),
  };
}

/**
 * Procedural Mediterranean outdoor sky + villa skyline + greenery reflection map.
 * Used as a dedicated `envMap` on glass claddings so smoked & mirror doors reflect
 * sky, clouds, trees and sunlit horizon just like real outdoor photography.
 */
export function createOutdoorEnvMap(renderer: THREE.WebGLRenderer): THREE.WebGLRenderTarget {
  const w = 512;
  const h = 256;
  const rand = mulberry32(31415);
  const [canvas, ctx] = makeCanvas(w, h);

  // Bright Mediterranean sky down to warm stone courtyard paving
  const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
  skyGrad.addColorStop(0.0, "#2f6db5");
  skyGrad.addColorStop(0.24, "#67a4e0");
  skyGrad.addColorStop(0.45, "#cfe3f4");
  skyGrad.addColorStop(0.50, "#f2eee6");
  skyGrad.addColorStop(0.55, "#b9b1a3");
  skyGrad.addColorStop(0.76, "#58534b");
  skyGrad.addColorStop(1.0, "#26231f");
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, h);

  // Soft sunlit clouds drifting in upper sky
  for (let i = 0; i < 22; i++) {
    const cx = rand() * w;
    const cy = 22 + rand() * 82;
    const rx = 28 + rand() * 72;
    const ry = 8 + rand() * 18;
    const g = ctx.createRadialGradient(cx, cy, 2, cx, cy, rx);
    g.addColorStop(0, "rgba(255,252,245,0.65)");
    g.addColorStop(1, "rgba(255,252,245,0)");
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, ry / rx);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Sun disk reflection highlight
  const sunG = ctx.createRadialGradient(w * 0.28, h * 0.26, 2, w * 0.28, h * 0.26, 56);
  sunG.addColorStop(0, "rgba(255,250,235,0.95)");
  sunG.addColorStop(0.25, "rgba(255,240,210,0.45)");
  sunG.addColorStop(1, "rgba(255,240,210,0)");
  ctx.fillStyle = sunG;
  ctx.fillRect(0, 0, w, h * 0.55);

  // Distant sunlit architectural roofline & courtyard villas along horizon
  for (let i = 0; i < 16; i++) {
    const bx = i * 34 - 8 + rand() * 12;
    const bw = 20 + rand() * 24;
    const bh = 16 + rand() * 28;
    ctx.fillStyle = rand() > 0.45 ? "rgba(224,218,208,0.85)" : "rgba(182,175,164,0.85)";
    ctx.fillRect(bx, h * 0.52 - bh, bw, bh + 8);
    // Warm subtle window shadow
    ctx.fillStyle = "rgba(55,62,72,0.5)";
    ctx.fillRect(bx + 5, h * 0.52 - bh + 6, Math.max(4, bw * 0.35), Math.max(4, bh * 0.3));
  }

  // Mediterranean olive & cypress tree crowns along horizon line
  for (let i = 0; i < 28; i++) {
    const tx = rand() * w;
    const tr = 8 + rand() * 16;
    ctx.fillStyle = rand() > 0.5 ? "rgba(62,78,52,0.82)" : "rgba(44,58,38,0.86)";
    ctx.beginPath();
    ctx.arc(tx, h * 0.515 - tr * 0.35, tr, 0, Math.PI * 2);
    ctx.fill();
  }

  const equirect = new THREE.CanvasTexture(canvas);
  equirect.mapping = THREE.EquirectangularReflectionMapping;
  equirect.colorSpace = THREE.SRGBColorSpace;
  equirect.needsUpdate = true;

  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const envRT = pmrem.fromEquirectangular(equirect);
  equirect.dispose();
  pmrem.dispose();
  return envRT;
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
  const brushedBump = createBrushedMetalBump();
  const stucco = createStuccoTextures("#d9d5cd", 5150);
  const intWallTex = createStuccoTextures("#dfd6c7", 6260);
  const stoneFloor = createStoneFloorTextures();

  const textures: THREE.Texture[] = [
    brushedBump,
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
    downlightBezel,
    downlightLens,
    dispose: () => {
      allMaterials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
    },
  };
}

export type FinishMaterials = {
  kind: FinishKind;
  /** The visible cladding surface */
  face: THREE.MeshPhysicalMaterial;
  /** Reveal between slats or slabs, or the metal trim between glass panes */
  back: THREE.MeshStandardMaterial;
  /** Optional contrast mid-height architectural glass band (white / champagne / titanium) */
  band?: THREE.MeshPhysicalMaterial;
  /** Shared clipping plane driving the top-to-bottom finish wipe transition */
  clip: THREE.Plane;
  dispose: () => void;
};

const WOOD: Partial<Record<DoorFinishId, RGB>> = {
  walnut: [98, 66, 46],
  oak: [176, 126, 76],
  mahogany: [100, 38, 28],
};

const PAINT: Partial<Record<DoorFinishId, string>> = {
  black: "#17191d",
  graphite: "#4a5058",
  white: "#e6e4df",
};

const STONE: Partial<Record<DoorFinishId, StoneLook>> = {
  basalt: {
    base: [38, 43, 50],
    light: [76, 84, 96],
    dark: [18, 21, 26],
    vein: [148, 156, 168],
    veins: 5,
    veinAlpha: 0.16,
    veinSharp: 22,
    roughBase: 0.56,
    roughVar: 0.24,
    bumpScale: 0.015,
    clearcoat: 0.22,
    clearcoatRoughness: 0.34,
    seed: 9011,
  },
  concrete: {
    base: [144, 143, 137],
    light: [184, 182, 175],
    dark: [96, 95, 90],
    vein: [112, 111, 105],
    veins: 3,
    veinAlpha: 0.14,
    veinSharp: 16,
    roughBase: 0.72,
    roughVar: 0.22,
    bumpScale: 0.02,
    clearcoat: 0.08,
    clearcoatRoughness: 0.5,
    seed: 9047,
  },
  marble: {
    base: [236, 234, 229],
    light: [252, 251, 249],
    dark: [204, 201, 196],
    vein: [110, 113, 120],
    veins: 9,
    veinAlpha: 0.44,
    veinSharp: 20,
    roughBase: 0.28,
    roughVar: 0.14,
    bumpScale: 0.006,
    clearcoat: 0.65,
    clearcoatRoughness: 0.14,
    seed: 9091,
  },
};

const GLASS: Partial<
  Record<
    DoorFinishId,
    {
      color: string;
      metalness: number;
      roughness: number;
      envIntensity: number;
      trimColor: string;
      trimRoughness: number;
      bandColor: string;
      bandMetalness: number;
      bandRoughness: number;
    }
  >
> = {
  smoked: {
    color: "#0b1420",
    metalness: 0.34,
    roughness: 0.03,
    envIntensity: 2.6,
    trimColor: "#e2e7ec",
    trimRoughness: 0.18,
    bandColor: "#f2f4f6",
    bandMetalness: 0.04,
    bandRoughness: 0.07,
  },
  milk: {
    color: "#edf2f4",
    metalness: 0.05,
    roughness: 0.12,
    envIntensity: 1.35,
    trimColor: "#c8cfd6",
    trimRoughness: 0.24,
    bandColor: "#cabfb2",
    bandMetalness: 0.08,
    bandRoughness: 0.14,
  },
  mirror: {
    color: "#cfd9e0",
    metalness: 0.96,
    roughness: 0.02,
    envIntensity: 2.4,
    trimColor: "#e6ebef",
    trimRoughness: 0.16,
    bandColor: "#99a5b0",
    bandMetalness: 0.78,
    bandRoughness: 0.22,
  },
};

export function createFinishMaterials(
  id: DoorFinishId,
  outdoorEnv?: THREE.Texture,
): FinishMaterials {
  const textures: THREE.Texture[] = [];
  const clip = new THREE.Plane(new THREE.Vector3(0, 1, 0), 10);
  const face = new THREE.MeshPhysicalMaterial({ clippingPlanes: [clip] });
  const back = new THREE.MeshStandardMaterial({
    color: "#0c0e11",
    roughness: 0.82,
    metalness: 0.12,
    clippingPlanes: [clip],
  });
  let band: THREE.MeshPhysicalMaterial | undefined;
  let kind: FinishKind = "slats";

  const wood = WOOD[id];
  const paint = PAINT[id];
  const stone = STONE[id];
  const glass = GLASS[id];

  if (wood) {
    const tex = createWoodTextures(wood);
    textures.push(tex.map, tex.bumpMap);
    face.setValues({
      ...tex,
      bumpScale: 0.014,
      roughness: 0.44,
      metalness: 0.06,
      clearcoat: 0.22,
      clearcoatRoughness: 0.36,
    });
  } else if (paint) {
    const bumpMap = createBrushedMetalBump();
    textures.push(bumpMap);
    face.setValues({
      color: paint,
      bumpMap,
      bumpScale: 0.005,
      roughness: 0.38,
      metalness: 0.42,
    });
    if (id === "white") back.color.set("#77756f");
  } else if (stone) {
    kind = "porcelain";
    const tex = createPorcelainTextures(stone);
    textures.push(tex.map, tex.bumpMap, tex.roughnessMap);
    face.setValues({
      map: tex.map,
      roughnessMap: tex.roughnessMap,
      bumpMap: tex.bumpMap,
      bumpScale: stone.bumpScale,
      roughness: 1.0, // modulated by roughnessMap
      metalness: 0.04,
      clearcoat: stone.clearcoat,
      clearcoatRoughness: stone.clearcoatRoughness,
    });
  } else if (glass) {
    kind = "glass";
    face.setValues({
      color: glass.color,
      metalness: glass.metalness,
      roughness: glass.roughness,
      clearcoat: 1,
      clearcoatRoughness: 0.02,
      reflectivity: 1,
      envMap: outdoorEnv ?? null,
      envMapIntensity: glass.envIntensity,
    });
    back.setValues({
      color: glass.trimColor,
      metalness: 0.92,
      roughness: glass.trimRoughness,
      envMap: outdoorEnv ?? null,
      envMapIntensity: 1.4,
    });
    band = new THREE.MeshPhysicalMaterial({
      color: glass.bandColor,
      metalness: glass.bandMetalness,
      roughness: glass.bandRoughness,
      clearcoat: 0.95,
      clearcoatRoughness: 0.04,
      envMap: outdoorEnv ?? null,
      envMapIntensity: id === "mirror" ? 1.5 : 1.15,
      clippingPlanes: [clip],
    });
  }

  return {
    kind,
    face,
    back,
    band,
    clip,
    dispose: () => {
      face.dispose();
      back.dispose();
      band?.dispose();
      textures.forEach((t) => t.dispose());
    },
  };
}
