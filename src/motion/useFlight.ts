"use client";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { wedding } from "@/config/wedding";
import { composer } from "./paint";

const reducedDefault = wedding.motion === "reduced";
type Gesture = { id: number; start: number; dx: number; pointer: number };
export function useFlight(last: number) {
  const stage = useRef<HTMLElement>(null);
  const engine = useRef<{
    go: (n: number) => void;
    preview: (amount: number) => void;
    toggle: () => void;
  } | null>(null);
  const [step, setStep] = useState(0);
  const [busy, setBusy] = useState(false);
  const [system, setSystem] = useState(false);
  const [ready, setReady] = useState(false);
  const [reduced, setReduced] = useState(reducedDefault);
  useEffect(() => {
    if (step === last || step === last - 1) {
      stage.current
        ?.querySelector<HTMLElement>(
          step === last ? ".closing h2" : ".waypoints h2",
        )
        ?.focus({ preventScroll: true });
    }
  }, [step, last]);
  const drag = useRef<Gesture | null>(null);
  useEffect(() => {
    const root = stage.current!;
    const { paint, resize } = composer(root, last);
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let chosen = reducedDefault;
    try {
      chosen =
        sessionStorage.getItem("flight-reduced") === "true" || reducedDefault;
    } catch {
      /* Blocked storage is fine. */
    }
    let position = 0,
      target = 0,
      frame = 0,
      timer = 0,
      moving = false,
      slow = 0;
    const connection = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection;
    let quality =
      connection?.saveData || !CSS.supports("transform", "perspective(800px)")
        ? "C"
        : navigator.hardwareConcurrency <= 4
          ? "B"
          : "A";
    const render = (value: number) => {
      position = value;
      paint(value);
    };
    const settle = () => {
      cancelAnimationFrame(frame);
      root.style.removeProperty("--return");
      render(target);
      moving = false;
      setStep(target);
      setBusy(false);
      if (history.state?.flightPose !== target)
        history.replaceState({ ...history.state, flightPose: target }, "");
    };
    const limited = () => chosen || media.matches;
    const updateMotion = () => {
      const quiet = limited();
      root.dataset.tier = quiet ? "C" : quality;
      document.documentElement.dataset.motion = quiet ? "reduced" : "system";
      setReduced(quiet);
      setSystem(media.matches);
      if (quiet) {
        drag.current = null;
        settle();
      }
    };
    const go = (next: number) => {
      if (moving || next < 0 || next > last) return;
      drag.current = null;
      target = next;
      if (limited() || target === position) {
        settle();
        return;
      }
      const start = position;
      moving = true;
      setBusy(true);
      const replay = start === last && target === 0;
      const duration = replay
        ? 1400
        : (Math.max(start, next) <= 1 ? 2800 : 1800) * Math.abs(start - next);
      let time = 0,
        previous = performance.now();
      function tick(now: number) {
        const elapsed = Math.max(0, now - previous);
        previous = now;
        if (elapsed > 36 && ++slow === 6) {
          quality = quality === "A" ? "B" : "C";
          root.dataset.tier = quality;
          slow = 0;
        }
        time += Math.min(80, elapsed);
        const t = Math.min(time / duration, 1);
        if (t === 1) {
          settle();
          return;
        }
        const mix = t * t * (3 - 2 * t);
        if (replay) {
          if (t < 0.5) render(last);
          else render(0);
          root.style.setProperty(
            "--return",
            String(Math.sin(t * Math.PI) ** 2),
          );
        } else render(start + (next - start) * mix);
        frame = requestAnimationFrame(tick);
      }
      frame = requestAnimationFrame(tick);
    };
    const synchronize = () => {
      root.toggleAttribute(
        "data-large",
        parseFloat(getComputedStyle(document.documentElement).fontSize) > 21,
      );
      resize();
      paint(position);
    };
    const observer = new ResizeObserver(synchronize);
    observer.observe(root);
    const visibility = () => {
      root.toggleAttribute("data-paused", document.hidden);
      if (document.hidden && moving) settle();
    };
    const hashes = ["#story", "#invitation", "#gallery", "#rsvp", "#events"];
    const redirect = () => {
      if (hashes.includes(location.hash))
        location.replace("/details" + location.hash);
    };
    redirect();
    media.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", visibility);
    window.addEventListener("hashchange", redirect);
    timer = requestAnimationFrame(() => {
      const saved = Number(history.state?.flightPose);
      updateMotion();
      render(0);
      if (Number.isInteger(saved) && saved > 0 && saved <= last) {
        target = saved;
        settle();
      }
      engine.current = {
        go,
        preview: (amount) => {
          if (!moving && !limited()) render(target + amount);
        },
        toggle: () => {
          chosen = !chosen;
          try {
            sessionStorage.setItem("flight-reduced", String(chosen));
          } catch {
            /* Motion still changes for this visit. */
          }
          updateMotion();
        },
      };
      setReady(true);
    });
    return () => {
      engine.current = null;
      observer.disconnect();
      cancelAnimationFrame(frame);
      cancelAnimationFrame(timer);
      media.removeEventListener("change", updateMotion);
      window.removeEventListener("hashchange", redirect);
      document.removeEventListener("visibilitychange", visibility);
      document.documentElement.dataset.motion = wedding.motion;
    };
  }, [last]);
  function go(n: number) {
    engine.current?.go(n);
  }
  function bind(i: number) {
    return {
      onPointerDown(e: PointerEvent<HTMLDivElement>) {
        if (
          !ready ||
          busy ||
          !e.isPrimary ||
          e.button !== 0 ||
          drag.current ||
          step === last
        )
          return;
        e.currentTarget.setPointerCapture(e.pointerId);
        drag.current = { id: i, start: e.clientX, dx: 0, pointer: e.pointerId };
      },
      onPointerMove(e: PointerEvent<HTMLDivElement>) {
        const g = drag.current;
        if (!g || g.id !== i || g.pointer !== e.pointerId) return;
        g.dx = (e.clientX - g.start) * (i ? -1 : 1);
        const pull = Math.min(
          1,
          Math.max(0, g.dx / Math.min(innerWidth * 0.245, 195)),
        );
        engine.current?.preview(pull * (step === 0 ? 0.415 : 0.51));
      },
      onPointerUp(e: PointerEvent<HTMLDivElement>) {
        const g = drag.current;
        if (!g || g.pointer !== e.pointerId) return;
        drag.current = null;
        go(g.dx > 18 || Math.abs(g.dx) < 6 ? step + 1 : step);
      },
      onLostPointerCapture(e: PointerEvent<HTMLDivElement>) {
        if (drag.current?.pointer === e.pointerId) {
          drag.current = null;
          go(step);
        }
      },
    };
  }
  return {
    stage,
    ready,
    step,
    busy,
    go,
    reduced,
    system,
    toggle: () => engine.current?.toggle(),
    bind,
  };
}
