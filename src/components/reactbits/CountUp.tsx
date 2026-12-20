import { useEffect, useRef, useState } from "react";
import { animate } from "animejs";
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
 * React Bits–inspired CountUp powered by anime.js v5, triggered on viewport intersection.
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

    const state = { val: 0 };
    const anim = animate(state, {
      val: target,
      duration,
      ease: "outExpo",
      onUpdate: () => {
        setDisplay(Math.round(state.val));
      },
      onComplete: () => {
        setDisplay(target);
      },
    });

    return () => {
      anim.pause();
    };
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
