"use client";

import CorridorStage from "../CorridorStage";
import { LEDE, MORE, START, WELCOME } from "../copy";
import "./cadmium-apron.css";

export default function CadmiumApron() {
  return (
    <section className="cadmium-apron" aria-labelledby="cadmium-apron-title">
      <CorridorStage prefix="cadmium-apron" />
      <div className="cadmium-apron__copy">
        <p className="cadmium-apron__welcome">{WELCOME}</p>
        <h1 id="cadmium-apron-title" className="cadmium-apron__title">
          {LEDE}
        </h1>
        <div className="cadmium-apron__apron">
          <div className="cadmium-apron__actions">
            <button type="button" className="cadmium-apron__btn cadmium-apron__btn--primary">
              {START}
            </button>
            <button type="button" className="cadmium-apron__btn">
              {MORE}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
