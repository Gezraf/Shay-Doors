import { Link } from "@tanstack/react-router";
import { ArrowLeft, Facebook, Mail, Phone } from "lucide-react";
import { CATEGORY_META } from "@/data/gallery";
import { Magnet } from "@/components/reactbits/Magnet";
import { Words } from "./Reveal";
import { WhatsAppIcon } from "./WhatsAppIcon";

type FooterProps = {
  hideCta?: boolean;
};

export function Footer({ hideCta = false }: FooterProps) {
  return (
    <>
      <footer className="obsidian-section relative overflow-hidden border-t border-white/[0.08] text-white">
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          {/* Unified compact CTA band */}
          {!hideCta && (
            <>
              <div className="flex flex-col items-center justify-between gap-5 py-10 text-center sm:py-20 lg:flex-row lg:text-right">
                <div>
                  <h2 className="font-display text-3xl leading-[1.08] text-white sm:text-5xl">
                    <Words text="ספרו לנו על הדלת שלכם" />
                  </h2>
                  <p className="mt-2 text-sm text-slate-300/80 sm:text-base">
                    שלחו תמונה של הפתח וקבלו הצעת מחיר.
                  </p>
                </div>

                <div className="flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center">
                  <Magnet strength={5} className="w-full sm:w-auto">
                    <Link
                      to="/contact"
                      className="press btn-brand inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-7 py-3 text-sm font-bold sm:w-auto sm:text-base"
                    >
                      לקבלת הצעת מחיר
                      <ArrowLeft className="h-4 w-4" />
                    </Link>
                  </Magnet>
                  <a
                    href="tel:+972525085086"
                    className="press inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10 sm:text-base"
                  >
                    <Phone className="h-4 w-4 text-[color:var(--brand-cyan)]" />
                    <span dir="ltr">052-508-5086</span>
                  </a>
                </div>
              </div>
              <div className="hairline" />
            </>
          )}

          {/* Compact 3-column footer */}
          <div className="pt-8 pb-20 sm:pt-10 sm:pb-12">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 md:gap-10">
              <div>
                <Link to="/" className="inline-flex items-center gap-3">
                  <img
                    src="/logo-96.webp"
                    alt="לוגו שי דלתות יוקרה"
                    width={38}
                    height={38}
                    className="h-9 w-9 rounded-lg object-contain ring-1 ring-white/10"
                  />
                  <span className="font-display text-lg font-bold text-white sm:text-xl">
                    שי <span className="text-[color:var(--brand-soft)]">דלתות יוקרה</span>
                  </span>
                </Link>
                <p className="mt-3 max-w-xs text-sm leading-6 text-slate-400">
                  ייצור והתקנה אישית של דלתות קו אפס, חיפויי חזית ודלתות כניסה מעוצבות בכל הארץ.
                </p>
              </div>

              <nav aria-label="סוגי דלתות">
                <h2 className="text-sm font-semibold text-[color:var(--brand-soft)]">סוגי דלתות</h2>
                <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-slate-300/85 md:block md:space-y-2">
                  {CATEGORY_META.map((c) => (
                    <li key={c.key}>
                      <Link
                        to="/doors/$slug"
                        params={{ slug: c.key }}
                        className="transition hover:text-[color:var(--brand-soft)]"
                      >
                        {c.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="flex gap-10 md:block">
                <div>
                  <h2 className="text-sm font-semibold text-[color:var(--brand-soft)]">
                    ניווט מהיר
                  </h2>
                  <ul className="mt-3 space-y-2 text-sm text-slate-300/85">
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
                </div>
                <div className="text-xs leading-6 text-slate-400 md:mt-4">
                  <p className="font-semibold text-slate-200">שעות פעילות:</p>
                  <p>א׳–ה׳: 07:30–19:00</p>
                  <p>ו׳: 07:30–12:00</p>
                </div>
              </div>

              <div>
                <h2 className="text-sm font-semibold text-[color:var(--brand-soft)]">צרו קשר</h2>
                <ul className="mt-3 space-y-2 text-sm text-slate-300/85">
                  <li>
                    <a
                      className="inline-flex items-center gap-2 transition hover:text-[color:var(--brand-soft)]"
                      href="tel:+972525085086"
                    >
                      <Phone className="h-4 w-4 text-[color:var(--brand-cyan)]" />
                      <span dir="ltr">052-508-5086</span>
                    </a>
                  </li>
                  <li>
                    <a
                      className="inline-flex items-center gap-2 transition hover:text-[color:var(--brand-soft)]"
                      href="mailto:shayshitrit1974@gmail.com"
                    >
                      <Mail className="h-4 w-4 text-[color:var(--brand-cyan)]" />
                      <span dir="ltr" className="break-all">
                        shayshitrit1974@gmail.com
                      </span>
                    </a>
                  </li>
                </ul>
                <div className="mt-4 flex gap-2.5">
                  <Social href="https://wa.me/972525085086" label="וואטסאפ">
                    <WhatsAppIcon className="h-4 w-4" />
                  </Social>
                  <Social href="https://www.facebook.com/shay.shitrit.9" label="פייסבוק">
                    <Facebook className="h-4 w-4" />
                  </Social>
                </div>
              </div>
            </div>

            <div className="mt-8 hairline" />
            <div className="mt-5 flex flex-col items-center justify-between gap-1.5 text-center text-xs text-slate-400 sm:flex-row">
              <p>© {new Date().getFullYear()} שי דלתות יוקרה. כל הזכויות שמורות.</p>
              <p>פותחים דלת לאיכות</p>
            </div>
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
      className="grid h-10 w-10 place-items-center rounded-xl border border-white/12 bg-white/5 text-slate-300 transition-all hover:scale-105 hover:bg-white/15 hover:text-white active:scale-95"
    >
      {children}
    </a>
  );
}
