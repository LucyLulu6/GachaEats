
import React from 'react';
import { MealCombo } from '../types';

interface ResultCardProps {
  meal: MealCombo;
  images: Record<string, string>;
  onClose: () => void;
  onReRoll: () => void;
  onAddToBackpack: (items: string[]) => void;
}

const ResultCard: React.FC<ResultCardProps> = ({ meal, images, onClose, onReRoll, onAddToBackpack }) => {
  return (
    <div className="w-full max-w-sm bg-white pixel-card flex flex-col max-h-[92vh] overflow-hidden animate-bounce-in">
      <div className="flex-none bg-[#FFD6E0] p-3 border-b-4 border-[#4a3728] flex justify-between items-center">
        <div className="pixel-font text-[8px] text-[#4a3728]">MEAL SUPPLY DROP</div>
        <button onClick={onClose} className="text-[#4a3728] font-bold text-lg leading-none hover:rotate-90 transition-transform">✕</button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide bg-[#FFF9F2]">
        <div className="text-center">
          <h2 className="text-2xl font-black text-[#4a3728] mb-1 drop-shadow-sm uppercase leading-tight">{meal.title}</h2>
          <p className="text-[11px] text-gray-500 italic leading-tight px-4">{meal.explanation}</p>
        </div>

        {/* Safety Banner */}
        <div className={`p-2 rounded-lg border-2 flex items-center gap-2 ${meal.safetyBanner.matches ? 'bg-[#D1E8E2] border-[#4a3728]' : 'bg-red-50 border-red-500'}`}>
          <span className="text-lg">{meal.safetyBanner.matches ? '✅' : '⚠️'}</span>
          <div className="flex-1">
            <p className="text-[10px] font-bold text-[#4a3728] uppercase">
              {meal.safetyBanner.matches ? 'MATCHES SAFETY SETTINGS' : 'SAFETY ALERT'}
            </p>
            {meal.safetyBanner.mayContain.length > 0 && (
              <p className="text-[9px] text-[#4a3728]/70">May contain trace: {meal.safetyBanner.mayContain.join(', ')}</p>
            )}
          </div>
        </div>

        {/* Inventory Slots */}
        <div className="grid grid-cols-2 gap-3">
          {meal.items.map((item, idx) => (
            <div key={idx} className="bg-white border-2 border-[#4a3728] rounded-xl p-1 relative overflow-hidden group shadow-sm">
              <div className="absolute top-1 right-1 bg-[#4a3728] text-white text-[7px] px-1.5 py-0.5 rounded-md z-10 font-bold tracking-tighter">
                {item.category.toUpperCase()}
              </div>
              <div className="w-full h-24 bg-[#FFF9F2] rounded-lg border-2 border-[#4a3728]/10 mb-1.5 flex items-center justify-center overflow-hidden">
                {images[item.name] ? (
                  <img src={images[item.name]} alt={item.name} className="w-full h-full object-cover pixelated" style={{ imageRendering: 'pixelated' }} />
                ) : (
                  <div className="text-2xl grayscale opacity-20">🍱</div>
                )}
              </div>
              <div className="px-1 pb-1">
                <p className="text-[10px] font-black text-[#4a3728] truncate leading-none mb-1">{item.name}</p>
                <div className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-pink-400"></span>
                    <span className="text-[8px] text-pink-500 font-black uppercase tracking-wider">{item.label}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-none p-4 bg-white border-t-4 border-[#4a3728] space-y-2">
        <button 
          onClick={() => onAddToBackpack(meal.items.flatMap(i => i.ingredients))}
          className="w-full py-3.5 bg-[#FFD6E0] text-[#4a3728] pixel-font text-[10px] rounded-xl border-4 border-[#4a3728] shadow-[0_4px_0_0_#4a3728] hover:translate-y-0.5 hover:shadow-[0_2px_0_0_#4a3728] active:translate-y-1 active:shadow-none transition-all"
        >
          ADD TO SHOPPING LIST
        </button>
        <button 
          onClick={onReRoll}
          className="w-full py-2 bg-gray-50 text-gray-400 text-[10px] font-bold rounded-lg border-2 border-dashed border-gray-300 hover:bg-gray-100 hover:border-gray-400 transition-colors"
        >
          Not feeling it? Re-roll...
        </button>
      </div>
    </div>
  );
};

export default ResultCard;
