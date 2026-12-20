import { useEffect, useRef } from "react";
import { animate, stagger } from "animejs";
import { useInViewOnce, useMotionEnabled } from "@/hooks/use-motion";

type BlurTextProps = {
  text: string;
  className?: string;
  immediate?: boolean;
  delay?: number;
  staggerMs?: number;
};

/**
 * React Bits–inspired BlurText adapted for Hebrew RTL.
 * Splits strictly by words (never characters) so RTL word order and connected glyphs stay intact.
 * Uses anime.js v5 for crisp blur-to-sharp entrance; renders immediately if motion is paused.
 */
export function BlurText({
  text,
  className = "",
  immediate = false,
  delay = 0,
  staggerMs = 65,
}: BlurTextProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const inView = useInViewOnce(containerRef, "0px 0px -40px 0px", 0.05);
  const motionEnabled = useMotionEnabled();
  const playedRef = useRef(false);

  const words = text.split(" ");

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const targets = el.querySelectorAll<HTMLElement>("[data-blur-word]");
    if (!targets.length) return;

    if (!motionEnabled) {
      targets.forEach((node) => {
        node.style.opacity = "1";
        node.style.transform = "none";
        node.style.filter = "none";
      });
      playedRef.current = true;
      return;
    }

    if (playedRef.current) return;
    if (!immediate && !inView) return;

    playedRef.current = true;
    const anim = animate(targets, {
      opacity: [0, 1],
      translateY: [18, 0],
      filter: ["blur(8px)", "blur(0px)"],
      duration: 680,
      delay: stagger(staggerMs, { start: delay }),
      ease: "outExpo",
    });

    return () => {
      anim.pause();
    };
  }, [delay, immediate, inView, motionEnabled, staggerMs]);

  return (
    <span ref={containerRef} className={`inline-block ${className}`}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block">
          <span
            data-blur-word
            data-anim-reveal
            className="inline-block will-change-[transform,opacity,filter]"
          >
            {word}
          </span>
          {idx < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </span>
  );
}
