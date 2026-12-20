import { useRef } from "react";
import { useMotionEnabled } from "@/hooks/use-motion";

type SpotlightCardProps = React.HTMLAttributes<HTMLDivElement> & {
  variant?: "dark" | "light";
  children: React.ReactNode;
};

/**
 * React Bits–inspired SpotlightCard using CSS custom properties (zero React re-renders).
 * Illuminates a soft sapphire/ice-cyan beam and hairline border beneath the pointer.
 */
export function SpotlightCard({
  variant = "dark",
  className = "",
  children,
  onMouseMove,
  onMouseLeave,
  ...rest
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const motionEnabled = useMotionEnabled();

  const handleMove = (event: React.MouseEvent<HTMLDivElement>) => {
    onMouseMove?.(event);
    if (!motionEnabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    ref.current.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
    ref.current.style.setProperty("--spot-opacity", "1");
  };

  const handleLeave = (event: React.MouseEvent<HTMLDivElement>) => {
    onMouseLeave?.(event);
    ref.current?.style.setProperty("--spot-opacity", "0");
  };

  const baseClass =
    variant === "dark"
      ? "spotlight-card spotlight-card-dark card-dark"
      : "spotlight-card spotlight-card-light card-light";

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`${baseClass} ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
