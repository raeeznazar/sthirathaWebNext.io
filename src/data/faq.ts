import { CONTACT } from "@/lib/constants";

export const FAQS = [
  {
    q: "How do I get a price for my printing job?",
    a: "Message us on WhatsApp with your file (or a photo of what you need), the quantity, size and paper. We will reply with a clear quote. You can also call us or visit the shop.",
  },
  {
    q: "How can I send my file?",
    a: `The quickest way is WhatsApp on ${CONTACT.phone}. You can also email ${CONTACT.email}, or bring it on a pen drive to our shop.`,
  },
  {
    q: "Do you offer design and typesetting (DTP)?",
    a: "Yes. We offer graphic design and desktop publishing (DTP) for books, magazines, notices and forms, in English and Malayalam.",
  },
  {
    q: "Do you handle bulk and offset printing as well as small jobs?",
    a: "Yes. We do digital printing for short runs and offset printing for larger quantities. Tell us the quantity and we will suggest the best option for your budget.",
  },
  {
    q: "What do you need to make an ID card?",
    a: "Share the design or details (name, photo, ID number, logo) and the number of cards. We print durable PVC ID cards for offices, schools, events and members.",
  },
  {
    q: "Where are you located and when are you open?",
    a: `We are at ${CONTACT.address}. Open ${CONTACT.hours}.`,
  },
] as const;
