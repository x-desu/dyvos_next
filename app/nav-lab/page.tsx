import type { Metadata } from "next";
import NavLab from "./NavLab";

export const metadata: Metadata = {
  title: "Navigation studies · Dyvos",
  description: "Four menu and navigation concepts for desktop and phone.",
};

export default function NavLabPage() {
  return <NavLab />;
}
