"use client";

import { useEffect, useRef, useState } from "react";
import "./bottom-rail.css";

const HEADLINE = "The system behind the shift.";

export default function BottomRail() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [useVideo, setUseVideo] = useState(false);
  const [paused, setPaused] = useState(false);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let cancelled = false;

    const sync = async () => {
      if (motion.matches) {
        if (!cancelled) setUseVideo(false);
        return;
      }

      try {
        const response = await fetch("/hero-loop.mp4", { method: "HEAD" });
        if (!cancelled) setUseVideo(response.ok);
      } catch {
        if (!cancelled) setUseVideo(false);
      }
    };

    void sync();
    motion.addEventListener("change", sync);

    return () => {
      cancelled = true;
      motion.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !useVideo) return;
    if (paused) {
      video.pause();
      return;
    }

    const play = video.play();
    if (play) {
      play.catch(() => setUseVideo(false));
    }
  }, [useVideo, paused]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="bottom-rail" aria-labelledby="bottom-rail-title">
      <div className="bottom-rail__media" aria-hidden="true">
        <img
          className="bottom-rail__still"
          src="/hero-loop-poster.jpg"
          alt=""
        />
        {useVideo ? (
          <video
            ref={videoRef}
            className="bottom-rail__video"
            poster="/hero-loop-poster.jpg"
            autoPlay
            muted
            playsInline
            preload="metadata"
            onError={() => setUseVideo(false)}
            onEnded={() => setFinished(true)}
          >
            <source src="/hero-loop.mp4" type="video/mp4" />
          </video>
        ) : null}
        <div className="bottom-rail__shade" />
      </div>

      <div className="bottom-rail__rail">
        <h1 id="bottom-rail-title" className="bottom-rail__headline">
          {HEADLINE}
        </h1>
        <div className="bottom-rail__side">
          <div className="bottom-rail__actions">
            <button
              type="button"
              className="bottom-rail__btn bottom-rail__btn--primary"
              onClick={() => scrollTo("target-project")}
            >
              Start a project
            </button>
            <button
              type="button"
              className="bottom-rail__btn bottom-rail__btn--ghost"
              onClick={() => scrollTo("target-about")}
            >
              More about us
            </button>
          </div>
          {useVideo && !finished ? (
            <button
              type="button"
              className="bottom-rail__pause"
              onClick={() => setPaused((value) => !value)}
              aria-pressed={paused}
            >
              {paused ? "Continue the approach" : "Pause the approach"}
            </button>
          ) : null}
        </div>
      </div>
    </section>
  );
}
