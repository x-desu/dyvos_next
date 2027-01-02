"use client";

import { useEffect, useRef, type MutableRefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  HERO_CTA_PRIMARY,
  HERO_CTA_SECONDARY,
  HERO_HEADLINE,
  HERO_WELCOME,
} from "../hero-lab/hero-copy";
import { usePrefersReducedMotion } from "../hero-lab/usePrefersReducedMotion";
import "./clarity.css";

gsap.registerPlugin(ScrollTrigger);

const TAKES = [
  {
    id: "wide-glide",
    name: "Wide glide",
    note: "A slow 12-second move. The corridor stays wide, and the exit grows only a little.",
    motion: "play",
    copy: "hold",
  },
  {
    id: "measured-push",
    name: "Measured push",
    note: "An even pace into the exit, stopping while the frames are still sharp.",
    motion: "play",
    copy: "hold",
  },
  {
    id: "short-approach",
    name: "Short approach",
    note: "Starts a little closer, then a short push. The near frames stay readable.",
    motion: "play",
    copy: "hold",
  },
  {
    id: "hold-then-glide",
    name: "Hold, then glide",
    note: "The opening holds, then the corridor eases forward.",
    motion: "play",
    copy: "hold",
  },
  {
    id: "scroll-pace",
    name: "Scroll pace",
    note: "Scroll moves the corridor. The page holds until the push finishes.",
    motion: "scrub",
    copy: "hold",
  },
  {
    id: "slow-settle",
    name: "Slow settle",
    note: "The longest and gentlest move, ending well before the close crop.",
    motion: "play",
    copy: "hold",
  },
] as const;

function StudyVideo({
  id,
  motion,
  reduced,
  progressRef,
}: {
  id: string;
  motion: "play" | "scrub";
  reduced: boolean;
  progressRef: MutableRefObject<number>;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reduced) return;

    if (motion === "play") {
      const play = () => {
        video.currentTime = 0;
        void video.play().catch(() => undefined);
      };
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) play();
          else video.pause();
        },
        { threshold: 0.45 },
      );
      observer.observe(video);
      return () => observer.disconnect();
    }

    video.pause();
    let frame = 0;
    const tick = () => {
      const duration = video.duration;
      if (duration && Number.isFinite(duration)) {
        const next = Math.min(
          Math.max(0, duration - 0.04),
          Math.max(0, progressRef.current) * duration,
        );
        if (!video.seeking && Math.abs(video.currentTime - next) > 0.03) {
          try {
            video.currentTime = next;
          } catch {
            /* Seek can fail until the file is ready. */
          }
        }
      }
      frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [id, motion, progressRef, reduced]);

  return (
    <video
      ref={videoRef}
      className="clarity-study__video"
      poster={`/hero-sharp/${id}.jpg`}
      muted
      playsInline
      preload="auto"
      controls={reduced}
      aria-label={`${id} corridor video`}
    >
      <source src={`/hero-sharp/${id}.mp4`} type="video/mp4" />
    </video>
  );
}

function Study({
  take,
  index,
  reduced,
}: {
  take: (typeof TAKES)[number];
  index: number;
  reduced: boolean;
}) {
  const rootRef = useRef<HTMLElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);

  useEffect(() => {
    const root = rootRef.current;
    const copy = copyRef.current;
    if (!root || !copy || reduced) {
      progressRef.current = 0;
      return;
    }

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "+=160%",
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          onUpdate: (self) => {
            progressRef.current = self.progress;
          },
        },
      });
      timeline.to({}, { duration: 1 });
    }, root);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [reduced, take.copy]);

  return (
    <section
      ref={rootRef}
      className="clarity-study"
      id={take.id}
      aria-labelledby={`${take.id}-title`}
    >
      <StudyVideo
        id={take.id}
        motion={take.motion}
        reduced={reduced}
        progressRef={progressRef}
      />
      <div className="clarity-study__shade" />
      <div ref={copyRef} className="clarity-study__copy">
        <p className="clarity-study__index">
          {index + 1} · {take.name}
        </p>
        <p className="clarity-study__welcome">{HERO_WELCOME}</p>
        <h2 id={`${take.id}-title`}>{HERO_HEADLINE}</h2>
        <p className="clarity-study__note">{take.note}</p>
        <div className="clarity-study__actions">
          <a href="/#target-project">{HERO_CTA_PRIMARY}</a>
          <a href="/about">{HERO_CTA_SECONDARY}</a>
        </div>
      </div>
    </section>
  );
}

export default function ClarityLab() {
  const reduced = usePrefersReducedMotion();

  return (
    <main className="clarity">
      <header className="clarity__intro">
        <p>Sharp corridor</p>
        <h1>Six moves that stay clear</h1>
        <p>
          Each video stops before the photograph has to be enlarged. Scroll
          through the studies. The live homepage is unchanged.
        </p>
        <p className="clarity__links">
          <a href="#wide-glide">Start</a>
          <a href="/show">Earlier studies</a>
        </p>
      </header>

      <ol className="clarity__reel">
        {TAKES.map((take) => (
          <li key={take.id}>
            <h2>{take.name}</h2>
            <p>{take.note}</p>
            <video
              controls
              playsInline
              preload="metadata"
              poster={`/hero-sharp/${take.id}.jpg`}
            >
              <source src={`/hero-sharp/${take.id}.mp4`} type="video/mp4" />
            </video>
          </li>
        ))}
      </ol>

      {TAKES.map((take, index) => (
        <Study key={take.id} take={take} index={index} reduced={reduced} />
      ))}
    </main>
  );
}
