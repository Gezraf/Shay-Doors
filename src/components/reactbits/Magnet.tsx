import { useRef } from "react";
import { useMotionEnabled } from "@/hooks/use-motion";

type MagnetProps = {
  children: React.ReactNode;
  className?: string;
  strength?: number;
};

/**
 * React Bits–inspired magnetic cursor pull wrapper for primary CTA controls.
 */
export function Magnet({ children, className = "", strength = 6 }: MagnetProps) {
  const ref = useRef<HTMLDivElement>(null);
  const motionEnabled = useMotionEnabled();

  const handleMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!motionEnabled || !ref.current) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const dy = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    const tx = Math.max(-strength, Math.min(strength, dx * strength));
    const ty = Math.max(-strength, Math.min(strength, dy * strength));
    ref.current.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0)`;
  };

  const handleLeave = () => {
    if (ref.current) {
      ref.current.style.transform = "translate3d(0, 0, 0)";
    }
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`inline-flex transition-transform duration-300 ease-out will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}
