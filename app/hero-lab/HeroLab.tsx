"use client";

import { useEffect, useState } from "react";
import BottomRail from "./concepts/BottomRail";
import CenteredQuiet from "./concepts/CenteredQuiet";
import ExitOpening from "./concepts/ExitOpening";
import LivingCorridor from "./concepts/LivingCorridor";
import SplitFrame from "./concepts/SplitFrame";
import TypeStage from "./concepts/TypeStage";
import "./hero-lab.css";

const CONCEPTS = [
  {
    id: "living",
    name: "Care systems",
    note: "Left aligned. Care systems, built to be used.",
  },
  {
    id: "centered",
    name: "Less friction",
    note: "Centered. Healthcare work, with less friction.",
  },
  {
    id: "split",
    name: "Clinic software",
    note: "Split frame. Software for the people running the clinic.",
  },
  {
    id: "type",
    name: "The report",
    note: "Large type. The record, then the report.",
  },
  {
    id: "rail",
    name: "The shift",
    note: "Bottom rail. The system behind the shift.",
  },
  {
    id: "opening",
    name: "The work",
    note: "Low on the photograph. Built for the people already doing the work.",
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
        {concept === "opening" ? <ExitOpening /> : null}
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
