"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { AD_CREATIVE_CARDS, type AdCreativeCard } from "@/constants/hero";

gsap.registerPlugin(useGSAP);

function AdCardTile({ card }: { card: AdCreativeCard }) {
  return (
    <div
      className="moving-ad-card group relative h-28 w-44 shrink-0 sm:h-32 sm:w-52 md:h-36 md:w-56"
      style={{
        transform: `perspective(550px) rotateX(16deg) rotateY(${card.rotation > 0 ? 28 : -28}deg) rotateZ(${card.rotation}deg) translateY(${card.offsetY}px)`,
        transformStyle: "preserve-3d",
      }}
    >
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl bg-[#181303] p-3 text-white shadow-[0_24px_40px_-10px_rgba(0,0,0,0.34)] ring-1 ring-black/15 transition-transform duration-300 group-hover:scale-[1.06] sm:rounded-2xl sm:p-3.5">
        {/* Full-bleed Gen-Z Service Image */}
        <Image
          src={card.imageSrc}
          alt={card.title}
          fill
          sizes="(max-width: 640px) 176px, 224px"
          className="object-cover"
        />

        {/* Subtle gradient scrim for crisp label legibility */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/35" />

        {/* Top Row: Service Tag + Arrow */}
        {/* <div className="relative z-10 flex items-center justify-between">
          <span className="rounded-full bg-black/50 px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-widest text-[#F7C600] backdrop-blur-xs">
            {card.tag}
          </span>
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-xs">
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div> */}

        {/* Bottom Caption */}
        <div className="relative z-10 flex items-end justify-between gap-2">
          <div>
            <p className="text-xs font-extrabold leading-tight tracking-tight text-white sm:text-sm">
              {card.title}
            </p>
            <p className="text-[10px] font-medium text-white/75">
              {card.subtitle}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function MovingAdCards({ isRevealed = true }: { isRevealed?: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useGSAP(
    () => {
      if (!isRevealed) {
        gsap.set(".moving-ad-card", { scale: 0, opacity: 0 });
        return;
      }
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (!trackRef.current) return;

        const cards = gsap.utils.toArray<HTMLElement>(".moving-ad-card");

        // Set initial 3D incline before scale-up so there is no pop when motion begins
        cards.forEach((card, index) => {
          const isEven = index % 2 === 0;
          gsap.set(card, {
            transformPerspective: 550,
            transformStyle: "preserve-3d",
            rotateY: isEven ? -28 : 28,
            rotateX: isEven ? 16 : -8,
            z: 0,
          });
        });

        const tl = gsap.timeline();

        // 1. All cards scale up together smoothly in sync with the hero image
        tl.to(cards, {
          scale: 1,
          opacity: 1,
          duration: 0.85,
          ease: "power3.out",
        })
          // 2. Start horizontal marquee + 3D incline float after scale-up finishes
          .call(() => {
            if (!trackRef.current) return;

            tweenRef.current = gsap.to(trackRef.current, {
              xPercent: -50,
              duration: 30,
              ease: "none",
              repeat: -1,
            });

            cards.forEach((card, index) => {
              const isEven = index % 2 === 0;
              gsap.to(card, {
                y: isEven ? -14 : 14,
                rotateY: isEven ? 28 : -28,
                rotateX: isEven ? -8 : 16,
                z: isEven ? 22 : -22,
                rotation: isEven ? "+=4" : "-=4",
                duration: 2.8 + (index % 3) * 0.5,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                delay: index * 0.2,
              });
            });
          });
      });

      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [isRevealed] }
  );

  const handleMouseEnter = () => {
    if (tweenRef.current) {
      gsap.to(tweenRef.current, { timeScale: 0.25, duration: 0.5 });
    }
  };

  const handleMouseLeave = () => {
    if (tweenRef.current) {
      gsap.to(tweenRef.current, { timeScale: 1, duration: 0.5 });
    }
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      aria-hidden="true"
      className="pointer-events-auto absolute -inset-x-8 top-[63%] z-10 -translate-y-1/2 overflow-hidden py-16 sm:top-[64%] md:top-[65%]"
      style={{ perspective: "650px", transformStyle: "preserve-3d" }}
    >
      {/* Soft edge fade masks so cards enter/exit smoothly */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-20 w-20 bg-gradient-to-r from-[#ECECE9] to-transparent sm:w-32" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-20 w-20 bg-gradient-to-l from-[#ECECE9] to-transparent sm:w-32" />

      <div
        ref={trackRef}
        className="flex w-max items-center gap-6 will-change-transform sm:gap-8 md:gap-9"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* First set */}
        <div className="flex items-center gap-5 sm:gap-6 md:gap-7">
          {AD_CREATIVE_CARDS.map((card) => (
            <AdCardTile key={`a-${card.id}`} card={card} />
          ))}
        </div>
        {/* Duplicate set for seamless loop */}
        <div className="flex items-center gap-5 sm:gap-6 md:gap-7">
          {AD_CREATIVE_CARDS.map((card) => (
            <AdCardTile key={`b-${card.id}`} card={card} />
          ))}
        </div>
      </div>
    </div>
  );
}
