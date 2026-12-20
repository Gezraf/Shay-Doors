import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { animate, stagger } from "animejs";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import {
  CATEGORY_LABELS,
  CATEGORY_META,
  GALLERY_IMAGES,
  type GalleryItem,
  VALID_CATEGORIES,
  cloudinaryUrl,
} from "@/data/gallery";
import { useMotionEnabled } from "@/hooks/use-motion";
import { WhatsAppIcon } from "./WhatsAppIcon";

const FILTERS = [
  { key: "all", label: "הכל", count: GALLERY_IMAGES.length },
  ...CATEGORY_META.map((c) => ({
    key: c.key,
    label: c.shortLabel,
    count: c.count,
  })),
];

// Subtle varied architectural aspect ratios for Masonry feel
const ASPECT_CYCLE = [
  "aspect-[4/5]",
  "aspect-[3/4]",
  "aspect-[5/6]",
  "aspect-[4/5]",
  "aspect-[1/1]",
  "aspect-[3/4]",
];

type GalleryProps = {
  initialCategory?: string;
};

export function Gallery({ initialCategory }: GalleryProps) {
  const navigate = useNavigate({ from: "/gallery" });
  const motionEnabled = useMotionEnabled();

  const normalizedCat =
    initialCategory && VALID_CATEGORIES.has(initialCategory) ? initialCategory : "all";

  const [filter, setFilter] = useState<string>(normalizedCat);
  const [visible, setVisible] = useState(16);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const gridRef = useRef<HTMLDivElement>(null);
  const lightboxImgRef = useRef<HTMLImageElement>(null);
  const touchStartX = useRef<number | null>(null);

  // Sync local filter when URL search param changes externally (e.g. clicking FlowingMenu)
  useEffect(() => {
    setFilter(normalizedCat);
  }, [normalizedCat]);

  const filtered = useMemo<GalleryItem[]>(
    () =>
      filter === "all"
        ? GALLERY_IMAGES
        : GALLERY_IMAGES.filter((image) => image.category === filter),
    [filter],
  );

  useEffect(() => {
    setVisible(16);
    setLightboxIdx(null);
  }, [filter]);

  // Animate grid items with anime.js when switching categories
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const cards = grid.querySelectorAll<HTMLElement>("[data-gallery-card]");
    if (!cards.length) return;

    if (!motionEnabled) {
      cards.forEach((c) => {
        c.style.opacity = "1";
        c.style.transform = "none";
      });
      return;
    }

    const anim = animate(Array.from(cards).slice(0, 16), {
      opacity: [0, 1],
      translateY: [18, 0],
      duration: 460,
      delay: stagger(32, { from: "first" }),
      ease: "outCubic",
    });

    return () => {
      anim.pause();
    };
  }, [filter, motionEnabled]);

  const selectFilter = (key: string) => {
    setFilter(key);
    navigate({
      search: key === "all" ? {} : { cat: key },
      replace: true,
    });
  };

  // Infinite load-more observer
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const node = sentinelRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible((current) =>
            current >= filtered.length ? current : current + 16,
          );
        }
      },
      { rootMargin: "900px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [filtered.length, visible]);

  const closeLightbox = useCallback(() => setLightboxIdx(null), []);
  const goNext = useCallback(() => {
    setLightboxIdx((idx) => (idx === null ? null : (idx + 1) % filtered.length));
  }, [filtered.length]);
  const goPrev = useCallback(() => {
    setLightboxIdx((idx) =>
      idx === null ? null : (idx - 1 + filtered.length) % filtered.length,
    );
  }, [filtered.length]);

  // Keyboard navigation in Lightbox
  useEffect(() => {
    if (lightboxIdx === null) return;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      // RTL: ArrowLeft moves forward visually, ArrowRight moves back
      if (event.key === "ArrowLeft") goNext();
      if (event.key === "ArrowRight") goPrev();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [closeLightbox, goNext, goPrev, lightboxIdx]);

  // Smooth lightbox image pop-in
  useEffect(() => {
    if (lightboxIdx === null || !motionEnabled || !lightboxImgRef.current) return;
    const anim = animate(lightboxImgRef.current, {
      opacity: [0.4, 1],
      scale: [0.96, 1],
      duration: 280,
      ease: "outCubic",
    });
    return () => {
      anim.pause();
    };
  }, [lightboxIdx, motionEnabled]);

  const activeLightboxItem = lightboxIdx !== null ? filtered[lightboxIdx] : null;
  const whatsappModelUrl = activeLightboxItem
    ? `https://wa.me/972525085086?text=${encodeURIComponent(
        `שלום שי, אהבתי את הדגם מהגלריה (${CATEGORY_LABELS[activeLightboxItem.category]}).\nקישור לתמונה: ${activeLightboxItem.url}\nאשמח לפרטים והצעת מחיר.`,
      )}`
    : "";

  return (
    <section
      id="gallery"
      className="relative scroll-mt-24 bg-[color:var(--surface)] py-8 sm:py-12"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Filter pills bar — filters-scroll applied directly on overflow-x-auto wrapper! */}
        <div className="relative">
          <div className="filters-scroll -mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
            <div className="flex min-w-max gap-2 pb-1 sm:flex-wrap sm:justify-center">
              {FILTERS.map((item) => {
                const selected = filter === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => selectFilter(item.key)}
                    aria-pressed={selected}
                    className={`press inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium whitespace-nowrap transition-all sm:px-5 ${
                      selected
                        ? "border-[color:var(--brand)] bg-gradient-to-l from-[#2563eb] to-[#0284c7] text-white shadow-brand"
                        : "border-slate-200 bg-white text-slate-700 hover:border-[color:var(--brand)]/50 hover:text-[color:var(--brand)]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      className={`text-xs tabular-nums ${
                        selected ? "text-sky-100" : "text-slate-400"
                      }`}
                    >
                      {item.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Active filter summary */}
        <div className="mt-7 flex items-center justify-between text-xs font-medium text-slate-500 sm:text-sm">
          <span>
            מציג <strong className="tabular-nums text-[color:var(--ink)]">{Math.min(visible, filtered.length)}</strong> מתוך{" "}
            <strong className="tabular-nums text-[color:var(--ink)]">{filtered.length}</strong> עבודות
          </span>
          {filter !== "all" && (
            <button
              type="button"
              onClick={() => selectFilter("all")}
              className="font-semibold text-[color:var(--brand)] underline-offset-4 hover:underline"
            >
              הצגת כל הקטגוריות
            </button>
          )}
        </div>

        {/* Architectural Masonry grid */}
        <div
          ref={gridRef}
          className="mt-6 columns-2 gap-2.5 sm:columns-3 sm:gap-4 lg:columns-4"
        >
          {filtered.slice(0, visible).map((image, index) => {
            const aspect = ASPECT_CYCLE[index % ASPECT_CYCLE.length];
            const label = CATEGORY_LABELS[image.category];
            return (
              <button
                key={`${filter}-${image.id}`}
                type="button"
                data-gallery-card
                onClick={() => setLightboxIdx(index)}
                aria-label={`הגדלת תמונה: ${label} (${index + 1})`}
                className="group relative mb-2.5 block w-full break-inside-avoid overflow-hidden rounded-2xl bg-[color:var(--surface-strong)] shadow-soft ring-1 ring-slate-200/70 transition-all duration-300 hover:-translate-y-1 hover:shadow-luxe hover:ring-[color:var(--brand)]/45 sm:mb-4"
              >
                <div className={`relative w-full overflow-hidden ${aspect}`}>
                  <img
                    src={cloudinaryUrl(image.url, "f_auto,q_auto,w_720,c_fill")}
                    alt={`${label} — פרויקט מבית שי דלתות יוקרה`}
                    loading={index < 8 ? "eager" : "lazy"}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060a12]/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 opacity-0 transition-all duration-300 group-hover:opacity-100">
                    <span className="truncate rounded-lg border border-white/15 bg-[#060a12]/70 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                      {label}
                    </span>
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-white/15 text-white backdrop-blur-md">
                      <Maximize2 className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Infinite scroll sentinel + load more button */}
        {filtered.length > visible && (
          <div ref={sentinelRef} className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setVisible((c) => Math.min(filtered.length, c + 16))}
              className="press rounded-xl border border-[color:var(--brand)]/30 bg-white px-7 py-3 text-sm font-bold text-[color:var(--brand)] shadow-soft transition hover:border-[color:var(--brand)] hover:bg-[color:var(--surface-tint)]"
            >
              טעינת עבודות נוספות ({filtered.length - visible} נותרו)
            </button>
          </div>
        )}
      </div>

      {/* Pro Lightbox Modal */}
      {activeLightboxItem && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`תצוגת תמונה: ${CATEGORY_LABELS[activeLightboxItem.category]}`}
          className="fixed inset-0 z-[70] flex flex-col bg-[#060a12]/96 backdrop-blur-lg"
          onClick={closeLightbox}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const delta = e.changedTouches[0].clientX - touchStartX.current;
            touchStartX.current = null;
            if (Math.abs(delta) > 50) {
              if (delta > 0) goNext();
              else goPrev();
            }
          }}
        >
          {/* Top toolbar */}
          <div
            className="flex items-center justify-between gap-4 px-4 py-4 sm:px-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              <span className="rounded-full border border-sky-400/30 bg-sky-500/15 px-3.5 py-1 text-xs font-semibold text-sky-200 sm:text-sm">
                {CATEGORY_LABELS[activeLightboxItem.category]}
              </span>
              <span
                dir="ltr"
                className="text-xs font-medium tabular-nums text-slate-400 sm:text-sm"
              >
                {lightboxIdx + 1} / {filtered.length}
              </span>
            </div>

            <button
              type="button"
              autoFocus
              aria-label="סגירת תצוגה"
              onClick={closeLightbox}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/10 text-white transition hover:border-sky-400/50 hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Main image stage */}
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-16">
            <button
              type="button"
              aria-label="תמונה קודמת"
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              className="press absolute right-2 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-[#0b1220]/80 text-white backdrop-blur transition hover:border-sky-400/60 hover:bg-sky-500/20 sm:right-5 sm:h-12 sm:w-12"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            <img
              ref={lightboxImgRef}
              key={activeLightboxItem.id}
              src={cloudinaryUrl(activeLightboxItem.url, "f_auto,q_auto,w_1600")}
              alt={`${CATEGORY_LABELS[activeLightboxItem.category]} — פרויקט של שי דלתות יוקרה`}
              className="max-h-[72dvh] max-w-full rounded-2xl object-contain shadow-2xl ring-1 ring-white/10"
              onClick={(e) => e.stopPropagation()}
            />

            <button
              type="button"
              aria-label="תמונה הבאה"
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              className="press absolute left-2 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-[#0b1220]/80 text-white backdrop-blur transition hover:border-sky-400/60 hover:bg-sky-500/20 sm:left-5 sm:h-12 sm:w-12"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
          </div>

          {/* Bottom inquiry CTA bar */}
          <div
            className="flex flex-col items-center justify-center gap-3 px-4 py-5 sm:flex-row sm:px-6"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="text-sm text-slate-300">
              אהבתם את הדגם הזה?
            </span>
            <a
              href={whatsappModelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="press inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#25D366] px-6 py-2.5 text-sm font-bold text-white shadow-[0_10px_24px_-8px_rgba(37,211,102,0.75)] transition hover:brightness-105"
            >
              <WhatsAppIcon className="h-4 w-4" />
              בקשו הצעת מחיר על דגם זה בוואטסאפ
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
