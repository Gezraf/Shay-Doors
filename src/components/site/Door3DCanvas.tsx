import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { type DoorFinishId, type DoorMaterialsBundle, createDoorMaterials } from "./door3dMaterials";

export type Door3DCanvasProps = {
  finish: DoorFinishId;
  isOpen: boolean;
  lightAngle: number;
  resetSignal: number;
  onToggleOpen: () => void;
  onUserRotate?: (rotated: boolean) => void;
  onLoaded?: () => void;
  onError?: () => void;
};

type ModelRefs = {
  doorPivot: THREE.Object3D | null;
  hingeArm: THREE.Object3D | null;
  slatsMeshes: THREE.Mesh[];
  slatBackMeshes: THREE.Object3D[];
  porcelainMeshes: THREE.Object3D[];
  glassMeshes: THREE.Object3D[];
};

const DEFAULT_AZIMUTH = -0.24; // slight front-left 3/4 view showing recessed depth & hinges
const DEFAULT_ELEVATION = 0.035;
const MIN_AZIMUTH = -0.62;
const MAX_AZIMUTH = 0.56;
const MIN_ELEVATION = -0.06;
const MAX_ELEVATION = 0.16;
const OPEN_ANGLE_RAD = -1.12; // -64° inward swing into the warm foyer

function applyFinish(refs: ModelRefs, mats: DoorMaterialsBundle, finish: DoorFinishId) {
  const showSlats = finish === "wood-slat" || finish === "matte-black";
  const showPorcelain = finish === "porcelain";
  const showGlass = finish === "glass";

  refs.slatsMeshes.forEach((mesh) => {
    mesh.visible = showSlats;
    mesh.material = finish === "matte-black" ? mats.matteBlackSlat : mats.woodSlat;
  });
  refs.slatBackMeshes.forEach((obj) => {
    obj.visible = showSlats;
  });
  refs.porcelainMeshes.forEach((obj) => {
    obj.visible = showPorcelain;
  });
  refs.glassMeshes.forEach((obj) => {
    obj.visible = showGlass;
  });
}

function getCameraDistanceForAspect(aspect: number): number {
  if (aspect < 0.85) return 8.05;
  if (aspect < 1.05) return 7.1;
  if (aspect < 1.35) return 6.45;
  return 6.05;
}

export default function Door3DCanvas({
  finish,
  isOpen,
  lightAngle,
  resetSignal,
  onToggleOpen,
  onUserRotate,
  onLoaded,
  onError,
}: Door3DCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const finishRef = useRef(finish);
  const isOpenRef = useRef(isOpen);
  const lightAngleRef = useRef(lightAngle);
  const onToggleOpenRef = useRef(onToggleOpen);
  const onUserRotateRef = useRef(onUserRotate);
  const onLoadedRef = useRef(onLoaded);
  const onErrorRef = useRef(onError);

  const invalidateRef = useRef<(() => void) | null>(null);
  const syncFinishRef = useRef<((f: DoorFinishId) => void) | null>(null);
  const resetViewRef = useRef<(() => void) | null>(null);

  finishRef.current = finish;
  isOpenRef.current = isOpen;
  lightAngleRef.current = lightAngle;
  onToggleOpenRef.current = onToggleOpen;
  onUserRotateRef.current = onUserRotate;
  onLoadedRef.current = onLoaded;
  onErrorRef.current = onError;

  useEffect(() => {
    syncFinishRef.current?.(finish);
    invalidateRef.current?.();
  }, [finish]);

  useEffect(() => {
    invalidateRef.current?.();
  }, [isOpen, lightAngle]);

  useEffect(() => {
    if (resetSignal > 0) {
      resetViewRef.current?.();
    }
  }, [resetSignal]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    let rafId: number | null = null;
    let lastTime = 0;

    // Renderer
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      onErrorRef.current?.();
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.02;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.touchAction = "pan-y";
    renderer.domElement.style.cursor = "grab";
    container.appendChild(renderer.domElement);

    // Scene + RoomEnvironment IBL (zero external HDRI fetch)
    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new RoomEnvironment();
    const envRT = pmrem.fromScene(envScene, 0.04);
    scene.environment = envRT.texture;
    envScene.dispose();

    // Camera framed on the entire entrance portal + landing slab
    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);
    const aspect = width / height;
    const target = new THREE.Vector3(0, 1.5, 0.02);
    const camera = new THREE.PerspectiveCamera(34, aspect, 0.1, 30);
    renderer.setSize(width, height, false);

    // Architectural studio lighting rig
    const hemi = new THREE.HemisphereLight("#dce8ff", "#1c2434", 0.48);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight("#fff5e6", 1.85);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1.0;
    keyLight.shadow.camera.far = 14.0;
    keyLight.shadow.camera.left = -2.4;
    keyLight.shadow.camera.right = 2.4;
    keyLight.shadow.camera.top = 3.8;
    keyLight.shadow.camera.bottom = -0.6;
    keyLight.shadow.bias = -0.00045;
    keyLight.shadow.normalBias = 0.015;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight("#7cb6ff", 0.62);
    rimLight.position.set(3.2, 2.7, 2.5);
    scene.add(rimLight);

    // Warm recessed alcove spotlights grazing down the cladding
    const spotL = new THREE.PointLight("#ffd69e", 1.25, 3.6, 1.8);
    spotL.position.set(-0.46, 2.86, 0.14);
    scene.add(spotL);

    const spotR = new THREE.PointLight("#ffd69e", 1.25, 3.6, 1.8);
    spotR.position.set(0.46, 2.86, 0.14);
    scene.add(spotR);

    // Warm architectural interior foyer light (soft amber depth when door opens)
    const foyerLight = new THREE.PointLight("#ffd9a8", 2.35, 5.0, 1.45);
    foyerLight.position.set(0, 2.25, -0.78);
    scene.add(foyerLight);

    // Procedural PBR materials
    const mats = createDoorMaterials();

    const modelRefs: ModelRefs = {
      doorPivot: null,
      hingeArm: null,
      slatsMeshes: [],
      slatBackMeshes: [],
      porcelainMeshes: [],
      glassMeshes: [],
    };

    // Animated state (renders ON-DEMAND only while converging)
    let doorAngleCur = isOpenRef.current ? OPEN_ANGLE_RAD : 0;
    let camAzimuthCur = DEFAULT_AZIMUTH;
    let camAzimuthTgt = DEFAULT_AZIMUTH;
    let camElevCur = DEFAULT_ELEVATION;
    let camElevTgt = DEFAULT_ELEVATION;
    let lightAngleCur = lightAngleRef.current;
    let camRadius = getCameraDistanceForAspect(aspect);
    let userHasRotated = false;

    const updateCameraAndLights = () => {
      const cosE = Math.cos(camElevCur);
      camera.position.set(
        target.x + Math.sin(camAzimuthCur) * cosE * camRadius,
        target.y + Math.sin(camElevCur) * camRadius + 0.12,
        target.z + Math.cos(camAzimuthCur) * cosE * camRadius,
      );
      camera.lookAt(target);

      const lRad = THREE.MathUtils.degToRad(lightAngleCur);
      keyLight.position.set(Math.sin(lRad) * 5.2, 3.9, Math.cos(lRad) * 5.0);
      // Soft cool rim shifts gently to counterbalance key light
      rimLight.position.set(-Math.sin(lRad) * 3.4 + 1.2, 2.7, 2.6);

      if (modelRefs.doorPivot) {
        modelRefs.doorPivot.rotation.y = doorAngleCur;
      }
      if (modelRefs.hingeArm) {
        // Keep articulated arm visually crisp only when door swings open past hairline reveal
        modelRefs.hingeArm.visible = doorAngleCur < -0.025;
      }
    };

    const renderFrame = (time: number) => {
      rafId = null;
      if (disposed) return;

      const dt = lastTime === 0 ? 1 / 60 : Math.min(0.05, (time - lastTime) / 1000);
      lastTime = time;
      const damp = 1 - Math.exp(-8.5 * dt);
      const doorDamp = 1 - Math.exp(-6.2 * dt);

      const doorTgt = isOpenRef.current ? OPEN_ANGLE_RAD : 0;
      const lightTgt = lightAngleRef.current;

      doorAngleCur += (doorTgt - doorAngleCur) * doorDamp;
      camAzimuthCur += (camAzimuthTgt - camAzimuthCur) * damp;
      camElevCur += (camElevTgt - camElevCur) * damp;
      lightAngleCur += (lightTgt - lightAngleCur) * damp;

      const settled =
        Math.abs(doorTgt - doorAngleCur) < 0.0005 &&
        Math.abs(camAzimuthTgt - camAzimuthCur) < 0.0005 &&
        Math.abs(camElevTgt - camElevCur) < 0.0005 &&
        Math.abs(lightTgt - lightAngleCur) < 0.02;

      if (settled) {
        doorAngleCur = doorTgt;
        camAzimuthCur = camAzimuthTgt;
        camElevCur = camElevTgt;
        lightAngleCur = lightTgt;
      }

      updateCameraAndLights();
      renderer.render(scene, camera);

      if (!settled) {
        rafId = window.requestAnimationFrame(renderFrame);
      } else {
        lastTime = 0; // stops loop cleanly -> 0% idle GPU
      }
    };

    const invalidate = () => {
      if (disposed || rafId !== null) return;
      rafId = window.requestAnimationFrame(renderFrame);
    };
    invalidateRef.current = invalidate;

    syncFinishRef.current = (f: DoorFinishId) => {
      applyFinish(modelRefs, mats, f);
    };

    resetViewRef.current = () => {
      camAzimuthTgt = DEFAULT_AZIMUTH;
      camElevTgt = DEFAULT_ELEVATION;
      if (userHasRotated) {
        userHasRotated = false;
        onUserRotateRef.current?.(false);
      }
      invalidate();
    };

    // Load Blender-exported GLB
    const loader = new GLTFLoader();
    const gltfGeometries: THREE.BufferGeometry[] = [];
    const gltfMaterials: THREE.Material[] = [];

    loader.load(
      "/models/shay-door.glb",
      (gltf) => {
        if (disposed) return;

        gltf.scene.traverse((obj) => {
          if (obj.name === "DoorPivot") {
            modelRefs.doorPivot = obj;
          } else if (obj.name === "HingeArm") {
            modelRefs.hingeArm = obj;
          }

          if (obj instanceof THREE.Mesh) {
            gltfGeometries.push(obj.geometry);
            if (Array.isArray(obj.material)) {
              obj.material.forEach((m) => gltfMaterials.push(m));
            } else if (obj.material) {
              gltfMaterials.push(obj.material);
            }

            obj.castShadow = !obj.name.startsWith("Downlight") && obj.name !== "InteriorWalls" && obj.name !== "InteriorFloor" && obj.name !== "InteriorCeiling";
            obj.receiveShadow = !obj.name.startsWith("DownlightLens");

            switch (obj.name) {
              case "WallPortal":
                obj.material = mats.wallPortal;
                break;
              case "FloorExterior":
                obj.material = mats.floorStone;
                break;
              case "ThresholdStrip":
                obj.material = mats.threshold;
                break;
              case "InteriorWalls":
                obj.material = mats.interiorWall;
                break;
              case "InteriorFloor":
                obj.material = mats.interiorFloor;
                break;
              case "InteriorCeiling":
                obj.material = mats.interiorCeiling;
                break;
              case "InteriorPlinth":
              case "HiddenFrame":
              case "DoorCore":
              case "DoorEdge":
                obj.material = mats.hiddenFrame;
                break;
              case "RubberGasket":
                obj.material = mats.gasket;
                break;
              case "StrikePlate":
              case "HingeJamb":
              case "HingeArm":
              case "HingeLeaf":
              case "LockFaceplate":
              case "KeyEscutcheon":
                obj.material = mats.steel;
                break;
              case "PullHandle":
              case "InteriorLever":
                obj.material = mats.pullHandle;
                break;
              case "DoorInteriorFace":
                obj.material = mats.doorInterior;
                break;
              case "DownlightBezel_L":
              case "DownlightBezel_R":
                obj.material = mats.downlightBezel;
                break;
              case "DownlightLens_L":
              case "DownlightLens_R":
                obj.material = mats.downlightLens;
                break;
              case "Surround_Slats":
              case "Leaf_Slats":
                modelRefs.slatsMeshes.push(obj);
                break;
              case "Surround_SlatBack":
              case "Leaf_SlatBack":
                obj.material = mats.slatBack;
                modelRefs.slatBackMeshes.push(obj);
                break;
              case "Surround_Porcelain":
              case "Leaf_Porcelain":
                obj.material = mats.porcelain;
                modelRefs.porcelainMeshes.push(obj);
                break;
              case "Surround_PorcGrout":
              case "Leaf_PorcGrout":
                obj.material = mats.slatBack;
                modelRefs.porcelainMeshes.push(obj);
                break;
              case "Surround_Glass":
              case "Leaf_Glass":
                obj.material = mats.glass;
                modelRefs.glassMeshes.push(obj);
                break;
              case "Surround_GlassTrim":
              case "Leaf_GlassTrim":
                obj.material = mats.glassTrim;
                modelRefs.glassMeshes.push(obj);
                break;
            }
          }
        });

        applyFinish(modelRefs, mats, finishRef.current);
        scene.add(gltf.scene);
        updateCameraAndLights();
        renderer.render(scene, camera);
        onLoadedRef.current?.();
      },
      undefined,
      () => {
        if (!disposed) onErrorRef.current?.();
      },
    );

    // Pointer interaction (horizontal drag orbits smoothly, tap toggles door open/close)
    const canvas = renderer.domElement;
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let lastX = 0;
    let lastY = 0;
    let totalMove = 0;

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      dragging = true;
      startX = e.clientX;
      startY = e.clientY;
      lastX = e.clientX;
      lastY = e.clientY;
      totalMove = 0;
      canvas.style.cursor = "grabbing";
      canvas.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      totalMove = Math.max(
        totalMove,
        Math.hypot(e.clientX - startX, e.clientY - startY),
      );

      camAzimuthTgt = THREE.MathUtils.clamp(
        camAzimuthTgt - dx * 0.0052,
        MIN_AZIMUTH,
        MAX_AZIMUTH,
      );
      if (e.pointerType === "mouse") {
        camElevTgt = THREE.MathUtils.clamp(
          camElevTgt + dy * 0.0028,
          MIN_ELEVATION,
          MAX_ELEVATION,
        );
      }
      if (totalMove > 8 && !userHasRotated) {
        userHasRotated = true;
        onUserRotateRef.current?.(true);
      }
      invalidate();
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      canvas.style.cursor = "grab";
      try {
        canvas.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore if capture was already released
      }
      if (totalMove < 6) {
        onToggleOpenRef.current();
      }
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);

    // ResizeObserver for crisp responsive framing
    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry || disposed) return;
      const w = Math.max(1, Math.round(entry.contentRect.width));
      const h = Math.max(1, Math.round(entry.contentRect.height));
      const nextAspect = w / h;
      camera.aspect = nextAspect;
      camRadius = getCameraDistanceForAspect(nextAspect);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      updateCameraAndLights();
      renderer.render(scene, camera);
    });
    resizeObserver.observe(container);

    // Cleanup GPU memory completely on unmount
    return () => {
      disposed = true;
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);

      gltfGeometries.forEach((g) => g.dispose());
      gltfMaterials.forEach((m) => m.dispose());
      mats.dispose();
      envRT.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (canvas.parentElement === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  return <div ref={containerRef} className="h-full w-full" aria-hidden />;
}
