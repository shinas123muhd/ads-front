"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Flame, TrendingUp, Zap } from "lucide-react";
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
      <div
        className={`flex h-full w-full flex-col justify-between overflow-hidden rounded-xl p-3 shadow-[0_24px_40px_-10px_rgba(0,0,0,0.34)] ring-1 ring-black/15 transition-transform duration-300 group-hover:scale-[1.06] sm:rounded-2xl sm:p-3.5 ${card.bgClass} ${card.textClass}`}
      >
      {/* Top Row: Tag + Mini Icon */}
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-black/10 px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-widest backdrop-blur-xs">
          {card.tag}
        </span>
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-black/10">
          {card.variant === "sport" ? (
            <Flame className="h-3.5 w-3.5" />
          ) : card.variant === "gradient" ? (
            <TrendingUp className="h-3.5 w-3.5" />
          ) : card.variant === "bold-type" ? (
            <Zap className="h-3.5 w-3.5" />
          ) : (
            <ArrowUpRight className="h-3.5 w-3.5" />
          )}
        </span>
      </div>

      {/* Decorative Graphic Layer matching reference cards */}
      {card.variant === "editorial" && (
        <div className="pointer-events-none my-auto flex items-center justify-center">
          <div className="relative h-16 w-28 overflow-hidden rounded-lg border-2 border-[#111111]/15 bg-[#D49B1A]/50 shadow-inner">
            <div className="absolute inset-x-0 top-1/2 h-6 -translate-y-1/2 -rotate-3 bg-[#111111]/15" />
            <div className="flex h-full items-center justify-center font-serif text-lg font-bold italic tracking-tight text-[#111111]">
              ROAS ×3.8
            </div>
          </div>
        </div>
      )}

      {card.variant === "sport" && (
        <div className="pointer-events-none my-auto flex flex-col items-center justify-center">
          <div className="text-3xl font-black tracking-tighter uppercase leading-none sm:text-4xl">
            {card.title}
          </div>
          <div className="mt-2 h-11 w-11 rounded-full bg-gradient-to-tr from-[#1a0b07] via-[#7c2d12] to-[#fb923c] shadow-md ring-2 ring-white/25" />
        </div>
      )}

      {card.variant === "minimal" && (
        <div className="pointer-events-none my-auto flex items-center justify-center">
          <span className="font-serif text-3xl font-bold tracking-[0.18em] text-[#1C1917] sm:text-4xl">
            {card.title}
          </span>
        </div>
      )}

      {card.variant === "bold-type" && (
        <div className="pointer-events-none my-auto">
          <p className="whitespace-pre-line text-2xl font-black uppercase leading-[0.92] tracking-tighter sm:text-3xl">
            {card.title}
          </p>
        </div>
      )}

      {card.variant === "illustration" && (
        <div className="pointer-events-none my-auto flex items-center justify-center">
          <div className="relative flex h-20 w-28 items-center justify-center rounded-xl border border-[#F7C600]/30 bg-[#F7C600]/10">
            <span className="font-serif text-xl font-bold italic text-[#F7C600]">
              {card.title}
            </span>
          </div>
        </div>
      )}

      {card.variant === "gradient" && (
        <div className="pointer-events-none my-auto flex items-center justify-center">
          <span className="text-3xl font-black tracking-tight text-white drop-shadow-sm sm:text-4xl">
            {card.title}
          </span>
        </div>
      )}

      {/* Bottom Caption */}
      <div className="flex items-center justify-between border-t border-current/15 pt-2">
        <span className="text-[11px] font-bold tracking-tight opacity-90">
          {card.subtitle}
        </span>
        <span className="text-[10px] font-semibold uppercase tracking-wider opacity-70">
          Case
        </span>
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
