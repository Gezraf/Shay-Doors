import { useCallback, useRef, useState } from "react";
import { animate } from "animejs";
import { ChevronLeft } from "lucide-react";
import { cloudinaryUrl } from "@/data/gallery";
import { useMotionEnabled } from "@/hooks/use-motion";

export type PhotoStackItem = {
  url: string;
  caption: string;
  category: string;
};

type PhotoStackProps = {
  items: PhotoStackItem[];
};

const STACK_ROTATIONS = [0, 3, -2.5, 4.5];
const DRAG_THRESHOLD = 65;

/**
 * React Bits–inspired interactive Stack component for physical sample-board browsing.
 * Drag horizontally (touch-action: pan-y keeps vertical scrolling silky) or click to flip.
 */
export function PhotoStack({ items }: PhotoStackProps) {
  const [order, setOrder] = useState<number[]>(() => items.map((_, i) => i));
  const [dragX, setDragX] = useState(0);
  const draggingRef = useRef(false);
  const startXRef = useRef(0);
  const movedRef = useRef(false);
  const topCardRef = useRef<HTMLDivElement>(null);
  const motionEnabled = useMotionEnabled();

  const sendToBack = useCallback(() => {
    setOrder((prev) => {
      if (prev.length <= 1) return prev;
      return [...prev.slice(1), prev[0]];
    });
    setDragX(0);

    if (motionEnabled) {
      window.requestAnimationFrame(() => {
        if (topCardRef.current) {
          animate(topCardRef.current, {
            scale: [0.96, 1],
            opacity: [0.75, 1],
            duration: 340,
            ease: "outExpo",
          });
        }
      });
    }
  }, [motionEnabled]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!motionEnabled) return;
    draggingRef.current = true;
    movedRef.current = false;
    startXRef.current = event.clientX;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const dx = event.clientX - startXRef.current;
    if (Math.abs(dx) > 6) movedRef.current = true;
    setDragX(dx);
  };

  const handlePointerUp = () => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    if (Math.abs(dragX) >= DRAG_THRESHOLD) {
      sendToBack();
    } else {
      setDragX(0);
    }
  };

  const handleClick = () => {
    if (movedRef.current) {
      movedRef.current = false;
      return;
    }
    sendToBack();
  };

  const activeItem = items[order[0]];
  const visiblePosition = order[0] + 1;

  return (
    <div className="mx-auto w-full max-w-[23rem] lg:mx-0">
      <div
        className="relative aspect-[4/3] w-full select-none lg:aspect-[4/5]"
        style={{ touchAction: "pan-y" }}
      >
        {[...order]
          .reverse()
          .map((itemIdx, revPos) => {
            const stackPos = order.length - 1 - revPos;
            const item = items[itemIdx];
            const isTop = stackPos === 0;
            const baseRotate = STACK_ROTATIONS[stackPos] ?? 0;
            const translateY = stackPos * 6;
            const scale = 1 - stackPos * 0.035;
            const tx = isTop ? dragX : 0;
            const rot = isTop ? baseRotate + dragX * 0.045 : baseRotate;

            return (
              <div
                key={item.url}
                ref={isTop ? topCardRef : undefined}
                role={isTop ? "button" : undefined}
                tabIndex={isTop ? 0 : undefined}
                aria-label={isTop ? `החלפת תמונה: ${item.caption}` : undefined}
                onPointerDown={isTop ? handlePointerDown : undefined}
                onPointerMove={isTop ? handlePointerMove : undefined}
                onPointerUp={isTop ? handlePointerUp : undefined}
                onPointerCancel={isTop ? handlePointerUp : undefined}
                onClick={isTop ? handleClick : undefined}
                onKeyDown={
                  isTop
                    ? (e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          sendToBack();
                        }
                      }
                    : undefined
                }
                style={{
                  transform: `translate3d(${tx}px, ${translateY}px, 0) rotate(${rot}deg) scale(${scale})`,
                  zIndex: order.length - stackPos,
                  transition: draggingRef.current && isTop ? "none" : "transform 0.42s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
                className={`absolute inset-0 overflow-hidden rounded-[1.5rem] border border-slate-200 bg-slate-100 shadow-[0_18px_40px_-22px_rgba(11,18,32,0.35)] ${
                  isTop ? "cursor-grab active:cursor-grabbing" : "pointer-events-none"
                }`}
              >
                <img
                  src={cloudinaryUrl(item.url, "f_auto,q_auto,w_900,h_1120,c_fill")}
                  alt={item.caption}
                  loading="eager"
                  decoding="async"
                  fetchPriority="low"
                  draggable={false}
                  className="h-full w-full object-cover"
                />
              </div>
            );
          })}
      </div>

      {/* Minimalist caption row BELOW the image (never overlaid on photo) */}
      <div className="mt-4 flex items-center justify-between gap-3 px-1">
        <div className="min-w-0">
          <div className="truncate text-sm font-semibold text-[color:var(--ink)]">
            {activeItem.caption}
          </div>
          <div className="text-xs text-slate-500">לחצו או החליקו לתמונה הבאה</div>
        </div>
        <button
          type="button"
          onClick={sendToBack}
          aria-label="לתמונה הבאה בערימה"
          className="press inline-flex shrink-0 items-center gap-1.5 rounded-full border border-slate-200 bg-[color:var(--surface)] px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-[color:var(--brand)] hover:text-[color:var(--brand)]"
        >
          <span dir="ltr" className="tabular-nums">
            {visiblePosition} / {items.length}
          </span>
          <ChevronLeft className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
