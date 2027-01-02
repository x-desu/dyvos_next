"use client";

import { useCallback, useEffect, useState } from "react";
import Hero from "./components/Hero";
import Section from "./components/Section";
import Section2 from "./components/Section2";
import Section3 from "./components/Section3";
import Section4 from "./components/Section4";
import Section6 from "./components/Section6";
import Footer from "./components/Footer";
import Splash from "./components/Splash";

export default function Home() {
  const [animDone, setAnimDone] = useState(false);
  const [heroReady, setHeroReady] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);

  const handleFinished = useCallback(() => setAnimDone(true), []);
  const handleLeft = useCallback(() => setGone(true), []);
  const handleHeroReady = useCallback(() => setHeroReady(true), []);

  useEffect(() => {
    const fallback = setTimeout(() => {
      setAnimDone(true);
      setHeroReady(true);
    }, 8000);
    return () => clearTimeout(fallback);
  }, []);

  useEffect(() => {
    if (animDone && heroReady) setLeaving(true);
  }, [animDone, heroReady]);

  return (
    <>
      {!gone ? (
        <Splash
          leaving={leaving}
          onFinished={handleFinished}
          onLeft={handleLeft}
        />
      ) : null}
      <Hero onReady={handleHeroReady} active={gone} />
      <Section />
      <Section2 />
      <Section3 />
      <Section4 />
      <Section6 />
      <Footer />
    </>
  );
}
