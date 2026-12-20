import { Link } from "@tanstack/react-router";
import { ArrowLeft, Facebook, Mail, Phone } from "lucide-react";
import { LightRays } from "@/components/reactbits/LightRays";
import { Magnet } from "@/components/reactbits/Magnet";
import { StarBorder } from "@/components/reactbits/StarBorder";
import { WhatsAppIcon } from "./WhatsAppIcon";

type FooterProps = {
  hideCta?: boolean;
};

export function Footer({ hideCta = false }: FooterProps) {
  return (
    <>
      {!hideCta && (
        <section className="obsidian-section relative overflow-hidden py-14 sm:py-16 lg:py-20">
          <LightRays intensity={0.75} />
          <div aria-hidden className="hero-grid pointer-events-none absolute inset-0 opacity-25" />

          <div className="relative mx-auto max-w-5xl px-5 text-center sm:px-8">
            {/* BlastIt-inspired oversized architectural display statement */}
            <p
              aria-hidden
              className="pointer-events-none select-none font-display text-[2.6rem] leading-none font-black tracking-tight text-white/[0.04] sm:text-6xl lg:text-[5.2rem]"
            >
              פותחים דלת חדשה.
            </p>

            <h2 className="mt-2 font-display text-3xl leading-[1.1] font-bold text-white sm:text-5xl lg:text-[3.2rem]">
              מוכנים לפתוח{" "}
              <span className="text-brand-gradient">דלת חדשה?</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-slate-300/80 sm:text-lg sm:leading-8">
              השאירו פרטים ונחזור אליכם עם הצעת מחיר מדויקת ופתרון מותאם לבית שלכם.
            </p>

            <div className="mt-7 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <Magnet strength={6}>
                <StarBorder>
                  <Link
                    to="/contact"
                    className="press btn-brand inline-flex min-h-13 items-center justify-center gap-2 px-8 py-3.5 text-base font-bold"
                  >
                    לקבלת הצעת מחיר
                    <ArrowLeft className="h-4 w-4" />
                  </Link>
                </StarBorder>
              </Magnet>
              <a
                href="tel:+972525085086"
                className="press inline-flex min-h-13 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-7 py-3.5 text-base font-semibold text-white backdrop-blur transition hover:border-sky-400/50 hover:bg-white/10"
              >
                <Phone className="h-4 w-4 text-[color:var(--brand-cyan)]" />
                <span dir="ltr">052-508-5086</span>
              </a>
            </div>
          </div>
        </section>
      )}

      <footer className="border-t border-white/[0.08] bg-[color:var(--obsidian)] text-white">
        <div className="mx-auto max-w-7xl px-5 pt-10 pb-22 sm:px-8 sm:pt-12 sm:pb-16">
          <div className="grid gap-10 md:grid-cols-3 md:gap-12">
            <div>
              <Link to="/" className="inline-flex items-center gap-3">
                <img
                  src="/logo.svg"
                  alt="לוגו שי דלתות יוקרה"
                  width={42}
                  height={42}
                  className="h-10 w-10 rounded-lg object-contain ring-1 ring-white/10"
                />
                <span className="font-display text-xl font-bold text-white sm:text-2xl">
                  שי <span className="text-[color:var(--brand-soft)]">דלתות יוקרה</span>
                </span>
              </Link>
              <p className="mt-5 max-w-xs leading-7 text-slate-400">
                ייצור והתקנה אישית של דלתות קו־אפס, חיפויי חזית ודלתות כניסה מעוצבות בכל הארץ.
              </p>
              <p className="mt-5 font-display text-base font-bold text-[color:var(--brand-soft)]">
                "פותחים דלת לאיכות"
              </p>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-[color:var(--brand-soft)]">ניווט מהיר</h2>
              <ul className="mt-5 space-y-3 text-slate-300/85">
                <li>
                  <Link to="/" className="transition hover:text-[color:var(--brand-soft)]">
                    דף הבית
                  </Link>
                </li>
                <li>
                  <Link to="/gallery" className="transition hover:text-[color:var(--brand-soft)]">
                    גלריית עבודות
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="transition hover:text-[color:var(--brand-soft)]">
                    צרו קשר
                  </Link>
                </li>
              </ul>
              <div className="mt-6 text-sm leading-7 text-slate-400">
                <p className="font-semibold text-slate-200">שעות פעילות:</p>
                <p>ראשון – חמישי: 07:30 – 19:00</p>
                <p>שישי: 07:30 – 12:00</p>
              </div>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-[color:var(--brand-soft)]">צרו קשר</h2>
              <ul className="mt-5 space-y-3 text-slate-300/85">
                <li>
                  <a
                    className="inline-flex items-center gap-2.5 transition hover:text-[color:var(--brand-soft)]"
                    href="tel:+972525085086"
                  >
                    <Phone className="h-4 w-4 text-[color:var(--brand-cyan)]" />
                    <span dir="ltr">052-508-5086</span>
                  </a>
                </li>
                <li>
                  <a
                    className="inline-flex items-center gap-2.5 transition hover:text-[color:var(--brand-soft)]"
                    href="mailto:shayshitrit1974@gmail.com"
                  >
                    <Mail className="h-4 w-4 text-[color:var(--brand-cyan)]" />
                    <span dir="ltr" className="break-all">
                      shayshitrit1974@gmail.com
                    </span>
                  </a>
                </li>
              </ul>
              <div className="mt-6 flex gap-3">
                <Social href="https://wa.me/972525085086" label="וואטסאפ">
                  <WhatsAppIcon className="h-5 w-5" />
                </Social>
                <Social href="https://www.facebook.com/shay.shitrit.9" label="פייסבוק">
                  <Facebook className="h-5 w-5" />
                </Social>
              </div>
            </div>
          </div>

          <div className="mt-8 hairline" />
          <div className="mt-6 flex flex-col items-center justify-between gap-2 text-center text-xs text-slate-500 sm:flex-row">
            <p>© {new Date().getFullYear()} שי דלתות יוקרה. כל הזכויות שמורות.</p>
            <p>פותחים דלת לאיכות</p>
          </div>
        </div>
      </footer>

      {/* WhatsApp FAB — bottom-right, separated from Accessibility FAB on bottom-left */}
      <a
        href="https://wa.me/972525085086"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="פתיחת שיחה בוואטסאפ"
        className="press fixed right-4 bottom-4 z-40 grid h-12 w-12 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_12px_28px_-8px_rgba(37,211,102,0.75)] transition-transform hover:scale-105 sm:right-6 sm:bottom-6 sm:h-14 sm:w-14"
      >
        <WhatsAppIcon className="h-6 w-6 sm:h-7 sm:w-7" />
      </a>
    </>
  );
}

function Social({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="grid h-11 w-11 place-items-center rounded-xl border border-white/12 bg-white/5 text-slate-300 transition-all hover:scale-105 hover:border-sky-400/50 hover:bg-sky-500/15 hover:text-white active:scale-95"
    >
      {children}
    </a>
  );
}
