"use client";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import "./navbar.css";

const NAV_ITEMS = [
  { name: "Home", sectionId: "hero" },
  { name: "About", href: "/about" },
  { name: "Services", sectionId: "target-about" },
  { name: "Works", sectionId: "works" },
  { name: "Clients", sectionId: "clients" },
  { name: "Contact", sectionId: "target-project" },
];

const LEFT = NAV_ITEMS.slice(0, 3);
const RIGHT = NAV_ITEMS.slice(3);

const SECTION_FOR = {
  Home: "hero",
  Services: "target-about",
  Works: "works",
  Clients: "clients",
  Contact: "target-project",
};

function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (!section) return;
  const offset = sectionId === "hero" ? 0 : 72;
  const position = section.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top: Math.max(0, position), behavior: "smooth" });
}

function PillRail({ items, active, side }) {
  const listRef = useRef(null);
  const [hover, setHover] = useState(null);
  const [capsule, setCapsule] = useState({ left: 0, width: 0, on: false });

  const activeIndex = items.findIndex((item) => item.name === active);
  const shown = hover ?? (activeIndex >= 0 ? activeIndex : null);

  useEffect(() => {
    const list = listRef.current;
    if (!list || shown == null) {
      setCapsule((current) => ({ ...current, on: false }));
      return;
    }
    const place = () => {
      const item = list.querySelectorAll("[data-nav-item]")[shown];
      if (!item || item.offsetWidth === 0) return;
      setCapsule({ left: item.offsetLeft, width: item.offsetWidth, on: true });
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(list);
    return () => observer.disconnect();
  }, [shown]);

  return (
    <nav className={`site-nav__rail site-nav__rail--${side}`} aria-label={`Primary ${side}`}>
      <ul
        ref={listRef}
        onMouseLeave={() => setHover(null)}
      >
        <span
          className={`site-nav__capsule ${capsule.on ? "is-on" : ""}`}
          style={{ transform: `translateX(${capsule.left}px)`, width: capsule.width }}
        />
        {items.map((item, index) => (
          <li key={item.name}>
            <button
              type="button"
              data-nav-item
              className={item.name === active ? "is-active" : undefined}
              aria-current={item.name === active ? "page" : undefined}
              onMouseEnter={() => setHover(index)}
              onFocus={() => setHover(index)}
              onBlur={() => setHover(null)}
              onClick={() => item.onSelect(item)}
            >
              {item.name}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const hideOnLab = pathname?.startsWith("/nav-lab");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("Home");
  const [pendingSection, setPendingSection] = useState(null);

  const go = async (item) => {
    setOpen(false);
    setActive(item.name);
    if (item.href) {
      router.push(item.href);
      return;
    }
    if (pathname !== "/") {
      setPendingSection(item.name === "Home" ? "top" : item.sectionId);
      router.push("/");
      return;
    }
    if (item.name === "Home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    scrollToSection(item.sectionId);
  };

  const goHome = (event) => {
    event.preventDefault();
    go(NAV_ITEMS[0]);
  };

  useEffect(() => {
    if (!pendingSection) return undefined;
    const timer = setInterval(() => {
      if (pendingSection === "top" || document.getElementById(pendingSection)) {
        clearInterval(timer);
        if (pendingSection === "top") window.scrollTo({ top: 0, behavior: "smooth" });
        else scrollToSection(pendingSection);
        setPendingSection(null);
      }
    }, 100);
    const stop = setTimeout(() => clearInterval(timer), 3000);
    return () => {
      clearInterval(timer);
      clearTimeout(stop);
    };
  }, [pendingSection, pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (pathname !== "/") return;
      let current = "Home";
      for (const item of NAV_ITEMS) {
        const id = SECTION_FOR[item.name];
        if (!id) continue;
        const section = document.getElementById(id);
        if (!section) continue;
        if (section.getBoundingClientRect().top <= 140) current = item.name;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    if (pathname === "/about") setActive("About");
    else if (pathname !== "/") setActive("");
  }, [pathname]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (hideOnLab) return null;

  const left = LEFT.map((item) => ({ ...item, onSelect: go }));
  const right = RIGHT.map((item) => ({ ...item, onSelect: go }));

  return (
    <header className={`site-nav ${scrolled ? "is-scrolled" : ""}`}>
      <div className="site-nav__desktop">
        <PillRail items={left} active={active} side="left" />
        <a href="/" className="site-nav__brand" onClick={goHome}>
          <Image src="/dyvos-mark.png" alt="" width={82} height={30} priority />
          <span>Dyvos</span>
        </a>
        <PillRail items={right} active={active} side="right" />
      </div>

      <div className="site-nav__mobile">
        <div className="site-nav__bar">
          <a href="/" className="site-nav__brand" onClick={goHome}>
            <Image src="/dyvos-mark.png" alt="" width={72} height={26} priority />
            <span>Dyvos</span>
          </a>
          <button
            type="button"
            className="site-nav__menu-btn"
            aria-expanded={open}
            aria-controls="site-nav-sheet"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
        <div id="site-nav-sheet" className="site-nav__sheet" hidden={!open}>
          {NAV_ITEMS.map((item) => (
            <button
              key={item.name}
              type="button"
              className={item.name === active ? "is-active" : undefined}
              aria-current={item.name === active ? "page" : undefined}
              onClick={() => go(item)}
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
