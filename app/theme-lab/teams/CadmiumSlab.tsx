import AboutFrame from "./AboutFrame";
import {
  TEAM_AFTER,
  TEAM_BEFORE,
  TEAM_PHRASE,
  WHO_WE_ARE,
} from "../copy";
import "./about-frame.css";
import "./cadmium-slab.css";

export default function CadmiumSlab() {
  return (
    <article className="cadmium-slab">
      <AboutFrame>
        <section className="cadmium-slab__block" aria-labelledby="cadmium-slab-title">
          <h2 id="cadmium-slab-title">{WHO_WE_ARE}</h2>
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
