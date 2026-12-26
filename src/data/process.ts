export type ProcessStep = {
  id: string;
  title: string;
  description: string;
  icon: "message" | "document" | "printer" | "map-pin";
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: "send",
    title: "Send your file or idea",
    description:
      "Message us on WhatsApp, call, email, or just walk in. A PDF, a photo of your sample or a rough idea is enough.",
    icon: "message",
  },
  {
    id: "quote",
    title: "Get a clear quote",
    description:
      "Tell us quantity, size and paper. We confirm the price and timeline before any work starts.",
    icon: "document",
  },
  {
    id: "proof",
    title: "Approve & we print",
    description:
      "For design and DTP jobs you approve a proof first. Then we print, bind and finish in-house.",
    icon: "printer",
  },
  {
    id: "collect",
    title: "Collect or receive",
    description:
      "Pick up from our Kannur Road shop in Kozhikode, or ask us about delivery for your order.",
    icon: "map-pin",
  },
];
