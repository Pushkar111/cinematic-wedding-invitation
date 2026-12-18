import { ease, type Frame, type Paint, type Plates } from "./lake";
import { pool } from "./light";

const { sin, cos } = Math;

// The seam at the wrists is fixed. Each upper body rotates around the linked
// hands. Collars and heads follow the lean with a smaller nod around the neck.
export function lovers(c: Paint, art: Plates, f: Frame, balanced: boolean) {
  const t = f.time,
    lean = ease(8.42, 12.45, f.shot);
  const l = 0.046 * lean + 0.008 * sin(t * 1.84),
    r = -0.033 * lean + 0.006 * sin(t * 1.62 + 0.2);
  const image = art.pair;
  const part = (left: boolean, angle: number) => {
    const pivot = left ? 0.185 : 0.45,
      neck = left ? 0.202 : 0.146;
    c.save();
    // Shearing relative to the wrist line preserves the width of the
    // joining edge exactly. A rigid rotation would split the waist seam.
    c.beginPath();
    c.rect(left ? -0.04 : 0.342, -0.02, 0.384, 0.536);
    c.clip();
    c.transform(1, 0, -angle, 1, angle * 0.515, 0);
    // Upper body and shoulder
    c.save();
    c.beginPath();
    c.rect(0, neck - 0.002, 0.667, 0.52 - neck);
    c.clip();
    c.drawImage(image, 0, 0, 2 / 3, 1);
    c.restore();
    c.translate(pivot, neck);
    c.rotate(angle * 0.63 + 0.012 * sin(t * 1.49));
    c.translate(-pivot, -neck);
    c.beginPath();
    c.rect(0, 0, 0.667, neck + 0.004);
    c.clip();
    c.drawImage(image, 0, 0, 2 / 3, 1);
    c.restore();
  };
  const hem = 0.006 * sin(t * 2.27) + 0.003 * sin(t * 3.21);
  // Weighted skirt and the hem of the sherwani have different inertia.
  for (let i = 0; i < 2; i++) {
    c.save();
    const x = i ? 0.375 : 0;
    c.beginPath();
    c.rect(x, 0.512, i ? 0.31 : 0.376, 0.51);
    c.clip();
    c.translate(0, 0.515);
    c.transform(1, 0, i ? -0.004 * sin(t * 2.25) : hem, 1, 0, 0);
    c.drawImage(image, 0, -0.515, 2 / 3, 1);
    c.restore();
  }
  part(true, l);
  part(false, r);
  pool(c, 0.127, 0.405, 0.37, 0.19 + 0.055 * sin(t * 2.4), 1.5, true);
  // Trailing organza. Sample a ruled surface from the shoulder to the
  // embroidered edge. Perspective, lag and weight vary along its length.
  const gust = ease(11.55, 13.85, f.shot);
  const count = balanced ? 42 : 86;
  const start = 0.162 + l * 0.31;
  const length = 0.49 + 0.074 * sin(t * 1.38) + gust * (0.32 + 0.67 * f.aspect);
  function knot(u: number) {
    const depth = 1 / (1 - 0.36 * u);
    const flutter =
      0.038 * sin(11 * u - 3.2 * t) + 0.034 * sin(5.3 * u - 1.77 * t);
    const bow = 0.23 * sin(2 * u) - gust * u * 0.32;
    const top = 0.176 + u * (0.25 + bow + flutter * depth);
    const bottom =
      0.31 +
      0.395 * sin(u * 1.83) +
      u * (0.044 * sin(9.2 * u - t * 2.33) - gust * 0.085);
    return {
      x: start - length * u * depth,
      y: top,
      h: Math.max(0.06, bottom - top) * (1 + gust * 1.68 * u * u),
    };
  }
  c.save();
  c.globalAlpha *= 0.87;
  for (let i = 0; i < count; i++) {
    const u = i / count,
      k = knot(u),
      end = knot(u + 1 / count),
      dx = k.x - end.x;
    c.save();
    c.translate(end.x, end.y);
    const turn = (0.061 + 0.029 * sin(3 * t)) * u ** 3;
    c.transform(
      dx + 0.5 * turn * (1 - (i / (i + 1)) ** 3),
      k.y - end.y,
      turn,
      (k.h + end.h) / 2,
      0,
      0,
    );
    c.drawImage(
      art.organza,
      768 - ((i + 1) * 768) / count,
      0,
      768 / count,
      768,
      0,
      0,
      1.06,
      1.005,
    );
    c.fillStyle = "rgba(54,5,18," + (0.2 + 0.18 * cos(u * 24 - 4.2 * t)) + ")";
    c.fillRect(0, 0, 1, 1);
    c.restore();
  }
  c.restore();
}

// Close pass of the same textile. Project strips between a moving gold
// selvedge and a heavier, phase-delayed hem. The actual set swaps under it.
export function sweep(c: Paint, art: Plates, f: Frame, balanced: boolean) {
  const { shot: s, aspect: w } = f;
  if (s < 12.78 || s >= 16.53) return;
  const n = balanced ? 44 : 76;
  const enter = ease(12.78, 14.65, s),
    exit = ease(14.68, 16.53, s);
  const phase = enter + exit;
  const size = w + 0.91;
  const x0 = -0.5 * w - 0.09 + (w + 0.48) * enter + (w + 0.96) * exit;
  const edge = (y: number) => {
    const bow = y - 0.54 + 0.22 * enter;
    return (
      x0 -
      (1.65 - 1.38 * enter) * bow * bow +
      0.045 * sin(6.2 * y - s * 3.5) +
      0.019 * sin(12 * y - s * 4)
    );
  };
  const step = 1 / n;
  for (let j = 0; j < n; j++) {
    const y = j * step;
    const right = edge(y);
    const left = right - size;
    const slope = (edge(y + step) - right) / step;
    if (right < -w / 2 - 0.07 || left > w / 2 + 0.07) continue;
    c.save();
    // Each tiny trapezoid begins exactly at the preceding projected edge.
    // Reverse the weave with the camera, keeping the embroidered edges continuous.
    c.transform(1, 0, slope, 1, left, y);
    c.rotate(-Math.PI / 2);
    const u = (v: number) => 0.9 - 0.8 * v + 0.047 * sin(3 * v + s * 2);
    c.drawImage(
      art.organza,
      u(y + step) * 768,
      0,
      (u(y) - u(y + step)) * 768,
      768,
      -step - 0.0018,
      0,
      step + 0.002,
      size,
    );
    const fold = 0.14 + 0.083 * cos(9 * y + s * 3) + 0.057 * cos(17 * y + s);
    c.fillStyle = "rgba(43,3,15," + fold + ")";
    c.fillRect(-step, 0, step, size);
    c.restore();
  }
  pool(c, 0.12 * w, 0.41, 0.5, 0.13 * sin(phase * 1.57));
}
