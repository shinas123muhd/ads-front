"use client";

import Image from "next/image";

interface FooterProps {
  onBookCall: () => void;
}

const COMPANY_LINKS = [
  { label: "Our expertise", href: "#case-studies" },
  { label: "Pricing", href: "#process" },
  { label: "Blog", href: "#process" },
  { label: "Contact us", href: "#contact", isContact: true },
];

const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "X", href: "https://x.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
];

export function Footer({ onBookCall }: FooterProps) {
  return (
    <footer className="relative w-full overflow-hidden bg-[#120e01] text-[#F5F2EA]">
      {/* Subtle watermark emblem on far right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-1/3 z-0 h-56 w-56 opacity-[0.04]"
      >
        <Image
          src="/yellowlogo.png"
          alt=""
          fill
          sizes="224px"
          className="object-contain"
        />
      </div>

      {/* Top Content Area */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-col justify-between gap-12 px-5 pt-16 pb-6 sm:px-10 sm:pt-20 sm:pb-8 md:flex-row md:px-14 md:pt-24 md:pb-8">
        {/* Left: Editorial Headline + Book a call CTA */}
        <div className="max-w-xl">
          <h2 className="font-['Awesome_Serif',var(--font-serif),Georgia,serif] text-[clamp(2.2rem,4.5vw,3.85rem)] font-medium leading-[0.98] tracking-[-0.03em] text-[#F5F2EA]">
            <span className="block">Let see if this makes</span>
            <span className="block">sense for your business.</span>
          </h2>

          <button
            type="button"
            onClick={onBookCall}
            className="mt-7 inline-flex cursor-pointer items-center justify-center rounded-full bg-[#F7C600] px-7 py-3 font-['AktivGrotesk-Regular','Aktiv_Grotesk',var(--font-sans),sans-serif] text-xs font-bold tracking-tight text-[#111111] shadow-[0_4px_16px_rgba(247,198,0,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#eab800]"
          >
            Book a call
          </button>
        </div>

        {/* Right: Company + Social Columns + Follow Us Icons */}
        <div className="flex flex-col gap-10 font-['AktivGrotesk-Regular','Aktiv_Grotesk',var(--font-sans),sans-serif] md:min-w-[340px]">
          <div className="grid grid-cols-2 gap-10 sm:gap-16">
            {/* COMPANY */}
            <div>
              <h3 className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#F5F2EA]/50">
                COMPANY
              </h3>
              <ul className="mt-3.5 space-y-2.5 text-[13px] text-[#F5F2EA]/90">
                {COMPANY_LINKS.map((item) => (
                  <li key={item.label}>
                    {item.isContact ? (
                      <button
                        type="button"
                        onClick={onBookCall}
                        className="cursor-pointer transition-colors hover:text-[#F7C600]"
                      >
                        {item.label}
                      </button>
                    ) : (
                      <a
                        href={item.href}
                        className="transition-colors hover:text-[#F7C600]"
                      >
                        {item.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* SOCIAL */}
            <div>
              <h3 className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#F5F2EA]/50">
                SOCIAL
              </h3>
              <ul className="mt-3.5 space-y-2.5 text-[13px] text-[#F5F2EA]/90">
                {SOCIAL_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-[#F7C600]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* FOLLOW US ON SOCIALS */}
          <div>
            <h3 className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#F5F2EA]/50">
              FOLLOW US ON SOCIALS
            </h3>
            <div className="mt-3.5 flex items-center gap-3">
              {/* Facebook */}
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-[#F5F2EA] transition-colors hover:bg-[#F7C600] hover:text-[#111111]"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                  <path d="M13.5 22v-8.2h2.7l.4-3.2h-3.1V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.4v3.2h2.7V22h3.4Z" />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-[#F5F2EA] transition-colors hover:bg-[#F7C600] hover:text-[#111111]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="h-4 w-4"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>

              {/* YouTube */}
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-[#F5F2EA] transition-colors hover:bg-[#F7C600] hover:text-[#111111]"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                  <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5A2.7 2.7 0 0 0 2.4 7.2C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8ZM10 15V9l5.2 3-5.2 3Z" />
                </svg>
              </a>

              {/* X */}
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-[#F5F2EA] transition-colors hover:bg-[#F7C600] hover:text-[#111111]"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Crisscrossing Advertisement Tape Visual (full uncropped /FooterImage.png) */}
      <div className="relative z-10 w-full">
        <Image
          src="/FooterImage.png"
          alt="Wikala advertisement tape footer artwork"
          width={1920}
          height={600}
          sizes="100vw"
          className="block h-auto w-full"
        />
      </div>
    </footer>
  );
}
