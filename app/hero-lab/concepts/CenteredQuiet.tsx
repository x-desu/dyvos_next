"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import "./centered-quiet.css";

const HEADLINE =
  "We are a creative group of people who design influential brands and digital experiences.";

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
    void video.play().catch(() => setLoopOn(false));
  }, [loopOn]);

  return (
    <section className="centered-quiet" aria-labelledby="centered-quiet-heading">
      <div className="centered-quiet__media" aria-hidden="true">
        <Image
          src="/pexelsbg3.jpg"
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
            loop
            playsInline
            preload="metadata"
            onError={() => setLoopOn(false)}
          >
            <source src="/hero-loop.mp4" type="video/mp4" />
          </video>
        ) : null}
        <div className="centered-quiet__veil" />
      </div>

      <div className="centered-quiet__frame">
        <p className="centered-quiet__kicker">Welcome to Dyvos</p>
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
      </div>
    </section>
  );
}
