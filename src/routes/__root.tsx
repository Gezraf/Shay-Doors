import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRouteWithContext,
  useRouter,
} from "@tanstack/react-router";

import { AccessibilityMenu } from "@/components/site/AccessibilityMenu";
import { ClickSpark } from "@/components/reactbits/ClickSpark";
import { useWheelScrollBoost } from "@/hooks/use-motion";
import appCss from "../styles.css?url";

const SITE_URL = "https://shaydoors.co.il";
const OG_IMAGE =
  "https://res.cloudinary.com/dkgx2zv2g/image/upload/f_auto,q_auto,w_1600/v1754534259/WhatsApp_Image_2025-08-06_at_21.49.38_lrxcgv.jpg";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "שי דלתות יוקרה",
      alternateName: ["Shay Luxury Doors", "שי דלתות", "שי דלתות קו אפס"],
      inLanguage: "he-IL",
      publisher: { "@id": `${SITE_URL}/#business` },
    },
    {
      "@type": ["HomeAndConstructionBusiness", "LocalBusiness"],
      "@id": `${SITE_URL}/#business`,
      name: "שי דלתות יוקרה",
      alternateName: ["Shay Luxury Doors", "שי דלתות", "שי דלתות קו אפס"],
      url: SITE_URL,
      image: OG_IMAGE,
      logo: `${SITE_URL}/logo.svg`,
      slogan: "פותחים דלת לאיכות",
      description:
        "שי דלתות יוקרה — למעלה מ־20 שנות ניסיון ומעל 5,000 פרויקטים בייצור והתקנה אישית של דלתות קו־אפס, חיפויי אלומיניום, גרניט פורצלן וזכוכית אדריכלית, דלתות כניסה מודרניות ופרובנס ודלתות לבתי כנסת. מדידה, ייצור והתקנה ישירות על ידי שי בכל הארץ עם אחריות מלאה.",
      telephone: "+972525085086",
      email: "shayshitrit1974@gmail.com",
      address: {
        "@type": "PostalAddress",
        addressCountry: "IL",
      },
      areaServed: [
        { "@type": "Country", name: "Israel" },
        { "@type": "AdministrativeArea", name: "מרכז" },
        { "@type": "AdministrativeArea", name: "שרון" },
        { "@type": "AdministrativeArea", name: "ירושלים" },
        { "@type": "AdministrativeArea", name: "שפלה" },
        { "@type": "AdministrativeArea", name: "צפון" },
        { "@type": "AdministrativeArea", name: "דרום" },
      ],
      knowsAbout: [
        "דלתות קו־אפס",
        "דלתות קו אפס",
        "חיפוי חזית אלומיניום",
        "חיפוי גרניט פורצלן",
        "חיפוי זכוכית אדריכלית",
        "דלתות כניסה מעוצבות",
        "דלתות פרובנס",
        "דלתות לבתי כנסת",
        "משקוף סמוי",
        "צירים נסתרים",
        "Flush Zero-Line Doors",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+972-52-508-5086",
        contactType: "sales",
        availableLanguage: ["Hebrew"],
        areaServed: "IL",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
          opens: "07:30",
          closes: "19:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Friday",
          opens: "07:30",
          closes: "12:00",
        },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "שירותים ומוצרים — שי דלתות יוקרה",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "דלתות קו־אפס",
              description:
                "דלתות עם משקוף סמוי וצירים נסתרים המשתלבות בקו אפס מושלם עם הקיר.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "חיפויי אלומיניום לחזית",
              description:
                "פרופילי אלומיניום אדריכלי בעיבוד מדויק וצביעה בתנור לעמידות מלאה בתנאי חוץ.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "חיפויי גרניט פורצלן",
              description:
                "לוחות פורצלן מונוליטיים שממזגים את הדלת בתוך חיפוי הקיר והחזית.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "חיפויי זכוכית אדריכלית",
              description:
                "זכוכית מחוסמת ובטיחותית בגוונים כהים, מעושנים או חלביים בקו נקי.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "דלתות כניסה מודרניות ופרובנס",
              description:
                "תפירה אישית מלאה לבתים פרטיים, וילות ופנטהאוזים ממדידה ועד התקנה.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "דלתות לבתי כנסת ופרויקטים מיוחדים",
              description:
                "פתרונות ייחודיים לפתחים גדולים, חזיתות מורכבות ופרויקטים קהילתיים.",
            },
          },
        ],
      },
      review: [
        {
          "@type": "Review",
          author: { "@type": "Person", name: "ענת ויואב" },
          reviewBody:
            "פנינו לשי אחרי שראינו עבודה אצל חברים. הוא הגיע, הקשיב, ותוך זמן קצר התקין לנו דלת קו־אפס שכולם עוצרים להסתכל עליה.",
          locationCreated: { "@type": "Place", name: "רעננה" },
        },
        {
          "@type": "Review",
          author: { "@type": "Person", name: "ליאור כהן" },
          reviewBody:
            "מקצוען אמיתי. ראינו פרטים שלא ידענו לבקש. הגימור פשוט מדויק, וההתקנה הייתה נקייה ומהירה.",
          locationCreated: { "@type": "Place", name: "תל אביב" },
        },
        {
          "@type": "Review",
          author: { "@type": "Person", name: "משפחת אסולין" },
          reviewBody:
            "השקעה שמרגישים בכל פעם שנכנסים הביתה. שירות אישי, חומרים מצוינים, והכי חשוב — עומד במילה שלו.",
          locationCreated: { "@type": "Place", name: "מודיעין" },
        },
        {
          "@type": "Review",
          author: { "@type": "Person", name: "הרב דוד" },
          reviewBody:
            "ביצענו פרויקט חזית מורכב לבית כנסת בקהילה. שי הציע פתרון יצירתי שאף אחד אחר לא חשב עליו, והתוצאה מרהיבה.",
          locationCreated: { "@type": "Place", name: "ירושלים" },
        },
      ],
      sameAs: ["https://www.facebook.com/shay.shitrit.9", "https://wa.me/972525085086"],
    },
  ],
};

function NotFoundComponent() {
  return (
    <main
      id="main"
      className="obsidian-section relative flex min-h-[100dvh] items-center px-5 text-white sm:px-8"
    >
      <div className="hero-grid pointer-events-none absolute inset-0 opacity-30" aria-hidden />
      <div className="relative mx-auto w-full max-w-5xl">
        <p className="font-display text-[6.5rem] leading-none font-black text-brand-gradient opacity-30 sm:text-[11rem]">
          404
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold sm:text-5xl">
          הדלת הזאת לא מובילה לשום מקום.
        </h1>
        <p className="mt-4 max-w-md leading-8 text-slate-300/80">
          העמוד שחיפשתם לא קיים או שהועבר. אפשר לחזור לדף הבית, לעבור לגלריה או פשוט להתקשר.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link
            to="/"
            className="press btn-brand inline-flex min-h-12 items-center rounded-xl px-7 font-semibold"
          >
            חזרה לדף הבית
          </Link>
          <Link
            to="/gallery"
            className="press inline-flex min-h-12 items-center rounded-xl border border-white/15 bg-white/5 px-6 font-medium text-white/90 transition hover:border-sky-400/50 hover:bg-white/10"
          >
            לגלריית העבודות
          </Link>
          <a
            href="tel:+972525085086"
            className="inline-flex min-h-12 items-center px-2 font-medium text-[color:var(--brand-soft)] underline-offset-4 hover:underline"
            dir="ltr"
          >
            052-508-5086
          </a>
        </div>
      </div>
    </main>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <main
      id="main"
      className="flex min-h-[100dvh] items-center bg-[color:var(--surface)] px-5 sm:px-8"
    >
      <div className="mx-auto w-full max-w-xl">
        <h1 className="font-display text-3xl text-[color:var(--ink)] sm:text-4xl">
          העמוד לא נטען.
        </h1>
        <p className="mt-3 leading-8 text-slate-600">
          משהו השתבש אצלנו. נסו לטעון שוב, או חזרו לדף הבית.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="press btn-brand inline-flex min-h-12 items-center rounded-xl px-7 font-semibold"
          >
            נסו שוב
          </button>
          <a
            href="/"
            className="press inline-flex min-h-12 items-center rounded-xl border border-[color:var(--border)] bg-white px-6 font-medium text-[color:var(--ink)] transition hover:border-[color:var(--brand)]"
          >
            לדף הבית
          </a>
        </div>
      </div>
    </main>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "שי דלתות יוקרה — דלתות קו־אפס, חיפויי חזית ודלתות כניסה" },
      {
        name: "description",
        content:
          "שי דלתות יוקרה מתמחה בייצור והתקנה של דלתות קו־אפס, חיפויי אלומיניום, פורצלן וזכוכית ודלתות כניסה מעוצבות. שירות אישי, גימור מדויק והתקנה בכל הארץ.",
      },
      { name: "author", content: "שי דלתות יוקרה" },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { name: "theme-color", content: "#060A12" },
      { property: "og:site_name", content: "שי דלתות יוקרה" },
      { property: "og:title", content: "שי דלתות יוקרה — דלתות קו־אפס, חיפויי חזית ודלתות כניסה" },
      {
        property: "og:description",
        content: "דלתות קו־אפס, חיפויי חזית ודלתות כניסה מעוצבות בייצור והתקנה אישית.",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "he_IL" },
      { property: "og:url", content: SITE_URL },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "שי דלתות יוקרה — דלתות קו־אפס, חיפויי חזית ודלתות כניסה" },
      {
        name: "twitter:description",
        content: "דלתות קו־אפס, חיפויי חזית ודלתות כניסה מעוצבות בייצור והתקנה אישית.",
      },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Heebo:wght@400;500;600;700&family=Rubik:wght@400;500;600;700;800;900&display=swap",
      },
      { rel: "manifest", href: "/site.webmanifest" },
      { rel: "icon", type: "image/svg+xml", href: "/logo.svg" },
      { rel: "alternate", type: "text/plain", title: "LLMs Directory", href: "/llms.txt" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="he" dir="rtl">
      <head>
        <HeadContent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body>
        <a href="#main" className="skip-link">
          דלגו לתוכן
        </a>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  useWheelScrollBoost(1.55);

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
      <AccessibilityMenu />
      <ClickSpark />
    </QueryClientProvider>
  );
}
