"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import Reel from "./Reel";
import SpinButton from "./SpinButton";
import WinModal from "./WinModal";
import Confetti from "./Confetti";

// Symbol configuration - PNG paths
const SYMBOLS = [
  "/slot-assets/symbols/cherry.png",
  "/slot-assets/symbols/diamond.png",
  "/slot-assets/symbols/seven.png",
  "/slot-assets/symbols/bell.png",
  "/slot-assets/symbols/star.png",
  "/slot-assets/symbols/lemon.png",
  "/slot-assets/symbols/grape.png",
];
const WINNING_SYMBOL = "/slot-assets/symbols/seven.png"; // Always win with triple 7s

// Timing configuration
const SPIN_DURATION = 2000; // Base spin time in ms
const REEL_DELAY = 300; // Delay between each reel stopping
const WIN_DELAY = 1500; // Delay before showing win modal

export default function SlotMachine() {
  const [isSpinning, setIsSpinning] = useState(false);
  const [reelResults, setReelResults] = useState<string[]>([SYMBOLS[0], SYMBOLS[1], SYMBOLS[2]]);
  const [showWinModal, setShowWinModal] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [isWinning, setIsWinning] = useState(false);
  const [stoppedReels, setStoppedReels] = useState<boolean[]>([true, true, true]);
  
  const spinSoundRef = useRef<HTMLAudioElement | null>(null);
  const winSoundRef = useRef<HTMLAudioElement | null>(null);

  // Initialize audio on client side
  useEffect(() => {
    spinSoundRef.current = new Audio("/slot-assets/sounds/spin.mp3");
    winSoundRef.current = new Audio("/slot-assets/sounds/win.mp3");
    
    // Preload
    spinSoundRef.current.load();
    winSoundRef.current.load();
  }, []);

  const playSound = useCallback((sound: "spin" | "win") => {
    try {
      const audio = sound === "spin" ? spinSoundRef.current : winSoundRef.current;
      if (audio) {
        audio.currentTime = 0;
        audio.play().catch(() => {
          // Ignore autoplay errors - user hasn't interacted yet
        });
      }
    } catch {
      // Audio not supported or not loaded
    }
  }, []);

  const stopSound = useCallback((sound: "spin" | "win") => {
    try {
      const audio = sound === "spin" ? spinSoundRef.current : winSoundRef.current;
      if (audio) {
        audio.pause();
        audio.currentTime = 0;
      }
    } catch {
      // Audio not supported
    }
  }, []);

  const handleSpin = useCallback(() => {
    if (isSpinning) return;

    setIsSpinning(true);
    setIsWinning(false);
    setStoppedReels([false, false, false]);
    playSound("spin");

    // Stop each reel sequentially
    const stopReel = (index: number) => {
      setTimeout(() => {
        setStoppedReels(prev => {
          const newState = [...prev];
          newState[index] = true;
          return newState;
        });
        
        // Set the winning symbol for this reel
        setReelResults(prev => {
          const newResults = [...prev];
          newResults[index] = WINNING_SYMBOL;
          return newResults;
        });

        // After last reel stops
        if (index === 2) {
          stopSound("spin");
          
          // Trigger win sequence
          setTimeout(() => {
            setIsSpinning(false);
            setIsWinning(true);
            playSound("win");
            setShowConfetti(true);
            
            // Show modal after win animation
            setTimeout(() => {
              setShowWinModal(true);
            }, WIN_DELAY);
          }, 300);
        }
      }, SPIN_DURATION + (index * REEL_DELAY));
    };

    // Start stopping reels
    stopReel(0);
    stopReel(1);
    stopReel(2);
  }, [isSpinning, playSound, stopSound]);

  const handleModalChoice = useCallback((accepted: boolean) => {
    setShowWinModal(false);
    setShowConfetti(false);
    setIsWinning(false);
    
    if (accepted) {
      window.location.href = "https://discord.gg/q4NdPyVKxp";
    } else {
      window.location.href = "https://www.google.com";
    }
  }, []);

  return (
    <>
      {showConfetti && <Confetti />}
      
      <div className={`slot-machine-frame lights-border rounded-2xl p-4 md:p-6 lg:p-8 ${isWinning ? 'winning' : ''}`}>
        {/* Reels Container */}
        <div className="reel-container rounded-xl p-3 md:p-4 mb-4 md:mb-6">
          <div className="flex gap-2 md:gap-4 justify-center">
            {[0, 1, 2].map((index) => (
              <Reel
                key={index}
                symbols={SYMBOLS}
                isSpinning={isSpinning && !stoppedReels[index]}
                result={reelResults[index]}
                delay={index * 0.05}
              />
            ))}
          </div>
          
          {/* Win Line */}
          <div className={`win-line ${isWinning ? 'active' : ''}`} />
        </div>

        {/* Spin Button */}
        <SpinButton onClick={handleSpin} disabled={isSpinning} />
      </div>

      {/* Win Modal */}
      {showWinModal && (
        <WinModal onChoice={handleModalChoice} />
      )}
    </>
  );
}
