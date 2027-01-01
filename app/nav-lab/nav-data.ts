export const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/#target-about" },
  { name: "Works", href: "/#works" },
  { name: "Clients", href: "/#clients" },
  { name: "Contact", href: "/#target-project" },
] as const;

export type NavConceptProps = {
  compact: boolean;
};
