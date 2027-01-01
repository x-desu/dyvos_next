import type { Metadata } from "next";
import HeroLab from "./HeroLab";

export const metadata: Metadata = {
  title: "Hero studies · Dyvos",
  description: "Five hero layouts for the Dyvos homepage, with the live menu kept in place.",
};

export default function HeroLabPage() {
  return <HeroLab />;
}
