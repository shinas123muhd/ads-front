"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { CUBE_CARDS } from "@/constants/cubeCards";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function CubeShowcaseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const marqueeWrapRef = useRef<HTMLDivElement>(null);
  const crowdLayerRef = useRef<HTMLDivElement>(null);
  const crowdVisualRef = useRef<HTMLDivElement>(null);
  const crowdVideoRef = useRef<HTMLVideoElement>(null);
  const crowdTextRef = useRef<HTMLDivElement>(null);
  const centerLogoRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // 1. Background editorial serif marquee
        if (marqueeRef.current) {
          gsap.to(marqueeRef.current, {
            xPercent: -50,
            duration: 24,
            ease: "none",
            repeat: -1,
          });
        }

        const cardEls = gsap.utils.toArray<HTMLElement>(".cube-arc-card");
        const blackCardTextEls =
          pinRef.current?.querySelectorAll<HTMLElement>(".black-card-text");
        const blackCardLogo =
          pinRef.current?.querySelector<HTMLElement>(".black-card-logo");
        if (!cardEls.length || !pinRef.current) return;

        const updateCardPositions = (p: number) => {
          const isMobile = window.innerWidth < 640;
          const radiusX = isMobile ? 215 : 355;
          const radiusZ = isMobile ? 170 : 260;

          cardEls.forEach((el, i) => {
            let offset = i - p;
            while (offset > 2) offset -= 4;
            while (offset < -2) offset += 4;

            const angleRad = offset * (Math.PI / 2);
            const cosA = Math.cos(angleRad);
            const sinA = Math.sin(angleRad);

            // Smooth rounded 3D circular orbit; index 2 (Black) sits behind Yellow at p=0
            const x = sinA * radiusX;
            const z = (cosA - 1) * radiusZ;
            const rotateY = -sinA * 50;
            const scale = 0.72 + ((cosA + 1) / 2) * 0.28;
            const zIndex = Math.round(100 + cosA * 50);

            gsap.set(el, {
              x,
              z,
              rotateY,
              scale,
              opacity: 1,
              zIndex,
              transformPerspective: 1200,
              transformStyle: "preserve-3d",
            });
          });
        };

        const scrollState = { progress: 0 };
        updateCardPositions(scrollState.progress);

        // 2. Pin inner wrapper (not outer <section>) so React DOM stays intact
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: pinRef.current,
            start: "top top",
            end: "+=520%",
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // Rotate smoothly along the 3D circle from Yellow (0) -> Orange (1) -> Black (2)
        tl.to(scrollState, {
          progress: 2,
          duration: 2.2,
          ease: "power1.inOut",
          onUpdate: () => updateCardPositions(scrollState.progress),
        });

        // Brief beat on the centered black card before zooming in
        tl.to({}, { duration: 0.25 });

        // Fade out the other cards (Yellow=0, Orange=1, Red=3) & background marquee
        const otherCards = [cardEls[0], cardEls[1], cardEls[3]].filter(Boolean);
        tl.to(
          otherCards,
          {
            opacity: 0,
            duration: 0.4,
            ease: "power2.out",
          },
          "zoom"
        );

        if (marqueeWrapRef.current) {
          tl.to(
            marqueeWrapRef.current,
            {
              opacity: 0,
              duration: 0.4,
              ease: "power2.out",
            },
            "zoom"
          );
        }

        if (blackCardTextEls?.length) {
          tl.to(
            blackCardTextEls,
            {
              opacity: 0,
              duration: 0.4,
              ease: "power2.in",
            },
            "zoom"
          );
        }

        // Hand off the center logo to the stationary overlay BEFORE the "zoom" label,
        // starting at the exact pixel position of the card's logo so there is zero flicker,
        // then smoothly gliding to its final Crowd Page position during zoom.
        const blackCard = cardEls[2];
        if (blackCard && blackCardLogo && centerLogoRef.current) {
          const cardLogoCenterOffset =
            blackCardLogo.offsetTop +
            blackCardLogo.offsetHeight / 2 -
            blackCard.offsetHeight / 2;
          const startY =
            pinRef.current.offsetHeight / 2 +
            cardLogoCenterOffset -
            centerLogoRef.current.offsetTop;

          tl.set(blackCardLogo, { opacity: 0 })
            .set(centerLogoRef.current, { opacity: 1, y: startY })
            .add("zoom")
            .to(
              centerLogoRef.current,
              {
                y: 0,
                duration: 1.5,
                ease: "power2.inOut",
              },
              "zoom"
            );
        } else {
          tl.add("zoom");
        }

        // Zoom the Black card (index 2) background to fill the entire screen
        if (blackCard) {
          tl.set(blackCard, { zIndex: 200 }, "zoom").to(
            blackCard,
            {
              scale: 15,
              borderRadius: 0,
              duration: 1.5,
              ease: "power2.inOut",
            },
            "zoom"
          );
        }

        // 3. Reveal the #171300 Crowd Page: zoom out, then scrub crowd video smoothly with scroll
        if (crowdLayerRef.current && crowdVisualRef.current && crowdTextRef.current) {
          const videoEl = crowdVideoRef.current;
          const videoState = { progress: 0 };

          if (videoEl) {
            videoEl.pause();
            videoEl.currentTime = 0;
          }

          tl.set(
            crowdLayerRef.current,
            { opacity: 1, pointerEvents: "auto" },
            "crowdOut"
          )
            .fromTo(
              crowdVisualRef.current,
              { scale: 1.24, opacity: 0 },
              {
                scale: 1,
                opacity: 1,
                duration: 1.2,
                ease: "power2.out",
              },
              "crowdOut"
            )
            .fromTo(
              crowdTextRef.current,
              { y: 20, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.9,
                ease: "power2.out",
              },
              "crowdOut+=0.3"
            )
            // Scrub video currentTime strictly with scroll (forward & reverse)
            .to(
              videoState,
              {
                progress: 1,
                duration: 2.6,
                ease: "none",
                onUpdate: () => {
                  if (!videoEl) return;
                  if (!videoEl.paused) videoEl.pause();
                  const dur =
                    videoEl.duration && Number.isFinite(videoEl.duration)
                      ? videoEl.duration
                      : 0;
                  if (dur > 0) {
                    videoEl.currentTime = Math.min(
                      dur - 0.01,
                      Math.max(0, videoState.progress * dur)
                    );
                  }
                },
              },
              "crowdOut+=0.4"
            );
        }
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section id="case-studies" ref={sectionRef} className="relative w-full">
      <div
        ref={pinRef}
        className="relative flex h-svh w-full items-center justify-center overflow-hidden bg-[#ECECE9]"
      >
        {/* Background Running Serif Text Marquee */}
        <div
          ref={marqueeWrapRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 z-10 -translate-y-1/2 overflow-hidden select-none"
        >
          <div
            ref={marqueeRef}
            className="flex w-max whitespace-nowrap font-serif text-[clamp(2.75rem,6vw,5.25rem)] font-medium tracking-[-0.03em] text-[#111111]"
          >
            <span className="pr-10">
              High performance marketing at every stage • Real results built to
              scale •{" "}
            </span>
            <span className="pr-10">
              High performance marketing at every stage • Real results built to
              scale •{" "}
            </span>
          </div>
        </div>

        {/* Center 3D 4-Card Carousel (Scroll-Driven) */}
        <div
          className="relative z-20 flex h-[380px] w-full items-center justify-center select-none sm:h-[460px] md:h-[500px]"
          style={{ perspective: "1200px", transformStyle: "preserve-3d" }}
        >
          {CUBE_CARDS.map((card) => (
            <article
              key={card.id}
              data-yellow-card={card.id === "card-cac" ? "true" : undefined}
              className={`cube-arc-card absolute flex h-[340px] w-[240px] flex-col justify-between overflow-hidden rounded-2xl shadow-[0_28px_55px_-15px_rgba(0,0,0,0.38)] sm:h-[420px] sm:w-[310px] md:h-[460px] md:w-[340px] ${card.bgClass} ${card.textClass}`}
            >
              {card.isBlackCard ? (
                <div className="relative flex h-full w-full flex-col justify-between p-5 sm:p-6">
                  {/* Top Row: Wikala® (left) + Problem Solving (right) */}
                  <div className="black-card-text flex items-center justify-between text-xs font-medium tracking-tight">
                    <span className="font-serif text-sm font-semibold text-[#F5F2EA] sm:text-base">
                      {card.topLeftLabel}
                    </span>
                    <span className="text-[11px] text-[#F5F2EA]/65">
                      {card.topRightLabel}
                    </span>
                  </div>

                  {/* Center Logo (counter-scaled during zoom so it stays steady) */}
                  <div className="black-card-logo pointer-events-none relative mx-auto my-auto h-20 w-24 sm:h-24 sm:w-28">
                    <Image
                      src={card.imageSrc}
                      alt="Wikala emblem"
                      fill
                      sizes="112px"
                      className="object-contain"
                    />
                  </div>

                  {/* Bottom Left Editorial Heading */}
                  <h3 className="black-card-text whitespace-pre-line text-left font-serif text-2xl font-normal leading-[1.02] tracking-[-0.02em] text-[#F5F2EA] sm:text-[2rem]">
                    {card.bottomHeading}
                  </h3>
                </div>
              ) : (
                <div className="relative flex h-full w-full flex-col items-center pt-5 text-center sm:pt-7">
                  {/* Top Metric Copy */}
                  <div className="relative z-20 px-4">
                    <p className="text-[10px] font-medium tracking-tight opacity-85 sm:text-xs">
                      {card.eyebrow}
                    </p>
                    <div className="mt-1 font-serif text-3xl font-medium tracking-tight sm:text-4xl md:text-[2.65rem]">
                      {card.metric}
                    </div>
                  </div>

                  {/* Bust Image at Bottom of Card */}
                  <div
                    data-yellow-card-bust={
                      card.id === "card-cac" ? "true" : undefined
                    }
                    className="pointer-events-none relative mt-auto h-[76%] w-full"
                  >
                    <Image
                      src={card.imageSrc}
                      alt={`${card.eyebrow} visual`}
                      fill
                      sizes="(max-width: 640px) 240px, 340px"
                      className="object-contain object-bottom"
                    />
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>

        {/* Zoom-Out Crowd Page (#171300) */}
        <div
          ref={crowdLayerRef}
          className="pointer-events-none absolute inset-0 z-[210] flex flex-col justify-between overflow-hidden bg-[#171300] opacity-0"
        >
          {/* Top Copy Row */}
          <div
            ref={crowdTextRef}
            className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-col justify-between gap-6 px-5 pt-6 sm:flex-row sm:items-start sm:px-10 sm:pt-8 md:px-14 md:pt-10"
          >
            <h2 className="font-serif text-[clamp(2.25rem,4.8vw,4.25rem)] font-normal leading-[0.95] tracking-[-0.03em] text-[#F5F2EA]">
              <span className="block">Stand out from</span>
              <span className="block">the noise...</span>
            </h2>

            <div className="max-w-xs text-left text-xs leading-relaxed text-[#F5F2EA]/75 sm:pt-2 sm:text-right sm:text-[13px]">
              <p className="font-semibold text-[#F5F2EA]">
                Your agency every month:
              </p>
              <p className="mt-1.5 text-[#F5F2EA]/60">
                Dashboard nobody explains.
              </p>
              <p className="text-[#F5F2EA]/60">
                Report full of numbers that do not connect to revenue.
              </p>
            </div>
          </div>

          {/* Zoom-Out Visual: Crowd Image poster + Scroll-Scrubbed Video (soft top mask eliminates any seam) */}
          <div
            ref={crowdVisualRef}
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[82%] origin-bottom sm:h-[85%]"
            style={{
              maskImage:
                "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.65) 18%, black 38%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.65) 18%, black 38%)",
            }}
          >
            <video
              ref={crowdVideoRef}
              src="/crowdVideo.mp4"
              poster="/crowdImage.png"
              muted
              playsInline
              preload="auto"
              className="h-full w-full object-cover object-bottom"
            />
          </div>
        </div>

        {/* Stationary Centered Logo (stays at 1x scale from Black card into Crowd Page) */}
        <div
          ref={centerLogoRef}
          className="pointer-events-none absolute left-1/2 top-[23%] z-[220] h-20 w-24 -translate-x-1/2 -translate-y-1/2 opacity-0 "
        >
          <Image
            src="/yellowlogo.png"
            alt="Wikala emblem"
            fill
            sizes="112px"
            className="object-contain drop-shadow-[0_10px_24px_rgba(0,0,0,0.6)]"
          />
        </div>
      </div>
    </section>
  );
}
