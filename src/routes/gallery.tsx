import { createFileRoute } from "@tanstack/react-router";
import { BlurText } from "@/components/reactbits/BlurText";
import { Footer } from "@/components/site/Footer";
import { Gallery } from "@/components/site/Gallery";
import { Nav } from "@/components/site/Nav";
import { CATEGORY_META, GALLERY_IMAGES, VALID_CATEGORIES } from "@/data/gallery";

const PAGE_URL = "https://shaydoors.co.il/gallery";

type GallerySearch = {
  cat?: string;
};

export const Route = createFileRoute("/gallery")({
  validateSearch: (search: Record<string, unknown>): GallerySearch => {
    const raw = typeof search.cat === "string" ? search.cat : undefined;
    return raw && VALID_CATEGORIES.has(raw) ? { cat: raw } : {};
  },
  head: () => ({
    meta: [
      { title: "גלריית עבודות — שי דלתות יוקרה" },
      {
        name: "description",
        content:
          "גלריית פרויקטים של שי דלתות יוקרה: דלתות קו־אפס, חיפויי אלומיניום, פורצלן וזכוכית, דלתות כניסה ועבודות מיוחדות.",
      },
      { property: "og:title", content: "גלריית עבודות — שי דלתות יוקרה" },
      {
        property: "og:description",
        content: "צפו ב־180 פרויקטים נבחרים של דלתות קו־אפס, חיפויי חזית ודלתות כניסה מעוצבות.",
      },
      { property: "og:url", content: PAGE_URL },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }],
  }),
  component: GalleryPage,
});

const gallerySchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${PAGE_URL}#page`,
      url: PAGE_URL,
      name: "גלריית עבודות — שי דלתות יוקרה",
      description: `גלריה של ${GALLERY_IMAGES.length} פרויקטים אמיתיים של דלתות קו־אפס, חיפויי אלומיניום, פורצלן וזכוכית, דלתות כניסה ובתי כנסת.`,
      inLanguage: "he-IL",
      isPartOf: { "@id": "https://shaydoors.co.il/#website" },
      about: { "@id": "https://shaydoors.co.il/#business" },
      hasPart: CATEGORY_META.map((cat) => ({
        "@type": "Collection",
        name: cat.label,
        description: cat.tagline,
        url: `${PAGE_URL}?cat=${cat.key}`,
        numberOfItems: cat.count,
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "דף הבית", item: "https://shaydoors.co.il/" },
        { "@type": "ListItem", position: 2, name: "גלריית עבודות", item: PAGE_URL },
      ],
    },
  ],
};

function GalleryPage() {
  const { cat } = Route.useSearch();

  return (
    <main id="main" className="min-h-[100dvh] bg-[color:var(--surface)] text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(gallerySchema) }}
      />
      <Nav />
      <div className="bg-white pt-24 pb-6 sm:pt-28 sm:pb-8">
        <div className="mx-auto max-w-7xl px-5 text-center sm:px-8">
          <div className="mx-auto mb-5 h-[3px] w-12 rounded-full bg-[color:var(--brand)]" />
          <h1 className="font-display text-4xl leading-[1.08] font-bold text-[color:var(--ink)] sm:text-5xl lg:text-6xl">
            <BlurText text="גלריית" immediate />{" "}
            <span className="text-brand-gradient-light">עבודות</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            סננו לפי קטגוריה כדי לראות עבודות אמיתיות מהשטח — מדלתות קו־אפס ועד חיפויי חזית וכניסות מעוצבות. לחצו על כל תמונה להגדלה ושליחה ישירה בוואטסאפ.
          </p>
        </div>
      </div>
      <Gallery initialCategory={cat} />
      <Footer />
    </main>
  );
}
