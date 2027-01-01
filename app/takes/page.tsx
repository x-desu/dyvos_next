import type { Metadata } from "next";
import "./takes.css";

export const metadata: Metadata = {
  title: "Corridor takes · Dyvos",
  description: "Six corridor videos moving toward the exit, for comparison.",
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

export default function TakesPage() {
  return (
    <main className="takes">
      <header className="takes__intro">
        <p>Corridor takes</p>
        <h1>Six ways into the exit</h1>
        <p>
          Each video is made from the original corridor photograph. Play one,
          then compare it with the others. The live homepage is unchanged.
        </p>
        <p className="takes__links">
          <a href="/show">Videos and screenshots</a>
          <a href="/hero-lab">Hero studies</a>
          <a href="/theme-lab">Color studies</a>
        </p>
      </header>

      <ol className="takes__list">
        {TAKES.map((take, index) => (
          <li key={take.id} className="takes__item" id={take.id}>
            <div className="takes__label">
              <span>{index + 1}</span>
              <div>
                <h2>{take.name}</h2>
                <p>{take.note}</p>
              </div>
            </div>
            <video
              className="takes__video"
              controls
              playsInline
              preload="metadata"
              poster={`/hero-takes/${take.id}.jpg`}
            >
              <source src={`/hero-takes/${take.id}.mp4`} type="video/mp4" />
            </video>
          </li>
        ))}
      </ol>
    </main>
  );
}
