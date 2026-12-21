import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  DoorClosed,
  DoorOpen,
  RotateCcw,
  SunMedium,
} from "lucide-react";
import { BlurText } from "@/components/reactbits/BlurText";
import { type GalleryCategory, cloudinaryUrl } from "@/data/gallery";
import { useMotionEnabled } from "@/hooks/use-motion";
import type { DoorFinishId } from "./door3dMaterials";

const Door3DCanvas = lazy(() => import("./Door3DCanvas"));

type FinishOption = {
  id: DoorFinishId;
  label: string;
  subtitle: string;
  swatch: string;
  category: GalleryCategory;
  fallbackUrl: string;
};

const FINISH_OPTIONS: FinishOption[] = [
  {
    id: "wood-slat",
    label: "אלומיניום דמוי עץ",
    subtitle: "שלבים אופקיים בגוון אגוז כהה",
    swatch: "linear-gradient(135deg, #6a3d28 0%, #3a1f14 100%)",
    category: "line-zero-aluminum",
    fallbackUrl:
      "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540882/32_rrdodm.jpg",
  },
  {
    id: "matte-black",
    label: "אלומיניום שחור מט",
    subtitle: "צביעה בתנור בגימור אדריכלי",
    swatch: "linear-gradient(135deg, #2b3342 0%, #0f141d 100%)",
    category: "line-zero-aluminum",
    fallbackUrl:
      "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540878/30_b8entx.jpg",
  },
  {
    id: "porcelain",
    label: "גרניט פורצלן",
    subtitle: "לוחות אבן בגוון בזלת כהה",
    swatch: "linear-gradient(135deg, #3c434e 0%, #1c2026 100%)",
    category: "line-zero-porcelain",
    fallbackUrl:
      "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534259/WhatsApp_Image_2025-08-06_at_21.49.38_lrxcgv.jpg",
  },
  {
    id: "glass",
    label: "זכוכית מעושנת",
    subtitle: "לוחות מחוסמים עם פרופיל כסף",
    swatch: "linear-gradient(135deg, #284b73 0%, #0b1626 100%)",
    category: "line-zero-glass",
    fallbackUrl:
      "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534605/WhatsApp_Image_2025-08-06_at_22.12.35_lqvlmp.jpg",
  },
];

function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl2") || canvas.getContext("webgl"),
    );
  } catch {
    return false;
  }
}

function getLightDirectionLabel(angle: number): string {
  if (angle < -12) return "שמאל";
  if (angle > 12) return "ימין";
  return "מרכז";
}

export function Door3DShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [canWebGL, setCanWebGL] = useState(false);
  const [canvasFailed, setCanvasFailed] = useState(false);
  const [canvasReady, setCanvasReady] = useState(false);

  const [finish, setFinish] = useState<DoorFinishId>("wood-slat");
  const [isOpen, setIsOpen] = useState(false);
  const [lightAngle, setLightAngle] = useState(-32);
  const [userRotated, setUserRotated] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);

  const motionEnabled = useMotionEnabled();
  const activeFinish =
    FINISH_OPTIONS.find((opt) => opt.id === finish) ?? FINISH_OPTIONS[0];

  // Trigger lazy Three.js load only when approaching viewport
  useEffect(() => {
    setCanWebGL(detectWebGLSupport());
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setShouldLoad(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          io.disconnect();
        }
      },
      { rootMargin: "320px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const showInteractiveCanvas =
    shouldLoad && canWebGL && motionEnabled && !canvasFailed;

  const fallbackPhotos = (
    <div className="relative h-full w-full overflow-hidden">
      {FINISH_OPTIONS.map((opt) => {
        const selected = opt.id === finish;
        return (
          <img
            key={opt.id}
            src={cloudinaryUrl(opt.fallbackUrl, "f_auto,q_auto,w_960,h_960,c_fill")}
            alt={selected ? `דוגמה של ${opt.label}` : ""}
            aria-hidden={!selected}
            loading="eager"
            decoding="async"
            fetchPriority="low"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
              selected ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          />
        );
      })}
    </div>
  );

  return (
    <section
      id="studio-3d"
      ref={sectionRef}
      className="obsidian-section relative scroll-mt-24 overflow-hidden py-10 text-white sm:py-14 lg:py-16"
    >
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Asymmetric editorial header */}
        <div className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wide text-sky-300 sm:text-sm">
              הדמיה אינטראקטיבית
            </p>
            <h2 className="mt-1.5 font-display text-3xl leading-[1.08] font-bold text-white sm:text-4xl lg:text-[2.8rem]">
              <BlurText text="דלת קו אפס מקרוב" />
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-slate-300/80 sm:text-base">
            פתחו את הדלת, בדקו את הצירים הנסתרים והחליפו בין החיפויים והתאורה בזמן אמת.
          </p>
        </div>

        <div className="mt-6 grid items-stretch gap-5 lg:grid-cols-12 lg:gap-6">
          {/* Interactive architectural viewport */}
          <div className="flex flex-col lg:col-span-7">
            <div className="relative aspect-[4/4.2] w-full flex-1 overflow-hidden rounded-[1.75rem] border border-white/10 bg-[radial-gradient(ellipse_at_50%_18%,#182944_0%,#070c16_74%)] shadow-[0_28px_70px_-30px_rgba(0,0,0,0.9)] sm:aspect-[16/11] lg:min-h-[490px] lg:aspect-auto">
              {/* Static fallback visible until WebGL frame is painted (zero layout shift) */}
              {(!showInteractiveCanvas || !canvasReady) && (
                <div className="absolute inset-0 z-0">{fallbackPhotos}</div>
              )}

              {showInteractiveCanvas && (
                <div
                  className={`absolute inset-0 z-[1] transition-opacity duration-500 ${
                    canvasReady ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <Suspense fallback={null}>
                    <Door3DCanvas
                      finish={finish}
                      isOpen={isOpen}
                      lightAngle={lightAngle}
                      resetSignal={resetSignal}
                      onToggleOpen={() => setIsOpen((prev) => !prev)}
                      onUserRotate={setUserRotated}
                      onLoaded={() => setCanvasReady(true)}
                      onError={() => setCanvasFailed(true)}
                    />
                  </Suspense>
                </div>
              )}

              {/* Subtle reset angle button (only when rotated) */}
              {showInteractiveCanvas && userRotated && (
                <button
                  type="button"
                  onClick={() => setResetSignal((n) => n + 1)}
                  aria-label="איפוס זווית תצוגה"
                  title="איפוס זווית תצוגה"
                  className="press absolute top-3.5 left-3.5 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#060a12]/72 px-3 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-md transition hover:border-sky-400/50 hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  איפוס תצוגה
                </button>
              )}
            </div>

            {/* Clean caption hint strictly BELOW the 3D viewport (never overlaps the model) */}
            {showInteractiveCanvas && canvasReady && (
              <p className="mt-2.5 text-center text-xs text-slate-400 lg:text-right">
                גררו לצדדים לסיבוב · לחצו על הדלת לפתיחה וסגירה
              </p>
            )}
          </div>

          {/* Compact Studio Controls Panel */}
          <div className="flex flex-col justify-between gap-5 rounded-[1.75rem] border border-white/10 bg-[color:var(--ink)]/70 p-5 backdrop-blur-xl sm:p-6 lg:col-span-5">
            {/* 1. Open / Close control */}
            <div>
              <p className="text-xs font-semibold text-slate-400">מצב הדלת</p>
              <button
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                className={`press mt-2.5 inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-xl px-5 py-3 text-sm font-bold transition sm:text-[0.95rem] ${
                  isOpen
                    ? "border border-sky-400/45 bg-sky-500/20 text-white hover:bg-sky-500/30"
                    : "btn-brand"
                }`}
              >
                {isOpen ? (
                  <>
                    <DoorClosed className="h-5 w-5 shrink-0" />
                    <span>סגרו את הדלת · קו אפס</span>
                  </>
                ) : (
                  <>
                    <DoorOpen className="h-5 w-5 shrink-0" />
                    <span>פתחו את הדלת · צירים נסתרים</span>
                  </>
                )}
              </button>
              <p className="mt-2.5 text-xs leading-5 text-slate-300/80">
                {isOpen
                  ? "פתוחה פנימה על 3 צירים נסתרים ומשקוף אלומיניום סמוי."
                  : "סגורה בקו אפס מוחלט עם הקיר · מרווח היקפי 4 מ״מ."}
              </p>
            </div>

            {/* 2. Material Finish 2x2 selector */}
            <div className="border-t border-white/10 pt-4">
              <p className="text-xs font-semibold text-slate-400">
                בחירת חיפוי וגימור
              </p>
              <div
                role="radiogroup"
                aria-label="בחירת חיפוי וגימור לדלת"
                className="mt-2.5 grid grid-cols-2 gap-2.5"
              >
                {FINISH_OPTIONS.map((opt) => {
                  const selected = opt.id === finish;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setFinish(opt.id)}
                      className={`press flex flex-col items-start gap-2 rounded-xl border p-3 text-right transition ${
                        selected
                          ? "border-sky-400/60 bg-sky-500/15 text-white"
                          : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:bg-white/[0.06]"
                      }`}
                    >
                      <span
                        aria-hidden
                        className="h-6 w-full rounded-lg border border-white/15"
                        style={{ background: opt.swatch }}
                      />
                      <span className="font-display text-xs font-bold sm:text-[0.82rem]">
                        {opt.label}
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 text-xs text-slate-400">
                {activeFinish.subtitle}
              </p>
            </div>

            {/* 3. Light angle slider */}
            {showInteractiveCanvas && (
              <div className="border-t border-white/10 pt-4">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="door-light-angle"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300"
                  >
                    <SunMedium className="h-4 w-4 text-sky-300" />
                    זווית תאורה
                  </label>
                  <span className="text-xs font-medium text-slate-400">
                    {getLightDirectionLabel(lightAngle)}
                  </span>
                </div>
                <input
                  id="door-light-angle"
                  type="range"
                  min={-50}
                  max={50}
                  step={1}
                  value={lightAngle}
                  onChange={(e) => setLightAngle(Number(e.target.value))}
                  className="mt-3 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-[#38bdf8]"
                />
              </div>
            )}

            {/* 4. CTA row */}
            <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-4">
              <Link
                to="/contact"
                className="press inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-sm font-bold text-white transition hover:border-sky-400/50 hover:bg-white/[0.1]"
              >
                להצעת מחיר לדגם דומה
                <ArrowLeft className="h-4 w-4" />
              </Link>
              <Link
                to="/gallery"
                search={{ cat: activeFinish.category }}
                className="inline-flex items-center justify-center gap-1.5 px-2 py-2 text-xs font-semibold text-slate-300 underline-offset-4 transition hover:text-white hover:underline sm:text-sm"
              >
                לעבודות אמיתיות
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
