import type { ReactElement } from "react";
import type { Metadata } from "next";
import { AboutContent } from "@/components/sections/AboutContent";
import { pageMeta } from "@/lib/seo";

const DESCRIPTION =
  "The story of Sthiratha Press & Digital Printing, serving Kozhikode (Calicut) since 1980: from evening newspaper to letterpress, digital and offset printing.";

export const metadata: Metadata = pageMeta({
  title: "About Sthiratha | Kozhikode Printing Press Since 1980",
  description: DESCRIPTION,
  path: "/about",
});

export default function AboutPage(): ReactElement {
  return <AboutContent />;
}
