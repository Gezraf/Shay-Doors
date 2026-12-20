import { useEffect, useRef, useState } from "react";
import { animate } from "animejs";
import { useMotionEnabled } from "@/hooks/use-motion";

type RotatingTextProps = {
  texts: string[];
  intervalMs?: number;
  className?: string;
};

/**
 * React Bits–inspired RotatingText adapted for Hebrew RTL.
 * Cycles smoothly through short specialty phrases inside an overflow-hidden inline slot.
 */
export function RotatingText({
  texts,
  intervalMs = 2600,
  className = "",
}: RotatingTextProps) {
  const [index, setIndex] = useState(0);
  const wordRef = useRef<HTMLSpanElement>(null);
  const motionEnabled = useMotionEnabled();

  useEffect(() => {
    if (!motionEnabled || texts.length <= 1) {
      setIndex(0);
      return;
    }

    const id = window.setInterval(() => {
      setIndex((curr) => (curr + 1) % texts.length);
    }, intervalMs);

    return () => window.clearInterval(id);
  }, [intervalMs, motionEnabled, texts.length]);

  useEffect(() => {
    const el = wordRef.current;
    if (!el || !motionEnabled) return;
    const anim = animate(el, {
      opacity: [0, 1],
      translateY: [14, 0],
      duration: 420,
      ease: "outExpo",
    });
    return () => {
      anim.pause();
    };
  }, [index, motionEnabled]);

  return (
    <span className={`inline-flex overflow-hidden align-bottom ${className}`}>
      <span ref={wordRef} className="inline-block whitespace-nowrap will-change-transform">
        {texts[index]}
      </span>
    </span>
  );
}
