"use client";

import { useEffect } from "react";

const timing = {
  ink: 1.35,
  breath: 1.05,
  settle: "power3.out",
  draw: "power2.inOut",
};

export function useMotion(reduced: boolean) {
  useEffect(() => {
    // Let deep links settle before enabling smooth anchor navigation.
    const enable = () => {
      document.documentElement.dataset.navigating = "true";
    };
    document.addEventListener("click", enable, { capture: true, once: true });
    return () => {
      document.removeEventListener("click", enable, true);
      delete document.documentElement.dataset.navigating;
    };
  }, []);
  useEffect(() => {
    const doc = document.documentElement;
    doc.dataset.motion = reduced ? "reduced" : "system";
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced) return;
    let disposed = false;
    let generation = 0;
    let cleanup = () => {};
    async function mount() {
      const request = ++generation;
      cleanup();
      if (media.matches || disposed) return;
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (disposed || media.matches || request !== generation) return;
      gsap.registerPlugin(ScrollTrigger);
      const cover = document.querySelector<HTMLElement>(".arrival")!;
      const small = () => window.innerWidth < 760;
      const scene = gsap.context(() => {
        if (scrollY < 30 && performance.now() < 2200) {
          gsap
            .timeline({
              defaults: { duration: timing.breath, ease: timing.settle },
            })
            .addLabel("arrival")
            .from(
              ".dedication .wake",
              { strokeDashoffset: 1, duration: timing.ink, ease: timing.draw },
              "arrival",
            )
            .from(
              ".dedication .name",
              { xPercent: (i) => (i ? 5 : -5), opacity: 0.76, stagger: 0.12 },
              "arrival",
            )
            .from(
              ".dedication .amp",
              { scale: 0.78, opacity: 0, rotate: -9 },
              "arrival+=.18",
            )
            .from(".dateline", { y: 8, opacity: 0.8 }, "arrival+=.35");
        }
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: cover,
              start: "top top",
              end: "bottom top",
              scrub: true,
              invalidateOnRefresh: true,
            },
          })
          .to(".lake", { yPercent: () => (small() ? 9 : 16), scale: 1.085 }, 0)
          .to(".dedication", { yPercent: -18 }, 0);
        gsap.utils.toArray<HTMLElement>(".memory").forEach((memory) => {
          const arch = memory.querySelector(".arch");
          gsap
            .timeline({
              scrollTrigger: {
                trigger: arch,
                start: "top 98%",
                end: "center 65%",
                scrub: 0.36,
                invalidateOnRefresh: true,
              },
            })
            .from(
              memory.querySelector(".wake"),
              { strokeDashoffset: 1, duration: 1, ease: timing.draw },
              0,
            )
            .from(
              arch,
              {
                clipPath: "inset(10% 5% 20% 5% round 50% 50% 4px 4px)",
                ease: timing.draw,
                duration: 1,
              },
              0,
            )
            .from(
              memory.querySelector("img"),
              { scale: 1.15, yPercent: 5, ease: "none", duration: 1 },
              0,
            )
            .from(
              memory.querySelector(".passage"),
              {
                y: () => (small() ? 12 : 44),
                opacity: 0.8,
                duration: 0.7,
                ease: timing.settle,
              },
              0.3,
            );
        });
        gsap.utils
          .toArray<SVGSVGElement>("main section:not(.arrival) .lotus")
          .forEach((mark) => {
            gsap.from(mark.querySelectorAll(".wake"), {
              strokeDashoffset: 1,
              duration: timing.ink,
              ease: timing.draw,
              scrollTrigger: {
                trigger: mark,
                start: "top 90%",
                toggleActions: "play none none reset",
              },
            });
          });
        if (document.querySelector(".prints"))
          gsap.from(".prints a:nth-child(even) img", {
            scale: 1.13,
            ease: "none",
            scrollTrigger: {
              trigger: ".prints",
              start: "top bottom",
              end: "bottom 45%",
              scrub: true,
            },
          });
        gsap.from(".swans img", {
          scale: 1.23,
          ease: "none",
          scrollTrigger: {
            trigger: "#finale",
            start: "top bottom",
            end: "bottom bottom",
            scrub: true,
          },
        });
      });
      let active = true;
      document.fonts.ready.then(() => {
        if (active) ScrollTrigger.refresh();
      });
      const visible = () => {
        cover.classList.toggle(
          "rest",
          document.hidden || cover.getBoundingClientRect().bottom <= 0,
        );
      };
      const observer = new IntersectionObserver(visible);
      observer.observe(cover);
      document.addEventListener("visibilitychange", visible);
      const layouts = new ResizeObserver(() => ScrollTrigger.refresh());
      layouts.observe(document.querySelector("main")!);
      cleanup = () => {
        layouts.disconnect();
        active = false;
        document.removeEventListener("visibilitychange", visible);
        observer.disconnect();
        scene.revert();
        cover.classList.remove("rest");
      };
    }
    const load = () => {
      void mount().catch(() => cleanup());
    };
    media.addEventListener("change", load);
    load();
    return () => {
      disposed = true;
      media.removeEventListener("change", load);
      cleanup();
    };
  }, [reduced]);
}
