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
import "./fade-headline.css";

gsap.registerPlugin(ScrollTrigger);

export default function FadeHeadline() {
  const rootRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const root = rootRef.current;
    const pin = pinRef.current;
    const frame = frameRef.current;
    const headline = headlineRef.current;
    if (!root || !pin || !frame || !headline || reduced) {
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
        scrub: 0.5,
        onUpdate: (self) => {
          progressRef.current = self.progress;
        },
      });
      gsap.fromTo(
        frame,
        { scale: 1 },
        {
          scale: 1.18,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.5,
          },
        },
      );
      gsap.fromTo(
        headline,
        { opacity: 1, y: 0 },
        {
          opacity: 0,
          y: -28,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "center top",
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
        className="fade-headline"
        id="hero"
        aria-labelledby="fade-headline-title"
      >
        <div ref={pinRef} className="fade-headline__pin">
          <div className="fade-headline__stage" aria-hidden="true">
            <div ref={frameRef} className="fade-headline__frame">
              <CorridorMedia
                reduced={reduced}
                playback={reduced ? "still" : "scrub"}
                progressRef={progressRef}
              />
            </div>
            <div className="fade-headline__shade" />
          </div>

          <div className="fade-headline__copy">
            <div ref={headlineRef} className="fade-headline__text">
              <p className="fade-headline__welcome">{HERO_WELCOME}</p>
              <h1 id="fade-headline-title" className="fade-headline__title">
                {HERO_HEADLINE}
              </h1>
            </div>
            <div className="fade-headline__actions">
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
