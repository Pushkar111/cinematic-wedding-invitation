import { ease, type Frame, type Paint, type Plates } from "./lake";
import { pool, lamps, flame } from "./light";
import { lovers, sweep } from "./silk";

const { sin, cos, PI, max, min } = Math;
type Image = HTMLImageElement;

function bough(
  c: Paint,
  a: Image,
  x: number,
  y: number,
  w: number,
  t: number,
  turn: number,
) {
  c.save();
  c.translate(x, y);
  c.rotate(turn + 0.035 * sin(1.47 * t) + 0.018 * sin(t * 2.13));
  c.scale(w, Math.abs(w));
  c.drawImage(a, 0, 0, 1, a.height / a.width);
  c.restore();
}
function pendant(
  c: Paint,
  a: Image,
  x: number,
  y: number,
  h: number,
  arm: number,
  t: number,
) {
  const angle = 0.078 * sin(t * 1.85) + 0.015 * sin(t * 3.02);
  c.save();
  c.translate(x, y - arm);
  c.rotate(angle);
  c.strokeStyle = "#55321d";
  c.lineWidth = h * 0.012;
  c.beginPath();
  c.moveTo(0, 0);
  c.lineTo(0, arm);
  c.stroke();
  c.drawImage(a, -h / 3, arm, (h * 2) / 3, h);
  pool(c, 0, arm + h * 0.545, h * 0.82, 0.49 + 0.09 * sin(t * 6.41));
  c.restore();
}

function arc(
  c: Paint,
  art: Plates,
  f: Frame,
  balanced: boolean,
  mirror: HTMLCanvasElement,
) {
  const { shot: s, time: t, aspect: w, steer } = f;
  // Pinhole projection in metres. Bank and track are independent of the
  // sightline. Near branches cross the eye line as we turn to follow the hands.
  const u = ease(3.13, 14.8, s),
    d = 23 * Math.exp(-2.19 * u);
  const camera = 0.93 * sin(5.77 * u) - 0.15 + steer * 0.31;
  const pan = 1 - ease(3.35, 6.65, s);
  const axis =
    -(0.238 + w * 0.497) * pan +
    0.047 * sin(5.8 * u) +
    0.061 * ease(10.6, 13.92, s);
  const height = 0.61 + 0.62 * ease(5.35, 11.92, s);
  const horizon = 0.425 + 0.067 * u - 0.042 * sin(5.8 * u);
  const bank = 0.034 * sin(2 * PI * u) + 0.009 * steer;
  const project = (x: number, z: number) =>
    axis + camera / d + (x - camera) / (d + z);
  const shore = height / d;
  const waterY = horizon + shore;
  const reveal = ease(3.8, 5.84, s);
  const worldW = max(w, 1.78) * (1 + 0.22 * reveal);
  c.save();
  c.translate(0, horizon);
  c.rotate(bank);
  const slide = reveal * (0.081 * camera - 0.085 * pan);
  // Maintain a distant shore behind the interval uncovered by the foreground.
  const lakeHeight = 1 + 0.2 * reveal;
  const rim = lakeHeight * 0.354;
  c.drawImage(
    art.lake,
    slide - worldW / 2,
    -0.646 * lakeHeight,
    worldW,
    lakeHeight,
  );
  // Continue the foreground under the refracting wave without a hard waterline.
  c.drawImage(
    art.lake,
    0,
    863,
    1550,
    9,
    slide - worldW / 2,
    rim - 0.002,
    worldW,
    0.38,
  );
  const shade = c.createLinearGradient(0, 0, 0, 0.55);
  shade.addColorStop(0, "#06171d00");
  shade.addColorStop(1, "#0313187a");
  c.fillStyle = shade;
  c.fillRect(-w, 0, w * 2, 0.77);
  const trunkZ = 0.6,
    scale = 1 / (d + trunkZ);
  const treeX = project(0, trunkZ);
  c.save();
  c.translate(treeX, shore);
  c.scale(scale, scale);
  c.transform(1, 0, 0.0038 * sin(t * 1.1), 1, 0, 0);
  c.drawImage(art.tree, -5.96, -6.94, 10.65, 7.1);
  for (let i = 0; i < 8; i++) {
    const x = -4.9 + i * 0.95;
    bough(
      c,
      art.bougainvillea,
      x,
      -5.62 + 0.24 * sin(i * 4),
      2.66 + 0.28 * sin(i),
      t + i,
      -0.15 + 0.15 * sin(i * 2.1),
    );
  }
  c.restore();
  // Pendants share the tree's world coordinates but hang at different depths.
  for (let i = 0; i < 13; i++) {
    const z = 0.33 + 0.28 * cos(i * 4.9);
    const x = -3.49 + i * 0.56 + 0.125 * sin(i * 7.17);
    const length = 1.17 + 0.69 * cos(i * 3.7);
    pendant(
      c,
      art.lamp,
      project(x, z),
      shore - (5.02 - length) / (d + z),
      0.46 / (d + z),
      length / (d + z),
      t + i * 1.8,
    );
  }
  c.save();
  c.translate(axis, shore - 0.18 / d);
  c.scale(1 / d, 1 / d);
  pool(c, 0.04, 0, 1.06, 0.92, 0.11, true);
  pool(c, -0.69, -0.14, 0.6, 0.39 + 0.19 * sin(t * 2.3), 0.45);
  c.scale(1.83, 1.83);
  c.translate(-0.343, -0.976);
  lovers(c, art, f, balanced);
  c.restore();
  for (let i = 0; i < 5; i++) {
    const x = project((i % 2 ? 1 : -1) * (0.84 + i * 0.43), 0);
    const y = shore - 0.17 / d;
    c.drawImage(art.diya, x - 0.115 / d, y - 0.118 / d, 0.23 / d, 0.154 / d);
    flame(c, x, y - 0.08 / d, 0.23 / d, t + i);
  }
  // Wind takes individual petals down from the canopy.
  for (let i = 0; i < (balanced ? 12 : 26); i++) {
    const z = Math.sin(i * 13) * 0.49;
    const age = (t * 0.145 + i * 0.618) % 1;
    const x = project(
      3.25 * sin(i * 2.25) + 0.65 * age + 0.24 * sin(6 * age + i),
      z,
    );
    const y = shore - (0.28 + 4.83 * (1 - age)) / (d + z);
    c.fillStyle = i % 2 ? "#bb5b55" : "#eca584";
    c.beginPath();
    c.ellipse(
      x,
      y,
      0.023 / d,
      (0.002 + 0.011 * Math.abs(sin(i + t * 4))) / d,
      t + i,
      0,
      2 * PI,
    );
    c.fill();
  }
  c.restore();
  // A reduced mirror buffer reflects the current pose, including cloth and lanterns.
  if (waterY < 0.985) {
    const m = mirror.getContext("2d")!;
    const H = mirror.height,
      W = mirror.width;
    // Reflect in the inclined shoreline, then refract narrow strips of
    // that reflection. Do not invert the order of upright rectangles.
    m.setTransform(1, 0, 0, 1, 0, 0);
    m.clearRect(0, 0, W, H);
    m.translate(W / 2, 0);
    m.scale(1, -1);
    m.rotate(-bank);
    m.drawImage(c.canvas, -W / 2, -H * waterY, W, H);
    c.save();
    c.translate(0, waterY);
    c.rotate(bank);
    const count = balanced ? 58 : 112;
    const length = min(0.53, 1.04 - waterY + 0.05 * w, waterY - 0.015);
    const shift = (y: number) =>
      (sin(t * 2.81 + y * 152) + 0.46 * sin(y * 314 - t * 1.63)) *
      (0.0011 + 0.021 * y);
    for (let i = 0; i < count; i++) {
      const y = length * (i / count) ** 1.3,
        dy = length * ((i + 1) / count) ** 1.3 - y;
      c.globalAlpha = reveal * 0.78 * (1 - ease(0.07, 0.45, y));
      if (!c.globalAlpha) continue;
      c.save();
      c.translate(shift(y), y);
      c.transform(1, 0, (shift(y + dy) - shift(y)) / dy, 1, 0, 0);
      c.drawImage(
        mirror,
        0,
        y * H,
        W,
        (dy + 0.0004) * H,
        -w / 2 - 0.009,
        0,
        w + 0.018,
        dy + 0.0004,
      );
      c.restore();
    }
    c.restore();
  }
  c.save();
  c.translate(0, horizon);
  c.rotate(bank);
  lamps(c, art, f, d, camera, axis, height, balanced);
  c.globalAlpha = 1;
  // Pass just under a lower branch, closer than the people.
  const k = 1 / (d - 1.17);
  const x = project(-1.08, -1.17);
  bough(
    c,
    art.bougainvillea,
    x - 2.32 * k,
    (height - 4.71) * k,
    5.64 * k,
    t + 0.73,
    -0.029,
  );
  pendant(c, art.lamp, x, (height - 2.36) * k, 0.54 * k, 1.24 * k, t * 0.84);
  pendant(
    c,
    art.lamp,
    x + 2.06 * k,
    (height - 2.82) * k,
    0.47 * k,
    0.94 * k,
    t * 0.95 + 1.3,
  );
  // Low arch of the tree, seen from underneath as we pass the lights.
  const r = 1 / (d + 0.14);
  const tip = project(0.78, 0.14);
  bough(
    c,
    art.bougainvillea,
    tip - 2.76 * r,
    (height - 3.56) * r,
    3.64 * r,
    t - 1,
    -0.012,
  );
  bough(
    c,
    art.bougainvillea,
    tip + 1.38 * r,
    (height - 3.67) * r,
    -4.34 * r,
    t + 0.42,
    0.14,
  );
  pendant(
    c,
    art.lamp,
    tip - 1.47 * r,
    (height - 2.24) * r,
    0.38 * r,
    0.84 * r,
    t + 1.3,
  );
  pendant(
    c,
    art.lamp,
    tip - 0.16 * r,
    (height - 2.39) * r,
    0.32 * r,
    0.71 * r,
    t + 2.5,
  );
  c.restore();
}

function inside(c: Paint, a: Plates, f: Frame, balanced: boolean) {
  const { shot: s, time: t, aspect: w } = f;
  const travel = ease(15.4, 20.89, s),
    land = ease(17.72, 21.32, s);
  const camera = 0.099 * sin(4.8 * travel + 0.52) + f.steer * 0.036;
  const rh = max(1.04, w / 1.46) * (1 + 0.14 * travel);
  const rw = 1.5 * rh;
  const x = -rw * 0.5 + camera * 0.14;
  const y = 0.51 - 0.49 * rh - 0.166 * land;
  c.fillStyle = "#1a100a";
  c.fillRect(-w / 2, 0, w, 1);
  c.drawImage(a.court, x, y, rw, rh);
  c.drawImage(a.court, 0, 1018, 1536, 6, x, y + rh - 0.002, rw, 0.36);
  // Gentle practical light, with irregular response from the glass and tabletop.
  for (const [u, v] of [
    [0.5, 0.4],
    [0.46, 0.11],
    [0.52, 0.115],
    [0.775, 0.7],
    [0.219, 0.766],
    [0.597, 0.588],
    [0.434, 0.529],
  ]) {
    pool(
      c,
      x + rw * u,
      y + rh * v,
      0.133 * rh,
      0.13 + 0.054 * sin(4.58 * t + u * 51) + 0.025 * sin(9.1 * t + v * 31),
    );
  }
  c.fillStyle = "rgba(12,11,19,.19)";
  c.fillRect(-w, 0, w * 2, 1);
  const lock = 0.318 * min(1, w / 0.44);
  const trayW = lock * (0.78 + 0.43 * travel);
  const trayX = -0.008 + camera * 0.21;
  // The lip of the table enters at the same pitch as the far wall.
  const top = 0.51 - 0.166 * land + 0.367 - 0.149 * travel;
  // Warm light scattered from the near wood, anchored to the feet of the cups.
  pool(
    c,
    trayX,
    top + trayW * 0.49,
    trayW * 0.56,
    0.34 + 0.035 * sin(4.5 * t),
    0.67,
  );
  pool(c, trayX, top + trayW * 0.39, trayW * 0.64, 0.97, 0.26, true);
  pool(c, trayX, top + trayW * 0.44, trayW * 0.52, 0.98, 0.159, true);
  for (let i = 0; i < 4; i++)
    pool(
      c,
      trayX + 0.0015 * sin(3.1 * t + i),
      top + trayW * (0.498 + 0.022 * i),
      0.024 - i * 0.003,
      0.32 - i * 0.052 + 0.053 * sin(4 * t + i),
      0.18,
    );
  c.drawImage(a.tea, trayX - trayW * 0.5, top, trayW, trayW / 2);
  flame(c, trayX, top + 0.277 * trayW, trayW * 0.46, t);
  for (let side = 0; side < 2; side++)
    for (let n = 0; n < (balanced ? 3 : 6); n++) {
      const u = (t * 0.38 + n / 6 + side * 0.4) % 1;
      const px =
        trayX + trayW * (side ? 0.188 : -0.18) + 0.009 * sin(t + n * 8);
      const py = top + 0.109 * trayW - 0.141 * u;
      c.strokeStyle = "rgba(255,241,224," + 0.097 * sin(u * PI) + ")";
      c.lineWidth = 0.004 + u * 0.01;
      c.beginPath();
      c.moveTo(px, py);
      c.bezierCurveTo(
        px + 0.029 * sin(t + u * 4),
        py - 0.031,
        px - 0.02 * cos(t * 1.4),
        py - 0.042,
        px + 0.02 * cos(4 * u + t),
        py - 0.064,
      );
      c.stroke();
    }
  // The last light is seen in silhouette as the camera lowers to the table.
  const lowering = ease(16.8, 20.85, s);
  const ledge = -0.16 - 0.41 * lowering;
  const near = 0.16 * min(1.83, w / 0.46) + camera * 0.53 + 0.18 * lowering;
  pendant(
    c,
    a.lamp,
    near,
    ledge + 0.33,
    0.147 + 0.036 * lowering,
    0.35,
    t * 1.05,
  );
  // Leave the stone legs outside the near table. We only see the inside
  // of the arch as we move underneath, with a closer light to camera left.
  const z = 1 - 1.24 * travel;
  if (z > 0.24) {
    const h = 1.07 / z,
      span = max(1.06, w * 1.4) / z;
    const ax = camera / z;
    const lintel = 0.52 - h * 0.51;
    c.drawImage(a.gate, ax - 0.5 * span, lintel, span, h);
    bough(
      c,
      a.bougainvillea,
      ax + 0.51 * span,
      lintel - 0.045 * h,
      -0.62 * span,
      t + 0.13,
      0.16,
    );
    pendant(
      c,
      a.lamp,
      ax + 0.192 * span,
      lintel + 0.33 * h,
      0.113 * h,
      0.17 * h,
      t + 1.24,
    );
    pendant(
      c,
      a.lamp,
      ax - 0.231 * span,
      lintel + 0.32 * h,
      0.166 * h,
      0.19 * h,
      t + 2.5,
    );
  }
}

export function makeStage() {
  const mirror = document.createElement("canvas");
  return (c: Paint, a: Plates, f: Frame, balanced: boolean) => {
    if (f.shot < 14.66) {
      const height = balanced ? 224 : 370;
      if (
        mirror.height !== height ||
        mirror.width !== Math.round(height * f.aspect)
      ) {
        mirror.height = height;
        mirror.width = Math.round(height * f.aspect);
      }
      arc(c, a, f, balanced, mirror);
    } else inside(c, a, f, balanced);
    sweep(c, a, f, balanced);
  };
}
