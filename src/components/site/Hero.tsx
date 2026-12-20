import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { animate, createTimeline, stagger } from "animejs";
import { ArrowLeft, ChevronDown, Phone, RotateCcw } from "lucide-react";
import { AmbientParticles } from "@/components/reactbits/AmbientParticles";
import { BlurText } from "@/components/reactbits/BlurText";
import { CountUp } from "@/components/reactbits/CountUp";
import { LightRays } from "@/components/reactbits/LightRays";
import { Magnet } from "@/components/reactbits/Magnet";
import { RotatingText } from "@/components/reactbits/RotatingText";
import { ShinyText } from "@/components/reactbits/ShinyText";
import { StarBorder } from "@/components/reactbits/StarBorder";
import {
  HERO_AMBIENT_URL,
  HERO_SHOWCASE_DOORS,
  cloudinaryUrl,
} from "@/data/gallery";
import { useMotionEnabled } from "@/hooks/use-motion";
import { FlushDoorIcon } from "./DoorIcons";

const SPECIALTIES = [
  "דלתות קו־אפס",
  "חיפויי אלומיניום",
  "גרניט פורצלן",
  "זכוכית אדריכלית",
  "דלתות כניסה",
];

export function Hero() {
  const [activeDoorIdx, setActiveDoorIdx] = useState(0);
  const [replayCount, setReplayCount] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  const doorLeafRef = useRef<HTMLDivElement>(null);
  const doorPhotoRef = useRef<HTMLImageElement>(null);
  const motionEnabled = useMotionEnabled();

  const activeDoor = HERO_SHOWCASE_DOORS[activeDoorIdx];

  // Choreographed Hero entry timeline + 3D architectural door reveal
  useEffect(() => {
    const root = heroRef.current;
    const leaf = doorLeafRef.current;
    if (!root) return;

    const fadeEls = root.querySelectorAll<HTMLElement>("[data-hero-enter]");

    if (!motionEnabled) {
      fadeEls.forEach((el) => {
        el.style.opacity = "1";
        el.style.transform = "none";
      });
      if (leaf) leaf.style.transform = "rotateY(-102deg)";
      return;
    }

    const tl = createTimeline({
      defaults: { ease: "outExpo" },
    });

    tl.add(fadeEls, {
      opacity: [0, 1],
      translateY: [20, 0],
      duration: 680,
      delay: stagger(75, { start: 180 }),
    });

    if (leaf) {
      tl.add(
        leaf,
        {
          rotateY: [0, -102],
          duration: 1350,
          ease: "outExpo",
        },
        320,
      );
    }

    return () => {
      tl.pause();
    };
  }, [motionEnabled, replayCount]);

  // Smooth cross-reveal when switching featured doors
  useEffect(() => {
    const img = doorPhotoRef.current;
    if (!img || !motionEnabled) return;
    const anim = animate(img, {
      opacity: [0.35, 1],
      scale: [1.05, 1],
      duration: 480,
      ease: "outCubic",
    });
    return () => {
      anim.pause();
    };
  }, [activeDoorIdx, motionEnabled]);

  const handleReplay = () => {
    if (!motionEnabled) return;
    setReplayCount((c) => c + 1);
  };

  return (
    <section
      id="top"
      ref={heroRef}
      className="hero-shell relative isolate flex flex-col justify-center overflow-hidden pt-24 pb-8 text-white sm:pt-28 sm:pb-12 lg:min-h-[90dvh] lg:pt-28 lg:pb-10"
    >
      {/* Background atmospheric layers */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <img
          src={HERO_AMBIENT_URL}
          alt=""
          className="hero-ambient-image h-full w-full object-cover object-center"
          loading="eager"
          fetchPriority="high"
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="hero-grid absolute inset-0 opacity-45" />
        <LightRays intensity={0.9} />
        <AmbientParticles count={38} />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Copy column (RTL right side) */}
          <div className="text-center lg:col-span-7 lg:text-right">
            <div
              data-hero-enter
              data-anim-reveal
              className="inline-flex items-center gap-3 text-sm font-medium text-sky-200/90 sm:text-base"
            >
              <span aria-hidden className="h-px w-8 bg-sky-400/70" />
              <span>מתמחים ב־</span>
              <RotatingText
                texts={SPECIALTIES}
                className="font-semibold text-white"
              />
            </div>

            <h1 className="mt-4 font-display text-[2.5rem] leading-[1.03] font-extrabold tracking-[-0.025em] text-white sm:mt-5 sm:text-5xl lg:text-[4.3rem] xl:text-[5rem]">
              <BlurText text="פותחים דלת" immediate delay={80} />{" "}
              <span className="inline-block">
                <ShinyText>לאיכות.</ShinyText>
              </span>
            </h1>

            <p
              data-hero-enter
              data-anim-reveal
              className="mx-auto mt-4 max-w-[34rem] text-[0.95rem] leading-7 text-slate-300/88 sm:mt-5 sm:text-lg sm:leading-8 lg:mx-0"
            >
              מומחה בייצור והתקנה של דלתות קו־אפס, חיפויי אלומיניום, פורצלן וזכוכית.
              כל דלת היא יצירת אומנות המותאמת אישית לבית ולסגנון שלכם.
            </p>

            {/* Primary & Secondary CTAs */}
            <div
              data-hero-enter
              data-anim-reveal
              className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:mt-8 sm:flex-row sm:items-center sm:gap-4 lg:justify-start"
            >
              <div className="w-full sm:w-auto">
                <Magnet strength={6} className="w-full justify-center sm:w-auto">
                  <StarBorder className="w-full sm:w-auto">
                    <Link
                      to="/contact"
                      className="press btn-brand inline-flex min-h-12 w-full items-center justify-center gap-2.5 px-7 py-3 text-base font-bold tracking-wide sm:min-h-13 sm:w-auto sm:px-8 sm:py-3.5"
                    >
                      לקבלת הצעת מחיר
                      <ArrowLeft className="h-4 w-4" />
                    </Link>
                  </StarBorder>
                </Magnet>
              </div>

              <Link
                to="/gallery"
                className="press group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-7 py-3 text-base font-semibold text-white/90 backdrop-blur-md transition hover:border-sky-400/45 hover:bg-white/10 hover:text-white sm:min-h-13 sm:py-3.5"
              >
                לגלריית העבודות
                <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
              </Link>
            </div>

            {/* 3-cell architectural stats bar */}
            <dl
              data-hero-enter
              data-anim-reveal
              className="mx-auto mt-7 grid max-w-xl grid-cols-3 divide-x divide-x-reverse divide-white/10 rounded-2xl border border-white/10 bg-[color:var(--ink)]/65 py-3.5 backdrop-blur-md sm:mt-8 sm:py-4 lg:mx-0"
            >
              <div className="flex flex-col items-center px-2 lg:items-start lg:px-5">
                <dd className="font-display text-2xl font-bold text-[color:var(--brand-soft)] sm:text-3xl">
                  <CountUp target={20} prefix="+" duration={1200} />
                </dd>
                <dt className="mt-1 text-xs text-slate-400 sm:text-sm">שנות ניסיון</dt>
              </div>
              <div className="flex flex-col items-center px-2 lg:items-start lg:px-5">
                <dd className="font-display text-2xl font-bold text-white sm:text-3xl">
                  <CountUp target={5000} prefix="+" comma duration={1500} />
                </dd>
                <dt className="mt-1 text-xs text-slate-400 sm:text-sm">פרויקטים</dt>
              </div>
              <div className="flex flex-col items-center px-2 lg:items-start lg:px-5">
                <dd className="font-display text-2xl font-bold text-[color:var(--brand-soft)] sm:text-3xl">
                  <CountUp target={100} suffix="%" duration={1250} />
                </dd>
                <dt className="mt-1 text-xs text-slate-400 sm:text-sm">התאמה אישית</dt>
              </div>
            </dl>
          </div>

          {/* Interactive 3D Architectural Flush-Door Showcase (RTL left side) */}
          <div
            data-hero-enter
            data-anim-reveal
            className="flex flex-col items-center lg:col-span-5 lg:items-end"
          >
            <div className="w-full max-w-[17.5rem] sm:max-w-[22.5rem]">
              {/* Technical precision top label — NO dots, NO English */}
              <div className="mb-3 flex items-center justify-between px-1 text-xs font-medium text-slate-400">
                <span className="inline-flex items-center gap-2">
                  <FlushDoorIcon className="h-4 w-4 text-sky-300" />
                  מבחר דגמים · לחצו להחלפה
                </span>
                <span className="text-sky-300/80">קו־אפס מדויק</span>
              </div>

              {/* 3D Door Frame */}
              <div className="door-stage-perspective relative aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] border border-white/15 bg-[color:var(--ink)] p-2.5 shadow-[0_36px_90px_-30px_rgba(0,0,0,0.9),0_0_50px_-20px_rgba(37,99,235,0.45)]">
                {/* Interior revealed real door photo */}
                <div className="relative h-full w-full overflow-hidden rounded-[1.05rem] bg-[#0d1526]">
                  <img
                    ref={doorPhotoRef}
                    src={cloudinaryUrl(activeDoor.url, "f_auto,q_auto,w_900,h_1120,c_fill")}
                    alt={activeDoor.title}
                    className="h-full w-full object-cover"
                    loading="eager"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060a12]/90 via-transparent to-[#060a12]/15" />

                  {/* Floating caption inside frame */}
                  <Link
                    to="/gallery"
                    search={{ cat: activeDoor.category }}
                    className="group absolute inset-x-3 bottom-3 z-10 flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-[#060a12]/72 px-4 py-3 text-right backdrop-blur-md transition hover:border-sky-400/50"
                  >
                    <div className="min-w-0">
                      <div className="truncate font-display text-sm font-bold text-white sm:text-base">
                        {activeDoor.title}
                      </div>
                      <div className="mt-0.5 truncate text-[11px] text-sky-200/80 sm:text-xs">
                        {activeDoor.spec}
                      </div>
                    </div>
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-sky-500/20 text-sky-300 transition-transform group-hover:-translate-x-0.5">
                      <ArrowLeft className="h-4 w-4" />
                    </span>
                  </Link>

                  {/* 3D Animated Flush Door Leaf (swings open on load via anime.js) */}
                  <div
                    ref={doorLeafRef}
                    aria-hidden
                    className="door-leaf-3d pointer-events-none absolute inset-0 z-20 rounded-[1.05rem] border border-sky-400/25"
                    style={{
                      background:
                        "linear-gradient(155deg, #162238 0%, #0b1220 55%, #070d18 100%)",
                      boxShadow: "inset 0 0 0 1px rgba(125,211,252,0.12)",
                    }}
                  >
                    {/* Minimalist architectural recess lines */}
                    <div className="absolute inset-5 rounded-lg border border-white/8" />
                    <div className="absolute top-1/2 left-6 h-28 w-1.5 -translate-y-1/2 rounded-full bg-gradient-to-b from-sky-300/80 via-blue-400/60 to-sky-300/80 shadow-[0_0_16px_rgba(56,189,248,0.5)]" />
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 opacity-55">
                      <img
                        src="/logo.svg"
                        alt=""
                        width={56}
                        height={56}
                        className="h-14 w-14 rounded-xl object-contain ring-1 ring-white/15"
                      />
                      <span className="font-display text-sm font-semibold tracking-wide text-sky-100/80">
                        שי דלתות יוקרה
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Interactive door selector pills + replay button */}
              <div className="mt-4 flex items-center justify-between gap-2">
                <div
                  role="tablist"
                  aria-label="בחירת דגם דלת לתצוגה"
                  className="flex flex-1 flex-wrap items-center gap-1.5"
                >
                  {HERO_SHOWCASE_DOORS.map((door, idx) => {
                    const selected = idx === activeDoorIdx;
                    return (
                      <button
                        key={door.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveDoorIdx(idx)}
                        className={`press rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                          selected
                            ? "border-sky-400/60 bg-sky-500/20 text-white shadow-[0_0_16px_-4px_rgba(56,189,248,0.5)]"
                            : "border-white/10 bg-white/5 text-slate-400 hover:border-white/25 hover:text-white"
                        }`}
                      >
                        {door.title.split(" ")[0]}
                      </button>
                    );
                  })}
                </div>
                {motionEnabled && (
                  <button
                    type="button"
                    onClick={handleReplay}
                    title="הפעל שוב פתיחת דלת"
                    aria-label="הפעל שוב אנימציית פתיחת דלת"
                    className="press grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/12 bg-white/5 text-slate-300 transition hover:border-sky-400/45 hover:text-white"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom frosted contact strip */}
        <div
          data-hero-enter
          data-anim-reveal
          className="mt-7 sm:mt-9"
        >
          <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-white/10 bg-[color:var(--ink)]/55 px-5 py-3.5 text-center text-sm text-slate-300/80 backdrop-blur-md sm:flex-row sm:flex-wrap sm:gap-7">
            <a
              href="tel:+972525085086"
              className="inline-flex items-center gap-2 font-semibold text-white transition hover:text-[color:var(--brand-soft)]"
            >
              <Phone className="h-4 w-4 text-[color:var(--brand-cyan)]" />
              <span dir="ltr">052-508-5086</span>
            </a>
            <span className="hidden text-white/15 sm:inline">·</span>
            <span>א׳–ה׳ 07:30–19:00 &nbsp;·&nbsp; ו׳ 07:30–12:00</span>
            <span className="hidden text-white/15 sm:inline">·</span>
            <span>מדידה והתקנה בכל הארץ</span>
          </div>
        </div>
      </div>

      {/* Subtle scroll chevron */}
      <a
        href="#collections"
        aria-label="גללו למטה לקולקציות"
        className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 flex-col items-center lg:flex"
      >
        <ChevronDown className="scroll-indicator h-5 w-5 text-sky-300/50" />
      </a>
    </section>
  );
}
