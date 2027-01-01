"use client";

import { useEffect, useRef, useState } from "react";
import "./living-corridor.css";

const STILL = "/hero-loop-poster.jpg";
const LOOP = "/hero-loop.mp4";
const REDUCE_QUERY = "(prefers-reduced-motion: reduce)";

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function LivingCorridor() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [motionOk, setMotionOk] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [paused, setPaused] = useState(false);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(REDUCE_QUERY);
    const sync = () => {
      const allowed = !media.matches;
      setMotionOk(allowed);
      if (!allowed) {
        setVideoReady(false);
        setPaused(false);
      }
    };
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !motionOk || videoFailed) return;

    const play = () => {
      if (paused) return;
      void video.play().catch(() => {
        setVideoFailed(true);
        setVideoReady(false);
      });
    };

    const onVisibility = () => {
      if (document.hidden) video.pause();
      else play();
    };

    if (paused) video.pause();
    else play();

    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [motionOk, videoFailed, paused, videoReady]);

  const showVideo = motionOk && !videoFailed;
  const showPause = showVideo && videoReady && !finished;

  return (
    <section className="living-corridor" aria-labelledby="living-corridor-title">
      <div className="living-corridor__stage" aria-hidden="true">
        <img
          className="living-corridor__still"
          src={STILL}
          alt=""
          width={1920}
          height={1080}
          decoding="async"
        />
        {showVideo ? (
          <video
            ref={videoRef}
            className={
              videoReady
                ? "living-corridor__loop is-ready"
                : "living-corridor__loop"
            }
            poster={STILL}
            muted
            playsInline
            autoPlay
            preload="auto"
            onPlaying={() => {
              setVideoReady(true);
              setFinished(false);
            }}
            onEnded={() => setFinished(true)}
            onError={() => {
              setVideoFailed(true);
              setVideoReady(false);
            }}
          >
            <source src={LOOP} type="video/mp4" />
          </video>
        ) : null}
        <div className="living-corridor__scrim" />
      </div>

      <div className="living-corridor__copy">
        <h1 id="living-corridor-title" className="living-corridor__title">
          Care systems, built to be used.
        </h1>
        <p className="living-corridor__lede">
          Records, reporting, and the work around them.
        </p>
        <div className="living-corridor__actions">
          <button
            type="button"
            className="living-corridor__btn living-corridor__btn--primary"
            onClick={() => scrollToId("target-project")}
          >
            Start a project
          </button>
          <button
            type="button"
            className="living-corridor__btn"
            onClick={() => scrollToId("target-about")}
          >
            More about us
          </button>
        </div>
        {showPause ? (
          <button
            type="button"
            className="living-corridor__motion"
            onClick={() => setPaused((value) => !value)}
            aria-pressed={paused}
          >
            {paused ? "Play the corridor" : "Pause the corridor"}
          </button>
        ) : null}
      </div>
    </section>
  );
}
