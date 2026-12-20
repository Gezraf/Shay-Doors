import { useEffect, useRef } from "react";
import { useMotionEnabled } from "@/hooks/use-motion";

type AmbientParticlesProps = {
  className?: string;
  count?: number;
};

type Particle = {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  cyan: boolean;
};

/**
 * BlastIt-inspired ambient floating bokeh/dust particles in sapphire & ice-cyan.
 * Pauses automatically when offscreen, reduced-motion, or a11y-pause-animations is enabled.
 */
export function AmbientParticles({ className = "", count = 42 }: AmbientParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const motionEnabled = useMotionEnabled();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let width = 0;
    let height = 0;
    let visible = true;

    const effectiveCount = window.innerWidth < 768 ? Math.min(20, count) : count;
    let particles: Particle[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      particles = Array.from({ length: effectiveCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.9 + Math.random() * 2.1,
        vx: (Math.random() - 0.5) * 0.22,
        vy: -0.06 - Math.random() * 0.18,
        alpha: 0.14 + Math.random() * 0.36,
        cyan: Math.random() > 0.48,
      }));
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.cyan
          ? `rgba(56, 189, 248, ${p.alpha * 0.7})`
          : `rgba(59, 130, 246, ${p.alpha * 0.7})`;
        ctx.fill();
      }
    };

    const tick = () => {
      if (!motionEnabled || !visible) {
        raf = 0;
        return;
      }
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -12) {
          p.y = height + 12;
          p.x = Math.random() * width;
        }
        if (p.x < -12) p.x = width + 12;
        if (p.x > width + 12) p.x = -12;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.cyan
          ? `rgba(56, 189, 248, ${p.alpha})`
          : `rgba(59, 130, 246, ${p.alpha})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };

    resize();
    if (motionEnabled) {
      raf = requestAnimationFrame(tick);
    } else {
      drawStatic();
    }

    const onResize = () => {
      resize();
      if (!motionEnabled) drawStatic();
    };
    window.addEventListener("resize", onResize, { passive: true });

    let io: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        (entries) => {
          visible = entries.some((entry) => entry.isIntersecting);
          if (visible && motionEnabled && !raf) {
            raf = requestAnimationFrame(tick);
          }
        },
        { threshold: 0.01 },
      );
      io.observe(canvas);
    }

    return () => {
      window.removeEventListener("resize", onResize);
      io?.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [count, motionEnabled]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
