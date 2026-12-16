"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { type Celebration, wedding, localDate, labels } from "@/config/wedding";

function EventDetails({ item }: { item: Celebration }) {
  const { title, start, end, art, description, dress, venue, color } = item;
  const hours = (iso: string, zone = false) =>
    localDate(iso, {
      hour: "numeric",
      minute: "2-digit",
      timeZoneName: zone ? "short" : undefined,
    });
  return (
    <article className="occasion" style={{ backgroundColor: color }}>
      <div className="event-art">
        <Image
          src={art.src}
          width={612}
          height={612}
          unoptimized
          alt={art.alt}
          onLoad={(e) => e.currentTarget.classList.add("ready")}
        />
      </div>
      <div className="details">
        <h3>{title}</h3>
        <p>{description}</p>
        <time dateTime={start}>
          {localDate(start, {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
          <br />
          {hours(start)} – {hours(end, true)}
        </time>
        <address>
          {venue.name}
          <br />
          {venue.address}
        </address>
        {dress && (
          <p>
            {labels.dress} · {dress}
          </p>
        )}
        <a
          className="action"
          target="_blank"
          rel="noopener noreferrer"
          href={venue.mapUrl}
        >
          <svg
            width="18"
            height="21"
            viewBox="0 0 18 21"
            aria-hidden="true"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="none"
          >
            <path d="M9 20S2 13 2 8a7 7 0 1114 0c0 5-7 12-7 12Z" />
            <circle cx="9" cy="8" r="2.3" />
          </svg>
          {labels.map}
        </a>
      </div>
    </article>
  );
}

export function Events() {
  const [active, setActive] = useState(0);
  const events = useRef<HTMLElement>(null);
  useEffect(() => {
    if (
      !events.current ||
      !("IntersectionObserver" in window) ||
      (navigator as Navigator & { connection?: { saveData?: boolean } })
        .connection?.saveData
    )
      return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        wedding.events.slice(1).forEach(({ art }) => {
          const image = new window.Image();
          image.fetchPriority = "low";
          image.src = art.src;
        });
      },
      { rootMargin: "500px" },
    );
    observer.observe(events.current);
    return () => observer.disconnect();
  }, []);
  return (
    <section ref={events} id="events" tabIndex={-1}>
      <h2>{labels.events}</h2>
      <div
        className="event-pick"
        role="group"
        aria-label="Choose a celebration"
      >
        {wedding.events.map(({ id, title }, i) => (
          <button
            key={id}
            aria-pressed={i === active}
            aria-controls="programme"
            onClick={() => setActive(i)}
          >
            {title}
          </button>
        ))}
      </div>
      <div id="programme" aria-live="polite">
        {wedding.events.map((item) => (
          <div
            key={item.id}
            className={
              item.id === wedding.events[active].id ? "current" : "alternate"
            }
          >
            <EventDetails item={item} />
          </div>
        ))}
      </div>
    </section>
  );
}
