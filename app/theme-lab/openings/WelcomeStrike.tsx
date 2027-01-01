"use client";

import CorridorStage from "../CorridorStage";
import { LEDE, MORE, START, WELCOME } from "../copy";
import "./welcome-strike.css";

export default function WelcomeStrike() {
  return (
    <section className="welcome-strike" aria-labelledby="welcome-strike-title">
      <CorridorStage prefix="welcome-strike" />
      <div className="welcome-strike__copy">
        <p className="welcome-strike__welcome">{WELCOME}</p>
        <h1 id="welcome-strike-title" className="welcome-strike__title">
          {LEDE}
        </h1>
        <div className="welcome-strike__actions">
          <button
            type="button"
            className="welcome-strike__btn welcome-strike__btn--primary"
          >
            {START}
          </button>
          <button type="button" className="welcome-strike__btn">
            {MORE}
          </button>
        </div>
      </div>
    </section>
  );
}
