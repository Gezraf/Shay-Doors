import type { GalleryCategory } from "@/data/gallery";

export type FinishKind = "slats" | "porcelain" | "glass";

export type DoorFinishId =
  | "walnut"
  | "oak"
  | "mahogany"
  | "black"
  | "graphite"
  | "white"
  | "basalt"
  | "concrete"
  | "marble"
  | "smoked"
  | "milk"
  | "mirror";

export type DoorView = "front" | "flush" | "hinge" | "layers";

export type DoorShade = { id: DoorFinishId; label: string; swatch: string };

export type DoorMaterial = {
  id: string;
  label: string;
  category: GalleryCategory;
  photo: string;
  shades: DoorShade[];
};

const stripes = (a: string, b: string) =>
  `repeating-linear-gradient(180deg, ${a} 0 7px, ${b} 7px 9px)`;

/** Every material and shade in the simulator. No three.js here, so SSR can import it. */
export const DOOR_MATERIALS: DoorMaterial[] = [
  {
    id: "wood-look",
    label: "אלומיניום דמוי עץ",
    category: "line-zero-aluminum",
    photo: "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540878/30_b8entx.jpg",
    shades: [
      { id: "walnut", label: "אגוז", swatch: stripes("#6b412b", "#2a1710") },
      { id: "oak", label: "אלון", swatch: stripes("#b98a57", "#5d4227") },
      { id: "mahogany", label: "מהגוני", swatch: stripes("#6e2c22", "#2b0f0c") },
    ],
  },
  {
    id: "aluminum",
    label: "אלומיניום צבוע",
    category: "line-zero-aluminum",
    photo: "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754540882/32_rrdodm.jpg",
    shades: [
      { id: "black", label: "שחור", swatch: stripes("#23262b", "#08090b") },
      { id: "graphite", label: "גרפיט", swatch: stripes("#5b626b", "#2b2f35") },
      { id: "white", label: "לבן", swatch: stripes("#eceae5", "#a9a7a2") },
    ],
  },
  {
    id: "porcelain",
    label: "גרניט פורצלן",
    category: "line-zero-porcelain",
    photo:
      "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534259/WhatsApp_Image_2025-08-06_at_21.49.38_lrxcgv.jpg",
    shades: [
      {
        id: "basalt",
        label: "בזלת",
        swatch:
          "linear-gradient(122deg, transparent 34%, rgba(165,172,182,0.28) 36%, transparent 39%), radial-gradient(circle at 28% 30%, #484f5a, transparent 58%), linear-gradient(135deg,#333841,#1a1d22)",
      },
      {
        id: "concrete",
        label: "בטון",
        swatch:
          "radial-gradient(circle at 72% 28%, rgba(205,204,198,0.45), transparent 55%), linear-gradient(135deg,#9f9e98,#777671)",
      },
      {
        id: "marble",
        label: "שיש",
        swatch:
          "linear-gradient(118deg,#f1efeb 42%,#b9b8b8 45%,#efede9 49%,#efede9 70%,#cfcdcb 72%,#f3f1ee 75%)",
      },
    ],
  },
  {
    id: "glass",
    label: "זכוכית",
    category: "line-zero-glass",
    photo:
      "https://res.cloudinary.com/dkgx2zv2g/image/upload/v1754534590/WhatsApp_Image_2025-08-06_at_22.12.31_wrhewm.jpg",
    shades: [
      {
        id: "smoked",
        label: "מעושנת",
        swatch:
          "linear-gradient(180deg, transparent 62%, #eef1f4 62%, #eef1f4 76%, transparent 76%), repeating-linear-gradient(180deg, transparent 0 11px, #d3dae2 11px 12px), linear-gradient(135deg,#3c648f 0%,#0f1c2b 48%,#1e334a 100%)",
      },
      { id: "milk", label: "חלבית", swatch: "linear-gradient(135deg,#ffffff,#d9dfe2)" },
      {
        id: "mirror",
        label: "מראה",
        swatch: "linear-gradient(135deg,#dfe6ea 0%,#7f8b94 48%,#e9eef0 54%,#8e9aa3 100%)",
      },
    ],
  },
];

export const DOOR_VIEWS: { id: DoorView; label: string; title: string; text: string }[] = [
  {
    id: "front",
    label: "חזית",
    title: "הדלת בתוך הקיר",
    text: "החיפוי עובר מהקיר לדלת בלי הפסקה. נשאר רק קו דק היקפי.",
  },
  {
    id: "flush",
    label: "קו אפס",
    title: "מישור אחד",
    text: "פני הדלת ופני הקיר באותו מישור. אין הלבשות ואין משקוף בולט.",
  },
  {
    id: "hinge",
    label: "ציר נסתר",
    title: "הצירים נעלמים",
    text: "הצירים יושבים בתוך עובי הדלת. רואים אותם רק כשהיא פתוחה.",
  },
  {
    id: "layers",
    label: "פירוק לשכבות",
    title: "מה יש בפנים",
    text: "ידית, חיפוי, ליבה, אטם היקפי, פנים הדלת ומשקוף סמוי שמעוגן בקיר.",
  },
];
