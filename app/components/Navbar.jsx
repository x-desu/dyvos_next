"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { name: "Home", sectionId: "hero" },
  { name: "About", href: "/about" },
  { name: "Services", sectionId: "target-about" },
  { name: "Approach", sectionId: "works" },
  { name: "Focus", sectionId: "clients" },
  { name: "Contact", sectionId: "target-project" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const [targetSection, setTargetSection] = useState(null);

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  useEffect(() => {
    if (!targetSection) return;
    const timer = setInterval(() => {
      const section = document.getElementById(targetSection);
      if (section) {
        clearInterval(timer);
        section.scrollIntoView({ behavior: "smooth", block: "start" });
        setTargetSection(null);
      }
    }, 100);
    const stop = setTimeout(() => clearInterval(timer), 3000);
    return () => {
      clearInterval(timer);
      clearTimeout(stop);
    };
  }, [targetSection, pathname]);

  const handleNavigation = async (item) => {
    if (item.href) {
      router.push(item.href);
    } else {
      setTargetSection(item.sectionId);
      if (pathname !== "/") {
        await router.push("/");
      } else {
        scrollToSection(item.sectionId);
      }
    }
    setIsOpen(false);
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  return (
    <header className="nav fixed inset-x-0 top-0 z-[1000] border-b border-white/10 bg-[#07151c]/90 text-white backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 sm:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="Dyvos home">
          <Image
            src="/logo.jpeg"
            height={40}
            width={72}
            alt=""
            className="h-10 w-[72px] object-contain"
          />
        </Link>

        <button
          type="button"
          className="inline-flex min-h-11 items-center gap-2 px-2 text-sm font-medium tracking-wide text-white"
          aria-expanded={isOpen}
          aria-controls="site-menu"
          onClick={() => setIsOpen((open) => !open)}
        >
          Menu
          {isOpen ? <X size={22} strokeWidth={2} /> : <Menu size={22} strokeWidth={2} />}
        </button>
      </div>

      {isOpen ? (
        <div
          id="site-menu"
          className="border-t border-white/10 bg-[#07151c] px-5 py-6 sm:px-8"
        >
          <nav aria-label="Primary" className="mx-auto flex max-w-6xl flex-col gap-1">
            {links.map((item) => (
              <button
                key={item.name}
                type="button"
                onClick={() => handleNavigation(item)}
                className="min-h-11 text-left text-lg text-white"
              >
                {item.name}
              </button>
            ))}
          </nav>
          <p className="mx-auto mt-6 max-w-6xl text-sm leading-6 text-[#d7e6ea]">
            Dyvostech builds AI software for healthcare teams: diagnosis support,
            clinical content systems, reporting, and day-to-day operations.
          </p>
        </div>
      ) : null}
    </header>
  );
};

export default Navbar;
