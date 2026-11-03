import Image from "next/image";
import Kinetic from "./Kinetic";

export default function Hero() {
  return (
    <section id="home" className="hero frame">
      <div className="wrap grid gap-[var(--gap)] lg:grid-cols-[1.08fr_1fr]">
        <div className="grid min-h-0 grid-rows-[auto_auto_1fr] gap-[clamp(16px,2.4vh,28px)]">
          <Kinetic
            as="h1"
            className="hero-title text-[clamp(44px,min(6.2vw,10.4vh),108px)] font-semibold leading-[0.98] tracking-[-0.025em]"
            lines={["Natya Institute", <>of <em>Kathak</em> &amp;</>, "Choreography"]}
          />
          <div className="flex flex-col gap-[clamp(14px,2.2vh,24px)]">
            <p data-reveal className="text-[clamp(18px,1.6vw,24px)] italic text-[var(--muted)]">
              Dance is not a form of art alone. It is a way of life.
            </p>
            <div data-reveal className="flex flex-wrap gap-3">
              <a href="#courses" className="btn btn-solid">
                Explore courses <span className="arrow" aria-hidden>→</span>
              </a>
              <a href="#about" className="btn btn-ghost">
                About the institute
              </a>
            </div>
          </div>
          <div data-reveal className="grid min-h-[180px] grid-cols-[1.25fr_1fr] gap-[var(--gap)]">
            <div data-tilt="8" className="media">
              <Image src="/media/course-3.webp" alt="Kathak dancers in orange on stage" fill sizes="(min-width:1024px) 30vw, 55vw" className="object-cover object-[50%_40%]" />
            </div>
            <div data-tilt="8" className="media">
              <Image src="/media/kampni-1.webp" alt="Kathak dancer in a blue angrakha" fill sizes="(min-width:1024px) 22vw, 45vw" className="object-cover object-[50%_25%]" />
            </div>
          </div>
        </div>
        <div data-tilt="4" className="hero-main media min-h-[420px] lg:min-h-0">
          <Image
            src="/media/hero-dancer.webp"
            alt="Natya STEM Dance Kampni dancers mid-leap, black and white"
            fill
            priority
            sizes="(min-width:1024px) 60vw, 100vw"
            className="object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}
