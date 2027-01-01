"use client";

import CorridorStage from "../CorridorStage";
import { LEDE, MORE, START, WELCOME } from "../copy";
import "./exit-pool.css";

export default function ExitPool() {
  return (
    <section className="exit-pool" aria-labelledby="exit-pool-title">
      <CorridorStage prefix="exit-pool" />
      <div className="exit-pool__copy">
        <p className="exit-pool__welcome">{WELCOME}</p>
        <h1 id="exit-pool-title" className="exit-pool__title">
          {LEDE}
        </h1>
        <div className="exit-pool__actions">
          <button type="button" className="exit-pool__btn exit-pool__btn--primary">
            {START}
          </button>
          <button type="button" className="exit-pool__btn">
            {MORE}
          </button>
        </div>
      </div>
    </section>
  );
}
