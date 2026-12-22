export type GalleryCategory =
  | "line-zero-aluminum"
  | "line-zero-porcelain"
  | "line-zero-glass"
  | "entrance-modern"
  | "entrance-provence"
  | "synagogue"
  | "front-views"
  | "special";

export type GalleryItem = {
  id: string;
  url: string;
  category: GalleryCategory;
};

export type CategoryMeta = {
  key: GalleryCategory;
  label: string;
  shortLabel: string;
  tagline: string;
  coverUrl: string;
  count: number;
};

export function cloudinaryUrl(url: string, transforms: string): string {
  if (!url.includes("res.cloudinary.com") || !url.includes("/upload/")) return url;
  const [prefix, rest] = url.split("/upload/");
  // Keep version segment or strip prior transforms cleanly without doubling
  const segments = rest.split("/");
  const vIdx = segments.findIndex((seg) => /^v\d+$/.test(seg));
  const tail = vIdx >= 0 ? segments.slice(vIdx).join("/") : segments[segments.length - 1];
  return `${prefix}/upload/${transforms}/${tail}`;
}

export const HERO_SHOWCASE_DOORS: {
  id: string;
  title: string;
  label: string;
  spec: string;
  alt: string;
  category: GalleryCategory;
  url: string;
}[] = [
  {
    id: "aluminum",
    title: "אלומיניום",
    label: "אלומיניום קו אפס",
    spec: "שלבים דמויי עץ · עמידות מלאה לחוץ",
    alt: "דלת קו אפס וקיר בחיפוי אלומיניום דמוי עץ",
    category: "line-zero-aluminum",
    url: "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540865/21_e25fjn.jpg",
  },
  {
    id: "porcelain",
    title: "פורצלן",
    label: "פורצלן קו אפס",
    spec: "לוחות אבן גדולים שממשיכים את הקיר",
    alt: "דלת קו אפס בקיר פורצלן כהה",
    category: "line-zero-porcelain",
    url: "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534259/WhatsApp_Image_2025-08-06_at_21.49.38_lrxcgv.jpg",
  },
  {
    id: "glass",
    title: "זכוכית",
    label: "זכוכית קו אפס",
    spec: "זכוכית מחוסמת כהה עם פרופיל כסף",
    alt: "דלת קו אפס בחיפוי זכוכית כהה",
    category: "line-zero-glass",
    url: "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534579/WhatsApp_Image_2025-08-06_at_22.12.29_hnwmls.jpg",
  },
  {
    id: "modern",
    title: "כניסה",
    label: "דלת כניסה מודרנית",
    spec: "ייצור והתקנה אישית · פסי נירוסטה וידית אורך",
    alt: "דלת כניסה מודרנית כהה עם פסי נירוסטה וידית משיכה ארוכה",
    category: "entrance-modern",
    url: "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754533669/WhatsApp_Image_2025-08-06_at_22.35.22_1_wwkiqf.jpg",
  },
];

export const CATEGORY_LABELS: Record<GalleryCategory, string> = {
  "line-zero-aluminum": "קו אפס אלומיניום",
  "line-zero-porcelain": "קו אפס פורצלן",
  "line-zero-glass": "קו אפס זכוכית",
  "entrance-modern": "דלתות כניסה מודרניות",
  "entrance-provence": "דלתות פרובנס",
  synagogue: "בתי כנסת",
  "front-views": "חזיתות וחיפוי קיר",
  special: "עבודות מיוחדות",
};

export const CATEGORY_META: CategoryMeta[] = [
  {
    key: "line-zero-aluminum",
    label: "קו אפס אלומיניום",
    shortLabel: "אלומיניום",
    tagline: "קווים נקיים ועמידות מלאה לחוץ",
    coverUrl: "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540882/32_rrdodm.jpg",
    count: 49,
  },
  {
    key: "line-zero-porcelain",
    label: "קו אפס פורצלן",
    shortLabel: "פורצלן",
    tagline: "דלת אחידה שנבלעת בקיר הפורצלן",
    coverUrl: "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534251/WhatsApp_Image_2025-08-06_at_21.49.34_jgblmf.jpg",
    count: 25,
  },
  {
    key: "line-zero-glass",
    label: "קו אפס זכוכית",
    shortLabel: "זכוכית",
    tagline: "זכוכית מחוסמת בעומק וברק מדויק",
    coverUrl: "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534605/WhatsApp_Image_2025-08-06_at_22.12.35_lqvlmp.jpg",
    count: 19,
  },
  {
    key: "entrance-modern",
    label: "דלתות כניסה מודרניות",
    shortLabel: "כניסה מודרנית",
    tagline: "כניסות מרשימות בתפירה אישית",
    coverUrl: "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754533669/WhatsApp_Image_2025-08-06_at_22.35.22_1_wwkiqf.jpg",
    count: 28,
  },
  {
    key: "entrance-provence",
    label: "דלתות פרובנס",
    shortLabel: "כניסה פרובנס",
    tagline: "חמימות קלאסית עם ביצוע מודרני",
    coverUrl: "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754541836/17_bn4n6u.jpg",
    count: 18,
  },
  {
    key: "synagogue",
    label: "בתי כנסת",
    shortLabel: "בתי כנסת",
    tagline: "דלתות גדולות בעבודת אומנות",
    coverUrl: "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534572/WhatsApp_Image_2025-08-06_at_22.39.03_1_v5e80c.jpg",
    count: 11,
  },
  {
    key: "front-views",
    label: "חזיתות וחיפוי קיר",
    shortLabel: "חזיתות וחיפוי קיר",
    tagline: "חיפוי קיר ודלת בקו אחיד אחד",
    coverUrl: "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754535074/WhatsApp_Image_2025-08-06_at_22.53.08_mnsirb.jpg",
    count: 11,
  },
  {
    key: "special",
    label: "עבודות מיוחדות",
    shortLabel: "מיוחדות",
    tagline: "פתרונות מותאמים לפתחים מורכבים",
    coverUrl: "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754535056/WhatsApp_Image_2025-08-06_at_22.49.24_tvzl5v.jpg",
    count: 19,
  },
];

export const VALID_CATEGORIES = new Set<string>(CATEGORY_META.map((c) => c.key));


export const TOTAL_GALLERY_COUNT = CATEGORY_META.reduce((sum, c) => sum + c.count, 0);
