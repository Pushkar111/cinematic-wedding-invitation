import { wedding } from "@/config/wedding";

export function Lotus() {
  return (
    <svg
      className="lotus"
      viewBox="0 0 188 50"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinejoin="round"
    >
      {[0, 1].map((i) => (
        <g key={i} transform={i ? "translate(188 0) scale(-1 1)" : undefined}>
          <path
            className="wake"
            pathLength="1"
            d="M94 41C74 44 68 33 60 32S50 38 55 39C62 40 57 29 47 33Q36 37 10 35"
          />
          <path
            fill="currentColor"
            stroke="none"
            d="M1 35l5-2.5 5 2.5L6 37.5zM38 30l2-2 2 2-2 2zM94 0Q94 6 90 7Q94 7 94 13"
          />
          <path d="M94 40Q81 31 94 13M94 40Q75 37 75 17Q82 19 88 27M94 40Q76 44 66 26Q72 25 78 29" />
          <path d="M94 46q-10 1-16-3" strokeWidth=".8" />
        </g>
      ))}
      <circle cx="94" cy="30" r="2" fill="currentColor" />
    </svg>
  );
}
export function Names() {
  return (
    <>
      <span className="name">{wedding.bride}</span>{" "}
      <span className="amp">&amp;</span>{" "}
      <span className="name">{wedding.groom}</span>
    </>
  );
}
export function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg
      width="25"
      height="20"
      viewBox="0 0 25 20"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      style={{ transform: back ? "rotate(180deg)" : undefined }}
    >
      <path d="M1 10h22m-8-7 8 7-8 7" />
    </svg>
  );
}
export function Cross() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      aria-hidden="true"
      stroke="currentColor"
      strokeWidth="1.4"
    >
      <path d="m5 5 14 14M5 19 19 5" />
    </svg>
  );
}
