"use client";

import { useEffect, useRef, useState } from "react";
import { wedding } from "@/config/wedding";
import "@/styles/tools.css";

const units = ["Days", "Hours", "Minutes", "Seconds"];
const format = new Intl.NumberFormat(wedding.language, {
  minimumIntegerDigits: 2,
  useGrouping: false,
});
const target = Date.parse(wedding.date);

export function Countdown() {
  const clock = useRef<HTMLDivElement>(null);
  const [seconds, setSeconds] = useState<number | null>(null);

  useEffect(() => {
    const element = clock.current;
    if (!element || !Number.isFinite(target)) return;

    let timer: number | undefined;
    let inView = !("IntersectionObserver" in window);

    function tick() {
      window.clearTimeout(timer);
      if (!inView || document.hidden) return;
      const left = target - Date.now();
      setSeconds(Math.max(0, Math.ceil(left / 1000)));
      if (left > 0) timer = window.setTimeout(tick, left % 1000 || 1000);
    }

    const observer = inView
      ? null
      : new IntersectionObserver(([entry]) => {
          inView = entry.isIntersecting;
          tick();
        });
    observer?.observe(element);
    document.addEventListener("visibilitychange", tick);
    tick();
    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", tick);
      window.clearTimeout(timer);
    };
  }, []);

  const values =
    seconds === null
      ? []
      : [
          Math.floor(seconds / 86400),
          Math.floor(seconds / 3600) % 24,
          Math.floor(seconds / 60) % 60,
          seconds % 60,
        ];

  return (
    <div
      ref={clock}
      className="guest-countdown"
      role="timer"
      aria-label="Time until the wedding"
    >
      {seconds === 0 ? (
        <span className="guest-countdown-past">Our forever has begun.</span>
      ) : (
        values.map((value, i) => (
          <span className="guest-countdown-unit" key={units[i]}>
            <span>{format.format(value)}</span>
            {units[i]}
          </span>
        ))
      )}
    </div>
  );
}
