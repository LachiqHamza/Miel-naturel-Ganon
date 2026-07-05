"use client";

import { useEffect } from "react";

/**
 * Scroll-driven storytelling layer. GSAP + ScrollTrigger are imported
 * asynchronously after hydration so they never weigh on the critical
 * bundle. Effects run only on ≥768px viewports with motion allowed, and
 * everything is scrubbed (tied to scroll position), so it never fights
 * the CSS entrance reveals.
 */
export default function GsapFX() {
  useEffect(() => {
    let cancelled = false;
    let mm: { revert: () => void } | undefined;

    (async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const matcher = gsap.matchMedia();
      mm = matcher;

      matcher.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          const band = document.querySelector(".honeyband");
          if (band) {
            gsap.fromTo(
              ".honeyband-quote",
              { scale: 0.86, opacity: 0.3 },
              {
                scale: 1,
                opacity: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: band,
                  start: "top 78%",
                  end: "center 45%",
                  scrub: 0.6,
                },
              },
            );
          }

          gsap.utils.toArray<HTMLElement>(".ghost-word").forEach((el) => {
            gsap.fromTo(
              el,
              { xPercent: -7 },
              {
                xPercent: 7,
                ease: "none",
                scrollTrigger: {
                  trigger: el.parentElement ?? el,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 1.2,
                },
              },
            );
          });

          gsap.utils.toArray<HTMLElement>(".gsap-rise").forEach((el, i) => {
            gsap.fromTo(
              el,
              { y: 44 + (i % 2) * 36 },
              {
                y: 0,
                ease: "none",
                scrollTrigger: {
                  trigger: el,
                  start: "top 96%",
                  end: "top 45%",
                  scrub: 0.8,
                },
              },
            );
          });
        },
      );
    })();

    return () => {
      cancelled = true;
      mm?.revert();
    };
  }, []);

  return null;
}
