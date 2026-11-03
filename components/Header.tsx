"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { nav } from "@/lib/content";

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const close = () => window.innerWidth >= 900 && setOpen(false);
    window.addEventListener("resize", close);
    return () => window.removeEventListener("resize", close);
  }, []);

  return (
    <header className="site-header">
      <div className="wrap">
        <a href="#home" aria-label="Natya Institute of Kathak and Choreography, home" className="shrink-0">
          <Image src="/media/logo.png" alt="NIKC, Natya Institute of Kathak and Choreography" width={1165} height={586} priority className="h-[54px] w-auto" />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-[clamp(20px,2.6vw,40px)] min-[900px]:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="nav-link">
              {n.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="grid h-11 w-11 place-items-center rounded-full border border-[var(--line)] min-[900px]:hidden"
        >
          <span className="relative block h-3 w-5">
            <span className={`absolute left-0 top-0 h-[1.5px] w-5 bg-[var(--navy)] transition-transform duration-300 ${open ? "translate-y-[5px] rotate-45" : ""}`} />
            <span className={`absolute bottom-0 left-0 h-[1.5px] w-5 bg-[var(--navy)] transition-transform duration-300 ${open ? "-translate-y-[5px] -rotate-45" : ""}`} />
          </span>
        </button>
      </div>

      <div
        className={`absolute inset-x-0 top-full border-b border-[var(--line)] bg-white transition-[opacity,transform] duration-300 min-[900px]:hidden ${
          open ? "visible translate-y-0 opacity-100" : "pointer-events-none invisible -translate-y-2 opacity-0"
        }`}
      >
        <nav aria-label="Mobile" className="wrap flex flex-col py-4">
          {nav.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="border-b border-[var(--line)] py-3 text-[22px] last:border-0">
              {n.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
