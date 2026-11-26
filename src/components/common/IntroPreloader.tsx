"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

interface IntroPreloaderProps {
  onRevealStart: () => void;
  onComplete: () => void;
}

export function IntroPreloader({
  onRevealStart,
  onComplete,
}: IntroPreloaderProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        onRevealStart();
        onComplete();
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline();

        // 1. Center brand text enters
        tl.from(".preloader-logo", {
          scale: 0.85,
          opacity: 0,
          y: 16,
          duration: 0.65,
          ease: "power3.out",
        })
          // Brief hold
          .to({}, { duration: 0.45 })
          // 2. Fade text slightly as the curved curtain begins rising
          .to(".preloader-logo", {
            y: -30,
            opacity: 0,
            duration: 0.4,
            ease: "power2.in",
          })
          // 3. Dark brown panel curves into a deep circular arc and rises upward
          .to(
            panelRef.current,
            {
              borderBottomLeftRadius: "50% 55%",
              borderBottomRightRadius: "50% 55%",
              scaleX: 1.14,
              duration: 0.4,
              ease: "power2.in",
            },
            "-=0.3"
          )
          .to(
            panelRef.current,
            {
              yPercent: -115,
              duration: 0.85,
              ease: "power3.inOut",
              onComplete: () => {
                onRevealStart();
                onComplete();
              },
            },
            "-=0.2"
          );
      });

      return () => mm.revert();
    },
    { scope: overlayRef }
  );

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      <div
        ref={panelRef}
        className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#181303] shadow-[0_25px_60px_rgba(0,0,0,0.45)]"
      >
        {/* Center Wikala® Brand Text */}
        <div className="preloader-logo select-none">
          <span className="font-serif text-4xl font-semibold tracking-tight text-[#EAE6DC] sm:text-5xl">
            Wikala
            <sup className="ml-0.5 font-sans text-base font-bold text-[#EAE6DC]/80">
              ®
            </sup>
          </span>
        </div>
      </div>
    </div>
  );
}
