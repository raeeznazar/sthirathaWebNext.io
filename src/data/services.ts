export type ServiceGroupId = "print" | "binding" | "id-stamps" | "design";

export type Service = {
  id: string;
  title: string;
  description: string;
  /** Omit for services without a photo; the card shows a branded icon tile instead. */
  image?: string;
  /** Descriptive English alt text for the photo. */
  alt?: string;
  icon: "printer" | "layers" | "design" | "id-card" | "stamp" | "book" | "scan" | "box";
  group: ServiceGroupId;
  /** Shown as a small badge. */
  tag?: string;
};

export const SERVICE_GROUPS: { id: ServiceGroupId; label: string; blurb: string }[] = [
  { id: "print", label: "Printing & copying", blurb: "From a single page to bulk runs." },
  { id: "binding", label: "Binding & finishing", blurb: "Projects, theses and records that last." },
  {
    id: "id-stamps",
    label: "ID cards & stamps",
    blurb: "Durable cards and crisp, ready-to-use seals.",
  },
  { id: "design", label: "Design & stationery", blurb: "Malayalam and English, ready for press." },
];

export const SERVICES: Service[] = [
  {
    id: "digital-printing",
    title: "Digital printing",
    description:
      "Sharp colour and mono prints for flyers, brochures, banners, posters and short runs.",
    image: "/images/services/digital-printing.webp",
    alt: "Colour printed brochures, flyers and catalogues",
    icon: "printer",
    group: "print",
    tag: "Popular",
  },
  {
    id: "offset-printing",
    title: "Offset printing",
    description:
      "The economical choice for bulk jobs: books, notices, invoice books, brochures and stationery with consistent, press-quality results.",
    image: "/images/services/offset-printing.webp",
    alt: "Offset printing press running colour sheets",
    icon: "layers",
    group: "print",
  },
  {
    id: "photocopy",
    title: "Photocopy",
    description: "Clean colour and mono photocopies in any quantity, on the paper you need.",
    image: "/images/services/photoCopy-01.webp",
    alt: "Photocopier being used in an office",
    icon: "printer",
    group: "print",
  },
  {
    id: "scanning-colour-printing",
    title: "Scanning & colour printing",
    description:
      "High-resolution document scanning and accurate colour printing for certificates, drawings and records.",
    image: "/images/services/scanning-01.webp",
    alt: "Person placing a document on a scanner",
    icon: "scan",
    group: "print",
  },
  {
    id: "hard-binding",
    title: "Hard binding",
    description:
      "Durable hard-cover binding for thesis, books, registers and archives, finished to last for years.",
    image: "/images/services/hard-binding-01.webp",
    alt: "Hard-bound books with coloured covers",
    icon: "book",
    group: "binding",
    tag: "Popular",
  },
  {
    id: "spiral-wiro-binding",
    title: "Spiral & wiro binding",
    description:
      "Neat spiral and wiro binding that opens flat: reports, project files, manuals and presentations.",
    image: "/images/services/spiral-01.webp",
    alt: "Spiral-bound notebooks in different colours",
    icon: "book",
    group: "binding",
  },
  {
    id: "lamination",
    title: "Lamination",
    description:
      "Protect certificates, ID papers, menus and posters with a clean, glossy or matte laminated finish.",
    image: "/images/services/lamination.webp",
    alt: "Peeling a laminating film off a certificate beside a laminator",
    icon: "layers",
    group: "binding",
  },
  {
    id: "id-card-printing",
    title: "ID card printing",
    description:
      "Durable PVC cards for staff, students, members and events, with your own design and photo.",
    image: "/images/services/id-card-01.webp",
    alt: "Printed PVC ID cards with photos and lanyards",
    icon: "id-card",
    group: "id-stamps",
    tag: "Popular",
  },
  {
    id: "pre-ink-seal",
    title: "Pre-ink stamps & seals",
    description:
      "Self-inking stamps with clear, sharp impressions: company seals, signatures, dates and address stamps.",
    image: "/images/services/seal-01.webp",
    alt: "Pre-inked stamps and seals with red handles",
    icon: "stamp",
    group: "id-stamps",
  },
  {
    id: "graphic-designing",
    title: "Graphic design",
    description:
      "Logos, visiting cards, brochures, flex and social posts, designed in-house and print-ready the first time.",
    image: "/images/services/graphic-design.webp",
    alt: "Designer creating a graphic design layout on a monitor with a pen tablet",
    icon: "design",
    group: "design",
  },
  {
    id: "dtp",
    title: "Desktop publishing (DTP)",
    description:
      "Desktop publishing for books, magazines, notices and forms, with expert typesetting in both Malayalam and English.",
    image: "/images/services/dtp.webp",
    alt: "Desktop publishing layout work on a computer screen",
    icon: "design",
    group: "design",
  },
  {
    id: "office-stationery",
    title: "Office stationery",
    description:
      "Good-quality office supplies and everyday stationery, so you can get your printing and stationery in one visit.",
    image: "/images/services/office-supplies-01.webp",
    alt: "Office stationery supplies",
    icon: "box",
    group: "design",
  },
];
