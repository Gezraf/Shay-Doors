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
    desc: "על כל דלת ועל כל עבודת התקנה.",
  },
  {
    icon: Gem,
    title: "חומרים פרימיום",
    desc: "אלומיניום, פורצלן וזכוכית מהמובילים בעולם.",
  },
  {
    icon: Handshake,
    title: "שירות אישי",
    desc: "ישירות משי, מהמדידה ועד אחרי ההתקנה.",
  },
  {
    icon: Ruler,
    title: "דיוק בהתקנה",
    desc: "מדידות מדויקות, גימור נקי ועבודה ללא פשרות.",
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
      translateY: [22, 0],
      duration: 650,
      delay: stagger(80),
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
      className="relative scroll-mt-24 overflow-hidden bg-white py-12 sm:py-16 lg:py-20"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -right-32 h-[420px] w-[420px] rounded-full bg-sky-200/35 blur-[90px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-9 lg:grid-cols-12 lg:gap-12">
          {/* Pristine Door Photo (RTL right side) */}
          <div data-about-reveal data-anim-reveal className="relative lg:col-span-5">
            <TiltedCard className="mx-auto max-w-md overflow-hidden rounded-[2rem] shadow-luxe lg:max-w-none" maxTilt={5}>
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] ring-1 ring-slate-200 lg:aspect-[4/5]">
                <img
                  src={ABOUT_FEATURE_URL}
                  alt="דלת קו־אפס בציפוי פורצלן בגימור אדריכלי מבית שי דלתות יוקרה"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060a12]/35 via-transparent to-transparent" />
              </div>
            </TiltedCard>

            {/* Unified +20 years badge */}
            <div className="relative z-10 mx-auto -mt-7 w-[88%] max-w-[16rem] rounded-2xl border border-[color:var(--brand)]/20 bg-white p-4 shadow-luxe sm:p-5 lg:absolute lg:-bottom-6 lg:-left-6 lg:mt-0 lg:w-auto">
              <div className="font-display text-3xl font-extrabold tabular-nums tracking-tight text-brand-gradient-light sm:text-4xl">
                +20
              </div>
              <div className="mt-1 max-w-[12rem] text-sm leading-6 text-slate-600">
                שנות ניסיון בעיצוב, ייצור והתקנה של דלתות יוקרה.
              </div>
            </div>
          </div>

          {/* Copy & benefits (RTL left side) */}
          <div className="lg:col-span-7 lg:pr-6">
            <div data-about-reveal data-anim-reveal className="mb-5 h-[3px] w-12 rounded-full bg-[color:var(--brand)]" />
            <h2
              data-about-reveal
              data-anim-reveal
              className="font-display text-3xl leading-[1.08] font-bold text-[color:var(--ink)] sm:text-5xl lg:text-[3.3rem]"
            >
              <BlurText text="עבודת אומנות" />{" "}
              <span className="text-brand-gradient-light">בכל דלת.</span>
            </h2>

            <p
              data-about-reveal
              data-anim-reveal
              className="mt-6 max-w-[60ch] text-base leading-8 text-slate-600 sm:text-[1.05rem]"
            >
              כל פרויקט מתחיל בשיחה ומסתיים בתוצאה שמדברת בעד עצמה. אני לא מוכר דלתות — אני בונה
              אותן אחת אחת, ממדידה ועד גימור, עם אחריות מלאה ועין של אומן.
            </p>

            <dl className="mt-7 grid gap-3.5 sm:grid-cols-2 sm:gap-4">
              {BENEFITS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    data-about-reveal
                    data-anim-reveal
                    className="flex items-start gap-3.5 rounded-2xl border border-slate-200/80 bg-[color:var(--surface)] p-4 transition hover:border-[color:var(--brand)]/35 hover:bg-white hover:shadow-soft"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[color:var(--brand)]/10 text-[color:var(--brand)]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <dt className="font-display text-base font-bold text-[color:var(--ink)]">
                        {item.title}
                      </dt>
                      <dd className="mt-1 text-sm leading-6 text-slate-600">
                        {item.desc}
                      </dd>
                    </div>
                  </div>
                );
              })}
            </dl>
          </div>
        </div>

        {/* Architects & Designers callout banner */}
        <div
          data-about-reveal
          data-anim-reveal
          className="mt-12 flex flex-col items-start justify-between gap-5 rounded-3xl border border-sky-400/25 bg-gradient-to-l from-[color:var(--ink)] via-[#0f1c33] to-[#0a2342] p-5 text-white shadow-luxe sm:p-8 lg:mt-14 lg:flex-row lg:items-center"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/15 px-3 py-1 text-xs font-semibold text-sky-200">
              לאדריכלים ומעצבי פנים
            </span>
            <h3 className="mt-4 font-display text-2xl font-bold sm:text-3xl">
              מתכננים בית חדש? בואו נתאם מפרט קו־אפס כבר בשלב השלד.
            </h3>
            <p className="mt-2.5 text-sm leading-7 text-slate-300/85 sm:text-base">
              ליווי צמוד מהמפרט וההכנות לטיח ועד להתקנה ולמסירה ללקוח.
            </p>
          </div>
          <a
            href={`https://wa.me/972525085086?text=${encodeURIComponent(
              "שלום שי, אני אדריכל/ית / מעצב/ת פנים ואשמח לתאם מפרט קו־אפס לפרויקט.",
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="press btn-brand inline-flex min-h-12 shrink-0 items-center justify-center gap-2.5 rounded-xl px-7 py-3.5 text-sm font-bold sm:text-base"
          >
            <WhatsAppIcon className="h-5 w-5" />
            תיאום ישיר מול שי
            <ArrowLeft className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
