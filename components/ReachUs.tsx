import Image from "next/image";
import Kinetic from "./Kinetic";
import { contact } from "@/lib/content";

export default function ReachUs() {
  return (
    <section id="reach-us" className="bg-ivory grid">
      <div className="wrap grid gap-[var(--gap)] md:grid-cols-2 lg:grid-cols-[0.9fr_1.1fr_1.2fr]">
        <div data-reveal data-tilt="6" className="media min-h-[280px] lg:min-h-0">
          <Image src="/media/vajra.webp" alt="Kampni dancer in red under blue stage light" fill sizes="(min-width:1024px) 62vw, 100vw" className="object-cover" />
        </div>

        <div className="flex min-h-0 flex-col justify-center gap-[clamp(10px,1.8vh,18px)] px-[clamp(0px,1vw,12px)]">
          <Kinetic lines={["Reach us"]} />
          <address data-reveal className="text-[17px] not-italic leading-snug">
            {contact.address.map((l) => (
              <span key={l} className="block">{l}</span>
            ))}
          </address>
          <div data-reveal className="flex flex-col text-[17px] leading-snug">
            {contact.phones.map((p) => (
              <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="w-fit hover:text-[var(--orange-deep)]">{p}</a>
            ))}
            <a href={`mailto:${contact.email}`} className="w-fit hover:text-[var(--orange-deep)]">{contact.email}</a>
          </div>
          <dl data-reveal className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-[15px] leading-snug">
            {contact.hours.map((h) => (
              <div key={h.day} className="contents">
                <dt className="font-semibold">{h.day}</dt>
                <dd className="text-[var(--muted)]">{h.time}</dd>
              </div>
            ))}
          </dl>
          <div data-reveal>
            <a href={`mailto:${contact.email}?subject=Admission%20enquiry`} className="btn btn-solid">
              Enquire about admission <span className="arrow" aria-hidden>→</span>
            </a>
          </div>
        </div>

        <div data-reveal className="media min-h-[300px] md:col-span-2 lg:col-span-1 lg:min-h-0">
          <iframe
            title="Natya Institute of Kathak and Choreography on Google Maps"
            src={contact.map}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full border-0"
          />
        </div>
      </div>
    </section>
  );
}
