import type { Metadata } from "next";
import ClarityLab from "./ClarityLab";

export const metadata: Metadata = {
  title: "Sharp corridor studies · Dyvos",
  description:
    "Six corridor videos that stay sharp, with scroll-linked motion.",
};

export default function ClarityPage() {
  return <ClarityLab />;
}
