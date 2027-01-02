"use client";
import { motion, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import Lenis from "@studio-freight/lenis";
import "./hero.css";

const TAKES = [
  {
    id: "glide",
    name: "Glide",
    src: "/hero-4k/wide-glide.mp4",
    poster: "/hero-4k/wide-glide.jpg",
  },
  {
    id: "measured",
    name: "Measured push",
    src: "/hero-4k/measured-push.mp4",
    poster: "/hero-4k/measured-push.jpg",
  },
  {
    id: "settle",
    name: "Slow settle",
    src: "/hero-4k/slow-settle.mp4",
    poster: "/hero-4k/slow-settle.jpg",
  },
];

const Hero = ({ onReady, active = false }) => {
  const heroRef = useRef(null);
  const videoRef = useRef(null);
  const scrollY = useRef(0);
  const readySent = useRef(false);
  const [takeId, setTakeId] = useState(TAKES[0].id);
  const [reduced, setReduced] = useState(false);
  const take = TAKES.find((item) => item.id === takeId) ?? TAKES[0];

  const markReady = () => {
    if (readySent.current) return;
    readySent.current = true;
    onReady?.();
  };

  const scrollToSection = () => {
    document
      .getElementById("target-project")
      ?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToSection2 = () => {
    document
      .getElementById("target-about")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (reduced) {
      video.pause();
      video.currentTime = 0;
      markReady();
      return;
    }
    if (!active) {
      video.pause();
      video.currentTime = 0;
      return;
    }
    video.currentTime = 0;
    const play = video.play();
    if (play) play.catch(() => {});
  }, [reduced, takeId, active]);

  // 1. Set up Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
    });

    const handleScroll = ({ scroll }) => {
      scrollY.current = scroll;
    };

    lenis.on("scroll", handleScroll);

    const resetScroll = () => {
      lenis.scrollTo(0); // Scroll to the top on load
    };

    resetScroll(); // Call it immediately after lenis setup

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  // 2. Create parallax effects using Lenis scroll position
  const backgroundY = useTransform(
    () => scrollY.current * 0.3 // Background moves at 30% scroll speed
  );

  const contentY = useTransform(
    () => scrollY.current * 0.1 // Content moves at 10% scroll speed
  );

  return (
    <motion.section
      ref={heroRef}
      className="relative h-screen w-full bg-black pt-24"
      style={{
        y: contentY, // Move content downward on scroll
      }}
    >
      {/* Parallax corridor */}
      <motion.div
        className="absolute inset-0 w-full h-full"
        style={{
          y: backgroundY,
          scale: 1.1, // Compensate for movement
        }}
      >
        <div className="hero-corridor">
          <img
            src={take.poster}
            alt=""
            onLoad={reduced ? markReady : undefined}
            onError={reduced ? markReady : undefined}
          />
          {reduced ? null : (
            <video
              key={take.id}
              ref={videoRef}
              poster={take.poster}
              muted
              playsInline
              preload="auto"
              onLoadedData={markReady}
              onError={markReady}
              aria-hidden="true"
            >
              <source src={take.src} type="video/mp4" />
            </video>
          )}
        </div>
      </motion.div>

      {/* Content */}
      <div
        className="relative flex flex-col px-8 sm:px-24 h-full justify-center items-start text-gray-200 z-10 "
        id="hero"
      >
        <h1 className="tracking-widest text-base sm:text-lg py-4 px-1">
          WELCOME TO DYVOS
        </h1>
        <p className="font-medium text-3xl md:text-5xl lg:text-6xl leading-snug lg:leading-normal lg:tracking-wider max-w-xs sm:max-w-2xl lg:max-w-4xl">
          A creative group designing influential brands and digital
          experiences.
        </p>
        <div className="flex gap-8 mt-24">
          <button
            onClick={scrollToSection}
            className="px-3 py-1.5 sm:px-6 sm:py-2 text-base border-2 tracking-wide font-medium border-white hover:bg-white hover:text-black cursor-pointer"
          >
            START A PROJECT
          </button>
          <button
            onClick={scrollToSection2}
            className="px-3 py-1.5 sm:px-6 sm:py-2 text-base border-2 tracking-wide font-medium border-white hover:bg-white hover:text-black"
          >
            MORE ABOUT US
          </button>
        </div>
      </div>

      <div className="hero-takes" role="group" aria-label="Corridor takes">
        {TAKES.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={item.id === takeId}
            onClick={() => setTakeId(item.id)}
          >
            {item.name}
          </button>
        ))}
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40 opacity-60 pointer-events-none" />
    </motion.section>
  );
};

export default Hero;
