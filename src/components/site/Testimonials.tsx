import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { AmbientParticles } from "@/components/reactbits/AmbientParticles";
import { BlurText } from "@/components/reactbits/BlurText";
import { CardSwap } from "@/components/reactbits/CardSwap";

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
      "השקעה שמרגישים בכל פעם שנכנסים הביתה. שירות אישי, חומרים מצוינים, והכי חשוב — עומד במילה שלו.",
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
  return (
    <section
      id="testimonials"
      className="obsidian-section relative scroll-mt-24 overflow-hidden py-12 text-white sm:py-16 lg:py-20"
    >
      <div aria-hidden className="hero-grid pointer-events-none absolute inset-0 opacity-20" />
      <AmbientParticles count={22} />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Editorial heading column (RTL right) */}
          <div className="lg:col-span-5">
            <div className="mb-5 h-[3px] w-12 rounded-full bg-[color:var(--brand-cyan)]" />
            <h2 className="font-display text-3xl leading-[1.08] font-bold sm:text-5xl lg:text-[3.1rem]">
              <BlurText text="ההמלצות הכי טובות" />{" "}
              <span className="text-brand-gradient">פותחות דלתות לאחרים.</span>
            </h2>
            <p className="mt-5 max-w-md text-base leading-8 text-slate-300/80">
              למעלה מ־5,000 פרויקטים בבתים פרטיים, פנטהאוזים ובתי כנסת בכל הארץ. לחצו על הכרטיס או על החצים כדי לדפדף.
            </p>
            <Link
              to="/gallery"
              className="press mt-7 inline-flex items-center gap-2 border-b-2 border-sky-400/40 pb-1 text-sm font-bold text-sky-300 transition-[gap,border-color] hover:gap-3 hover:border-sky-300 hover:text-white"
            >
              לצפייה בעבודות בגלריה
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </div>

          {/* Interactive CardSwap 3D deck (RTL left) */}
          <div className="lg:col-span-7">
            <CardSwap items={TESTIMONIALS} />
          </div>
        </div>
      </div>
    </section>
  );
}
