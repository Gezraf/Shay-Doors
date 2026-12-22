import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import {
  type FinishMaterials,
  createDoorMaterials,
  createFinishMaterials,
  createOutdoorEnvMap,
} from "./door3dMaterials";
import type { DoorFinishId, DoorView, FinishKind } from "./door3dFinishes";
import { createFacade } from "./door3dScene";

export type Door3DCanvasProps = {
  finish: DoorFinishId;
  /** A new object re-centres the camera even when the view id is unchanged */
  view: { id: DoorView };
  isOpen: boolean;
  /** 0 = noon, 0.5 = sunset, 1 = night */
  time: number;
  zoom: number;
  animated: boolean;
  onToggleOpen: () => void;
  onSelectView: (view: DoorView) => void;
  onZoomChange?: (zoom: number) => void;
  onLoaded: () => void;
  onError: () => void;
};

const OPEN_ANGLE = -1.12;
const FOV = 34;
const WIPE_TOP = 3.05;
const WIPE_SECONDS = 1.1;

/** Camera presets. `fit` is the [width, height] in metres that must stay in frame. */
const SHOTS: Record<
  DoorView,
  { target: [number, number, number]; az: number; el: number; fit: [number, number] }
> = {
  front: { target: [0, 1.62, 0], az: -0.2, el: 0.02, fit: [2.9, 4.1] },
  flush: { target: [-0.42, 1.62, 0], az: -0.72, el: 0.05, fit: [1.3, 1.25] },
  layers: { target: [0.1, 1.4, 0.72], az: -0.9, el: 0.12, fit: [3.4, 3.9] },
};

/** How far each door part travels, in metres, when the layers are pulled apart */
const LAYER_OFFSETS: Record<string, number> = {
  DoorInteriorFace: 0.32,
  InteriorLever: 0.32,
  RubberGasket: 0.62,
  DoorCore: 0.92,
  DoorEdge: 0.92,
  LockFaceplate: 0.92,
  PullHandle: 1.62,
  KeyEscutcheon: 1.62,
};
const CLADDING_OFFSET = 1.27;
const HIDDEN_HINGE_PARTS = new Set(["HingeArm", "HingeJamb", "HingeLeaf"]);
const MIN_ZOOM = 0.75;
const MAX_ZOOM = 2.4;

type Label = {
  text: string;
  pos: THREE.Vector3;
  view: DoorView;
  goTo?: DoorView;
};

const LABELS: Label[] = [
  { text: "קו אפס", pos: new THREE.Vector3(-0.52, 2.05, 0.01), view: "front", goTo: "flush" },
  { text: "שכבות", pos: new THREE.Vector3(0.05, 0.75, 0.01), view: "front", goTo: "layers" },
  { text: "משקוף סמוי", pos: new THREE.Vector3(0.55, 2.8, 0), view: "layers" },
  { text: "פנים הדלת", pos: new THREE.Vector3(-0.3, 2.2, 0.3), view: "layers" },
  { text: "אטם היקפי", pos: new THREE.Vector3(-0.52, 0.14, 0.58), view: "layers" },
  { text: "ליבה", pos: new THREE.Vector3(0.1, 2.56, 0.92), view: "layers" },
  { text: "חיפוי", pos: new THREE.Vector3(0.2, 1.1, 1.27), view: "layers" },
  { text: "ידית", pos: new THREE.Vector3(-0.36, 1.98, 1.68), view: "layers" },
];

/** Critically damped spring: eases in as well as out, like a heavy door */
class Spring {
  v = 0;
  constructor(
    public x: number,
    public to: number,
    private w: number,
  ) {}
  step(seconds: number) {
    // Small sub-steps keep the spring stable and on schedule at low frame rates
    const steps = Math.ceil(seconds / 0.02);
    const dt = seconds / steps;
    for (let i = 0; i < steps; i++) {
      this.v += (this.w * this.w * (this.to - this.x) - 2 * this.w * this.v) * dt;
      this.x += this.v * dt;
    }
    if (Math.abs(this.to - this.x) + Math.abs(this.v) < 0.0006) this.snap();
  }
  snap() {
    this.x = this.to;
    this.v = 0;
  }
  get moving() {
    return this.x !== this.to;
  }
}

export default function Door3DCanvas(props: Door3DCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const labelRefs = useRef<(HTMLElement | null)[]>([]);
  const propsRef = useRef(props);
  propsRef.current = props;
  const syncRef = useRef<(() => void) | null>(null);
  const { finish, view, isOpen, time, zoom, animated } = props;

  useEffect(() => {
    syncRef.current?.();
  }, [finish, view, isOpen, time, zoom, animated]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    } catch {
      propsRef.current.onError();
      return;
    }
    // Phones get fewer pixels, leaves and shadow texels
    const lite = window.matchMedia("(pointer: coarse)").matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lite ? 1.5 : 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.shadowMap.autoUpdate = false;
    renderer.localClippingEnabled = true;
    const canvas = renderer.domElement;
    canvas.style.cssText = "display:block;width:100%;height:100%;touch-action:none;cursor:grab";
    container.prepend(canvas);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    const envRT = pmrem.fromScene(room, 0.04);
    scene.environment = envRT.texture;
    room.dispose();
    pmrem.dispose();
    // Created lazily only when a glass finish is selected (faster initial 3D startup)
    let outdoorEnvRT: THREE.WebGLRenderTarget | null = null;
    const getOutdoorEnv = () => {
      if (!outdoorEnvRT) outdoorEnvRT = createOutdoorEnvMap(renderer);
      return outdoorEnvRT.texture;
    };

    const mats = createDoorMaterials();
    const facade = createFacade(scene, mats.wallPortal, lite);
    const camera = new THREE.PerspectiveCamera(FOV, 1, 0.05, 60);

    // Animated values
    const first = SHOTS.front;
    const start = propsRef.current;
    const door = new Spring(start.isOpen ? OPEN_ANGLE : 0, start.isOpen ? OPEN_ANGLE : 0, 3.6);
    const explode = new Spring(0, 0, 4);
    const clock = new Spring(start.time, start.time, 5);
    const az = new Spring(first.az - 0.5, first.az, 2.6);
    const el = new Spring(first.el + 0.05, first.el, 2.6);
    const dist = new Spring(10, 10, 2.6);
    const target = first.target.map((n) => new Spring(n, n, 3));
    const springs = [door, explode, clock, az, el, dist, ...target];
    let drag = { az: 0, el: 0 };
    const hover = { az: 0, el: 0 };
    let zoomVal = THREE.MathUtils.clamp(start.zoom, MIN_ZOOM, MAX_ZOOM);

    // Model parts
    let doorPivot: THREE.Object3D | null = null;
    const layers: { obj: THREE.Object3D; z: number; offset: number }[] = [];
    const cladding: Record<FinishKind, { mesh: THREE.Mesh; role: "face" | "back" | "band" }[]> = {
      slats: [],
      porcelain: [],
      glass: [],
    };

    // Finishes are built on first use, then kept
    type Finish = FinishMaterials & { meshes: THREE.Mesh[] };
    const finishes = new Map<DoorFinishId, Finish>();
    const getFinish = (id: DoorFinishId): Finish => {
      const cached = finishes.get(id);
      if (cached) return cached;
      const isGlassFinish = id === "smoked" || id === "milk" || id === "mirror";
      const made = createFinishMaterials(id, isGlassFinish ? getOutdoorEnv() : undefined);
      const meshes = cladding[made.kind].map(({ mesh, role }) => {
        const copy = mesh.clone();
        copy.material =
          role === "back" ? made.back : role === "band" ? (made.band ?? made.face) : made.face;
        copy.visible = false;
        mesh.parent!.add(copy);
        if (mesh.name.startsWith("Leaf_")) {
          layers.push({ obj: copy, z: mesh.position.z, offset: CLADDING_OFFSET });
          copy.position.z = mesh.position.z + CLADDING_OFFSET * explode.x;
        }
        return copy;
      });
      const finishEntry = { ...made, meshes };
      finishes.set(id, finishEntry);
      return finishEntry;
    };

    let shown: Finish | null = null;
    let leaving: Finish | null = null;
    let wipe = 1;
    const scanMat = new THREE.MeshBasicMaterial({ color: "#ffffff", toneMapped: false });
    const scanGeo = new THREE.BoxGeometry(1.88, 0.012, 0.012);
    const scanLine = new THREE.Mesh(scanGeo, scanMat);
    scanLine.position.z = 0.012;
    scanLine.visible = false;
    scene.add(scanLine);

    const setVisible = (f: Finish, visible: boolean) =>
      f.meshes.forEach((m) => (m.visible = visible));
    const showFinish = (id: DoorFinishId) => {
      const next = getFinish(id);
      if (next === shown) return;
      if (leaving) setVisible(leaving, false);
      leaving = shown;
      shown = next;
      setVisible(next, true);
      wipe = leaving && propsRef.current.animated ? 0 : 1;
    };
    const applyWipe = () => {
      if (!shown) return;
      const eased = wipe * wipe * (3 - 2 * wipe);
      const y = WIPE_TOP * (1 - eased);
      if (wipe >= 1) {
        shown.clip.set(shown.clip.normal.set(0, 1, 0), 10);
        if (leaving) setVisible(leaving, false);
        leaving = null;
      } else {
        shown.clip.set(shown.clip.normal.set(0, 1, 0), -y);
        leaving?.clip.set(leaving.clip.normal.set(0, -1, 0), y);
      }
      scanLine.visible = wipe < 1;
      scanLine.position.y = y;
    };

    const fitDistance = ([w, h]: [number, number]) =>
      Math.max(h / 2, w / 2 / camera.aspect) / Math.tan(THREE.MathUtils.degToRad(FOV / 2));

    let currentView: Door3DCanvasProps["view"] = { id: "front" };
    const aim = () => {
      const shot = SHOTS[currentView.id];
      az.to = shot.az + drag.az + hover.az;
      el.to = THREE.MathUtils.clamp(shot.el + drag.el + hover.el, -0.1, 0.48);
      dist.to = fitDistance(shot.fit) / zoomVal;
      target.forEach((s, i) => (s.to = shot.target[i]));
    };

    const projected = new THREE.Vector3();
    const placeLabels = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      const settledView = currentView.id === "layers" ? explode.x > 0.85 : !explode.moving;
      LABELS.forEach((label, i) => {
        const node = labelRefs.current[i];
        if (!node) return;
        const show =
          label.view === currentView.id &&
          settledView &&
          (label.view !== "front" || door.x > -0.05);
        node.style.visibility = show ? "visible" : "hidden";
        node.style.opacity = show ? "1" : "0";
        if (!show) return;
        projected.copy(label.pos).project(camera);
        node.style.transform = `translate(${((projected.x + 1) / 2) * w}px, ${((1 - projected.y) / 2) * h}px) translate(-50%, -50%)`;
      });
    };

    let frame = 0;
    let last = 0;
    let disposed = false;
    const render = (now: number) => {
      frame = 0;
      if (disposed) return;
      const dt = last ? Math.min(0.2, Math.max(0.001, (now - last) / 1000)) : 1 / 60;
      last = now;

      const still = !propsRef.current.animated;
      const castersMoved = door.moving || explode.moving || clock.moving || wipe < 1;
      springs.forEach((s) => (still ? s.snap() : s.step(dt)));
      if (wipe < 1) wipe = still ? 1 : Math.min(1, wipe + dt / WIPE_SECONDS);
      applyWipe();

      if (doorPivot) doorPivot.rotation.y = door.x;
      layers.forEach(({ obj, z, offset }) => (obj.position.z = z + offset * explode.x));
      facade.setTime(clock.x, renderer, mats.downlightLens);
      if (castersMoved) renderer.shadowMap.needsUpdate = true;

      const cosEl = Math.cos(el.x);
      camera.position.set(
        target[0].x + Math.sin(az.x) * cosEl * dist.x,
        Math.max(0.1, target[1].x + Math.sin(el.x) * dist.x),
        target[2].x + Math.cos(az.x) * cosEl * dist.x,
      );
      camera.lookAt(target[0].x, target[1].x, target[2].x);
      camera.updateMatrixWorld();
      renderer.render(scene, camera);
      placeLabels();

      if (wipe < 1 || springs.some((s) => s.moving)) frame = requestAnimationFrame(render);
      else last = 0; // nothing moves, so the GPU goes idle
    };
    const invalidate = () => {
      if (!frame && !disposed) frame = requestAnimationFrame(render);
    };

    const sync = () => {
      const p = propsRef.current;
      if (p.view !== currentView) {
        currentView = p.view;
        drag = { az: 0, el: 0 };
      }
      door.to = p.isOpen ? OPEN_ANGLE : 0;
      explode.to = p.view.id === "layers" ? 1 : 0;
      clock.to = p.time;
      zoomVal = THREE.MathUtils.clamp(p.zoom, MIN_ZOOM, MAX_ZOOM);
      aim();
      if (doorPivot) showFinish(p.finish);
      renderer.shadowMap.needsUpdate = true;
      invalidate();
    };
    syncRef.current = sync;

    const resize = () => {
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      aim();
      dist.snap();
      if (doorPivot) {
        // Draw now: setSize clears the canvas and would flash until the next frame
        if (frame) cancelAnimationFrame(frame);
        render(performance.now());
      }
    };

    const gltfResources: { dispose: () => void }[] = [];
    new GLTFLoader().load(
      "/models/shay-door.glb",
      (gltf) => {
        if (disposed) return;
        const byName: Record<string, THREE.Material> = {
          WallPortal: mats.wallPortal,
          FloorExterior: mats.floorStone,
          ThresholdStrip: mats.threshold,
          InteriorWalls: mats.interiorWall,
          InteriorFloor: mats.interiorFloor,
          InteriorCeiling: mats.interiorCeiling,
          InteriorPlinth: mats.hiddenFrame,
          HiddenFrame: mats.hiddenFrame,
          DoorCore: mats.hiddenFrame,
          DoorEdge: mats.hiddenFrame,
          RubberGasket: mats.gasket,
          StrikePlate: mats.steel,
          HingeJamb: mats.steel,
          HingeArm: mats.steel,
          HingeLeaf: mats.steel,
          LockFaceplate: mats.steel,
          KeyEscutcheon: mats.steel,
          PullHandle: mats.pullHandle,
          InteriorLever: mats.pullHandle,
          DoorInteriorFace: mats.doorInterior,
          DownlightBezel_L: mats.downlightBezel,
          DownlightBezel_R: mats.downlightBezel,
          DownlightLens_L: mats.downlightLens,
          DownlightLens_R: mats.downlightLens,
        };
        gltf.scene.traverse((obj) => {
          if (obj.name === "DoorPivot") doorPivot = obj;
          if (HIDDEN_HINGE_PARTS.has(obj.name)) {
            obj.visible = false;
            return;
          }
          if (!(obj instanceof THREE.Mesh)) return;
          gltfResources.push(obj.geometry, ...[obj.material].flat());
          obj.castShadow = !obj.name.startsWith("Downlight");
          obj.receiveShadow = true;
          if (byName[obj.name]) obj.material = byName[obj.name];
          if (obj.name in LAYER_OFFSETS) {
            layers.push({ obj, z: obj.position.z, offset: LAYER_OFFSETS[obj.name] });
          }
          const part =
            /^(?:Surround|Leaf)_(Slats|SlatBack|Porcelain|PorcGrout|Glass|GlassBand|GlassTrim)$/.exec(
              obj.name,
            )?.[1];
          if (part) {
            const kind: FinishKind = part.startsWith("Slat")
              ? "slats"
              : part.startsWith("Porc")
                ? "porcelain"
                : "glass";
            const role: "face" | "back" | "band" =
              part === "GlassBand"
                ? "band"
                : ["SlatBack", "PorcGrout", "GlassTrim"].includes(part)
                  ? "back"
                  : "face";
            cladding[kind].push({ mesh: obj, role });
            obj.visible = false;
          }
        });
        scene.add(gltf.scene);
        sync();
        propsRef.current.onLoaded();
      },
      undefined,
      () => {
        if (!disposed) propsRef.current.onError();
      },
    );

    // Drag orbits (mouse + touch), pinch zooms (touch), tap opens the door, mouse hover adds slight parallax
    const activePointers = new Map<number, { x: number; y: number }>();
    let dragMoved = 0;
    let wasPinch = false;
    let pinchStartDist = 0;
    let pinchStartZoom = zoomVal;

    const getPinchDist = () => {
      const pts = Array.from(activePointers.values());
      if (pts.length < 2) return 0;
      return Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      canvas.setPointerCapture(e.pointerId);
      if (activePointers.size === 1) {
        dragMoved = 0;
        wasPinch = false;
        canvas.style.cursor = "grabbing";
      } else if (activePointers.size === 2) {
        pinchStartDist = getPinchDist();
        pinchStartZoom = zoomVal;
        wasPinch = true;
      }
    };

    const onMove = (e: PointerEvent) => {
      if (activePointers.has(e.pointerId)) {
        const prev = activePointers.get(e.pointerId)!;
        activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

        if (activePointers.size >= 2 && pinchStartDist > 0) {
          const currDist = getPinchDist();
          if (currDist > 0) {
            const nextZoom = THREE.MathUtils.clamp(
              pinchStartZoom * (currDist / pinchStartDist),
              MIN_ZOOM,
              MAX_ZOOM,
            );
            zoomVal = nextZoom;
            propsRef.current.onZoomChange?.(nextZoom);
            aim();
            invalidate();
          }
          return;
        }

        if (activePointers.size === 1) {
          const dx = e.clientX - prev.x;
          const dy = e.clientY - prev.y;
          dragMoved += Math.hypot(dx, dy);
          drag.az = THREE.MathUtils.clamp(drag.az - dx * 0.005, -1.05, 1.15);
          drag.el = THREE.MathUtils.clamp(drag.el + dy * 0.003, -0.1, 0.42);
        }
      } else if (e.pointerType === "mouse") {
        const r = canvas.getBoundingClientRect();
        hover.az = -((e.clientX - r.left) / r.width - 0.5) * 0.09;
        hover.el = ((e.clientY - r.top) / r.height - 0.5) * 0.03;
      } else return;
      aim();
      invalidate();
    };

    const onUp = (e: PointerEvent) => {
      if (!activePointers.has(e.pointerId)) return;
      activePointers.delete(e.pointerId);
      if (activePointers.size === 1) {
        // Reset pinch state so remaining finger orbits cleanly with zero jump
        pinchStartDist = 0;
        return;
      }
      if (activePointers.size === 0) {
        canvas.style.cursor = "grab";
        const tapped = dragMoved < 8 && !wasPinch && e.type === "pointerup";
        pinchStartDist = 0;
        wasPinch = false;
        if (tapped) propsRef.current.onToggleOpen();
      }
    };
    const onLost = (e: Event) => {
      e.preventDefault();
      propsRef.current.onError();
    };
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);
    canvas.addEventListener("webglcontextlost", onLost);

    resize();
    dist.x = dist.to * 1.35; // opening move: the camera glides in
    const observer = new ResizeObserver(resize);
    observer.observe(container);

    return () => {
      disposed = true;
      syncRef.current = null;
      if (frame) cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      canvas.removeEventListener("webglcontextlost", onLost);
      gltfResources.forEach((r) => r.dispose());
      finishes.forEach((f) => f.dispose());
      scanGeo.dispose();
      scanMat.dispose();
      facade.dispose();
      mats.dispose();
      envRT.dispose();
      outdoorEnvRT?.dispose();
      renderer.dispose();
      canvas.remove();
    };
  }, []);

  return (
    <div ref={containerRef} dir="ltr" className="relative h-full w-full overflow-hidden">
      {LABELS.map((label, i) => {
        const ref = (node: HTMLElement | null) => {
          labelRefs.current[i] = node;
        };
        const position = "invisible absolute top-0 left-0 transition-opacity duration-300";
        return label.goTo ? (
          <button
            key={label.text}
            ref={ref}
            type="button"
            dir="rtl"
            onClick={() => props.onSelectView(label.goTo!)}
            className={`${position} group grid h-11 w-11 place-items-center`}
          >
            <span className="h-3.5 w-3.5 rounded-full border-2 border-white bg-[color:var(--brand)] shadow-[0_0_0_5px_rgb(255_255_255/0.28)] transition-transform group-hover:scale-125" />
            <span className="absolute top-9 rounded bg-[color:var(--ink)] px-2 py-0.5 text-xs font-medium whitespace-nowrap text-white">
              {label.text}
            </span>
          </button>
        ) : (
          <span
            key={label.text}
            ref={ref}
            dir="rtl"
            className={`${position} pointer-events-none rounded bg-[color:var(--ink)] px-2 py-1 text-xs font-medium whitespace-nowrap text-white sm:text-sm`}
          >
            {label.text}
          </span>
        );
      })}
    </div>
  );
}
