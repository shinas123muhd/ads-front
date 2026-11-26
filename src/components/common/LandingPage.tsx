"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { HeroSection } from "@/components/common/HeroSection";
import { BookCallModal } from "@/components/forms/BookCallModal";
import { IntroPreloader } from "@/components/common/IntroPreloader";

export function LandingPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const [introDone, setIntroDone] = useState(false);

  return (
    <div className="flex h-svh w-full flex-col overflow-hidden bg-[#ECECE9]">
      {!introDone && (
        <IntroPreloader
          onRevealStart={() => setIsRevealed(true)}
          onComplete={() => setIntroDone(true)}
        />
      )}
      <Navbar onBookCall={() => setIsModalOpen(true)} />
      <main className="relative flex min-h-0 flex-1 flex-col overflow-hidden">
        <HeroSection isRevealed={isRevealed} />
      </main>
      <BookCallModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
