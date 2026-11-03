"use client";

import Image from "next/image";
import { useState } from "react";
import Kinetic from "./Kinetic";
import { programmes } from "@/lib/content";

export default function ArtReach() {
  const [active, setActive] = useState(0);
  const p = programmes[active];

  return (
    <section id="art-reach" className="frame">
      <div className="wrap grid gap-[clamp(20px,3vw,48px)] lg:grid-cols-[0.8fr_1.6fr]">
        <div className="flex min-h-0 flex-col justify-center gap-[clamp(14px,2.4vh,26px)]">
          <Kinetic lines={["Art", <em key="r">Reach</em>]} />
          <p data-reveal className="lead">Taking dance to towns, schools and communities across India.</p>
          <div role="tablist" aria-label="Art Reach programmes" data-reveal className="flex flex-col">
            {programmes.map((x, i) => (
              <button
                key={x.id}
                role="tab"
                aria-selected={i === active}
                onClick={() => setActive(i)}
                className={`group flex items-center justify-between border-t border-[var(--line)] py-[clamp(10px,1.8vh,16px)] text-left text-[clamp(20px,1.8vw,26px)] transition-colors last:border-b ${
                  i === active ? "text-[var(--navy)]" : "text-[var(--navy)]/45 hover:text-[var(--navy)]"
                }`}
              >
                {x.name}
                <span
                  aria-hidden
                  className={`h-2.5 w-2.5 rounded-full bg-[var(--orange)] transition-transform duration-300 ${i === active ? "scale-100" : "scale-0 group-hover:scale-75"}`}
                />
              </button>
            ))}
          </div>
        </div>

        <div role="tabpanel" className="grid min-h-0 grid-rows-[1fr_auto] gap-[var(--gap)]">
          <div key={p.id} className="grid min-h-[260px] animate-[fadeUp_.5s_ease-out] gap-[var(--gap)] md:min-h-0" style={{ gridTemplateColumns: `repeat(${p.images.length}, 1fr)` }}>
            {p.images.map((img) => (
              <div key={img.src} data-tilt="5" className={`media ${img.fit === "contain" ? "border border-[var(--line)] bg-[var(--ivory)]" : ""}`}>
                <Image
                  src={img.src}
                  alt={p.name}
                  fill
                  sizes="(min-width:1024px) 70vw, 100vw"
                  className={img.fit === "contain" ? "object-contain p-[6%]" : "object-cover"}
                />
              </div>
            ))}
          </div>
          <div key={`${p.id}-t`} data-tilt="3" className="grid animate-[fadeUp_.5s_ease-out] gap-x-8 gap-y-3 rounded-[14px] bg-[var(--ivory)] p-[clamp(18px,2vw,30px)] md:grid-cols-[0.8fr_1.2fr_1.2fr]">
            <h3 className="text-[clamp(26px,2.4vw,36px)]">{p.name}</h3>
            {p.lines.map((l) => (
              <p key={l} className="text-[clamp(15px,1.1vw,17px)] leading-relaxed text-[var(--muted)]">{l}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
