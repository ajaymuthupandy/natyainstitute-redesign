import Image from "next/image";
import Kinetic from "./Kinetic";
import { courses } from "@/lib/content";

export default function Courses() {
  const [main, ...rest] = courses;

  return (
    <section id="courses" className="frame bg-ivory">
      <div className="wrap grid grid-rows-[auto_1fr] gap-[clamp(14px,2.4vh,26px)]">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <Kinetic lines={[<>Courses in <em>Kathak</em> and choreography</>]} />
          <p data-reveal className="lead lg:text-right">
            Certified training for the next generation of dancers and choreographers.
          </p>
        </div>

        <div className="grid min-h-0 gap-[var(--gap)] lg:grid-cols-[1.15fr_1fr_1fr] lg:grid-rows-2">
          <article data-reveal data-tilt="5" className="grid min-h-0 grid-rows-[minmax(220px,1fr)_auto] overflow-hidden rounded-[14px] bg-white lg:row-span-2">
            <div className="media rounded-none">
              <Image src={main.image} alt={main.name} fill sizes="(min-width:1024px) 36vw, 100vw" className="object-cover" style={{ objectPosition: main.position }} />
            </div>
            <div className="flex flex-col gap-3 p-[clamp(16px,1.8vw,26px)]">
              <h3 className="text-[clamp(24px,2.2vw,32px)]">{main.name}</h3>
              <p className="text-[clamp(15px,1.05vw,16px)] leading-snug text-[var(--muted)]">{main.text}</p>
              <div className="flex flex-wrap gap-2">
                {main.chips.map((c) => (
                  <span key={c} className="chip">{c}</span>
                ))}
              </div>
              <p className="text-[15px] italic text-[var(--orange-deep)]">{main.next}</p>
            </div>
          </article>

          {rest.map((c) => (
            <article data-reveal data-tilt="8" key={c.id} className="grid min-h-[200px] grid-cols-[0.8fr_1.2fr] overflow-hidden rounded-[14px] bg-white">
              <div className="media rounded-none">
                <Image src={c.image} alt={c.name} fill sizes="(min-width:1024px) 13vw, 40vw" className="object-cover" style={{ objectPosition: c.position }} />
              </div>
              <div className="flex min-h-0 flex-col justify-center gap-2 p-[clamp(12px,1.3vw,20px)]">
                <h3 className="text-[clamp(19px,1.55vw,23px)] leading-tight">{c.name}</h3>
                <p className="text-[clamp(14px,1vw,15px)] leading-snug text-[var(--muted)]">{c.text}</p>
                <ul className="flex flex-col gap-1">
                  {c.chips.map((x) => (
                    <li key={x} className="text-[14px] leading-snug text-[var(--navy)]">
                      <span className="mr-2 inline-block h-1.5 w-1.5 -translate-y-[2px] rounded-full bg-[var(--orange)]" aria-hidden />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}

          <article data-reveal data-tilt="8" className="flex min-h-[200px] flex-col justify-between gap-4 rounded-[14px] bg-[var(--orange)] p-[clamp(18px,2vw,28px)] text-[var(--navy)]">
            <h3 className="text-[clamp(28px,2.6vw,40px)]">Admissions open</h3>
            <p className="text-[clamp(15px,1.1vw,17px)] leading-snug">
              Diploma intake and regular Kathak batches for children and adults.
            </p>
            <div>
              <a href="#reach-us" className="btn btn-solid">
                Enroll today <span className="arrow" aria-hidden>→</span>
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
