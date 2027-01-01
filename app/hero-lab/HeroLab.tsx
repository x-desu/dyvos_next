"use client";

import { useEffect, useState } from "react";
import BottomRail from "./concepts/BottomRail";
import CenteredQuiet from "./concepts/CenteredQuiet";
import LivingCorridor from "./concepts/LivingCorridor";
import SplitFrame from "./concepts/SplitFrame";
import TypeStage from "./concepts/TypeStage";
import "./hero-lab.css";

const CONCEPTS = [
  {
    id: "living",
    name: "Living corridor",
    note: "The current photograph, moving as a slow endless loop, with the original left-aligned copy.",
  },
  {
    id: "centered",
    name: "Centered quiet",
    note: "A centered serif headline over the moving corridor, with the two actions underneath.",
  },
  {
    id: "split",
    name: "Split frame",
    note: "Copy on the left, the corridor held in a tall frame on the right.",
  },
  {
    id: "type",
    name: "Type stage",
    note: "Large type leads, and the photograph sits in a window beside the words.",
  },
  {
    id: "rail",
    name: "Bottom rail",
    note: "The corridor fills the screen. The sentence and actions sit on a rail at the bottom.",
  },
] as const;

type ConceptId = (typeof CONCEPTS)[number]["id"];

export default function HeroLab() {
  const [concept, setConcept] = useState<ConceptId>("living");
  const current = CONCEPTS.find((item) => item.id === concept) ?? CONCEPTS[0];

  useEffect(() => {
    const fromHash = window.location.hash.replace("#", "") as ConceptId;
    if (CONCEPTS.some((item) => item.id === fromHash)) setConcept(fromHash);
  }, []);

  const choose = (id: ConceptId) => {
    setConcept(id);
    window.history.replaceState(null, "", `#${id}`);
  };

  return (
    <main className="hero-lab">
      <div className="hero-lab__stage" data-concept={concept}>
        {concept === "living" ? <LivingCorridor /> : null}
        {concept === "centered" ? <CenteredQuiet /> : null}
        {concept === "split" ? <SplitFrame /> : null}
        {concept === "type" ? <TypeStage /> : null}
        {concept === "rail" ? <BottomRail /> : null}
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
