"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { MovingAdCards } from "@/components/common/MovingAdCards";
import { RotatingStamp } from "@/components/common/RotatingStamp";

gsap.registerPlugin(useGSAP);

interface HeroSectionProps {
  isRevealed?: boolean;
}

export function HeroSection({ isRevealed = true }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!isRevealed) {
        gsap.set(".hero-bust-wrap", {
          scale: 0.42,
          y: 70,
          opacity: 0,
          transformOrigin: "50% 100%",
        });
        gsap.set(".hero-headline-line", { y: 36, opacity: 0 });
        gsap.set(".hero-meta-fade", { y: 16, opacity: 0 });
        return;
      }
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.to(".hero-bust-wrap", {
          scale: 1,
          y: 0,
          opacity: 1,
          duration: 0.85,
        })
          .to(
            ".hero-headline-line",
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              stagger: 0.1,
            },
            "-=0.65"
          )
          .to(
            ".hero-meta-fade",
            {
              y: 0,
              opacity: 1,
              duration: 0.55,
              stagger: 0.1,
            },
            "-=0.4"
          );
      });

      return () => mm.revert();
    },
    { scope: heroRef, dependencies: [isRevealed] }
  );

  return (
    <section
      id="hero-section"
      ref={heroRef}
      className="relative flex h-svh w-full flex-col justify-between overflow-hidden bg-[#ECECE9]"
    >
      {/* Moving Ad Creative Cards behind the Hero Image */}
      <MovingAdCards isRevealed={isRevealed} />

      {/* Top Row: Editorial Headline (left) + Rotating Stamp (right) */}
      <div className="pointer-events-none relative z-30 mx-auto flex w-full max-w-[1440px] items-start justify-between px-4 pt-20 sm:px-10 sm:pt-24 md:px-14 md:pt-28">
        <h1 className="w-full max-w-none font-serif text-[clamp(1.85rem,7.8vw,2.75rem)] font-medium leading-[1.02] tracking-[-0.03em] text-[#111111] sm:w-auto sm:max-w-[15ch] sm:text-[clamp(2rem,4.1vw,3.75rem)] sm:leading-[0.96]">
          <span className="hero-headline-line inline-block sm:block">
            Turn ads
          </span>{" "}
          <span className="hero-headline-line inline-block sm:block">
            into paying
          </span>{" "}
          <span className="hero-headline-line inline-block italic sm:block">
            customers.
          </span>
        </h1>

        <div className="hero-meta-fade hidden pt-2 sm:block md:pr-6">
          <RotatingStamp />
        </div>
      </div>

      {/* Center Foreground: Full-width & tall on mobile, spaced below navbar on desktop */}
      <div
        data-hero-bust
        className="hero-bust-wrap pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[66svh] w-full sm:top-16 sm:h-auto md:top-20"
      >
        <Image
          src="/HeroImage.png"
          alt="Sculptural bust wrapped in yellow advertisement tape"
          fill
          priority
          sizes="100vw"
          className="object-cover object-top drop-shadow-[0_24px_45px_rgba(0,0,0,0.16)] sm:object-contain sm:object-bottom"
        />
      </div>

      {/* Bottom Corners: Floating Pill CTA (left) + Founder Micro-copy (right) */}
      <div className="hero-meta-fade pointer-events-none absolute inset-x-0 bottom-0 z-30 mx-auto flex w-full max-w-[1440px] items-end justify-between px-5 pb-5 sm:px-10 sm:pb-7 md:px-14 md:pb-8">

      </div>
    </section>
  );
}
