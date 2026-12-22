import * as THREE from "three";
import { mulberry32 } from "./door3dMaterials";

/** Lighting at noon, sunset and night. The time slider blends between neighbours. */
const TIMES = [
  {
    sun: "#fff4e2",
    sunI: 3.1,
    az: -36,
    el: 46,
    top: "#4f8fcb",
    low: "#d9e8f3",
    hemi: 1.0,
    env: 0.55,
    lamp: 0.12,
    inside: 0.5,
    exp: 0.92,
  },
  {
    sun: "#ffbe8c",
    sunI: 2.5,
    az: -52,
    el: 17,
    top: "#45507f",
    low: "#efb592",
    hemi: 0.62,
    env: 0.36,
    lamp: 0.75,
    inside: 0.9,
    exp: 1.0,
  },
  {
    sun: "#8fb2ff",
    sunI: 0.42,
    az: -30,
    el: 48,
    top: "#050912",
    low: "#1b2a47",
    hemi: 0.2,
    env: 0.09,
    lamp: 1,
    inside: 1,
    exp: 1.12,
  },
].map((k) => ({
  ...k,
  sun: new THREE.Color(k.sun),
  top: new THREE.Color(k.top),
  low: new THREE.Color(k.low),
}));

function pavingTexture(): THREE.CanvasTexture {
  const rand = mulberry32(88);
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 512;
  const ctx = canvas.getContext("2d")!;
  for (let y = 0; y < 4; y++) {
    for (let x = 0; x < 2; x++) {
      const v = 142 + rand() * 16;
      ctx.fillStyle = `rgb(${v},${v - 3},${v - 8})`;
      ctx.fillRect(x * 256, y * 128, 256, 128);
    }
  }
  for (let i = 0; i < 3200; i++) {
    ctx.fillStyle = rand() > 0.5 ? "rgba(255,255,255,0.06)" : "rgba(60,55,48,0.08)";
    ctx.fillRect(rand() * 512, rand() * 512, 1 + rand() * 3, 1 + rand() * 2);
  }
  ctx.strokeStyle = "rgba(58,54,48,0.6)";
  ctx.lineWidth = 2;
  for (let y = 0; y < 4; y++) ctx.strokeRect(-2, y * 128, 516, 128);
  ctx.strokeRect(0, -2, 256, 516);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(14, 7);
  tex.anisotropy = 8;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** A lit living room seen through a sheer curtain */
function roomTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext("2d")!;
  const glow = ctx.createRadialGradient(150, 84, 6, 150, 110, 210);
  glow.addColorStop(0, "#ffe2b0");
  glow.addColorStop(0.3, "#e0a565");
  glow.addColorStop(1, "#6b4224");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 256, 256);
  ctx.fillStyle = "rgba(52,30,16,0.75)";
  ctx.fillRect(0, 206, 256, 50);
  ctx.fillRect(147, 100, 5, 108);
  for (let x = 0; x < 92; x += 4) {
    ctx.fillStyle = `rgba(255,228,190,${0.2 + 0.18 * Math.sin(x * 0.55)})`;
    ctx.fillRect(x, 0, 4, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * The house around the door: side walls, window, paving, planter, olive tree, sky
 * and every light. `setTime` takes 0 (noon) to 1 (night).
 */
export function createFacade(scene: THREE.Scene, wall: THREE.MeshStandardMaterial, lite: boolean) {
  const disposables: { dispose: () => void }[] = [];
  const keep = <T extends { dispose: () => void }>(item: T) => {
    disposables.push(item);
    return item;
  };
  const std = (params: THREE.MeshStandardMaterialParameters) =>
    keep(new THREE.MeshStandardMaterial(params));
  const box = (
    size: [number, number, number],
    pos: [number, number, number],
    material: THREE.Material,
  ) => {
    const mesh = new THREE.Mesh(keep(new THREE.BoxGeometry(...size)), material);
    mesh.position.set(...pos);
    mesh.castShadow = mesh.receiveShadow = true;
    scene.add(mesh);
    return mesh;
  };

  const metal = std({ color: "#1b1e22", metalness: 0.6, roughness: 0.42 });
  const paving = std({ map: keep(pavingTexture()), roughness: 0.82 });

  // Side wings sit lower and further back, so the entrance reads as its own volume
  const wing = wall.clone();
  keep(wing);
  wing.color.set("#c9c4ba");
  box([16, 2.86, 3], [-9.28, 1.325, -1.52], wing);
  box([16, 2.86, 3], [9.28, 1.325, -1.52], wing);
  box([16, 0.07, 3.1], [-9.28, 2.79, -1.5], metal);
  box([16, 0.07, 3.1], [9.28, 2.79, -1.5], metal);

  const ground = new THREE.Mesh(keep(new THREE.PlaneGeometry(36, 14)), paving);
  ground.rotation.x = -Math.PI / 2;
  ground.position.set(0, -0.106, 6);
  ground.receiveShadow = true;
  scene.add(ground);

  // Window with a lit room behind it
  const pane = std({
    color: "#10161c",
    roughness: 0.08,
    metalness: 0.4,
    emissive: "#ffffff",
    emissiveMap: keep(roomTexture()),
  });
  box([2.5, 1.5, 0.06], [3.35, 1.55, -0.02], metal);
  for (const x of [2.74, 3.96]) box([1.14, 1.38, 0.02], [x, 1.55, 0.015], pane);

  // Picture and pendant, seen once the door opens
  box([0.78, 1.05, 0.03], [-0.25, 1.62, -1.36], metal);
  box([0.68, 0.95, 0.01], [-0.25, 1.62, -1.34], std({ color: "#b9674a", roughness: 0.9 }));
  box([0.68, 0.36, 0.012], [-0.25, 1.33, -1.338], std({ color: "#e7dcc8", roughness: 0.9 }));
  const bulbMat = std({ color: "#fff3dd", emissive: "#ffd9a0" });
  const bulb = new THREE.Mesh(keep(new THREE.SphereGeometry(0.12, 24, 16)), bulbMat);
  bulb.position.set(0.1, 2.25, -0.95);
  scene.add(bulb);
  box([0.008, 0.72, 0.008], [0.1, 2.7, -0.95], metal);

  // Planter with ornamental grass
  const rand = mulberry32(2024);
  const dummy = new THREE.Object3D();
  box([2.5, 0.46, 0.5], [2.95, 0.124, 0.38], std({ color: "#77746e", roughness: 0.9 }));
  const bladeGeo = keep(new THREE.ConeGeometry(0.008, 1, 3, 2));
  bladeGeo.translate(0, 0.5, 0);
  const bladePos = bladeGeo.attributes.position;
  for (let i = 0; i < bladePos.count; i++) {
    bladePos.setZ(i, bladePos.getZ(i) + bladePos.getY(i) ** 2 * 0.32);
  }
  bladeGeo.computeVertexNormals();
  const grass = new THREE.InstancedMesh(
    bladeGeo,
    std({ color: "#7d8a55", roughness: 0.8 }),
    lite ? 200 : 420,
  );
  for (let i = 0; i < grass.count; i++) {
    const clump = i % 9;
    dummy.position.set(
      1.85 + clump * 0.275 + (rand() - 0.5) * 0.16,
      0.33,
      0.38 + (rand() - 0.5) * 0.2,
    );
    dummy.rotation.set((rand() - 0.5) * 0.35, rand() * Math.PI * 2, 0);
    dummy.scale.set(1, 0.4 + rand() * 0.45, 1);
    dummy.updateMatrix();
    grass.setMatrixAt(i, dummy.matrix);
  }
  grass.castShadow = false;
  grass.receiveShadow = true;
  scene.add(grass);

  // Olive tree. It also throws the leaf shadows that move over the wall with the sun
  const bark = std({ color: "#6a655c", roughness: 0.95 });
  const treeX = -3.2;
  const treeZ = 0.75;
  const limb = (from: THREE.Vector3, to: THREE.Vector3, r: number) => {
    const length = from.distanceTo(to);
    const mesh = new THREE.Mesh(keep(new THREE.CylinderGeometry(r * 0.6, r, length, 7)), bark);
    mesh.position.copy(from).lerp(to, 0.5);
    mesh.quaternion.setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      to.clone().sub(from).normalize(),
    );
    mesh.castShadow = true;
    scene.add(mesh);
  };
  const base = new THREE.Vector3(treeX, -0.1, treeZ);
  const fork = new THREE.Vector3(treeX + 0.08, 1.15, treeZ);
  limb(base, fork, 0.055);
  const crowns: THREE.Vector3[] = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const tip = new THREE.Vector3(
      fork.x + Math.cos(a) * (0.4 + rand() * 0.35),
      1.95 + rand() * 0.95,
      fork.z + Math.sin(a) * (0.35 + rand() * 0.25),
    );
    limb(fork, tip, 0.02);
    crowns.push(tip);
  }
  const leafGeo = keep(new THREE.CircleGeometry(0.5, 5));
  leafGeo.scale(0.032, 0.098, 1);
  const leaves = new THREE.InstancedMesh(
    leafGeo,
    std({ color: "#ffffff", roughness: 0.75, side: THREE.DoubleSide }),
    lite ? 750 : 1800,
  );
  const leafColor = new THREE.Color();
  for (let i = 0; i < leaves.count; i++) {
    const c = crowns[i % crowns.length];
    const r = 0.44 * Math.cbrt(rand());
    const a = rand() * Math.PI * 2;
    const b = Math.acos(rand() * 2 - 1);
    dummy.position.set(
      c.x + r * Math.sin(b) * Math.cos(a),
      c.y + r * Math.cos(b) * 0.85,
      c.z + r * Math.sin(b) * Math.sin(a),
    );
    dummy.rotation.set(rand() * 6.3, rand() * 6.3, rand() * 6.3);
    dummy.scale.setScalar(0.7 + rand() * 0.7);
    dummy.updateMatrix();
    leaves.setMatrixAt(i, dummy.matrix);
    leaves.setColorAt(i, leafColor.setHSL(0.22 + rand() * 0.05, 0.2, 0.2 + rand() * 0.14));
  }
  leaves.castShadow = leaves.receiveShadow = true;
  scene.add(leaves);

  // Sky
  const skyMat = keep(
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: { top: { value: new THREE.Color() }, low: { value: new THREE.Color() } },
      vertexShader:
        "varying float h; void main(){ h = normalize(position).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
      fragmentShader:
        "uniform vec3 top; uniform vec3 low; varying float h; void main(){ gl_FragColor = vec4(mix(low, top, smoothstep(0.0, 0.42, h)), 1.0);\n#include <colorspace_fragment>\n}",
    }),
  );
  scene.add(new THREE.Mesh(keep(new THREE.SphereGeometry(28, 24, 16)), skyMat));

  // Lights
  const hemi = new THREE.HemisphereLight("#ffffff", "#8d8578", 1);
  const sun = new THREE.DirectionalLight("#ffffff", 1);
  sun.castShadow = true;
  sun.shadow.mapSize.setScalar(lite ? 1024 : 1536);
  Object.assign(sun.shadow.camera, {
    left: -5.5,
    right: 5.5,
    top: 5,
    bottom: -3.5,
    near: 1,
    far: 22,
  });
  sun.shadow.normalBias = 0.02;
  sun.shadow.bias = -0.0003;
  sun.shadow.radius = 3;
  sun.target.position.set(0, 1.2, 0);
  scene.add(hemi, sun, sun.target);

  const lamps = [-0.46, 0.46].map((x) => {
    const lamp = new THREE.SpotLight("#ffcf94", 0, 4.5, 0.62, 0.85, 1.6);
    lamp.position.set(x, 2.95, 0.15);
    lamp.target.position.set(x * 1.12, 0, 0.1);
    scene.add(lamp, lamp.target);
    return lamp;
  });
  const wash = [
    [-1.75, 0.02],
    [1.62, 0.36],
  ].map(([x, y]) => {
    const light = new THREE.SpotLight("#ffc88a", 0, 5, 0.6, 0.9, 1.6);
    light.position.set(x, y, 0.24);
    light.target.position.set(x, 3, 0.02);
    scene.add(light, light.target);
    return light;
  });
  const inside = new THREE.PointLight("#ffd3a0", 0, 5.5, 1.5);
  inside.position.set(0.1, 2.1, -0.8);
  scene.add(inside);

  const setTime = (t: number, renderer: THREE.WebGLRenderer, lens: THREE.MeshStandardMaterial) => {
    const i = t < 0.5 ? 0 : 1;
    const k = THREE.MathUtils.clamp((t - i * 0.5) * 2, 0, 1);
    const a = TIMES[i];
    const b = TIMES[i + 1];
    const mix = (key: "sunI" | "az" | "el" | "hemi" | "env" | "lamp" | "inside" | "exp") =>
      THREE.MathUtils.lerp(a[key], b[key], k);

    const az = THREE.MathUtils.degToRad(mix("az"));
    const el = THREE.MathUtils.degToRad(mix("el"));
    sun.position.set(
      Math.sin(az) * Math.cos(el) * 11,
      1.2 + Math.sin(el) * 11,
      Math.cos(az) * Math.cos(el) * 11,
    );
    sun.color.lerpColors(a.sun, b.sun, k);
    sun.intensity = mix("sunI");
    skyMat.uniforms.top.value.lerpColors(a.top, b.top, k);
    skyMat.uniforms.low.value.lerpColors(a.low, b.low, k);
    hemi.color.copy(skyMat.uniforms.top.value).lerp(skyMat.uniforms.low.value, 0.7);
    hemi.intensity = mix("hemi");
    scene.environmentIntensity = mix("env");
    const lamp = mix("lamp");
    lamps.forEach((l) => (l.intensity = lamp * 9));
    wash.forEach((l) => (l.intensity = lamp * 5));
    lens.emissiveIntensity = 0.4 + lamp * 4;
    pane.emissiveIntensity = 0.08 + lamp * 0.8;
    bulbMat.emissiveIntensity = 0.5 + lamp * 1.6;
    inside.intensity = mix("inside") * 4.2;
    renderer.toneMappingExposure = mix("exp");
  };

  return { setTime, dispose: () => disposables.forEach((d) => d.dispose()) };
}
