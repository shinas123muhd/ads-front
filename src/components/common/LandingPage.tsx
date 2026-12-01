"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/common/HeroSection";
import { CubeShowcaseSection } from "@/components/common/CubeShowcaseSection";
import { TimelineSection } from "@/components/common/TimelineSection";
import { ContactSection } from "@/components/common/ContactSection";
import { BookCallModal } from "@/components/forms/BookCallModal";
import { IntroPreloader } from "@/components/common/IntroPreloader";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function LandingPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const [introDone, setIntroDone] = useState(false);

  const pageRef = useRef<HTMLDivElement>(null);
  const flyingBustRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!isRevealed) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const heroBust =
          pageRef.current?.querySelector<HTMLElement>("[data-hero-bust]");
        const yellowCard = pageRef.current?.querySelector<HTMLElement>(
          "[data-yellow-card='true']"
        );
        const targetBust = pageRef.current?.querySelector<HTMLElement>(
          "[data-yellow-card-bust='true']"
        );
        const flyingBust = flyingBustRef.current;

        if (!heroBust || !yellowCard || !targetBust || !flyingBust) return;

        // Keep yellow card's bust hidden and yellow card offset below until they intersect
        gsap.set(targetBust, { opacity: 0 });
        gsap.set(flyingBust, { opacity: 0 });
        gsap.set(yellowCard, { y: 260, opacity: 0 });

        const st = ScrollTrigger.create({
          trigger: "#hero-section",
          start: "top top",
          endTrigger: "#case-studies",
          end: "top top",
          scrub: true,
          refreshPriority: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;

            if (p <= 0.005) {
              gsap.set(heroBust, { opacity: 1 });
              gsap.set(targetBust, { opacity: 0 });
              gsap.set(flyingBust, { opacity: 0 });
              gsap.set(yellowCard, { y: 260, opacity: 0 });
              return;
            }

            if (p >= 0.995) {
              gsap.set(heroBust, { opacity: 0 });
              gsap.set(targetBust, { opacity: 1 });
              gsap.set(flyingBust, { opacity: 0 });
              gsap.set(yellowCard, { y: 0, opacity: 1 });
              return;
            }

            // Yellow card rises from the downside to meet the descending hero bust
            const cardRiseY = gsap.utils.interpolate(260, 0, p);
            const cardOpacity = gsap.utils.clamp(0, 1, p * 1.35);
            gsap.set(yellowCard, { y: cardRiseY, opacity: cardOpacity });

            const fromRect = heroBust.getBoundingClientRect();
            const toRect = targetBust.getBoundingClientRect();

            const fromCenterX = fromRect.left + fromRect.width / 2;
            const toCenterX = toRect.left + toRect.width / 2;

            const x = gsap.utils.interpolate(fromCenterX, toCenterX, p);
            const y = gsap.utils.interpolate(fromRect.bottom, toRect.bottom, p);
            const width = gsap.utils.interpolate(
              fromRect.width,
              toRect.width,
              p
            );
            const height = gsap.utils.interpolate(
              fromRect.height,
              toRect.height,
              p
            );

            gsap.set(heroBust, { opacity: 0 });
            gsap.set(targetBust, { opacity: 0 });
            gsap.set(flyingBust, {
              opacity: 1,
              x,
              y,
              xPercent: -50,
              yPercent: -100,
              width,
              height,
              rotateY: 0,
            });
          },
          onLeave: () => {
            gsap.set(heroBust, { opacity: 0 });
            gsap.set(targetBust, { opacity: 1 });
            gsap.set(flyingBust, { opacity: 0 });
            gsap.set(yellowCard, { y: 0, opacity: 1 });
          },
          onLeaveBack: () => {
            gsap.set(heroBust, { opacity: 1 });
            gsap.set(targetBust, { opacity: 0 });
            gsap.set(flyingBust, { opacity: 0 });
            gsap.set(yellowCard, { y: 260, opacity: 0 });
          },
        });

        requestAnimationFrame(() => {
          ScrollTrigger.sort();
          ScrollTrigger.refresh();
        });

        return () => {
          st.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: pageRef, dependencies: [isRevealed] }
  );

  return (
    <div
      ref={pageRef}
      className="flex min-h-svh w-full flex-col overflow-x-clip bg-[#ECECE9]"
    >
      {!introDone && (
        <IntroPreloader
          onRevealStart={() => setIsRevealed(true)}
          onComplete={() => setIntroDone(true)}
        />
      )}

      {/* Floating Scroll-Bridge Hero Image (drags & pastes onto the Yellow Card) */}
      <div
        ref={flyingBustRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-30 h-svh w-full opacity-0 will-change-transform"
      >
        <Image
          src="/HeroImage.png"
          alt=""
          fill
          sizes="100vw"
          className="object-contain object-bottom drop-shadow-[0_24px_45px_rgba(0,0,0,0.16)]"
        />
      </div>

      <Navbar onBookCall={() => setIsModalOpen(true)} />
      <main className="relative flex flex-col">
        <HeroSection isRevealed={isRevealed} />
        <CubeShowcaseSection />
        <TimelineSection />
        <ContactSection />
      </main>
      <Footer onBookCall={() => setIsModalOpen(true)} />
      <BookCallModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
