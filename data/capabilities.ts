import { CodeXml, ChartNoAxesCombined, Layers, Megaphone } from "lucide-react";

export const capabilities = [
  {
    title: "Full-stack development",
    label: "Development",
    description:
      "Build responsive interfaces and connect them to the services that power the project.",
    Icon: CodeXml,
    href: "/web-development",
  },
  {
    title: "UI/UX design",
    label: "UI / UX",
    description:
      "Turn requirements into clear layouts, useful interactions, and accessible navigation.",
    Icon: Layers,
    href: "/about",
  },
  {
    title: "Digital marketing",
    label: "Campaigns",
    description:
      "Plan campaigns and content around the people the business needs to reach.",
    Icon: Megaphone,
    href: "/digital-marketing",
  },
  {
    title: "Analytics and growth",
    label: "Analytics",
    description:
      "Choose what to measure, review the signals that matter, and identify what to improve.",
    Icon: ChartNoAxesCombined,
    href: "/#process",
  },
];
