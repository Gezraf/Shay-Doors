import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { BlurText } from "@/components/reactbits/BlurText";
import { BounceCards } from "@/components/reactbits/BounceCards";
import { CATEGORY_META } from "@/data/gallery";

const FEATURED_KEYS = [
  "line-zero-aluminum",
  "line-zero-porcelain",
  "line-zero-glass",
  "entrance-modern",
  "front-views",
] as const;

export function FeaturedShowcase() {
  const featured = FEATURED_KEYS.map((key) => {
    const item = CATEGORY_META.find((c) => c.key === key)!;
    return {
      key: item.key,
      label: item.label,
      count: item.count,
      coverUrl: item.coverUrl,
    };
  });

  return (
    <section
      id="collections"
      className="relative scroll-mt-24 overflow-hidden bg-white py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <div className="mb-3.5 h-[3px] w-12 rounded-full bg-[color:var(--brand)]" />
            <h2 className="font-display text-3xl leading-[1.08] font-bold text-[color:var(--ink)] sm:text-4xl lg:text-[2.9rem]">
              <BlurText text="פרויקטים נבחרים" />{" "}
              <span className="text-brand-gradient-light">וקולקציות.</span>
            </h2>
            <p className="mt-2.5 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
              מבחר עבודות אמיתיות מהשטח — לחצו על כל סדרה לצפייה בגלריה המלאה.
            </p>
          </div>
          <Link
            to="/gallery"
            className="press group inline-flex shrink-0 items-center gap-2 rounded-xl border border-[color:var(--brand)]/25 bg-[color:var(--surface-tint)] px-4 py-2.5 text-sm font-bold text-[color:var(--brand-strong)] transition hover:border-[color:var(--brand)] hover:bg-[color:var(--brand)] hover:text-white"
          >
            לכל 180 העבודות
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          </Link>
        </div>

        {/* Interactive fanned BounceCards deck (desktop) / compact 2x2 grid (mobile) */}
        <div className="mt-6 sm:mt-8">
          <BounceCards items={featured} />
        </div>

        {/* Compact single-row quick links to all 8 categories (replaces tall FlowingMenu) */}
        <div className="filters-scroll -mx-5 mt-6 overflow-x-auto px-5 sm:mx-0 sm:mt-7 sm:px-0">
          <div className="flex min-w-max items-center gap-2 sm:flex-wrap sm:justify-center">
            {CATEGORY_META.map((cat) => (
              <Link
                key={cat.key}
                to="/gallery"
                search={{ cat: cat.key }}
                className="press inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-[color:var(--surface)] px-3.5 py-2 text-xs font-semibold whitespace-nowrap text-[color:var(--ink)] transition hover:border-[color:var(--brand)] hover:bg-[color:var(--surface-tint)] hover:text-[color:var(--brand-strong)] sm:text-sm"
              >
                <span>{cat.shortLabel}</span>
                <span className="tabular-nums text-slate-400">{cat.count}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
