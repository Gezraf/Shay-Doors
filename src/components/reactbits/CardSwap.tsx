import { useCallback, useEffect, useRef, useState } from "react";
import { animate } from "animejs";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useMotionEnabled } from "@/hooks/use-motion";

export type CardSwapItem = {
  quote: string;
  name: string;
  where: string;
};

type CardSwapProps = {
  items: CardSwapItem[];
  intervalMs?: number;
};

/**
 * React Bits–inspired interactive 3D depth card stack for testimonials.
 * Auto-advances softly when not hovered; clicking the card or arrows cycles with anime.js.
 */
export function CardSwap({ items, intervalMs = 6000 }: CardSwapProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const frontCardRef = useRef<HTMLDivElement>(null);
  const motionEnabled = useMotionEnabled();

  const next = useCallback(() => {
    setActiveIdx((curr) => (curr + 1) % items.length);
  }, [items.length]);

  const prev = useCallback(() => {
    setActiveIdx((curr) => (curr - 1 + items.length) % items.length);
  }, [items.length]);

  useEffect(() => {
    if (!motionEnabled || paused || items.length <= 1) return;
    const id = window.setInterval(next, intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs, items.length, motionEnabled, next, paused]);

  useEffect(() => {
    const el = frontCardRef.current;
    if (!el || !motionEnabled) return;
    const anim = animate(el, {
      opacity: [0.55, 1],
      translateY: [20, 0],
      scale: [0.96, 1],
      duration: 460,
      ease: "outExpo",
    });
    return () => {
      anim.pause();
    };
  }, [activeIdx, motionEnabled]);

  const ordered = items.map((_, offset) => {
    const realIndex = (activeIdx + offset) % items.length;
    return { item: items[realIndex], offset, realIndex };
  });

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="relative w-full"
    >
      {/* Stacked cards viewport */}
      <div className="relative min-h-[250px] sm:min-h-[268px]">
        {ordered
          .slice(0, 3)
          .reverse()
          .map(({ item, offset, realIndex }) => {
            const isFront = offset === 0;
            const translateY = offset * 18;
            const scale = 1 - offset * 0.045;
            const opacity = offset === 0 ? 1 : offset === 1 ? 0.6 : 0.3;

            return (
              <div
                key={`${item.name}-${realIndex}`}
                ref={isFront ? frontCardRef : undefined}
                onClick={isFront ? next : undefined}
                role={isFront ? "button" : undefined}
                tabIndex={isFront ? 0 : undefined}
                aria-label={isFront ? "מעבר להמלצה הבאה" : undefined}
                onKeyDown={
                  isFront
                    ? (e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          next();
                        }
                      }
                    : undefined
                }
                style={{
                  transform: `translate3d(0, ${translateY}px, 0) scale(${scale})`,
                  zIndex: 30 - offset * 10,
                  opacity,
                }}
                className={`absolute inset-x-0 top-0 flex min-h-[214px] flex-col justify-between rounded-3xl border p-5 backdrop-blur-xl transition-[transform,opacity,border-color,box-shadow] duration-500 ease-out sm:min-h-[230px] sm:p-8 ${
                  isFront
                    ? "cursor-pointer border-sky-400/35 bg-[color:var(--ink)]/92 shadow-[0_28px_70px_-24px_rgba(6,10,18,0.9),0_0_0_1px_rgba(56,189,248,0.12)_inset] hover:border-sky-400/60"
                    : "pointer-events-none border-white/10 bg-[color:var(--ink-elevated)]/80"
                }`}
              >
                <div>
                  <span
                    aria-hidden
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/15 text-[color:var(--brand-cyan)] sm:h-10 sm:w-10"
                  >
                    <Quote className="h-4 w-4 sm:h-5 sm:w-5" />
                  </span>
                  <blockquote className="mt-4 font-display text-base leading-7 text-slate-100 sm:mt-5 sm:text-xl sm:leading-[1.55]">
                    {item.quote}
                  </blockquote>
                </div>

                <div className="mt-5 flex items-center gap-3 border-t border-white/10 pt-3.5 sm:mt-6 sm:pt-4">
                  <span
                    aria-hidden
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#2563eb] to-[#0284c7] font-display text-sm font-bold text-white"
                  >
                    {item.name[0]}
                  </span>
                  <div>
                    <div className="text-sm font-bold text-white sm:text-base">
                      {item.name}
                    </div>
                    <div className="text-xs text-sky-300/80">{item.where}</div>
                  </div>
                </div>
              </div>
            );
          })}
      </div>

      {/* Clean RTL navigation bar + numeric indicator (NO dots!) */}
      <div className="mt-4 flex items-center justify-between px-1">
        <span
          dir="ltr"
          className="font-display text-sm font-semibold tabular-nums text-sky-300/90"
        >
          {String(activeIdx + 1).padStart(2, "0")}{" "}
          <span className="text-slate-500">/</span>{" "}
          <span className="text-slate-400">{String(items.length).padStart(2, "0")}</span>
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="המלצה קודמת"
            className="press grid h-10 w-10 place-items-center rounded-xl border border-white/12 bg-white/5 text-white transition hover:border-sky-400/50 hover:bg-sky-500/15"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="המלצה הבאה"
            className="press grid h-10 w-10 place-items-center rounded-xl border border-white/12 bg-white/5 text-white transition hover:border-sky-400/50 hover:bg-sky-500/15"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
