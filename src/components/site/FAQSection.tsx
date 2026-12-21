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
    a: "עוד לפני שלב הטיח וחיפוי החזית, כדי שנוכל לתאם מראש את המשקוף הסמוי ולקבל קו אפס מדויק בלי תיקונים מאוחרים.",
  },
  {
    q: "מה ההבדל בין אלומיניום, פורצלן וזכוכית?",
    a: "אלומיניום חזק ועמיד במיוחד לתנאי חוץ, פורצלן נבלע בקיר למראה אחיד, וזכוכית מוסיפה עומק ואור. במדידה נמליץ על השילוב המתאים לבית שלכם.",
  },
  {
    q: "האם אתם מגיעים לכל הארץ ועובדים עם אדריכלים?",
    a: "כן. מדידה, אספקה והתקנה בכל רחבי הארץ ישירות על ידי שי, כולל ליווי מלא לאדריכלים, מעצבים ומפקחים עד המסירה.",
  },
  {
    q: "מה כוללת האחריות ואיך מקבלים הצעת מחיר?",
    a: "אחריות מלאה על הדלת וההתקנה ישירות מול שי. שולחים לנו בוואטסאפ או בטופס סוג דלת ותמונה של הפתח אם יש, וחוזרים מהר עם הצעה מסודרת.",
  },
];

export function FAQSection() {
  return (
    <section
      id="faq"
      className="relative scroll-mt-24 bg-[color:var(--surface)] py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Asymmetric editorial title column */}
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-wide text-[color:var(--brand)] sm:text-sm">
              לפני שמתחילים
            </p>
            <h2 className="mt-1.5 font-display text-3xl leading-[1.08] font-bold text-[color:var(--ink)] sm:text-4xl">
              <BlurText text="שאלות נפוצות" />
            </h2>
            <p className="mt-2.5 max-w-xs text-sm leading-7 text-slate-600">
              כמה תשובות קצרות על השאלות שעולות כמעט בכל פרויקט.
            </p>
          </div>

          <div className="lg:col-span-8">
            <Accordion type="single" collapsible className="space-y-2.5">
              {FAQS.map((item, idx) => (
                <AccordionItem
                  key={item.q}
                  value={`faq-${idx}`}
                  className="rounded-2xl border border-slate-200/90 bg-white px-5 transition-colors data-[state=open]:border-[color:var(--brand)]/45"
                >
                  <AccordionTrigger className="py-3.5 text-sm font-bold text-[color:var(--ink)] hover:no-underline sm:py-4 sm:text-[0.98rem]">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-4 text-sm leading-7 text-slate-600">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
