import { useEffect, useRef, useState } from "react";
import { useInViewOnce, useMotionEnabled } from "@/hooks/use-motion";

type CountUpProps = {
  target: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  comma?: boolean;
  className?: string;
};

/**
 * Lightweight zero-dependency CountUp using native rAF easeOutExpo.
 * Shows the final number immediately when reduced motion or pause-animations is enabled.
 */
export function CountUp({
  target,
  prefix = "",
  suffix = "",
  duration = 1400,
  comma = false,
  className = "",
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInViewOnce(ref, "0px 0px -30px 0px", 0.1);
  const motionEnabled = useMotionEnabled();
  const [display, setDisplay] = useState(target);
  const animatedRef = useRef(false);

  useEffect(() => {
    if (!motionEnabled) {
      setDisplay(target);
      return;
    }
    if (!inView || animatedRef.current) return;
    animatedRef.current = true;

    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = t >= 1 ? 1 : 1 - Math.pow(2, -10 * t);
      setDisplay(Math.round(target * eased));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setDisplay(target);
      }
    };
    raf = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(raf);
  }, [duration, inView, motionEnabled, target]);

  const formatted = comma ? display.toLocaleString("en-US") : String(display);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
