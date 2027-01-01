export interface Project {
  id: string;
  title: string;
  description: string;
  href: string;
  featured: boolean;
}

export const projects = [
  {
    id: "relay",
    title: "Relay",
    description:
      "give your coding agents a ticket. relay puts every commit through independent review, routes the fixes and merges the verified change when authorized.",
    href: "https://relay.varnishdas.dev",
    featured: true,
  },
  {
    id: "f1-points-calculator",
    title: "F1 Points Calculator",
    description:
      "a formula 1 points calculator for predicting the rest of the season with drag-and-drop race results and instant standings updates.",
    href: "https://f1-points-calculator.varnishdas.dev",
    featured: true,
  },
] as const satisfies readonly Project[];
