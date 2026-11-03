import Image from "next/image";
import { contact, nav, social } from "@/lib/content";

const icons: Record<string, React.ReactNode> = {
  Instagram: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-5 w-5" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  ),
  YouTube: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden>
      <path d="M21.6 7.2a2.6 2.6 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.6 2.6 0 0 0 2.4 7.2 27 27 0 0 0 2 12a27 27 0 0 0 .4 4.8 2.6 2.6 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.8A27 27 0 0 0 22 12a27 27 0 0 0-.4-4.8ZM10 15V9l5.2 3L10 15Z" />
    </svg>
  ),
  Facebook: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden>
      <path d="M13.5 21v-8h2.7l.4-3.2h-3.1V7.8c0-.9.3-1.5 1.6-1.5h1.6V3.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.4H7.6V13h2.7v8h3.2Z" />
    </svg>
  ),
};

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap flex flex-col gap-6 py-8 md:py-9">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <a href="#home" aria-label="Back to top" className="shrink-0">
            <Image src="/media/logo-light.png" alt="NIKC, Natya Institute of Kathak and Choreography" width={1165} height={586} className="h-[64px] w-auto" />
          </a>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-2">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="text-[length:var(--nav-size)]">
                {n.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-5">
            <a href={`mailto:${contact.email}`} className="text-[length:var(--nav-size)]">
              {contact.email}
            </a>
            <span className="flex gap-2">
              {social.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="grid h-11 w-11 place-items-center rounded-full border border-white/25">
                  {icons[s.label]}
                </a>
              ))}
            </span>
          </div>
        </div>
        <p className="border-t border-white/15 pt-5 text-[14px] text-white/65">
          © {new Date().getFullYear()} Natya Institute of Kathak &amp; Choreography, Bengaluru
        </p>
      </div>
    </footer>
  );
}
