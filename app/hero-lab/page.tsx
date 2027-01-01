import type { Metadata } from "next";
import HeroLab from "./HeroLab";

export const metadata: Metadata = {
  title: "Hero studies · Dyvos",
  description:
    "Five ways to place the moving corridor in the Dyvos hero, with scroll-linked motion.",
};

export default function HeroLabPage() {
  return <HeroLab />;
}
