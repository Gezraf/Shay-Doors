import { useRef, useState } from "react";
import { animate } from "animejs";
import { ArrowLeft, Check, Clock, Copy, Mail, Phone } from "lucide-react";
import { BlurText } from "@/components/reactbits/BlurText";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { useMotionEnabled } from "@/hooks/use-motion";
import { WhatsAppIcon } from "./WhatsAppIcon";

function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-3 text-sm font-semibold tracking-[0.06em] text-[color:var(--brand)]">
      <span className="h-px w-8 bg-[color:var(--brand)]" />
      {children}
      <span className="h-px w-8 bg-[color:var(--brand)]" />
    </div>
  );
}

const PROJECT_TYPES = [
  "דלת קו אפס",
  "חיפוי חזית",
  "דלת כניסה",
  "בית כנסת",
  "פרויקט מיוחד",
] as const;

const PROJECT_STAGES = ["בנייה חדשה", "שיפוץ", "החלפת דלת קיימת"] as const;

export function Contact() {
  const [selectedType, setSelectedType] = useState<string>(PROJECT_TYPES[0]);
  const [selectedStage, setSelectedStage] = useState<string>(PROJECT_STAGES[0]);
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const formRef = useRef<HTMLFormElement>(null);
  const motionEnabled = useMotionEnabled();

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = (data.get("name") || "").toString().trim();
    const phone = (data.get("phone") || "").toString().trim();
    const nextErrors: Record<string, string> = {};

    if (name.length < 2) nextErrors.name = "נא למלא שם מלא.";
    if (!/^0\d{8,9}$/.test(phone.replace(/[\s-]/g, ""))) {
      nextErrors.phone = "מספר הטלפון לא תקין. לדוגמה: 052-1234567";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      if (motionEnabled && formRef.current) {
        animate(formRef.current, {
          translateX: [0, -8, 8, -4, 4, 0],
          duration: 380,
          ease: "outCubic",
        });
      }
      event.currentTarget
        .querySelector<HTMLInputElement>(`[name="${Object.keys(nextErrors)[0]}"]`)
        ?.focus();
      return;
    }

    const email = (data.get("email") || "").toString().trim();
    const message = (data.get("message") || "").toString().trim();
    const lines = [
      `שלום שי, שמי ${name}.`,
      `סוג הפרויקט: ${selectedType}`,
      `שלב הפרויקט: ${selectedStage}`,
      `טלפון: ${phone}`,
    ];
    if (email) lines.push(`אימייל: ${email}`);
    if (message) lines.push(`פרטים נוספים: ${message}`);

    const url = `https://wa.me/972525085086?text=${encodeURIComponent(lines.join("\n"))}`;
    setWhatsappUrl(url);

    // Open WhatsApp safely without losing direct link fallback on mobile Safari
    window.open(url, "_blank", "noopener,noreferrer");
  }

  async function handleCopyPhone() {
    try {
      await navigator.clipboard.writeText("052-508-5086");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored cleanly
    }
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[color:var(--surface)] pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      {/* Subtle oversized architectural watermark statement */}
      <div
        aria-hidden
        className="pointer-events-none select-none overflow-hidden text-center font-display text-[3.2rem] leading-none font-black tracking-tight text-[color:var(--brand)]/[0.035] sm:text-[6rem] lg:text-[8rem]"
      >
        שי דלתות יוקרה
      </div>

      <div className="relative mx-auto -mt-6 max-w-7xl px-5 sm:-mt-10 sm:px-8">
        <div className="mx-auto mb-8 max-w-3xl text-center sm:mb-10">
          <SectionEyebrow>נדבר?</SectionEyebrow>
          <h1 className="mt-4 font-display text-4xl leading-[1.08] font-bold text-[color:var(--ink)] sm:text-5xl lg:text-6xl">
            <BlurText text="בואו נתחיל את" immediate />{" "}
            <span className="text-brand-gradient-light">הפרויקט שלכם.</span>
          </h1>
          <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
            השאירו פרטים ונחזור אליכם בוואטסאפ או בטלפון עם הצעת מחיר מסודרת.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Contact info cards (RTL right) */}
          <aside className="space-y-4 lg:col-span-5">
            <SpotlightCard variant="light" className="rounded-[1.5rem] p-5">
              <div className="flex items-center justify-between gap-3">
                <a
                  href="tel:+972525085086"
                  className="group flex min-w-0 flex-1 items-center gap-4"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[color:var(--brand)]/10 text-[color:var(--brand)] transition-transform group-hover:scale-105">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-slate-500">חייגו ישירות</div>
                    <div
                      dir="ltr"
                      className="mt-1 truncate text-right font-display text-lg font-bold text-[color:var(--ink)] transition-colors group-hover:text-[color:var(--brand)]"
                    >
                      052-508-5086
                    </div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  aria-label="העתקת מספר טלפון"
                  className="press inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 bg-[color:var(--surface)] px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-[color:var(--brand)] hover:text-[color:var(--brand)]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      הועתק
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      העתקה
                    </>
                  )}
                </button>
              </div>
            </SpotlightCard>

            <ContactRow
              icon={WhatsAppIcon}
              label="וואטסאפ מיידי"
              value="שלחו הודעה ישירה לשי"
              href="https://wa.me/972525085086"
              external
            />
            <ContactRow
              icon={Mail}
              label="דוא״ל"
              value="shayshitrit1974@gmail.com"
              href="mailto:shayshitrit1974@gmail.com"
              ltr
            />

            <SpotlightCard variant="light" className="rounded-[1.5rem] p-6">
              <div className="flex items-center gap-2 text-sm font-bold text-[color:var(--brand)]">
                <Clock className="h-4 w-4" /> שעות פעילות
              </div>
              <div className="mt-4 grid grid-cols-2 gap-y-2.5 text-sm text-slate-700">
                <span>ראשון – חמישי</span>
                <span dir="ltr" className="text-left font-semibold tabular-nums">
                  07:30 – 19:00
                </span>
                <span>שישי</span>
                <span dir="ltr" className="text-left font-semibold tabular-nums">
                  07:30 – 12:00
                </span>
              </div>
            </SpotlightCard>
          </aside>

          {/* Enhanced Form (RTL left) */}
          <form
            ref={formRef}
            onSubmit={onSubmit}
            noValidate
            className="grid gap-6 self-start rounded-[1.8rem] border border-slate-200/90 bg-white p-6 shadow-soft sm:p-8 lg:col-span-7"
          >
            {/* Quick Project Type Chips */}
            <div>
              <div className="mb-2.5 text-sm font-bold text-[color:var(--ink)]">
                סוג הפרויקט
              </div>
              <div className="flex flex-wrap gap-2">
                {PROJECT_TYPES.map((type) => {
                  const selected = selectedType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setSelectedType(type)}
                      className={`press rounded-full border px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                        selected
                          ? "border-[color:var(--brand)] bg-[color:var(--brand)] text-white shadow-sm"
                          : "border-slate-200 bg-[color:var(--surface)] text-slate-700 hover:border-[color:var(--brand)]/50 hover:text-[color:var(--brand)]"
                      }`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quick Project Stage Chips */}
            <div>
              <div className="mb-2.5 text-sm font-bold text-[color:var(--ink)]">
                שלב הפרויקט
              </div>
              <div className="flex flex-wrap gap-2">
                {PROJECT_STAGES.map((stage) => {
                  const selected = selectedStage === stage;
                  return (
                    <button
                      key={stage}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setSelectedStage(stage)}
                      className={`press rounded-full border px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                        selected
                          ? "border-[color:var(--brand)] bg-[color:var(--surface-tint)] text-[color:var(--brand-strong)]"
                          : "border-slate-200 bg-white text-slate-600 hover:border-[color:var(--brand)]/40 hover:text-[color:var(--ink)]"
                      }`}
                    >
                      {stage}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                label="שם מלא *"
                name="name"
                required
                placeholder="לדוגמה: מיכל אברהמי"
                error={errors.name}
              />
              <Field
                label="טלפון *"
                name="phone"
                type="tel"
                required
                ltr
                placeholder="052-6143870"
                error={errors.phone}
              />
            </div>

            <Field
              label="אימייל (לא חובה)"
              name="email"
              type="email"
              ltr
              placeholder="michal.a@gmail.com"
            />

            <div>
              <label
                htmlFor="field-message"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                פרויקט / הערות
              </label>
              <textarea
                id="field-message"
                name="message"
                rows={4}
                placeholder="ספרו בקצרה על הפתח, מידות משוערות, עיר או לוחות זמנים..."
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-right outline-none transition focus:border-[color:var(--brand)] focus:ring-2 focus:ring-[color:var(--brand)]/20"
              />
            </div>

            <button
              type="submit"
              className="press inline-flex min-h-13 items-center justify-center gap-2.5 rounded-xl bg-[#25D366] px-7 py-4 text-base font-bold text-white shadow-[0_12px_28px_-10px_rgba(37,211,102,0.75)] transition hover:-translate-y-0.5 hover:brightness-105"
            >
              <WhatsAppIcon className="h-5 w-5" />
              שליחה בוואטסאפ
              <ArrowLeft className="h-4 w-4" />
            </button>

            {whatsappUrl && (
              <div
                role="status"
                className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
              >
                <p className="font-semibold">
                  הפנייה מוכנה ונפתחה בחלון וואטסאפ!
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1 font-bold text-emerald-700 underline underline-offset-4 hover:text-emerald-800"
                >
                  לחצו כאן אם וואטסאפ לא נפתח אוטומטית
                  <ArrowLeft className="h-3.5 w-3.5" />
                </a>
              </div>
            )}

            <p className="text-xs leading-6 text-slate-500">
              בלחיצה על שליחה את/ה מאשר/ת לנו לחזור אליך לגבי הפנייה.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  ltr,
  placeholder,
  error,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  ltr?: boolean;
  placeholder?: string;
  error?: string;
}) {
  const id = `field-${name}`;
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-slate-700">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        dir={ltr ? "ltr" : "rtl"}
        placeholder={placeholder}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`w-full rounded-xl border bg-white px-4 py-3 text-right outline-none transition placeholder:text-right focus:ring-2 ${
          error
            ? "border-[color:var(--destructive)] focus:ring-[color:var(--destructive)]/20"
            : "border-slate-200 focus:border-[color:var(--brand)] focus:ring-[color:var(--brand)]/20"
        }`}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-[color:var(--destructive)]">
          {error}
        </p>
      )}
    </div>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
  href,
  external,
  ltr,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  href: string;
  external?: boolean;
  ltr?: boolean;
}) {
  return (
    <SpotlightCard variant="light" className="rounded-[1.5rem]">
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className="group flex items-center justify-between gap-3 p-5"
      >
        <div className="flex min-w-0 items-center gap-4">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[color:var(--brand)]/10 text-[color:var(--brand)] transition-transform group-hover:scale-105">
            <Icon className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <div className="text-xs font-medium text-slate-500">{label}</div>
            <div
              dir={ltr ? "ltr" : "rtl"}
              className="mt-1 truncate text-right font-display text-base font-bold text-[color:var(--ink)] transition-colors group-hover:text-[color:var(--brand)] sm:text-lg"
            >
              {value}
            </div>
          </div>
        </div>
        <ArrowLeft className="h-5 w-5 shrink-0 text-[color:var(--brand)] transition-transform group-hover:-translate-x-1" />
      </a>
    </SpotlightCard>
  );
}
