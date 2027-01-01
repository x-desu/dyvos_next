"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import "./centered-quiet.css";

const HEADLINE = "Healthcare work, with less friction.";

const HEADLINE_WORDS = HEADLINE.split(" ");

function scrollToSection(sectionId: string) {
  const section = document.getElementById(sectionId);
  if (section) {
    section.scrollIntoView({ behavior: "smooth" });
    return;
  }
  window.location.href = `/#${sectionId}`;
}

export default function CenteredQuiet() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [loopOn, setLoopOn] = useState(false);
  const [paused, setPaused] = useState(false);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setLoopOn(!motion.matches);
    sync();
    motion.addEventListener("change", sync);
    return () => motion.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !loopOn) return;
    if (paused) {
      video.pause();
      return;
    }
    void video.play().catch(() => setLoopOn(false));
  }, [loopOn, paused]);

  return (
    <section className="centered-quiet" aria-labelledby="centered-quiet-heading">
      <div className="centered-quiet__media" aria-hidden="true">
        <Image
          src="/hero-loop-poster.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="centered-quiet__photo"
        />
        {loopOn ? (
          <video
            ref={videoRef}
            className="centered-quiet__loop"
            poster="/hero-loop-poster.jpg"
            muted
            playsInline
            preload="metadata"
            onError={() => setLoopOn(false)}
            onEnded={() => setFinished(true)}
          >
            <source src="/hero-loop.mp4" type="video/mp4" />
          </video>
        ) : null}
        <div className="centered-quiet__veil" />
      </div>

      <div className="centered-quiet__frame">
        <h1 id="centered-quiet-heading" className="centered-quiet__title">
          {HEADLINE_WORDS.map((word, index) => (
            <span key={`${word}-${index}`}>
              <span
                className="centered-quiet__word"
                style={{ ["--cq-i" as string]: index }}
              >
                {word}
              </span>
              {index < HEADLINE_WORDS.length - 1 ? " " : null}
            </span>
          ))}
        </h1>
        <div className="centered-quiet__actions">
          <button
            type="button"
            className="centered-quiet__btn centered-quiet__btn--primary"
            onClick={() => scrollToSection("target-project")}
          >
            Start a project
          </button>
          <button
            type="button"
            className="centered-quiet__btn centered-quiet__btn--ghost"
            onClick={() => scrollToSection("target-about")}
          >
            More about us
          </button>
        </div>
        {loopOn && !finished ? (
          <button
            type="button"
            className="centered-quiet__pause"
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
