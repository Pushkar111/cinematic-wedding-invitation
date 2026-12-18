import { smooth, ease, type Frame, type Paint, type Plates } from "./lake";

export function weather(
  c: CanvasRenderingContext2D,
  clock: number,
  { aspect, shot }: Frame,
) {
  const force = 1 - smooth(shot / 1.4);
  if (!force) return;
  c.save();
  c.lineCap = "round";
  for (let layer = 0; layer < 3; layer++) {
    c.beginPath();
    c.strokeStyle = ["#98ccf873", "#fff0d577", "#b3d6f966"][layer];
    c.lineWidth = 0.00065 + layer * 0.00034;
    for (let i = 0; i < 58 * aspect + 18; i++) {
      const x = aspect * (((i * 0.618 + layer * 0.275) % 1) - 0.5);
      const y =
        ((i * 5.317 + clock * (0.55 + layer * 0.43 + 0.115 * (i % 4))) % 1) *
          1.06 -
        0.03;
      if (y > 0.84 || (layer < 2 && x * x + (y - 0.465) ** 2 < 0.033)) continue;
      c.moveTo(x, y);
      c.lineTo(
        x + 0.0008 * force,
        y - (0.0009 + (0.006 + layer * 0.008) * force),
      );
    }
    c.globalAlpha = force * 0.56;
    c.stroke();
  }
  // Echo of the suspended drop at the surface
  c.lineWidth = 0.001;
  for (let j = 0; j < 3; j++) {
    const r = (clock * 0.52 + j / 3) % 1;
    c.globalAlpha = force * (1 - r) * 0.62;
    c.strokeStyle = "#ffd3aa";
    c.beginPath();
    c.ellipse(0, 0.784, 0.21 * r, 0.03 * r, 0, 0, Math.PI * 2);
    c.stroke();
  }
  c.restore();
}

// Premultiplied soft light centred on a physical emitter.
export function pool(
  c: Paint,
  x: number,
  y: number,
  r: number,
  strength: number,
  shape = 1,
  shade = false,
) {
  c.save();
  c.translate(x, y);
  c.scale(r, r * shape);
  c.globalAlpha *= Math.min(1, Math.max(0, strength));
  const glow = c.createRadialGradient(0, 0, 0, 0, 0, 1);
  if (!shade) c.globalCompositeOperation = "screen";
  glow.addColorStop(0, shade ? "#140b07" : "#fff1b8");
  glow.addColorStop(0.29, shade ? "#100c08b0" : "#ff882965");
  glow.addColorStop(1, shade ? "#11080100" : "#ff5a0800");
  c.fillStyle = glow;
  c.fillRect(-1, -1, 2, 2);
  c.restore();
}

const sin = Math.sin;
export function flame(c: Paint, x: number, y: number, w: number, t: number) {
  const drift = 0.014 * sin(t * 9) + 0.008 * sin(t * 21);
  pool(c, x + w * drift, y, w * 0.49, 0.52 + drift * 5);
  c.save();
  c.translate(x, y);
  c.scale(w, w);
  c.fillStyle = "#fffad8";
  c.beginPath();
  c.ellipse(
    drift,
    -0.012,
    0.013,
    0.058 + drift * 0.7,
    drift * 9,
    0,
    Math.PI * 2,
  );
  c.fill();
  c.restore();
}

function diya(
  c: Paint,
  a: Plates,
  x: number,
  y: number,
  w: number,
  t: number,
  balanced: boolean,
) {
  const bob = sin(t * 2.2) + 0.47 * sin(t * 3.04);
  c.save();
  c.translate(x, y + w * 0.012 * bob);
  pool(c, 0, 0, w * 0.78, 0.94, 0.14, true);
  for (let i = 0; i < 3; i++) {
    const age = (t * 0.53 + i / 3) % 1;
    c.beginPath();
    c.ellipse(
      -w * 0.09 * age,
      0,
      w * (0.37 + age * 0.68),
      w * (0.05 + 0.13 * age),
      0,
      0,
      Math.PI * 2,
    );
    c.lineWidth = w * 0.0036;
    c.strokeStyle = "rgba(253,197,144," + 0.36 * (1 - age) + ")";
    c.stroke();
  }
  c.save();
  c.scale(1, -1);
  c.globalAlpha *= 0.26;
  const rows = w > 0.13 ? (balanced ? 29 : 48) : balanced ? 4 : 9;
  for (let s = 0; s < rows; s++) {
    const step = 1 / rows;
    c.drawImage(
      a.diya,
      0,
      s * step * 341,
      512,
      341 * step,
      w *
        (-0.5 +
          0.015 * sin(43 * s * step + 3.8 * t) +
          0.009 * sin(102 * s * step - 2.2 * t)),
      w * (-0.42 + 0.49 * s * step),
      w,
      w * 0.505 * step,
    );
  }
  c.restore();
  pool(c, 0, w * 0.016, w * 0.5, 0.9, 0.093, true);
  c.rotate(0.044 * bob);
  c.drawImage(a.diya, -w * 0.5, -w * 0.61, w, w * 0.666);
  flame(c, 0, -w * 0.431, w, t);
  c.restore();
}
export function pilot(c: Paint, a: Plates, f: Frame, balanced: boolean) {
  const h = ease(0, 1.35, f.shot),
    push = ease(1.31, 3.42, f.shot),
    fall = ease(2.56, 3.77, f.shot);
  const w = 0.196 + h * 0.041 + 0.305 * push + 0.48 * fall;
  c.save();
  c.beginPath();
  c.ellipse(
    0.019 * f.steer,
    0.465,
    0.162 + h * 0.042 + push,
    0.168 + h * 0.075 + push,
    0,
    0,
    Math.PI * 2,
  );
  c.clip();
  if (f.shot > 2.84) {
    c.save();
    c.globalAlpha = ease(2.84, 3.52, f.shot);
    const u = ease(2.83, 4.46, f.shot);
    diya(
      c,
      a,
      0.066 + 0.102 * u,
      0.487 + 0.091 * u,
      0.019 + 0.042 * u,
      f.time + 2,
      balanced,
    );
    c.restore();
  }
  const x = f.steer * 0.014 - 0.065 * push - 0.26 * fall;
  const y = 0.518 - 0.009 * h + 0.205 * push + 1.18 * fall;
  diya(c, a, x, y, w, f.time, balanced);
  c.restore();
}

export function lamps(
  c: Paint,
  a: Plates,
  f: Frame,
  distance: number,
  camera: number,
  axis: number,
  height: number,
  balanced: boolean,
) {
  // Continue the small light just beyond the meniscus in lake coordinates.
  const u = ease(2.83, 4.46, f.shot);
  const v = ease(3.8, 5.93, f.shot);
  c.save();
  c.globalAlpha = 1 - v;
  diya(
    c,
    a,
    0.066 + 0.102 * u + v * 0.64,
    0.062 + 0.091 * u + v * 0.076,
    0.019 + 0.042 * u + v * 0.034,
    f.time + 2,
    balanced,
  );
  c.restore();
  c.globalAlpha = ease(3.8, 4.22, f.shot);
  // World-space buoys. Wake, reflection and illumination all use the same foot point.
  for (let i = 0; i < 26; i++) {
    const z = distance - 1.42 - i * 0.808;
    if (z < 0.32) continue;
    const t = f.time + i * 0.74;
    const side = i % 2 ? -1 : 1;
    const px =
      side * (0.47 + 0.28 * sin(i * 3.64) + 0.29 * sin(i * 4.86)) +
      0.7 * sin(i * 0.29) +
      0.043 * sin(t) +
      0.425 * Math.max(0, i - 18);
    const x = axis + camera / distance + (px - camera) / z;
    const y = height / z;
    const w = (0.278 + 0.07 * sin(i * 1.13)) / z;
    if (y > 1 + w || Math.abs(x) > f.aspect * 0.55 + w) continue;
    diya(c, a, x, y, w, t, balanced);
  }
}
