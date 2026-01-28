"use client";

interface WinModalProps {
  onChoice: (accepted: boolean) => void;
}

export default function WinModal({ onChoice }: WinModalProps) {
  return (
    <div className="modal-overlay" onClick={() => onChoice(false)}>
      <div 
        className="modal-content rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Trophy/Win Icon */}
        <div className="text-6xl md:text-7xl mb-4 animate-bounce">
          🏆
        </div>

        {/* Win Text */}
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl gold-text mb-3">
          YOU WIN!
        </h2>

        {/* Message */}
        <p className="text-vegas-gold/80 text-base md:text-lg mb-6 leading-relaxed">
          Join us on<br />
          <span className="font-bold text-vegas-gold">StuSpins&apos; Discord Server!</span>
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => onChoice(true)}
            className="px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-500 hover:to-green-600 text-white font-bold rounded-xl border-2 border-green-400 transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg"
          >
            ✓ Join Discord
          </button>
          <button
            onClick={() => onChoice(false)}
            className="px-6 py-3 bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-500 hover:to-gray-600 text-white font-bold rounded-xl border-2 border-gray-400 transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg"
          >
            ✗ Maybe Later
          </button>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-2 left-2 text-2xl animate-pulse">✨</div>
        <div className="absolute top-2 right-2 text-2xl animate-pulse" style={{ animationDelay: '0.2s' }}>✨</div>
        <div className="absolute bottom-2 left-2 text-2xl animate-pulse" style={{ animationDelay: '0.4s' }}>✨</div>
        <div className="absolute bottom-2 right-2 text-2xl animate-pulse" style={{ animationDelay: '0.6s' }}>✨</div>
      </div>
    </div>
  );
}
