import { createFileRoute, redirect } from "@tanstack/react-router";
import { Footer } from "@/components/site/Footer";
import { Gallery } from "@/components/site/Gallery";
import { Nav } from "@/components/site/Nav";
import { Words } from "@/components/site/Reveal";
import { CATEGORY_META, VALID_CATEGORIES } from "@/data/gallery";
import { GALLERY_IMAGES } from "@/data/galleryImages";
import { SITE_URL, breadcrumbs, jsonLd, pageHead } from "@/lib/seo";

const DESCRIPTION = `${GALLERY_IMAGES.length} תמונות של דלתות קו אפס, דלתות כניסה מודרניות ופרובנס, דלתות לבתי כנסת וחיפויי חזית ששי התקין בכל הארץ.`;

export const Route = createFileRoute("/gallery")({
  validateSearch: (search: Record<string, unknown>): { cat?: string } =>
    typeof search.cat === "string" && VALID_CATEGORIES.has(search.cat) ? { cat: search.cat } : {},
  // Old ?cat= links now have a page of their own
  beforeLoad: ({ search }) => {
    if (search.cat) {
      throw redirect({ to: "/doors/$slug", params: { slug: search.cat }, statusCode: 301 });
    }
  },
  head: () =>
    pageHead({
      path: "/gallery",
      title: "גלריית דלתות כניסה וקו אפס | שי דלתות יוקרה",
      description: DESCRIPTION,
      image: CATEGORY_META[0].coverUrl,
    }),
  component: GalleryPage,
});

const schema = jsonLd([
  {
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/gallery#page`,
    url: `${SITE_URL}/gallery`,
    name: "גלריית עבודות",
    description: DESCRIPTION,
    inLanguage: "he-IL",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#business` },
    hasPart: CATEGORY_META.map((c) => ({ "@id": `${SITE_URL}/doors/${c.key}#page` })),
  },
  breadcrumbs({ name: "גלריית עבודות", path: "/gallery" }),
]);

function GalleryPage() {
  return (
    <main id="main" className="min-h-[100dvh] bg-white text-foreground">
      <script {...schema} />
      <Nav />
      <header className="mx-auto max-w-7xl px-5 pt-28 pb-8 sm:px-8 sm:pt-36 sm:pb-12">
        <h1 className="font-display text-4xl leading-[1.05] text-[color:var(--ink)] sm:text-6xl">
          <Words text="גלריית דלתות וחיפויים" />
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
          דלתות ששי התקין בבתים, בדירות ובבתי כנסת. לחצו על תמונה כדי להגדיל אותה ולשלוח לשי.
        </p>
      </header>
      <Gallery />
      <Footer />
    </main>
  );
}
