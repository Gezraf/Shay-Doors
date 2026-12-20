import { useEffect, useRef } from "react";
import { useMotionEnabled } from "@/hooks/use-motion";

type LightRaysProps = {
  className?: string;
  intensity?: number;
};

/**
 * React Bits–inspired architectural volumetric light rays (sapphire & ice-cyan).
 * Pure CSS gradients + subtle pointer parallax; pauses cleanly when motion is disabled.
 */
export function LightRays({ className = "", intensity = 1 }: LightRaysProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const motionEnabled = useMotionEnabled();

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || !motionEnabled) return;
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    if (isCoarse) return;

    let raf = 0;
    let targetX = 0;
    let currentX = 0;

    const onMove = (event: PointerEvent) => {
      targetX = (event.clientX / window.innerWidth - 0.5) * 18;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.05;
      el.style.setProperty("--ray-shift", `${currentX.toFixed(2)}deg`);
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [motionEnabled]);

  const opacity = Math.max(0.2, Math.min(1, intensity));

  return (
    <div
      ref={wrapRef}
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={{ opacity, ["--ray-shift" as string]: "0deg" }}
    >
      <div
        className="light-ray-beam absolute -top-24 right-[10%] h-[115%] w-[26vw] max-w-[380px]"
        style={{
          transform: "rotate(calc(24deg + var(--ray-shift) * 0.25))",
          opacity: 0.72,
        }}
      />
      <div
        className="light-ray-beam absolute -top-28 right-[32%] h-[125%] w-[18vw] max-w-[260px]"
        style={{
          transform: "rotate(calc(16deg + var(--ray-shift) * 0.38))",
          opacity: 0.52,
        }}
      />
      <div
        className="light-ray-beam absolute -top-24 left-[18%] h-[110%] w-[24vw] max-w-[340px]"
        style={{
          transform: "rotate(calc(-20deg + var(--ray-shift) * 0.22))",
          opacity: 0.45,
        }}
      />
      <div
        className="absolute -top-32 left-1/2 h-[320px] w-[72vw] max-w-[960px] -translate-x-1/2 rounded-full blur-[90px]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(56, 189, 248, 0.16), rgba(37, 99, 235, 0.08) 45%, transparent 72%)",
        }}
      />
    </div>
  );
}
