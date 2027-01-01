"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import "./split-frame.css";

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function goToSection(sectionId: string, href: string) {
  const section = document.getElementById(sectionId);
  if (section) {
    section.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
    return;
  }
  window.location.assign(href);
}

export default function SplitFrame() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [loopReady, setLoopReady] = useState(false);
  const [loopFailed, setLoopFailed] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [paused, setPaused] = useState(false);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reduceMotion || loopFailed) return;
    if (paused) {
      video.pause();
      return;
    }
    void video.play().catch(() => {
      setPaused(true);
    });
  }, [loopReady, loopFailed, paused, reduceMotion]);

  const showLoop = loopReady && !loopFailed && !reduceMotion;

  return (
    <section
      className={showLoop ? "split-frame is-looping" : "split-frame"}
      id="hero"
      aria-labelledby="split-frame-title"
    >
      <div className="split-frame__copy">
        <h1 className="split-frame__title" id="split-frame-title">
          Software for the people running the clinic.
        </h1>
        <div className="split-frame__actions">
          <button
            type="button"
            className="split-frame__btn split-frame__btn--primary"
            onClick={() => goToSection("target-project", "/#target-project")}
          >
            Start a project
          </button>
          <button
            type="button"
            className="split-frame__btn split-frame__btn--ghost"
            onClick={() => goToSection("target-about", "/about")}
          >
            More about us
          </button>
        </div>
      </div>

      <div className="split-frame__media">
        <div className="split-frame__frame">
          <Image
            src="/hero-loop-poster.jpg"
            alt="A dark concrete corridor receding toward a distant opening"
            fill
            priority
            sizes="(max-width: 899px) 100vw, 52vw"
            className="split-frame__still"
          />
          {!reduceMotion && !loopFailed ? (
            <video
              ref={videoRef}
              className="split-frame__loop"
              src="/hero-loop.mp4"
              poster="/hero-loop-poster.jpg"
              muted
              playsInline
              preload="metadata"
              aria-hidden="true"
              onLoadedData={() => setLoopReady(true)}
              onEnded={() => setFinished(true)}
              onError={() => {
                setLoopFailed(true);
                setLoopReady(false);
              }}
            />
          ) : null}
          {showLoop && !finished ? (
            <button
              type="button"
              className="split-frame__motion"
              onClick={() => setPaused((value) => !value)}
              aria-pressed={paused}
            >
              {paused ? "Play corridor" : "Pause corridor"}
            </button>
          ) : null}
        </div>
      </div>
    </section>
  );
}
