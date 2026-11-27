import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRouteWithContext,
  useLocation,
  useRouter,
} from "@tanstack/react-router";

import { AccessibilityMenu } from "@/components/site/AccessibilityMenu";
import appCss from "../styles.css?url";

const SITE_URL = "https://shaydoors.co.il";
const OG_IMAGE =
  "https://res.cloudinary.com/dkgx2zv2g/image/upload/f_auto,q_auto,w_1600/v1754534561/WhatsApp_Image_2025-08-06_at_22.39.05_nzflv4.jpg";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#business`,
  name: "שי דלתות יוקרה",
  url: SITE_URL,
  image: OG_IMAGE,
  slogan: "פותחים דלת לאיכות",
  telephone: "+972525085086",
  email: "shayshitrit1974@gmail.com",
  areaServed: "IL",
  addressCountry: "IL",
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
  sameAs: ["https://www.facebook.com/shay.shitrit.9", "https://wa.me/972525085086"],
};

function NotFoundComponent() {
  return (
    <main
      id="main"
      className="relative flex min-h-[100dvh] items-center bg-[color:var(--ink)] px-5 text-white sm:px-8"
    >
      <div className="mx-auto w-full max-w-5xl">
        <p className="font-display text-[7rem] leading-none text-[color:var(--brand-soft)]/25 sm:text-[11rem]">
          404
        </p>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl">הדלת הזאת לא מובילה לשום מקום.</h1>
        <p className="mt-4 max-w-md leading-8 text-white/65">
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
            className="press inline-flex min-h-12 items-center rounded-xl border border-white/20 px-6 font-medium text-white/85 transition hover:border-white/40 hover:text-white"
          >
            לגלריית העבודות
          </Link>
          <a
            href="tel:+972525085086"
            className="inline-flex min-h-12 items-center px-2 font-medium text-[color:var(--brand-soft)] underline-offset-4 hover:underline"
          >
            052-508-5086
          </a>
        </div>
      </div>
    </main>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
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
        <p className="mt-3 leading-8 text-[color:var(--ink)]/65">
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
      { name: "theme-color", content: "#141b2d" },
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
        href: "https://fonts.googleapis.com/css2?family=Frank+Ruhl+Libre:wght@500;700;900&family=Heebo:wght@400;500;600;700&display=swap",
      },
      { rel: "manifest", href: "/site.webmanifest" },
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
  const location = useLocation();

  return (
    <QueryClientProvider client={queryClient}>
      <div key={location.pathname} className="page-shell">
        <Outlet />
      </div>
      <AccessibilityMenu />
    </QueryClientProvider>
  );
}
