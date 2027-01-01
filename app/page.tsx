"use client"; // ✅ Needed for useState and useEffect

import { useState, useEffect } from "react";
import Hero from "./components/Hero";
import Section from "./components/Section";
import Section2 from "./components/Section2";
import Section3 from "./components/Section3";
import Section4 from "./components/Section4";
import Section6 from "./components/Section6";
import Footer from "./components/Footer";
import Loading from "./loading";

export default function Home() {
  const [minTimeDone, setMinTimeDone] = useState(false);
  const [heroReady, setHeroReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMinTimeDone(true), 2600);
    const fallback = setTimeout(() => setHeroReady(true), 8000);
    return () => {
      clearTimeout(timer);
      clearTimeout(fallback);
    };
  }, []);

  const showSplash = !minTimeDone || !heroReady;

  return (
    <>
      {showSplash ? <Loading /> : null}
      <Hero onReady={() => setHeroReady(true)} />
      <Section />
      <Section2 />
      <Section3 />
      <Section4 />
      <Section6 />
      <Footer />
    </>
  );
}
