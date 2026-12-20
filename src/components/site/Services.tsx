import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { animate, stagger } from "animejs";
import { ArrowLeft } from "lucide-react";
import { BlurText } from "@/components/reactbits/BlurText";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { type GalleryCategory } from "@/data/gallery";
import { useInViewOnce, useMotionEnabled } from "@/hooks/use-motion";
import {
  EntranceDoorIcon,
  FacadeCladdingIcon,
  FlushDoorIcon,
  SynagogueDoorIcon,
} from "./DoorIcons";

type Service = {
  title: string;
  desc: string;
  category: GalleryCategory;
  icon: React.ComponentType<{ className?: string }>;
};

const SERVICES: Service[] = [
  {
    title: "דלתות קו־אפס",
    desc: "פרופיל סמוי בקו אפס מושלם, למראה נקי, מדויק ושקט שהופך לחלק טבעי מהחלל. אלומיניום, פורצלן או זכוכית — כל גימור מותאם אישית.",
    category: "line-zero-aluminum",
    icon: FlushDoorIcon,
  },
  {
    title: "חיפויי חזית",
    desc: "חיפויי אלומיניום, פורצלן וזכוכית בעבודת יד. עמידות גבוהה ונראות יוקרתית שמחזיקה לאורך שנים.",
    category: "front-views",
    icon: FacadeCladdingIcon,
  },
  {
    title: "דלתות כניסה מעוצבות",
    desc: "דלתות כניסה מודרניות ופרובנס. מהמדידה הראשונה ועד להתקנה הסופית — בתפירה אישית מלאה.",
    category: "entrance-modern",
    icon: EntranceDoorIcon,
  },
  {
    title: "פרויקטים מיוחדים",
    desc: "דלתות לבתי כנסת, חזיתות מורכבות ופתרונות ייחודיים שדורשים יד אמן ועין חדה לפרטים.",
    category: "synagogue",
    icon: SynagogueDoorIcon,
  },
];

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInViewOnce(sectionRef, "0px 0px -60px 0px", 0.08);
  const motionEnabled = useMotionEnabled();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const cards = section.querySelectorAll<HTMLElement>("[data-srv-card]");
    if (!cards.length) return;

    if (!motionEnabled) {
      cards.forEach((c) => {
        c.style.opacity = "1";
        c.style.transform = "none";
      });
      return;
    }

    if (!inView) return;
    const anim = animate(cards, {
      opacity: [0, 1],
      translateY: [24, 0],
      duration: 620,
      delay: stagger(85),
      ease: "outExpo",
    });

    return () => {
      anim.pause();
    };
  }, [inView, motionEnabled]);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative scroll-mt-24 bg-[color:var(--surface)] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto mb-5 h-[3px] w-12 rounded-full bg-[color:var(--brand)]" />
          <h2 className="font-display text-3xl leading-[1.08] font-bold text-[color:var(--ink)] sm:text-5xl lg:text-[3.3rem]">
            <BlurText text="מה שאני" />{" "}
            <span className="text-brand-gradient-light">מציע בשבילכם.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
            ארבעה תחומי התמחות, אותה גישה אישית: מדידה בבית, ייצור לפי מידה והתקנה שאני מבצע בעצמי.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:mt-10 md:grid-cols-2 md:gap-5">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <SpotlightCard
                key={service.title}
                variant="light"
                data-srv-card
                data-anim-reveal
                className="group flex flex-col justify-between rounded-3xl p-5 sm:p-7"
              >
                <span
                  aria-hidden
                  className="pointer-events-none font-display text-5xl leading-none font-black text-[color:var(--brand)]/[0.06] tabular-nums transition-colors duration-300 group-hover:text-[color:var(--brand)]/[0.12] sm:text-6xl"
                  style={{ position: "absolute", top: "1rem", left: "1.25rem" }}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div>
                  <div className="flex items-center gap-3.5 sm:block">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#2563eb] to-[#0284c7] text-white shadow-[0_12px_24px_-10px_rgba(37,99,235,0.6)] sm:h-12 sm:w-12">
                      <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                    </span>
                    <h3 className="font-display text-xl font-bold text-[color:var(--ink)] sm:mt-5 sm:text-[1.6rem]">
                      {service.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 max-w-[52ch] text-[0.94rem] leading-7 text-slate-600 sm:mt-3 sm:leading-8">
                    {service.desc}
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4 sm:mt-6">
                  <Link
                    to="/gallery"
                    search={{ cat: service.category }}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[color:var(--brand)] transition-[gap] duration-300 hover:gap-3"
                  >
                    לצפייה בפרויקטים
                    <ArrowLeft className="h-4 w-4" />
                  </Link>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-3 text-sm font-semibold tracking-[0.06em] text-[color:var(--brand)]">
      <span className="h-px w-8 bg-[color:var(--brand)]" />
      {children}
      <span className="h-px w-8 bg-[color:var(--brand)]" />
    </div>
  );
}
