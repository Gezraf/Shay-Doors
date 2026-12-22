import { ChevronDown } from "lucide-react";

import { Words, order } from "./Reveal";

type FAQ = { q: string; a: string };

export const FAQS: FAQ[] = [
  {
    q: "מה זה דלת קו אפס?",
    a: "דלת שנמצאת באותו מישור עם הקיר, בלי משקוף בולט ובלי הלבשות. המשקוף סמוי בתוך הקיר, הצירים נסתרים בעובי הדלת, והחיפוי ממשיך מהקיר אל הדלת.",
  },
  {
    q: "כמה עולה דלת קו אפס?",
    a: "המחיר תלוי בגודל הפתח, בסוג החיפוי, בשטח הקיר שמחפים סביב הדלת ובפרזול. שולחים לנו תמונה ומידות משוערות בוואטסאפ, ומקבלים הצעת מחיר מסודרת אחרי מדידה.",
  },
  {
    q: "מתי כדאי לפנות כשבונים בית חדש?",
    a: "לפני שלב הטיח וחיפוי החזית. כך מתאמים מראש את המשקוף הסמוי ומקבלים קו אפס מדויק בלי תיקונים מאוחרים.",
  },
  {
    q: "אפשר להתקין דלת קו אפס בבית קיים?",
    a: "אנחנו עובדים גם בשיפוצים ובהחלפת דלת קיימת. קו אפס דורש התאמה של הקיר והמשקוף, ולכן קודם מגיעים למדוד ובודקים מה אפשר בפתח שלכם.",
  },
  {
    q: "מה ההבדל בין אלומיניום, פורצלן וזכוכית?",
    a: "אלומיניום עמיד במיוחד בתנאי חוץ, פורצלן נבלע בקיר ונותן מראה אחיד, וזכוכית מוסיפה עומק ואור. במדידה נמליץ על מה שמתאים לבית.",
  },
  {
    q: "אתם מגיעים לכל הארץ?",
    a: "כן. שי מגיע אישית למדידה ולהתקנה בכל הארץ, ועובד גם מול אדריכלים, מעצבי פנים ומפקחים.",
  },
  {
    q: "מה כוללת האחריות?",
    a: "אחריות מלאה על הדלת ועל ההתקנה, ישירות מול שי.",
  },
];

/** Native disclosure: works without JS and keeps every answer in the served HTML */
export function FAQList({ items }: { items: FAQ[] }) {
  return (
    <div className="mt-4">
      {items.map((item, i) => (
        <details
          key={item.q}
          name="faq"
          data-reveal="up"
          style={order(i)}
          className="group border-b border-slate-300"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 hover:text-[color:var(--brand)] [&::-webkit-details-marker]:hidden">
            <h3 className="font-display text-lg font-medium">{item.q}</h3>
            <ChevronDown
              aria-hidden
              className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180"
            />
          </summary>
          <p className="max-w-[65ch] pb-6 leading-8 text-slate-600">{item.a}</p>
        </details>
      ))}
    </div>
  );
}

export function FAQSection() {
  return (
    <section id="faq" className="scroll-mt-20 bg-white py-16 sm:py-24">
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
