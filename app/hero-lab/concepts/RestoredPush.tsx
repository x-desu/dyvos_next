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
import "./restored-push.css";

gsap.registerPlugin(ScrollTrigger);

export default function RestoredPush() {
  const rootRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const root = rootRef.current;
    const pin = pinRef.current;
    const frame = frameRef.current;
    if (!root || !pin || !frame || reduced) {
      progressRef.current = 0;
      return;
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: root,
        start: "top top",
        end: "bottom bottom",
        pin,
        pinSpacing: false,
        scrub: 0.45,
        onUpdate: (self) => {
          progressRef.current = self.progress;
        },
      });
      gsap.fromTo(
        frame,
        { scale: 1 },
        {
          scale: 1.22,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.45,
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
        className="restored-push"
        id="hero"
        aria-labelledby="restored-push-title"
      >
        <div ref={pinRef} className="restored-push__pin">
          <div className="restored-push__stage" aria-hidden="true">
            <div ref={frameRef} className="restored-push__frame">
              <CorridorMedia
                reduced={reduced}
                playback={reduced ? "still" : "scrub"}
                progressRef={progressRef}
              />
            </div>
            <div className="restored-push__shade" />
          </div>

          <div className="restored-push__copy">
            <p className="restored-push__welcome">{HERO_WELCOME}</p>
            <h1 id="restored-push-title" className="restored-push__title">
              {HERO_HEADLINE}
            </h1>
            <div className="restored-push__actions">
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
        </div>
      </section>
      <HeroFollow />
    </>
  );
}
