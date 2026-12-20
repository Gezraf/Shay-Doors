import { createFileRoute } from "@tanstack/react-router";
import { ScrollVelocity } from "@/components/reactbits/ScrollVelocity";
import { About } from "@/components/site/About";
import { FAQSection, FAQS } from "@/components/site/FAQSection";
import { FeaturedShowcase } from "@/components/site/FeaturedShowcase";
import { Footer } from "@/components/site/Footer";
import { Hero } from "@/components/site/Hero";
import { MaterialsShowcase } from "@/components/site/MaterialsShowcase";
import { Nav } from "@/components/site/Nav";
import { ProcessTimeline } from "@/components/site/ProcessTimeline";
import { Services } from "@/components/site/Services";
import { Testimonials } from "@/components/site/Testimonials";

const PAGE_URL = "https://shaydoors.co.il/";

const TICKER_ITEMS = [
  "דלתות קו־אפס",
  "חיפוי אלומיניום",
  "גרניט פורצלן",
  "זכוכית אדריכלית",
  "דלתות כניסה מעוצבות",
  "בתי כנסת",
  "צירים נסתרים",
  "התקנה אישית",
  "אחריות מלאה",
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "שי דלתות יוקרה — דלתות קו־אפס בעיצוב אישי" },
      {
        name: "description",
        content:
          "שי דלתות יוקרה מתמחה בייצור והתקנה של דלתות קו־אפס, חיפויי חזית ודלתות כניסה מעוצבות. פותחים דלת לאיכות.",
      },
      { property: "og:title", content: "שי דלתות יוקרה — פותחים דלת לאיכות" },
      {
        property: "og:description",
        content: "דלתות קו־אפס, חיפויי אלומיניום, פורצלן וזכוכית בייצור והתקנה אישית.",
      },
      { property: "og:url", content: PAGE_URL },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }],
  }),
  component: Index,
});

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

function Index() {
  return (
    <main id="main" className="min-h-[100dvh] bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Nav />
      <Hero />
      <ScrollVelocity items={TICKER_ITEMS} />
      <FeaturedShowcase />
      <MaterialsShowcase />
      <Services />
      <ProcessTimeline />
      <About />
      <Testimonials />
      <FAQSection />
      <Footer />
    </main>
  );
}
