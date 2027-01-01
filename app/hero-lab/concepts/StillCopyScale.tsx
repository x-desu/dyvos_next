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
import "./still-copy-scale.css";

gsap.registerPlugin(ScrollTrigger);

export default function StillCopyScale() {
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
          scale: 1.12,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.8,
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
        className="still-copy"
        id="hero"
        aria-labelledby="still-copy-title"
      >
        <div ref={pinRef} className="still-copy__pin">
          <div className="still-copy__stage" aria-hidden="true">
            <div ref={frameRef} className="still-copy__frame">
              <CorridorMedia
                reduced={reduced}
                playback={reduced ? "still" : "play"}
                paused={paused}
              />
            </div>
            <div className="still-copy__shade" />
          </div>

          <div className="still-copy__copy">
            <p className="still-copy__welcome">{HERO_WELCOME}</p>
            <h1 id="still-copy-title" className="still-copy__title">
              {HERO_HEADLINE}
            </h1>
            <div className="still-copy__actions">
              <button
                type="button"
                onClick={() => scrollToLabSection("target-project")}
              >
                {HERO_CTA_PRIMARY}
              </button>
              <button
                type="button"
                onClick={() => scrollToLabSection("target-about")}
              >
                {HERO_CTA_SECONDARY}
              </button>
            </div>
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
        </div>
      </section>
      <HeroFollow />
    </>
  );
}
