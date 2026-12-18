import { lens, opening, smooth, type Plates } from "./lake";
import { makeStage } from "./stage";
import { pilot, weather } from "./light";

function load(name: string) {
  const plate = new Image();
  plate.src =
    (["diya", "sky"].includes(name) ? "/v3/" : "/v31/") + name + ".webp";
  return plate.decode().then(() => plate);
}

const duration = 23,
  arrival = 20.45;
type Scene = "waiting" | "held" | "crossing" | "end";

export function direct(stage: HTMLElement) {
  const query = <T extends HTMLElement>(selector: string) =>
    stage.querySelector<T>(selector)!;
  const layers = query(".rain-layers"),
    credit = query(".rain-credit"),
    ending = query(".rain-ending");
  const touch = query<HTMLButtonElement>(".rain-touch"),
    pause = query<HTMLButtonElement>(".still-rain"),
    again = query<HTMLButtonElement>(".again");
  const caption = query(".rain-cue"),
    prompt = query(".rain-prompt"),
    status = query("[role=status]");
  const back = document.createElement("canvas"),
    front = document.createElement("canvas");
  const ctx = front.getContext("2d");
  const signal = new AbortController();
  const options = { signal: signal.signal };
  const media = matchMedia("(prefers-reduced-motion: reduce)");
  let scene: Scene = "waiting",
    paused = false,
    reduced = false;
  let request = 0,
    last = 0,
    time = 0,
    shot = 0,
    clock = 0,
    steer = 0,
    target = 0;
  let pointer: number | null = null;
  let origin = 0,
    draw = 0;
  const memory = query(".rain-memory");
  let width = 1,
    height = 1;
  let art: Plates | undefined;
  let optics: ReturnType<typeof lens>;
  const stageFrame = makeStage();
  let samples = 0,
    elapsed = 0;
  const economical = (
    navigator as Navigator & { connection?: { saveData?: boolean } }
  ).connection?.saveData;
  let balanced = !!economical;
  const hidden = () => document.hidden || signal.signal.aborted;

  function resize() {
    width = stage.clientWidth;
    height = stage.clientHeight;
    const scale = Math.min(
      devicePixelRatio,
      balanced ? 1.2 : 2,
      Math.sqrt((balanced ? 365000 : 1350000) / (width * height)),
    );
    for (const layer of [front, back]) {
      // Lower only the optical pass on a slow rasterizer. Keep native text
      // and the lamp silhouettes sharp. Restore detail in the final still.
      const budget =
        layer === back && balanced && scene !== "end" ? 185000 : 1350000;
      const ratio = Math.min(scale, Math.sqrt(budget / (width * height)));
      layer.width = Math.round(width * ratio);
      layer.height = Math.round(height * ratio);
    }
    if (!art) return;
    stage.dataset.tier = reduced
      ? "still"
      : optics
        ? balanced
          ? "balanced"
          : "full"
        : "light";
  }
  function frame() {
    if (!art || !ctx) return;
    const data = { shot, time, steer, aspect: width / height };
    const h = front.height;
    ctx.setTransform(h, 0, 0, h, front.width / 2, 0);
    ctx.clearRect(-data.aspect / 2, 0, data.aspect, 1);
    if (shot < 3.8) {
      if (optics) optics.draw(data);
      else opening(ctx, art, data);
      pilot(ctx, art, data, balanced);
      if (!reduced) weather(ctx, clock, data);
    } else stageFrame(ctx, art, data, balanced);
    credit.style.opacity = String(1 - smooth(shot / 0.82));
    if (scene === "crossing")
      prompt.style.opacity = String(1 - smooth(shot / 0.8));
    else if (scene === "held" || scene === "waiting")
      prompt.style.opacity = String(1 - smooth((shot - 1.38) / 0.48));
    memory.style.opacity = String(
      smooth((shot - 4.05) / 0.8) * (1 - smooth((shot - 7.55) / 0.6)),
    );
    if (!ending.hidden)
      ending.style.opacity = String(smooth((shot - arrival) / 1.12));
  }
  function play() {
    if (!request && !paused && !hidden() && !reduced && art && scene !== "end")
      request = requestAnimationFrame(tick);
  }
  function stop() {
    cancelAnimationFrame(request);
    request = last = 0;
  }
  function setScene(next: Scene) {
    scene = next;
    stage.dataset.scene = next;
    const finished = next === "end";
    const showing = finished || shot > arrival;
    ending.hidden = !showing;
    again.style.visibility = finished ? "visible" : "hidden";
    touch.hidden = finished || !art;
    pause.hidden = finished || reduced || !art;
    pause.setAttribute(
      "aria-label",
      paused ? "Resume animation" : "Pause animation",
    );
    stage.toggleAttribute("data-paused", paused);
    if (finished) {
      status.textContent = "You’ve crossed the lake. We saved you a place.";
      stop();
    } else if (next === "waiting") {
      status.textContent = "";
      prompt.style.opacity = "1";
      caption.textContent = reduced
        ? "See the invitation"
        : "Hold to still the rain";
      touch.removeAttribute("aria-label");
    } else if (next === "held") {
      caption.textContent = "Pull down or release";
    } else {
      touch.setAttribute(
        "aria-label",
        paused ? "Resume animation" : "Pause animation",
      );
    }
  }
  function tick(now: number) {
    request = 0;
    const delta = last ? Math.max(0, now - last) : 0;
    last = now;
    if (delta > 0) {
      elapsed += delta;
      samples++;
      if (samples >= (balanced ? 30 : 10)) {
        if (elapsed / samples > 35 && !balanced) {
          balanced = true;
          resize();
        } else if (elapsed / samples > 59 && balanced && optics)
          switchToLayers();
        samples = elapsed = 0;
      }
    }
    const dt = Math.min(0.24, delta * 0.001);
    time += dt;
    steer += (target - steer) * (1 - Math.exp(-dt * 6));
    if (scene === "held") {
      // Let the guest pull the waterline across the lens, or back up again.
      const desired = 1.35 + draw * 2.55;
      const rate = draw === 0 && shot < 1.35 ? 1 : 3.2;
      shot += Math.min(dt * rate, Math.max(-dt * rate, desired - shot));
    }
    if (scene === "waiting") shot = Math.max(0, shot - dt * 2.4);
    if (scene === "crossing") {
      shot = Math.min(duration, shot + dt);
      if (shot > arrival && ending.hidden) {
        ending.hidden = false;
        stage.dataset.scene = "arrival";
      }
      if (shot === duration) {
        const refocus =
          document.activeElement === touch || document.activeElement === pause;
        setScene("end");
        if (balanced) resize();
        if (refocus) again.focus({ preventScroll: true });
      }
    }
    clock += dt * (1 - smooth(shot / 0.6));
    frame();
    play();
  }
  function switchToLayers() {
    optics?.release();
    optics = undefined;
    back.remove();
    resize();
    frame();
  }
  function toggle() {
    if (reduced || scene === "end") return;
    paused = !paused;
    setScene(scene);
    if (paused) stop();
    else play();
  }
  function cross() {
    pointer = null;
    target = 0;
    if (reduced) {
      shot = duration;
      setScene("end");
      frame();
      again.focus({ preventScroll: true });
    } else {
      paused = false;
      setScene("crossing");
      play();
    }
  }
  function cancel() {
    if (scene !== "held") return;
    pointer = null;
    target = 0;
    setScene("waiting");
    play();
  }
  function preference() {
    reduced =
      media.matches || document.documentElement.dataset.motion === "reduced";
    stop();
    pointer = null;
    paused = false;
    target = steer = 0;
    if (scene === "crossing" || scene === "end") {
      shot = duration;
      setScene("end");
    } else {
      shot = 0;
      setScene("waiting");
    }
    resize();
    frame();
    play();
  }
  touch.addEventListener(
    "pointerdown",
    (e) => {
      if (scene !== "waiting" || reduced || !e.isPrimary || e.button !== 0)
        return;
      pointer = e.pointerId;
      origin = e.clientY;
      draw = 0;
      touch.setPointerCapture(pointer);
      paused = false;
      setScene("held");
      play();
    },
    options,
  );
  touch.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerId === pointer)
        draw = smooth(
          (e.clientY - origin - 6) /
            Math.max(56, Math.min(height * 0.32, (height - origin) * 0.87)),
        );
      if (e.pointerId === pointer || scene === "crossing")
        target = Math.min(1, Math.max(-1, (2 * e.clientX) / width - 1));
    },
    options,
  );
  touch.addEventListener(
    "pointerup",
    (e) => {
      if (e.pointerId === pointer) cross();
      else if (scene === "crossing" && e.isPrimary && e.button === 0) toggle();
      target = 0;
    },
    options,
  );
  touch.addEventListener("pointercancel", cancel, options);
  touch.addEventListener("lostpointercapture", cancel, options);
  touch.addEventListener(
    "pointerleave",
    () => {
      target = 0;
    },
    options,
  );
  touch.addEventListener("contextmenu", (e) => e.preventDefault(), options);
  touch.addEventListener(
    "click",
    (e) => {
      if (scene === "waiting") cross();
      else if (scene === "crossing" && e.detail === 0) toggle();
    },
    options,
  );
  pause.addEventListener("click", toggle, options);
  again.addEventListener(
    "click",
    () => {
      shot = steer = target = time = clock = 0;
      paused = false;
      setScene("waiting");
      if (balanced) resize();
      frame();
      touch.focus({ preventScroll: true });
      play();
    },
    options,
  );
  document.addEventListener(
    "visibilitychange",
    () => {
      if (hidden()) {
        cancel();
        stop();
      } else play();
    },
    options,
  );
  window.addEventListener("blur", cancel, options);
  media.addEventListener("change", preference, options);
  back.addEventListener(
    "webglcontextlost",
    (e) => {
      e.preventDefault();
      switchToLayers();
    },
    options,
  );
  const observer = new ResizeObserver(() => {
    resize();
    frame();
  });
  observer.observe(stage);
  layers.replaceChildren(back, front);
  const fallback = () => {
    if (signal.signal.aborted) return;
    stop();
    layers.replaceChildren();
    touch.hidden = pause.hidden = true;
    status.className = "rain-direct";
    status.textContent = "Film unavailable. Wedding details are above.";
  };
  if (!ctx) fallback();
  else
    Promise.all(
      [
        "sky",
        "lake",
        "diya",
        "pair",
        "tree",
        "bougainvillea",
        "lamp",
        "organza",
        "court",
        "gate",
        "tea",
      ].map(load),
    )
      .then(
        ([
          sky,
          lake,
          diya,
          pair,
          tree,
          bougainvillea,
          lamp,
          organza,
          court,
          gate,
          tea,
        ]) => {
          if (signal.signal.aborted) return;
          art = {
            sky,
            lake,
            diya,
            pair,
            tree,
            bougainvillea,
            lamp,
            organza,
            court,
            gate,
            tea,
          };
          if (
            !economical &&
            !media.matches &&
            document.documentElement.dataset.motion !== "reduced"
          )
            optics = lens(back, art);
          if (!optics) back.remove();
          preference();
          stage.dataset.ready = "true";
        },
      )
      .catch(fallback);
  return () => {
    signal.abort();
    stop();
    observer.disconnect();
    optics?.release();
    layers.replaceChildren();
  };
}
