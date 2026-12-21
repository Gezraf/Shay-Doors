type GlassSurfaceProps = React.HTMLAttributes<HTMLDivElement> & {
  children: React.ReactNode;
};

/**
 * React Bits–inspired architectural frosted GlassSurface with a subtle top specular highlight.
 */
export function GlassSurface({
  className = "",
  children,
  ...rest
}: GlassSurfaceProps) {
  return (
    <div className={`glass-surface relative overflow-hidden ${className}`} {...rest}>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-l from-transparent via-white/25 to-transparent"
      />
      {children}
    </div>
  );
}
