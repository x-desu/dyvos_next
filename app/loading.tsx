"use client";

import { useEffect, useRef, useState } from "react";

type LoadingProps = {
  leaving?: boolean;
  onFinished?: () => void;
  onLeft?: () => void;
};

export default function Loading({
  leaving = false,
  onFinished,
  onLeft,
}: LoadingProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const finishedRef = useRef(false);
  const [reduceMotion, setReduceMotion] = useState(false);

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
    const timer = window.setTimeout(finish, 900);
    return () => window.clearTimeout(timer);
  }, [reduceMotion]);

  useEffect(() => {
    if (reduceMotion) return;
    const video = videoRef.current;
    if (!video) return;

    const onEnded = () => finish();
    video.addEventListener("ended", onEnded);
    video.currentTime = 0;
    const play = video.play();
    if (play) play.catch(() => undefined);

    return () => video.removeEventListener("ended", onEnded);
  }, [reduceMotion]);

  useEffect(() => {
    if (!leaving) return;
    const timer = window.setTimeout(() => onLeft?.(), 480);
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
          className="splash-logo h-auto w-[min(92vw,880px)]"
        />
      ) : (
        <video
          ref={videoRef}
          className="splash-logo h-auto w-[min(92vw,880px)]"
          width={1280}
          height={720}
          autoPlay
          muted
          playsInline
          preload="auto"
          aria-label="Dyvos"
          onEnded={finish}
          onError={finish}
        >
          <source src="/splash-logo.mp4" type="video/mp4" />
        </video>
      )}
    </div>
  );
}
