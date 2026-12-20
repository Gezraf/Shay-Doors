import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { BlurText } from "@/components/reactbits/BlurText";
import { BounceCards } from "@/components/reactbits/BounceCards";
import { FlowingMenu } from "@/components/reactbits/FlowingMenu";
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
      className="relative scroll-mt-24 overflow-hidden bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-5 h-[3px] w-12 rounded-full bg-[color:var(--brand)]" />
            <h2 className="font-display text-3xl leading-[1.08] font-bold text-[color:var(--ink)] sm:text-5xl lg:text-[3.3rem]">
              <BlurText text="פרויקטים נבחרים" />{" "}
              <span className="text-brand-gradient-light">וקולקציות.</span>
            </h2>
            <p className="mt-4 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              מבחר עבודות אמיתיות מהשטח — לחצו על כל סדרה לצפייה בגלריה המלאה.
            </p>
          </div>
          <Link
            to="/gallery"
            className="press group inline-flex items-center gap-2 rounded-xl border border-[color:var(--brand)]/25 bg-[color:var(--surface-tint)] px-5 py-3 text-sm font-bold text-[color:var(--brand-strong)] transition hover:border-[color:var(--brand)] hover:bg-[color:var(--brand)] hover:text-white"
          >
            לכל 180 העבודות בגלריה
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          </Link>
        </div>

        {/* Interactive fanned BounceCards deck (desktop) / 2-col TiltedCard grid (mobile) */}
        <div className="mt-7 sm:mt-9">
          <BounceCards items={featured} />
        </div>

        {/* Interactive FlowingMenu for all 8 collections */}
        <div className="mt-8 sm:mt-10">
          <div className="mb-4 hidden items-center justify-between text-xs font-medium text-slate-500 sm:text-sm md:flex">
            <span>עברו עם העכבר על כל קטגוריה לתצוגה מקדימה</span>
            <span className="text-[color:var(--brand)]">8 קטגוריות</span>
          </div>
          <FlowingMenu items={CATEGORY_META} />
        </div>
      </div>
    </section>
  );
}
