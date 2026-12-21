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
  previewUrls: string[];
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

export const HERO_AMBIENT_URL = cloudinaryUrl(
  "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1778512392/27_idzzop.png",
  "f_auto,q_auto,w_1920",
);

export const ABOUT_FEATURE_URL = cloudinaryUrl(
  "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534259/WhatsApp_Image_2025-08-06_at_21.49.38_lrxcgv.jpg",
  "f_auto,q_auto,w_1100",
);

export const HERO_SHOWCASE_DOORS: {
  id: string;
  title: string;
  spec: string;
  category: GalleryCategory;
  url: string;
}[] = [
  {
    id: "aluminum",
    title: "אלומיניום קו אפס",
    spec: "פרופיל סמוי · עמידות מלאה לחוץ",
    category: "line-zero-aluminum",
    url: "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540882/32_rrdodm.jpg",
  },
  {
    id: "porcelain",
    title: "פורצלן מונוליטי",
    spec: "גרניט פורצלן · עמיד לשמש ולשריטות",
    category: "line-zero-porcelain",
    url: "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534259/WhatsApp_Image_2025-08-06_at_21.49.38_lrxcgv.jpg",
  },
  {
    id: "glass",
    title: "זכוכית אדריכלית",
    spec: "זכוכית מחוסמת · קו נקי ועמוק",
    category: "line-zero-glass",
    url: "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534605/WhatsApp_Image_2025-08-06_at_22.12.35_lqvlmp.jpg",
  },
  {
    id: "modern",
    title: "דלת כניסה מודרנית",
    spec: "תפירה אישית · צירים נסתרים",
    category: "entrance-modern",
    url: "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754533669/WhatsApp_Image_2025-08-06_at_22.35.22_1_wwkiqf.jpg",
  },
];

export const CATEGORY_LABELS: Record<GalleryCategory, string> = {
  "line-zero-aluminum": "קו אפס · אלומיניום",
  "line-zero-porcelain": "קו אפס · פורצלן",
  "line-zero-glass": "קו אפס · זכוכית",
  "entrance-modern": "כניסה · מודרני",
  "entrance-provence": "כניסה · פרובנס",
  synagogue: "בתי כנסת",
  "front-views": "מבטי חזית",
  special: "עבודות מיוחדות",
};

export const CATEGORY_META: CategoryMeta[] = [
  {
    key: "line-zero-aluminum",
    label: "קו אפס · אלומיניום",
    shortLabel: "אלומיניום",
    tagline: "קווים נקיים ועמידות מלאה לחוץ",
    coverUrl: "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540882/32_rrdodm.jpg",
    previewUrls: ["https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540882/32_rrdodm.jpg","https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540878/30_b8entx.jpg","https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540872/31_irt65u.jpg","https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540865/21_e25fjn.jpg"],
    count: 49,
  },
  {
    key: "line-zero-porcelain",
    label: "קו אפס · פורצלן",
    shortLabel: "פורצלן",
    tagline: "דלת אחידה שנבלעת בקיר הפורצלן",
    coverUrl: "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534261/WhatsApp_Image_2025-08-06_at_21.49.39_gicemt.jpg",
    previewUrls: ["https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534261/WhatsApp_Image_2025-08-06_at_21.49.39_gicemt.jpg","https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534259/WhatsApp_Image_2025-08-06_at_21.49.38_lrxcgv.jpg","https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534255/WhatsApp_Image_2025-08-06_at_21.49.36_hw9mir.jpg","https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534251/WhatsApp_Image_2025-08-06_at_21.49.34_jgblmf.jpg"],
    count: 25,
  },
  {
    key: "line-zero-glass",
    label: "קו אפס · זכוכית",
    shortLabel: "זכוכית",
    tagline: "זכוכית מחוסמת בעומק וברק מדויק",
    coverUrl: "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534605/WhatsApp_Image_2025-08-06_at_22.12.35_lqvlmp.jpg",
    previewUrls: ["https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534605/WhatsApp_Image_2025-08-06_at_22.12.35_lqvlmp.jpg","https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534603/WhatsApp_Image_2025-08-06_at_22.12.34_2_ta9pmc.jpg","https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534606/WhatsApp_Image_2025-08-06_at_22.12.34_wygoiy.jpg","https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534602/WhatsApp_Image_2025-08-06_at_22.12.34_1_vpswga.jpg"],
    count: 19,
  },
  {
    key: "entrance-modern",
    label: "כניסה · מודרני",
    shortLabel: "כניסה מודרנית",
    tagline: "כניסות מרשימות בתפירה אישית",
    coverUrl: "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754533669/WhatsApp_Image_2025-08-06_at_22.35.22_1_wwkiqf.jpg",
    previewUrls: ["https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754533669/WhatsApp_Image_2025-08-06_at_22.35.22_1_wwkiqf.jpg","https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754533667/WhatsApp_Image_2025-08-06_at_22.35.21_2_dcawco.jpg","https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754533670/WhatsApp_Image_2025-08-06_at_22.35.22_2_s2v5at.jpg","https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754533667/WhatsApp_Image_2025-08-06_at_22.35.21_onmxy6.jpg"],
    count: 28,
  },
  {
    key: "entrance-provence",
    label: "כניסה · פרובנס",
    shortLabel: "כניסה פרובנס",
    tagline: "חמימות קלאסית עם ביצוע מודרני",
    coverUrl: "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754541836/17_bn4n6u.jpg",
    previewUrls: ["https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754541836/17_bn4n6u.jpg","https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754541908/22_iilpcf.jpg","https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754541831/21_f4oggx.jpg","https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754541825/20_ib4t2q.jpg"],
    count: 18,
  },
  {
    key: "synagogue",
    label: "בתי כנסת",
    shortLabel: "בתי כנסת",
    tagline: "דלתות גדולות בעבודת אומנות",
    coverUrl: "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534572/WhatsApp_Image_2025-08-06_at_22.39.03_1_v5e80c.jpg",
    previewUrls: ["https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534572/WhatsApp_Image_2025-08-06_at_22.39.03_1_v5e80c.jpg","https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534573/WhatsApp_Image_2025-08-06_at_22.39.03_tagjlv.jpg","https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534571/WhatsApp_Image_2025-08-06_at_22.39.03_2_durk4o.jpg","https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534570/WhatsApp_Image_2025-08-06_at_22.39.02_2_qoghbn.jpg"],
    count: 11,
  },
  {
    key: "front-views",
    label: "מבטי חזית",
    shortLabel: "מבטי חזית",
    tagline: "חיפוי קיר ודלת בקו אחיד אחד",
    coverUrl: "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754535074/WhatsApp_Image_2025-08-06_at_22.53.08_mnsirb.jpg",
    previewUrls: ["https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754535074/WhatsApp_Image_2025-08-06_at_22.53.08_mnsirb.jpg","https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754535078/WhatsApp_Image_2025-08-06_at_22.53.09_1_y212ic.jpg","https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754535073/WhatsApp_Image_2025-08-06_at_22.53.11_hhq0r9.jpg","https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754535071/WhatsApp_Image_2025-08-06_at_22.53.11_1_mwsdok.jpg"],
    count: 11,
  },
  {
    key: "special",
    label: "עבודות מיוחדות",
    shortLabel: "מיוחדות",
    tagline: "פתרונות מותאמים לפתחים מורכבים",
    coverUrl: "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754535056/WhatsApp_Image_2025-08-06_at_22.49.24_tvzl5v.jpg",
    previewUrls: ["https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754535056/WhatsApp_Image_2025-08-06_at_22.49.24_tvzl5v.jpg","https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754535057/WhatsApp_Image_2025-08-06_at_22.49.25_1_yw73uw.jpg","https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754535049/WhatsApp_Image_2025-08-06_at_22.49.03_c3je3s.jpg","https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754535046/WhatsApp_Image_2025-08-06_at_22.49.03_1_kdcqih.jpg"],
    count: 19,
  },
];

export const VALID_CATEGORIES = new Set<string>(CATEGORY_META.map((c) => c.key));

export const GALLERY_IMAGES: GalleryItem[] = [
  {
    "id": "line-zero-aluminum-0",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540882/32_rrdodm.jpg",
    "category": "line-zero-aluminum"
  },
  {
    "id": "line-zero-porcelain-0",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534261/WhatsApp_Image_2025-08-06_at_21.49.39_gicemt.jpg",
    "category": "line-zero-porcelain"
  },
  {
    "id": "line-zero-glass-0",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534605/WhatsApp_Image_2025-08-06_at_22.12.35_lqvlmp.jpg",
    "category": "line-zero-glass"
  },
  {
    "id": "entrance-modern-0",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754533669/WhatsApp_Image_2025-08-06_at_22.35.22_1_wwkiqf.jpg",
    "category": "entrance-modern"
  },
  {
    "id": "entrance-provence-0",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754541836/17_bn4n6u.jpg",
    "category": "entrance-provence"
  },
  {
    "id": "synagogue-0",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534572/WhatsApp_Image_2025-08-06_at_22.39.03_1_v5e80c.jpg",
    "category": "synagogue"
  },
  {
    "id": "front-views-0",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754535074/WhatsApp_Image_2025-08-06_at_22.53.08_mnsirb.jpg",
    "category": "front-views"
  },
  {
    "id": "special-0",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754535056/WhatsApp_Image_2025-08-06_at_22.49.24_tvzl5v.jpg",
    "category": "special"
  },
  {
    "id": "line-zero-aluminum-1",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540878/30_b8entx.jpg",
    "category": "line-zero-aluminum"
  },
  {
    "id": "line-zero-porcelain-1",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534259/WhatsApp_Image_2025-08-06_at_21.49.38_lrxcgv.jpg",
    "category": "line-zero-porcelain"
  },
  {
    "id": "line-zero-glass-1",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534603/WhatsApp_Image_2025-08-06_at_22.12.34_2_ta9pmc.jpg",
    "category": "line-zero-glass"
  },
  {
    "id": "entrance-modern-1",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754533667/WhatsApp_Image_2025-08-06_at_22.35.21_2_dcawco.jpg",
    "category": "entrance-modern"
  },
  {
    "id": "entrance-provence-1",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754541908/22_iilpcf.jpg",
    "category": "entrance-provence"
  },
  {
    "id": "synagogue-1",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534573/WhatsApp_Image_2025-08-06_at_22.39.03_tagjlv.jpg",
    "category": "synagogue"
  },
  {
    "id": "front-views-1",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754535078/WhatsApp_Image_2025-08-06_at_22.53.09_1_y212ic.jpg",
    "category": "front-views"
  },
  {
    "id": "special-1",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754535057/WhatsApp_Image_2025-08-06_at_22.49.25_1_yw73uw.jpg",
    "category": "special"
  },
  {
    "id": "line-zero-aluminum-2",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540872/31_irt65u.jpg",
    "category": "line-zero-aluminum"
  },
  {
    "id": "line-zero-porcelain-2",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534255/WhatsApp_Image_2025-08-06_at_21.49.36_hw9mir.jpg",
    "category": "line-zero-porcelain"
  },
  {
    "id": "line-zero-glass-2",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534606/WhatsApp_Image_2025-08-06_at_22.12.34_wygoiy.jpg",
    "category": "line-zero-glass"
  },
  {
    "id": "entrance-modern-2",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754533670/WhatsApp_Image_2025-08-06_at_22.35.22_2_s2v5at.jpg",
    "category": "entrance-modern"
  },
  {
    "id": "entrance-provence-2",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754541831/21_f4oggx.jpg",
    "category": "entrance-provence"
  },
  {
    "id": "synagogue-2",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534571/WhatsApp_Image_2025-08-06_at_22.39.03_2_durk4o.jpg",
    "category": "synagogue"
  },
  {
    "id": "front-views-2",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754535073/WhatsApp_Image_2025-08-06_at_22.53.11_hhq0r9.jpg",
    "category": "front-views"
  },
  {
    "id": "special-2",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754535049/WhatsApp_Image_2025-08-06_at_22.49.03_c3je3s.jpg",
    "category": "special"
  },
  {
    "id": "line-zero-aluminum-3",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540865/21_e25fjn.jpg",
    "category": "line-zero-aluminum"
  },
  {
    "id": "line-zero-porcelain-3",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534251/WhatsApp_Image_2025-08-06_at_21.49.34_jgblmf.jpg",
    "category": "line-zero-porcelain"
  },
  {
    "id": "line-zero-glass-3",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534602/WhatsApp_Image_2025-08-06_at_22.12.34_1_vpswga.jpg",
    "category": "line-zero-glass"
  },
  {
    "id": "entrance-modern-3",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754533667/WhatsApp_Image_2025-08-06_at_22.35.21_onmxy6.jpg",
    "category": "entrance-modern"
  },
  {
    "id": "entrance-provence-3",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754541825/20_ib4t2q.jpg",
    "category": "entrance-provence"
  },
  {
    "id": "synagogue-3",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534570/WhatsApp_Image_2025-08-06_at_22.39.02_2_qoghbn.jpg",
    "category": "synagogue"
  },
  {
    "id": "front-views-3",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754535071/WhatsApp_Image_2025-08-06_at_22.53.11_1_mwsdok.jpg",
    "category": "front-views"
  },
  {
    "id": "special-3",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754535046/WhatsApp_Image_2025-08-06_at_22.49.03_1_kdcqih.jpg",
    "category": "special"
  },
  {
    "id": "line-zero-aluminum-4",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540860/23_ybhooq.jpg",
    "category": "line-zero-aluminum"
  },
  {
    "id": "line-zero-porcelain-4",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754656098/WhatsApp_Image_2025-08-06_at_21.49.33_boahvj.jpg",
    "category": "line-zero-porcelain"
  },
  {
    "id": "line-zero-glass-4",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534599/WhatsApp_Image_2025-08-06_at_22.12.33_hjrlv0.jpg",
    "category": "line-zero-glass"
  },
  {
    "id": "entrance-modern-4",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754533666/WhatsApp_Image_2025-08-06_at_22.35.21_1_anshwa.jpg",
    "category": "entrance-modern"
  },
  {
    "id": "entrance-provence-4",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754541713/19_uq3zum.jpg",
    "category": "entrance-provence"
  },
  {
    "id": "synagogue-4",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534568/WhatsApp_Image_2025-08-06_at_22.39.02_x1zfgg.jpg",
    "category": "synagogue"
  },
  {
    "id": "front-views-4",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754535068/WhatsApp_Image_2025-08-06_at_22.53.10_lnxedq.jpg",
    "category": "front-views"
  },
  {
    "id": "special-4",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754535044/WhatsApp_Image_2025-08-06_at_22.49.02_xgzbj6.jpg",
    "category": "special"
  },
  {
    "id": "line-zero-aluminum-5",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540851/19_zatcni.jpg",
    "category": "line-zero-aluminum"
  },
  {
    "id": "line-zero-porcelain-5",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534201/WhatsApp_Image_2025-08-06_at_21.49.35_ny4roo.jpg",
    "category": "line-zero-porcelain"
  },
  {
    "id": "line-zero-glass-5",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754533663/WhatsApp_Image_2025-08-06_at_22.35.29_bs2tom.jpg",
    "category": "line-zero-glass"
  },
  {
    "id": "entrance-modern-5",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754533664/WhatsApp_Image_2025-08-06_at_22.35.20_mmakla.jpg",
    "category": "entrance-modern"
  },
  {
    "id": "entrance-provence-5",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754541708/16_ioiwv0.jpg",
    "category": "entrance-provence"
  },
  {
    "id": "synagogue-5",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534565/WhatsApp_Image_2025-08-06_at_22.39.02_1_cw161z.jpg",
    "category": "synagogue"
  },
  {
    "id": "front-views-5",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754535068/WhatsApp_Image_2025-08-06_at_22.53.10_2_egdmit.jpg",
    "category": "front-views"
  },
  {
    "id": "special-5",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754535041/WhatsApp_Image_2025-08-06_at_22.49.45_snn9yf.jpg",
    "category": "special"
  },
  {
    "id": "line-zero-aluminum-6",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540844/10_i4tvj9.jpg",
    "category": "line-zero-aluminum"
  },
  {
    "id": "line-zero-porcelain-6",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534179/WhatsApp_Image_2025-08-06_at_21.49.45_1_jk1bzs.jpg",
    "category": "line-zero-porcelain"
  },
  {
    "id": "line-zero-glass-6",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534596/WhatsApp_Image_2025-08-06_at_22.12.33_1_fjz8pj.jpg",
    "category": "line-zero-glass"
  },
  {
    "id": "entrance-modern-6",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754541701/12_uxwzuh.jpg",
    "category": "entrance-modern"
  },
  {
    "id": "entrance-provence-6",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754541694/13_hiuv9e.jpg",
    "category": "entrance-provence"
  },
  {
    "id": "synagogue-6",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534563/WhatsApp_Image_2025-08-06_at_22.39.04_ynwgt5.jpg",
    "category": "synagogue"
  },
  {
    "id": "front-views-6",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754535036/WhatsApp_Image_2025-08-06_at_22.49.41_uyezjk.jpg",
    "category": "front-views"
  },
  {
    "id": "special-6",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754535036/WhatsApp_Image_2025-08-06_at_22.49.40_h96pnp.jpg",
    "category": "special"
  },
  {
    "id": "line-zero-aluminum-7",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540836/36_jcrxjg.jpg",
    "category": "line-zero-aluminum"
  },
  {
    "id": "line-zero-porcelain-7",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534177/WhatsApp_Image_2025-08-06_at_21.49.46_ajue77.jpg",
    "category": "line-zero-porcelain"
  },
  {
    "id": "line-zero-glass-7",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534594/WhatsApp_Image_2025-08-06_at_22.12.32_yt3yst.jpg",
    "category": "line-zero-glass"
  },
  {
    "id": "entrance-modern-7",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754533663/WhatsApp_Image_2025-08-06_at_22.35.30_dmxt5a.jpg",
    "category": "entrance-modern"
  },
  {
    "id": "entrance-provence-7",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754541687/7_vjwguf.jpg",
    "category": "entrance-provence"
  },
  {
    "id": "synagogue-7",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534562/WhatsApp_Image_2025-08-06_at_22.39.04_2_geqjbh.jpg",
    "category": "synagogue"
  },
  {
    "id": "front-views-7",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754792232/WhatsApp_Image_2025-08-06_at_22.53.09_2_ddukxb.jpg",
    "category": "front-views"
  },
  {
    "id": "special-7",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754535035/WhatsApp_Image_2025-08-06_at_22.49.40_2_alybnz.jpg",
    "category": "special"
  },
  {
    "id": "line-zero-aluminum-8",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540829/24_tx5h5w.jpg",
    "category": "line-zero-aluminum"
  },
  {
    "id": "line-zero-porcelain-8",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534176/WhatsApp_Image_2025-08-06_at_21.49.46_1_hlgema.jpg",
    "category": "line-zero-porcelain"
  },
  {
    "id": "line-zero-glass-8",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534593/WhatsApp_Image_2025-08-06_at_22.12.32_2_bfqw8a.jpg",
    "category": "line-zero-glass"
  },
  {
    "id": "entrance-modern-8",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754533662/WhatsApp_Image_2025-08-06_at_22.35.29_2_jgeqnd.jpg",
    "category": "entrance-modern"
  },
  {
    "id": "entrance-provence-8",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754541394/4_zf8x7x.jpg",
    "category": "entrance-provence"
  },
  {
    "id": "synagogue-8",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534561/WhatsApp_Image_2025-08-06_at_22.39.05_nzflv4.jpg",
    "category": "synagogue"
  },
  {
    "id": "front-views-8",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754535060/WhatsApp_Image_2025-08-06_at_22.53.09_tve9aq.jpg",
    "category": "front-views"
  },
  {
    "id": "special-8",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534997/WhatsApp_Image_2025-08-06_at_22.49.40_1_dwzhh9.jpg",
    "category": "special"
  },
  {
    "id": "line-zero-aluminum-9",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540816/25_ah0387.jpg",
    "category": "line-zero-aluminum"
  },
  {
    "id": "line-zero-porcelain-9",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534173/WhatsApp_Image_2025-08-06_at_21.49.46_2_bfnk8j.jpg",
    "category": "line-zero-porcelain"
  },
  {
    "id": "line-zero-glass-9",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534591/WhatsApp_Image_2025-08-06_at_22.12.32_1_l3yixu.jpg",
    "category": "line-zero-glass"
  },
  {
    "id": "entrance-modern-9",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754533660/WhatsApp_Image_2025-08-06_at_22.35.29_1_mb2rb3.jpg",
    "category": "entrance-modern"
  },
  {
    "id": "entrance-provence-9",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754541387/8_uvqaxk.jpg",
    "category": "entrance-provence"
  },
  {
    "id": "synagogue-9",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534558/WhatsApp_Image_2025-08-06_at_22.39.04_1_yjuyfh.jpg",
    "category": "synagogue"
  },
  {
    "id": "front-views-9",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754535065/WhatsApp_Image_2025-08-06_at_22.53.10_1_wth44d.jpg",
    "category": "front-views"
  },
  {
    "id": "special-9",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534991/WhatsApp_Image_2025-08-06_at_22.49.39_ypkc7q.jpg",
    "category": "special"
  },
  {
    "id": "line-zero-aluminum-10",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540808/22_z7nicy.jpg",
    "category": "line-zero-aluminum"
  },
  {
    "id": "line-zero-porcelain-10",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534172/WhatsApp_Image_2025-08-06_at_21.49.44_1_cik2nr.jpg",
    "category": "line-zero-porcelain"
  },
  {
    "id": "line-zero-glass-10",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534590/WhatsApp_Image_2025-08-06_at_22.12.31_wrhewm.jpg",
    "category": "line-zero-glass"
  },
  {
    "id": "entrance-modern-10",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754788474/WhatsApp_Image_2025-08-06_at_22.35.28_jnffkc.jpg",
    "category": "entrance-modern"
  },
  {
    "id": "entrance-provence-10",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754541380/25_zaypod.jpg",
    "category": "entrance-provence"
  },
  {
    "id": "synagogue-10",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534564/WhatsApp_Image_2025-08-06_at_22.39.01_f1fqxg.jpg",
    "category": "synagogue"
  },
  {
    "id": "front-views-10",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534978/WhatsApp_Image_2025-08-06_at_22.49.38_2_g4o8ml.jpg",
    "category": "front-views"
  },
  {
    "id": "special-10",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534986/WhatsApp_Image_2025-08-06_at_22.49.39_2_sk0s6j.jpg",
    "category": "special"
  },
  {
    "id": "line-zero-aluminum-11",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540802/18_x7jgaa.jpg",
    "category": "line-zero-aluminum"
  },
  {
    "id": "line-zero-porcelain-11",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534170/WhatsApp_Image_2025-08-06_at_21.49.47_xrvo0u.jpg",
    "category": "line-zero-porcelain"
  },
  {
    "id": "line-zero-glass-11",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534588/WhatsApp_Image_2025-08-06_at_22.12.31_2_jqpseu.jpg",
    "category": "line-zero-glass"
  },
  {
    "id": "entrance-modern-11",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754788632/WhatsApp_Image_2025-08-06_at_22.35.28_2_qn6zxz.jpg",
    "category": "entrance-modern"
  },
  {
    "id": "entrance-provence-11",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754541124/5_hbisk6.jpg",
    "category": "entrance-provence"
  },
  {
    "id": "special-11",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534983/WhatsApp_Image_2025-08-06_at_22.49.39_1_y2usea.jpg",
    "category": "special"
  },
  {
    "id": "line-zero-aluminum-12",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540797/15_bmsf6d.jpg",
    "category": "line-zero-aluminum"
  },
  {
    "id": "line-zero-porcelain-12",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534167/WhatsApp_Image_2025-08-06_at_21.49.43_1_f4nitl.jpg",
    "category": "line-zero-porcelain"
  },
  {
    "id": "line-zero-glass-12",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534587/WhatsApp_Image_2025-08-06_at_22.12.30_pbjmmf.jpg",
    "category": "line-zero-glass"
  },
  {
    "id": "entrance-modern-12",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754533653/WhatsApp_Image_2025-08-06_at_22.35.27_1_izkmve.jpg",
    "category": "entrance-modern"
  },
  {
    "id": "entrance-provence-12",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754788841/18_rtlm41.jpg",
    "category": "entrance-provence"
  },
  {
    "id": "special-12",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534981/WhatsApp_Image_2025-08-06_at_22.49.38_th4ck7.jpg",
    "category": "special"
  },
  {
    "id": "line-zero-aluminum-13",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540792/5_nbmmba.jpg",
    "category": "line-zero-aluminum"
  },
  {
    "id": "line-zero-porcelain-13",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534167/WhatsApp_Image_2025-08-06_at_21.49.43_iteu9f.jpg",
    "category": "line-zero-porcelain"
  },
  {
    "id": "line-zero-glass-13",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754788783/WhatsApp_Image_2025-08-06_at_22.35.27_qcvt8t.jpg",
    "category": "line-zero-glass"
  },
  {
    "id": "entrance-modern-13",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754788693/WhatsApp_Image_2025-08-06_at_22.35.28_1_sfrlt6.jpg",
    "category": "entrance-modern"
  },
  {
    "id": "entrance-provence-13",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754541006/11_ohotrm.jpg",
    "category": "entrance-provence"
  },
  {
    "id": "special-13",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534973/WhatsApp_Image_2025-08-06_at_22.49.37_elro6f.jpg",
    "category": "special"
  },
  {
    "id": "line-zero-aluminum-14",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540774/6_mqx3xr.jpg",
    "category": "line-zero-aluminum"
  },
  {
    "id": "line-zero-porcelain-14",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534165/WhatsApp_Image_2025-08-06_at_21.49.44_ka5ocg.jpg",
    "category": "line-zero-porcelain"
  },
  {
    "id": "line-zero-glass-14",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534582/WhatsApp_Image_2025-08-06_at_22.12.30_1_lhvwxn.jpg",
    "category": "line-zero-glass"
  },
  {
    "id": "entrance-modern-14",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754541018/15_jiswbd.jpg",
    "category": "entrance-modern"
  },
  {
    "id": "entrance-provence-14",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540922/3_ko6wrv.jpg",
    "category": "entrance-provence"
  },
  {
    "id": "special-14",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534973/WhatsApp_Image_2025-08-06_at_22.49.38_1_ytxnjo.jpg",
    "category": "special"
  },
  {
    "id": "line-zero-aluminum-15",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540766/34_cbx2iq.jpg",
    "category": "line-zero-aluminum"
  },
  {
    "id": "line-zero-porcelain-15",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534162/WhatsApp_Image_2025-08-06_at_21.49.44_2_dhyxxz.jpg",
    "category": "line-zero-porcelain"
  },
  {
    "id": "line-zero-glass-15",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534581/WhatsApp_Image_2025-08-06_at_22.12.30_2_gvrier.jpg",
    "category": "line-zero-glass"
  },
  {
    "id": "entrance-modern-15",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754533652/WhatsApp_Image_2025-08-06_at_22.35.27_2_g0wnyj.jpg",
    "category": "entrance-modern"
  },
  {
    "id": "entrance-provence-15",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540914/2_xg4leh.jpg",
    "category": "entrance-provence"
  },
  {
    "id": "special-15",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534971/WhatsApp_Image_2025-08-06_at_22.49.33_o1lcsb.jpg",
    "category": "special"
  },
  {
    "id": "line-zero-aluminum-16",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540759/33_ur8yai.jpg",
    "category": "line-zero-aluminum"
  },
  {
    "id": "line-zero-porcelain-16",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534162/WhatsApp_Image_2025-08-06_at_21.49.41_1_cfbmfa.jpg",
    "category": "line-zero-porcelain"
  },
  {
    "id": "line-zero-glass-16",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534579/WhatsApp_Image_2025-08-06_at_22.12.29_hnwmls.jpg",
    "category": "line-zero-glass"
  },
  {
    "id": "entrance-modern-16",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754533650/WhatsApp_Image_2025-08-06_at_22.35.26_ohjoxh.jpg",
    "category": "entrance-modern"
  },
  {
    "id": "entrance-provence-16",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540903/1_bfcjov.jpg",
    "category": "entrance-provence"
  },
  {
    "id": "special-16",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534968/WhatsApp_Image_2025-08-06_at_22.49.30_g1gujy.jpg",
    "category": "special"
  },
  {
    "id": "line-zero-aluminum-17",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540751/17_jnfnmp.jpg",
    "category": "line-zero-aluminum"
  },
  {
    "id": "line-zero-porcelain-17",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534161/WhatsApp_Image_2025-08-06_at_21.49.43_2_emj11j.jpg",
    "category": "line-zero-porcelain"
  },
  {
    "id": "line-zero-glass-17",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754668740/WhatsApp_Image_2025-08-06_at_22.12.29_1_ecdipz.jpg",
    "category": "line-zero-glass"
  },
  {
    "id": "entrance-modern-17",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754533649/WhatsApp_Image_2025-08-06_at_22.35.26_2_zvaltz.jpg",
    "category": "entrance-modern"
  },
  {
    "id": "entrance-provence-17",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540897/28_cveged.jpg",
    "category": "entrance-provence"
  },
  {
    "id": "special-17",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534963/WhatsApp_Image_2025-08-06_at_22.49.26_leeerx.jpg",
    "category": "special"
  },
  {
    "id": "line-zero-aluminum-18",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540744/20_znfmre.jpg",
    "category": "line-zero-aluminum"
  },
  {
    "id": "line-zero-porcelain-18",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534156/WhatsApp_Image_2025-08-06_at_21.49.42_1_pdcszu.jpg",
    "category": "line-zero-porcelain"
  },
  {
    "id": "entrance-modern-18",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754533647/WhatsApp_Image_2025-08-06_at_22.35.26_1_ehvxq4.jpg",
    "category": "entrance-modern"
  },
  {
    "id": "special-18",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754597270/WhatsApp_Image_2025-08-06_at_22.49.34_rhvo1e.jpg",
    "category": "special"
  },
  {
    "id": "line-zero-aluminum-19",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540728/11_iyzlel.jpg",
    "category": "line-zero-aluminum"
  },
  {
    "id": "line-zero-porcelain-19",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534154/WhatsApp_Image_2025-08-06_at_21.49.41_2_noalqs.jpg",
    "category": "line-zero-porcelain"
  },
  {
    "id": "entrance-modern-19",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754533646/WhatsApp_Image_2025-08-06_at_22.35.25_zjdltj.jpg",
    "category": "entrance-modern"
  },
  {
    "id": "line-zero-aluminum-20",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540717/8_lhm5am.jpg",
    "category": "line-zero-aluminum"
  },
  {
    "id": "line-zero-porcelain-20",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534154/WhatsApp_Image_2025-08-06_at_21.49.41_eg3wmm.jpg",
    "category": "line-zero-porcelain"
  },
  {
    "id": "entrance-modern-20",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754533644/WhatsApp_Image_2025-08-06_at_22.35.25_1_iqzkwg.jpg",
    "category": "entrance-modern"
  },
  {
    "id": "line-zero-aluminum-21",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540710/4_s8bmvo.jpg",
    "category": "line-zero-aluminum"
  },
  {
    "id": "line-zero-porcelain-21",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534153/WhatsApp_Image_2025-08-06_at_21.49.40_n2zqdr.jpg",
    "category": "line-zero-porcelain"
  },
  {
    "id": "entrance-modern-21",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754533643/WhatsApp_Image_2025-08-06_at_22.35.24_rp111o.jpg",
    "category": "entrance-modern"
  },
  {
    "id": "line-zero-aluminum-22",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540702/9_glfxvx.jpg",
    "category": "line-zero-aluminum"
  },
  {
    "id": "line-zero-porcelain-22",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1778512392/27_idzzop.png",
    "category": "line-zero-porcelain"
  },
  {
    "id": "entrance-modern-22",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754533642/WhatsApp_Image_2025-08-06_at_22.35.24_2_zugcin.jpg",
    "category": "entrance-modern"
  },
  {
    "id": "line-zero-aluminum-23",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540693/7_xkcjqe.jpg",
    "category": "line-zero-aluminum"
  },
  {
    "id": "entrance-modern-23",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754533640/WhatsApp_Image_2025-08-06_at_22.35.24_1_vysxy8.jpg",
    "category": "entrance-modern"
  },
  {
    "id": "line-zero-aluminum-24",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540678/29_ckqs6s.jpg",
    "category": "line-zero-aluminum"
  },
  {
    "id": "entrance-modern-24",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754533639/WhatsApp_Image_2025-08-06_at_22.35.23_wiv8c1.jpg",
    "category": "entrance-modern"
  },
  {
    "id": "line-zero-aluminum-25",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540669/26_qgmwbl.jpg",
    "category": "line-zero-aluminum"
  },
  {
    "id": "entrance-modern-25",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754533638/WhatsApp_Image_2025-08-06_at_22.35.23_2_lyw5mu.jpg",
    "category": "entrance-modern"
  },
  {
    "id": "line-zero-aluminum-26",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540634/14_wfbuxp.jpg",
    "category": "line-zero-aluminum"
  },
  {
    "id": "entrance-modern-26",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754533637/WhatsApp_Image_2025-08-06_at_22.35.23_1_awbznj.jpg",
    "category": "entrance-modern"
  },
  {
    "id": "line-zero-aluminum-27",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540600/13_lbxqyx.jpg",
    "category": "line-zero-aluminum"
  },
  {
    "id": "entrance-modern-27",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754533635/WhatsApp_Image_2025-08-06_at_22.35.22_x2skvh.jpg",
    "category": "entrance-modern"
  },
  {
    "id": "line-zero-aluminum-28",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540581/3_bfffve.jpg",
    "category": "line-zero-aluminum"
  },
  {
    "id": "line-zero-aluminum-29",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540571/54_zjthj7.jpg",
    "category": "line-zero-aluminum"
  },
  {
    "id": "line-zero-aluminum-30",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540563/53_ehgj1a.jpg",
    "category": "line-zero-aluminum"
  },
  {
    "id": "line-zero-aluminum-31",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540547/51_yvqtgq.jpg",
    "category": "line-zero-aluminum"
  },
  {
    "id": "line-zero-aluminum-32",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540539/50_xirbgo.jpg",
    "category": "line-zero-aluminum"
  },
  {
    "id": "line-zero-aluminum-33",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540533/49_notmlq.jpg",
    "category": "line-zero-aluminum"
  },
  {
    "id": "line-zero-aluminum-34",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540528/48_rix6uf.jpg",
    "category": "line-zero-aluminum"
  },
  {
    "id": "line-zero-aluminum-35",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540471/47_mdazch.jpg",
    "category": "line-zero-aluminum"
  },
  {
    "id": "line-zero-aluminum-36",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540465/46_taip2z.jpg",
    "category": "line-zero-aluminum"
  },
  {
    "id": "line-zero-aluminum-37",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540457/45_cdsygo.jpg",
    "category": "line-zero-aluminum"
  },
  {
    "id": "line-zero-aluminum-38",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540450/44_ei2mar.jpg",
    "category": "line-zero-aluminum"
  },
  {
    "id": "line-zero-aluminum-39",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540440/43_gzxlb7.jpg",
    "category": "line-zero-aluminum"
  },
  {
    "id": "line-zero-aluminum-40",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540431/42_yaut94.jpg",
    "category": "line-zero-aluminum"
  },
  {
    "id": "line-zero-aluminum-41",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540423/41_vohowt.jpg",
    "category": "line-zero-aluminum"
  },
  {
    "id": "line-zero-aluminum-42",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540416/40_yuuktq.jpg",
    "category": "line-zero-aluminum"
  },
  {
    "id": "line-zero-aluminum-43",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540409/39_wwguc8.jpg",
    "category": "line-zero-aluminum"
  },
  {
    "id": "line-zero-aluminum-44",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540401/38_rnzsbz.jpg",
    "category": "line-zero-aluminum"
  },
  {
    "id": "line-zero-aluminum-45",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540393/37_p77rvr.jpg",
    "category": "line-zero-aluminum"
  },
  {
    "id": "line-zero-aluminum-46",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540382/1_p0mqbu.jpg",
    "category": "line-zero-aluminum"
  },
  {
    "id": "line-zero-aluminum-47",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540375/2_j4xhg1.jpg",
    "category": "line-zero-aluminum"
  },
  {
    "id": "line-zero-aluminum-end-0",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540553/52_otpzld.jpg",
    "category": "line-zero-aluminum"
  },
  {
    "id": "line-zero-porcelain-end-0",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534262/WhatsApp_Image_2025-08-06_at_21.49.40_1_kccexv.jpg",
    "category": "line-zero-porcelain"
  },
  {
    "id": "line-zero-porcelain-end-1",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534258/WhatsApp_Image_2025-08-06_at_21.49.37_v55bsv.jpg",
    "category": "line-zero-porcelain"
  },
  {
    "id": "line-zero-glass-end-0",
    "url": "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534608/WhatsApp_Image_2025-08-06_at_22.12.28_thlhtc.jpg",
    "category": "line-zero-glass"
  }
];
