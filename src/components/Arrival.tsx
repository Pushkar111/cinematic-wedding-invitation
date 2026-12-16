import { localDate, wedding, labels } from "@/config/wedding";
import { Lotus, Names } from "./Marks";

export function Arrival() {
  return (
    <section
      tabIndex={-1}
      className="arrival"
      id="arrival"
      aria-label="Wedding invitation"
    >
      <div className="lake">
        <picture>
          <source
            media="(max-aspect-ratio: 63/100)"
            srcSet="/artwork/lake-small.webp 540w, /artwork/lake-tall.webp 863w"
            sizes="100vw"
          />
          <source
            media="(max-aspect-ratio: 13/10)"
            srcSet="/artwork/lake-square.webp"
          />
          <img
            src="/artwork/lake.webp"
            width="1672"
            height="941"
            fetchPriority="high"
            alt="An illustrated couple in a flower-decked boat beneath the palace lights of Lake Pichola"
          />
        </picture>
        <div className="lights" aria-hidden="true">
          {Array.from({ length: 24 }, (_, i) => (
            <i
              key={i}
              style={{
                left:
                  (i < 6
                    ? 26 + i * 9
                    : (i % 2 === 0 ? 7 : 79) + ((i * 5) % 13)) + "%",
                top: (i < 6 ? 4 + ((i * 17) % 9) : 14 + ((i * 17) % 39)) + "%",
                animationDelay: -(i % 7) * 0.71 + "s",
              }}
            />
          ))}
        </div>
        <div className="reflection" aria-hidden="true">
          {[8, 16, 39, 47, 54, 72, 83, 89].map((x, i) => (
            <i
              key={x}
              style={{
                left: x + "%",
                top: (i > 1 && i < 5 ? 91 : 79) + (i % 3) + "%",
                animationDelay: -i * 0.63 + "s",
              }}
            />
          ))}
        </div>
      </div>
      <div className="dedication">
        <Lotus />
        <p className="kicker">{labels.wedding}</p>
        <h1
          className={
            Math.max(
              ...[wedding.bride, wedding.groom].map(
                (n) => Array.from(n).length,
              ),
            ) > 7
              ? "long"
              : ""
          }
        >
          <Names />
        </h1>
        <p className="dateline">
          <time dateTime={wedding.date}>{localDate(wedding.date)}</time>
          <span aria-hidden="true" />
          {wedding.city}
        </p>
        <a className="open" href="#story">
          <svg
            viewBox="0 0 26 21"
            width="22"
            height="18"
            aria-hidden="true"
            stroke="currentColor"
            fill="none"
            strokeWidth="1.25"
            strokeLinejoin="round"
          >
            <rect x="1" y="2" rx="1" width="24" height="17" />
            <path className="flap" d="m2 3 11 8L24 3" />
            <path d="M2 18l8-9m6 0 8 9" />
          </svg>
          {labels.open}
        </a>
      </div>
      <a className="skip" href="#events">
        {labels.skip} <span aria-hidden="true">→</span>
      </a>
    </section>
  );
}
