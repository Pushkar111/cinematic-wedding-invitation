import { wedding, localDate, labels } from "@/config/wedding";
import { Names, Lotus } from "@/components/Marks";
import { Arrival } from "@/components/Arrival";
import { Controls } from "@/components/Controls";
import { Events } from "@/components/Events";
import { Gallery } from "@/components/Gallery";
import { GuestTools } from "@/components/GuestTools";
import { Countdown } from "@/components/Countdown";
import { Response } from "@/components/Response";
import Image from "next/image";

export default function Invitation() {
  const ceremony =
    wedding.events.find((item) => item.start === wedding.date) ??
    wedding.events[0];
  return (
    <>
      <Controls />
      <main>
        <Arrival />
        <section id="story" tabIndex={-1}>
          <Lotus />
          <h2>{labels.story}</h2>
          {wedding.story.map(({ title, memory, art }) => (
            <article className="memory" key={title}>
              <div className="framed">
                <svg aria-hidden="true" viewBox="0 0 100 110" fill="none">
                  <path
                    className="wake"
                    pathLength="1"
                    vectorEffect="non-scaling-stroke"
                    stroke="currentColor"
                    d="M50 110H0V50A50 50 0 0 1 100 50V110Z"
                  />
                </svg>
                <div className="arch">
                  <Image
                    unoptimized
                    src={art.src}
                    width={612}
                    height={612}
                    alt={art.alt}
                  />
                </div>
              </div>
              <div className="passage">
                <h3>{title}</h3>
                <p>{memory}</p>
              </div>
            </article>
          ))}
        </section>
        <Events />
        <section id="invitation" tabIndex={-1}>
          <Lotus />
          <p className="kicker">{wedding.families}</p>
          <h2>
            <Names />
          </h2>
          <p className="letter">{wedding.message}</p>
          <p className="where">
            <time dateTime={wedding.date}>
              {localDate(wedding.date)} ·{" "}
              {localDate(ceremony.start, {
                hour: "numeric",
                minute: "2-digit",
                timeZoneName: "short",
              })}
            </time>
          </p>
          <address className="venue">
            {ceremony.venue.name}
            <br />
            {ceremony.venue.address}
            <br />
            <a href={ceremony.venue.mapUrl} target="_blank" rel="noreferrer">
              {labels.map} ↗
            </a>
          </address>
          <Countdown />
          <GuestTools />
        </section>
        {wedding.gallery.length > 0 && <Gallery />}
        <Response />
        <section id="finale" aria-label="With love">
          <div className="swans">
            <Image
              src="/artwork/swans.webp"
              width={615}
              height={615}
              unoptimized
              alt="A pair of swans on the moonlit lake"
            />
          </div>
          <p>{labels.love}</p>
          <h2>
            <Names />
          </h2>
          <a className="text-link" href="#arrival">
            {labels.back} ↑
          </a>
        </section>
      </main>
    </>
  );
}
