import Image from "next/image";
import Kinetic from "./Kinetic";
import { disciplines } from "@/lib/content";

const works = [
  { title: "Traditional works", src: "/media/hoysala.webp", alt: "Kampni dancers in the production Hoysala", offset: "lg:mb-[6%]" },
  { title: "Contemporary works", src: "/media/ushas.webp", alt: "Kampni performing Ushas", offset: "lg:mt-[6%]" },
];

export default function Kampni() {
  return (
    <section id="kampni" className="frame bg-navy">
      <div className="wrap grid gap-[clamp(20px,2.6vw,40px)] lg:grid-cols-[0.95fr_1fr_1fr]">
        <div className="flex min-h-0 flex-col justify-center gap-[clamp(14px,2.4vh,26px)]">
          <Kinetic lines={["Natya STEM", <>Dance <em>Kampni</em></>]} />
          <p data-reveal className="text-[clamp(16px,1.2vw,18px)] leading-relaxed text-white/80">
            The institute&apos;s performing company debuted in 1964 with productions choreographed by Dr Maya Rao. Its contemporary wing, the STEM Dance Kampni, was founded by Madhu Nataraj in 1995, and has performed in over 36 countries.
          </p>
          <div data-reveal className="flex flex-wrap gap-2">
            {disciplines.map((d) => (
              <span key={d} className="chip border-white/25 text-white/90">{d}</span>
            ))}
          </div>
          <div data-reveal>
            <a href="https://stemdancekampni.in/our-work/" target="_blank" rel="noopener noreferrer" className="btn btn-light">
              See the company&apos;s work <span className="arrow" aria-hidden>→</span>
            </a>
          </div>
        </div>

        {works.map((w) => (
          <figure data-reveal key={w.title} className={`grid min-h-[360px] grid-rows-[1fr_auto] gap-3 lg:min-h-0 ${w.offset}`}>
            <div data-tilt="6" className="media bg-[var(--navy-soft)]">
              <Image src={w.src} alt={w.alt} fill sizes="(min-width:1024px) 75vw, 150vw" className="object-cover" />
            </div>
            <figcaption>
              <h3 className="text-[clamp(22px,1.9vw,28px)]">{w.title}</h3>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
