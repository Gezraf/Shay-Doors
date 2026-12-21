import { useEffect, useRef } from "react";
import { createTimeline, stagger } from "animejs";
import { PhoneCall, Ruler, ShieldCheck, Wrench } from "lucide-react";
import { BlurText } from "@/components/reactbits/BlurText";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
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
        translateY: [18, 0],
        duration: 540,
        delay: stagger(90),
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
      className="ink-section relative scroll-mt-24 overflow-hidden py-10 text-white sm:py-14 lg:py-16"
    >
      <div aria-hidden className="hero-grid pointer-events-none absolute inset-0 opacity-25" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto mb-3.5 h-[3px] w-12 rounded-full bg-[color:var(--brand-cyan)]" />
          <h2 className="font-display text-3xl leading-[1.08] font-bold sm:text-4xl lg:text-[2.9rem]">
            <BlurText text="איך זה עובד" />{" "}
            <span className="text-brand-gradient">בארבעה שלבים.</span>
          </h2>
        </div>

        {/* Mobile: single compact divided card */}
        <div className="mt-7 divide-y divide-white/10 rounded-2xl border border-white/10 bg-[color:var(--obsidian)]/65 backdrop-blur-md md:hidden">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                data-step-card
                data-anim-reveal
                className="flex items-center gap-3.5 px-4 py-3.5"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-sky-400/30 bg-sky-500/15 text-[color:var(--brand-cyan)]">
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-[0.98rem] font-bold text-white">
                      {step.title}
                    </h3>
                    <span className="font-display text-xs font-semibold tabular-nums text-sky-300/60">
                      {step.num}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs leading-5 text-slate-300/80">
                    {step.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop & Tablet: connected 4-step horizontal timeline */}
        <div className="relative mt-9 hidden md:block">
          <div
            aria-hidden
            className="pointer-events-none absolute top-[2.5rem] right-10 left-10 hidden h-[2px] bg-white/10 lg:block"
          >
            <div
              ref={railRef}
              className="h-full w-full origin-right bg-gradient-to-l from-[#3b82f6] via-[#38bdf8] to-[#bae6fd]"
              style={{ transform: motionEnabled ? "scaleX(0)" : "scaleX(1)" }}
            />
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <SpotlightCard
                  key={step.num}
                  variant="dark"
                  data-step-card
                  data-anim-reveal
                  className="group relative rounded-2xl p-5"
                >
                  <span
                    aria-hidden
                    className="pointer-events-none font-display text-4xl leading-none font-black text-sky-400/10 tabular-nums transition-colors group-hover:text-sky-400/20"
                    style={{ position: "absolute", top: "0.9rem", left: "1rem" }}
                  >
                    {step.num}
                  </span>

                  <span className="relative z-10 grid h-11 w-11 place-items-center rounded-xl border border-sky-400/30 bg-sky-500/15 text-[color:var(--brand-cyan)]">
                    <Icon className="h-5 w-5" />
                  </span>

                  <h3 className="mt-4 font-display text-lg font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-6 text-slate-300/80">
                    {step.desc}
                  </p>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
