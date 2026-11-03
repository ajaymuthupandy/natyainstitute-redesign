"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const headerOffset = () => document.querySelector<HTMLElement>(".site-header")?.offsetHeight ?? 0;

export default function Motion() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.registerPlugin(ScrollTrigger);

    let lenis: Lenis | undefined;
    const tick = (t: number) => lenis?.raf(t * 1000);
    if (!reduce) {
      lenis = new Lenis({ duration: 1.05, smoothWheel: true });
      (window as unknown as { lenis?: Lenis }).lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    // Anchor clicks land the target section right under the sticky header.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href")!.slice(1);
      const target = id ? document.getElementById(id) : null;
      if (!target) return;
      e.preventDefault();
      const y = id === "home" ? 0 : target.getBoundingClientRect().top + window.scrollY - headerOffset();
      if (lenis) lenis.scrollTo(y, { duration: 1.1 });
      else window.scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
      history.replaceState(null, "", `#${id}`);
    };
    document.addEventListener("click", onClick);

    const ctx = gsap.context(() => {
      if (reduce) return;
      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro
        .from(".hero .kline > span", { yPercent: 110, duration: 0.6, stagger: 0.08 })
        .from(".hero [data-reveal]", { y: 18, opacity: 0, duration: 0.5, stagger: 0.08 }, "-=0.3");
      gsap.fromTo(".hero-main img", { scale: 1.12 }, { scale: 1, duration: 2.4, ease: "power2.out" });
      gsap.fromTo(".hero-main", { clipPath: "inset(0% 0% 0% 100% round 14px)" }, { clipPath: "inset(0% 0% 0% 0% round 14px)", duration: 0.6, ease: "power3.inOut", clearProps: "clipPath" });

      // Each element reveals once as it enters, quickly, so nothing stays hidden mid-scroll.
      const lines = "main > section:not(.hero) [data-kinetic] .kline > span";
      const items = "main > section:not(.hero) [data-reveal]:not(.media)";
      const photos = "main > section:not(.hero) [data-reveal].media";
      gsap.set(lines, { yPercent: 110 });
      gsap.set(items, { y: 20, opacity: 0 });
      // Photo frames wipe open from the bottom; the photo settles from a slight zoom.
      gsap.set(photos, { clipPath: "inset(100% 0% 0% 0% round 14px)" });
      ScrollTrigger.batch(photos, {
        start: "top 94%",
        once: true,
        onEnter: (b) => {
          gsap.to(b, { clipPath: "inset(0% 0% 0% 0% round 14px)", duration: 0.6, stagger: 0.06, ease: "power3.inOut", clearProps: "clipPath" });
          gsap.fromTo(b.map((el) => el.querySelector("img")).filter(Boolean), { scale: 1.12 }, { scale: 1, duration: 0.6, stagger: 0.06, ease: "power3.out" });
        },
      });
      ScrollTrigger.batch(lines, {
        start: "top 92%",
        once: true,
        onEnter: (b) => gsap.to(b, { yPercent: 0, duration: 0.5, stagger: 0.06, ease: "power3.out" }),
      });
      ScrollTrigger.batch(items, {
        start: "top 94%",
        once: true,
        onEnter: (b) => gsap.to(b, { y: 0, opacity: 1, duration: 0.45, stagger: 0.04, ease: "power2.out" }),
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);

    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("load", refresh);
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis?.destroy();
      delete (window as unknown as { lenis?: Lenis }).lenis;
    };
  }, []);

  return null;
}
