"use client";

import SlotMachine from "@/components/SlotMachine";
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen min-h-dvh flex flex-col items-center justify-center p-4 md:p-8">
      {/* Header */}
      <div className="text-center mb-6 md:mb-8">
        {/* Custom Logo Image */}
        <div className="mb-2">
          <Image
            src="/slot-assets/logo.png"
            alt="StuSpins"
            width={300}
            height={80}
            className="w-48 md:w-64 lg:w-80 h-auto mx-auto"
            priority
          />
        </div>
        <p className="text-vegas-gold/70 text-sm md:text-base tracking-widest uppercase">
          ...WE FINNA SPIN!
        </p>
      </div>

      {/* Slot Machine */}
      <SlotMachine />

      {/* Footer */}
      <div className="mt-6 md:mt-8 text-center">
        <a 
          href="https://roobet.com/?ref=stuspins"
          target="_blank"
          rel="noopener noreferrer"
          className="text-vegas-gold/70 text-sm md:text-base hover:text-vegas-gold transition-colors duration-200"
        >
          🎰 Roobet referral code 🎰
        </a>
      </div>
    </main>
  );
}
