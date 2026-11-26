"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Sparkles } from "lucide-react";

gsap.registerPlugin(useGSAP);

export function RotatingStamp() {
  const stampRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (!ringRef.current) return;
        gsap.to(ringRef.current, {
          rotation: 360,
          duration: 18,
          repeat: -1,
          ease: "none",
          transformOrigin: "50% 50%",
        });
      });

      return () => mm.revert();
    },
    { scope: stampRef }
  );

  return (
    <div
      ref={stampRef}
      aria-label="Always on — work designed for you"
      className="relative flex h-24 w-24 items-center justify-center select-none sm:h-28 sm:w-28"
    >
      <svg
        ref={ringRef}
        viewBox="0 0 120 120"
        className="h-full w-full text-[#111111]/75"
      >
        <defs>
          <path
            id="wikala-stamp-circle"
            d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
          />
        </defs>
        <text className="fill-current text-[9.5px] font-semibold uppercase tracking-[0.22em]">
          <textPath href="#wikala-stamp-circle" startOffset="0%">
            ALWAYS ON • WORK DESIGNED FOR YOU •
          </textPath>
        </text>
      </svg>

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#111111]/5 text-[#111111]">
          <Sparkles className="h-4 w-4 stroke-[2]" />
        </div>
      </div>
    </div>
  );
}
