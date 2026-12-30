export interface NavLink {
  href: string;
  label: string;
  key: string;
}

export const navLinks = [
  { href: "/", label: "home", key: "h" },
  { href: "/projects", label: "projects", key: "p" },
] as const satisfies readonly NavLink[];
