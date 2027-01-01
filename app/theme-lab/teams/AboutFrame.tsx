import type { ReactNode } from "react";
import {
  ABOUT_PHOTO,
  ABOUT_TITLE,
  VISION_TITLE,
} from "../copy";

type AboutFrameProps = {
  children: ReactNode;
};

export default function AboutFrame({ children }: AboutFrameProps) {
  return (
    <div className="about-frame">
      <div className="about-frame__hero">
        <img
          className="about-frame__photo"
          src={ABOUT_PHOTO}
          alt=""
          width={1920}
          height={1080}
        />
        <div className="about-frame__veil">
          <h1>{ABOUT_TITLE}</h1>
        </div>
      </div>
      {children}
      <div className="about-frame__hero about-frame__hero--vision">
        <img
          className="about-frame__photo"
          src={ABOUT_PHOTO}
          alt=""
          width={1920}
          height={1080}
        />
        <div className="about-frame__veil">
          <h2>{VISION_TITLE}</h2>
        </div>
      </div>
    </div>
  );
}
