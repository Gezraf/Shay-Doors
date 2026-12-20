import { createFileRoute } from "@tanstack/react-router";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { Nav } from "@/components/site/Nav";

const PAGE_URL = "https://shaydoors.co.il/contact";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "צרו קשר — שי דלתות יוקרה" },
      {
        name: "description",
        content:
          "צרו קשר לקבלת הצעת מחיר עבור דלתות קו־אפס, חיפויי אלומיניום, פורצלן, זכוכית ודלתות כניסה מעוצבות. טלפון 052-508-5086.",
      },
      { property: "og:title", content: "צרו קשר — שי דלתות יוקרה" },
      {
        property: "og:description",
        content: "דברו איתנו לקבלת הצעת מחיר ולהתחלת הפרויקט שלכם.",
      },
      { property: "og:url", content: PAGE_URL },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }],
  }),
  component: ContactPage,
});

const contactSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": `${PAGE_URL}#page`,
      url: PAGE_URL,
      name: "צרו קשר — שי דלתות יוקרה",
      description:
        "יצירת קשר לקבלת הצעת מחיר עבור דלתות קו־אפס, חיפויי אלומיניום, פורצלן וזכוכית ודלתות כניסה מעוצבות.",
      inLanguage: "he-IL",
      isPartOf: { "@id": "https://shaydoors.co.il/#website" },
      mainEntity: { "@id": "https://shaydoors.co.il/#business" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "דף הבית", item: "https://shaydoors.co.il/" },
        { "@type": "ListItem", position: 2, name: "צרו קשר", item: PAGE_URL },
      ],
    },
  ],
};

function ContactPage() {
  return (
    <main id="main" className="min-h-[100dvh] bg-[color:var(--surface)] text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />
      <Nav />
      <Contact />
      <Footer hideCta />
    </main>
  );
}
