import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Phone, ChevronDown, ArrowLeft } from "lucide-react";

const HERO_AMBIENT =
  "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1778512392/27_idzzop.png";
const HERO_BG =
  "https://res.cloudinary.com/dkgx2zv2g/image/upload/f_auto,q_auto,w_1800/v1754540553/52_otpzld.jpg";

export function Hero() {
  return (
    <section
      id="top"
      className="hero-shell relative isolate overflow-hidden pt-24 pb-16 sm:pt-30 sm:pb-24 lg:py-36 lg:min-h-[100dvh] lg:flex lg:flex-col lg:justify-center"
    >
      <div className="absolute inset-0 -z-10">
        <img
          src={HERO_AMBIENT}
          alt=""
          className="hero-ambient-image h-full w-full object-cover object-center"
          loading="eager"
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="hero-vignette absolute inset-0" />
        <div className="hero-glow absolute inset-0" />
        <div className="hero-grid absolute inset-0 opacity-20" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          {/* Text column */}
          <div className="order-1 text-center text-white lg:order-1 lg:col-span-7 lg:row-start-1 lg:text-right">

            <h1 className="mt-2 font-display text-[2.9rem] leading-[1.02] font-bold tracking-[-0.02em] text-balance text-white sm:text-6xl lg:text-7xl xl:text-[5.4rem]">
              פותחים דלת{" "}
              <span className="text-[color:var(--brand-soft)]">לאיכות.</span>
            </h1>

            <p className="mx-auto mt-6 max-w-[34rem] text-base leading-8 text-white/72 sm:text-lg lg:mx-0">
              מומחה בייצור והתקנה של דלתות קו-אפס, חיפויי אלומיניום, פורצלן וזכוכית.
              כל דלת היא יצירת אומנות המותאמת אישית לבית ולסגנון שלכם.
            </p>

            <div className="mt-9 flex flex-col items-center gap-5 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-8 lg:justify-start">
              <Link
                to="/contact"
                className="press inline-flex min-h-13 items-center justify-center gap-2.5 rounded-xl btn-brand px-8 py-4 text-base font-bold tracking-wide"
              >
                לקבלת הצעת מחיר
              </Link>
              <Link
                to="/gallery"
                className="group inline-flex min-h-11 items-center gap-2 text-base font-semibold text-white/85 transition-colors hover:text-white"
              >
                לגלריית העבודות
                <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Door animation column */}
          <div className="order-2 flex justify-center lg:order-2 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-2 lg:self-end lg:justify-end">
            <div className="door-hero-container w-full max-w-[13.5rem] sm:max-w-[24.75rem]">
              <div className="door-hero-frame">
                <div className="door-hero-reveal" style={{ backgroundImage: `url(${HERO_BG})` }} />
                <div className="door-hero-caption rounded-2xl px-4 py-3 text-right shadow-soft">
                  <div className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-white/55" lang="en">
                    Shay Luxury Doors
                  </div>
                  <div className="mt-1 text-sm font-semibold sm:text-base">
                    גימור מדויק, התקנה נקייה ונוכחות שמרגישים כבר בכניסה.
                  </div>
                </div>
                <div className="door-hero-left">
                  <div className="door-hero-handle-left" />
                  <div className="door-hero-panel" />
                </div>
                <div className="door-hero-right">
                  <div className="door-hero-handle-right" />
                  <div className="door-hero-panel" />
                </div>
              </div>
            </div>
          </div>

          {/* Stats row */}
          <div className="order-3 mx-auto w-full max-w-md lg:order-3 lg:col-span-7 lg:col-start-1 lg:row-start-2 lg:mx-0">
            <dl className="flex justify-center gap-12 border-t border-white/12 pt-6 sm:gap-16 lg:justify-start">
              <StatItem number="+20" label="שנות ניסיון" />
              <StatItem number="+5,000" label="פרויקטים שהותקנו" />
            </dl>
          </div>
        </div>
      </div>

      {/* Contact bar */}
      <div className="relative mt-12 sm:mt-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="hero-card flex flex-col items-center justify-center gap-3 rounded-2xl px-5 py-4 text-center text-sm text-white/65 sm:flex-row sm:flex-wrap sm:gap-8 sm:px-6">
            <a href="tel:+972525085086" className="inline-flex items-center gap-2 transition hover:text-white font-medium">
              <Phone className="h-4 w-4 text-[color:var(--brand-soft)]" />
              052-508-5086
            </a>
            <span className="hidden text-white/18 sm:inline">·</span>
            <span>א׳–ה׳ 07:30–19:00 &nbsp;·&nbsp; ו׳ 07:30–12:00</span>
            <span className="hidden text-white/18 sm:inline">·</span>
            <span>שירות בכל הארץ</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-1">
        <ChevronDown className="scroll-indicator h-5 w-5 text-white/35" />
      </div>
    </section>
  );
}

function StatItem({ number, label }: { number: string; label: string }) {
  return (
    <div className="flex flex-col-reverse items-center text-center lg:items-start lg:text-right">
      <dt className="mt-1 text-sm text-white/55">{label}</dt>
      <dd className="text-3xl font-semibold tabular-nums tracking-tight text-white sm:text-4xl">
        <CountUp value={number} />
      </dd>
    </div>
  );
}

function CountUp({ value, duration = 1400 }: { value: string; duration?: number }) {
  const match = value.match(/^([^\d-]*)([\d,]+)(.*)$/);
  const prefix = match?.[1] ?? "";
  const numericStr = match?.[2] ?? "0";
  const suffix = match?.[3] ?? "";
  const target = parseInt(numericStr.replace(/,/g, ""), 10) || 0;
  const hasComma = numericStr.includes(",");

  const [display, setDisplay] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(target * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);

  const formatted = hasComma ? display.toLocaleString("en-US") : String(display);
  return <>{prefix}{formatted}{suffix}</>;
}
