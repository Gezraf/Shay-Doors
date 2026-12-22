import { useState } from "react";
import { ChevronLeft } from "lucide-react";
import { cloudinaryUrl } from "@/data/gallery";
import { Words, order } from "./Reveal";
import { WhatsAppIcon } from "./WhatsAppIcon";

const CLOUD = "https://res.cloudinary.com/dkgx2zv2g/image/upload";
const PHOTOS = [
  {
    url: `${CLOUD}/v1754535065/WhatsApp_Image_2025-08-06_at_22.53.10_1_wth44d.jpg`,
    alt: "חזית בית פרטי עם דלת כניסה בקו אפס",
  },
  {
    url: `${CLOUD}/v1754792232/WhatsApp_Image_2025-08-06_at_22.53.09_2_ddukxb.jpg`,
    alt: "חיפוי דמוי עץ על הדלת, על הקיר ועל התקרה",
  },
  {
    url: `${CLOUD}/v1754534259/WhatsApp_Image_2025-08-06_at_21.49.38_lrxcgv.jpg`,
    alt: "דלת קו אפס בקיר פורצלן כהה",
  },
  {
    url: `${CLOUD}/v1754540878/30_b8entx.jpg`,
    alt: "דלת קו אפס גבוהה באלומיניום דמוי עץ",
  },
];

const FACTS = [
  { title: "שי מגיע בעצמו", desc: "אותו אדם מודד, מייצר ומתקין. בלי קבלני משנה." },
  { title: "כל דלת לפי הפתח", desc: "גם דלתות גבוהות, רחבות או בפתח לא ישר." },
  { title: "אחריות מלאה", desc: "על הדלת ועל ההתקנה, ישירות מול שי." },
];

const ARCHITECT_URL = `https://wa.me/972525085086?text=${encodeURIComponent(
  "שלום שי, אני אדריכל/ית או מעצב/ת פנים ואשמח לתאם מפרט קו אפס לפרויקט.",
)}`;

export function About() {
  // `under` stays visible while the next photo wipes in over it
  const [{ current, under }, setPhoto] = useState({ current: 0, under: 0 });
  const next = () =>
    setPhoto((p) => ({ current: (p.current + 1) % PHOTOS.length, under: p.current }));

  return (
    <section id="about" className="scroll-mt-24 bg-[color:var(--surface)] lg:scroll-mt-20">
      <div className="grid lg:grid-cols-2">
        <button
          type="button"
          onClick={next}
          aria-label="לתמונה הבאה"
          className="group relative h-[17rem] w-full overflow-hidden text-right sm:h-[30rem] lg:h-full lg:max-h-[52rem]"
        >
          <span className="drift absolute inset-0">
            {/* All photos stay mounted, so the next one is loaded before it is needed */}
            {PHOTOS.map((photo, n) => (
              <img
                key={photo.url}
                src={cloudinaryUrl(photo.url, "f_auto,q_auto,w_1200,h_1300,c_fill")}
                srcSet={`${cloudinaryUrl(photo.url, "f_auto,q_auto,w_640,h_700,c_fill")} 640w, ${cloudinaryUrl(photo.url, "f_auto,q_auto,w_1200,h_1300,c_fill")} 1200w`}
                sizes="(min-width: 1024px) 50vw, 100vw"
                alt={n === current ? photo.alt : ""}
                loading="lazy"
                decoding="async"
                className={`absolute inset-0 h-full w-full object-cover ${
                  n === current
                    ? `z-[1] ${under !== current ? "photo-wipe" : ""}`
                    : n === under
                      ? ""
                      : "opacity-0"
                }`}
              />
            ))}
          </span>
          <span className="absolute bottom-0 left-0 z-[2] inline-flex min-h-12 items-center gap-3 bg-[color:var(--ink)] px-5 text-sm font-medium text-white">
            <span dir="ltr" className="tabular-nums">
              {current + 1} / {PHOTOS.length}
            </span>
            לתמונה הבאה
            <ChevronLeft
              aria-hidden
              className="h-4 w-4 transition-transform group-hover:-translate-x-1"
            />
          </span>
        </button>
        <div className="px-5 py-10 sm:px-8 sm:py-14 lg:py-24 lg:pr-16 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
          <h2 className="font-display text-4xl leading-[1.05] text-[color:var(--ink)] sm:text-6xl">
            <Words text="דלת אחת בכל פעם" />
          </h2>
          <p className="mt-4 max-w-[55ch] text-base leading-7 text-slate-600 sm:mt-6 sm:text-lg sm:leading-8">
            אני שי, ואני בונה דלתות יותר מ־20 שנה. אני מגיע אליכם למדוד, מייצר את הדלת לפי הפתח
            וחוזר להתקין אותה בעצמי.
          </p>
          <dl className="mt-6 divide-y divide-slate-300 border-y border-slate-300 sm:mt-10">
            {FACTS.map((f, i) => (
              <div
                key={f.title}
                data-reveal="up"
                style={order(i)}
                className="grid gap-1 py-3.5 sm:grid-cols-[11rem_1fr] sm:gap-6 sm:py-5"
              >
                <dt className="font-display text-lg font-semibold text-[color:var(--ink)]">
                  {f.title}
                </dt>
                <dd className="leading-7 text-slate-600">{f.desc}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 leading-7 text-slate-700 sm:mt-8">
            אדריכלים ומעצבי פנים? אני מתאם איתכם את מפרט הקו אפס כבר בשלב השלד.
          </p>
          <a
            href={ARCHITECT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="press mt-3 inline-flex min-h-12 items-center gap-2.5 rounded-md border border-slate-400 px-5 font-medium text-[color:var(--ink)] hover:border-[color:var(--ink)] hover:bg-white"
          >
            <WhatsAppIcon className="h-5 w-5" />
            תיאום מפרט מול שי
          </a>
        </div>
      </div>
    </section>
  );
}
