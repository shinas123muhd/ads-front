"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface TimelineStep {
  number: string;
  title: string;
  description: string;
  alignLeftText?: boolean;
  /** Initial % coordinates matching WINDING_PATH (updated dynamically via getPointAtLength) */
  initialLeft: string;
  initialTop: string;
  /** Normalized progress (0..1) along WINDING_PATH where this badge sits */
  pathT: number;
}

const TIMELINE_STEPS: TimelineStep[] = [
  {
    number: "01",
    title: "Audit",
    description:
      "We read the whole account before changing anything. Where money is leaking, what the tracking actually says, what is worth keeping.",
    initialLeft: "33.5%",
    initialTop: "8.5%",
    pathT: 0.14,
  },
  {
    number: "02",
    title: "Build",
    description:
      "We read the whole account before changing anything. Where money is leaking, what the tracking actually says, what is worth keeping.",
    initialLeft: "46%",
    initialTop: "29.5%",
    pathT: 0.27,
  },
  {
    number: "03",
    title: "Plan",
    description:
      "We read the whole account before changing anything. Where money is leaking, what the tracking actually says, what is worth keeping.",
    alignLeftText: true,
    initialLeft: "64%",
    initialTop: "53.5%",
    pathT: 0.62,
  },
  {
    number: "04",
    title: "Get Results",
    description:
      "We read the whole account before changing anything. Where money is leaking, what the tracking actually says, what is worth keeping.",
    alignLeftText: true,
    initialLeft: "57.5%",
    initialTop: "79%",
    pathT: 0.8,
  },
];

// Smooth S-curve + loop path in 1000x1200 viewBox
const WINDING_PATH =
  "M -20 95 C 95 0, 235 15, 335 102 C 425 180, 465 270, 460 354 C 455 460, 345 555, 285 480 C 235 415, 310 315, 435 365 C 555 415, 650 515, 640 642 C 630 755, 540 835, 575 948 C 615 1075, 800 1075, 1030 965";

export function TimelineSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineWrapRef = useRef<HTMLDivElement>(null);
  const yellowPathRef = useRef<SVGPathElement>(null);

  useGSAP(
    () => {
      const path = yellowPathRef.current;
      const timelineEl = timelineWrapRef.current;
      if (!path || !timelineEl) return;

      const length = path.getTotalLength();

      // Lock every step anchor to the exact (x%, y%) point on the SVG path
      const anchorEls = gsap.utils.toArray<HTMLElement>(
        ".timeline-step-anchor"
      );
      anchorEls.forEach((anchor, idx) => {
        const t = TIMELINE_STEPS[idx]?.pathT ?? 0;
        const pt = path.getPointAtLength(length * t);
        anchor.style.left = `${(pt.x / 1000) * 100}%`;
        anchor.style.top = `${(pt.y / 1200) * 100}%`;
      });

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const revealEls = gsap.utils.toArray<HTMLElement>(
          ".timeline-step-reveal"
        );
        const revealedState = revealEls.map(() => false);

        // Start all steps hidden until the yellow path reaches them
        gsap.set(revealEls, { opacity: 0, y: 12, scale: 0.9 });

        gsap.set(path, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });

        const pathState = { progress: 0 };

        gsap.to(pathState, {
          progress: 1,
          ease: "none",
          onUpdate: () => {
            const p = pathState.progress;
            gsap.set(path, { strokeDashoffset: length * (1 - p) });

            revealEls.forEach((el, idx) => {
              const threshold = TIMELINE_STEPS[idx]?.pathT ?? 0;
              const shouldShow = p >= threshold - 0.015;

              if (shouldShow && !revealedState[idx]) {
                revealedState[idx] = true;
                gsap.to(el, {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  duration: 0.45,
                  ease: "power2.out",
                  overwrite: "auto",
                });
              } else if (!shouldShow && revealedState[idx]) {
                revealedState[idx] = false;
                gsap.to(el, {
                  opacity: 0,
                  y: 12,
                  scale: 0.9,
                  duration: 0.3,
                  ease: "power2.in",
                  overwrite: "auto",
                });
              }
            });
          },
          scrollTrigger: {
            trigger: timelineEl,
            start: "top 30%",
            end: "bottom 105%",
            scrub: 1.2,
            invalidateOnRefresh: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#ECECE9] pt-16 pb-20 text-[#111111] sm:pt-24 sm:pb-28 md:pt-28"
    >
      {/* Top Heading Row */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-col justify-between gap-6 px-5 pb-16 sm:flex-row sm:items-start sm:px-10 sm:pb-24 md:px-14 md:pb-28">
        <h2 className="font-['Awesome_Serif',var(--font-serif),Georgia,serif] text-[clamp(2.35rem,4.8vw,4.35rem)] font-medium leading-[0.95] tracking-[-0.03em] text-[#111111]">
          <span className="block">Four steps, then</span>
          <span className="block">steady growth</span>
        </h2>

        <p className="max-w-[205px] font-['AktivGrotesk-Regular','Aktiv_Grotesk',var(--font-sans),sans-serif] text-xs font-normal leading-relaxed text-[#111111]/70 sm:pt-2 sm:text-right sm:text-[13px]">
          We rebuilt the account around the searches that actually convert.
        </p>
      </div>

      {/* Timeline Canvas (path + strips + 4 steps) */}
      <div
        ref={timelineWrapRef}
        className="relative w-full md:min-h-[165svh]"
      >
        {/* Right Strip Image */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-[8%] z-10 h-[220px] w-[140px] sm:h-[300px] sm:w-[190px] md:h-[380px] md:w-[240px]"
        >
          <Image
            src="/rightstrip.png"
            alt=""
            fill
            sizes="240px"
            className="object-contain object-right mix-blend-multiply"
          />
        </div>

        {/* Left Strip Image */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[6%] left-0 z-10 h-[240px] w-[130px] sm:h-[320px] sm:w-[180px] md:h-[400px] md:w-[220px]"
        >
          <Image
            src="/left strip.png"
            alt=""
            fill
            sizes="220px"
            className="object-contain object-left mix-blend-multiply"
          />
        </div>

        {/* Winding Scroll-Filled Path SVG */}
        <svg
          viewBox="0 0 1000 1200"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        >
          {/* Base muted gray track */}
          <path
            d={WINDING_PATH}
            fill="none"
            stroke="#D7D7D2"
            strokeWidth="22"
            strokeLinecap="round"
          />
          {/* ScrollTrigger yellow fill */}
          <path
            ref={yellowPathRef}
            d={WINDING_PATH}
            fill="none"
            stroke="#F7C600"
            strokeWidth="22"
            strokeLinecap="round"
          />
        </svg>

        {/* 4 Steps (Badges mathematically centered on path on md+, stacked on mobile) */}
        <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-5 sm:px-10 md:block md:h-[165svh] md:max-w-none md:px-0">
          {TIMELINE_STEPS.map((step) => (
            <div
              key={step.number}
              style={{ left: step.initialLeft, top: step.initialTop }}
              className="timeline-step-anchor relative md:absolute"
            >
              <div className="timeline-step-reveal flex items-start gap-4 md:block">
                {/* Dark Circular Step Badge (centered directly on anchor point on md+) */}
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#181303] font-['AktivGrotesk-Regular','Aktiv_Grotesk',var(--font-sans),sans-serif] text-base font-normal text-[#F7C600] shadow-md sm:h-12 sm:w-12 sm:text-lg md:absolute md:left-0 md:top-0 md:-translate-x-1/2 md:-translate-y-1/2">
                  {step.number}
                </div>

                {/* Step Copy (right of badge for 01/02, left of badge for 03/04) */}
                <div
                  className={`w-full max-w-[235px] sm:max-w-[250px] md:absolute md:-top-5 md:w-[250px] ${
                    step.alignLeftText
                      ? "md:right-10 md:text-right"
                      : "md:left-10 md:text-left"
                  }`}
                >
                  <h3 className="font-['Awesome_Serif',var(--font-serif),Georgia,serif] text-2xl font-medium leading-none tracking-[-0.025em] text-[#111111] sm:text-[2.1rem]">
                    {step.title}
                  </h3>
                  <p className="mt-2 font-['AktivGrotesk-Regular','Aktiv_Grotesk',var(--font-sans),sans-serif] text-xs font-normal leading-[1.4] text-[#111111]/75 sm:text-[12.5px]">
                    {step.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
