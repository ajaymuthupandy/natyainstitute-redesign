"use client";

import Image from "next/image";
import { useState } from "react";
import { faculty, gurus } from "@/lib/content";

export default function Gurus() {
  const [active, setActive] = useState(0);
  const g = gurus[active];

  return (
    <section id="gurus" className="frame">
      <div className="wrap grid gap-[clamp(20px,3vw,48px)] lg:grid-cols-[0.85fr_1.15fr]">
        <div data-reveal data-tilt="5" className="media min-h-[440px] bg-black lg:min-h-0">
          <Image
            key={g.id}
            src={g.image}
            alt={g.name}
            fill
            sizes="(min-width:1024px) 60vw, 100vw"
            className={`animate-[fadeIn_.7s_ease-out] ${g.fit === "contain" ? "object-contain" : "object-cover"}`}
            style={{ objectPosition: g.position }}
          />
        </div>

        <div className="grid min-h-0 grid-rows-[1fr_auto] gap-[clamp(16px,2.4vh,28px)]">
          <div className="flex min-h-0 flex-col justify-center gap-[clamp(12px,2vh,22px)]" aria-live="polite">
            <h2 key={g.id} className="title animate-[fadeUp_.5s_ease-out]">{g.name}</h2>
            <p className="text-[clamp(17px,1.4vw,21px)] italic text-[var(--orange-deep)]">{g.role}</p>
            <ul className="grid gap-x-8 sm:grid-cols-2">
              {g.points.map((p) => (
                <li key={p} className="border-t border-[var(--line)] py-[clamp(10px,1.6vh,16px)] text-[clamp(15px,1.1vw,17px)] leading-snug">
                  {p}
                </li>
              ))}
            </ul>
            <div role="tablist" aria-label="Gurus" className="flex flex-wrap gap-2">
              {gurus.map((x, i) => (
                <button
                  key={x.id}
                  role="tab"
                  aria-selected={i === active}
                  onClick={() => setActive(i)}
                  className={`btn ${i === active ? "btn-solid" : "btn-ghost"}`}
                >
                  {x.name}
                </button>
              ))}
            </div>
          </div>

          <div data-reveal data-tilt="3" className="grid grid-cols-1 gap-[var(--gap)] rounded-[14px] bg-[var(--ivory)] p-[clamp(12px,1.6vw,18px)] sm:grid-cols-3">
            {faculty.map((f) => (
              <div key={f.name} className="flex items-center gap-3">
                <span className="relative h-[clamp(52px,7vh,64px)] w-[clamp(52px,7vh,64px)] shrink-0 overflow-hidden rounded-full">
                  <Image src={f.image} alt={f.name} fill sizes="64px" className="object-cover object-top" />
                </span>
                <span className="leading-tight">
                  <span className="block text-[17px] font-semibold">{f.name}</span>
                  <span className="block text-[14px] text-[var(--muted)]">{f.role}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
