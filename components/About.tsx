import Image from "next/image";
import Kinetic from "./Kinetic";
import { timeline } from "@/lib/content";

export default function About() {
  return (
    <section id="about" className="frame bg-ivory">
      <div className="wrap grid gap-[clamp(20px,3vw,48px)] lg:grid-cols-[1.05fr_1fr]">
        <div className="grid min-h-[460px] grid-cols-[1.35fr_1fr] grid-rows-[1.2fr_1fr] gap-[var(--gap)] lg:min-h-0">
          <div data-reveal data-tilt="6" className="media row-span-2">
            <Image src="/media/history.webp" alt="Dr Maya Rao leading an early Kathak rehearsal" fill sizes="(min-width:1024px) 72vw, 100vw" className="object-cover object-[60%_50%]" />
          </div>
          <div data-reveal data-tilt="6" className="media">
            <Image src="/media/rehearsal.webp" alt="Three Kathak dancers in blue lehengas" fill sizes="(min-width:1024px) 46vw, 60vw" className="object-cover" />
          </div>
          <div data-reveal data-tilt="6" className="media">
            <Image src="/media/instruments.webp" alt="Tabla accompaniment during class" fill sizes="(min-width:1024px) 46vw, 60vw" className="object-cover" />
          </div>
        </div>

        <div className="flex min-h-0 flex-col justify-center gap-[clamp(16px,2.6vh,30px)]">
          <Kinetic lines={["About the", <em key="i">institute</em>]} />
          <p data-reveal className="lead">
            Preserving India&apos;s dance heritage, setting standards in dance education, and taking dance into public spaces.
          </p>
          <ol className="flex flex-col">
            {timeline.map((t) => (
              <li data-reveal key={t.year} className="grid grid-cols-[88px_1fr] gap-4 border-t border-[var(--line)] py-[clamp(10px,1.8vh,18px)] last:border-b">
                <span className="text-[clamp(24px,2.2vw,32px)] font-semibold leading-none text-[var(--orange-deep)]">{t.year}</span>
                <span className="text-[clamp(15px,1.1vw,17px)] leading-snug">{t.text}</span>
              </li>
            ))}
          </ol>
          <div data-reveal>
            <a href="#gurus" className="btn btn-ghost">
              Meet our gurus <span className="arrow" aria-hidden>→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
