import { useRef } from "react";
import { useMotionEnabled } from "@/hooks/use-motion";

type TiltedCardProps = {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
};

/**
 * React Bits–inspired TiltedCard with built-in dynamic glass GlareHover sheen.
 * Disabled automatically on coarse pointers (touch) and when reduced motion is active.
 */
export function TiltedCard({ children, className = "", maxTilt = 7 }: TiltedCardProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const motionEnabled = useMotionEnabled();

  const handleMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!motionEnabled || !wrapRef.current) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = wrapRef.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * maxTilt * 2;
    const rotateX = -(py - 0.5) * maxTilt * 2;

    wrapRef.current.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.015,1.015,1.015)`;
    if (glareRef.current) {
      glareRef.current.style.opacity = "1";
      glareRef.current.style.background = `radial-gradient(circle at ${px * 100}% ${py * 100}%, rgba(186, 230, 253, 0.28), rgba(56, 189, 248, 0.08) 32%, transparent 65%)`;
    }
  };

  const handleLeave = () => {
    if (wrapRef.current) {
      wrapRef.current.style.transform =
        "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)";
    }
    if (glareRef.current) {
      glareRef.current.style.opacity = "0";
    }
  };

  return (
    <div
      ref={wrapRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`relative transition-transform duration-300 ease-out will-change-transform ${className}`}
    >
      {children}
      <div
        ref={glareRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] opacity-0 transition-opacity duration-300"
      />
    </div>
  );
}
