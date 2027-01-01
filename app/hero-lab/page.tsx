import type { Metadata } from "next";
import HeroLab from "./HeroLab";

export const metadata: Metadata = {
  title: "Hero studies · Dyvos",
  description: "Six hero wordings for the Dyvos homepage, with the corridor moving toward the exit.",
};

export default function HeroLabPage() {
  return <HeroLab />;
}
