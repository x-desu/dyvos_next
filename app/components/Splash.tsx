"use client";

import { useEffect, useRef, useState } from "react";

type SplashProps = {
  leaving?: boolean;
  onFinished?: () => void;
  onLeft?: () => void;
};

export default function Splash({
  leaving = false,
  onFinished,
  onLeft,
}: SplashProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const finishedRef = useRef(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [ready, setReady] = useState(false);

  const finish = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    onFinished?.();
  };

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!reduceMotion) return;
    setReady(true);
    const timer = window.setTimeout(finish, 900);
    return () => window.clearTimeout(timer);
  }, [reduceMotion]);

  useEffect(() => {
    if (reduceMotion) return;
    const video = videoRef.current;
    if (!video) return;

    const markReady = () => setReady(true);
    const onEnded = () => finish();
    const onError = () => finish();

    video.addEventListener("loadeddata", markReady);
    video.addEventListener("playing", markReady);
    video.addEventListener("ended", onEnded);
    video.addEventListener("error", onError);

    if (video.readyState >= 2) markReady();
    if (video.paused) {
      const play = video.play();
      if (play) play.catch(() => finish());
    }

    return () => {
      video.removeEventListener("loadeddata", markReady);
      video.removeEventListener("playing", markReady);
      video.removeEventListener("ended", onEnded);
      video.removeEventListener("error", onError);
    };
  }, [reduceMotion]);

  useEffect(() => {
    if (!leaving) return;
    const timer = window.setTimeout(() => onLeft?.(), 500);
    return () => window.clearTimeout(timer);
  }, [leaving, onLeft]);

  return (
    <div
      className={`fixed inset-0 z-[3000] flex items-center justify-center bg-black transition-opacity duration-500 ease-out ${
        leaving ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      {reduceMotion ? (
        <img
          src="/splash-logo.png"
          alt="Dyvos"
          width={1280}
          height={720}
          className="splash-logo is-ready h-auto w-[min(92vw,880px)]"
        />
      ) : (
        <video
          ref={videoRef}
          className={`splash-logo h-auto w-[min(92vw,880px)] ${ready ? "is-ready" : ""}`}
          width={1280}
          height={720}
          autoPlay
          muted
          playsInline
          preload="auto"
          aria-label="Dyvos"
        >
          <source
            src="/splash-logo.mp4"
            type="video/mp4"
            onError={() => finish()}
          />
        </video>
      )}
    </div>
  );
}
