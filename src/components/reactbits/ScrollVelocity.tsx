import { useEffect, useRef } from "react";
import { useMotionEnabled } from "@/hooks/use-motion";

type ScrollVelocityProps = {
  items: string[];
  className?: string;
  baseSpeed?: number;
};

/**
 * Kinetic marquee that gently accelerates with scroll velocity.
 * Caches scrollWidth via ResizeObserver (zero forced reflow per frame) and pauses when off-screen.
 */
export function ScrollVelocity({
  items,
  className = "",
  baseSpeed = 0.55,
}: ScrollVelocityProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const motionEnabled = useMotionEnabled();

  useEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track || !motionEnabled) return;

    let raf = 0;
    let offset = 0;
    let halfWidth = track.scrollWidth / 2;
    let lastScrollY = window.scrollY;
    let velocity = 0;
    let inView = true;

    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            halfWidth = track.scrollWidth / 2;
          })
        : null;
    ro?.observe(track);

    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastScrollY;
      lastScrollY = y;
      velocity = Math.max(-14, Math.min(14, delta * 0.22));
    };

    const tick = () => {
      if (!inView) {
        raf = 0;
        return;
      }
      if (halfWidth > 0) {
        offset += baseSpeed + Math.abs(velocity);
        velocity *= 0.92;
        if (offset >= halfWidth) offset -= halfWidth;
        track.style.transform = `translate3d(-${offset.toFixed(2)}px, 0, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (!raf && inView) raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const io =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              inView = entries.some((entry) => entry.isIntersecting);
              if (inView) {
                lastScrollY = window.scrollY;
                start();
              } else {
                stop();
              }
            },
            { rootMargin: "100px 0px" },
          )
        : null;
    io?.observe(container);

    window.addEventListener("scroll", onScroll, { passive: true });
    start();

    return () => {
      window.removeEventListener("scroll", onScroll);
      ro?.disconnect();
      io?.disconnect();
      stop();
    };
  }, [baseSpeed, motionEnabled]);

  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      ref={containerRef}
      aria-hidden
      dir="ltr"
      className={`relative overflow-hidden border-y border-white/10 bg-[color:var(--ink)] py-3 select-none sm:py-4 ${className}`}
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[color:var(--ink)] to-transparent sm:w-28" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[color:var(--ink)] to-transparent sm:w-28" />
      <div ref={trackRef} className="flex w-max items-center will-change-transform">
        {repeated.map((label, idx) => (
          <span
            key={`${label}-${idx}`}
            dir="rtl"
            className="inline-flex shrink-0 items-center gap-6 px-4 font-display text-sm font-semibold tracking-wide text-slate-300 sm:gap-10 sm:px-6 sm:text-base"
          >
            <span>{label}</span>
            <span aria-hidden className="h-3.5 w-px rotate-12 bg-white/30" />
          </span>
        ))}
      </div>
    </div>
  );
}
