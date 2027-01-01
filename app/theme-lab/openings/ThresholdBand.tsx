"use client";

import CorridorStage from "../CorridorStage";
import { LEDE, MORE, START, WELCOME } from "../copy";
import "./threshold-band.css";

export default function ThresholdBand() {
  return (
    <section className="threshold-band" aria-labelledby="threshold-band-title">
      <CorridorStage prefix="threshold-band" />
      <div className="threshold-band__mark" aria-hidden="true" />
      <div className="threshold-band__copy">
        <p className="threshold-band__welcome">{WELCOME}</p>
        <h1 id="threshold-band-title" className="threshold-band__title">
          {LEDE}
        </h1>
        <div className="threshold-band__actions">
          <button
            type="button"
            className="threshold-band__btn threshold-band__btn--primary"
          >
            {START}
          </button>
          <button type="button" className="threshold-band__btn">
            {MORE}
          </button>
        </div>
      </div>
    </section>
  );
}
