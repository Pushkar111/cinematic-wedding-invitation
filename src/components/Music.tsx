"use client";

import { useEffect, useRef, useState } from "react";
import { wedding } from "@/config/wedding";
export function Music() {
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
