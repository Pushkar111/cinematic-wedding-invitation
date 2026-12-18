import { smooth, type Frame } from "./lake";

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

// Project two staggered lines of floating oil lamps from far to near.
// z is the remaining distance to each lamp after the camera's approach.
export function lights(
  c: CanvasRenderingContext2D,
  lamp: HTMLImageElement,
  { shot, time, steer, aspect }: Frame,
  balanced: boolean,
) {
  const a = smooth((shot - 2.8) / 8),
    bank = Math.sin(a * 6.28) * Math.sin(a * 3.14);
  const y = 0.45 + 0.148 * a + 0.028 * bank;
  const move = 0.68 * a;
  const fade = smooth((shot - 3.32) / 1.15);
  if (!fade) return;
  c.save();
  c.translate(0.023 * bank + steer * 0.048, y);
  c.rotate(0.049 * bank + 0.016 * steer);
  for (let i = 29; i >= 0; i--) {
    const z = 0.077 + i * 0.028 - move;
    if (z < 0.027) continue;
    const x =
      ((i % 2 ? 1 : -1) * (0.038 + 0.04 * (1 + Math.sin(i * 6.12 + 2))) +
        0.014 * Math.sin(i * 3.75) -
        0.022 * bank) /
      z;
    const w =
      ((i % 3 == 0 ? 0.019 : 0.025) +
        0.016 * (0.5 + 0.5 * Math.cos(i * 4.91))) /
      z;
    const v = (0.08 + Math.sin(i * 7.8 + time) * 0.001) / z - 0.04 / (1 - move);
    const h = w / 1.5;
    if (Math.abs(x) > aspect * 0.55 + w || v > 1 + w) continue;
    c.globalAlpha = fade;
    c.save();
    c.translate(x, v);
    c.rotate(0.038 * Math.sin(time * 2 + i));
    c.strokeStyle = "rgba(242,156,70,.42)";
    c.lineWidth = 0.0007;
    c.beginPath();
    c.ellipse(0, 0, w * 0.58, w * 0.078, 0, 0, Math.PI * 2);
    c.stroke();
    c.drawImage(lamp, -w * 0.5, -h * 0.91, w, h);
    c.save();
    c.scale(1, -1.08);
    c.globalAlpha = 0.26 * fade;
    if (!balanced)
      for (let s = 0; s < 18; s++)
        c.drawImage(
          lamp,
          0,
          s * 18,
          512,
          18,
          -w * 0.5 + w * 0.09 * Math.sin(s * 2 + time * 4 + i),
          -h * 0.91 + (h * s * 18) / 341,
          w,
          (h * 19) / 341,
        );
    c.restore();
    const fire = c.createRadialGradient(
      0,
      -h * 0.61,
      0,
      0,
      -h * 0.61,
      w * 0.56,
    );
    fire.addColorStop(0, "#fffbe8");
    fire.addColorStop(0.18, "#ff851f9c");
    fire.addColorStop(0.52, "#ff560c3a");
    fire.addColorStop(1, "#ff480000");
    c.fillStyle = fire;
    c.globalCompositeOperation = "screen";
    c.globalAlpha = fade * (0.84 + 0.15 * Math.sin(i + time * 6));
    c.fillRect(-w, -1.6 * w, w * 2, 2 * w);
    c.restore();
  }
  c.restore();
}
