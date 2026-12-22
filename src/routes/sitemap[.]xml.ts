import { createFileRoute } from "@tanstack/react-router";
import { DOOR_PAGES } from "@/data/doorPages";
import { CATEGORY_META, cloudinaryUrl } from "@/data/gallery";
import { GALLERY_IMAGES } from "@/data/galleryImages";
import { SITE_URL } from "@/lib/seo";

const LAST_MODIFIED = "2026-12-22";

const entry = (path: string, images: string[] = []) =>
  `<url><loc>${SITE_URL}${path}</loc><lastmod>${LAST_MODIFIED}</lastmod>${images
    .map(
      (url) =>
        `<image:image><image:loc>${cloudinaryUrl(url, "f_auto,q_auto,w_1600")}</image:loc></image:image>`,
    )
    .join("")}</url>`;

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        const urls = [
          entry(
            "/",
            CATEGORY_META.map((c) => c.coverUrl),
          ),
          entry("/gallery"),
          ...Object.keys(DOOR_PAGES).map((slug) =>
            entry(
              `/doors/${slug}`,
              GALLERY_IMAGES.filter((i) => i.category === slug).map((i) => i.url),
            ),
          ),
          entry("/contact"),
        ];
        return new Response(
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.join("\n")}\n</urlset>\n`,
          {
            headers: {
              "content-type": "application/xml; charset=utf-8",
              "cache-control": "public, max-age=3600",
            },
          },
        );
      },
    },
  },
});
