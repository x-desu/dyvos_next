"use client";

import { useEffect, useState } from "react";

export default function Loading() {
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return (
    <div className="fixed inset-0 z-[3000] flex items-center justify-center bg-black">
      {reduceMotion ? (
        <img
          src="/splash-logo.png"
          alt="Dyvos"
          width={960}
          height={534}
          className="h-auto w-[min(86vw,460px)]"
        />
      ) : (
        <video
          className="h-auto w-[min(86vw,460px)]"
          width={960}
          height={534}
          poster="/splash-logo.png"
          autoPlay
          muted
          playsInline
          preload="auto"
          aria-label="Dyvos"
        >
          <source src="/splash-logo.mp4" type="video/mp4" />
        </video>
      )}
    </div>
  );
}
