import type { Metadata } from "next";
import StudioLab from "./StudioLab";

export const metadata: Metadata = {
  title: "4K corridor and sections · Dyvos",
  description:
    "Four corridor moves rebuilt at 4K, with five scroll sections below.",
};

export default function StudioPage() {
  return <StudioLab />;
}
