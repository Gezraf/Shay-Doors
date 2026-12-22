import { Words, order } from "./Reveal";

const STEPS = [
  { title: "שיחת ייעוץ", desc: "שולחים תמונה של הפתח, ומבינים יחד איזה סגנון וחומר מתאימים." },
  { title: "מדידה בשטח", desc: "שי מגיע למדוד ולתאם את המשקוף הסמוי עם שלב הבנייה." },
  { title: "ייצור לפי מידה", desc: "הדלת והחיפוי נבנים בדיוק לפתח שנמדד." },
  { title: "התקנה ואחריות", desc: "שי מתקין בעצמו, עם גימור נקי ואחריות מלאה על הדלת ועל ההתקנה." },
];

export function ProcessTimeline() {
  return (
    <section id="process" className="scroll-mt-24 bg-[color:var(--surface)] py-10 sm:py-16 lg:scroll-mt-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 className="font-display text-4xl leading-[1.05] text-[color:var(--ink)] sm:text-6xl">
          <Words text="מהמדידה ועד ההתקנה" />
        </h2>
        <ol className="mt-6 grid sm:mt-10 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <li
              key={step.title}
              data-reveal="line"
              style={order(i)}
              className="relative grid grid-cols-[3rem_1fr] border-t border-slate-400 py-4 sm:block sm:py-6 sm:pb-10"
            >
              <span
                aria-hidden
                className="font-display text-3xl leading-none font-medium text-[color:var(--brand)] sm:text-5xl"
              >
                {i + 1}
              </span>
              <div>
                <h3 className="font-display text-xl font-semibold text-[color:var(--ink)] sm:mt-6">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-[34ch] leading-7 text-slate-600">{step.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
