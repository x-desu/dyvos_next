"use client";

import Image from "next/image";

const Hero = () => {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-end overflow-hidden bg-[#07151c] pt-24 text-white"
    >
      <Image
        src="/pexelsbg3.jpg"
        fill
        priority
        alt=""
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[#07151c]/70" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24">
        <p className="text-sm font-medium text-[#d7e6ea]">
          Dyvostech Consulting
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
          AI software for healthcare teams who need clearer operations.
        </h1>
        <p className="mt-6 max-w-xl text-base leading-7 text-[#d7e6ea] sm:text-lg">
          We design diagnosis support, clinical content systems, reporting, and
          workflow tools that fit the way care teams already work.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => scrollToSection("target-project")}
            className="min-h-11 bg-white px-5 py-3 text-sm font-semibold text-[#07151c]"
          >
            Start a project
          </button>
          <button
            type="button"
            onClick={() => scrollToSection("target-about")}
            className="min-h-11 border border-white px-5 py-3 text-sm font-semibold text-white"
          >
            See what we build
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
