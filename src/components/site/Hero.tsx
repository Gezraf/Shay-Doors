import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { CountUp } from "@/components/reactbits/CountUp";
import { Magnet } from "@/components/reactbits/Magnet";
import { RotatingText } from "@/components/reactbits/RotatingText";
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

/** The swinging hero leaf mirrors the real material, seams & texture of each door photo */
const LEAF: Record<string, string> = {
  aluminum: [
    "linear-gradient(90deg, rgb(0 0 0 / 0.32), transparent 36%, rgb(255 245 230 / 0.06) 72%, rgb(0 0 0 / 0.16))",
    "repeating-linear-gradient(180deg, #9a693d 0 11px, #7f5430 11px 14px, #3b2415 14px 16px)",
  ].join(", "),
  porcelain: [
    "linear-gradient(90deg, rgb(0 0 0 / 0.3), transparent 40%, rgb(255 255 255 / 0.04))",
    "linear-gradient(180deg, transparent 32.8%, rgb(10 12 16 / 0.85) 33%, rgb(110 118 130 / 0.18) 33.4%, transparent 33.8%, transparent 66.2%, rgb(10 12 16 / 0.85) 66.4%, rgb(110 118 130 / 0.18) 66.8%, transparent 67.2%)",
    "radial-gradient(ellipse 65% 45% at 28% 22%, rgb(82 90 102 / 0.36), transparent 72%)",
    "radial-gradient(ellipse 58% 40% at 72% 68%, rgb(68 75 86 / 0.3), transparent 70%)",
    "radial-gradient(ellipse 52% 35% at 52% 48%, rgb(20 23 28 / 0.42), transparent 72%)",
    "linear-gradient(118deg, transparent 22%, rgb(165 174 186 / 0.12) 22.5%, transparent 23.4%, transparent 58%, rgb(155 164 176 / 0.09) 58.6%, transparent 59.5%)",
    "linear-gradient(148deg, #323740 0%, #24282f 48%, #1e2228 100%)",
  ].join(", "),
  glass: [
    "linear-gradient(180deg, transparent 64%, #e9edf0 64%, #f4f6f8 68%, #dfe5ea 73%, transparent 73%)",
    "repeating-linear-gradient(180deg, transparent 0 calc(11.11% - 2px), #d9e0e7 calc(11.11% - 2px) 11.11%)",
    "linear-gradient(128deg, rgb(120 165 215 / 0.28) 0%, rgb(62 96 138 / 0.18) 28%, transparent 48%, rgb(155 190 230 / 0.16) 62%, transparent 78%)",
    "linear-gradient(180deg, #1b314c 0%, #101f32 36%, #0c141f 64%, #090e16 100%)",
  ].join(", "),
  modern: [
    "linear-gradient(90deg, rgb(0 0 0 / 0.3), transparent 38%, rgb(255 255 255 / 0.04))",
    "linear-gradient(180deg, transparent 19.6%, #cfd5dc 19.8%, #cfd5dc 20.3%, transparent 20.5%, transparent 39.6%, #cfd5dc 39.8%, #cfd5dc 40.3%, transparent 40.5%, transparent 59.6%, #cfd5dc 59.8%, #cfd5dc 60.3%, transparent 60.5%, transparent 79.6%, #cfd5dc 79.8%, #cfd5dc 80.3%, transparent 80.5%)",
    "linear-gradient(155deg, #272b31 0%, #1b1f25 55%, #14171c 100%)",
  ].join(", "),
};

/** Midpoint of the 40%-46% closed phase of the leaf-cycle keyframes (1.65s) */
const SWAP_AT_MS = 710;

export function Hero() {
  const [selected, setSelected] = useState(0);
  const [activeIdx, setActiveIdx] = useState(0);
  const [cycle, setCycle] = useState(0);
  const [preloadReady, setPreloadReady] = useState(false);
  const swapTimer = useRef(0);
  const motionEnabled = useMotionEnabled();

  const activeDoor = HERO_SHOWCASE_DOORS[activeIdx];

  // Fallback timer so inactive hero photos preload smoothly right after first paint
  // even if the cached LCP image fired onLoad before React hydrated.
  useEffect(() => {
    const id = window.setTimeout(() => setPreloadReady(true), 450);
    return () => {
      window.clearTimeout(id);
      window.clearTimeout(swapTimer.current);
    };
  }, []);

  // Close the door leaf, swap the photo behind it, swing smoothly open again
  const choose = (idx: number) => {
    if (!preloadReady) setPreloadReady(true);
    if (idx === selected) return;
    setSelected(idx);
    window.clearTimeout(swapTimer.current);
    if (!motionEnabled) {
      setActiveIdx(idx);
      return;
    }
    setCycle((n) => n + 1);
    swapTimer.current = window.setTimeout(() => setActiveIdx(idx), SWAP_AT_MS);
  };

  const handleReplay = () => {
    if (!motionEnabled) return;
    setCycle((n) => n + 1);
  };

  const leafId = HERO_SHOWCASE_DOORS[selected].id;
  const isGlass = leafId === "glass";
  const isModern = leafId === "modern";

  return (
    <section
      id="top"
      className="relative grid bg-[color:var(--obsidian)] text-white max-lg:pt-[99px] lg:min-h-[min(100svh,880px)] lg:grid-cols-2"
    >
      {/* RIGHT COLUMN: Rich editorial copy, balanced CTAs & 3-cell graphite trust strip */}
      <div className="hero-backdrop relative order-2 flex flex-col justify-center px-5 pt-5 pb-20 sm:px-8 sm:py-14 lg:order-1 lg:pt-28 lg:pr-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pl-14">
        <p
          data-reveal="up"
          style={order(0)}
          className="mb-2 h-6 text-[13px] font-medium text-[color:var(--brand-soft)] sm:mb-4 sm:h-7 sm:text-base"
        >
          <RotatingText texts={SPECIALTIES} />
        </p>

        <h1 className="font-display text-[2rem] leading-[1.06] font-semibold sm:text-5xl lg:text-[3.75rem] xl:text-[4.35rem]">
          <Words text="דלתות קו אפס שנעלמות בתוך הקיר" />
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

        {/* Structured 3-cell graphite trust strip */}
        <dl
          data-reveal="up"
          style={order(6)}
          className="mt-4 grid max-w-xl grid-cols-3 divide-x divide-x-reverse divide-white/10 rounded-lg border border-white/10 bg-[color:var(--ink)]/75 py-3 sm:mt-10 sm:py-4"
        >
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
      </div>

      {/* LEFT COLUMN: Large full-bleed architectural door photo with smooth swing transition */}
      <div className="relative order-1 h-[34svh] min-h-[245px] max-h-[330px] overflow-hidden bg-black [perspective:1800px] [@media(max-width:639px)_and_(max-height:760px)]:h-[28svh] [@media(max-width:639px)_and_(max-height:760px)]:min-h-[205px] sm:h-[42svh] sm:max-h-[420px] lg:order-2 lg:h-auto lg:max-h-none">
        {HERO_SHOWCASE_DOORS.map((door, idx) => {
          const shouldMountSrc = idx === 0 || preloadReady || idx === selected || idx === activeIdx;
          return (
            <img
              key={door.id}
              src={
                shouldMountSrc
                  ? cloudinaryUrl(door.url, "f_auto,q_auto,w_1000,h_1200,c_fill")
                  : undefined
              }
              srcSet={
                shouldMountSrc
                  ? `${cloudinaryUrl(door.url, "f_auto,q_auto,w_640,h_768,c_fill")} 640w, ${cloudinaryUrl(door.url, "f_auto,q_auto,w_1000,h_1200,c_fill")} 1000w, ${cloudinaryUrl(door.url, "f_auto,q_auto,w_1400,h_1680,c_fill")} 1400w`
                  : undefined
              }
              sizes="(min-width: 1024px) 50vw, 100vw"
              alt={door.alt}
              aria-hidden={idx !== activeIdx}
              loading="eager"
              decoding={idx === 0 ? "sync" : "async"}
              fetchPriority={idx === 0 ? "high" : "low"}
              onLoad={idx === 0 ? () => setPreloadReady(true) : undefined}
              className={`absolute inset-0 h-full w-full object-cover ${
                idx === activeIdx ? "hero-photo" : "opacity-0"
              }`}
            />
          );
        })}

        {/* Realistic swinging door leaf (rotates cleanly past right jamb to -118deg) */}
        <div
          key={cycle}
          aria-hidden
          className={`hero-leaf pointer-events-none absolute inset-0 z-[2] shadow-[inset_0_0_120px_rgb(0_0_0/0.45)] ${
            cycle ? "hero-leaf-cycle" : ""
          }`}
          style={{ background: LEAF[leafId] }}
        >
          {isGlass ? (
            <>
              <span className="absolute top-[67.2%] left-[8%] h-3 w-20 rounded-[2px] bg-[#12161c] shadow-[4px_6px_12px_rgb(0_0_0/0.45)]" />
              <span className="absolute top-[69.8%] left-[8%] h-5 w-3 rounded-[2px] bg-[#12161c] shadow-[2px_4px_8px_rgb(0_0_0/0.35)]" />
            </>
          ) : isModern ? (
            <span className="absolute top-[22%] left-[12%] h-[50%] w-2.5 rounded-sm bg-gradient-to-b from-[#e5e9ee] via-[#b8c0ca] to-[#dce1e8] shadow-[10px_8px_16px_rgb(0_0_0/0.55)]" />
          ) : (
            <span className="absolute top-[22%] left-[9%] h-[52%] w-2.5 rounded-sm bg-[#101215] shadow-[10px_8px_14px_rgb(0_0_0/0.45)]" />
          )}
        </div>

        {/* Bottom sleek dark bar with door switcher tabs, category link & replay */}
        <div className="absolute inset-x-0 bottom-0 z-[4] flex items-center justify-between gap-3 bg-[color:var(--obsidian)]/85 px-4 backdrop-blur-md sm:pr-8 sm:pl-20 lg:pr-10 lg:pl-24">
          <div role="group" aria-label="בחירת דלת לתצוגה" className="flex gap-4 sm:gap-7">
            {HERO_SHOWCASE_DOORS.map((door, idx) => (
              <button
                key={door.id}
                type="button"
                aria-pressed={idx === selected}
                onClick={() => choose(idx)}
                className={`min-h-11 border-t-2 text-[13px] font-medium whitespace-nowrap transition-colors sm:min-h-12 sm:text-sm ${
                  idx === selected
                    ? "border-white text-white"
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
    </section>
  );
}
