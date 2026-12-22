import { createFileRoute } from "@tanstack/react-router";
import { ScrollVelocity } from "@/components/reactbits/ScrollVelocity";
import { About } from "@/components/site/About";
import { Door3DShowcase } from "@/components/site/Door3DShowcase";
import { FAQSection, FAQS } from "@/components/site/FAQSection";
import { FeaturedShowcase } from "@/components/site/FeaturedShowcase";
import { Footer } from "@/components/site/Footer";
import { Hero } from "@/components/site/Hero";
import { MaterialsShowcase } from "@/components/site/MaterialsShowcase";
import { Nav } from "@/components/site/Nav";
import { ProcessTimeline } from "@/components/site/ProcessTimeline";
import { HERO_SHOWCASE_DOORS, cloudinaryUrl } from "@/data/gallery";
import { faqSchema, jsonLd, pageHead } from "@/lib/seo";

const TICKER = [
  "דלתות קו אפס",
  "חיפוי אלומיניום",
  "גרניט פורצלן",
  "זכוכית",
  "דלתות כניסה מעוצבות",
  "דלתות פרובנס",
  "בתי כנסת",
  "צירים נסתרים",
  "משקוף סמוי",
];

export const Route = createFileRoute("/")({
  head: () => {
    const heroUrl = HERO_SHOWCASE_DOORS[0].url;
    const base = pageHead({
      path: "/",
      title: "דלתות קו אפס ודלתות כניסה מעוצבות | שי דלתות יוקרה",
      description:
        "דלתות קו אפס, דלתות כניסה מעוצבות וחיפויי חזית מאלומיניום, פורצלן וזכוכית. מדידה, ייצור והתקנה אישית בכל הארץ, מעל 20 שנות ניסיון. קבלו הצעת מחיר.",
      image: heroUrl,
    });
    return {
      ...base,
      links: [
        ...base.links,
        {
          rel: "preload",
          as: "image",
          href: cloudinaryUrl(heroUrl, "f_auto,q_auto,w_1000,h_1200,c_fill"),
          imageSrcSet: `${cloudinaryUrl(heroUrl, "f_auto,q_auto,w_640,h_768,c_fill")} 640w, ${cloudinaryUrl(heroUrl, "f_auto,q_auto,w_1000,h_1200,c_fill")} 1000w, ${cloudinaryUrl(heroUrl, "f_auto,q_auto,w_1400,h_1680,c_fill")} 1400w`,
          imageSizes: "(min-width: 1024px) 50vw, 100vw",
          fetchPriority: "high",
        },
      ],
    };
  },
  component: Index,
});

function Index() {
  return (
    <main id="main" className="min-h-[100dvh] bg-background text-foreground">
      <script {...jsonLd([faqSchema(FAQS)])} />
      <Nav />
      <Hero />
      <ScrollVelocity items={TICKER} />
      <FeaturedShowcase />
      <Door3DShowcase />
      <About />
      <MaterialsShowcase />
      <ProcessTimeline />
      <FAQSection />
      <Footer />
    </main>
  );
}
