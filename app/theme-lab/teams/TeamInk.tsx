import AboutFrame from "./AboutFrame";
import {
  TEAM_AFTER,
  TEAM_BEFORE,
  TEAM_PHRASE,
  WHO_WE_ARE,
} from "../copy";
import "./about-frame.css";
import "./team-ink.css";

export default function TeamInk() {
  return (
    <article className="team-ink">
      <AboutFrame>
        <section className="team-ink__block" aria-labelledby="team-ink-title">
          <h2 id="team-ink-title">{WHO_WE_ARE}</h2>
          <p>
            {TEAM_BEFORE}
            <strong>{TEAM_PHRASE}</strong>
            {TEAM_AFTER}
          </p>
        </section>
      </AboutFrame>
    </article>
  );
}
