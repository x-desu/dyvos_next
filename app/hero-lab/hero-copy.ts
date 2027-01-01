export const HERO_WELCOME = "WELCOME TO DYVOS";
export const HERO_HEADLINE =
  "A creative group designing influential brands and digital experiences.";
export const HERO_CTA_PRIMARY = "START A PROJECT";
export const HERO_CTA_SECONDARY = "MORE ABOUT US";

export function scrollToLabSection(id: string) {
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById(id)?.scrollIntoView({
    behavior: reduced ? "auto" : "smooth",
  });
}
