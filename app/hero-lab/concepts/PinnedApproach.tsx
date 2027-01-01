"use client";

import { useEffect, useRef } from "react";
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
import "./pinned-approach.css";

gsap.registerPlugin(ScrollTrigger);

export default function PinnedApproach() {
  const rootRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const root = rootRef.current;
    const frame = frameRef.current;
    const copy = copyRef.current;
    if (!root || !frame || !copy || reduced) {
      progressRef.current = 0;
      return;
    }

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "+=180%",
          pin: true,
          scrub: 0.7,
          anticipatePin: 1,
          onUpdate: (self) => {
            progressRef.current = self.progress;
          },
        },
      });

      timeline.fromTo(frame, { scale: 1 }, { scale: 1.28, ease: "none" }, 0);
      timeline.to(copy, { y: -72, opacity: 0, ease: "none" }, 0.62);
    }, root);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [reduced]);

  return (
    <>
      <section
        ref={rootRef}
        className="pinned-approach"
        id="hero"
        aria-labelledby="pinned-approach-title"
      >
        <div className="pinned-approach__stage" aria-hidden="true">
          <div ref={frameRef} className="pinned-approach__frame">
            <CorridorMedia
              reduced={reduced}
              playback={reduced ? "still" : "scrub"}
              progressRef={progressRef}
            />
          </div>
          <div className="pinned-approach__shade" />
        </div>

        <div ref={copyRef} className="pinned-approach__copy">
          <p className="pinned-approach__welcome">{HERO_WELCOME}</p>
          <h1 id="pinned-approach-title" className="pinned-approach__title">
            {HERO_HEADLINE}
          </h1>
          <div className="pinned-approach__actions">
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
        </div>
      </section>
      <HeroFollow />
    </>
  );
}
