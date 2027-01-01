"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CorridorMedia from "../CorridorMedia";
import HeroFollow from "../HeroFollow";
import {
  HERO_CTA_PRIMARY,
  HERO_CTA_SECONDARY,
  HERO_HEADLINE,
  HERO_WELCOME,
  scrollToLabSection,
} from "../hero-copy";
import { usePrefersReducedMotion } from "../usePrefersReducedMotion";
import "./low-bright-ctas.css";

gsap.registerPlugin(ScrollTrigger);

export default function LowBrightCtas() {
  const rootRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    const pin = pinRef.current;
    const frame = frameRef.current;
    if (!root || !pin || !frame || reduced) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: root,
        start: "top top",
        end: "bottom bottom",
        pin,
        pinSpacing: false,
      });
      gsap.fromTo(
        frame,
        { scale: 1 },
        {
          scale: 1.1,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.7,
          },
        },
      );
    }, root);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [reduced]);

  return (
    <>
      <section
        ref={rootRef}
        className="low-bright"
        id="hero"
        aria-labelledby="low-bright-title"
      >
        <div ref={pinRef} className="low-bright__pin">
          <div className="low-bright__stage" aria-hidden="true">
            <div ref={frameRef} className="low-bright__frame">
              <CorridorMedia
                reduced={reduced}
                playback={reduced ? "still" : "play"}
                paused={paused}
              />
            </div>
            <div className="low-bright__shade" />
          </div>

          <div className="low-bright__copy">
            <p className="low-bright__welcome">{HERO_WELCOME}</p>
            <h1 id="low-bright-title" className="low-bright__title">
              {HERO_HEADLINE}
            </h1>
            {!reduced ? (
              <button
                type="button"
                className="hero-pause"
                onClick={() => setPaused((value) => !value)}
                aria-pressed={paused}
              >
                {paused ? "Play the corridor" : "Pause the corridor"}
              </button>
            ) : null}
          </div>

          <div className="low-bright__dock">
            <button
              type="button"
              className="low-bright__btn low-bright__btn--fill"
              onClick={() => scrollToLabSection("target-project")}
            >
              {HERO_CTA_PRIMARY}
            </button>
            <button
              type="button"
              className="low-bright__btn"
              onClick={() => scrollToLabSection("target-about")}
            >
              {HERO_CTA_SECONDARY}
            </button>
          </div>
        </div>
      </section>
      <HeroFollow />
    </>
  );
}
