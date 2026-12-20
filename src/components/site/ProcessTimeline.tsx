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
    desc: "שי מגיע אישית למדידה עד המילימטר ותיאום קו־אפס.",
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
  const inView = useInViewOnce(sectionRef, "0px 0px -70px 0px", 0.12);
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
        duration: 900,
        ease: "inOutQuad",
      });
    }

    tl.add(
      cards,
      {
        opacity: [0, 1],
        translateY: [24, 0],
        duration: 620,
        delay: stagger(105),
      },
      120,
    );

    return () => {
      tl.pause();
    };
  }, [inView, motionEnabled]);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="ink-section relative scroll-mt-24 overflow-hidden py-12 text-white sm:py-16 lg:py-20"
    >
      <div aria-hidden className="hero-grid pointer-events-none absolute inset-0 opacity-25" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto mb-5 h-[3px] w-12 rounded-full bg-[color:var(--brand-cyan)]" />
          <h2 className="font-display text-3xl leading-[1.08] font-bold sm:text-5xl lg:text-[3.3rem]">
            <BlurText text="איך זה עובד" />{" "}
            <span className="text-brand-gradient">בארבעה שלבים.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-slate-300/80 sm:text-lg">
            תהליך ברור, מסודר ושקוף — מהשיחה הראשונה ועד הרגע שהדלת נסגרת בשקט מוחלט.
          </p>
        </div>

        {/* Connected horizontal timeline (desktop) / compact rows (mobile) */}
        <div className="relative mt-9 sm:mt-12">
          {/* Animated connecting rail on desktop */}
          <div
            aria-hidden
            className="pointer-events-none absolute top-[2.6rem] right-10 left-10 hidden h-[2px] bg-white/10 lg:block"
          >
            <div
              ref={railRef}
              className="h-full w-full origin-right bg-gradient-to-l from-[#3b82f6] via-[#38bdf8] to-[#bae6fd]"
              style={{ transform: motionEnabled ? "scaleX(0)" : "scaleX(1)" }}
            />
          </div>

          <div className="grid gap-3.5 sm:gap-5 md:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <SpotlightCard
                  key={step.num}
                  variant="dark"
                  data-step-card
                  data-anim-reveal
                  className="group relative rounded-2xl p-4 sm:rounded-3xl sm:p-6"
                >
                  <span
                    aria-hidden
                    className="pointer-events-none font-display text-4xl leading-none font-black text-sky-400/10 tabular-nums transition-colors group-hover:text-sky-400/20 sm:text-5xl"
                    style={{ position: "absolute", top: "0.9rem", left: "1.1rem" }}
                  >
                    {step.num}
                  </span>

                  <div className="flex items-start gap-4 sm:block">
                    <span className="relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-sky-400/30 bg-sky-500/15 text-[color:var(--brand-cyan)] shadow-[0_0_24px_-8px_rgba(56,189,248,0.6)] sm:h-12 sm:w-12">
                      <Icon className="h-5 w-5" />
                    </span>

                    <div className="min-w-0">
                      <h3 className="font-display text-lg font-bold text-white sm:mt-5 sm:text-xl">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-6 text-slate-300/80 sm:mt-2.5 sm:leading-7">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
