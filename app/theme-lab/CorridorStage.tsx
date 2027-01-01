"use client";

import { LOOP, STILL } from "./copy";
import { useCorridorLoop } from "./useCorridorLoop";

type CorridorStageProps = {
  prefix: string;
  shadeClass?: string;
};

export default function CorridorStage({
  prefix,
  shadeClass,
}: CorridorStageProps) {
  const loop = useCorridorLoop();

  return (
    <>
      <div className={`${prefix}__media`} aria-hidden="true">
        <img
          className={`${prefix}__still`}
          src={STILL}
          alt=""
          width={1920}
          height={1080}
          decoding="async"
        />
        {loop.showVideo ? (
          <video
            ref={loop.videoRef}
            className={
              loop.videoReady ? `${prefix}__loop is-ready` : `${prefix}__loop`
            }
            poster={STILL}
            muted
            playsInline
            autoPlay
            preload="auto"
            onPlaying={() => {
              loop.setVideoReady(true);
            }}
            onError={() => {
              loop.setVideoFailed(true);
              loop.setVideoReady(false);
            }}
          >
            <source src={LOOP} type="video/mp4" />
          </video>
        ) : null}
        <div className={shadeClass ?? `${prefix}__shade`} />
      </div>
      {loop.showPause ? (
        <button
          type="button"
          className={`${prefix}__pause`}
          onClick={() => loop.setPaused((value) => !value)}
          aria-pressed={loop.paused}
        >
          {loop.paused ? "Play the corridor" : "Pause the corridor"}
        </button>
      ) : null}
    </>
  );
}
