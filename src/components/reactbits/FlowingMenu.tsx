import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { type CategoryMeta, cloudinaryUrl } from "@/data/gallery";

type FlowingMenuProps = {
  items: CategoryMeta[];
};

/**
 * React Bits–inspired FlowingMenu showcasing architectural door collections.
 * Desktop (md+): compact interactive rows revealing a flowing photo marquee on hover/focus.
 * Mobile (< md): sleek 2-column thumbnail grid so all 8 categories stay visual and easy to scroll.
 */
export function FlowingMenu({ items }: FlowingMenuProps) {
  const [activeKey, setActiveKey] = useState<string | null>(null);

  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-[color:var(--obsidian)] text-white shadow-luxe">
      {/* Mobile compact 2-column visual grid */}
      <div className="grid grid-cols-2 gap-2.5 p-3 md:hidden">
        {items.map((item) => (
          <Link
            key={item.key}
            to="/gallery"
            search={{ cat: item.key }}
            className="press group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition hover:border-sky-400/50"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <img
                src={cloudinaryUrl(item.coverUrl, "f_auto,q_auto,w_420,h_262,c_fill")}
                alt={item.label}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#060a12]/80 via-transparent to-transparent" />
              <span className="absolute top-2 left-2 rounded-full border border-white/15 bg-[#060a12]/70 px-2 py-0.5 text-[10px] font-semibold tabular-nums text-sky-200 backdrop-blur-sm">
                {item.count}
              </span>
            </div>
            <div className="flex items-center justify-between gap-1.5 px-3 py-2.5">
              <span className="truncate font-display text-xs font-bold text-white sm:text-sm">
                {item.shortLabel}
              </span>
              <ArrowLeft className="h-3.5 w-3.5 shrink-0 text-[color:var(--brand-soft)]" />
            </div>
          </Link>
        ))}
      </div>

      {/* Desktop compact interactive FlowingMenu */}
      <div className="hidden divide-y divide-white/10 md:block">
        {items.map((item, index) => {
          const isActive = activeKey === item.key;
          const marqueeImgs = [...item.previewUrls, ...item.previewUrls, ...item.previewUrls];

          return (
            <Link
              key={item.key}
              to="/gallery"
              search={{ cat: item.key }}
              onMouseEnter={() => setActiveKey(item.key)}
              onMouseLeave={() => setActiveKey(null)}
              onFocus={() => setActiveKey(item.key)}
              onBlur={() => setActiveKey(null)}
              className="group relative block overflow-hidden px-6 py-3.5 transition-colors lg:px-8 lg:py-4"
            >
              {/* Flowing photo marquee overlay (desktop hover/focus) */}
              <div
                aria-hidden
                className={`pointer-events-none absolute inset-0 flex items-center overflow-hidden bg-gradient-to-l from-[color:var(--brand-strong)] via-[color:var(--brand)] to-[#0284c7] transition-all duration-500 ease-out ${
                  isActive ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
                }`}
              >
                <div className="flowing-marquee-track items-center gap-5">
                  {marqueeImgs.map((url, idx) => (
                    <div key={`${item.key}-${idx}`} className="flex shrink-0 items-center gap-5">
                      <span className="font-display text-xl font-bold whitespace-nowrap text-white lg:text-2xl">
                        {item.label}
                      </span>
                      <img
                        src={cloudinaryUrl(url, "f_auto,q_auto,w_220,h_120,c_fill")}
                        alt=""
                        loading="lazy"
                        className="h-11 w-20 rounded-full object-cover shadow-lg ring-2 ring-white/30"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Resting row */}
              <div
                className={`relative z-10 flex items-center justify-between gap-4 transition-opacity duration-300 ${
                  isActive ? "opacity-0" : "opacity-100"
                }`}
              >
                <div className="flex min-w-0 items-center gap-5">
                  <span className="font-display text-sm font-semibold tabular-nums text-[color:var(--brand-soft)]/70">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="flex min-w-0 items-baseline gap-4">
                    <span className="font-display text-lg font-bold whitespace-nowrap text-white sm:text-xl lg:text-[1.45rem]">
                      {item.label}
                    </span>
                    <span className="hidden truncate text-sm text-slate-400 lg:inline">
                      {item.tagline}
                    </span>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-4">
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium tabular-nums text-slate-300">
                    {item.count} פרויקטים
                  </span>
                  <span className="grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-white/5 text-[color:var(--brand-soft)] transition-transform duration-300 group-hover:-translate-x-1">
                    <ArrowLeft className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
