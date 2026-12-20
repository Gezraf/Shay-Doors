type IconProps = {
  className?: string;
};

/**
 * Bespoke architectural door SVG icons matching Shay Luxury Doors' real products.
 * Uniform 24x24 viewBox, stroke="currentColor", strokeWidth=1.75.
 */
export function FlushDoorIcon({ className = "h-6 w-6" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Wall plane / flush surround */}
      <path d="M2 20h20" />
      <path d="M4 20V5h16v15" />
      {/* Zero-gap recessed door leaf */}
      <path d="M8.5 20V5h7v15" />
      {/* Long minimalist pull handle */}
      <path d="M13.2 10v5" />
    </svg>
  );
}

export function FacadeCladdingIcon({ className = "h-6 w-6" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Architectural slatted cladding panels */}
      <rect x="3" y="3" width="18" height="18" rx="1.5" />
      <path d="M3 8h18" />
      <path d="M3 13h18" />
      <path d="M3 18h18" />
      <path d="M9.5 3v18" />
      <path d="M14.5 3v18" />
    </svg>
  );
}

export function EntranceDoorIcon({ className = "h-6 w-6" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Deep architectural threshold & frame */}
      <path d="M3 21h18" />
      <rect x="5" y="3" width="14" height="18" rx="1" />
      {/* Inner door leaf with sidelight division */}
      <path d="M8 3v18" />
      {/* Long luxury vertical bar handle */}
      <path d="M15.5 7.5v9" strokeWidth={2} />
      {/* Subtle key cylinder */}
      <path d="M15.5 18.2h.01" strokeWidth={2.2} />
    </svg>
  );
}

export function SynagogueDoorIcon({ className = "h-6 w-6" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Monumental arched double door */}
      <path d="M3 21h18" />
      <path d="M5 21V10a7 7 0 0 1 14 0v11" />
      {/* Double door center split */}
      <path d="M12 3.2V21" />
      {/* Decorative upper inset panels */}
      <path d="M8.5 12.5v4.5" />
      <path d="M15.5 12.5v4.5" />
      {/* Subtle horizontal crossbar */}
      <path d="M5.2 10h13.6" />
    </svg>
  );
}

export function PorcelainSlabIcon({ className = "h-6 w-6" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Large-format monolithic porcelain slab */}
      <rect x="4" y="3" width="16" height="18" rx="1" />
      {/* Clean mitered inner joint lines */}
      <path d="M4 11h16" />
      <path d="M13 11v10" />
      {/* Subtle corner bevel tick */}
      <path d="M7 6l2.5 2.5" />
    </svg>
  );
}

export function GlassPanelIcon({ className = "h-6 w-6" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Framed architectural tempered glass panel */}
      <rect x="5" y="3" width="14" height="18" rx="1.5" />
      {/* Two clean diagonal reflection strokes */}
      <path d="M8.5 12.5L14 7" />
      <path d="M9.5 16L15.5 10" />
    </svg>
  );
}

export function ConcealedHingeIcon({ className = "h-6 w-6" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Wall + frame cross-section showing zero-gap flush hinge alignment */}
      <path d="M3 5h6v14H3" />
      <path d="M21 5h-6v14h6" />
      {/* Concealed articulated link */}
      <rect x="9.5" y="8" width="5" height="8" rx="1" />
      <path d="M9 12h6" />
      {/* Alignment hairline top & bottom */}
      <path d="M9 5h6" strokeDasharray="2 2" />
      <path d="M9 19h6" strokeDasharray="2 2" />
    </svg>
  );
}
