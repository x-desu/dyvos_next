"use client";

import { useEffect, useRef, useState } from "react";
import "./exit-opening.css";

const HEADLINE = "Built for the people already doing the work.";

function scrollToId(id: string) {
  const section = document.getElementById(id);
  if (section) {
    section.scrollIntoView({ behavior: "smooth" });
    return;
  }
  window.location.href = `/#${id}`;
}

export default function ExitOpening() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [motionOk, setMotionOk] = useState(false);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setMotionOk(!media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !motionOk) return;
    if (paused) {
      video.pause();
      return;
    }
    void video.play().catch(() => setReady(false));
  }, [motionOk, paused, ready]);

  return (
    <section className="exit-opening" aria-labelledby="exit-opening-title">
      <div className="exit-opening__media" aria-hidden="true">
        <img
          className="exit-opening__still"
          src="/hero-loop-poster.jpg"
          alt=""
          width={1920}
          height={1080}
        />
        {motionOk ? (
          <video
            ref={videoRef}
            className={ready ? "exit-opening__move is-ready" : "exit-opening__move"}
            poster="/hero-loop-poster.jpg"
            muted
            playsInline
            autoPlay
            preload="auto"
            onPlaying={() => {
              setReady(true);
              setFinished(false);
            }}
            onEnded={() => setFinished(true)}
            onError={() => setMotionOk(false)}
          >
            <source src="/hero-loop.mp4" type="video/mp4" />
          </video>
        ) : null}
        <div className="exit-opening__shade" />
      </div>

      <div className="exit-opening__copy">
        <h1 id="exit-opening-title" className="exit-opening__title">
          {HEADLINE}
        </h1>
        <div className="exit-opening__actions">
          <button
            type="button"
            className="exit-opening__btn exit-opening__btn--primary"
            onClick={() => scrollToId("target-project")}
          >
            Start a project
          </button>
          <button
            type="button"
            className="exit-opening__btn"
            onClick={() => scrollToId("target-about")}
          >
            More about us
          </button>
        </div>
        {motionOk && ready && !finished ? (
          <button
            type="button"
            className="exit-opening__pause"
            onClick={() => setPaused((value) => !value)}
            aria-pressed={paused}
          >
            {paused ? "Continue the approach" : "Pause the approach"}
          </button>
        ) : null}
      </div>
    </section>
  );
}
