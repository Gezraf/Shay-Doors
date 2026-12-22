import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { CountUp } from "@/components/reactbits/CountUp";
import { Magnet } from "@/components/reactbits/Magnet";
import { RotatingText } from "@/components/reactbits/RotatingText";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { HERO_SHOWCASE_DOORS, cloudinaryUrl } from "@/data/gallery";
import { useMotionEnabled } from "@/hooks/use-motion";
import { Words, order } from "./Reveal";

const SPECIALTIES = [
  "דלתות כניסה מעוצבות",
  "חיפויי אלומיניום דמוי עץ",
  "חיפויי גרניט פורצלן",
  "דלתות זכוכית",
  "דלתות פרובנס",
];

/** Duration slightly above the 1.05s real-photo 3D swing animation */
const SWING_CLEANUP_MS = 1100;

function doorSrc(url: string) {
  return cloudinaryUrl(url, "f_auto,q_auto,w_1000,h_1200,c_fill");
}

function doorSrcSet(url: string) {
  return `${cloudinaryUrl(url, "f_auto,q_auto,w_640,h_768,c_fill")} 640w, ${cloudinaryUrl(url, "f_auto,q_auto,w_1000,h_1200,c_fill")} 1000w, ${cloudinaryUrl(url, "f_auto,q_auto,w_1400,h_1680,c_fill")} 1400w`;
}

export function Hero() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [leavingIdx, setLeavingIdx] = useState<number | null>(null);
  const [swingKey, setSwingKey] = useState(0);
  const [portalKey, setPortalKey] = useState(0);
  const [showPortal, setShowPortal] = useState(true);
  const [preloadReady, setPreloadReady] = useState(false);
  const leaveTimer = useRef(0);
  const motionEnabled = useMotionEnabled();

  const activeDoor = HERO_SHOWCASE_DOORS[activeIdx];
  const leavingDoor = leavingIdx !== null ? HERO_SHOWCASE_DOORS[leavingIdx] : null;

  // Fallback timer so inactive hero photos preload smoothly right after first paint
  // even if the cached LCP image fired onLoad before React hydrated.
  useEffect(() => {
    const id = window.setTimeout(() => setPreloadReady(true), 450);
    return () => {
      window.clearTimeout(id);
      window.clearTimeout(leaveTimer.current);
    };
  }, []);

  // Real-photo 3D door swing: the outgoing door swings open to reveal the chosen photo immediately
  const choose = (idx: number) => {
    if (!preloadReady) setPreloadReady(true);
    if (idx === activeIdx) return;
    window.clearTimeout(leaveTimer.current);
    if (!motionEnabled) {
      setActiveIdx(idx);
      setLeavingIdx(null);
      setShowPortal(false);
      return;
    }
    setLeavingIdx(activeIdx);
    setActiveIdx(idx);
    setShowPortal(false);
    setSwingKey((k) => k + 1);
    leaveTimer.current = window.setTimeout(() => setLeavingIdx(null), SWING_CLEANUP_MS);
  };

  const handleReplay = () => {
    if (!motionEnabled) return;
    window.clearTimeout(leaveTimer.current);
    setLeavingIdx(null);
    setShowPortal(true);
    setPortalKey((k) => k + 1);
  };

  return (
    <section
      id="top"
      className="relative grid bg-[color:var(--obsidian)] text-white max-lg:pt-[99px] lg:min-h-[min(100svh,880px)] lg:grid-cols-2"
    >
      {/* RIGHT COLUMN: Architectural editorial copy, balanced CTAs & interactive trust strip */}
      <div className="hero-backdrop relative order-2 flex flex-col justify-center px-5 pt-5 pb-20 sm:px-8 sm:py-14 lg:order-1 lg:pt-28 lg:pr-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pl-14">
        <div
          data-reveal="up"
          style={order(0)}
          className="mb-2 flex h-6 items-center gap-2.5 text-[13px] font-medium text-[color:var(--brand-soft)] sm:mb-4 sm:h-7 sm:text-base"
        >
          <span aria-hidden className="h-px w-6 shrink-0 bg-[color:var(--brand-soft)]/70" />
          <RotatingText texts={SPECIALTIES} />
        </div>

        <h1 className="font-display text-[2rem] leading-[1.08] font-semibold sm:text-5xl lg:text-[3.35rem] xl:text-[3.9rem]">
          <Words text="דלתות" />{" "}
          <span className="relative inline-block">
            <Words text="קו אפס" />
            <span aria-hidden className="hero-zeroline-rule" />
          </span>
          <br />
          <span className="text-slate-200/90">
            <Words text="שנעלמות בתוך הקיר" />
          </span>
        </h1>

        <p
          data-reveal="up"
          style={order(4)}
          className="mt-3 max-w-[33rem] text-[15px] leading-6 text-slate-300 sm:mt-5 sm:text-lg sm:leading-8"
        >
          שי מודד, מייצר ומתקין בעצמו דלתות כניסה וחיפויי חזית מאלומיניום, גרניט פורצלן
          וזכוכית. כל דלת נבנית במידה מדויקת לפתח שלכם, בכל הארץ.
        </p>

        <div
          data-reveal="up"
          style={order(5)}
          className="mt-4 grid grid-cols-1 gap-2.5 min-[355px]:grid-cols-2 sm:mt-8 sm:flex sm:flex-row sm:items-center sm:gap-4"
        >
          <Magnet strength={5} className="w-full sm:w-auto">
            <Link
              to="/contact"
              className="press btn-brand inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-md px-2.5 text-[13px] font-semibold whitespace-nowrap min-[375px]:px-3 min-[375px]:text-[13.5px] sm:min-h-13 sm:w-auto sm:gap-2.5 sm:px-8 sm:text-base"
            >
              לקבלת הצעת מחיר
              <ArrowLeft className="hidden h-4 w-4 min-[375px]:block" />
            </Link>
          </Magnet>

          <a
            href="#studio-3d"
            className="press group inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-md border border-white/20 bg-white/[0.04] px-2.5 text-[13px] font-medium whitespace-nowrap text-white transition hover:border-white/40 hover:bg-white/[0.09] min-[375px]:px-3 min-[375px]:text-[13.5px] sm:min-h-13 sm:w-auto sm:gap-2 sm:px-7 sm:text-base"
          >
            הרכיבו דלת בהדמיה
            <ArrowLeft className="hidden h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1 min-[375px]:block" />
          </a>
        </div>

        {/* Structured 3-cell graphite trust strip with subtle pointer spotlight */}
        <SpotlightCard
          data-reveal="up"
          style={order(6)}
          className="mt-4 max-w-xl rounded-lg border border-white/12 border-t-white/20 bg-[color:var(--ink)]/80 sm:mt-10"
        >
          <dl className="relative grid grid-cols-3 divide-x divide-x-reverse divide-white/10 py-3 sm:py-4">
            <div className="flex flex-col-reverse items-center justify-end px-1.5 sm:items-start sm:px-4">
              <dt className="mt-1 text-[11px] leading-tight text-slate-400 sm:text-sm">
                שנות ניסיון
              </dt>
              <dd className="font-display text-[1.05rem] font-medium whitespace-nowrap tabular-nums text-white sm:text-2xl">
                מעל <CountUp target={20} />
              </dd>
            </div>
            <div className="flex flex-col-reverse items-center justify-end px-1.5 sm:items-start sm:px-4">
              <dt className="mt-1 text-[11px] leading-tight text-slate-400 sm:text-sm">
                פרויקטים בארץ
              </dt>
              <dd className="font-display text-[1.05rem] font-medium whitespace-nowrap tabular-nums text-white sm:text-2xl">
                מעל <CountUp target={5000} comma duration={1600} />
              </dd>
            </div>
            <div className="flex flex-col-reverse items-center justify-end px-1.5 sm:items-start sm:px-4">
              <dt className="mt-1 text-[11px] leading-tight text-slate-400 sm:text-sm">
                מדידה והתקנה
              </dt>
              <dd className="font-display text-[1.05rem] font-medium whitespace-nowrap text-white sm:text-2xl">
                אישי
              </dd>
            </div>
          </dl>
        </SpotlightCard>

        {/* Subtle desktop architectural scroll cue */}
        <a
          href="#collections"
          className="mt-9 hidden items-center gap-3 self-start text-xs font-medium tracking-wide text-slate-400 transition-colors hover:text-white lg:inline-flex"
        >
          <span
            aria-hidden
            className="h-5 w-px bg-gradient-to-b from-[color:var(--brand-soft)] to-transparent"
          />
          גללו לעבודות
        </a>
      </div>

      {/* LEFT COLUMN: Real door photograph visible from Frame 1 + smoked-glass portal & real-photo 3D swing */}
      <div className="relative order-1 h-[34svh] min-h-[245px] max-h-[330px] overflow-hidden bg-[color:var(--obsidian)] [perspective:1800px] [@media(max-width:639px)_and_(max-height:760px)]:h-[28svh] [@media(max-width:639px)_and_(max-height:760px)]:min-h-[205px] sm:h-[42svh] sm:max-h-[420px] lg:order-2 lg:h-auto lg:max-h-none lg:border-r lg:border-white/[0.08]">
        {/* Mounted gallery photos (LCP-first loading preserved) */}
        {HERO_SHOWCASE_DOORS.map((door, idx) => {
          const shouldMountSrc =
            idx === 0 || preloadReady || idx === activeIdx || idx === leavingIdx;
          const isActive = idx === activeIdx;
          return (
            <img
              key={door.id}
              src={shouldMountSrc ? doorSrc(door.url) : undefined}
              srcSet={shouldMountSrc ? doorSrcSet(door.url) : undefined}
              sizes="(min-width: 1024px) 50vw, 100vw"
              alt={door.alt}
              aria-hidden={!isActive}
              loading="eager"
              decoding={idx === 0 ? "sync" : "async"}
              fetchPriority={idx === 0 ? "high" : "low"}
              onLoad={idx === 0 ? () => setPreloadReady(true) : undefined}
              className={`absolute inset-0 h-full w-full object-cover ${
                isActive
                  ? leavingIdx !== null
                    ? "z-[1] hero-photo-enter"
                    : "z-[1] hero-photo-reveal"
                  : "z-0 opacity-0"
              }`}
            />
          );
        })}

        {/* Soft cast shadow clearing off the incoming door as the outgoing leaf swings open */}
        {leavingDoor && (
          <div
            key={`shadow-${swingKey}`}
            aria-hidden
            className="hero-cast-shadow pointer-events-none absolute inset-0 z-[1]"
          />
        )}

        {/* Real-photo 3D swinging door leaf when switching between doors */}
        {leavingDoor && (
          <div
            key={`swing-${swingKey}`}
            aria-hidden
            className="hero-door-swing pointer-events-none absolute inset-0 z-[2] overflow-hidden border-l border-white/25 bg-[color:var(--obsidian)]"
          >
            <img
              src={doorSrc(leavingDoor.url)}
              srcSet={doorSrcSet(leavingDoor.url)}
              sizes="(min-width: 1024px) 50vw, 100vw"
              alt=""
              decoding="async"
              className="h-full w-full object-cover"
            />
            <span className="hero-door-swing-shade absolute inset-0" />
          </div>
        )}

        {/* Initial load & replay: translucent smoked-glass architectural portal veil */}
        {showPortal && (
          <div
            key={`portal-${portalKey}`}
            aria-hidden
            className="hero-portal-veil pointer-events-none absolute inset-0 z-[2]"
          />
        )}

        {/* Seamless framing scrims & desktop split-seam vignette */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 z-[3] hidden h-28 bg-gradient-to-b from-[color:var(--obsidian)]/65 via-[color:var(--obsidian)]/20 to-transparent lg:block"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-36 bg-gradient-to-t from-[color:var(--obsidian)]/92 via-[color:var(--obsidian)]/38 to-transparent sm:h-44"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 z-[3] hidden w-8 bg-gradient-to-l from-black/35 to-transparent lg:block"
        />

        {/* Bottom overlay: live architectural spec caption + sleek switcher bar */}
        <div className="absolute inset-x-0 bottom-0 z-[4]">
          <div
            key={activeDoor.id}
            className="rotate-word-in flex items-end justify-between gap-4 px-4 pb-2 sm:pr-8 sm:pl-20 sm:pb-3 lg:pr-10 lg:pl-24 [@media(max-width:639px)_and_(max-height:760px)]:hidden"
          >
            <div className="min-w-0">
              <p className="font-display text-sm font-medium text-white drop-shadow-sm sm:text-base">
                {activeDoor.label}
              </p>
              <p className="truncate text-[11px] text-slate-300/90 sm:text-xs">
                {activeDoor.spec}
              </p>
            </div>
            <span
              dir="ltr"
              className="shrink-0 font-display text-xs font-medium tabular-nums text-slate-300/90"
            >
              0{activeIdx + 1} / 0{HERO_SHOWCASE_DOORS.length}
            </span>
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-[color:var(--obsidian)]/75 px-4 backdrop-blur-md sm:pr-8 sm:pl-20 lg:pr-10 lg:pl-24">
            <div role="group" aria-label="בחירת דלת לתצוגה" className="flex gap-4 sm:gap-7">
              {HERO_SHOWCASE_DOORS.map((door, idx) => (
                <button
                  key={door.id}
                  type="button"
                  aria-pressed={idx === activeIdx}
                  onClick={() => choose(idx)}
                  className={`min-h-11 border-t-2 text-[13px] font-medium whitespace-nowrap transition-colors sm:min-h-12 sm:text-sm ${
                    idx === activeIdx
                      ? "border-[color:var(--brand-soft)] text-white"
                      : "border-transparent text-slate-300 hover:text-white"
                  }`}
                >
                  {door.title}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <Link
                to="/doors/$slug"
                params={{ slug: activeDoor.category }}
                className="group hidden items-center gap-1.5 text-xs font-medium whitespace-nowrap text-slate-300 transition hover:text-white sm:inline-flex"
              >
                לעבודות {activeDoor.title}
                <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
              </Link>

              {motionEnabled && (
                <button
                  type="button"
                  onClick={handleReplay}
                  title="הפעלה מחדש של פתיחת הדלת"
                  aria-label="הפעלה מחדש של פתיחת הדלת"
                  className="press grid h-8 w-8 shrink-0 place-items-center rounded-md border border-white/15 bg-white/[0.06] text-slate-200 transition hover:border-white/35 hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
