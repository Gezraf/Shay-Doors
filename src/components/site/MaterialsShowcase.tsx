import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { type GalleryCategory, cloudinaryUrl } from "@/data/gallery";
import { Words, order } from "./Reveal";

const ROWS = ["מראה", "עמידות", "למי מתאים"] as const;

const MATERIALS: {
  name: string;
  shortLabel: string;
  category: GalleryCategory;
  link: string;
  photo: string;
  values: Record<(typeof ROWS)[number], string>;
}[] = [
  {
    name: "אלומיניום",
    shortLabel: "אלומיניום",
    category: "line-zero-aluminum",
    link: "דלתות קו אפס מאלומיניום",
    photo: "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540865/21_e25fjn.jpg",
    values: {
      מראה: "שלבים דמויי עץ או צבע אחיד, עם חריצים וקווים נקיים.",
      עמידות: "צבוע בתנור. עומד בשמש, בגשם ובלחות בלי תחזוקה.",
      "למי מתאים": "לחזיתות חשופות ולבתים ליד הים.",
    },
  },
  {
    name: "גרניט פורצלן",
    shortLabel: "פורצלן",
    category: "line-zero-porcelain",
    link: "דלתות קו אפס מפורצלן",
    photo:
      "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534259/WhatsApp_Image_2025-08-06_at_21.49.38_lrxcgv.jpg",
    values: {
      מראה: "אבן, בטון או שיש, בלוחות גדולים שממשיכים את הקיר.",
      עמידות: "לא נשרט בקלות, לא נכתם ולא דוהה.",
      "למי מתאים": "למי שרוצה שהדלת תיבלע בקיר.",
    },
  },
  {
    name: "זכוכית",
    shortLabel: "זכוכית",
    category: "line-zero-glass",
    link: "דלתות קו אפס מזכוכית",
    photo:
      "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534590/WhatsApp_Image_2025-08-06_at_22.12.31_wrhewm.jpg",
    values: {
      מראה: "כהה, מעושן, חלבי או מראה. משקף את האור שמסביב.",
      עמידות: "מחוסמת ובטיחותית. מנקים אותה במהירות.",
      "למי מתאים": "לכניסות מודרניות שצריכות אור ועומק.",
    },
  },
];

export function MaterialsShowcase() {
  const [mobileIdx, setMobileIdx] = useState(0);

  return (
    <section id="materials" className="scroll-mt-24 bg-white py-10 sm:py-16 lg:scroll-mt-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 className="max-w-3xl font-display text-4xl leading-[1.05] text-[color:var(--ink)] sm:text-6xl">
          <Words text="איזה חיפוי מתאים לדלת שלכם" />
        </h2>

        {/* Compact mobile 3-tab selector (keeps all articles in SSR HTML for SEO) */}
        <div
          role="tablist"
          aria-label="בחירת חומר להשוואה"
          className="mt-5 grid grid-cols-3 gap-1.5 rounded-lg bg-[color:var(--surface)] p-1 lg:hidden"
        >
          {MATERIALS.map((m, i) => {
            const active = i === mobileIdx;
            return (
              <button
                key={m.name}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMobileIdx(i)}
                className={`press min-h-10 rounded-md px-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-white text-[color:var(--ink)] shadow-sm"
                    : "text-slate-600 hover:text-[color:var(--ink)]"
                }`}
              >
                {m.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Subgrid lines the three columns up row by row, like a comparison table */}
        <div className="mt-5 grid gap-x-8 gap-y-14 lg:mt-10 lg:grid-cols-3 lg:grid-rows-[auto_auto_repeat(3,auto)_auto] lg:gap-y-0">
          {MATERIALS.map((m, i) => (
            <article
              key={m.name}
              className={`grid lg:row-span-6 lg:grid-rows-subgrid ${
                i !== mobileIdx ? "max-lg:hidden" : ""
              }`}
            >
              <div data-reveal="wipe" style={order(i)} className="overflow-hidden">
                <div className="group overflow-hidden">
                  <img
                    src={cloudinaryUrl(m.photo, "f_auto,q_auto,w_800,h_760,c_fill")}
                    srcSet={`${cloudinaryUrl(m.photo, "f_auto,q_auto,w_480,h_456,c_fill")} 480w, ${cloudinaryUrl(m.photo, "f_auto,q_auto,w_800,h_760,c_fill")} 800w`}
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    alt={`דלת קו אפס בחיפוי ${m.name}`}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105 lg:aspect-[20/19]"
                  />
                </div>
              </div>
              <h3 className="py-4 font-display text-2xl font-semibold text-[color:var(--ink)] lg:py-5">
                {m.name}
              </h3>
              {ROWS.map((row) => (
                <div
                  key={row}
                  data-reveal="up"
                  style={order(i)}
                  className="border-t border-slate-300 py-3 lg:py-4"
                >
                  <h4 className="font-sans text-sm font-medium tracking-normal text-slate-500">
                    {row}
                  </h4>
                  <p className="mt-1 leading-7 text-slate-700">{m.values[row]}</p>
                </div>
              ))}
              <Link
                to="/doors/$slug"
                params={{ slug: m.category }}
                className="inline-flex min-h-12 items-center border-t border-slate-300 font-medium text-[color:var(--brand)] underline-offset-4 hover:underline"
              >
                {m.link}
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
