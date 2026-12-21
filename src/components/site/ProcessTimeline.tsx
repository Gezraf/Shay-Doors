import { useEffect, useRef } from "react";
import { createTimeline, stagger } from "animejs";
import { PhoneCall, Ruler, ShieldCheck, Wrench } from "lucide-react";
import { BlurText } from "@/components/reactbits/BlurText";
import { useInViewOnce, useMotionEnabled } from "@/hooks/use-motion";

const STEPS = [
  {
    num: "01",
    title: "שיחת ייעוץ",
    desc: "מבינים את הסגנון והחזית ובוחרים חומר מתאים.",
    icon: PhoneCall,
  },
  {
    num: "02",
    title: "מדידה מדויקת בשטח",
    desc: "שי מגיע אישית למדידה עד המילימטר ותיאום קו אפס.",
    icon: Ruler,
  },
  {
    num: "03",
    title: "ייצור בהתאמה אישית",
    desc: "אלומיניום, פורצלן או זכוכית בתפירה מלאה לפתח.",
    icon: Wrench,
  },
  {
    num: "04",
    title: "התקנה ואחריות מלאה",
    desc: "התקנה אישית של שי, גימור נקי ואחריות מלאה.",
    icon: ShieldCheck,
  },
];

export function ProcessTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const inView = useInViewOnce(sectionRef, "0px 0px -60px 0px", 0.12);
  const motionEnabled = useMotionEnabled();

  useEffect(() => {
    const section = sectionRef.current;
    const rail = railRef.current;
    if (!section) return;
    const cards = section.querySelectorAll<HTMLElement>("[data-step-card]");

    if (!motionEnabled) {
      cards.forEach((c) => {
        c.style.opacity = "1";
        c.style.transform = "none";
      });
      if (rail) rail.style.transform = "scaleX(1)";
      return;
    }

    if (!inView) return;
    const tl = createTimeline({ defaults: { ease: "outExpo" } });

    if (rail) {
      tl.add(rail, {
        scaleX: [0, 1],
        duration: 850,
        ease: "inOutQuad",
      });
    }

    tl.add(
      cards,
      {
        opacity: [0, 1],
        translateY: [16, 0],
        duration: 520,
        delay: stagger(85),
      },
      100,
    );

    return () => {
      tl.pause();
    };
  }, [inView, motionEnabled]);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative scroll-mt-24 overflow-hidden border-t border-slate-200/70 bg-[color:var(--surface)] py-10 text-[color:var(--ink)] sm:py-14 lg:py-16"
    >
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-xl">
          <p className="text-xs font-semibold tracking-wide text-[color:var(--brand)] sm:text-sm">
            תהליך העבודה
          </p>
          <h2 className="mt-1.5 font-display text-3xl leading-[1.08] font-bold text-[color:var(--ink)] sm:text-4xl lg:text-[2.8rem]">
            <BlurText text="איך זה עובד בארבעה שלבים" />
          </h2>
        </div>

        {/* Mobile: single compact divided list */}
        <div className="mt-6 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white md:hidden">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                data-step-card
                data-anim-reveal
                className="flex items-start gap-3.5 px-4 py-3.5"
              >
                <span className="mt-0.5 font-display text-sm font-bold tabular-nums text-[color:var(--brand)]">
                  {step.num}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-[0.98rem] font-bold text-[color:var(--ink)]">
                      {step.title}
                    </h3>
                    <Icon className="h-4 w-4 shrink-0 text-slate-400" />
                  </div>
                  <p className="mt-0.5 text-xs leading-5 text-slate-600">
                    {step.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop & Tablet: open editorial timeline */}
        <div className="relative mt-10 hidden md:block">
          <div
            aria-hidden
            className="pointer-events-none h-px w-full bg-slate-200"
          >
            <div
              ref={railRef}
              className="h-full w-full origin-right bg-gradient-to-l from-[color:var(--brand)] to-sky-400"
              style={{ transform: motionEnabled ? "scaleX(0)" : "scaleX(1)" }}
            />
          </div>

          <div className="mt-7 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  data-step-card
                  data-anim-reveal
                  className="flex flex-col"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm font-bold tabular-nums text-[color:var(--brand)]">
                      {step.num}
                    </span>
                    <Icon className="h-5 w-5 text-slate-400" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-[color:var(--ink)]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
