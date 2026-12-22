import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { animate, stagger } from "animejs";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import {
  CATEGORY_LABELS,
  CATEGORY_META,
  type GalleryItem,
  type GalleryCategory,
  cloudinaryUrl,
} from "@/data/gallery";
import { GALLERY_IMAGES } from "@/data/galleryImages";
import { DOOR_PAGES } from "@/data/doorPages";
import { useMotionEnabled } from "@/hooks/use-motion";
import { WhatsAppIcon } from "./WhatsAppIcon";

// Subtle varied architectural aspect ratios for Masonry feel
const ASPECT_CYCLE = [
  "aspect-[4/5]",
  "aspect-[3/4]",
  "aspect-[5/6]",
  "aspect-[4/5]",
  "aspect-[1/1]",
  "aspect-[3/4]",
];

const pillClass = (selected: boolean) =>
  `press inline-flex min-h-11 items-center rounded-md border px-4 text-sm font-medium whitespace-nowrap ${
    selected
      ? "border-[color:var(--ink)] bg-[color:var(--ink)] text-white"
      : "border-slate-300 bg-white text-slate-700 hover:border-[color:var(--ink)]"
  }`;

type GalleryProps = {
  category?: GalleryCategory;
};

export function Gallery({ category }: GalleryProps) {
  const motionEnabled = useMotionEnabled();
  const [visible, setVisible] = useState(16);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const gridRef = useRef<HTMLDivElement>(null);
  const lightboxImgRef = useRef<HTMLImageElement>(null);
  const touchStartX = useRef<number | null>(null);

  const filtered = useMemo<GalleryItem[]>(
    () => (category ? GALLERY_IMAGES.filter((image) => image.category === category) : GALLERY_IMAGES),
    [category],
  );

  // Animate the first grid items in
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
  }, [motionEnabled]);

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
      className="relative scroll-mt-24 bg-white pb-12"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <nav aria-label="סוגי דלתות" className="filters-scroll -mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
          <ul className="flex min-w-max gap-2 pb-1 sm:min-w-0 sm:flex-wrap">
            <li>
              <Link to="/gallery" className={pillClass(!category)} aria-current={category ? undefined : "page"}>
                הכל
              </Link>
            </li>
            {CATEGORY_META.map((c) => (
              <li key={c.key}>
                <Link
                  to="/doors/$slug"
                  params={{ slug: c.key }}
                  className={pillClass(c.key === category)}
                  aria-current={c.key === category ? "page" : undefined}
                >
                  {c.shortLabel}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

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
                key={image.id}
                type="button"
                data-gallery-card
                onClick={() => setLightboxIdx(index)}
                aria-label={`הגדלת תמונה: ${label} (${index + 1})`}
                className="group relative mb-2.5 block w-full break-inside-avoid overflow-hidden bg-[color:var(--surface-strong)] transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-luxe sm:mb-4"
              >
                <div className={`relative w-full overflow-hidden ${aspect}`}>
                  <img
                    src={cloudinaryUrl(image.url, "f_auto,q_auto,w_720,c_fill")}
                    srcSet={`${cloudinaryUrl(image.url, "f_auto,q_auto,w_420,c_fill")} 420w, ${cloudinaryUrl(image.url, "f_auto,q_auto,w_720,c_fill")} 720w`}
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                    alt={`${DOOR_PAGES[image.category].alt}, תמונה ${index + 1}`}
                    loading={index < 4 ? "eager" : "lazy"}
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d1014]/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 opacity-0 transition-all duration-300 group-hover:opacity-100">
                    <span className="truncate rounded-lg border border-white/15 bg-[#0d1014]/70 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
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
          className="fixed inset-0 z-[70] flex flex-col bg-[#0d1014]/96 backdrop-blur-lg"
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
              <span className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold text-white sm:text-sm">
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
              className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-white/20"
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
              className="press absolute right-2 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-[#14181d]/80 text-white backdrop-blur transition hover:bg-white/20 sm:right-5 sm:h-12 sm:w-12"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            <img
              ref={lightboxImgRef}
              key={activeLightboxItem.id}
              src={cloudinaryUrl(activeLightboxItem.url, "f_auto,q_auto,w_1600")}
              alt={DOOR_PAGES[activeLightboxItem.category].alt}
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
              className="press absolute left-2 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-[#14181d]/80 text-white backdrop-blur transition hover:bg-white/20 sm:left-5 sm:h-12 sm:w-12"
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
              className="press inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#25D366] px-6 py-2.5 text-sm font-bold text-white transition hover:brightness-105"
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
