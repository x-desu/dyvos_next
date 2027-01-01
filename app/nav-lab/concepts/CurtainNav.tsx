"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { NAV_LINKS, type NavConceptProps } from "../nav-data";

export default function CurtainNav({ compact }: NavConceptProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className={`curtain-nav ${compact ? "is-compact" : ""}`}>
      <header className="curtain-nav__bar">
        <Link href="/" className="curtain-nav__mark">
          Dyvos
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="curtain-nav-panel"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </header>

      <div
        id="curtain-nav-panel"
        className={`curtain-nav__panel ${open ? "is-open" : ""}`}
        aria-hidden={!open}
      >
        <nav aria-label="Primary">
          <ul>
            {NAV_LINKS.map((link, index) => (
              <li key={link.name} style={{ ["--i" as string]: index }}>
                <a
                  href={link.href}
                  tabIndex={open ? 0 : -1}
                  onClick={(event) => {
                    event.preventDefault();
                    setOpen(false);
                  }}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
