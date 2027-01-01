"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import "./type-stage.css";

const HEADLINE = "The record, then the report.";

const HEADLINE_WORDS = HEADLINE.split(" ");

function scrollToSection(sectionId: string) {
  const section = document.getElementById(sectionId);
  if (section) {
    section.scrollIntoView({ behavior: "smooth" });
    return;
  }
  window.location.href = `/#${sectionId}`;
}

export default function TypeStage() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [live, setLive] = useState(false);
  const [loopReady, setLoopReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const [finished, setFinished] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!titleRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let revealed = false;
    const reveal = () => {
      if (cancelled || revealed || !titleRef.current) return;
      revealed = true;
      const words = Array.from(
        titleRef.current.querySelectorAll<HTMLElement>(".type-stage__word"),
      );
      let line = 0;
      let lastTop = Number.NEGATIVE_INFINITY;
      for (const word of words) {
        const top = word.offsetTop;
        if (top > lastTop + 4) {
          if (lastTop !== Number.NEGATIVE_INFINITY) line += 1;
          lastTop = top;
        }
        word.style.setProperty("--ts-line", String(line));
      }
      setLive(true);
    };
    const prepare = async () => {
      try {
        await document.fonts.ready;
      } catch {
        /* FontFaceSet can reject in older engines; measure anyway. */
      }
      reveal();
    };
    const fallback = window.setTimeout(reveal, 900);

    void prepare();
    return () => {
      cancelled = true;
      window.clearTimeout(fallback);
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch("/hero-loop.mp4", { method: "HEAD" })
      .then((response) => {
        if (!cancelled && response.ok) setLoopReady(true);
      })
      .catch(() => {
        if (!cancelled) setLoopReady(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !loopReady) return;
    if (reduced || paused) {
      video.pause();
      return;
    }
    const play = video.play();
    if (play) play.catch(() => setPaused(true));
  }, [loopReady, paused, reduced]);

  const showLoop = loopReady && !reduced;

  return (
    <section
      className={live ? "type-stage is-live" : "type-stage"}
      aria-labelledby="type-stage-heading"
    >
      <div className="type-stage__inner">
        <h1
          id="type-stage-heading"
          ref={titleRef}
          className="type-stage__title"
        >
          {HEADLINE_WORDS.map((word, index) => (
            <span className="type-stage__token" key={`${word}-${index}`}>
              <span className="type-stage__clip">
                <span className="type-stage__word">{word}</span>
              </span>
              {index < HEADLINE_WORDS.length - 1 ? " " : null}
            </span>
          ))}
        </h1>

        <figure className="type-stage__window">
          <div className="type-stage__aperture">
            <Image
              src="/hero-loop-poster.jpg"
              alt="A long, dark corridor receding toward a distant opening"
              fill
              priority
              sizes="(max-width: 860px) 70vw, 280px"
              className="type-stage__still"
            />
            {showLoop ? (
              <video
                ref={videoRef}
                className="type-stage__loop is-on"
                muted
                playsInline
                preload="metadata"
                poster="/hero-loop-poster.jpg"
                aria-hidden="true"
                onEnded={() => setFinished(true)}
              >
                <source src="/hero-loop.mp4" type="video/mp4" />
              </video>
            ) : null}
          </div>
          {showLoop && !finished ? (
            <button
              type="button"
              className="type-stage__pause"
              onClick={() => setPaused((value) => !value)}
            >
              {paused ? "Play corridor" : "Pause corridor"}
            </button>
          ) : null}
        </figure>

        <div className="type-stage__actions">
          <button
            type="button"
            className="type-stage__btn type-stage__btn--primary"
            onClick={() => scrollToSection("target-project")}
          >
            Start a project
          </button>
          <button
            type="button"
            className="type-stage__btn type-stage__btn--ghost"
            onClick={() => scrollToSection("target-about")}
          >
            More about us
          </button>
        </div>
      </div>
    </section>
  );
}
