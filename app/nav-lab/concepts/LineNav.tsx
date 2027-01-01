"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { NAV_LINKS, type NavConceptProps } from "../nav-data";

export default function LineNav({ compact }: NavConceptProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Home");

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="line-nav">
      <header className="line-nav__bar">
        <Link className="line-nav__mark" href="/">
          Dyvos
        </Link>
        {compact ? (
          <button
            type="button"
            className="line-nav__menu"
            aria-expanded={open}
            aria-controls="line-nav-panel"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close" : "Menu"}
          </button>
        ) : (
          <nav aria-label="Primary">
            <ul className="line-nav__links">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className={active === link.name ? "is-active" : undefined}
                    onClick={(event) => {
                      event.preventDefault();
                      setActive(link.name);
                    }}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>

      {compact ? (
        <div
          id="line-nav-panel"
          className={`line-nav__panel ${open ? "is-open" : ""}`}
          hidden={!open}
        >
          <nav aria-label="Primary">
            <ul>
              {NAV_LINKS.map((link, index) => (
                <li key={link.name} style={{ ["--i" as string]: index }}>
                  <a
                    href={link.href}
                    onClick={(event) => {
                      event.preventDefault();
                      setActive(link.name);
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
      ) : null}
    </div>
  );
}
