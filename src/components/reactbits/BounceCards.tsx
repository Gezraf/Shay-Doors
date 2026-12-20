import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { animate, stagger } from "animejs";
import { ArrowLeft } from "lucide-react";
import { TiltedCard } from "@/components/reactbits/TiltedCard";
import { type GalleryCategory, cloudinaryUrl } from "@/data/gallery";
import { useInViewOnce, useMotionEnabled } from "@/hooks/use-motion";

export type BounceCardItem = {
  key: GalleryCategory;
  label: string;
  count: number;
  coverUrl: string;
};

type BounceCardsProps = {
  items: BounceCardItem[];
};

const BASE_ROTATIONS = [-7, -3.5, 0, 3.5, 7];
const BASE_OFFSET_Y = [22, 8, 0, 8, 22];

/**
 * React Bits–inspired BounceCards interactive fanned showcase deck.
 * Desktop: 5-card architectural fan with bounce-in entrance; hovering straightens and raises the card.
 * Mobile/Tablet: clean 2-column TiltedCard grid with zero crowding.
 */
export function BounceCards({ items }: BounceCardsProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const deckRef = useRef<HTMLDivElement>(null);
  const inView = useInViewOnce(deckRef, "0px 0px -60px 0px", 0.1);
  const motionEnabled = useMotionEnabled();

  useEffect(() => {
    const deck = deckRef.current;
    if (!deck) return;
    const cards = deck.querySelectorAll<HTMLElement>("[data-bounce-card]");
    if (!cards.length) return;

    if (!motionEnabled) {
      cards.forEach((c) => {
        c.style.opacity = "1";
      });
      return;
    }

    if (!inView) return;
    const anim = animate(cards, {
      opacity: [0, 1],
      scale: [0.84, 1],
      duration: 680,
      delay: stagger(70, { from: "center" }),
      ease: "outBack(1.3)",
    });

    return () => {
      anim.pause();
    };
  }, [inView, motionEnabled]);

  const deckItems = items.slice(0, 5);

  return (
    <>
      {/* Desktop: Interactive Fanned BounceCards Deck */}
      <div
        ref={deckRef}
        onMouseLeave={() => setHoveredIdx(null)}
        className="relative hidden items-center justify-center py-4 lg:flex"
      >
        <div className="flex items-center justify-center">
          {deckItems.map((item, idx) => {
            const isHovered = hoveredIdx === idx;
            const baseRot = BASE_ROTATIONS[idx] ?? 0;
            const baseY = BASE_OFFSET_Y[idx] ?? 0;

            let shiftX = 0;
            if (hoveredIdx !== null && hoveredIdx !== idx) {
              // Fan neighbors gently outward to give breathing room (RTL direction aware)
              shiftX = idx < hoveredIdx ? 22 : -22;
            }

            const transform = isHovered
              ? `translate3d(0px, -16px, 0px) rotate(0deg) scale(1.06)`
              : `translate3d(${shiftX}px, ${baseY}px, 0px) rotate(${baseRot}deg) scale(1)`;

            return (
              <Link
                key={item.key}
                to="/gallery"
                search={{ cat: item.key }}
                data-bounce-card
                data-anim-reveal
                onMouseEnter={() => setHoveredIdx(idx)}
                onFocus={() => setHoveredIdx(idx)}
                onBlur={() => setHoveredIdx(null)}
                style={{
                  transform,
                  zIndex: isHovered ? 30 : 10 + (idx === 2 ? 3 : Math.abs(2 - idx)),
                  marginInline: "6px",
                }}
                className="group relative block w-[198px] shrink-0 overflow-hidden rounded-3xl border border-white/80 bg-[color:var(--ink)] shadow-[0_24px_60px_-24px_rgba(11,18,32,0.55)] ring-1 ring-slate-200/80 transition-[transform,box-shadow,border-color] duration-300 ease-out hover:border-sky-400/70 hover:shadow-[0_32px_70px_-22px_rgba(37,99,235,0.45)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--brand)] xl:w-[228px]"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden">
                  <img
                    src={cloudinaryUrl(item.coverUrl, "f_auto,q_auto,w_640,h_860,c_fill")}
                    alt={item.label}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060a12]/90 via-[#060a12]/10 to-transparent" />
                  <div className="absolute top-3 right-3 rounded-full border border-white/20 bg-[#060a12]/65 px-2.5 py-1 text-[11px] font-medium tabular-nums text-sky-200 backdrop-blur-md">
                    {item.count} עבודות
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-4 text-right">
                    <h3 className="font-display text-lg font-bold text-white">
                      {item.label}
                    </h3>
                    <span className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-sky-300">
                      לסדרה המלאה <ArrowLeft className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Mobile & Tablet: Clean 2-column grid */}
      <div className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:hidden">
        {deckItems.slice(0, 4).map((item) => (
          <Link
            key={item.key}
            to="/gallery"
            search={{ cat: item.key }}
            className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--brand)]"
          >
            <TiltedCard className="overflow-hidden rounded-2xl bg-[color:var(--ink)] shadow-soft" maxTilt={4}>
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <img
                  src={cloudinaryUrl(item.coverUrl, "f_auto,q_auto,w_640,h_800,c_fill")}
                  alt={item.label}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060a12]/90 via-[#060a12]/10 to-transparent" />
                <div className="absolute top-2.5 right-2.5 rounded-full border border-white/15 bg-[#060a12]/65 px-2.5 py-0.5 text-[10px] font-medium tabular-nums text-sky-200 backdrop-blur-md">
                  {item.count}
                </div>
                <div className="absolute inset-x-0 bottom-0 p-3.5 text-right">
                  <h3 className="font-display text-base font-bold text-white sm:text-lg">
                    {item.label}
                  </h3>
                  <span className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-medium text-sky-300">
                    לצפייה <ArrowLeft className="h-3 w-3" />
                  </span>
                </div>
              </div>
            </TiltedCard>
          </Link>
        ))}
      </div>
    </>
  );
}
