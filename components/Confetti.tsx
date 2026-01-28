"use client";

import { useEffect, useRef } from "react";
import confetti from "canvas-confetti";

export default function Confetti() {
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const duration = 4 * 1000; // 4 seconds
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 150 };

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min;
    }

    intervalRef.current = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
        return;
      }

      const particleCount = 50 * (timeLeft / duration);

      // Fireworks from both sides
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
      });
    }, 250);

    // Cleanup on unmount
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      // Reset confetti
      confetti.reset();
    };
  }, []);

  // This component doesn't render anything - canvas-confetti creates its own canvas
  return null;
}
