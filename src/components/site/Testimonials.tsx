import { useEffect, useRef } from "react";

const TESTIMONIALS = [
  {
    quote:
      "פנינו לשי אחרי שראינו עבודה אצל חברים. הוא הגיע, הקשיב, ותוך זמן קצר התקין לנו דלת קו־אפס שכולם עוצרים להסתכל עליה.",
    name: "ענת ויואב",
    where: "וילה · רעננה",
  },
  {
    quote:
      "מקצוען אמיתי. ראינו פרטים שלא ידענו לבקש. הגימור פשוט מדויק, וההתקנה הייתה נקייה ומהירה.",
    name: "ליאור כהן",
    where: "פנטהאוז · תל אביב",
  },
  {
    quote:
      "השקעה שמרגישים בכל פעם שנכנסים הביתה. שירות אישי, חומרים מצוינים, והכי חשוב, עומד במילה שלו.",
    name: "משפחת אסולין",
    where: "בית פרטי · מודיעין",
  },
  {
    quote:
      "ביצענו פרויקט חזית מורכב לבית כנסת בקהילה. שי הציע פתרון יצירתי שאף אחד אחר לא חשב עליו, והתוצאה מרהיבה.",
    name: "הרב דוד",
    where: "בית כנסת · ירושלים",
  },
];

export function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll<HTMLElement>(".testi-card");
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
      id="testimonials"
      ref={sectionRef}
      className="testimonials-shell relative scroll-mt-24 overflow-hidden py-20 text-white sm:py-28 lg:pt-32 lg:pb-36"
    >
      <div aria-hidden className="hero-grid pointer-events-none absolute inset-0 opacity-15" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <header className="max-w-2xl">
          <div className="mb-6 h-[3px] w-12 rounded-full bg-[color:var(--brand-soft)]" />
          <h2 className="font-display text-4xl leading-[1.08] text-balance sm:text-5xl lg:text-[3.4rem]">
            ההמלצות הכי טובות{" "}
            <span className="text-[color:var(--brand-soft)]">
              פותחות דלתות לאחרים.
            </span>
          </h2>
        </header>

        <div className="testimonial-masonry mt-12 sm:mt-16">
          {TESTIMONIALS.map((item, i) => (
            <figure
              key={`${item.name}-${item.where}`}
              className={`testi-card reveal glass-dark relative overflow-hidden rounded-2xl transition-[opacity,transform,background-color,border-color] duration-500 ${
                i === 0 ? "p-8 sm:p-10" : "p-7 sm:p-8"
              }`}
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <blockquote
                className={`relative z-10 text-white/85 ${
                  i === 0
                    ? "font-display text-2xl leading-[1.45] sm:text-[1.75rem]"
                    : "text-base leading-8 sm:text-[1.05rem]"
                }`}
              >
                {item.quote}
              </blockquote>

              <figcaption className="relative z-10 mt-6 flex items-center gap-3.5">
                <span
                  aria-hidden
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[color:var(--brand)]/80 text-base font-bold text-white"
                >
                  {item.name[0]}
                </span>
                <div>
                  <div className="text-[0.95rem] font-semibold">{item.name}</div>
                  <div className="text-xs text-white/50 mt-0.5">{item.where}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
