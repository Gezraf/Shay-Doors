import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ChevronDown, RotateCcw } from "lucide-react";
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
  const swapTimer = useRef(0);
  const motionEnabled = useMotionEnabled();

  const activeDoor = HERO_SHOWCASE_DOORS[activeIdx];

  useEffect(() => () => window.clearTimeout(swapTimer.current), []);

  // Close the door leaf, swap the photo behind it, swing smoothly open again
  const choose = (idx: number) => {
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
      className="hero-backdrop relative isolate flex flex-col justify-center overflow-hidden pt-24 pb-10 text-white sm:pt-28 sm:pb-12 lg:min-h-[min(92svh,860px)] lg:pt-28 lg:pb-12"
    >
      {/* Subtle darkened architectural backdrop (reuses hero asset, zero neon/grid) */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <img
          src={cloudinaryUrl(HERO_SHOWCASE_DOORS[0].url, "f_auto,q_auto:eco,w_900")}
          alt=""
          aria-hidden
          loading="eager"
          decoding="async"
          fetchPriority="low"
          className="h-full w-full scale-105 object-cover object-center opacity-[0.18] saturate-50 blur-[1px]"
        />
        <div className="hero-backdrop-overlay absolute inset-0" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Copy & Trust Column */}
          <div className="text-center lg:col-span-7 lg:text-right">
            <p
              data-reveal="up"
              style={order(0)}
              className="mb-3 h-7 text-sm font-medium text-[color:var(--brand-soft)] sm:mb-4 sm:text-base"
            >
              <RotatingText texts={SPECIALTIES} />
            </p>

            <h1 className="font-display text-[2.45rem] leading-[1.03] font-semibold sm:text-5xl lg:text-[3.75rem] xl:text-[4.45rem]">
              <Words text="דלתות קו אפס שנעלמות בתוך הקיר" />
            </h1>

            <p
              data-reveal="up"
              style={order(4)}
              className="mx-auto mt-5 max-w-[33rem] text-base leading-7 text-slate-300 sm:text-lg sm:leading-8 lg:mx-0"
            >
              שי מודד, מייצר ומתקין בעצמו דלתות כניסה וחיפויי חזית מאלומיניום, גרניט פורצלן
              וזכוכית. כל דלת נבנית במידה מדויקת לפתח שלכם, בכל הארץ.
            </p>

            <div
              data-reveal="up"
              style={order(5)}
              className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:mt-8 sm:flex-row sm:items-center sm:gap-4 lg:justify-start"
            >
              <Magnet strength={5} className="w-full sm:w-auto">
                <Link
                  to="/contact"
                  className="press btn-brand inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-md px-7 text-base font-semibold sm:min-h-13 sm:w-auto sm:px-8"
                >
                  לקבלת הצעת מחיר
                  <ArrowLeft className="h-4 w-4" />
                </Link>
              </Magnet>

              <a
                href="#studio-3d"
                className="press group inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-white/20 bg-white/[0.04] px-7 text-base font-medium text-white transition hover:border-white/40 hover:bg-white/[0.09] sm:min-h-13"
              >
                הרכיבו דלת בהדמיה
                <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
              </a>
            </div>

            {/* Structured 3-cell architectural trust strip (graphite-ink, matches #studio-3d) */}
            <dl
              data-reveal="up"
              style={order(6)}
              className="mx-auto mt-8 grid max-w-xl grid-cols-3 divide-x divide-x-reverse divide-white/10 rounded-lg border border-white/10 bg-[color:var(--ink)]/75 py-3.5 backdrop-blur-sm sm:mt-10 sm:py-4 lg:mx-0"
            >
              <div className="flex flex-col-reverse items-center justify-end px-1.5 sm:px-4 lg:items-start">
                <dt className="mt-1 text-[11px] leading-tight text-slate-400 sm:text-sm">
                  שנות ניסיון
                </dt>
                <dd className="font-display text-[1.05rem] font-medium whitespace-nowrap tabular-nums text-white sm:text-2xl">
                  מעל <CountUp target={20} />
                </dd>
              </div>
              <div className="flex flex-col-reverse items-center justify-end px-1.5 sm:px-4 lg:items-start">
                <dt className="mt-1 text-[11px] leading-tight text-slate-400 sm:text-sm">
                  פרויקטים בארץ
                </dt>
                <dd className="font-display text-[1.05rem] font-medium whitespace-nowrap tabular-nums text-white sm:text-2xl">
                  מעל <CountUp target={5000} comma duration={1600} />
                </dd>
              </div>
              <div className="flex flex-col-reverse items-center justify-end px-1.5 sm:px-4 lg:items-start">
                <dt className="mt-1 text-[11px] leading-tight text-slate-400 sm:text-sm">
                  מדידה והתקנה
                </dt>
                <dd className="font-display text-[1.05rem] font-medium whitespace-nowrap text-white sm:text-2xl">
                  אישי
                </dd>
              </div>
            </dl>
          </div>

          {/* Sculpted Architectural Framed Door Showcase */}
          <div
            data-reveal="up"
            style={order(3)}
            className="mx-auto w-full max-w-[20.5rem] sm:max-w-[23.5rem] lg:col-span-5 lg:mr-auto lg:ml-0 lg:max-w-[24.5rem]"
          >
            <div className="rounded-xl border border-white/12 bg-[color:var(--ink)] p-2 shadow-[0_32px_80px_-28px_rgba(0,0,0,0.85)]">
              <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-lg bg-black [perspective:1800px] sm:aspect-[4/5]">
                {HERO_SHOWCASE_DOORS.map((door, idx) => (
                  <img
                    key={door.id}
                    src={cloudinaryUrl(door.url, "f_auto,q_auto,w_960,h_1200,c_fill")}
                    srcSet={`${cloudinaryUrl(door.url, "f_auto,q_auto,w_640,h_800,c_fill")} 640w, ${cloudinaryUrl(door.url, "f_auto,q_auto,w_960,h_1200,c_fill")} 960w`}
                    sizes="(min-width: 1024px) 392px, (min-width: 640px) 376px, 328px"
                    alt={door.alt}
                    aria-hidden={idx !== activeIdx}
                    loading="eager"
                    decoding={idx === 0 ? "sync" : "async"}
                    fetchPriority={idx === 0 ? "high" : "low"}
                    className={`absolute inset-0 h-full w-full object-cover ${
                      idx === activeIdx ? "hero-photo" : "opacity-0"
                    }`}
                  />
                ))}

                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#0d1014]/85 via-transparent to-transparent"
                />

                {/* Clickable category model card linked to its SEO door page */}
                <Link
                  to="/doors/$slug"
                  params={{ slug: activeDoor.category }}
                  className="group absolute inset-x-3 bottom-3 z-[2] flex items-center justify-between gap-3 rounded-md border border-white/12 bg-[color:var(--obsidian)]/80 px-3.5 py-2.5 text-right backdrop-blur-md transition hover:border-white/35"
                >
                  <div className="min-w-0">
                    <div className="truncate font-display text-sm font-semibold text-white sm:text-base">
                      {activeDoor.label}
                    </div>
                    <div className="mt-0.5 truncate text-[11px] text-slate-300/85 sm:text-xs">
                      {activeDoor.spec}
                    </div>
                  </div>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-white/10 text-white transition-transform group-hover:-translate-x-0.5">
                    <ArrowLeft className="h-4 w-4" />
                  </span>
                </Link>

                {/* Realistic swinging door leaf (rotates cleanly past right jamb to -118deg) */}
                <div
                  key={cycle}
                  aria-hidden
                  className={`hero-leaf pointer-events-none absolute inset-0 z-[3] shadow-[inset_0_0_120px_rgb(0_0_0/0.45)] ${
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
              </div>
            </div>

            {/* Clean sharp-cornered selector strip + replay button */}
            <div className="mt-3 flex items-center justify-between gap-2">
              <div
                role="group"
                aria-label="בחירת דלת לתצוגה"
                className="flex flex-1 flex-wrap items-center gap-1.5"
              >
                {HERO_SHOWCASE_DOORS.map((door, idx) => {
                  const isSelected = idx === selected;
                  return (
                    <button
                      key={door.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => choose(idx)}
                      className={`press min-h-9 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                        isSelected
                          ? "border-white/60 bg-white font-semibold text-[color:var(--ink)]"
                          : "border-white/12 bg-white/[0.04] text-slate-300 hover:border-white/30 hover:text-white"
                      }`}
                    >
                      {door.title}
                    </button>
                  );
                })}
              </div>

              {motionEnabled && (
                <button
                  type="button"
                  onClick={handleReplay}
                  title="הפעלה מחדש של פתיחת הדלת"
                  aria-label="הפעלה מחדש של פתיחת הדלת"
                  className="press grid h-9 w-9 shrink-0 place-items-center rounded-md border border-white/12 bg-white/[0.04] text-slate-300 transition hover:border-white/30 hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Subtle desktop scroll cue */}
      <a
        href="#collections"
        aria-label="גללו למטה לעבודות"
        className="absolute bottom-3.5 left-1/2 hidden -translate-x-1/2 text-slate-400/70 transition hover:text-white lg:flex"
      >
        <ChevronDown className="h-5 w-5" />
      </a>
    </section>
  );
}
