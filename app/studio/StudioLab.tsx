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
import "./studio.css";

gsap.registerPlugin(ScrollTrigger);

const TAKES = [
  {
    id: "wide-glide",
    name: "Wide glide",
    note: "The slow wide move, rebuilt at 4K.",
    motion: "play",
  },
  {
    id: "measured-push",
    name: "Measured push",
    note: "The even push, rebuilt at 4K.",
    motion: "play",
  },
  {
    id: "scroll-pace",
    name: "Scroll pace",
    note: "Scroll moves the corridor. The page holds until the push finishes.",
    motion: "scrub",
  },
  {
    id: "slow-settle",
    name: "Slow settle",
    note: "The gentlest move, rebuilt at 4K.",
    motion: "play",
  },
] as const;

const REEL = [
  {
    title: "Brands",
    line: "A mark, a voice, and a system that holds together.",
    image: "/hero-4k/still-wide.jpg",
  },
  {
    title: "Digital",
    line: "Sites and products with a clear point of view.",
    image: "/hero-4k/still-mid.jpg",
  },
  {
    title: "Experience",
    line: "The rooms, screens, and moments people remember.",
    image: "/hero-4k/still-close.jpg",
  },
  {
    title: "The group",
    line: "One studio for the brand and the experience around it.",
    image: "/hero-4k/still-end.jpg",
  },
];

const STACK = [
  {
    title: "Brands",
    line: "Influential identity, kept short and exact.",
    image: "/hero-4k/still-wide.jpg",
  },
  {
    title: "Digital experiences",
    line: "Interfaces that carry the brand without noise.",
    image: "/hero-4k/still-mid.jpg",
  },
  {
    title: "One group",
    line: "Design held in one place, from the first mark to the live site.",
    image: "/hero-4k/still-end.jpg",
  },
];

const INDEX = [
  { title: "Brand", line: "Names, marks, and the rules that keep them steady." },
  { title: "Digital", line: "Sites built to be used, not only looked at." },
  { title: "Experience", line: "The feeling of the work once someone is inside it." },
];

const LINES = [
  "A creative group",
  "designing influential brands",
  "and digital experiences.",
];

const STEPS = [
  { title: "Listen", line: "What the brand needs to say, and to whom." },
  { title: "Shape", line: "The idea, reduced until it can be carried." },
  { title: "Make", line: "The mark, the site, and the experience built together." },
  { title: "Release", line: "The work goes out, and stays coherent after launch." },
];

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
      className="studio-study__video"
      poster={`/hero-4k/${id}.jpg`}
      muted
      playsInline
      preload="auto"
      controls={reduced}
      aria-label={`${id} 4K corridor video`}
    >
      <source src={`/hero-4k/${id}.mp4`} type="video/mp4" />
    </video>
  );
}

function CorridorStudy({
  take,
  index,
  reduced,
}: {
  take: (typeof TAKES)[number];
  index: number;
  reduced: boolean;
}) {
  const rootRef = useRef<HTMLElement>(null);
  const progressRef = useRef(0);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || reduced) {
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
  }, [reduced, take.id]);

  return (
    <section
      ref={rootRef}
      className="studio-study"
      id={take.id}
      aria-labelledby={`${take.id}-title`}
    >
      <StudyVideo
        id={take.id}
        motion={take.motion}
        reduced={reduced}
        progressRef={progressRef}
      />
      <div className="studio-study__shade" />
      <div className="studio-study__copy">
        <p className="studio-study__index">
          {index + 1} · {take.name}
        </p>
        <p className="studio-study__welcome">{HERO_WELCOME}</p>
        <h2 id={`${take.id}-title`}>{HERO_HEADLINE}</h2>
        <p className="studio-study__note">{take.note}</p>
        <div className="studio-study__actions">
          <a href="/#target-project">{HERO_CTA_PRIMARY}</a>
          <a href="/about">{HERO_CTA_SECONDARY}</a>
        </div>
      </div>
    </section>
  );
}

function ReelSection({ reduced }: { reduced: boolean }) {
  const rootRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track || reduced) return;
    const media = gsap.matchMedia();
    media.add("(min-width: 801px)", () => {
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
      gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: () => `+=${distance() + window.innerHeight * 0.35}`,
          pin: true,
          scrub: 0.7,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    });
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    return () => {
      window.removeEventListener("load", refresh);
      media.revert();
    };
  }, [reduced]);

  return (
    <section ref={rootRef} className="studio-reel" id="section-1" aria-labelledby="reel-title">
      <div className="studio-reel__head">
        <p>Section 1</p>
        <h2 id="reel-title">A reel that moves sideways</h2>
      </div>
      <div ref={trackRef} className="studio-reel__track">
        {REEL.map((item) => (
          <article key={item.title} className="studio-reel__panel">
            <img src={item.image} alt="" />
            <div>
              <h3>{item.title}</h3>
              <p>{item.line}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function StackSection({ reduced }: { reduced: boolean }) {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || reduced) return;
    const cards = gsap.utils.toArray<HTMLElement>(".studio-stack__card", root);
    const media = gsap.matchMedia();
    media.add("(min-width: 801px)", () => {
      cards.forEach((card, index) => {
        if (index === cards.length - 1) return;
        gsap.to(card, {
          scale: 0.94,
          opacity: 0.45,
          ease: "none",
          scrollTrigger: {
            trigger: cards[index + 1],
            start: "top bottom",
            end: "top top",
            scrub: true,
          },
        });
        ScrollTrigger.create({
          trigger: card,
          start: "top top",
          endTrigger: root,
          end: "bottom bottom",
          pin: true,
          pinSpacing: false,
        });
      });
    });
    ScrollTrigger.refresh();
    return () => media.revert();
  }, [reduced]);

  return (
    <section ref={rootRef} className="studio-stack" id="section-2" aria-labelledby="stack-title">
      <div className="studio-stack__intro">
        <p>Section 2</p>
        <h2 id="stack-title">Cards that stack as you scroll</h2>
      </div>
      {STACK.map((item) => (
        <article key={item.title} className="studio-stack__card">
          <img src={item.image} alt="" />
          <div className="studio-stack__copy">
            <h3>{item.title}</h3>
            <p>{item.line}</p>
          </div>
        </article>
      ))}
    </section>
  );
}

function IndexSection({ reduced }: { reduced: boolean }) {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || reduced) return;
    const media = gsap.matchMedia();
    media.add("(min-width: 801px)", () => {
      const items = gsap.utils.toArray<HTMLElement>(".studio-index__item", root);
      items.forEach((item) => {
        gsap.fromTo(
          item,
          { opacity: 0.28 },
          {
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: item,
              start: "top 70%",
              end: "top 35%",
              scrub: true,
            },
          },
        );
      });
      ScrollTrigger.create({
        trigger: root,
        start: "top top",
        end: "bottom bottom",
        pin: ".studio-index__pin",
        pinSpacing: false,
      });
    });
    ScrollTrigger.refresh();
    return () => media.revert();
  }, [reduced]);

  return (
    <section ref={rootRef} className="studio-index" id="section-3" aria-labelledby="index-title">
      <div className="studio-index__pin">
        <p>Section 3</p>
        <h2 id="index-title">What we make</h2>
      </div>
      <div className="studio-index__list">
        {INDEX.map((item) => (
          <article key={item.title} className="studio-index__item">
            <h3>{item.title}</h3>
            <p>{item.line}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function StatementSection({ reduced }: { reduced: boolean }) {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || reduced) return;
    const ctx = gsap.context(() => {
      const lines = gsap.utils.toArray<HTMLElement>(".studio-statement__line", root);
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "+=180%",
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
        },
      });
      lines.forEach((line) => {
        timeline.fromTo(line, { opacity: 0.18, y: 28 }, { opacity: 1, y: 0, duration: 1 });
      });
    }, root);
    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={rootRef}
      className="studio-statement"
      id="section-4"
      aria-labelledby="statement-title"
    >
      <p>Section 4</p>
      <h2 id="statement-title" className="studio-statement__lines">
        {LINES.map((line) => (
          <span key={line} className="studio-statement__line">
            {line}
          </span>
        ))}
      </h2>
    </section>
  );
}

function ProcessSection({ reduced }: { reduced: boolean }) {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || reduced) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".studio-process__line",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top 80%",
            end: "bottom bottom",
            scrub: true,
          },
        },
      );
      gsap.utils.toArray<HTMLElement>(".studio-process__step", root).forEach((step) => {
        gsap.fromTo(
          step,
          { opacity: 0.25 },
          {
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: step,
              start: "top 94%",
              end: "top 78%",
              scrub: true,
            },
          },
        );
      });
    }, root);
    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section ref={rootRef} className="studio-process" id="section-5" aria-labelledby="process-title">
      <p>Section 5</p>
      <h2 id="process-title">How the work moves</h2>
      <div className="studio-process__rail">
        <span className="studio-process__line" aria-hidden="true" />
        <ol>
          {STEPS.map((step, index) => (
            <li key={step.title} className="studio-process__step">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.line}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default function StudioLab() {
  const reduced = usePrefersReducedMotion();

  return (
    <main className="studio">
      <header className="studio__intro">
        <p>4K corridor</p>
        <h1>The four moves, cleaned and enlarged</h1>
        <p>
          Wide glide, measured push, scroll pace, and slow settle. The photograph
          was cleaned of compression blocks, enlarged 2x and 4x, then the camera
          move was rendered at 4K. Five scroll sections follow.
        </p>
        <p className="studio__links">
          <a href="#wide-glide">Corridor</a>
          <a href="#section-1">Sections</a>
          <a href="/clarity">Earlier 1080p takes</a>
        </p>
      </header>

      <figure className="studio__compare">
        <figcaption>
          The same pillar, zoomed to one size. Left is the earlier 1080p frame.
          Middle is the 2x plate. Right is the 4K frame.
        </figcaption>
        <div className="studio__compare-grid">
          <figure>
            <img src="/hero-4k/compare-before.jpg" alt="Pillar from the earlier 1080p corridor frame, enlarged" />
            <figcaption>1080p</figcaption>
          </figure>
          <figure>
            <img src="/hero-4k/compare-2x.jpg" alt="The same pillar from the 2x plate" />
            <figcaption>2x</figcaption>
          </figure>
          <figure>
            <img src="/hero-4k/compare-after.jpg" alt="The same pillar from the 4K corridor frame" />
            <figcaption>4K</figcaption>
          </figure>
        </div>
        <div className="studio__compare-grid studio__compare-grid--zoom">
          <figure>
            <img src="/hero-4k/zoom-before.jpg" alt="Close crop of a pillar edge from the 1080p frame" />
            <figcaption>1080p edge</figcaption>
          </figure>
          <figure>
            <img src="/hero-4k/zoom-2x.jpg" alt="Close crop of the same pillar edge from the 2x plate" />
            <figcaption>2x edge</figcaption>
          </figure>
          <figure>
            <img src="/hero-4k/zoom-after.jpg" alt="Close crop of the same pillar edge from the 4K frame" />
            <figcaption>4K edge</figcaption>
          </figure>
        </div>
      </figure>

      {TAKES.map((take, index) => (
        <CorridorStudy key={take.id} take={take} index={index} reduced={reduced} />
      ))}

      <ReelSection reduced={reduced} />
      <StackSection reduced={reduced} />
      <IndexSection reduced={reduced} />
      <StatementSection reduced={reduced} />
      <ProcessSection reduced={reduced} />
    </main>
  );
}
