"use client";

import { useEffect, useMemo, useState } from "react";
import LineNav from "./concepts/LineNav";
import SplitNav from "./concepts/SplitNav";
import CurtainNav from "./concepts/CurtainNav";
import PillNav from "./concepts/PillNav";
import "./nav-lab.css";

const CONCEPTS = [
  {
    id: "line",
    name: "Quiet line",
    motion: "A thin underline slides under each link. On a phone, the menu fades in and the links rise.",
  },
  {
    id: "split",
    name: "Split mark",
    motion: "Links sit on either side of the name. On a phone, a sheet rises from the bottom.",
  },
  {
    id: "curtain",
    name: "Dark curtain",
    motion: "The menu drops a dark curtain over the page, then the links settle in.",
  },
  {
    id: "pill",
    name: "Moving pill",
    motion: "A capsule slides behind the current link. On a phone, the pill opens upward.",
  },
] as const;

const VIEWS = [
  { id: "desktop", label: "Desktop", width: 1120, height: 680, compact: false },
  { id: "tablet", label: "Tablet", width: 768, height: 680, compact: true },
  { id: "phone", label: "Phone", width: 390, height: 680, compact: true },
] as const;

export default function NavLab() {
  const [concept, setConcept] = useState<(typeof CONCEPTS)[number]["id"]>("line");
  const [view, setView] = useState<(typeof VIEWS)[number]["id"]>("desktop");

  useEffect(() => {
    if (window.innerWidth < 700) setView("phone");
    else if (window.innerWidth < 1100) setView("tablet");
  }, []);
  const current = CONCEPTS.find((item) => item.id === concept) ?? CONCEPTS[0];
  const frame = VIEWS.find((item) => item.id === view) ?? VIEWS[0];

  const preview = useMemo(() => {
    if (concept === "split") return <SplitNav compact={frame.compact} />;
    if (concept === "curtain") return <CurtainNav compact={frame.compact} />;
    if (concept === "pill") return <PillNav compact={frame.compact} />;
    return <LineNav compact={frame.compact} />;
  }, [concept, frame.compact]);

  return (
    <main className="nav-lab">
      <header className="nav-lab__intro">
        <p className="nav-lab__kicker">Navigation studies</p>
        <h1>Four menus to try</h1>
        <p>
          Each one works on desktop and on a phone. Open a menu, move through the
          links, then tell me which one to build into the site.
        </p>
      </header>

      <div className="nav-lab__controls">
        <div className="nav-lab__tabs" role="tablist" aria-label="Menu concepts">
          {CONCEPTS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={item.id === concept}
              className={item.id === concept ? "is-active" : undefined}
              onClick={() => setConcept(item.id)}
            >
              {item.name}
            </button>
          ))}
        </div>
        <div className="nav-lab__views" role="group" aria-label="Screen size">
          {VIEWS.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={item.id === view}
              className={item.id === view ? "is-active" : undefined}
              onClick={() => setView(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <p className="nav-lab__motion">{current.motion}</p>

      <div className="nav-lab__stage">
        <div
          className="nav-lab__frame"
          style={{ width: frame.width, height: frame.height }}
        >
          <div className="nav-lab__preview">{preview}</div>
          <div className="nav-lab__scene" aria-hidden="true">
            <p>Dyvos</p>
            <h2>A darker room for the menu to sit in.</h2>
          </div>
        </div>
      </div>
    </main>
  );
}
