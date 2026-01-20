
import React from 'react';
import { UserState, Cuisine } from '../types';

interface TodayFlavorSheetProps {
  userState: UserState;
  setUserState: (s: UserState) => void;
  onClose: () => void;
}

const TodayFlavorSheet: React.FC<TodayFlavorSheetProps> = ({ userState, setUserState, onClose }) => {
  const cuisines = Object.values(Cuisine);
  const tastes = ['Light', 'Rich', 'Sour', 'Sweet', 'Spicy', 'Umami'];
  const cooking = ['No deep-fried', 'Less oil', 'Less salt', 'Quick', 'One-pan'];

  const toggleTaste = (t: string) => {
    const current = userState.todayFlavor.taste;
    const next = current.includes(t) ? current.filter(x => x !== t) : [...current, t];
    setUserState({ ...userState, todayFlavor: { ...userState.todayFlavor, taste: next } });
  };

  const toggleCooking = (c: string) => {
    const current = userState.todayFlavor.cooking;
    const next = current.includes(c) ? current.filter(x => x !== c) : [...current, c];
    setUserState({ ...userState, todayFlavor: { ...userState.todayFlavor, cooking: next } });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 backdrop-blur-sm">
      <div className="w-full max-w-md bg-white rounded-t-3xl border-t-4 border-x-4 border-[#4a3728] p-6 animate-slide-up">
        <div className="w-16 h-1.5 bg-gray-200 rounded-full mx-auto mb-6"></div>
        
        <h3 className="pixel-font text-sm mb-6 text-[#4a3728]">TODAY'S FLAVOR</h3>
        
        <div className="space-y-6 max-h-[70vh] overflow-y-auto">
          {/* Cuisine */}
          <section>
            <p className="text-xs font-bold text-gray-400 mb-3 uppercase tracking-widest">Cuisine</p>
            <div className="grid grid-cols-2 gap-2">
              {cuisines.map(c => (
                <button
                  key={c}
                  onClick={() => setUserState({ ...userState, todayFlavor: { ...userState.todayFlavor, cuisine: c } })}
                  className={`py-2 px-3 rounded-xl border-2 transition-all text-sm font-bold
                    ${userState.todayFlavor.cuisine === c 
                      ? 'bg-[#FFD6E0] border-[#4a3728] text-[#4a3728]' 
                      : 'bg-white border-gray-100 text-gray-400 hover:border-gray-200'}
                  `}
                >
                  {c}
                </button>
              ))}
            </div>
          </section>

          {/* Taste */}
          <section>
            <p className="text-xs font-bold text-gray-400 mb-3 uppercase tracking-widest">Taste Preference</p>
            <div className="flex flex-wrap gap-2">
              {tastes.map(t => (
                <button
                  key={t}
                  onClick={() => toggleTaste(t)}
                  className={`py-1.5 px-3 rounded-full border-2 transition-all text-xs font-bold
                    ${userState.todayFlavor.taste.includes(t)
                      ? 'bg-[#D1E8E2] border-[#4a3728] text-[#4a3728]'
                      : 'bg-white border-gray-100 text-gray-400'}
                  `}
                >
                  {t}
                </button>
              ))}
            </div>
          </section>

          {/* Cooking */}
          <section>
            <p className="text-xs font-bold text-gray-400 mb-3 uppercase tracking-widest">Cooking Method</p>
            <div className="flex flex-wrap gap-2">
              {cooking.map(c => (
                <button
                  key={c}
                  onClick={() => toggleCooking(c)}
                  className={`py-1.5 px-3 rounded-full border-2 transition-all text-xs font-bold
                    ${userState.todayFlavor.cooking.includes(c)
                      ? 'bg-[#F3E5AB] border-[#4a3728] text-[#4a3728]'
                      : 'bg-white border-gray-100 text-gray-400'}
                  `}
                >
                  {c}
                </button>
              ))}
            </div>
          </section>
        </div>

        <button
          onClick={onClose}
          className="w-full mt-8 py-4 bg-[#4a3728] text-white pixel-font text-xs rounded-xl shadow-lg hover:opacity-90 active:scale-95 transition-all"
        >
          SAVE PREFERENCES
        </button>
      </div>
    </div>
  );
};

export default TodayFlavorSheet;
