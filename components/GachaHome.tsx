
import React, { useState } from 'react';
import GachaMachine, { GachaPhase } from './GachaMachine';
import { UserState, MealCombo } from '../types';
import { geminiService } from '../services/geminiService';
import TodayFlavorSheet from './TodayFlavorSheet';

interface GachaHomeProps {
  userState: UserState;
  setUserState: (s: UserState) => void;
  onDraw: (meal: MealCombo, images: Record<string, string>) => void;
}

const GachaHome: React.FC<GachaHomeProps> = ({ userState, setUserState, onDraw }) => {
  const [phase, setPhase] = useState<GachaPhase>('idle');
  const [countdown, setCountdown] = useState<number | null>(null);
  const [drawStatus, setDrawStatus] = useState('');
  const [showFlavor, setShowFlavor] = useState(false);

  const triggerDraw = async () => {
    if (phase !== 'idle') return;
    
    // Start Sequence
    setPhase('countdown');
    setDrawStatus('PROCESSING REQUEST...');
    
    // Initiate AI logic in parallel
    const drawPromise = (async () => {
      try {
        const meal = await geminiService.generateMeal(userState);
        const imagePromises = meal.items.map(async (item) => {
          const url = await geminiService.generateFoodImage(item.imagePrompt);
          return { name: item.name, url };
        });
        const results = await Promise.all(imagePromises);
        const imageMap: Record<string, string> = {};
        results.forEach(res => { imageMap[res.name] = res.url; });
        return { meal, imageMap };
      } catch (e) {
        throw e;
      }
    })();

    // Animated Countdown with descriptive status
    setCountdown(3);
    await new Promise(r => setTimeout(r, 800));
    
    setCountdown(2);
    setDrawStatus('CALCULATING FLAVORS...');
    await new Promise(r => setTimeout(r, 800));
    
    setCountdown(1);
    setPhase('rumble'); 
    setDrawStatus('SYNTHESIZING ART...');
    await new Promise(r => setTimeout(r, 800));

    // Dispense phase
    setCountdown(null);
    // setPhase('dispense');
    setDrawStatus('SUPPLY INCOMING!');

    try {
      const { meal, imageMap } = await drawPromise;
      // Wait for at least the physical ball animation to play out
      await new Promise(r => setTimeout(r, 1200)); 
      onDraw(meal, imageMap);
    } catch (error) {
      console.error("Gacha draw failed:", error);
      alert("Oops! The machine jammed. Check your connection!");
    } finally {
      setPhase('idle');
      setDrawStatus('');
    }
  };

  return (
    <div className="flex flex-col items-center h-full justify-between pb-2">
      <div className="w-full flex justify-between items-center">
        <h2 className="pixel-font text-xs text-[#4a3728]">SUPPLY DROP</h2>
        <button 
          onClick={() => setShowFlavor(true)}
          className="flex items-center gap-1.5 bg-[#F3E5AB] px-2 py-1 rounded-lg border-2 border-[#4a3728] text-[10px] font-bold text-[#4a3728] shadow-sm hover:bg-[#ffe580]"
        >
          ✨ Flavor
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center w-full min-h-0 relative">
        <GachaMachine phase={phase} countdown={countdown} />
        {phase !== 'idle' && (
          <div className="absolute top-0 w-full text-center">
             <p className="pixel-font text-[8px] text-[#4a3728] animate-pulse bg-white/80 py-1 px-3 rounded-full border-2 border-[#4a3728] inline-block shadow-sm">
               {drawStatus}
             </p>
          </div>
        )}
      </div>

      <div className="w-full space-y-2 px-2 text-center mt-auto">
        <button
          onClick={triggerDraw}
          disabled={phase !== 'idle'}
          className={`w-full py-4 pixel-font text-sm rounded-xl border-4 border-[#4a3728] transition-all
            ${phase !== 'idle'
              ? 'bg-gray-200 text-gray-400 cursor-not-allowed translate-y-2 shadow-none' 
              : 'bg-[#FFD6E0] text-[#4a3728] shadow-[0_6px_0_0_#4a3728] hover:translate-y-0.5 hover:shadow-[0_4px_0_0_#4a3728] active:translate-y-2 active:shadow-none'
            }
          `}
        >
          {phase !== 'idle' ? 'LOADING...' : 'DRAW MEAL'}
        </button>
        <p className="text-[10px] font-bold text-[#4a3728]/50 italic">
          "Twist the crank for a legendary drop!"
        </p>
      </div>

      {showFlavor && (
        <TodayFlavorSheet 
          userState={userState} 
          setUserState={setUserState} 
          onClose={() => setShowFlavor(false)} 
        />
      )}
    </div>
  );
};

export default GachaHome;
