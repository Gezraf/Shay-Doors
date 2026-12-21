import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { animate } from "animejs";
import { ArrowLeft, Check } from "lucide-react";
import { BlurText } from "@/components/reactbits/BlurText";
import { GlassSurface } from "@/components/reactbits/GlassSurface";
import { type GalleryCategory, cloudinaryUrl } from "@/data/gallery";
import { useMotionEnabled } from "@/hooks/use-motion";
import {
  EntranceDoorIcon,
  FacadeCladdingIcon,
  GlassPanelIcon,
  PorcelainSlabIcon,
} from "./DoorIcons";

type MaterialTab = {
  id: string;
  label: string;
  tag: string;
  title: string;
  desc: string;
  caption: string;
  specs: string[];
  category: GalleryCategory;
  imageUrl: string;
  icon: React.ComponentType<{ className?: string }>;
};

const TABS: MaterialTab[] = [
  {
    id: "aluminum",
    label: "אלומיניום",
    tag: "עמידות שיא לתנאי חוץ",
    title: "דלתות וחיפויי אלומיניום קו אפס",
    desc: "פרופילי אלומיניום בעיבוד מדויק וצביעה בתנור. מתאים במיוחד לחזיתות שחשופות לשמש, גשם ולחות בלי צורך בתחזוקה.",
    caption: "דלת קו אפס וחיפוי אלומיניום בגמר נקי",
    specs: [
      "עמידות מלאה לשמש, גשם ולחות לאורך שנים",
      "פרופיל סמוי בקו אפס מושלם עם הקיר",
      "ידיות אינטגרליות, חריצים וקווים נקיים",
      "בידוד תרמי ואקוסטי בגוף הדלת",
    ],
    category: "line-zero-aluminum",
    imageUrl:
      "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540878/30_b8entx.jpg",
    icon: FacadeCladdingIcon,
  },
  {
    id: "porcelain",
    label: "פורצלן",
    tag: "מראה אחיד וחלק",
    title: "חיפוי גרניט פורצלן בגימור אדריכלי",
    desc: "לוחות פורצלן מדויקים שממזגים את הדלת בתוך הקיר, עם עמידות גבוהה לשריטות, כתמים ושינויי מזג אוויר.",
    caption: "חיפוי גרניט פורצלן המשתלב בקו הקיר",
    specs: [
      "התאמה מלאה לגוון ומרקם חיפוי החזית",
      "עמיד במיוחד בפני שריטות ודהייה",
      "מראה של אבן, בטון או שיש במשקל מאוזן",
      "פינות נקיות וחיבורים מדויקים",
    ],
    category: "line-zero-porcelain",
    imageUrl:
      "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534261/WhatsApp_Image_2025-08-06_at_21.49.39_gicemt.jpg",
    icon: PorcelainSlabIcon,
  },
  {
    id: "glass",
    label: "זכוכית",
    tag: "עומק ואור נקי",
    title: "זכוכית אדריכלית מחוסמת",
    desc: "חזיתות זכוכית מבריקה או חלבית שמוסיפות גובה, אור וניקיון עיצובי לכניסה, עם בטיחות מלאה וקלות ניקוי.",
    caption: "חזית זכוכית מחוסמת בפרופיל סמוי",
    specs: [
      "זכוכית מחוסמת ובטיחותית בעובי תקני",
      "גוונים כהים, מעושנים, חלביים או מראה",
      "ניקוי מהיר ללא כתמי מים",
      "חיבור נקי לפרופיל האלומיניום הסמוי",
    ],
    category: "line-zero-glass",
    imageUrl:
      "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534603/WhatsApp_Image_2025-08-06_at_22.12.34_2_ta9pmc.jpg",
    icon: GlassPanelIcon,
  },
  {
    id: "entrance-special",
    label: "כניסה ומיוחדים",
    tag: "תפירה אישית לכל פתח",
    title: "דלתות כניסה, בתי כנסת ופרויקטים מיוחדים",
    desc: "דלתות כניסה מודרניות ופרובנס, חזיתות מורכבות ודלתות לבתי כנסת עם משקוף סמוי, צירים נסתרים וטריקה שקטה.",
    caption: "דלת כניסה מודרנית בייצור והתקנה אישית",
    specs: [
      "דלתות כניסה מודרניות ופרובנס לפי מידה",
      "משקוף סמוי וצירים נסתרים לנשיאת משקל גבוה",
      "דלתות גדולות לבתי כנסת ופתחים מיוחדים",
      "נעילה רב בריחית או חכמה ואטימות מלאה",
    ],
    category: "entrance-modern",
    imageUrl:
      "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754533669/WhatsApp_Image_2025-08-06_at_22.35.22_1_wwkiqf.jpg",
    icon: EntranceDoorIcon,
  },
];

export function MaterialsShowcase() {
  const [activeId, setActiveId] = useState(TABS[0].id);
  const panelRef = useRef<HTMLDivElement>(null);
  const motionEnabled = useMotionEnabled();

  const active = TABS.find((t) => t.id === activeId) ?? TABS[0];

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel || !motionEnabled) return;
    const anim = animate(panel, {
      opacity: [0.45, 1],
      translateY: [10, 0],
      duration: 320,
      ease: "outCubic",
    });
    return () => {
      anim.pause();
    };
  }, [activeId, motionEnabled]);

  return (
    <section
      id="materials"
      className="obsidian-section relative scroll-mt-24 overflow-hidden py-10 text-white sm:py-14 lg:py-16"
    >
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Asymmetric editorial header (breaks cloned centered heading pattern) */}
        <div className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wide text-sky-300 sm:text-sm">
              התמחויות וחומרים
            </p>
            <h2 className="mt-1.5 font-display text-3xl leading-[1.08] font-bold text-white sm:text-4xl lg:text-[2.8rem]">
              <BlurText text="דלתות, חומרים וגימורים" />
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-slate-300/80 sm:text-base">
            בחרו תחום כדי להכיר את החומר והגימור מאחורי העבודה, מאלומיניום, פורצלן וזכוכית ועד דלתות כניסה ובתי כנסת.
          </p>
        </div>

        {/* Frosted GlassSurface tab bar */}
        <div className="filters-scroll mt-7 flex overflow-x-auto pb-1">
          <GlassSurface
            role="tablist"
            aria-label="בחירת חומר וגימור"
            className="inline-flex min-w-max items-center gap-1 rounded-2xl p-1.5"
          >
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const selected = tab.id === activeId;
              return (
                <button
                  key={tab.id}
                  id={`material-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`material-panel-${tab.id}`}
                  onClick={() => setActiveId(tab.id)}
                  className={`press inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold whitespace-nowrap transition-all sm:gap-2 sm:px-5 sm:text-sm ${
                    selected
                      ? "bg-[color:var(--brand)] text-white shadow-sm"
                      : "text-slate-300 hover:bg-white/[0.06] hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                </button>
              );
            })}
          </GlassSurface>
        </div>

        {/* Clean split stage (unobstructed real photography, zero HUD overlays) */}
        <div className="mt-5 grid items-center gap-6 rounded-[1.75rem] border border-white/10 bg-[color:var(--ink)]/65 p-5 backdrop-blur-xl sm:mt-6 sm:p-7 lg:grid-cols-12 lg:gap-10">
          {/* Text & specs — all 4 tabpanels rendered in SSR HTML for WAI-ARIA & SEO */}
          <div ref={panelRef} className="lg:col-span-6">
            {TABS.map((tab) => {
              const isSelected = tab.id === activeId;
              return (
                <div
                  key={tab.id}
                  id={`material-panel-${tab.id}`}
                  role="tabpanel"
                  aria-labelledby={`material-tab-${tab.id}`}
                  hidden={!isSelected}
                >
                  <p className="text-xs font-semibold text-sky-300">{tab.tag}</p>
                  <h3 className="mt-2 font-display text-2xl leading-tight font-bold text-white sm:text-3xl">
                    {tab.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300/85 sm:text-base sm:leading-8">
                    {tab.desc}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {tab.specs.map((spec) => (
                      <li
                        key={spec}
                        className="flex items-start gap-2.5 text-sm text-slate-200 sm:text-[0.95rem]"
                      >
                        <Check className="mt-1 h-4 w-4 shrink-0 text-sky-400" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <Link
                      to="/gallery"
                      search={{ cat: tab.category }}
                      className="press btn-brand inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold"
                    >
                      צפו בדגמי {tab.label} בגלריה
                      <ArrowLeft className="h-4 w-4" />
                    </Link>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-300 underline-offset-4 transition hover:text-white hover:underline"
                    >
                      ייעוץ והתאמה אישית
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Unobstructed photography with subtle caption BELOW image */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#05080f] sm:aspect-[16/11]">
              {TABS.map((tab) => {
                const isSelected = tab.id === activeId;
                return (
                  <img
                    key={tab.id}
                    src={cloudinaryUrl(tab.imageUrl, "f_auto,q_auto,w_960,h_680,c_fill")}
                    alt={isSelected ? tab.title : ""}
                    aria-hidden={!isSelected}
                    loading="eager"
                    decoding="async"
                    fetchPriority="low"
                    className={`absolute inset-0 h-full w-full object-cover ${
                      motionEnabled
                        ? "transition-[opacity,transform] duration-300 ease-out"
                        : ""
                    } ${
                      isSelected
                        ? "z-[1] scale-100 opacity-100"
                        : "pointer-events-none z-0 scale-[1.02] opacity-0"
                    }`}
                  />
                );
              })}
            </div>
            <p className="mt-2.5 text-xs text-slate-400">{active.caption}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
