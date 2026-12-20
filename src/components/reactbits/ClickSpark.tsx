import { useEffect, useRef } from "react";
import { useMotionEnabled } from "@/hooks/use-motion";

type Spark = {
  x: number;
  y: number;
  angle: number;
  startTime: number;
  cyan: boolean;
};

const SPARK_COUNT = 8;
const SPARK_SIZE = 9;
const SPARK_RADIUS = 22;
const DURATION = 360;

/**
 * React Bits–inspired ClickSpark mounted globally once.
 * Fires short architectural sapphire/ice-cyan radial lines on pointerdown.
 * Idles at 0% CPU when no sparks are active; respects motionEnabled.
 */
export function ClickSpark() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const motionEnabled = useMotionEnabled();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !motionEnabled) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let sparks: Spark[] = [];
    let raf = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now: number) => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      sparks = sparks.filter((spark) => {
        const elapsed = now - spark.startTime;
        if (elapsed >= DURATION) return false;

        const t = elapsed / DURATION;
        const eased = 1 - Math.pow(1 - t, 3);
        const distance = eased * SPARK_RADIUS;
        const lineLength = SPARK_SIZE * (1 - eased);

        const cos = Math.cos(spark.angle);
        const sin = Math.sin(spark.angle);
        const x1 = spark.x + distance * cos;
        const y1 = spark.y + distance * sin;
        const x2 = spark.x + (distance + lineLength) * cos;
        const y2 = spark.y + (distance + lineLength) * sin;

        ctx.strokeStyle = spark.cyan
          ? `rgba(56, 189, 248, ${(1 - eased) * 0.85})`
          : `rgba(59, 130, 246, ${(1 - eased) * 0.85})`;
        ctx.lineWidth = 1.75;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        return true;
      });

      if (sparks.length > 0) {
        raf = requestAnimationFrame(draw);
      } else {
        raf = 0;
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      const now = performance.now();
      for (let i = 0; i < SPARK_COUNT; i++) {
        sparks.push({
          x: event.clientX,
          y: event.clientY,
          angle: (Math.PI * 2 * i) / SPARK_COUNT + Math.PI / 8,
          startTime: now,
          cyan: i % 2 === 0,
        });
      }
      if (!raf) {
        raf = requestAnimationFrame(draw);
      }
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointerdown", onPointerDown);
      if (raf) cancelAnimationFrame(raf);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    };
  }, [motionEnabled]);

  if (!motionEnabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[90]"
    />
  );
}
