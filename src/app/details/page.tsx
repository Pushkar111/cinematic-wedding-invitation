import Link from "next/link";
import Image from "next/image";
import { wedding, localDate, labels, type Celebration } from "@/config/wedding";
import { Arrow, Names } from "@/components/Marks";
import { Gallery } from "@/components/Gallery";
import { GuestTools } from "@/components/GuestTools";
import { Countdown } from "@/components/Countdown";
import { Response } from "@/components/Response";
import "@/styles/details.css";

export const metadata = { title: "Wedding details | " + wedding.share.title };
export const viewport = { themeColor: "#083f41" };

function EventEntry({ item }: { item: Celebration }) {
  const { id, title, description, start, end, art, dress, venue } = item;
  const hours = { hour: "numeric", minute: "2-digit" } as const;
  return (
    <article
      className="book-event"
      id={id}
      aria-labelledby={id + "-heading"}
      tabIndex={-1}
    >
      <div className="book-when">
        <h3 id={id + "-heading"}>{title}</h3>
        <time dateTime={start}>
          {localDate(start, {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
          <br />
          {localDate(start, hours)}
        </time>
        {" – "}
        <time dateTime={end}>
          {localDate(start) !== localDate(end) && localDate(end) + ", "}
          {localDate(end, { ...hours, timeZoneName: "short" })}
        </time>
      </div>
      <Image
        className="book-stamp"
        src={art.src}
        width={612}
        height={612}
        unoptimized
        alt={art.alt}
      />
      <div className="book-note">
        {description && <p>{description}</p>}
        {dress && (
          <p>
            <span>{labels.dress}</span> {dress}
          </p>
        )}
      </div>
      <address>
        <span>{venue.name}</span>
        {venue.address}
        <br />
        <a
          href={venue.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={labels.map + " · " + venue.name}
        >
          {labels.map}
          <svg
            width="16"
            height="16"
            viewBox="0 0 18 18"
            stroke="currentColor"
            strokeWidth="1.6"
            fill="none"
            aria-hidden="true"
          >
            <path d="M3 15 15 3M4 3H15V14" />
          </svg>
        </a>
      </address>
    </article>
  );
}

export default function Details() {
  return (
    <main className="guest-book">
      <nav className="book-nav" aria-label="Wedding details">
        <Link href="/" prefetch={false}>
          <Arrow back />
          Back to flight
        </Link>
        <a href="#events">Schedule</a>
        {wedding.story.length > 0 && <a href="#story">Story</a>}
        {wedding.gallery.length > 0 && <a href="#gallery">Gallery</a>}
        <a href="#rsvp">RSVP</a>
      </nav>
      <section id="invitation" tabIndex={-1}>
        <div className="paper-pair" aria-hidden="true">
          <Image
            src="/flight/jade.webp"
            alt=""
            width={640}
            height={456}
            unoptimized
            loading="eager"
          />
          <Image
            src="/flight/poppy.webp"
            alt=""
            width={640}
            height={456}
            unoptimized
            loading="eager"
          />
        </div>
        <h1>
          <Names />
        </h1>
        <p className="book-date">
          <time dateTime={wedding.date}>{localDate(wedding.date)}</time>
          <span aria-hidden="true" />
          {wedding.city}
        </p>
        <p className="book-message">{wedding.message}</p>
        <p className="book-signature">{wedding.families}</p>
        <Countdown />
        <GuestTools />
      </section>
      <section id="events" tabIndex={-1}>
        <h2>{labels.events}</h2>
        {wedding.events.map((event) => (
          <EventEntry key={event.id} item={event} />
        ))}
      </section>
      {wedding.story.length > 0 && (
        <section id="story" tabIndex={-1}>
          <h2>{labels.story}</h2>
          <div>
            {wedding.story.map(({ title, memory }) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{memory}</p>
              </article>
            ))}
          </div>
        </section>
      )}
      <Gallery />
      <Response />
    </main>
  );
}
