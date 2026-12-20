type StarBorderProps = {
  children: React.ReactNode;
  className?: string;
};

/**
 * React Bits–inspired luminous orbital border wrapper for primary CTA buttons.
 */
export function StarBorder({ children, className = "" }: StarBorderProps) {
  return (
    <span className={`star-border-wrap ${className}`}>
      <span className="star-border-inner flex w-full justify-center">{children}</span>
    </span>
  );
}
