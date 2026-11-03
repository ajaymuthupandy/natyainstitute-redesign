"use client";

import { useEffect } from "react";
import gsap from "gsap";

// 3D tilt for any [data-tilt] element (value = max degrees). Delegated, so cards that
// re-render on tab switches keep working. The photo inside drifts against the tilt for depth.
export default function Tilt() {
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    document.documentElement.classList.add("tilt-on");

    let current: HTMLElement | null = null;
    let img: HTMLElement | null = null;

    const photoOf = (el: HTMLElement) => el.querySelector<HTMLElement>(".media img") ?? (el.classList.contains("media") ? el.querySelector("img") : null);

    const enter = (el: HTMLElement) => {
      current = el;
      img = photoOf(el);
      el.classList.add("is-tilting");
      gsap.set(el, { transformPerspective: 1000, transformOrigin: "50% 50%" });
      gsap.to(el, { scale: 1.015, duration: 0.4, ease: "power3.out", overwrite: "auto" });
      if (img) gsap.to(img, { scale: 1.04, duration: 0.5, ease: "power3.out", overwrite: "auto" });
    };

    const leave = () => {
      if (!current) return;
      current.classList.remove("is-tilting");
      gsap.to(current, { rotationX: 0, rotationY: 0, scale: 1, duration: 0.6, ease: "power3.out", overwrite: "auto" });
      if (img) gsap.to(img, { x: 0, y: 0, scale: 1, duration: 0.6, ease: "power3.out", overwrite: "auto" });
      current = null;
      img = null;
    };

    const move = (e: PointerEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-tilt]") ?? null;
      if (el !== current) {
        leave();
        if (el) enter(el);
      }
      if (!current) return;
      const r = current.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      const max = parseFloat(current.dataset.tilt || "") || 8;
      gsap.to(current, { rotationY: px * max * 2, rotationX: -py * max * 2, duration: 0.5, ease: "power3.out", overwrite: "auto" });
      if (img) {
        const shift = Math.min(r.width, r.height) * 0.016;
        gsap.to(img, { x: -px * shift * 2, y: -py * shift * 2, duration: 0.6, ease: "power3.out", overwrite: "auto" });
      }
    };

    const out = (e: PointerEvent) => {
      if (!e.relatedTarget) leave();
    };

    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerout", out);
    window.addEventListener("blur", leave);
    return () => {
      leave();
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerout", out);
      window.removeEventListener("blur", leave);
      document.documentElement.classList.remove("tilt-on");
    };
  }, []);

  return null;
}
