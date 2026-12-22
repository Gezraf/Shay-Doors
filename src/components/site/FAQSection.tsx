import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { useMotionEnabled } from "@/hooks/use-motion";
import { Words, order } from "./Reveal";

type FAQ = { q: string; a: string };

export const FAQS: FAQ[] = [
  {
    q: "מה זה דלת קו אפס?",
    a: "דלת שנמצאת באותו מישור עם הקיר, בלי משקוף בולט ובלי הלבשות. המשקוף סמוי בתוך הקיר, והחיפוי ממשיך בצורה אחידה מהקיר אל הדלת.",
  },
  {
    q: "איך נקבע המחיר של דלת קו אפס?",
    a: "אין מחיר קבוע כי כל דלת נבנית לפי מידה — המחיר תלוי בגודל הפתח, בסוג החיפוי, בשטח הקיר שמחפים סביב הדלת ובפרזול. שולחים לשי תמונה ומידות משוערות בוואטסאפ, ומקבלים הצעת מחיר מסודרת אחרי מדידה.",
  },
  {
    q: "מתי כדאי לפנות כשבונים בית חדש?",
    a: "לפני שלב הטיח וחיפוי החזית. כך שי מתאם מראש את המשקוף הסמוי ומקבלים קו אפס מדויק בלי תיקונים מאוחרים.",
  },
  {
    q: "אפשר להתקין דלת קו אפס בבית קיים?",
    a: "שי עובד גם בשיפוצים ובהחלפת דלת קיימת. קו אפס דורש התאמה של הקיר והמשקוף, ולכן הוא מגיע קודם למדוד ולבדוק מה אפשרי בפתח שלכם.",
  },
  {
    q: "מה ההבדל בין אלומיניום, פורצלן וזכוכית?",
    a: "אלומיניום עמיד במיוחד בתנאי חוץ, פורצלן נבלע בקיר ונותן מראה אחיד, וזכוכית מוסיפה עומק ואור. במדידה שי ממליץ על מה שמתאים לבית.",
  },
  {
    q: "שי מגיע לכל הארץ?",
    a: "כן. שי מגיע אישית למדידה ולהתקנה בכל הארץ, ועובד גם מול אדריכלים, מעצבי פנים ומפקחים.",
  },
  {
    q: "מה כוללת האחריות?",
    a: "אחריות מלאה על הדלת ועל ההתקנה, ישירות מול שי.",
  },
];

/** Smooth CSS-grid push accordion; keeps every answer in the served SSR HTML */
export function FAQList({ items }: { items: FAQ[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const uid = useId();
  const motionEnabled = useMotionEnabled();

  return (
    <div className="mt-4">
      {items.map((item, i) => {
        const isOpen = openIdx === i;
        const btnId = `faq-btn-${uid}-${i}`;
        const panelId = `faq-panel-${uid}-${i}`;

        return (
          <div
            key={item.q}
            data-reveal="up"
            style={order(i)}
            className="border-b border-slate-300"
          >
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIdx(isOpen ? null : i)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-right font-display text-lg font-medium text-[color:var(--ink)] transition-colors hover:text-[color:var(--brand)] sm:py-5"
              >
                <span>{item.q}</span>
                <ChevronDown
                  aria-hidden
                  className={`h-5 w-5 shrink-0 text-slate-500 ${
                    motionEnabled ? "transition-transform duration-300 ease-out" : ""
                  } ${isOpen ? "rotate-180 text-[color:var(--brand)]" : ""}`}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              aria-hidden={!isOpen}
              className={`grid ${
                motionEnabled
                  ? "transition-[grid-template-rows] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  : ""
              } ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden">
                <p
                  className={`max-w-[65ch] pb-4 leading-8 text-slate-600 sm:pb-6 ${
                    motionEnabled
                      ? "transition-[opacity,transform] duration-300 ease-out"
                      : ""
                  } ${isOpen ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"}`}
                >
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function FAQSection() {
  return (
    <section id="faq" className="scroll-mt-24 bg-white py-10 sm:py-16 lg:scroll-mt-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        <h2 className="font-display text-3xl leading-tight text-[color:var(--ink)] sm:text-5xl lg:col-span-4">
          <Words text="שאלות נפוצות על דלתות קו אפס" />
        </h2>
        <div className="lg:col-span-8">
          <FAQList items={FAQS} />
        </div>
      </div>
    </section>
  );
}
