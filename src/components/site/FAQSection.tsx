import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { BlurText } from "@/components/reactbits/BlurText";

export const FAQS = [
  {
    q: "מתי כדאי לפנות אליכם כשבונים בית חדש?",
    a: "עוד לפני שלב הטיח וחיפוי החזית — כך אפשר לתאם מראש את המשקוף הסמוי ולקבל קו אפס מדויק בלי תיקונים מאוחרים.",
  },
  {
    q: "מה ההבדל בין אלומיניום, פורצלן וזכוכית?",
    a: "אלומיניום חזק ועמיד במיוחד לתנאי חוץ; פורצלן נבלע בקיר למראה אחיד; זכוכית מוסיפה עומק ואור. במדידה נמליץ על השילוב המתאים לבית שלכם.",
  },
  {
    q: "האם אתם מגיעים לכל הארץ?",
    a: "כן — מדידה, אספקה והתקנה בכל רחבי הארץ, ישירות על ידי שי.",
  },
  {
    q: "האם אתם עובדים עם אדריכלים ומעצבים?",
    a: "בהחלט. אנחנו מלווים אדריכלים, מעצבים ומפקחים משלב התכניות והמשקופים ועד המסירה.",
  },
  {
    q: "מה כוללת האחריות?",
    a: "אחריות מלאה על הדלת ועל ההתקנה, עם מענה אישי ישירות מול שי.",
  },
  {
    q: "איך מקבלים הצעת מחיר?",
    a: "שולחים לנו בוואטסאפ או בטופס סוג דלת, שלב פרויקט ותמונה של הפתח אם יש — וחוזרים אליכם מהר עם הצעה מסודרת.",
  },
];

export function FAQSection() {
  return (
    <section
      id="faq"
      className="relative scroll-mt-24 bg-[color:var(--surface)] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="text-center">
          <div className="mx-auto mb-5 h-[3px] w-12 rounded-full bg-[color:var(--brand)]" />
          <h2 className="font-display text-3xl leading-[1.08] font-bold text-[color:var(--ink)] sm:text-5xl">
            <BlurText text="שאלות" />{" "}
            <span className="text-brand-gradient-light">נפוצות.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base leading-7 text-slate-600">
            תשובות קצרות וברורות על מה שחשוב לדעת לפני שמתחילים.
          </p>
        </div>

        <Accordion
          type="single"
          collapsible
          className="mt-8 grid grid-cols-1 gap-3 sm:mt-10 lg:grid-cols-2 lg:items-start"
        >
          {FAQS.map((item, idx) => (
            <AccordionItem
              key={item.q}
              value={`faq-${idx}`}
              className="rounded-2xl border border-slate-200/90 bg-white px-5 transition-colors data-[state=open]:border-[color:var(--brand)]/45 data-[state=open]:shadow-[0_14px_34px_-18px_rgba(37,99,235,0.28)] sm:px-6"
            >
              <AccordionTrigger className="py-4 text-[0.98rem] font-bold text-[color:var(--ink)] hover:no-underline sm:py-4.5 sm:text-[1.02rem]">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="pb-4 text-sm leading-7 text-slate-600 sm:text-[0.95rem]">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
