"use client";

import { useEffect, useRef, useState } from "react";

const REDUCE_QUERY = "(prefers-reduced-motion: reduce)";

export function useCorridorLoop() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [motionOk, setMotionOk] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(REDUCE_QUERY);
    const sync = () => {
      const allowed = !media.matches;
      setMotionOk(allowed);
      if (!allowed) {
        setVideoReady(false);
        setPaused(false);
      }
    };
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !motionOk || videoFailed) return;

    const play = () => {
      if (paused) return;
      void video.play().catch(() => {
        setVideoFailed(true);
        setVideoReady(false);
      });
    };

    const onVisibility = () => {
      if (document.hidden) video.pause();
      else play();
    };

    if (paused) video.pause();
    else play();

    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [motionOk, videoFailed, paused, videoReady]);

  const showVideo = motionOk && !videoFailed;
  const showPause = showVideo && videoReady;

  return {
    videoRef,
    showVideo,
    videoReady,
    showPause,
    paused,
    setPaused,
    setVideoReady,
    setVideoFailed,
  };
}
