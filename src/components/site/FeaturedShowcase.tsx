import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { TiltedCard } from "@/components/reactbits/TiltedCard";
import { DOOR_PAGES } from "@/data/doorPages";
import { CATEGORY_META, TOTAL_GALLERY_COUNT, type GalleryCategory, cloudinaryUrl } from "@/data/gallery";
import { Words, order } from "./Reveal";

/** Cells that break the even grid. Eight tiles fill 4x3 on desktop and 2x5 on phones. */
const SPANS: Partial<Record<GalleryCategory, string>> = {
  "line-zero-aluminum": "col-span-2 row-span-1 sm:row-span-2",
  "line-zero-porcelain": "lg:row-span-2",
  special: "max-lg:col-span-2",
};

export function FeaturedShowcase() {
  return (
    <section id="collections" className="scroll-mt-24 bg-white py-10 sm:py-16 lg:scroll-mt-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="max-w-2xl font-display text-4xl leading-[1.05] text-[color:var(--ink)] sm:text-6xl">
            <Words text="עבודות שהותקנו בבתים בארץ" />
          </h2>
          <Link
            to="/gallery"
            className="group inline-flex min-h-11 shrink-0 items-center gap-2 font-medium text-[color:var(--brand)]"
          >
            לכל {TOTAL_GALLERY_COUNT} התמונות
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          </Link>
        </div>

        <ul className="mt-6 grid auto-rows-[minmax(8.5rem,auto)] grid-cols-2 gap-2 sm:mt-10 sm:auto-rows-[15rem] sm:gap-3 lg:auto-rows-[17rem] lg:grid-cols-4">
          {CATEGORY_META.map((cat, i) => {
            const large = cat.key === "line-zero-aluminum";
            return (
              <li
                key={cat.key}
                data-reveal="wipe"
                style={order(i % 4)}
                className={`${SPANS[cat.key] ?? ""} ${large ? "max-sm:h-[12.5rem]" : "max-sm:h-[8.5rem]"}`}
              >
                <TiltedCard className="h-full" maxTilt={large ? 3 : 6}>
                  <Link
                    to="/doors/$slug"
                    params={{ slug: cat.key }}
                    className="group relative block h-full overflow-hidden bg-[color:var(--ink)]"
                  >
                    <img
                      src={cloudinaryUrl(
                        cat.coverUrl,
                        large ? "f_auto,q_auto,w_1200" : "f_auto,q_auto,w_640",
                      )}
                      srcSet={
                        large
                          ? `${cloudinaryUrl(cat.coverUrl, "f_auto,q_auto,w_640")} 640w, ${cloudinaryUrl(cat.coverUrl, "f_auto,q_auto,w_1200")} 1200w`
                          : `${cloudinaryUrl(cat.coverUrl, "f_auto,q_auto,w_420")} 420w, ${cloudinaryUrl(cat.coverUrl, "f_auto,q_auto,w_640")} 640w`
                      }
                      sizes={
                        large
                          ? "(min-width: 1024px) 50vw, 100vw"
                          : "(min-width: 1024px) 25vw, 50vw"
                      }
                      alt={DOOR_PAGES[cat.key].alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-4 pt-14 pb-3.5 text-white">
                      <h3
                        className={`font-display font-medium ${large ? "text-2xl sm:text-3xl" : "text-lg sm:text-xl"}`}
                      >
                        {cat.label}
                      </h3>
                      {large && (
                        <p className="mt-1 text-sm text-white/85 sm:text-base">{cat.tagline}</p>
                      )}
                    </div>
                  </Link>
                </TiltedCard>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
