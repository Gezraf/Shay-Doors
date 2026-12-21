import { useEffect, useRef } from "react";
import { animate, stagger } from "animejs";
import { ArrowLeft, Gem, Handshake, Ruler, ShieldCheck } from "lucide-react";
import { BlurText } from "@/components/reactbits/BlurText";
import { TiltedCard } from "@/components/reactbits/TiltedCard";
import { ABOUT_FEATURE_URL } from "@/data/gallery";
import { useInViewOnce, useMotionEnabled } from "@/hooks/use-motion";
import { WhatsAppIcon } from "./WhatsAppIcon";

const BENEFITS = [
  {
    icon: ShieldCheck,
    title: "אחריות מלאה",
    desc: "על הדלת וההתקנה.",
  },
  {
    icon: Gem,
    title: "חומרים פרימיום",
    desc: "אלומיניום, פורצלן וזכוכית.",
  },
  {
    icon: Handshake,
    title: "שירות אישי",
    desc: "ישירות מול שי.",
  },
  {
    icon: Ruler,
    title: "דיוק בהתקנה",
    desc: "מדידה וגימור נקי.",
  },
];

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInViewOnce(sectionRef, "0px 0px -60px 0px", 0.08);
  const motionEnabled = useMotionEnabled();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const els = section.querySelectorAll<HTMLElement>("[data-about-reveal]");
    if (!els.length) return;

    if (!motionEnabled) {
      els.forEach((e) => {
        e.style.opacity = "1";
        e.style.transform = "none";
      });
      return;
    }

    if (!inView) return;
    const anim = animate(els, {
      opacity: [0, 1],
      translateY: [20, 0],
      duration: 580,
      delay: stagger(70),
      ease: "outExpo",
    });

    return () => {
      anim.pause();
    };
  }, [inView, motionEnabled]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative scroll-mt-24 overflow-hidden bg-white py-10 sm:py-14 lg:py-16"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-28 -right-28 h-[340px] w-[340px] rounded-full bg-sky-200/30 blur-[85px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Pristine Door Photo */}
          <div data-about-reveal data-anim-reveal className="relative lg:col-span-5">
            <TiltedCard
              className="mx-auto max-w-sm overflow-hidden rounded-[1.75rem] shadow-luxe lg:max-w-none"
              maxTilt={5}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.75rem] ring-1 ring-slate-200 lg:aspect-[4/5]">
                <img
                  src={ABOUT_FEATURE_URL}
                  alt="דלת קו אפס בציפוי פורצלן בגימור אדריכלי מבית שי דלתות יוקרה"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060a12]/30 via-transparent to-transparent" />
              </div>
            </TiltedCard>

            {/* Unified +20 years badge */}
            <div className="relative z-10 mx-auto -mt-7 flex w-[90%] max-w-[16rem] items-center gap-3 rounded-2xl border border-[color:var(--brand)]/20 bg-white px-4 py-3 shadow-luxe lg:absolute lg:-bottom-5 lg:-left-5 lg:mt-0 lg:block lg:w-auto lg:p-4">
              <div className="font-display text-3xl leading-none font-extrabold tabular-nums tracking-tight text-brand-gradient-light sm:text-4xl">
                +20
              </div>
              <div className="text-xs leading-5 text-slate-600 lg:mt-1 lg:max-w-[11rem] lg:text-sm">
                שנות ניסיון בדלתות יוקרה.
              </div>
            </div>
          </div>

          {/* Copy & compact 2x2 benefits */}
          <div className="lg:col-span-7 lg:pr-4">
            <div
              data-about-reveal
              data-anim-reveal
              className="mb-3.5 h-[3px] w-12 rounded-full bg-[color:var(--brand)]"
            />
            <h2
              data-about-reveal
              data-anim-reveal
              className="font-display text-3xl leading-[1.08] font-bold text-[color:var(--ink)] sm:text-4xl lg:text-[2.9rem]"
            >
              <BlurText text="עבודת אומנות" />{" "}
              <span className="text-brand-gradient-light">בכל דלת.</span>
            </h2>

            <p
              data-about-reveal
              data-anim-reveal
              className="mt-4 max-w-[58ch] text-sm leading-7 text-slate-600 sm:text-base sm:leading-8"
            >
              אני לא מוכר דלתות — אני בונה אותן אחת אחת, ממדידה ועד גימור, עם אחריות מלאה ועין של אומן.
            </p>

            <dl className="mt-6 grid grid-cols-2 gap-2.5 sm:gap-3.5">
              {BENEFITS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    data-about-reveal
                    data-anim-reveal
                    className="flex flex-col gap-2 rounded-2xl border border-slate-200/80 bg-[color:var(--surface)] p-3 transition hover:border-[color:var(--brand)]/35 hover:bg-white hover:shadow-soft sm:flex-row sm:items-start sm:gap-3.5 sm:p-4"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[color:var(--brand)]/10 text-[color:var(--brand)]">
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                    </span>
                    <div>
                      <dt className="font-display text-sm font-bold text-[color:var(--ink)] sm:text-base">
                        {item.title}
                      </dt>
                      <dd className="mt-0.5 text-xs leading-5 text-slate-600 sm:text-sm">
                        {item.desc}
                      </dd>
                    </div>
                  </div>
                );
              })}
            </dl>

            {/* Slim inline Architects & Designers strip */}
            <div
              data-about-reveal
              data-anim-reveal
              className="mt-6 flex flex-col items-start justify-between gap-3 rounded-2xl border border-sky-400/25 bg-gradient-to-l from-[color:var(--ink)] to-[#0a2342] px-4 py-3.5 text-white sm:flex-row sm:items-center sm:px-5"
            >
              <div className="min-w-0">
                <span className="text-xs font-semibold text-sky-300">
                  לאדריכלים ומעצבי פנים ·{" "}
                </span>
                <span className="text-sm font-medium text-white">
                  מתאמים מפרט קו אפס כבר בשלב השלד.
                </span>
              </div>
              <a
                href={`https://wa.me/972525085086?text=${encodeURIComponent(
                  "שלום שי, אני אדריכל/ית / מעצב/ת פנים ואשמח לתאם מפרט קו אפס לפרויקט.",
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="press btn-brand inline-flex min-h-9 shrink-0 items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold sm:text-sm"
              >
                <WhatsAppIcon className="h-4 w-4" />
                תיאום מול שי
                <ArrowLeft className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
