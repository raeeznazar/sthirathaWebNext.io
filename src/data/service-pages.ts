import { CONTACT } from "@/lib/constants";

export type ServicePage = {
  slug: string;
  /** SEO <title> (<= 60 chars) and meta description (<= 155 chars). */
  title: string;
  description: string;
  h1: string;
  /** Opening paragraph; mentions both "Kozhikode" and "Calicut" naturally. */
  intro: string;
  /** Services (ids from services.ts) this page covers; the first is used for the image and WhatsApp text. */
  serviceIds: string[];
  /** i18n key used for the footer / card link label. */
  labelKey: string;
  image: string;
  imageAlt: string;
  sections: { h2: string; paragraphs?: string[]; bullets?: string[] }[];
  faqs: { q: string; a: string }[];
  related: string[];
};

const visit = `Visit us at ${CONTACT.address}. Open ${CONTACT.hours}.`;

export const SERVICE_PAGES: ServicePage[] = [
  {
    slug: "id-card-printing-kozhikode",
    title: "ID Card Printing in Kozhikode (Calicut) | Sthiratha",
    description:
      "PVC ID card printing in Calicut for offices, schools and events. Send your design or details on WhatsApp for a quote. Sthiratha, West Nadakkave.",
    h1: "ID Card Printing in Kozhikode (Calicut)",
    intro:
      "Sthiratha prints durable PVC ID cards in Calicut (Kozhikode) for offices, schools, colleges, clubs and events. Send us your design, or just the details and a photo, and we will prepare the cards for you.",
    serviceIds: ["id-card-printing"],
    labelKey: "services.items.id-card-printing.title",
    image: "/images/services/id-card-01.webp",
    imageAlt: "Printed PVC ID cards with photos and lanyards",
    sections: [
      {
        h2: "ID cards we print",
        paragraphs: [
          "PVC cards are the standard choice for staff, student, member and visitor identification because they are stiff, wipe clean and survive daily handling far better than paper. The common card size is the credit-card format, about 85.6 mm by 54 mm, which fits standard card holders and lanyard slots.",
          "We print cards with your own layout, logo and photo.",
        ],
        bullets: [
          "Staff and employee ID cards",
          "Student and school ID cards",
          "Member, club and association cards",
          "Event and visitor passes",
        ],
      },
      {
        h2: "What we need from you",
        paragraphs: ["Having the right details ready makes the job quicker for everyone."],
        bullets: [
          "Your card design, or your logo and the text you want on the card",
          "The details for each person: name, designation or class, ID number",
          "A clear, front-facing photo for each card if photos are needed",
          "The number of cards, and whether you want a lanyard or holder",
        ],
      },
      {
        h2: "How ordering works",
        paragraphs: [
          "Message us on WhatsApp with your design or details, or walk in with a pen drive. We confirm the quote with you, prepare a proof where needed, print the cards and let you know when they are ready to collect from our shop in West Nadakkave.",
        ],
      },
      {
        h2: "Tips for better ID cards",
        bullets: [
          "Use photos taken against a plain background, in good light.",
          "Keep text large enough to read at arm's length.",
          "Leave a margin around the edges so nothing gets cut off.",
          "Check spellings and numbers in the proof before approving.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I get just a few ID cards, or only bulk orders?",
        a: "Tell us the number you need. We can discuss both small and larger quantities and give you a quote.",
      },
      {
        q: "Do you design the ID card for us?",
        a: "Yes, our graphic design service can create a card layout for you from your logo and details.",
      },
      {
        q: "Which file formats can I send?",
        a: "A PDF, image or editable design file is fine. A photo of an existing card also helps us match the layout.",
      },
    ],
    related: [
      "binding-lamination-kozhikode",
      "dtp-graphic-design-kozhikode",
      "pre-inked-stamps-kozhikode",
    ],
  },
  {
    slug: "pre-inked-stamps-kozhikode",
    title: "Pre-Inked Stamps & Seals in Kozhikode | Sthiratha",
    description:
      "Custom pre-inked stamps and seals in Kozhikode (Calicut) for businesses, doctors and offices. Share your text on WhatsApp for a quote.",
    h1: "Pre-Inked Stamps & Seals in Kozhikode (Calicut)",
    intro:
      "Need a company seal, a doctor's stamp or a name-and-date stamp in Calicut? Sthiratha makes pre-inked (self-inking) stamps in Kozhikode with sharp, clear impressions. Share the text you need on WhatsApp and we will take care of the rest.",
    serviceIds: ["pre-ink-seal"],
    labelKey: "services.items.pre-ink-seal.title",
    image: "/images/services/seal-01.webp",
    imageAlt: "Pre-inked stamps and seals with red handles",
    sections: [
      {
        h2: "Why choose a pre-inked stamp",
        paragraphs: [
          "A pre-inked stamp has the ink built into the stamp itself, so there is no separate ink pad to carry or to dry out. You press, and you get a clean, even impression every time. That makes it a popular choice for offices, clinics, shops and anyone who stamps documents every day.",
        ],
      },
      {
        h2: "Stamps and seals we make",
        bullets: [
          "Company and business seals",
          "Name, designation and signature stamps",
          "Doctor and clinic stamps",
          "Address stamps and date stamps",
          "Round, square and rectangular layouts",
        ],
      },
      {
        h2: "What to send us",
        paragraphs: [
          "Send the exact text and spellings, the size you prefer, and a logo if you want one on the stamp. If you already have a stamp, a clear photo of its impression helps us recreate it. We prepare a layout for you to confirm before the stamp is made.",
        ],
      },
      {
        h2: "Looking after your stamp",
        bullets: [
          "Keep the cap on when not in use.",
          "Press evenly without twisting for the sharpest impression.",
          "Re-ink with ink made for pre-inked stamps when the impression fades.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can you copy an old stamp?",
        a: "Yes. Send a clear photo or bring the old impression, and we will recreate the layout for you to approve.",
      },
      {
        q: "Can I add my logo?",
        a: "A logo can be included where the stamp size allows. Send the logo file and tell us the size you want.",
      },
      {
        q: "Can the stamp text be in Malayalam?",
        a: "Send us the text you need and we will confirm what is possible and check the layout with you before making the stamp.",
      },
    ],
    related: [
      "id-card-printing-kozhikode",
      "dtp-graphic-design-kozhikode",
      "digital-printing-kozhikode",
    ],
  },
  {
    slug: "digital-printing-kozhikode",
    title: "Digital Printing in Kozhikode (Calicut) | Sthiratha",
    description:
      "Colour and mono digital printing in Kozhikode: flyers, brochures, posters, banners and short runs. Send your file on WhatsApp for a quote.",
    h1: "Digital Printing in Kozhikode (Calicut)",
    intro:
      "Sthiratha offers digital printing in Kozhikode (Calicut) for flyers, brochures, posters, banners, booklets and other short-run jobs. You send the file, we print it, and you collect it from our shop on Kannur Road.",
    serviceIds: ["digital-printing", "scanning-colour-printing"],
    labelKey: "services.items.digital-printing.title",
    image: "/images/services/digital-printing.webp",
    imageAlt: "Colour printed brochures, flyers and catalogues",
    sections: [
      {
        h2: "What digital printing is good for",
        paragraphs: [
          "Digital printing sends your file straight to the press without making plates. That keeps small and medium jobs practical: you can print a few copies or a few hundred, and you can change the design between jobs without extra setup. It is a good fit for events, promotions, school and office material, and anything you want to see in your hands quickly.",
        ],
      },
      {
        h2: "Jobs we print",
        bullets: [
          "Flyers, leaflets and brochures",
          "Posters and banners",
          "Booklets, reports and manuals",
          "Certificates, invitations and cards",
          "Colour and black-and-white documents",
        ],
      },
      {
        h2: "Preparing your file",
        paragraphs: ["A little preparation helps your print come out as expected."],
        bullets: [
          "Send a PDF if you can; it keeps fonts and layout intact.",
          "Use images with enough resolution, since low-resolution pictures look soft in print.",
          "Add a small margin so nothing important is trimmed at the edge.",
          "Tell us the size, paper and number of copies you want.",
        ],
      },
      {
        h2: "Digital or offset?",
        paragraphs: [
          "For short runs, digital is usually the simpler route. For large quantities of the same item, offset printing can work out more economical. Tell us your quantity and we will suggest the better option for your budget.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is there a minimum order?",
        a: "Tell us what you need and the quantity. We will let you know what is possible and give you a quote.",
      },
      {
        q: "Can you print in colour and black-and-white?",
        a: "Yes, we print both. Mention which you want when you send the file.",
      },
      {
        q: "Can you design the artwork for me?",
        a: "Yes. Our graphic design and DTP service can prepare print-ready artwork for you.",
      },
    ],
    related: [
      "offset-printing-kerala",
      "photocopy-scanning-kozhikode",
      "dtp-graphic-design-kozhikode",
    ],
  },
  {
    slug: "offset-printing-kerala",
    title: "Offset Printing in Kerala, Kozhikode | Sthiratha",
    description:
      "Offset printing for bulk jobs from Kozhikode, Kerala: books, notices, invoice books and stationery. Tell us quantity and size for a quote.",
    h1: "Offset Printing in Kerala, from Kozhikode (Calicut)",
    intro:
      "Sthiratha has printed in Kozhikode (Calicut) since 1980, moving from letterpress to digital and offset. Today we handle offset printing for larger jobs such as books, notices, invoice books, brochures and office stationery.",
    serviceIds: ["offset-printing", "office-stationery"],
    labelKey: "services.items.offset-printing.title",
    image: "/images/services/offset-printing.webp",
    imageAlt: "Offset printing press running colour sheets",
    sections: [
      {
        h2: "When offset printing makes sense",
        paragraphs: [
          "Offset printing transfers the image from a plate to the paper through a rubber blanket. Setting up the plates takes effort, but once a job is running the cost per copy falls as the quantity rises. That is why offset is usually the economical choice for larger runs of the same item, and why it is the traditional method for books and stationery.",
        ],
      },
      {
        h2: "Typical offset jobs",
        bullets: [
          "Books, magazines and booklets",
          "Notices, pamphlets and brochures",
          "Invoice books, bill books and receipt books",
          "Letterheads, envelopes and visiting cards",
          "Files, folders and other office stationery",
        ],
      },
      {
        h2: "Information we need for a quote",
        bullets: [
          "What you want printed, and the finished size",
          "The number of copies",
          "Number of pages and whether it is colour or black-and-white",
          "Paper type and any finishing such as binding or lamination",
        ],
      },
      {
        h2: "From file to finished job",
        paragraphs: [
          "If you do not have print-ready artwork, our DTP and graphic design team can prepare it. We can also bind or laminate the finished job, so printing and finishing happen with one shop.",
        ],
      },
    ],
    faqs: [
      {
        q: "I am not in Kozhikode. Can I still order?",
        a: "Our shop is in Kozhikode. Message us your requirement on WhatsApp and ask about collection or delivery options for your order.",
      },
      {
        q: "What is the difference between offset and digital?",
        a: "Digital suits short runs and quick changes; offset is generally better value for large quantities of the same job.",
      },
      {
        q: "Can you supply office stationery too?",
        a: "Yes. We also stock everyday office stationery, so you can combine your order.",
      },
    ],
    related: [
      "digital-printing-kozhikode",
      "binding-lamination-kozhikode",
      "dtp-graphic-design-kozhikode",
    ],
  },
  {
    slug: "binding-lamination-kozhikode",
    title: "Spiral, Hard Binding & Lamination in Calicut | Sthiratha",
    description:
      "Spiral/wiro binding, hard binding for thesis and records, and lamination in Calicut (Kozhikode). Walk in or send details on WhatsApp.",
    h1: "Binding & Lamination in Kozhikode (Calicut)",
    intro:
      "Sthiratha offers spiral and wiro binding, hard binding and lamination in Calicut (Kozhikode). Bring your documents to our shop in West Nadakkave, or send us the details on WhatsApp first.",
    serviceIds: ["hard-binding", "spiral-wiro-binding", "lamination"],
    labelKey: "services.groups.binding.label",
    image: "/images/services/spiral-01.webp",
    imageAlt: "Spiral-bound notebooks in different colours",
    sections: [
      {
        h2: "Spiral and wiro binding",
        paragraphs: [
          "Spiral and wiro binding let a document open flat and fold back on itself, which makes them a practical choice for reports, project files, manuals, training material and presentations. The covers keep pages together and protected, and it is quick to produce.",
        ],
      },
      {
        h2: "Hard binding",
        paragraphs: [
          "Hard binding gives a document a firm cover and a spine, suited to thesis and dissertations, books, registers, accounts and records that need to last. Tell us the title for the spine and the cover colour you prefer, and we will advise on lettering.",
        ],
        bullets: [
          "Thesis and dissertations",
          "Registers and account books",
          "Books and archives",
          "Collected records and files",
        ],
      },
      {
        h2: "Lamination",
        paragraphs: [
          "Lamination seals a sheet in a thin protective layer so it resists spills, creases and handling. Choose a glossy finish for bright, vivid colour, or a matte finish for a softer look that reduces glare.",
        ],
        bullets: [
          "Certificates and important papers",
          "ID papers and cards",
          "Menus and price lists",
          "Posters and notices",
        ],
      },
      {
        h2: "How to order",
        paragraphs: [
          "Message us the number of pages or sheets, the paper size, and the type of binding or lamination you need. You can also walk in with your documents. We confirm the quote and let you know when your job is ready.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I get my thesis printed and bound together?",
        a: "Yes. We can print your pages and then hard-bind them, so you can handle both in one visit.",
      },
      {
        q: "What size documents can you laminate?",
        a: "Tell us the size of your document and we will confirm whether we can laminate it.",
      },
      {
        q: "Can you bind documents I have already printed?",
        a: "Yes. Bring your printed pages and tell us the binding style you want.",
      },
    ],
    related: [
      "photocopy-scanning-kozhikode",
      "digital-printing-kozhikode",
      "id-card-printing-kozhikode",
    ],
  },
  {
    slug: "photocopy-scanning-kozhikode",
    title: "Photocopy & Scanning in Kozhikode (Calicut) | Sthiratha",
    description:
      "Mono and colour photocopy, document scanning and colour printing in Kozhikode, any quantity. Visit us at Kannur Road, West Nadakkave.",
    h1: "Photocopy & Scanning in Kozhikode (Calicut)",
    intro:
      "Need photocopies or a scan in Calicut? Sthiratha, on Kannur Road in West Nadakkave, Kozhikode, offers mono and colour photocopying, high-resolution document scanning and accurate colour printing.",
    serviceIds: ["photocopy", "scanning-colour-printing"],
    labelKey: "services.items.photocopy.title",
    image: "/images/services/photoCopy-01.webp",
    imageAlt: "Photocopier being used in an office",
    sections: [
      {
        h2: "Photocopy",
        paragraphs: [
          "We make clean photocopies in black-and-white or colour, in single copies or larger quantities, on the paper you need. Bring your originals and tell us how many copies of each you want.",
        ],
      },
      {
        h2: "Document scanning",
        paragraphs: [
          "Scanning turns paper into a digital file that you can store, email or share. We scan documents at high resolution so that text stays readable and images stay sharp. It is useful for certificates, forms, drawings, old records and anything you want to keep as a backup.",
        ],
        bullets: [
          "Certificates and ID documents",
          "Forms and application papers",
          "Drawings and plans",
          "Old records and photographs",
        ],
      },
      {
        h2: "Colour printing",
        paragraphs: [
          "We also print scanned or digital files in colour with accurate results, so you can get a fresh copy of a document that has faded or a clean print of a file you have on your phone.",
        ],
      },
      {
        h2: "Quick tips",
        bullets: [
          "Tell us whether you want colour or black-and-white.",
          "Mention if you need copies on both sides of the paper.",
          "For scans, say whether you want a PDF or image files.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I get copies in colour?",
        a: "Yes, colour and black-and-white copies are both available.",
      },
      {
        q: "Can you email me the scan?",
        a: "Yes. Tell us where to send the file, and ask about the format you prefer.",
      },
      {
        q: "Can you also bind the copies?",
        a: "Yes. Ask us to spiral-bind or hard-bind your copies once they are ready.",
      },
    ],
    related: [
      "binding-lamination-kozhikode",
      "digital-printing-kozhikode",
      "id-card-printing-kozhikode",
    ],
  },
  {
    slug: "dtp-graphic-design-kozhikode",
    title: "DTP & Graphic Design, Malayalam/English | Kozhikode",
    description:
      "Malayalam and English DTP, typesetting and graphic design in Kozhikode (Calicut) for books, notices, forms and print-ready artwork.",
    h1: "DTP & Graphic Design in Kozhikode (Calicut)",
    intro:
      "Sthiratha provides desktop publishing (DTP), typesetting and graphic design in Kozhikode (Calicut), in English and Malayalam. We prepare your content so it is print-ready the first time, then print it for you if you wish.",
    serviceIds: ["dtp", "graphic-designing"],
    labelKey: "services.items.dtp.title",
    image: "/images/services/dtp.webp",
    imageAlt: "Desktop publishing layout work on a computer screen",
    sections: [
      {
        h2: "Desktop publishing (DTP)",
        paragraphs: [
          "DTP is the work of laying out text and pictures into pages that are ready for the press: books, magazines, notices, forms and reports. Good typesetting makes long documents easier to read and avoids surprises at the printing stage. We typeset in both English and Malayalam.",
        ],
        bullets: [
          "Books and magazines",
          "Notices and circulars",
          "Forms and registers",
          "Reports and brochures",
        ],
      },
      {
        h2: "Graphic design",
        paragraphs: [
          "We design logos, visiting cards, brochures, flex banners and social media posts. Because the design and printing happen at one shop, your artwork is prepared with the finished print in mind.",
        ],
        bullets: [
          "Logos and visiting cards",
          "Brochures and flyers",
          "Flex and banner designs",
          "Social media posts",
        ],
      },
      {
        h2: "What to send us",
        bullets: [
          "Your text in an editable document, or typed into a message",
          "Any logos, photos and reference designs you like",
          "The size, number of pages and the purpose of the piece",
        ],
      },
      {
        h2: "Review before printing",
        paragraphs: [
          "For design and DTP jobs, you see a proof first. Please check spellings, names and numbers carefully before you approve, because approved content is what gets printed.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can you typeset Malayalam text?",
        a: "Yes, we offer DTP in Malayalam and English. Send your text and tell us how you want it laid out, and we will share a proof for you to check.",
      },
      {
        q: "Will the design be print-ready?",
        a: "Yes. We set up the files with the final print in mind, including size and margins.",
      },
      { q: "Can I get the design files?", a: "Ask us about this when you place your order." },
    ],
    related: ["digital-printing-kozhikode", "offset-printing-kerala", "id-card-printing-kozhikode"],
  },
];

export function getServicePage(slug: string): ServicePage | undefined {
  return SERVICE_PAGES.find((p) => p.slug === slug);
}

/** Map a service id (from services.ts) to the landing page that covers it, if any. */
export function pageForService(serviceId: string): ServicePage | undefined {
  return SERVICE_PAGES.find((p) => p.serviceIds.includes(serviceId));
}

export const VISIT_LINE = visit;
