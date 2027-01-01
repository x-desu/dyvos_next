"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { NAV_LINKS, type NavConceptProps } from "../nav-data";

export default function PillNav({ compact }: NavConceptProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [capsule, setCapsule] = useState({ left: 0, width: 0 });

  const shown = hover ?? active;

  useEffect(() => {
    const list = listRef.current;
    if (!list || compact) return;
    const item = list.querySelectorAll("button")[shown];
    if (!item) return;
    setCapsule({ left: item.offsetLeft, width: item.offsetWidth });
  }, [shown, compact]);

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
      <div className={`pill-nav pill-nav--compact ${open ? "is-open" : ""}`}>
        <div className="pill-nav__stack" hidden={!open}>
          {NAV_LINKS.map((link, index) => (
            <button
              key={link.name}
              type="button"
              className={index === active ? "is-active" : undefined}
              onClick={() => {
                setActive(index);
                setOpen(false);
              }}
            >
              {link.name}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="pill-nav__toggle"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : NAV_LINKS[active].name}
        </button>
      </div>
    );
  }

  return (
    <div className="pill-nav">
      <Link href="/" className="pill-nav__mark">
        Dyvos
      </Link>
      <nav aria-label="Primary">
        <ul ref={listRef} onMouseLeave={() => setHover(null)}>
          <span
            className="pill-nav__capsule"
            style={{ transform: `translateX(${capsule.left}px)`, width: capsule.width }}
          />
          {NAV_LINKS.map((link, index) => (
            <li key={link.name}>
              <button
                type="button"
                className={index === active ? "is-active" : undefined}
                onMouseEnter={() => setHover(index)}
                onFocus={() => setHover(index)}
                onClick={() => setActive(index)}
              >
                {link.name}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
