"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";

interface ReelProps {
  symbols: string[];
  isSpinning: boolean;
  result: string;
  delay: number;
}

export default function Reel({ symbols, isSpinning, result, delay }: ReelProps) {
  const [displaySymbols, setDisplaySymbols] = useState<string[]>([symbols[0], symbols[1], symbols[2]]);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const [finalSymbol, setFinalSymbol] = useState<string>(result);

  useEffect(() => {
    if (isSpinning) {
      // Start spinning - rapidly change symbols
      intervalRef.current = setInterval(() => {
        setDisplaySymbols([
          symbols[Math.floor(Math.random() * symbols.length)],
          symbols[Math.floor(Math.random() * symbols.length)],
          symbols[Math.floor(Math.random() * symbols.length)],
        ]);
      }, 50);
    } else {
      // Stop spinning - show result
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      setFinalSymbol(result);
      setDisplaySymbols([result, result, result]);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isSpinning, result, symbols]);

  return (
    <div className="reel-window relative w-20 h-24 md:w-28 md:h-32 lg:w-32 lg:h-36 rounded-lg overflow-hidden bg-gradient-to-b from-black/50 via-transparent to-black/50">
      {/* Highlight effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-white/5 pointer-events-none z-10" />
      
      {/* Spinning symbols or final result */}
      <div 
        className={`reel h-full flex flex-col items-center justify-center transition-all duration-200`}
        style={{ animationDelay: `${delay}s` }}
      >
        {isSpinning ? (
          // During spin - show blur effect with rapidly changing symbols
          <div className="flex flex-col items-center justify-center h-full animate-spin-reel">
            {displaySymbols.map((symbol, i) => (
              <div 
                key={i} 
                className="symbol h-full flex items-center justify-center opacity-70 p-2"
                style={{ filter: 'blur(2px)' }}
              >
                <Image
                  src={symbol}
                  alt="Slot symbol"
                  width={80}
                  height={80}
                  className="w-12 h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 object-contain"
                  priority
                />
              </div>
            ))}
          </div>
        ) : (
          // Stopped - show final symbol clearly
          <div className="symbol h-full flex items-center justify-center transform scale-110 p-2">
            <Image
              src={finalSymbol}
              alt="Slot symbol"
              width={100}
              height={100}
              className="w-14 h-14 md:w-20 md:h-20 lg:w-24 lg:h-24 object-contain drop-shadow-[0_0_8px_rgba(255,215,0,0.5)]"
              priority
            />
          </div>
        )}
      </div>

      {/* Side shadows for depth */}
      <div className="absolute left-0 top-0 bottom-0 w-2 bg-gradient-to-r from-black/60 to-transparent pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-2 bg-gradient-to-l from-black/60 to-transparent pointer-events-none" />
    </div>
  );
}
