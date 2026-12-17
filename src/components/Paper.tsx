import { wedding } from "@/config/wedding";
import Image from "next/image";

export function Valley() {
  return (
    <div className="scenery" aria-hidden="true">
      <picture className="valley">
        <source media="(max-aspect-ratio: 9/10)" srcSet="/flight/valley.webp" />
        <Image
          unoptimized
          loading="eager"
          fetchPriority="high"
          src="/flight/lake.webp"
          width={1672}
          height={941}
          alt=""
        />
      </picture>
      <div className="twilight" />
      <div className="sunset" />
      <div className="fireflies">
        {Array.from({ length: 36 }, (_, i) => (
          <i
            key={i}
            style={{
              left: ((i * 37.72) % 99) + "%",
              top: ((i * 32.41) % 93) + "%",
              animationDelay: -i * 0.6 + "s",
            }}
          />
        ))}
      </div>
    </div>
  );
}

export function Dial() {
  return (
    <div className="dial" aria-hidden="true">
      <svg viewBox="-180 -180 360 360" fill="none" stroke="currentColor">
        <circle r="156" strokeWidth=".7" />
        <circle r="165" strokeDasharray=".8 4" strokeWidth="1.6" />
        <path
          strokeWidth="1.35"
          fill="#ab6125"
          d="M0 -19 Q2 -2 11 0 Q2 2 0 19 Q-2 2 -11 0 Q-2 -2 0 -19Z"
        />
        <circle r="29" strokeDasharray="1 5" />
        <circle r="147" opacity=".6" strokeWidth=".65" />
        {Array.from({ length: 24 }, (_, i) => (
          <path
            key={i}
            fill="currentColor"
            transform={"rotate(" + i * 15 + ")"}
            d={
              i % 3
                ? "M0 -151v-10"
                : "M0 -145 Q1 -155 5 -156 Q1 -157 0 -168 Q-1 -157 -5 -156 Q-1 -155 0 -145"
            }
          />
        ))}
      </svg>
    </div>
  );
}

export function PaperWindow({ step, load }: { step: number; load: boolean }) {
  return (
    <div className="aperture" aria-hidden="true">
      <div className="iris">
        {Array.from({ length: 16 }, (_, i) => (
          <i key={i} style={{ rotate: i * 22.5 + "deg" }} />
        ))}
      </div>
      <div className="view">
        <div className="inner-ring" />
        {wedding.story.map(({ art, title }, i) => (
          <div className="painting" key={title}>
            {load &&
              (i === 0 || (step >= 1 && Math.abs(step - i - 1) <= 1)) && (
                <Image
                  unoptimized
                  loading="eager"
                  fetchPriority="low"
                  src={art.src}
                  alt=""
                  width={612}
                  height={612}
                />
              )}
            {i === 0 && (
              <div className="rain">
                {Array.from({ length: 32 }, (_, n) => (
                  <i
                    key={n}
                    style={{
                      left: ((n * 16.6) % 100) + "%",
                      animationDelay: -n * 0.31 + "s",
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function PaperLetter({ load }: { load: boolean }) {
  return (
    <div className="origami" aria-hidden="true">
      {load && (
        <Image
          unoptimized
          loading="eager"
          src="/flight/letter.webp"
          width={600}
          height={360}
          alt=""
        />
      )}
    </div>
  );
}
