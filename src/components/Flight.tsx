"use client";
import Image from "next/image";
import Link from "next/link";
import { wedding, labels, localDate } from "@/config/wedding";
import { Music } from "./Music";
import { Names, Arrow } from "./Marks";
import { Valley, PaperWindow, Dial, PaperLetter } from "./Paper";
import { useFlight } from "@/motion/useFlight";

const stops = wedding.story.length;
const reception = stops + 1;
const last = reception + 1;
const info = { en: "Wedding details", hi: "विवाह का विवरण", gu: "લગ્નની વિગતો" }[
  wedding.language
];

function Header() {
  return (
    <header className="flight-head">
      <div className="cypher" aria-hidden="true">
        <span>{wedding.monogram[0]}</span>
        <span>{wedding.monogram[1]}</span>
      </div>
      {wedding.music && <Music />}
      <Link prefetch={false} href="/details" className="book-link">
        {info}
        <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true">
          <path
            d="M2.5 13.5 13 3M4 3h9v9"
            stroke="currentColor"
            fill="none"
            strokeWidth="1.4"
          />
        </svg>
      </Link>
    </header>
  );
}
function InvitationTitle({ active }: { active: boolean }) {
  return (
    <div className="heading" aria-hidden={!active}>
      <p className="small-cap">{labels.wedding}</p>
      <h1
        className={
          wedding.bride.length + wedding.groom.length > 14 ? "long" : ""
        }
      >
        <Names />
      </h1>
      <p className="when">
        <time dateTime={wedding.date}>{localDate(wedding.date)}</time>
        <span />
        {wedding.city}
      </p>
    </div>
  );
}
function Waypoints({ active }: { active: boolean }) {
  return (
    <div className="waypoints" inert={!active}>
      <h2 tabIndex={-1}>{labels.events}</h2>
      {wedding.events.length <= 4 ? (
        <div className="route">
          <svg
            viewBox="0 0 300 300"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M75 68 C75 -12 225 -12 225 68 C225 150 75 150 75 222 C75 310 225 310 225 222 C225 136 75 132 75 68Z"
              fill="none"
              stroke="#ffc376"
              strokeDasharray="2 4"
              strokeWidth="1.4"
            />
          </svg>
          {wedding.events.map((e, index) => (
            <Link key={e.id} href={"/details#" + e.id} prefetch={false}>
              <svg
                viewBox="0 0 44 50"
                fill="none"
                aria-hidden="true"
                stroke="currentColor"
              >
                <path d="M22 0v7M17 43h10M22 44v6M17 7h10L38 22 27 39H17L6 22Z M17 7l-3 15 3 17M27 7l3 15-3 17" />
                <path
                  fill="#fff0bb"
                  d={
                    [
                      "M22 12Q34 21 22 32Q10 21 22 12Z",
                      "M22 13L27 22L22 31L17 22Z",
                      "M22 31C8 19 18 14 22 20C26 14 36 19 22 31Z",
                      "M22 13Q23 21 27 22Q23 24 22 33Q21 24 17 22Q21 21 22 13",
                    ][index]
                  }
                />
              </svg>
              <strong>{e.title}</strong>
              <time dateTime={e.start}>
                {localDate(e.start, {
                  day: "numeric",
                  month: "short",
                  hour: "numeric",
                  minute: "2-digit",
                })}
              </time>
            </Link>
          ))}
        </div>
      ) : (
        <Link href="/details#events">{labels.events} ↗</Link>
      )}
    </div>
  );
}

function Tie() {
  return (
    <svg
      viewBox="0 0 36 24"
      width="33"
      height="24"
      stroke="currentColor"
      strokeWidth="1.45"
      fill="none"
      aria-hidden="true"
    >
      <path d="M18 12C23 5 25 4 28 4a7.5 7.5 0 1 1 0 15C21 19 15 4 8 4a7.5 7.5 0 1 0 0 15c3 0 5-2 8-5" />
    </svg>
  );
}
export function Flight() {
  const { stage, step, ready, busy, reduced, system, toggle, go, bind } =
    useFlight(last);
  const action =
    step === 0
      ? { en: "Bring them together", gu: "બંનેને સાથે લાવો", hi: "दोनों को मिलाएँ" }[
          wedding.language
        ]
      : step === last
        ? "Fly again"
        : step === reception
          ? "A note for you"
          : step === stops
            ? labels.events
            : step === 1
              ? "Take the long way"
              : step === 2
                ? "Back to the window"
                : "Follow the cranes";
  return (
    <main
      ref={stage}
      className="flight"
      data-step={step}
      data-busy={busy}
      data-ending={step === last}
    >
      <Valley />
      {step > 0 && (
        <h1 className="assist">
          <Names />
        </h1>
      )}
      <span className="assist" id="cranes">
        Two folded cranes fly over the lake. Activate to bring their beaks
        together and open the first memory.
      </span>
      <Header />
      <Dial />
      <svg className="threads" aria-hidden="true" fill="none">
        {["#116b64", "#c9421f"].map((color) => (
          <g key={color}>
            <path stroke="#ffec9c" strokeWidth="3.3" />
            <path stroke={color} strokeWidth="1.3" />
            <path
              stroke="#be7a23"
              strokeWidth="1.1"
              strokeDasharray="1 4"
              strokeLinecap="round"
            />
          </g>
        ))}
      </svg>
      <PaperWindow step={step} load={step > 0 || busy} />
      <PaperLetter load={step >= reception} />
      {step === last && (
        <button
          className="stamp"
          aria-label="Respond to our invitation"
          tabIndex={-1}
          onClick={() =>
            stage.current?.querySelector<HTMLElement>(".reply")?.click()
          }
        />
      )}
      <div className="kiss" aria-hidden="true" />
      <div className="caption" aria-live="polite" aria-atomic="true">
        <InvitationTitle active={step === 0} />
        {wedding.story.map((s, i) => (
          <div
            key={s.title}
            className="memory-copy"
            aria-hidden={step !== i + 1}
          >
            <h2>{s.title}</h2>
            <p>{s.memory}</p>
          </div>
        ))}
        <Waypoints active={step === reception} />
        <div className="closing" inert={step !== last}>
          <h2 tabIndex={-1}>
            {labels.love} <Names />
          </h2>
          <p>{wedding.message}</p>
        </div>
      </div>
      {["jade", "poppy"].map((name, i) => (
        <div
          key={name}
          className={"bird " + name}
          aria-hidden="true"
          {...bind(i)}
        >
          <picture>
            <source
              media="(max-width: 760px)"
              srcSet={"/flight/" + name + "-sm.webp"}
            />
            <Image
              src={"/flight/" + name + ".webp"}
              unoptimized
              width={640}
              height={456}
              alt=""
              draggable={false}
              loading="eager"
            />
          </picture>
        </div>
      ))}
      <div className="console">
        {step > 0 && (
          <button
            className="rewind"
            aria-label="Previous scene"
            onClick={() => go(step - 1)}
          >
            <Arrow back />
          </button>
        )}
        <div className="prompt">
          {step === last && (
            <Link href="/details#rsvp" className="reply" prefetch={false}>
              RSVP <Arrow />
            </Link>
          )}
          <button
            type="button"
            className="advance"
            disabled={!ready}
            aria-disabled={busy}
            aria-describedby={step === 0 ? "cranes" : undefined}
            onClick={() => go(step === last ? 0 : step + 1)}
          >
            {step === 0 && <Tie />}
            {action}
            {step !== 0 && <Arrow />}
          </button>
          {step !== last && (
            <span aria-hidden="true">
              {step === 0
                ? reduced
                  ? "Tap to begin"
                  : "or drag either bird"
                : step !== last
                  ? step + "  /  " + reception
                  : ""}
            </span>
          )}
        </div>
        <button
          className="still"
          type="button"
          aria-pressed={reduced}
          disabled={system}
          title={
            system
              ? "Motion reduced by device"
              : reduced
                ? "Restore motion"
                : "Reduce motion"
          }
          aria-label="Reduce motion"
          onClick={toggle}
        >
          <span>
            {system
              ? "Device motion off"
              : reduced
                ? "Motion off"
                : "Reduce motion"}
          </span>
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            aria-hidden="true"
            stroke="currentColor"
            strokeWidth="1.6"
            fill="none"
            strokeLinecap="round"
          >
            {reduced ? (
              <path d="M5 3 16 10 5 17Z" />
            ) : (
              <path d="M7 4v12m6-12v12" />
            )}
          </svg>
        </button>
      </div>
      <noscript>
        <a className="fallback" href="/details">
          {info} ↗
        </a>
      </noscript>
    </main>
  );
}
