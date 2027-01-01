"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import FadeHeadline from "./concepts/FadeHeadline";
import LowBrightCtas from "./concepts/LowBrightCtas";
import PinnedApproach from "./concepts/PinnedApproach";
import RestoredPush from "./concepts/RestoredPush";
import StillCopyScale from "./concepts/StillCopyScale";
import "./hero-shared.css";
import "./hero-lab.css";

gsap.registerPlugin(ScrollTrigger);

const CONCEPTS = [
  {
    id: "restored",
    name: "Restored push",
    note: "Previous layout. Scroll moves further into the exit.",
  },
  {
    id: "pinned",
    name: "Pinned approach",
    note: "The page holds while the corridor advances, then the copy lifts.",
  },
  {
    id: "still",
    name: "Still copy",
    note: "Copy stays put. The corridor plays, and scroll scales toward the exit.",
  },
  {
    id: "bright",
    name: "Low bright CTAs",
    note: "Bright actions sit low while the corridor continues behind them.",
  },
  {
    id: "fade",
    name: "Fade headline",
    note: "The headline fades as the corridor advances. The buttons remain.",
  },
] as const;

type ConceptId = (typeof CONCEPTS)[number]["id"];

export default function HeroLab() {
  const [concept, setConcept] = useState<ConceptId>("restored");
  const current = CONCEPTS.find((item) => item.id === concept) ?? CONCEPTS[0];

  useEffect(() => {
    const applyHash = () => {
      const fromHash = window.location.hash.replace("#", "") as ConceptId;
      if (CONCEPTS.some((item) => item.id === fromHash)) setConcept(fromHash);
    };
    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, []);

  useEffect(() => {
    const update = () => ScrollTrigger.update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    const frame = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => window.cancelAnimationFrame(frame);
  }, [concept]);

  const choose = (id: ConceptId) => {
    setConcept(id);
    window.history.replaceState(null, "", `#${id}`);
  };

  return (
    <main className="hero-lab">
      <div className="hero-lab__stage" data-concept={concept}>
        {concept === "restored" ? <RestoredPush /> : null}
        {concept === "pinned" ? <PinnedApproach /> : null}
        {concept === "still" ? <StillCopyScale /> : null}
        {concept === "bright" ? <LowBrightCtas /> : null}
        {concept === "fade" ? <FadeHeadline /> : null}
      </div>

      <div className="hero-lab__dock" role="tablist" aria-label="Hero concepts">
        <p className="hero-lab__note">{current.note}</p>
        <div className="hero-lab__tabs">
          {CONCEPTS.map((item, index) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={item.id === concept}
              className={item.id === concept ? "is-active" : undefined}
              onClick={() => choose(item.id)}
            >
              <span>{index + 1}</span>
              {item.name}
            </button>
          ))}
        </div>
      </div>
    </main>
  );
}
