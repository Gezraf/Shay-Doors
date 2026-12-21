import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { animate, svg } from "animejs";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { BlurText } from "@/components/reactbits/BlurText";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { type GalleryCategory, cloudinaryUrl } from "@/data/gallery";
import { useInViewOnce, useMotionEnabled } from "@/hooks/use-motion";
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
    desc: "פרופילי אלומיניום אדריכלי בעיבוד מדויק וצביעה בתנור — מושלם לחזיתות שחשופות לשמש, גשם ולחות בלי תחזוקה.",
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
    desc: "לוחות פורצלן מדויקים שממזגים את הדלת בתוך הקיר — עמידות גבוהה לשריטות, כתמים ושינויי מזג אוויר.",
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
    desc: "חזיתות זכוכית מבריקה או חלבית שמוסיפות גובה, אור וניקיון עיצובי לכניסה — עם בטיחות מלאה וקלות ניקוי.",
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
    desc: "דלתות כניסה מודרניות ופרובנס, חזיתות מורכבות ודלתות לבתי כנסת — עם משקוף סמוי, צירים נסתרים וטריקה שקטה.",
    specs: [
      "דלתות כניסה מודרניות ופרובנס לפי מידה",
      "משקוף סמוי וצירים נסתרים לנשיאת משקל גבוה",
      "דלתות גדולות לבתי כנסת ופתחים מיוחדים",
      "נעילה רב־בריחית או חכמה ואטימות מלאה",
    ],
    category: "entrance-modern",
    imageUrl:
      "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754533669/WhatsApp_Image_2025-08-06_at_22.35.22_1_wwkiqf.jpg",
    icon: EntranceDoorIcon,
  },
];

export function MaterialsShowcase() {
  const [activeId, setActiveId] = useState(TABS[0].id);
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const blueprintRef = useRef<SVGSVGElement>(null);
  const inView = useInViewOnce(sectionRef, "0px 0px -80px 0px", 0.12);
  const motionEnabled = useMotionEnabled();

  const active = TABS.find((t) => t.id === activeId) ?? TABS[0];

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel || !motionEnabled) return;
    const anim = animate(panel, {
      opacity: [0, 1],
      translateY: [14, 0],
      duration: 360,
      ease: "outCubic",
    });
    return () => {
      anim.pause();
    };
  }, [activeId, motionEnabled]);

  // Crisp architectural L-shaped drafting corner brackets drawn via anime.js (NO dots!)
  useEffect(() => {
    const svgEl = blueprintRef.current;
    if (!svgEl || !inView) return;

    const paths = svgEl.querySelectorAll<SVGGeometryElement>("[data-draw]");
    if (!paths.length) return;

    if (!motionEnabled) {
      paths.forEach((p) => {
        p.style.strokeDashoffset = "0";
      });
      return;
    }

    const drawables = svg.createDrawable(paths);
    const anim = animate(drawables, {
      draw: ["0 0", "0 1"],
      duration: 950,
      delay: (_, i) => (i ?? 0) * 90,
      ease: "inOutQuad",
    });

    return () => {
      anim.pause();
    };
  }, [inView, activeId, motionEnabled]);

  return (
    <section
      id="materials"
      ref={sectionRef}
      className="obsidian-section relative scroll-mt-24 overflow-hidden py-10 text-white sm:py-14 lg:py-16"
    >
      <div aria-hidden className="hero-grid pointer-events-none absolute inset-0 opacity-30" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto mb-5 h-[3px] w-12 rounded-full bg-[color:var(--brand-cyan)]" />
          <h2 className="font-display text-3xl leading-[1.08] font-bold sm:text-4xl lg:text-[2.9rem]">
            <BlurText text="דלתות, חומרים" />{" "}
            <span className="text-brand-gradient">וגימורים.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-300/80 sm:text-base">
            בחרו תחום כדי להכיר את האיכות שמאחורי המראה הנקי — מאלומיניום, פורצלן וזכוכית ועד דלתות כניסה ובתי כנסת.
          </p>
        </div>

        {/* Segmented pill tab switcher */}
        <div className="filters-scroll mt-7 flex overflow-x-auto pb-2 sm:justify-center">
          <div
            role="tablist"
            aria-label="בחירת חומר וגימור"
            className="inline-flex min-w-max items-center gap-1.5 rounded-2xl border border-white/10 bg-white/[0.04] p-1.5 backdrop-blur-md"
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
                  className={`press inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-all sm:px-5 ${
                    selected
                      ? "border border-sky-400/50 bg-[color:var(--brand)]/25 text-white shadow-[0_0_24px_-6px_rgba(56,189,248,0.55)]"
                      : "border border-transparent text-slate-400 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 ${
                      selected ? "text-[color:var(--brand-cyan)]" : "text-slate-400"
                    }`}
                  />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Split architectural stage */}
        <div
          ref={panelRef}
          className="mt-5 grid items-center gap-5 rounded-[1.75rem] border border-white/10 bg-[color:var(--ink)]/70 p-4 backdrop-blur-xl sm:mt-6 sm:gap-6 sm:p-6 lg:grid-cols-12 lg:gap-10 lg:p-7"
        >
          {/* Text & specs (RTL right) — all 4 tabpanels rendered in SSR HTML for WAI-ARIA & crawlers */}
          <div className="lg:col-span-6">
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
                  <span className="inline-flex items-center rounded-full border border-sky-400/25 bg-sky-500/10 px-3.5 py-1 text-xs font-semibold text-sky-300">
                    {tab.tag}
                  </span>
                  <h3 className="mt-5 font-display text-2xl leading-tight font-bold text-white sm:text-4xl">
                    {tab.title}
                  </h3>
                  <p className="mt-4 text-base leading-8 text-slate-300/85">
                    {tab.desc}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {tab.specs.map((spec) => (
                      <li
                        key={spec}
                        className="flex items-start gap-3 text-sm text-slate-200 sm:text-[0.95rem]"
                      >
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[color:var(--brand-cyan)]" />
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
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-300 underline-offset-4 transition hover:text-white hover:underline"
                    >
                      ייעוץ והתאמה אישית
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Photo + architectural drafting corner brackets (NO dots, NO English!) */}
          <div className="lg:col-span-6">
            <SpotlightCard variant="dark" className="rounded-3xl p-3 sm:p-4">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#05080f] sm:aspect-[16/11]">
                <img
                  src={cloudinaryUrl(active.imageUrl, "f_auto,q_auto,w_960,h_768,c_fill")}
                  alt={active.title}
                  loading="lazy"
                  className="h-full w-full object-cover opacity-90"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060a12]/70 via-transparent to-[#060a12]/20" />

                <svg
                  ref={blueprintRef}
                  viewBox="0 0 400 320"
                  fill="none"
                  aria-hidden
                  className="pointer-events-none absolute inset-0 h-full w-full"
                >
                  {/* Top-left drafting bracket */}
                  <path
                    data-draw
                    d="M24 62 V24 H62"
                    stroke="rgba(125,211,252,0.75)"
                    strokeWidth="1.5"
                    strokeLinecap="square"
                  />
                  {/* Top-right drafting bracket */}
                  <path
                    data-draw
                    d="M338 24 H376 V62"
                    stroke="rgba(125,211,252,0.75)"
                    strokeWidth="1.5"
                    strokeLinecap="square"
                  />
                  {/* Bottom-left drafting bracket */}
                  <path
                    data-draw
                    d="M24 258 V296 H62"
                    stroke="rgba(125,211,252,0.75)"
                    strokeWidth="1.5"
                    strokeLinecap="square"
                  />
                  {/* Bottom-right drafting bracket */}
                  <path
                    data-draw
                    d="M338 296 H376 V258"
                    stroke="rgba(125,211,252,0.75)"
                    strokeWidth="1.5"
                    strokeLinecap="square"
                  />
                </svg>

                <div className="absolute top-6 left-7 rounded-md border border-sky-400/30 bg-[#060a12]/75 px-2.5 py-1 text-[11px] font-medium text-sky-200 backdrop-blur">
                  קו אפס מדויק
                </div>
                <div className="absolute right-7 bottom-6 rounded-md border border-sky-400/30 bg-[#060a12]/75 px-2.5 py-1 text-[11px] font-medium text-sky-100 backdrop-blur">
                  {active.label}
                </div>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}
