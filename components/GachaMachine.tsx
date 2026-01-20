
import React from 'react';

export type GachaPhase = 'idle' | 'countdown' | 'rumble' | 'dispense';

interface GachaMachineProps {
  phase: GachaPhase;
  countdown: number | null;
}

const GachaMachine: React.FC<GachaMachineProps> = ({ phase, countdown }) => {
  const isCranking = phase === 'countdown' || phase === 'rumble';
  
  // Calculate charge percentage for the ring
  const chargePercent = countdown === 3 ? 33 : countdown === 2 ? 66 : countdown === 1 ? 100 : 0;

  return (
    <div className="relative w-full flex flex-col items-center py-6">
      {/* The Dome */}
      <div className={`relative w-60 h-60 bg-white/40 border-8 border-[#4a3728] rounded-full overflow-hidden shadow-inner 
        ${phase === 'rumble' ? 'animate-shake-heavy' : phase === 'countdown' ? 'animate-shake' : ''}`}>
        
        {/* Reflection */}
        <div className="absolute top-8 left-8 w-10 h-10 bg-white/30 rounded-full blur-md z-20 pointer-events-none"></div>
        
        {/* Charge Ring (Visual Cue) */}
        {phase === 'countdown' && (
          <div className="absolute inset-0 z-0 flex items-center justify-center opacity-20">
            <div 
              className="w-full h-full border-[20px] border-pink-400 rounded-full transition-all duration-700"
              style={{ clipPath: `inset(${100 - chargePercent}% 0 0 0)` }}
            ></div>
          </div>
        )}

        {/* Internal Countdown Overlay */}
        {countdown !== null && (
          <div className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none">
            <span className="pixel-font text-6xl text-[#4a3728] animate-ping-once drop-shadow-[0_4px_0_white]">
              {countdown}
            </span>
          </div>
        )}

        {/* Balls inside */}
        <div className="absolute inset-0 flex flex-wrap gap-1 p-6 justify-center content-center z-10">
          {[...Array(15)].map((_, i) => (
            <div 
              key={i} 
              className={`w-8 h-8 rounded-full border-2 border-[#4a3728] shadow-md transition-all duration-300
                ${i % 3 === 0 ? 'bg-pink-300' : i % 3 === 1 ? 'bg-blue-300' : 'bg-yellow-300'}
                ${isCranking ? 'scale-110' : ''}
              `}
              style={{
                transform: isCranking 
                  ? `translate(${Math.random() * 40 - 20}px, ${Math.random() * 40 - 20}px) rotate(${Math.random() * 720}deg)` 
                  : 'none'
              }}
            ></div>
          ))}
        </div>

        {/* Flash Effect on Dispense */}
        {phase === 'dispense' && (
          <div className="absolute inset-0 bg-white animate-flash z-40 pointer-events-none"></div>
        )}
      </div>

      {/* Base */}
      <div className="relative -mt-10 z-20">
        <div className="w-44 h-30 bg-[#FF6B6B] border-8 border-[#4a3728] rounded-t-xl flex flex-col items-center justify-center shadow-lg relative">
          {/* Crank */}
          <div className={`w-12 h-12 bg-white border-4 border-[#4a3728] rounded-full flex items-center justify-center transition-transform duration-500
            ${isCranking ? 'animate-spin' : ''}`}>
            <div className="w-8 h-2 bg-[#4a3728]"></div>
          </div>
          <div className="mt-3 w-20 h-6 bg-[#4a3728] rounded-full flex items-center justify-center">
            <span className="text-white pixel-font text-[6px]">TWIST</span>
          </div>
        </div>
        
        {/* Dispenser Opening & Ball Drop */}
        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-32 h-14 bg-[#4a3728] rounded-t-2xl flex items-center justify-center overflow-hidden">
          <div className="w-20 h-8 bg-[#2d2118] rounded-t-xl relative">
             {/* Dropping Ball */}
             {phase === 'dispense' && (
               <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-8 h-8 bg-yellow-400 border-2 border-white rounded-full animate-ball-drop"></div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GachaMachine;
