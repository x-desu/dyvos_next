"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { NAV_LINKS, type NavConceptProps } from "../nav-data";

const LEFT = NAV_LINKS.slice(0, 3);
const RIGHT = NAV_LINKS.slice(3);

export default function SplitNav({ compact }: NavConceptProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (compact) {
    return (
      <div className="split-nav split-nav--compact">
        <div className={`split-nav__sheet ${open ? "is-open" : ""}`}>
          <nav aria-label="Primary">
            <ul>
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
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
        <div className="split-nav__dock">
          <Link href="/" className="split-nav__mark">
            Dyvos
          </Link>
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <header className="split-nav">
      <nav aria-label="Primary left">
        <ul>
          {LEFT.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                onClick={(event) => event.preventDefault()}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <Link href="/" className="split-nav__mark">
        Dyvos
      </Link>
      <nav aria-label="Primary right">
        <ul>
          {RIGHT.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                onClick={(event) => event.preventDefault()}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
