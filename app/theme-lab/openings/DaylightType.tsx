"use client";

import CorridorStage from "../CorridorStage";
import { LEDE, MORE, START, WELCOME } from "../copy";
import "./daylight-type.css";

export default function DaylightType() {
  return (
    <section className="daylight-type" aria-labelledby="daylight-type-title">
      <CorridorStage prefix="daylight-type" />
      <div className="daylight-type__copy">
        <p className="daylight-type__welcome">{WELCOME}</p>
        <h1 id="daylight-type-title" className="daylight-type__title">
          {LEDE}
        </h1>
        <div className="daylight-type__actions">
          <button
            type="button"
            className="daylight-type__btn daylight-type__btn--primary"
          >
            {START}
          </button>
          <button type="button" className="daylight-type__btn">
            {MORE}
          </button>
        </div>
      </div>
    </section>
  );
}
