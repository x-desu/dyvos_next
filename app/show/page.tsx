import type { Metadata } from "next";
import "./show.css";

export const metadata: Metadata = {
  title: "Corridor studies · Dyvos",
  description: "Corridor videos, hero studies, and color studies for comparison.",
};

const TAKES = [
  {
    id: "slow-wide",
    name: "Slow and wide",
    note: "A 14-second eased push. The corridor stays wide while the exit grows.",
  },
  {
    id: "scrub-linear",
    name: "Steady push",
    note: "The same framing, paced more evenly over 10 seconds.",
  },
  {
    id: "close-approach",
    name: "Close approach",
    note: "Starts partway down the corridor and moves toward the exit.",
  },
  {
    id: "bright-exit",
    name: "Bright exit",
    note: "The close move, with the shadows lifted slightly.",
  },
  {
    id: "deep-entry",
    name: "Deep entry",
    note: "A longer push that ends much closer. The last frames are softer.",
  },
  {
    id: "settle-then-push",
    name: "Settle, then push",
    note: "The opening settles, then the same deep push continues.",
  },
] as const;

const HERO = [
  ["hero-restored.jpg", "Restored push", "The original headline and buttons, with the corridor moving in."],
  ["hero-pinned.jpg", "Pinned approach", "The page holds while the corridor moves, then the rest of the page continues."],
  ["hero-still.jpg", "Still copy", "The words stay put while the corridor moves behind them."],
  ["hero-bright.jpg", "Low bright CTAs", "The original buttons sit lower and use a brighter fill."],
  ["hero-fade.jpg", "Fade headline", "The headline eases in after the corridor has started moving."],
] as const;

const OPENINGS = [
  ["open-apron.jpg", "Cadmium apron", "A bright yellow block behind the two buttons."],
  ["open-exit.jpg", "Exit pool", "A warm light sitting on the dark exit."],
  ["open-strike.jpg", "Welcome strike", "A bright mark beside the welcome line."],
  ["open-band.jpg", "Threshold band", "A color band across the lower part of the opening."],
  ["open-daylight.jpg", "Daylight type", "Lighter type against the dark corridor."],
  ["open-apron-phone.jpg", "Cadmium apron, phone", "The same yellow button block on a narrow screen."],
] as const;

const TEAMS = [
  ["team-slab.jpg", "Cadmium slab", "A yellow block behind the team wording."],
  ["team-ink.jpg", "Team ink", "Bright magenta on the team line."],
  ["team-jamb.jpg", "Magenta jamb", "A magenta edge beside the team section."],
] as const;

export default function ShowPage() {
  return (
    <main className="show">
      <header className="show__intro">
        <p>Corridor studies</p>
        <h1>The videos and screens</h1>
        <p>
          Play each corridor take. Below that are the hero studies and the
          brighter opening and team treatments. The live homepage is unchanged.
        </p>
        <p className="show__links">
          <a href="/studio">4K corridor and sections</a>
          <a href="/clarity">Sharp corridor</a>
          <a href="/takes">Full-size takes</a>
          <a href="/hero-lab">Hero studies</a>
          <a href="/theme-lab">Color studies</a>
        </p>
      </header>

      <section className="show__section" aria-labelledby="takes-heading">
        <h2 id="takes-heading">Six corridor takes</h2>
        <ol className="show__takes">
          {TAKES.map((take, index) => (
            <li key={take.id} id={take.id}>
              <div className="show__label">
                <span>{index + 1}</span>
                <div>
                  <h3>{take.name}</h3>
                  <p>{take.note}</p>
                </div>
              </div>
              <video
                controls
                playsInline
                preload="metadata"
                poster={`/show/${take.id}-poster.jpg`}
              >
                <source src={`/show/${take.id}.mp4`} type="video/mp4" />
              </video>
            </li>
          ))}
        </ol>
      </section>

      <section className="show__section" aria-labelledby="stills-heading">
        <h2 id="stills-heading">Start and end of four takes</h2>
        <div className="show__pairs">
          {[
            ["slow-wide", "Slow and wide"],
            ["close-approach", "Close approach"],
            ["bright-exit", "Bright exit"],
            ["deep-entry", "Deep entry"],
          ].map(([id, name]) => (
            <figure key={id}>
              <figcaption>{name}</figcaption>
              <div className="show__pair">
                <img src={`/show/${id}-start.jpg`} alt={`${name}, start of the move`} />
                <img src={`/show/${id}-end.jpg`} alt={`${name}, closer to the exit`} />
              </div>
            </figure>
          ))}
        </div>
      </section>

      <section className="show__section" aria-labelledby="hero-heading">
        <h2 id="hero-heading">Hero studies</h2>
        <div className="show__grid">
          {HERO.map(([file, name, note]) => (
            <figure key={file}>
              <img src={`/show/${file}`} alt={name} />
              <figcaption>
                <strong>{name}</strong>
                <span>{note}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="show__section" aria-labelledby="open-heading">
        <h2 id="open-heading">Opening colors</h2>
        <div className="show__grid">
          {OPENINGS.map(([file, name, note]) => (
            <figure key={file}>
              <img src={`/show/${file}`} alt={name} />
              <figcaption>
                <strong>{name}</strong>
                <span>{note}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="show__section" aria-labelledby="team-heading">
        <h2 id="team-heading">Team colors</h2>
        <div className="show__grid">
          {TEAMS.map(([file, name, note]) => (
            <figure key={file}>
              <img src={`/show/${file}`} alt={name} />
              <figcaption>
                <strong>{name}</strong>
                <span>{note}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </main>
  );
}
