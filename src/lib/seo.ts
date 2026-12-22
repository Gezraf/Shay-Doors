/** Must match the host Vercel serves. The bare domain redirects here. */
export const SITE_URL = "https://www.shaydoors.co.il";

type PageHead = { path: string; title: string; description: string; image: string };

/** Title, description, canonical and social tags for one page */
export function pageHead({ path, title, description, image }: PageHead) {
  const url = `${SITE_URL}${path}`;
  const ogImage = image.replace(
    /\/upload\/.*?(v\d+\/)/,
    "/upload/f_jpg,q_auto,w_1200,h_630,c_fill/$1",
  );
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:image", content: ogImage },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: ogImage },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

export function breadcrumbs(...trail: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "דף הבית", path: "/" }, ...trail].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

/** JSON-LD script tag. `<` is escaped so text can never close the tag. */
export function jsonLd(graph: object[]) {
  return {
    type: "application/ld+json",
    dangerouslySetInnerHTML: {
      __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(
        /</g,
        "\\u003c",
      ),
    },
  };
}
