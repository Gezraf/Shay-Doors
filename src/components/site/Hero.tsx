import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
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

/** The swinging hero leaf mirrors the actual texture & seams of the photo behind it */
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
};

/** Midpoint of the 40%-46% closed phase of the leaf-cycle keyframes (1.65s) */
const SWAP_AT_MS = 710;

export function Hero() {
  const [selected, setSelected] = useState(0);
  const [activeIdx, setActiveIdx] = useState(0);
  const [cycle, setCycle] = useState(0);
  const swapTimer = useRef(0);
  const motionEnabled = useMotionEnabled();

  useEffect(() => () => window.clearTimeout(swapTimer.current), []);

  // Close the door, swap the photo behind it, open again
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

  return (
    <section
      id="top"
      className="relative grid bg-[color:var(--obsidian)] text-white lg:min-h-[min(100svh,900px)] lg:grid-cols-2"
    >
      <div className="order-2 flex flex-col justify-center px-5 py-10 sm:px-8 sm:py-14 lg:order-1 lg:pt-28 lg:pr-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pl-14">
        <p className="mb-4 h-8 text-lg font-medium text-[color:var(--brand-soft)]">
          <RotatingText texts={SPECIALTIES} />
        </p>
        <h1 className="font-display text-[2.75rem] leading-[1.02] font-semibold sm:text-6xl xl:text-7xl">
          <Words text="דלתות קו אפס שנעלמות בתוך הקיר" />
        </h1>
        <p
          data-reveal="up"
          style={order(4)}
          className="mt-6 max-w-lg text-lg leading-8 text-slate-300"
        >
          שי מודד, מייצר ומתקין דלתות כניסה מעוצבות וחיפויי חזית מאלומיניום, פורצלן וזכוכית. בכל
          הארץ.
        </p>
        <div
          data-reveal="up"
          style={order(5)}
          className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6"
        >
          <Magnet strength={6} className="w-full sm:w-auto">
            <Link
              to="/contact"
              className="press btn-brand inline-flex w-full min-h-13 items-center justify-center gap-2.5 rounded-md px-8 text-base font-semibold"
            >
              לקבלת הצעת מחיר
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Magnet>
          <a
            href="#studio-3d"
            className="inline-flex min-h-13 items-center justify-center font-medium text-white underline decoration-white/40 underline-offset-8 transition-colors hover:decoration-white"
          >
            הרכיבו דלת בהדמיה
          </a>
        </div>
        <dl
          data-reveal="up"
          style={order(6)}
          className="mt-10 flex gap-10 border-t border-white/15 pt-6 lg:mt-14"
        >
          <div className="flex flex-col-reverse">
            <dt className="text-sm text-slate-400">שנות ניסיון</dt>
            <dd className="font-display text-3xl font-medium tabular-nums">
              מעל <CountUp target={20} />
            </dd>
          </div>
          <div className="flex flex-col-reverse">
            <dt className="text-sm text-slate-400">פרויקטים שהותקנו</dt>
            <dd className="font-display text-3xl font-medium tabular-nums">
              מעל <CountUp target={5000} comma duration={1800} />
            </dd>
          </div>
        </dl>
      </div>

      <div className="relative order-1 h-[46svh] min-h-[300px] overflow-hidden bg-black [perspective:1800px] lg:order-2 lg:h-auto">
        {HERO_SHOWCASE_DOORS.map((door, idx) => (
          <img
            key={door.id}
            src={cloudinaryUrl(door.url, "f_auto,q_auto,w_1000,h_1200,c_fill")}
            srcSet={`${cloudinaryUrl(door.url, "f_auto,q_auto,w_640,h_768,c_fill")} 640w, ${cloudinaryUrl(door.url, "f_auto,q_auto,w_1000,h_1200,c_fill")} 1000w, ${cloudinaryUrl(door.url, "f_auto,q_auto,w_1600,h_1920,c_fill")} 1600w`}
            sizes="(min-width: 1024px) 50vw, 100vw"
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
        {(() => {
          const leafId = HERO_SHOWCASE_DOORS[selected].id;
          const isGlass = leafId === "glass";
          return (
            <div
              key={cycle}
              aria-hidden
              className={`hero-leaf pointer-events-none absolute inset-0 shadow-[inset_0_0_120px_rgb(0_0_0/0.45)] ${
                cycle ? "hero-leaf-cycle" : ""
              }`}
              style={{
                background: LEAF[leafId],
              }}
            >
              {isGlass ? (
                <>
                  <span className="absolute top-[67.2%] left-[8%] h-3 w-20 rounded-[2px] bg-[#12161c] shadow-[4px_6px_12px_rgb(0_0_0/0.45)]" />
                  <span className="absolute top-[69.8%] left-[8%] h-5 w-3 rounded-[2px] bg-[#12161c] shadow-[2px_4px_8px_rgb(0_0_0/0.35)]" />
                </>
              ) : (
                <span className="absolute top-[22%] left-[9%] h-[52%] w-2.5 rounded-sm bg-[#101215] shadow-[10px_8px_14px_rgb(0_0_0/0.45)]" />
              )}
            </div>
          );
        })()}
        <div className="absolute inset-x-0 bottom-0 bg-[color:var(--obsidian)]/85 px-5 sm:px-8 lg:px-10">
          <div role="group" aria-label="בחירת דלת לתצוגה" className="flex gap-6 sm:gap-8">
            {HERO_SHOWCASE_DOORS.map((door, idx) => (
              <button
                key={door.id}
                type="button"
                aria-pressed={idx === selected}
                onClick={() => choose(idx)}
                className={`min-h-12 border-t-2 text-sm font-medium transition-colors ${
                  idx === selected
                    ? "border-white text-white"
                    : "border-transparent text-slate-300 hover:text-white"
                }`}
              >
                {door.title}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
