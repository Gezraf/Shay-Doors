import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { createTimeline, stagger } from "animejs";
import { ArrowLeft, ChevronDown, RotateCcw } from "lucide-react";
import { BlurText } from "@/components/reactbits/BlurText";
import { CountUp } from "@/components/reactbits/CountUp";
import { GlassSurface } from "@/components/reactbits/GlassSurface";
import { LightRays } from "@/components/reactbits/LightRays";
import { Magnet } from "@/components/reactbits/Magnet";
import { RotatingText } from "@/components/reactbits/RotatingText";
import { ShinyText } from "@/components/reactbits/ShinyText";
import {
  HERO_AMBIENT_URL,
  HERO_SHOWCASE_DOORS,
  cloudinaryUrl,
} from "@/data/gallery";
import { useMotionEnabled } from "@/hooks/use-motion";

const SPECIALTIES = [
  "דלתות קו אפס",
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
  const motionEnabled = useMotionEnabled();

  const activeDoor = HERO_SHOWCASE_DOORS[activeDoorIdx];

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
      translateY: [18, 0],
      duration: 640,
      delay: stagger(70, { start: 160 }),
    });

    if (leaf) {
      tl.add(
        leaf,
        {
          rotateY: [0, -102],
          duration: 1300,
          ease: "outExpo",
        },
        300,
      );
    }

    return () => {
      tl.pause();
    };
  }, [motionEnabled, replayCount]);

  const handleReplay = () => {
    if (!motionEnabled) return;
    setReplayCount((c) => c + 1);
  };

  return (
    <section
      id="top"
      ref={heroRef}
      className="hero-shell relative isolate flex flex-col justify-center overflow-hidden pt-24 pb-8 text-white sm:pt-26 sm:pb-10 lg:min-h-[86dvh] lg:pt-26 lg:pb-8"
    >
      {/* Calm atmospheric backdrop (no cyber grid, no drifting particles) */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <img
          src={HERO_AMBIENT_URL}
          alt=""
          className="hero-ambient-image h-full w-full object-cover object-center"
          loading="eager"
          fetchPriority="high"
        />
        <div className="hero-overlay absolute inset-0" />
        <LightRays intensity={0.45} />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Copy column */}
          <div className="text-center lg:col-span-7 lg:text-right">
            <div
              data-hero-enter
              data-anim-reveal
              className="text-sm font-medium text-slate-300 sm:text-base"
            >
              <RotatingText
                texts={SPECIALTIES}
                className="font-semibold text-sky-300"
              />
            </div>

            <h1 className="mt-3 font-display text-[2.5rem] leading-[1.04] font-extrabold tracking-[-0.025em] text-white sm:mt-4 sm:text-5xl lg:text-[4.3rem] xl:text-[5rem]">
              <BlurText text="פותחים דלת" immediate delay={80} />{" "}
              <span className="inline-block">
                <ShinyText>לאיכות</ShinyText>
              </span>
            </h1>

            <p
              data-hero-enter
              data-anim-reveal
              className="mx-auto mt-4 max-w-[33rem] text-[0.95rem] leading-7 text-slate-300/88 sm:mt-5 sm:text-lg sm:leading-8 lg:mx-0"
            >
              ייצור והתקנה אישית של דלתות קו אפס, חיפויי אלומיניום, פורצלן וזכוכית. כל דלת מותאמת במדויק לבית ולסגנון שלכם.
            </p>

            {/* Primary & Secondary CTAs (clean sapphire, no spinning StarBorder) */}
            <div
              data-hero-enter
              data-anim-reveal
              className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:mt-8 sm:flex-row sm:items-center sm:gap-4 lg:justify-start"
            >
              <div className="w-full sm:w-auto">
                <Magnet strength={5} className="w-full justify-center sm:w-auto">
                  <Link
                    to="/contact"
                    className="press btn-brand inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-xl px-7 py-3 text-base font-bold tracking-wide sm:min-h-13 sm:w-auto sm:px-8 sm:py-3.5"
                  >
                    לקבלת הצעת מחיר
                    <ArrowLeft className="h-4 w-4" />
                  </Link>
                </Magnet>
              </div>

              <Link
                to="/gallery"
                className="press group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-7 py-3 text-base font-semibold text-white/90 backdrop-blur-md transition hover:border-white/35 hover:bg-white/[0.08] hover:text-white sm:min-h-13 sm:py-3.5"
              >
                לגלריית העבודות
                <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
              </Link>
            </div>

            {/* 3-cell frosted GlassSurface stats strip */}
            <GlassSurface
              data-hero-enter
              data-anim-reveal
              className="mx-auto mt-7 max-w-xl rounded-2xl py-3.5 sm:mt-8 sm:py-4 lg:mx-0"
            >
              <dl className="grid grid-cols-3 divide-x divide-x-reverse divide-white/10">
                <div className="flex flex-col items-center px-2 lg:items-start lg:px-5">
                  <dd className="font-display text-2xl font-bold text-white sm:text-3xl">
                    <CountUp target={20} prefix="+" duration={1200} />
                  </dd>
                  <dt className="mt-0.5 text-xs text-slate-400 sm:text-sm">שנות ניסיון</dt>
                </div>
                <div className="flex flex-col items-center px-2 lg:items-start lg:px-5">
                  <dd className="font-display text-2xl font-bold text-white sm:text-3xl">
                    <CountUp target={5000} prefix="+" comma duration={1500} />
                  </dd>
                  <dt className="mt-0.5 text-xs text-slate-400 sm:text-sm">פרויקטים</dt>
                </div>
                <div className="flex flex-col items-center px-2 lg:items-start lg:px-5">
                  <dd className="font-display text-2xl font-bold text-sky-300 sm:text-3xl">
                    <CountUp target={100} suffix="%" duration={1250} />
                  </dd>
                  <dt className="mt-0.5 text-xs text-slate-400 sm:text-sm">התאמה אישית</dt>
                </div>
              </dl>
            </GlassSurface>
          </div>

          {/* Interactive 3D Architectural Door Showcase */}
          <div
            data-hero-enter
            data-anim-reveal
            className="flex flex-col items-center lg:col-span-5 lg:items-end"
          >
            <div className="w-full max-w-[17.5rem] sm:max-w-[22.5rem]">
              <div className="door-stage-perspective relative aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] border border-white/12 bg-[color:var(--ink)] p-2 shadow-[0_32px_80px_-28px_rgba(0,0,0,0.85)]">
                <div className="relative h-full w-full overflow-hidden rounded-[1.1rem] bg-[#0d1526]">
                  {HERO_SHOWCASE_DOORS.map((door, idx) => {
                    const isActive = idx === activeDoorIdx;
                    return (
                      <img
                        key={door.id}
                        src={cloudinaryUrl(door.url, "f_auto,q_auto,w_900,h_1120,c_fill")}
                        alt={isActive ? door.title : ""}
                        aria-hidden={!isActive}
                        loading="eager"
                        decoding="async"
                        fetchPriority={idx === 0 ? "high" : "low"}
                        className={`absolute inset-0 h-full w-full object-cover ${
                          motionEnabled
                            ? "transition-[opacity,transform] duration-300 ease-out"
                            : ""
                        } ${
                          isActive
                            ? "z-[1] scale-100 opacity-100"
                            : "pointer-events-none z-0 scale-[1.03] opacity-0"
                        }`}
                      />
                    );
                  })}
                  <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-[#060a12]/85 via-transparent to-transparent" />

                  <Link
                    to="/gallery"
                    search={{ cat: activeDoor.category }}
                    className="group absolute inset-x-3 bottom-3 z-10 flex items-center justify-between gap-3 rounded-xl border border-white/12 bg-[#060a12]/72 px-4 py-3 text-right backdrop-blur-md transition hover:border-sky-400/45"
                  >
                    <div className="min-w-0">
                      <div className="truncate font-display text-sm font-bold text-white sm:text-base">
                        {activeDoor.title}
                      </div>
                      <div className="mt-0.5 truncate text-[11px] text-slate-300/85 sm:text-xs">
                        {activeDoor.spec}
                      </div>
                    </div>
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white/10 text-white transition-transform group-hover:-translate-x-0.5">
                      <ArrowLeft className="h-4 w-4" />
                    </span>
                  </Link>

                  {/* 3D Animated Door Leaf (swings open on load via anime.js) */}
                  <div
                    ref={doorLeafRef}
                    aria-hidden
                    className="door-leaf-3d pointer-events-none absolute inset-0 z-20 rounded-[1.1rem] border border-white/12"
                    style={{
                      background:
                        "linear-gradient(155deg, #162238 0%, #0b1220 55%, #070d18 100%)",
                      boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.06)",
                    }}
                  >
                    <div className="absolute inset-5 rounded-lg border border-white/8" />
                    <div className="absolute top-1/2 left-6 h-28 w-1.5 -translate-y-1/2 rounded-full bg-gradient-to-b from-slate-200/80 via-sky-300/60 to-slate-200/80" />
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 opacity-55">
                      <img
                        src="/logo.svg"
                        alt=""
                        width={56}
                        height={56}
                        className="h-14 w-14 rounded-xl object-contain ring-1 ring-white/15"
                      />
                      <span className="font-display text-sm font-semibold tracking-wide text-slate-200/85">
                        שי דלתות יוקרה
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Clean door selector pills + replay */}
              <div className="mt-3.5 flex items-center justify-between gap-2">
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
                            ? "border-sky-400/55 bg-sky-500/20 text-white"
                            : "border-white/10 bg-white/[0.04] text-slate-400 hover:border-white/25 hover:text-white"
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
                    className="press grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/12 bg-white/[0.04] text-slate-300 transition hover:border-white/30 hover:text-white"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle scroll chevron */}
      <a
        href="#collections"
        aria-label="גללו למטה לקולקציות"
        className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 flex-col items-center lg:flex"
      >
        <ChevronDown className="scroll-indicator h-5 w-5 text-slate-400/60" />
      </a>
    </section>
  );
}
