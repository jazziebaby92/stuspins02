"use client";

interface SpinButtonProps {
  onClick: () => void;
  disabled: boolean;
}

export default function SpinButton({ onClick, disabled }: SpinButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="spin-button w-full py-3 md:py-4 px-6 md:px-8 rounded-xl text-lg md:text-xl lg:text-2xl font-bold tracking-wider transition-all duration-150 active:scale-95"
      aria-label="Spin the slot machine"
    >
      {disabled ? (
        <span className="flex items-center justify-center gap-2">
          <span className="animate-pulse">SPINNING</span>
          <span className="animate-bounce">...</span>
        </span>
      ) : (
        <span className="flex items-center justify-center gap-2">
          <span>🎰</span>
          <span>LESGOOO!</span>
          <span>🎰</span>
        </span>
      )}
    </button>
  );
}
