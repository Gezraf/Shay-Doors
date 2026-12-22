import { createFileRoute } from "@tanstack/react-router";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { Nav } from "@/components/site/Nav";
import { HERO_SHOWCASE_DOORS } from "@/data/gallery";
import { SITE_URL, breadcrumbs, jsonLd, pageHead } from "@/lib/seo";

const DESCRIPTION =
  "הצעת מחיר לדלת קו אפס, לדלת כניסה מעוצבת או לחיפוי חזית. שלחו תמונה של הפתח בוואטסאפ או התקשרו לשי: 052-508-5086. שירות בכל הארץ.";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead({
      path: "/contact",
      title: "הצעת מחיר לדלת קו אפס ולדלת כניסה | שי דלתות יוקרה",
      description: DESCRIPTION,
      image: HERO_SHOWCASE_DOORS[1].url,
    }),
  component: ContactPage,
});

const schema = jsonLd([
  {
    "@type": "ContactPage",
    "@id": `${SITE_URL}/contact#page`,
    url: `${SITE_URL}/contact`,
    name: "צרו קשר",
    description: DESCRIPTION,
    inLanguage: "he-IL",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    mainEntity: { "@id": `${SITE_URL}/#business` },
  },
  breadcrumbs({ name: "צרו קשר", path: "/contact" }),
]);

function ContactPage() {
  return (
    <main id="main" className="min-h-[100dvh] bg-[color:var(--surface)] text-foreground">
      <script {...schema} />
      <Nav />
      <Contact />
      <Footer hideCta />
    </main>
  );
}
