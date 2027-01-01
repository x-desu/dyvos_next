"use client";

import { useCallback, useEffect, useState } from "react";
import Splash from "../components/Splash";
import CadmiumApron from "./openings/CadmiumApron";
import DaylightType from "./openings/DaylightType";
import ExitPool from "./openings/ExitPool";
import ThresholdBand from "./openings/ThresholdBand";
import WelcomeStrike from "./openings/WelcomeStrike";
import CadmiumSlab from "./teams/CadmiumSlab";
import MagentaJamb from "./teams/MagentaJamb";
import TeamInk from "./teams/TeamInk";
import "./theme-lab.css";

const OPENINGS = [
  {
    id: "apron",
    name: "Cadmium apron",
    note: "A bright cadmium field sits behind the two project buttons.",
  },
  {
    id: "exit",
    name: "Exit pool",
    note: "A luminous pool of color sits at the corridor exit.",
  },
  {
    id: "strike",
    name: "Welcome strike",
    note: "Color lands only on the welcome line and the two buttons.",
  },
  {
    id: "band",
    name: "Threshold band",
    note: "A bright band under the navbar is the first thing seen.",
  },
  {
    id: "daylight",
    name: "Daylight type",
    note: "Large light type holds against the dark corridor.",
  },
] as const;

const TEAMS = [
  {
    id: "slab",
    name: "Cadmium slab",
    note: "The team passage becomes a full cadmium field with dark type.",
  },
  {
    id: "ink",
    name: "Team ink",
    note: "The team phrase is set large in magenta on the dark block.",
  },
  {
    id: "jamb",
    name: "Magenta jamb",
    note: "A magenta column runs the height of the team passage.",
  },
] as const;

type OpeningId = (typeof OPENINGS)[number]["id"];
type TeamId = (typeof TEAMS)[number]["id"];
type Surface = "opening" | "team";

function isOpening(id: string): id is OpeningId {
  return OPENINGS.some((item) => item.id === id);
}

function isTeam(id: string): id is TeamId {
  return TEAMS.some((item) => item.id === id);
}

export default function ThemeLab() {
  const [surface, setSurface] = useState<Surface>("opening");
  const [opening, setOpening] = useState<OpeningId>("apron");
  const [team, setTeam] = useState<TeamId>("slab");
  const [splashKey, setSplashKey] = useState(0);
  const [splashLeaving, setSplashLeaving] = useState(false);
  const [splashGone, setSplashGone] = useState(false);
  const [animDone, setAnimDone] = useState(false);
  const [dockOpen, setDockOpen] = useState(false);

  const currentOpening = OPENINGS.find((item) => item.id === opening) ?? OPENINGS[0];
  const currentTeam = TEAMS.find((item) => item.id === team) ?? TEAMS[0];
  const note = surface === "opening" ? currentOpening.note : currentTeam.note;

  const replaySplash = useCallback(() => {
    setSplashGone(false);
    setSplashLeaving(false);
    setAnimDone(false);
    setSplashKey((value) => value + 1);
  }, []);

  const chooseOpening = (id: OpeningId) => {
    setSurface("opening");
    setOpening(id);
    setDockOpen(false);
    window.history.replaceState(null, "", `#${id}`);
    replaySplash();
    window.scrollTo(0, 0);
  };

  const chooseTeam = (id: TeamId) => {
    setSurface("team");
    setTeam(id);
    setDockOpen(false);
    setSplashGone(true);
    setSplashLeaving(false);
    setAnimDone(true);
    window.history.replaceState(null, "", `#${id}`);
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    const fromHash = window.location.hash.replace("#", "");
    if (isOpening(fromHash)) {
      setSurface("opening");
      setOpening(fromHash);
    } else if (isTeam(fromHash)) {
      setSurface("team");
      setTeam(fromHash);
      setSplashGone(true);
      setAnimDone(true);
    }
  }, []);

  useEffect(() => {
    if (!animDone) return;
    setSplashLeaving(true);
  }, [animDone]);

  return (
    <main className="theme-lab" id="theme-lab-main">
      {surface === "opening" && !splashGone ? (
        <Splash
          key={splashKey}
          leaving={splashLeaving}
          onFinished={() => setAnimDone(true)}
          onLeft={() => setSplashGone(true)}
        />
      ) : null}

      <div className="theme-lab__stage">
        {surface === "opening" && opening === "apron" ? <CadmiumApron /> : null}
        {surface === "opening" && opening === "exit" ? <ExitPool /> : null}
        {surface === "opening" && opening === "strike" ? <WelcomeStrike /> : null}
        {surface === "opening" && opening === "band" ? <ThresholdBand /> : null}
        {surface === "opening" && opening === "daylight" ? <DaylightType /> : null}
        {surface === "team" && team === "slab" ? <CadmiumSlab /> : null}
        {surface === "team" && team === "ink" ? <TeamInk /> : null}
        {surface === "team" && team === "jamb" ? <MagentaJamb /> : null}
      </div>

      <div className={`theme-lab__dock ${dockOpen ? "is-open" : ""}`}>
        <div className="theme-lab__dock-bar">
          <p className="theme-lab__current">
            {surface === "opening" ? currentOpening.name : currentTeam.name}
          </p>
          <button
            type="button"
            className="theme-lab__toggle"
            aria-expanded={dockOpen}
            onClick={() => setDockOpen((value) => !value)}
          >
            {dockOpen ? "Close studies" : "Change study"}
          </button>
        </div>
        {dockOpen ? (
          <>
            <p className="theme-lab__note">{note}</p>
            <div className="theme-lab__groups">
              <div className="theme-lab__tabs" role="tablist" aria-label="Opening studies">
                {OPENINGS.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={surface === "opening" && item.id === opening}
                    className={
                      surface === "opening" && item.id === opening ? "is-active" : undefined
                    }
                    onClick={() => chooseOpening(item.id)}
                  >
                    <span>{index + 1}</span>
                    {item.name}
                  </button>
                ))}
              </div>
              <div className="theme-lab__tabs" role="tablist" aria-label="Team studies">
                {TEAMS.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={surface === "team" && item.id === team}
                    className={
                      surface === "team" && item.id === team ? "is-active" : undefined
                    }
                    onClick={() => chooseTeam(item.id)}
                  >
                    <span>{index + 1}</span>
                    {item.name}
                  </button>
                ))}
              </div>
            </div>
            {surface === "opening" ? (
              <button
                type="button"
                className="theme-lab__replay"
                onClick={() => {
                  setDockOpen(false);
                  replaySplash();
                }}
              >
                Replay splash into hero
              </button>
            ) : null}
          </>
        ) : null}
      </div>
    </main>
  );
}
