"use client";

import { useEffect, useRef } from "react";

/**
 * A handful of bees drifting across the hero on sinusoidal flight paths.
 * Pure transform animation in one rAF loop — GPU-cheap, pauses when the
 * tab is hidden, disabled entirely under prefers-reduced-motion.
 */

type BeeConfig = {
  /** vertical base position, % of container height */
  baseY: number;
  /** horizontal speed, % of width per second (negative = flies left) */
  speed: number;
  /** sway amplitude in % of height */
  amp: number;
  /** sway frequency */
  freq: number;
  phase: number;
  scale: number;
  opacity: number;
  /** starting x offset, % */
  startX: number;
};

const BEES: BeeConfig[] = [
  { baseY: 22, speed: -4.2, amp: 6, freq: 0.55, phase: 0.0, scale: 1.0, opacity: 0.9, startX: 15 },
  { baseY: 38, speed: -2.8, amp: 9, freq: 0.4, phase: 1.7, scale: 0.7, opacity: 0.65, startX: 55 },
  { baseY: 60, speed: -5.6, amp: 5, freq: 0.7, phase: 3.1, scale: 0.55, opacity: 0.5, startX: 85 },
  { baseY: 72, speed: -3.4, amp: 7, freq: 0.5, phase: 4.4, scale: 0.8, opacity: 0.7, startX: 35 },
  { baseY: 14, speed: -2.2, amp: 4, freq: 0.62, phase: 5.6, scale: 0.45, opacity: 0.45, startX: 70 },
];

function BeeSprite({ opacity }: { opacity: number }) {
  return (
    <svg
      viewBox="0 0 64 48"
      className="h-full w-full drop-shadow-[0_4px_10px_rgba(32,21,5,0.5)]"
      style={{ opacity }}
      aria-hidden="true"
    >
      {/* wings */}
      <g className="bee-wing" style={{ transformOrigin: "26px 22px" }}>
        <ellipse cx="24" cy="12" rx="11" ry="6.5" fill="rgba(255,250,240,0.6)" />
      </g>
      <g
        className="bee-wing"
        style={{ transformOrigin: "34px 22px", animationDelay: "-0.05s" }}
      >
        <ellipse cx="38" cy="11" rx="10" ry="6" fill="rgba(255,250,240,0.45)" />
      </g>
      {/* body */}
      <ellipse cx="30" cy="28" rx="15" ry="10.5" fill="#e8a83a" />
      <path
        d="M22 18.6c-2.6 2.4-4.2 5.7-4.2 9.4 0 2 .5 3.9 1.3 5.6 2-.3 3.8-.8 5.4-1.6l-2.5-13.4Z"
        fill="#2a1c0e"
      />
      <path
        d="M28 17.6l3 20.8c1.7-.1 3.3-.4 4.8-.9l-2.9-19.7c-1.6-.3-3.2-.4-4.9-.2Z"
        fill="#2a1c0e"
      />
      <path
        d="M39.5 20.4l2.2 14.8c2-1.9 3.3-4.5 3.3-7.2 0-3-1.5-5.7-3.9-7.6-.5 0-1 0-1.6 0Z"
        fill="#2a1c0e"
      />
      {/* head */}
      <circle cx="47.5" cy="26" r="6.5" fill="#3a2a12" />
      <circle cx="50" cy="24" r="1.6" fill="#f3c566" />
      {/* stinger */}
      <path d="M15.5 28.5 9 30l6.8 2.2c-.2-.7-.3-1.5-.3-2.2 0-.5 0-1 .1-1.5Z" fill="#2a1c0e" />
    </svg>
  );
}

export default function FlyingBees() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      host.style.display = "none";
      return;
    }

    const nodes = Array.from(
      host.querySelectorAll<HTMLElement>("[data-bee]"),
    );
    let raf = 0;
    let last = performance.now();
    const xs = BEES.map((b) => b.startX);

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const t = now / 1000;
      for (let i = 0; i < nodes.length; i++) {
        const bee = BEES[i];
        xs[i] += bee.speed * dt;
        if (xs[i] < -12) xs[i] = 112;
        if (xs[i] > 112) xs[i] = -12;
        const y = bee.baseY + Math.sin(t * bee.freq * Math.PI + bee.phase) * bee.amp;
        const tilt =
          Math.cos(t * bee.freq * Math.PI + bee.phase) * 9 * Math.sign(bee.speed);
        nodes[i].style.transform =
          `translate3d(${xs[i]}cqw, ${y}cqh, 0) rotate(${tilt}deg) scale(${bee.scale})`;
      }
      raf = requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div
      ref={hostRef}
      className="pointer-events-none absolute inset-0 overflow-hidden [container-type:size]"
      aria-hidden="true"
    >
      {BEES.map((bee, i) => (
        <div
          key={i}
          data-bee
          className="absolute top-0 left-0 h-10 w-14 will-change-transform"
          style={{
            transform: `translate3d(${bee.startX}cqw, ${bee.baseY}cqh, 0) scale(${bee.scale})`,
          }}
        >
          <BeeSprite opacity={bee.opacity} />
        </div>
      ))}
    </div>
  );
}
