import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { FAQList } from "@/components/site/FAQSection";
import { Footer } from "@/components/site/Footer";
import { Gallery } from "@/components/site/Gallery";
import { Nav } from "@/components/site/Nav";
import { Words, order } from "@/components/site/Reveal";
import { DOOR_PAGES } from "@/data/doorPages";
import { CATEGORY_META, type GalleryCategory, cloudinaryUrl } from "@/data/gallery";
import { GALLERY_IMAGES } from "@/data/galleryImages";
import { SITE_URL, breadcrumbs, faqSchema, jsonLd, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/doors/$slug")({
  loader: ({ params }) => {
    const meta = CATEGORY_META.find((c) => c.key === params.slug);
    if (!meta) throw notFound();
    return { slug: meta.key };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const page = DOOR_PAGES[loaderData.slug];
    const cover = CATEGORY_META.find((c) => c.key === loaderData.slug)!.coverUrl;
    return pageHead({
      path: `/doors/${loaderData.slug}`,
      title: page.title,
      description: page.description,
      image: cover,
    });
  },
  component: DoorPageRoute,
});

function schema(slug: GalleryCategory) {
  const page = DOOR_PAGES[slug];
  const url = `${SITE_URL}/doors/${slug}`;
  return jsonLd([
    {
      "@type": "CollectionPage",
      "@id": `${url}#page`,
      url,
      name: page.h1,
      description: page.description,
      inLanguage: "he-IL",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: { "@id": `${url}#service` },
      image: GALLERY_IMAGES.filter((i) => i.category === slug)
        .slice(0, 12)
        .map((item, i) => ({
          "@type": "ImageObject",
          contentUrl: cloudinaryUrl(item.url, "f_auto,q_auto,w_1600"),
          name: `${page.alt}, עבודה ${i + 1}`,
          creditText: "שי דלתות יוקרה",
        })),
    },
    {
      "@type": "Service",
      "@id": `${url}#service`,
      name: page.h1,
      serviceType: page.h1,
      description: page.intro,
      areaServed: { "@type": "Country", name: "Israel" },
      provider: { "@id": `${SITE_URL}/#business` },
    },
    faqSchema(page.faq),
    breadcrumbs(
      { name: "גלריית עבודות", path: "/gallery" },
      { name: page.h1, path: `/doors/${slug}` },
    ),
  ]);
}

function DoorPageRoute() {
  const { slug } = Route.useLoaderData();
  const page = DOOR_PAGES[slug];

  return (
    <main id="main" className="min-h-[100dvh] bg-white text-foreground">
      <script {...schema(slug)} />
      <Nav />
      <header className="mx-auto max-w-7xl px-5 pt-28 pb-8 sm:px-8 sm:pt-36 sm:pb-12">
        <nav aria-label="מיקום באתר" className="text-sm text-slate-600">
          <ol className="flex flex-wrap gap-2">
            <li>
              <Link to="/" className="hover:text-[color:var(--brand)]">
                דף הבית
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link to="/gallery" className="hover:text-[color:var(--brand)]">
                גלריית עבודות
              </Link>
            </li>
          </ol>
        </nav>
        <h1 className="mt-4 max-w-4xl font-display text-4xl leading-[1.08] text-[color:var(--ink)] sm:text-6xl">
          <Words text={page.h1} />
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">{page.intro}</p>
      </header>

      <Gallery key={slug} category={slug} />

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-12">
        <div className="space-y-10 lg:col-span-5">
          {page.sections.map((s, i) => (
            <div key={s.heading} data-reveal="up" style={order(i)}>
              <h2 className="font-display text-2xl text-[color:var(--ink)] sm:text-3xl">
                {s.heading}
              </h2>
              <p className="mt-3 max-w-[60ch] leading-8 text-slate-600">{s.text}</p>
            </div>
          ))}
        </div>
        <div className="lg:col-span-7">
          <h2 className="font-display text-2xl text-[color:var(--ink)] sm:text-3xl">
            שאלות נפוצות
          </h2>
          <FAQList items={page.faq} />
        </div>
      </section>
      <Footer />
    </main>
  );
}
