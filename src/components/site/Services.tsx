import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { useEffect, useRef } from "react";

type Service = {
  title: string;
  desc: string;
};

const services: Service[] = [
  {
    title: "דלתות קו־אפס",
    desc: "פרופיל סמוי בקו אפס מושלם, למראה נקי, מדויק ושקט שהופך לחלק טבעי מהחלל. אלומיניום, פורצלן או זכוכית — כל גימור מותאם אישית.",
  },
  {
    title: "חיפויי חזית",
    desc: "חיפויי אלומיניום, פורצלן וזכוכית בעבודת יד. עמידות גבוהה ונראות יוקרתית שמחזיקה לאורך שנים.",
  },
  {
    title: "דלתות כניסה מעוצבות",
    desc: "דלתות כניסה מודרניות ופרובנס. מהמדידה הראשונה ועד להתקנה הסופית — בתפירה אישית מלאה.",
  },
  {
    title: "פרויקטים מיוחדים",
    desc: "דלתות לבתי כנסת, חזיתות מורכבות ופתרונות ייחודיים שדורשים יד אמן ועין חדה לפרטים.",
  },
];

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll<HTMLElement>(".srv-card");
    if (!cards) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    cards.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative scroll-mt-24 bg-gradient-to-b from-[color:var(--surface)] to-white pt-20 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <header className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <div className="mb-6 h-[3px] w-12 rounded-full bg-[color:var(--brand)]" />
              <h2 className="font-display text-4xl leading-[1.05] text-[color:var(--ink)] sm:text-5xl lg:text-[3.4rem]">
                מה שאני{" "}
                <span className="text-[color:var(--brand)]">מציע בשבילכם</span>
              </h2>
              <p className="mt-5 max-w-sm leading-8 text-[color:var(--ink)]/65">
                ארבעה תחומים, אותה גישה: מדידה בבית, ייצור לפי מידה והתקנה שאני מבצע בעצמי.
              </p>
              <Link
                to="/contact"
                className="press mt-8 inline-flex items-center gap-2 border-b-2 border-[color:var(--brand)]/30 pb-1 font-semibold text-[color:var(--brand)] transition-[gap,border-color] duration-300 hover:gap-3 hover:border-[color:var(--brand)]"
              >
                לתיאום מדידה <ArrowLeft className="h-4 w-4" />
              </Link>
            </div>
          </header>

          <ol className="lg:col-span-8">
            {services.map((service, index) => (
              <li
                key={service.title}
                className="srv-card reveal group grid grid-cols-[auto_1fr] gap-x-6 border-t border-[color:var(--border)] py-8 last:border-b sm:gap-x-10 sm:py-10"
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <span
                  aria-hidden
                  className="font-display text-3xl leading-none text-[color:var(--brand)]/35 tabular-nums transition-colors duration-300 group-hover:text-[color:var(--brand)] sm:text-5xl"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-2xl text-[color:var(--ink)] sm:text-[1.9rem]">
                    {service.title}
                  </h3>
                  <p className="mt-3 max-w-[60ch] text-[0.97rem] leading-8 text-[color:var(--ink)]/68 sm:text-base">
                    {service.desc}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-3 text-sm font-semibold tracking-[0.08em] text-[color:var(--brand)] sm:text-base">
      <span className="h-px w-8 bg-[color:var(--brand)]" />
      {children}
      <span className="h-px w-8 bg-[color:var(--brand)]" />
    </div>
  );
}
