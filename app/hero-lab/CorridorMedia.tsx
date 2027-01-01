"use client";

import { useEffect, useRef, useState, type MutableRefObject } from "react";
import { HERO_POSTER, HERO_VIDEO } from "./hero-media";

type Playback = "still" | "play" | "scrub";

type CorridorMediaProps = {
  reduced: boolean;
  playback: Playback;
  progressRef?: MutableRefObject<number>;
  paused?: boolean;
  className?: string;
};

export default function CorridorMedia({
  reduced,
  playback,
  progressRef,
  paused = false,
  className,
}: CorridorMediaProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const showVideo = !reduced && !failed && playback !== "still";

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !showVideo) return;

    if (playback === "play") {
      if (paused) {
        video.pause();
        return;
      }
      void video.play().catch(() => setFailed(true));
      return;
    }

    video.pause();
    const unlock = () => {
      void video
        .play()
        .then(() => {
          video.pause();
        })
        .catch(() => {
          /* Seeking can still work after metadata on many browsers. */
        });
    };
    if (video.readyState >= 2) unlock();
    else video.addEventListener("loadeddata", unlock, { once: true });
    return () => video.removeEventListener("loadeddata", unlock);
  }, [playback, paused, showVideo]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !showVideo || playback !== "scrub" || !progressRef) return;

    let frame = 0;
    const tick = () => {
      const duration = video.duration;
      if (duration && Number.isFinite(duration)) {
        const next = Math.min(
          Math.max(0, duration - 0.05),
          Math.max(0, progressRef.current) * duration,
        );
        if (!video.seeking && Math.abs(video.currentTime - next) > 0.04) {
          try {
            video.currentTime = next;
          } catch {
            /* Ignore transient seek errors while metadata settles. */
          }
        }
      }
      frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [playback, progressRef, showVideo]);

  return (
    <div className={className ? `corridor-media ${className}` : "corridor-media"}>
      <img
        className="corridor-media__still"
        src={HERO_POSTER}
        alt=""
        width={1920}
        height={1080}
        decoding="async"
      />
      {showVideo ? (
        <video
          ref={videoRef}
          className={ready ? "corridor-media__video is-ready" : "corridor-media__video"}
          poster={HERO_POSTER}
          muted
          playsInline
          loop={playback === "play"}
          preload="auto"
          aria-hidden="true"
          onPlaying={() => setReady(true)}
          onLoadedData={() => setReady(true)}
          onError={() => {
            setFailed(true);
            setReady(false);
          }}
        >
          <source src={HERO_VIDEO} type="video/mp4" />
        </video>
      ) : null}
    </div>
  );
}
