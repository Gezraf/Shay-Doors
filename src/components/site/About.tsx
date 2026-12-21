import { useEffect, useRef } from "react";
import { animate, stagger } from "animejs";
import { ArrowLeft, Gem, Handshake, Ruler, ShieldCheck } from "lucide-react";
import { BlurText } from "@/components/reactbits/BlurText";
import { PhotoStack, type PhotoStackItem } from "@/components/reactbits/PhotoStack";
import { useInViewOnce, useMotionEnabled } from "@/hooks/use-motion";
import { WhatsAppIcon } from "./WhatsAppIcon";

const ABOUT_PHOTOS: PhotoStackItem[] = [
  {
    url: "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534259/WhatsApp_Image_2025-08-06_at_21.49.38_lrxcgv.jpg",
    caption: "דלת קו אפס בציפוי פורצלן",
    category: "פורצלן",
  },
  {
    url: "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540882/32_rrdodm.jpg",
    caption: "אלומיניום קו אפס בעיצוב אישי",
    category: "אלומיניום",
  },
  {
    url: "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534605/WhatsApp_Image_2025-08-06_at_22.12.35_lqvlmp.jpg",
    caption: "דלת קו אפס מזכוכית מחוסמת",
    category: "זכוכית",
  },
  {
    url: "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754533669/WhatsApp_Image_2025-08-06_at_22.35.22_1_wwkiqf.jpg",
    caption: "דלת כניסה מודרנית בהתאמה אישית",
    category: "כניסה",
  },
];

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
      translateY: [18, 0],
      duration: 540,
      delay: stagger(65),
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
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Interactive React Bits PhotoStack (no floating corner badge over image!) */}
          <div data-about-reveal data-anim-reveal className="lg:col-span-5">
            <PhotoStack items={ABOUT_PHOTOS} />
          </div>

          {/* Copy & compact 2x2 benefits */}
          <div className="lg:col-span-7 lg:pr-4">
            <p
              data-about-reveal
              data-anim-reveal
              className="text-xs font-semibold tracking-wide text-[color:var(--brand)] sm:text-sm"
            >
              למעלה מ־20 שנות ניסיון
            </p>
            <h2
              data-about-reveal
              data-anim-reveal
              className="mt-1.5 font-display text-3xl leading-[1.08] font-bold text-[color:var(--ink)] sm:text-4xl lg:text-[2.8rem]"
            >
              <BlurText text="עבודת אומנות בכל דלת" />
            </h2>

            <p
              data-about-reveal
              data-anim-reveal
              className="mt-3.5 max-w-[56ch] text-sm leading-7 text-slate-600 sm:text-base sm:leading-8"
            >
              כל דלת נבנית אצלי אחת אחת, מהמדידה הראשונה בבית ועד ההתקנה והגימור, עם אחריות מלאה ושירות אישי ישירות ממני.
            </p>

            <dl className="mt-6 grid grid-cols-2 gap-2.5 sm:gap-3.5">
              {BENEFITS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    data-about-reveal
                    data-anim-reveal
                    className="flex flex-col gap-2 rounded-2xl border border-slate-200/80 bg-[color:var(--surface)] p-3 transition hover:border-[color:var(--brand)]/35 hover:bg-white sm:flex-row sm:items-start sm:gap-3.5 sm:p-4"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white text-[color:var(--brand)] ring-1 ring-slate-200/80">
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
              className="mt-6 flex flex-col items-start justify-between gap-3 rounded-2xl bg-[color:var(--ink)] px-4 py-3.5 text-white sm:flex-row sm:items-center sm:px-5"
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
