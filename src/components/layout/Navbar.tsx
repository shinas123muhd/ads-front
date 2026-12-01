"use client";

import { useState } from "react";
import { Calendar, Menu, X } from "lucide-react";
import { NAV_ITEMS } from "@/constants/hero";

interface NavbarProps {
  onBookCall: () => void;
}

export function Navbar({ onBookCall }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState(
    () => NAV_ITEMS.find((item) => item.isActive)?.href ?? NAV_ITEMS[0].href
  );

  return (
    <header className="absolute inset-x-0 top-0 z-40 w-full">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-5 sm:px-10 md:px-14"
      >
        {/* Brand Logo */}
        <a
          href="#"
          className="group inline-flex items-center gap-2.5 focus:outline-none"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-full transition-transform duration-300 group-hover:rotate-45"
          >
            <svg
              viewBox="0 0 36 36"
              fill="none"
              className="h-7 w-7 text-[#F7C600]"
            >
              <path
                d="M18 2.5C20.4 2.5 22.3 5.7 21.8 9.2C24.8 7.3 28.4 7.7 29.9 9.8C31.4 11.9 30.2 15.3 27.3 17.1C30.7 17.9 33.1 20.6 32.5 23.1C31.9 25.6 28.4 26.8 25.2 25.5C26.4 28.8 25.2 32.3 22.7 33.1C20.2 33.9 17.5 31.6 16.5 28.2C14.7 31.2 11.4 32.4 9.2 30.9C7 29.4 6.7 25.7 8.6 22.7C5.2 23.2 2 21.3 2 18.8C2 16.3 5.2 14.4 8.6 14.9C6.7 11.9 7 8.2 9.2 6.7C11.4 5.2 14.7 6.4 16.5 9.4C17.5 6 20.2 2.5 18 2.5Z"
                fill="currentColor"
              />
              <circle cx="18" cy="18" r="4.5" fill="#ECECE9" />
            </svg>
          </span>
          <span className="text-[22px] font-extrabold tracking-tight text-[#111111]">
            Wikala
            <sup className="ml-0.5 text-[11px] font-bold text-[#111111]/80">
              ®
            </sup>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <ul className="hidden items-center gap-9 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveHref(item.href);
                    const targetId = item.href.replace(/^#/, "");
                    document
                      .getElementById(targetId)
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className={`group relative inline-flex items-center text-[14px] font-medium tracking-tight transition-colors duration-200 ${
                    isActive
                      ? "text-[#111111]"
                      : "text-[#111111]/75 hover:text-[#111111]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-3 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-[#111111] transition-all duration-300 ${
                      isActive ? "scale-100 opacity-100" : "scale-0 opacity-0"
                    }`}
                  />
                  <span className="relative">
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute -bottom-1 left-0 h-[2px] w-full origin-left rounded-full bg-[#F7C600] transition-transform duration-300 ease-out ${
                        isActive
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right CTA + Mobile Trigger */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBookCall}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#F7C600] px-5 py-2.5 text-[13px] font-bold tracking-tight text-[#111111] shadow-[0_2px_10px_rgba(247,198,0,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#eab800] active:translate-y-0"
          >
            <span>Book a call</span>
            <Calendar className="h-3.5 w-3.5 stroke-[2.25]" />
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-white/60 text-[#111111] backdrop-blur-sm transition-colors hover:bg-white md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="mx-5 rounded-2xl border border-black/10 bg-white/90 p-5 shadow-lg backdrop-blur-md md:hidden">
          <ul className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveHref(item.href);
                      setMobileOpen(false);
                    }}
                    className="flex items-center gap-2 py-1.5 text-base font-semibold text-[#111111]"
                  >
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#F7C600]" />
                    )}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
