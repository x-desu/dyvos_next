import AboutFrame from "./AboutFrame";
import {
  TEAM_AFTER,
  TEAM_BEFORE,
  TEAM_PHRASE,
  WHO_WE_ARE,
} from "../copy";
import "./about-frame.css";
import "./magenta-jamb.css";

export default function MagentaJamb() {
  return (
    <article className="magenta-jamb">
      <AboutFrame>
        <section className="magenta-jamb__block" aria-labelledby="magenta-jamb-title">
          <div className="magenta-jamb__jamb" aria-hidden="true" />
          <div className="magenta-jamb__copy">
            <h2 id="magenta-jamb-title">{WHO_WE_ARE}</h2>
            <p>
              {TEAM_BEFORE}
              <strong>{TEAM_PHRASE}</strong>
              {TEAM_AFTER}
            </p>
          </div>
        </section>
      </AboutFrame>
    </article>
  );
}
