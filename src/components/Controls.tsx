"use client";

import { useEffect, useRef, useState } from "react";
import { wedding } from "@/config/wedding";
import { Cross, Lotus } from "./Marks";
import { useMotion } from "@/motion/useMotion";

const links = [
  ["arrival", "The wedding"],
  ["story", "Our story"],
  ["events", "Celebrations"],
  ["invitation", "The invitation"],
  ["gallery", "Gallery"],
  ["rsvp", "RSVP"],
];

function Music() {
  const player = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);
  useEffect(() => {
    const audio = player.current!;
    const pause = () => {
      if (document.hidden) audio.pause();
    };
    document.addEventListener("visibilitychange", pause);
    return () => {
      audio.pause();
      document.removeEventListener("visibilitychange", pause);
    };
  }, []);
  async function toggle() {
    const audio = player.current!;
    setError(false);
    if (!audio.paused && !audio.error) {
      audio.pause();
      return;
    }
    try {
      if (audio.error) audio.load();
      await audio.play();
    } catch (reason) {
      if (reason instanceof DOMException && reason.name === "AbortError")
        return;
      if (!document.hidden) setError(true);
    }
  }
  return (
    <>
      <audio
        ref={player}
        src={wedding.music}
        preload="none"
        loop
        onError={(event) => {
          event.currentTarget.pause();
          setPlaying(false);
          setError(true);
        }}
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        className="icon-btn sound"
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause music" : "Play music"}
        title={playing ? "Pause music" : "Play music"}
        data-playing={playing}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          aria-hidden="true"
        >
          {[6, 13, 19, 10, 5].map((height, i) => (
            <path
              key={i}
              d={"M" + (3 + i * 4.5) + " " + (12 - height / 2) + "v" + height}
              style={{ animationDelay: -i * 0.25 + "s" }}
            />
          ))}
        </svg>
      </button>
      {error && (
        <button className="audio-error" onClick={() => setError(false)}>
          Music unavailable. Dismiss
        </button>
      )}
    </>
  );
}

export function Controls() {
  const menu = useRef<HTMLDialogElement>(null);
  const [reduced, setReduced] = useState(wedding.motion === "reduced");
  useMotion(reduced);
  return (
    <>
      <a
        className="monogram"
        aria-label={wedding.monogram.join(" ") + " — Back to the beginning"}
        href="#arrival"
      >
        <span>{wedding.monogram[0]}</span>
        <span>{wedding.monogram[1]}</span>
      </a>
      <div className="switches">
        {wedding.music && <Music />}
        <button
          className="icon-btn"
          onClick={() => menu.current?.showModal()}
          aria-label="Open menu"
          aria-haspopup="dialog"
        >
          <svg
            width="23"
            height="21"
            viewBox="0 0 23 21"
            stroke="currentColor"
            strokeWidth="1.4"
            aria-hidden="true"
          >
            <path d="M1 5h21M1 11h21M1 17h21" />
          </svg>
        </button>
      </div>
      <dialog className="menu" aria-label="Invitation menu" ref={menu}>
        <button
          className="icon-btn dismiss"
          onClick={() => menu.current?.close()}
          aria-label="Close menu"
        >
          <Cross />
        </button>
        <Lotus />
        <nav>
          {links
            .filter(([id]) => id !== "gallery" || wedding.gallery.length > 0)
            .map(([id, title]) => (
              <a key={id} href={"#" + id} onClick={() => menu.current?.close()}>
                {title}
              </a>
            ))}
        </nav>
        <label className="motion-setting">
          <input
            type="checkbox"
            checked={reduced}
            onChange={(e) => setReduced(e.target.checked)}
          />{" "}
          Reduce motion
        </label>
        <p>Device motion preferences also apply.</p>
      </dialog>
    </>
  );
}
