"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { wedding } from "@/config/wedding";
import { Music } from "@/components/Music";
import { direct } from "@/motion/rain/direct";

export function Projection({
  names,
  date,
}: {
  names: ReactNode;
  date: ReactNode;
}) {
  const stage = useRef<HTMLElement>(null);
  useEffect(() => direct(stage.current!), []);
  return (
    <main className="monsoon" ref={stage} aria-label="The Last Raindrop">
      <div aria-hidden="true" className="rain-poster" />
      <div aria-hidden="true" className="rain-layers" />
      <header>
        <Music />
        <button
          type="button"
          className="still-rain"
          aria-label="Pause animation"
          hidden
        >
          <svg
            viewBox="0 0 24 24"
            width="22"
            height="22"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M7 5h3v14H7zm7 0h3v14h-3z" />
            <path d="M7 4l13 8-13 8z" />
          </svg>
        </button>
        <a href="/details">
          Wedding details
          <svg
            width="17"
            height="17"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path d="M4 16L16 4M5 4H16V15" />
          </svg>
        </a>
      </header>
      <div className="rain-credit">
        <h1>{names}</h1>
        <p>{date}</p>
      </div>
      <p id="drop-note" className="rain-reader">
        Their first conversation outlasted the rain. Hold and release the last
        drop, tap, or press Enter. Follow a flame across the lake, past two
        people holding hands and through a silk veil to a table set with chai.
      </p>
      <button
        type="button"
        className="rain-touch"
        aria-describedby="drop-note"
        hidden
      >
        <span className="rain-prompt">
          <span className="watermark">
            <svg
              width="30"
              height="34"
              viewBox="0 0 30 34"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              aria-hidden="true"
            >
              <path d="M15 3C15 6 7.5 13 7.5 18a7.5 7.5 0 1 0 15 0C22.5 13 15 6 15 3Z M11 17q-1 4 3 5 M6 24C-6 31 36 31 24 24" />
            </svg>
          </span>
          <span className="rain-cue">Hold to still the rain</span>
        </span>
      </button>
      <p className="rain-memory">
        {wedding.story[0]?.memory
          .split(". ")
          .slice(0, 2)
          .join(". ")
          .replace(/\.?$/, ".")}
      </p>
      <div className="rain-ending" hidden>
        <p>We saved you a place.</p>
        <p>{date}</p>
        <button className="again" type="button">
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.55"
            aria-hidden="true"
          >
            <path d="M4 3v6h6M4 9a8.5 8.5 0 1 1-.15 5" />
          </svg>
          Replay
        </button>
      </div>
      <p className="rain-reader" role="status" />
      <noscript>
        <a className="rain-direct" href="/details">
          View invitation
        </a>
        <style>{".monsoon .icon-btn {display:none}"}</style>
      </noscript>
    </main>
  );
}
