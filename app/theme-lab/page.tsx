import type { Metadata } from "next";
import ThemeLab from "./ThemeLab";

export const metadata: Metadata = {
  title: "Theme lab · Dyvos",
  description:
    "Opening and About-page color studies for the Dyvos site. The live homepage and About page stay unchanged.",
};

export default function ThemeLabPage() {
  return <ThemeLab />;
}
