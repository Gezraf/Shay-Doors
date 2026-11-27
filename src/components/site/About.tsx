import { useEffect, useRef } from "react";

const PORTRAIT = "https://res.cloudinary.com/dkgx2zv2g/image/upload/f_auto,q_auto,w_900/v1754534258/WhatsApp_Image_2025-08-06_at_21.49.37_v55bsv.jpg";

const benefits: [string, string][] = [
  ["אחריות מלאה", "על כל דלת ועל כל עבודת התקנה."],
  ["חומרים פרימיום", "אלומיניום, פורצלן וזכוכית מהמובילים בעולם."],
  ["שירות אישי", "ישירות ממני, מהמדידה ועד אחרי ההתקנה."],
  ["דיוק בהתקנה", "מדידות מדויקות, גימור נקי ועבודה ללא פשרות."],
];

export function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const targets = sectionRef.current?.querySelectorAll<HTMLElement>(".about-reveal");
    if (!targets) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="about-shell relative scroll-mt-24 overflow-hidden pt-12 pb-24 sm:pt-20 sm:pb-32"
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden
        className="about-glow pointer-events-none absolute -top-32 -right-32 h-[420px] w-[420px] rounded-full opacity-20"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
          {/* Photo */}
          <div className="relative lg:col-span-5 about-reveal reveal-right">
            <div className="about-photo relative overflow-hidden rounded-[2rem]">
              <img
                src={PORTRAIT}
                alt="שי בעבודת התקנה של דלת באתר לקוח"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/35 via-transparent to-transparent" />
            </div>

            {/* Badge — adjusted for mobile to avoid overflow */}
            <div
              className="absolute -bottom-8 left-1/2 z-10 w-[85%] max-w-[16rem] -translate-x-1/2 rounded-xl bg-white p-5 shadow-luxe ring-1 ring-[color:var(--brand)]/15 sm:-left-6 sm:w-auto sm:translate-x-0"
            >
              <div className="text-3xl font-bold tabular-nums tracking-tight text-[color:var(--brand)]">
                +15
              </div>
              <div className="mt-1 text-sm text-[color:var(--ink)]/65 max-w-[10rem]">
                שנות ניסיון בעיצוב, ייצור והתקנה של דלתות יוקרה.
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="lg:col-span-7 lg:pr-10 about-reveal reveal delay-200 mt-8 sm:mt-0">
            {/* Blue accent line */}
            <div className="mb-6 h-[3px] w-12 rounded-full bg-[color:var(--brand)]" />
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] text-balance leading-[1.08] text-[color:var(--ink)]">
              עבודת אומנות{" "}
              <span className="text-[color:var(--brand)]">בכל דלת.</span>
            </h2>

            <p className="mt-6 max-w-[60ch] text-[0.97rem] leading-8 text-[color:var(--ink)]/68 sm:text-base">
              כל פרויקט מתחיל בשיחה ומסתיים בתוצאה שמדברת בעד עצמה. אני לא מוכר דלתות — אני בונה אותן אחת אחת, ממדידה ועד גימור, עם אחריות מלאה ועין של אומן.
            </p>

            <dl className="mt-10 grid gap-x-10 gap-y-7 sm:grid-cols-2">
              {benefits.map(([title, desc]) => (
                <div key={title} className="border-r-2 border-[color:var(--brand)]/25 pr-4">
                  <dt className="font-semibold text-[color:var(--ink)]">{title}</dt>
                  <dd className="mt-1 text-sm leading-6 text-[color:var(--ink)]/62">{desc}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
