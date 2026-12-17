// One reversible score. Coordinates are in CSS pixels, angles in radians.
const { sin, cos, PI, min, max, abs } = Math;
const clamp = (x: number) => max(0, min(1, x));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
function ramp(x: number, a: number, b: number) {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}
export function composer(root: HTMLElement, last: number) {
  const one = (s: string) => root.querySelector<HTMLElement>(s)!;
  const all = (s: string) => Array.from(root.querySelectorAll<HTMLElement>(s));
  const [valley, shade, stars, dial, windowFrame, iris, light, letter] = [
    ".valley",
    ".twilight",
    ".fireflies",
    ".dial",
    ".aperture",
    ".iris",
    ".kiss",
    ".origami",
  ].map(one);
  const sky = one(".sunset"),
    ring = one(".inner-ring"),
    lights = all(".route a");
  const threadLayer = one(".threads");
  const pictures = all(".painting"),
    words = all(".caption > div"),
    birds = all(".bird"),
    threads = all(".threads g").map((g) => g.querySelectorAll("path"));
  let w = 0,
    h = 0,
    size = 0,
    b = 0;
  function resize() {
    w = root.clientWidth;
    h = root.clientHeight;
    size = windowFrame.offsetWidth;
    b = birds[0].offsetWidth;
  }
  resize();
  function paint(t: number) {
    const meet = ramp(t, 0, 0.39),
      bloom = ramp(t, 0.45, 1),
      map = ramp(t, last - 2, last - 1),
      letterOpen = ramp(t, last - 1, last);
    const show = bloom * (1 - map);
    const night = bloom * (1 - letterOpen);
    const x = w * 0.5,
      y = h * 0.535,
      angle = max(0, t - 1) * PI;
    const turn = sin(angle),
      fold = abs(turn),
      orbit = sin(bloom * PI);
    const center = y + h * 0.035 * show;
    const m = min(w * 0.92, h * 0.66);
    shade.style.opacity = String(night);
    stars.style.opacity = String(night);
    sky.style.opacity = String(
      0.84 * night * ramp(t, 1, 2) * (1 - ramp(t, 2, 3)),
    );
    if (t >= last - 2)
      lights.forEach((el, index) => {
        const opening = ramp(t, last - 1.7 + 0.06 * index, last - 1);
        const dx = index % 2 === 0 ? 1 : -1,
          dy = index < 2 ? 1 : -1;
        el.style.transform = `translate(${dx * (1 - opening) * m * 0.28}px,${dy * (1 - opening) * h * 0.115}px) scale(${opening})`;
      });
    threadLayer.style.opacity = String(1 - map + 0.9 * letterOpen);
    valley.style.transform = "scale(" + (1 + 0.16 * night + 0.06 * fold) + ")";
    dial.style.transform =
      "translate(-50%,-50%) rotate(" +
      t * 52 +
      "deg) scale(" +
      (1 + bloom * 0.18 + map * 0.7 - letterOpen * 1.2) +
      ")";
    dial.style.opacity = String((1 - 0.8 * night) * (1 - letterOpen));
    light.style.transform =
      "translate(-50%,-50%) rotate(" +
      meet * 90 +
      "deg) scale(" +
      ramp(t, 0.3, 0.44) * (1 - ramp(t, 0.44, 0.64)) +
      ")";
    windowFrame.style.transform =
      "translate(-50%,-50%) translateY(" +
      (center - y) +
      "px) scale(" +
      show * (1 + orbit * 0.33 + fold * 0.14) +
      ")";
    iris.style.transform =
      "rotate(" +
      t * 95 +
      "deg) scale(" +
      (1 + fold * 0.48 + orbit * 0.39) +
      ")";
    // Sunset rises through the rain. Return through the same window for the proposal.
    const walk = ramp(t, 1.06, 1.92) * (1 - ramp(t, 2.05, 2.58));
    const yes = ramp(t, 2.43, 2.98);
    ring.style.transform = "scale(" + yes * 1.45 + ")";
    ring.style.opacity = String(t < 2.43 || t > 2.98 ? 0 : 1);
    pictures.forEach((p, i) => {
      const alpha =
        i === 0
          ? 1
          : i === 1
            ? walk
            : i === 2
              ? yes
              : ramp(t, i + 0.08, i + 0.9);
      p.style.visibility = alpha === 0 ? "hidden" : "visible";
      p.style.clipPath =
        alpha === 1
          ? "none"
          : i === 1
            ? "circle(" + alpha * 115 + "% at 50% 95%)"
            : "circle(" + alpha * 71 + "% at center)";
      p.style.transform = "scale(" + (1 + (1 - alpha) * 0.22) + ")";
    });
    words.forEach((el, i) => {
      const dist = t - i;
      const alpha =
        i === 0
          ? 1 - ramp(t, 0.39, 0.64)
          : 1 -
            ramp(abs(dist), 0.05, i === 1 ? 0.39 : i === last - 1 ? 0.7 : 0.5);
      el.style.opacity = String(alpha);
      el.style.visibility = alpha === 0 ? "hidden" : "visible";
      el.style.transform =
        "translate(-50%, -50%) translateY(" + -dist * h * 0.085 + "px)";
    });
    letter.style.transform =
      "translate(-50%,-50%) scale(" +
      letterOpen +
      ") rotate(" +
      (letterOpen - 1) * 120 +
      "deg)";
    letter.style.setProperty("--unfold", String(ramp(t, last - 0.65, last)));
    birds.forEach((bird, i) => {
      const d = i * 2 - 1;
      const reach = min(w * 0.087, h * 0.13);
      // Pivot at the actual tips, so bank and scale never separate the beaks.
      const lean = cos(angle);
      let dx =
        d *
        (reach * (1 - meet) +
          show * (size * 0.435 + orbit * m * 0.08) +
          map * m * 0.018);
      let dy =
        d *
          (h * 0.037 * (1 - meet) +
            m * 0.14 * sin(meet * PI) +
            show *
              (0.21 * size * lean + 0.33 * size * turn + orbit * 0.21 * m)) -
        map * h * 0.009;
      let scale = mix(1, min(0.49, (w * 0.192) / b), bloom) - 0.1 * fold;
      let tilt =
        d *
        (-0.095 * (1 - meet) +
          0.24 * sin(meet * PI) +
          show * (0.31 * lean + 0.62 * turn) +
          map * 0.26);
      dx = mix(dx, 0, letterOpen);
      dy = mix(dy, -h * 0.052, letterOpen);
      // Leave room for both lines of time information above the crossing.
      scale = mix(scale, min(scale, (h * 0.105) / b), map);
      scale = mix(scale, 0.57, letterOpen);
      tilt = mix(tilt, 0, letterOpen);
      const px = x + dx,
        py = center + dy;
      bird.style.transform =
        "translate3d(" +
        px +
        "px," +
        py +
        "px,0) rotate(" +
        tilt +
        "rad) scale(" +
        scale +
        ")";
      // Draw silk from each lower corner to its crane. The loop tightens under tension.
      const tailX = px + d * b * scale * 0.76 * cos(tilt),
        tailY = py + b * scale * (0.1 + d * 0.76 * sin(tilt));
      const r = m * (0.088 + 0.04 * meet + 0.022 * turn);
      const tx = mix(tailX, x + d * m * 0.38, meet * 0.65),
        ty = mix(tailY, y + 0.125 * m, meet * 0.45);
      const start = x + d * w * 0.56;
      const path = `M ${start} ${y + h * 0.125} C ${tx + d * r * 2} ${ty - r * 0.5},${tx + d * r} ${ty + r * 2.35},${tx - d * r * 0.34} ${ty + r * 1.6} C ${tx - d * r * 1.32} ${ty + r * 1.1},${tx + d * r * 0.85} ${ty + r * 0.91},${tx} ${ty + r * 1.72} S ${tailX - d * r * 1.25} ${tailY + r * 0.37},${tailX} ${tailY}`;
      threads[i].forEach((p, j) => {
        if (map === 1 && letterOpen === 0) return;
        p.setAttribute("d", path);
        if (j === 2) p.setAttribute("transform", "translate(0 6)");
      });
    });
  }
  return { paint, resize };
}
