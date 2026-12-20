import { useMotionEnabled } from "@/hooks/use-motion";

type ShinyTextProps = {
  children: React.ReactNode;
  className?: string;
};

/**
 * React Bits–inspired brushed metallic sapphire-cyan glint sweep text.
 */
export function ShinyText({ children, className = "" }: ShinyTextProps) {
  const motionEnabled = useMotionEnabled();
  return (
    <span
      className={`shiny-text ${motionEnabled ? "" : "shiny-text-paused"} ${className}`}
    >
      {children}
    </span>
  );
}
