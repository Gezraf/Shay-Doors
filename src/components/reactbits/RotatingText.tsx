import { useEffect, useRef, useState } from "react";
import { useMotionEnabled } from "@/hooks/use-motion";

type RotatingTextProps = {
  texts: string[];
  intervalMs?: number;
  className?: string;
};

/**
 * Pure-CSS RotatingText adapted for Hebrew RTL.
 * Zero animation-library overhead; automatically pauses when off-screen or tab is hidden.
 */
export function RotatingText({
  texts,
  intervalMs = 2600,
  className = "",
}: RotatingTextProps) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const containerRef = useRef<HTMLSpanElement>(null);
  const motionEnabled = useMotionEnabled();

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        setVisible(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!motionEnabled || !visible || texts.length <= 1) return;

    const id = window.setInterval(() => {
      if (document.hidden) return;
      setIndex((curr) => (curr + 1) % texts.length);
    }, intervalMs);

    return () => window.clearInterval(id);
  }, [intervalMs, motionEnabled, texts.length, visible]);

  return (
    <span
      ref={containerRef}
      className={`inline-flex overflow-hidden align-bottom ${className}`}
    >
      <span
        key={index}
        className={`inline-block whitespace-nowrap ${
          motionEnabled ? "rotate-word-in" : ""
        }`}
      >
        {texts[index]}
      </span>
    </span>
  );
}
