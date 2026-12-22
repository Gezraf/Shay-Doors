import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { DoorClosed, DoorOpen, Moon, Pause, Play, Sun, ZoomIn, ZoomOut } from "lucide-react";
import { cloudinaryUrl } from "@/data/gallery";
import { useMotionEnabled } from "@/hooks/use-motion";
import { type DoorFinishId, DOOR_MATERIALS, DOOR_VIEWS, type DoorView } from "./door3dFinishes";
import { Words } from "./Reveal";
import { WhatsAppIcon } from "./WhatsAppIcon";

const Door3DCanvas = lazy(() => import("./Door3DCanvas"));

type TourStop = { finish: DoorFinishId; view: DoorView; open: boolean; time: number };

/** The guided tour: one stop every few seconds, looping until the visitor takes over */
const TOUR: TourStop[] = [
  { finish: "oak", view: "front", open: false, time: 0.1 },
  { finish: "oak", view: "front", open: true, time: 0.5 },
  { finish: "marble", view: "front", open: false, time: 0.4 },
  { finish: "marble", view: "layers", open: false, time: 0.4 },
  { finish: "basalt", view: "flush", open: false, time: 0.55 },
  { finish: "smoked", view: "front", open: false, time: 0.9 },
  { finish: "walnut", view: "front", open: true, time: 1 },
];
const TOUR_STEP_MS = 4200;

function supportsWebGL2(): boolean {
  try {
    return Boolean(document.createElement("canvas").getContext("webgl2"));
  } catch {
    return false;
  }
}

function timeLabel(time: number): string {
  if (time < 0.25) return "צהריים";
  if (time < 0.7) return "שקיעה";
  return "לילה";
}

export function Door3DShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const [canvasState, setCanvasState] = useState<"waiting" | "loading" | "ready" | "failed">(
    "waiting",
  );
  const [finish, setFinish] = useState<DoorFinishId>("walnut");
  const [view, setView] = useState<{ id: DoorView }>({ id: "front" });
  const [isOpen, setIsOpen] = useState(false);
  const [time, setTime] = useState(0.5);
  const [zoom, setZoom] = useState(1);
  const [tour, setTour] = useState<number | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const touched = useRef(false);
  const motionEnabled = useMotionEnabled();

  const material = DOOR_MATERIALS.find((m) => m.shades.some((s) => s.id === finish))!;
  const shade = material.shades.find((s) => s.id === finish)!;
  const viewInfo = DOOR_VIEWS.find((v) => v.id === view.id)!;

  // three.js loads only when the section gets close to the screen
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        io.disconnect();
        setCanvasState(supportsWebGL2() ? "loading" : "failed");
      },
      { rootMargin: "350px 0px" },
    );
    io.observe(sectionRef.current!);
    return () => io.disconnect();
  }, []);

  // The door opens by itself the first time the scene is on screen
  useEffect(() => {
    if (canvasState !== "ready" || !motionEnabled) return;
    let timer = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        io.disconnect();
        timer = window.setTimeout(() => {
          if (!touched.current) setIsOpen(true);
        }, 1400);
      },
      { threshold: 0.6 },
    );
    io.observe(stageRef.current!);
    return () => {
      io.disconnect();
      window.clearTimeout(timer);
    };
  }, [canvasState, motionEnabled]);

  useEffect(() => {
    if (tour === null) return;
    const stop = TOUR[tour % TOUR.length];
    setFinish(stop.finish);
    setView({ id: stop.view });
    setIsOpen(stop.open);
    setTime(stop.time);
    setZoom(1);
    const timer = window.setTimeout(() => setTour(tour + 1), TOUR_STEP_MS);
    return () => window.clearTimeout(timer);
  }, [tour]);

  // Pause the guided tour automatically when the section scrolls off screen
  useEffect(() => {
    if (tour === null || !sectionRef.current || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) {
          setTour(null);
        }
      },
      { threshold: 0.01 },
    );
    io.observe(sectionRef.current);
    return () => io.disconnect();
  }, [tour]);

  // Any touch, click or key inside the section hands control back to the visitor
  const takeOver = (event: React.SyntheticEvent) => {
    touched.current = true;
    if (!(event.target as Element).closest("[data-tour]")) setTour(null);
  };

  const selectView = (id: DoorView) => {
    setView({ id });
    setZoom(1);
    if (id === "flush" || id === "layers") setIsOpen(false);
  };
  const toggleOpen = () => {
    if (view.id !== "front") setView({ id: "front" });
    setIsOpen((open) => (view.id === "layers" ? true : !open));
  };

  const live = canvasState === "loading" || canvasState === "ready";
  const whatsappUrl = `https://wa.me/972525085086?text=${encodeURIComponent(
    `שלום שי, הרכבתי דלת קו אפס בהדמיה באתר: ${material.label}, גוון ${shade.label}. אשמח להצעת מחיר.`,
  )}`;

  return (
    <section
      id="studio-3d"
      ref={sectionRef}
      onPointerDownCapture={takeOver}
      onKeyDownCapture={takeOver}
      className="scroll-mt-24 bg-[color:var(--obsidian)] pt-10 text-white sm:pt-16 lg:scroll-mt-20 lg:pt-20"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-2.5 px-5 pb-5 sm:gap-3 sm:px-8 sm:pb-8 lg:flex-row lg:items-end lg:justify-between">
        <h2 className="font-display text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
          <Words text="הרכיבו את הדלת שלכם" />
        </h2>
        <p className="max-w-md leading-7 text-slate-300">
          בחרו חיפוי וגוון, סובבו והתקרבו לדלת, וראו אותה בצהריים, בשקיעה ובלילה.
        </p>
      </div>

      {/* On small screens the scene stays pinned while the controls scroll under it */}
      <div className="z-10 max-lg:sticky max-lg:top-[99px] lg:relative">
        <div
          ref={stageRef}
          className="relative h-[33svh] min-h-[220px] max-h-[280px] w-full overflow-hidden bg-[#8d94a3] lg:h-[72svh] lg:min-h-0 lg:max-h-[780px]"
        >
          {canvasState !== "ready" && (
            <img
              src={cloudinaryUrl(material.photo, "f_auto,q_auto,w_1400,h_900,c_fill")}
              srcSet={`${cloudinaryUrl(material.photo, "f_auto,q_auto,w_720,h_540,c_fill")} 720w, ${cloudinaryUrl(material.photo, "f_auto,q_auto,w_1400,h_900,c_fill")} 1400w`}
              sizes="100vw"
              alt={`דלת קו אפס בחיפוי ${material.label}`}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}
          {live && (
            <div
              className={`absolute inset-0 transition-opacity duration-700 ${canvasState === "ready" ? "" : "opacity-0"}`}
            >
              <Suspense fallback={null}>
                <Door3DCanvas
                  finish={finish}
                  view={view}
                  isOpen={isOpen}
                  time={time}
                  zoom={zoom}
                  animated={motionEnabled}
                  onToggleOpen={toggleOpen}
                  onSelectView={selectView}
                  onZoomChange={setZoom}
                  onLoaded={() => setCanvasState("ready")}
                  onError={() => setCanvasState("failed")}
                />
              </Suspense>
            </div>
          )}
          {canvasState === "loading" && (
            <p
              role="status"
              className="absolute top-4 right-4 rounded bg-[color:var(--ink)] px-3 py-1.5 text-sm sm:top-8 sm:right-8"
            >
              טוען את ההדמיה
            </p>
          )}
        </div>
        {canvasState === "ready" && (
          <button
            type="button"
            data-tour
            onClick={() => setTour(tour === null ? 0 : null)}
            className="press absolute top-3 left-3 inline-flex min-h-11 items-center gap-2 rounded-md bg-white px-4 text-sm font-semibold text-[color:var(--ink)] lg:top-8 lg:left-8"
          >
            {tour === null ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            {tour === null ? "סיור מודרך" : "עצירת הסיור"}
          </button>
        )}
        {canvasState === "ready" && (
          <div
            aria-live={tour === null ? "polite" : "off"}
            className="pointer-events-none bg-[color:var(--ink)] px-5 py-2.5 sm:px-8 lg:absolute lg:top-8 lg:right-8 lg:max-w-xs lg:rounded-md lg:p-4"
          >
            <p className="font-display text-xl max-lg:hidden">{viewInfo.title}</p>
            <p className="text-xs leading-5 text-slate-300 sm:text-sm sm:leading-6 lg:mt-1">
              {viewInfo.text}
            </p>
          </div>
        )}
      </div>

      <div className="mx-auto max-w-7xl px-5 pb-10 sm:px-8 sm:pb-16 lg:pb-20">
        {canvasState !== "failed" && (
          <div className="flex flex-col gap-3 border-b border-white/12 py-3.5 lg:flex-row lg:items-center lg:justify-between lg:gap-4 lg:py-5">
            <div className="filters-scroll -mx-5 flex gap-1 overflow-x-auto px-5 lg:mx-0 lg:px-0">
              {DOOR_VIEWS.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  aria-pressed={view.id === v.id}
                  onClick={() => selectView(v.id)}
                  className={`press min-h-11 shrink-0 rounded-md px-4 text-sm font-medium transition-colors ${
                    view.id === v.id
                      ? "bg-white text-[color:var(--ink)]"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {v.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-4">
              <label htmlFor="door-time" className="w-14 shrink-0 text-sm font-medium">
                <span className="sr-only">שעה ביום: </span>
                {timeLabel(time)}
              </label>
              <Sun aria-hidden className="h-4 w-4 shrink-0 text-slate-400" />
              <input
                id="door-time"
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={time}
                aria-valuetext={timeLabel(time)}
                onChange={(e) => setTime(Number(e.target.value))}
                className="h-11 min-w-0 flex-1 cursor-pointer accent-white lg:w-52"
              />
              <Moon aria-hidden className="h-4 w-4 shrink-0 text-slate-400" />
              <div className="hidden items-center gap-2 border-r border-white/15 pr-4 lg:flex">
                <label htmlFor="door-zoom" className="sr-only">
                  זום בהדמיה
                </label>
                <ZoomOut aria-hidden className="h-4 w-4 shrink-0 text-slate-400" />
                <input
                  id="door-zoom"
                  type="range"
                  min={0.75}
                  max={2.4}
                  step={0.05}
                  value={zoom}
                  aria-valuetext={`${Math.round(zoom * 100)}%`}
                  onChange={(e) => setZoom(Number(e.target.value))}
                  className="h-11 w-28 cursor-pointer accent-white"
                />
                <ZoomIn aria-hidden className="h-4 w-4 shrink-0 text-slate-400" />
              </div>
              <button
                type="button"
                onClick={toggleOpen}
                className="press inline-flex min-h-11 shrink-0 items-center gap-2 rounded-md border border-white/25 px-4 text-sm font-medium transition-colors hover:bg-white/10"
              >
                {isOpen ? <DoorClosed className="h-4 w-4" /> : <DoorOpen className="h-4 w-4" />}
                {isOpen ? "סגירה" : "פתיחה"}
              </button>
            </div>
          </div>
        )}

        {/* One-thumb mobile material tabs + 3-swatch row */}
        <div className="py-5 sm:hidden">
          <div
            role="tablist"
            aria-label="בחירת סוג חיפוי"
            className="grid grid-cols-4 gap-1 rounded-lg bg-white/[0.06] p-1"
          >
            {DOOR_MATERIALS.map((m) => {
              const active = m === material;
              const shortLabel =
                m.id === "wood-look"
                  ? "דמוי עץ"
                  : m.id === "aluminum"
                    ? "צבוע"
                    : m.id === "porcelain"
                      ? "פורצלן"
                      : "זכוכית";
              return (
                <button
                  key={m.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    if (!active) setFinish(m.shades[0].id);
                  }}
                  className={`press min-h-10 rounded-md px-1 text-center text-xs font-medium whitespace-nowrap transition-colors ${
                    active
                      ? "bg-white text-[color:var(--ink)]"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  {shortLabel}
                </button>
              );
            })}
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {material.shades.map((s) => {
              const selected = s.id === finish;
              return (
                <button
                  key={s.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setFinish(s.id)}
                  className="press group text-right text-xs"
                >
                  <span
                    aria-hidden
                    className={`block h-14 rounded-sm outline-2 outline-offset-2 transition-[outline-color] ${
                      selected
                        ? "outline-white"
                        : "outline-transparent group-hover:outline-white/40"
                    }`}
                    style={{ background: s.swatch }}
                  />
                  <span className={`mt-1.5 block ${selected ? "text-white" : "text-slate-400"}`}>
                    {s.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Full 4-column swatch grid on tablet/desktop */}
        <div className="hidden gap-x-8 gap-y-6 py-7 sm:grid sm:grid-cols-2 lg:grid-cols-4">
          {DOOR_MATERIALS.map((m) => (
            <fieldset key={m.id}>
              <legend
                className={`text-sm font-medium ${m === material ? "text-white" : "text-slate-400"}`}
              >
                {m.label}
              </legend>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {m.shades.map((s) => {
                  const selected = s.id === finish;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setFinish(s.id)}
                      className="press group text-right text-xs"
                    >
                      <span
                        aria-hidden
                        className={`block h-14 rounded-sm outline-2 outline-offset-2 transition-[outline-color] ${
                          selected
                            ? "outline-white"
                            : "outline-transparent group-hover:outline-white/40"
                        }`}
                        style={{ background: s.swatch }}
                      />
                      <span className={`mt-2 block ${selected ? "text-white" : "text-slate-400"}`}>
                        {s.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ))}
        </div>

        <div className="flex flex-col gap-4 border-t border-white/12 pt-6 sm:flex-row sm:items-center">
          <p className="flex-1 font-display text-xl">
            {material.label}, {shade.label}
          </p>
          <Link
            to="/doors/$slug"
            params={{ slug: material.category }}
            className="inline-flex min-h-11 items-center text-sm font-medium text-slate-300 underline underline-offset-4 hover:text-white"
          >
            עבודות אמיתיות בחומר הזה
          </Link>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="press btn-brand inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-6 font-semibold"
          >
            <WhatsAppIcon className="h-5 w-5" />
            שלחו לשי את הדלת הזאת
          </a>
        </div>
      </div>
    </section>
  );
}
