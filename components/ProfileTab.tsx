
import React from 'react';
import { UserState, DietType } from '../types';

interface ProfileTabProps {
  userState: UserState;
  setUserState: (s: UserState) => void;
}

const ProfileTab: React.FC<ProfileTabProps> = ({ userState, setUserState }) => {
  const allergens = ['Peanuts', 'Tree Nuts', 'Dairy', 'Eggs', 'Soy', 'Wheat', 'Shellfish', 'Fish', 'Sesame'];
  const diets = Object.values(DietType);

  const toggleAllergen = (a: string) => {
    const current = userState.safety.allergens;
    const next = current.includes(a) ? current.filter(x => x !== a) : [...current, a];
    setUserState({ ...userState, safety: { ...userState.safety, allergens: next } });
  };

  return (
    <div className="animate-fade-in space-y-8">
      <h2 className="pixel-font text-lg text-[#4a3728] mb-6">SAFETY SETTINGS</h2>

      <section className="bg-white p-6 rounded-2xl border-4 border-[#4a3728] shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-2xl">🥜</span>
          <p className="text-xs font-bold text-[#4a3728] uppercase tracking-widest">Allergens</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {allergens.map(a => (
            <button
              key={a}
              onClick={() => toggleAllergen(a)}
              className={`py-1.5 px-3 rounded-full border-2 transition-all text-xs font-bold
                ${userState.safety.allergens.includes(a)
                  ? 'bg-red-100 border-red-500 text-red-700'
                  : 'bg-gray-50 border-transparent text-gray-400 hover:border-gray-200'}
              `}
            >
              {a}
            </button>
          ))}
        </div>
      </section>

      <section className="bg-white p-6 rounded-2xl border-4 border-[#4a3728] shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-2xl">🛐</span>
          <p className="text-xs font-bold text-[#4a3728] uppercase tracking-widest">Restrictions</p>
        </div>
        <div className="space-y-3">
          <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl cursor-pointer">
            <span className="text-sm font-bold text-[#4a3728]">No Pork</span>
            <input 
              type="checkbox" 
              checked={userState.safety.noPork} 
              onChange={e => setUserState({...userState, safety: {...userState.safety, noPork: e.target.checked}})}
              className="w-5 h-5 accent-[#4a3728]"
            />
          </label>
          <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl cursor-pointer">
            <span className="text-sm font-bold text-[#4a3728]">No Alcohol</span>
            <input 
              type="checkbox" 
              checked={userState.safety.noAlcohol} 
              onChange={e => setUserState({...userState, safety: {...userState.safety, noAlcohol: e.target.checked}})}
              className="w-5 h-5 accent-[#4a3728]"
            />
          </label>
        </div>
      </section>

      <section className="bg-white p-6 rounded-2xl border-4 border-[#4a3728] shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-2xl">🥗</span>
          <p className="text-xs font-bold text-[#4a3728] uppercase tracking-widest">Dietary Pattern</p>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {diets.map(d => (
            <button
              key={d}
              onClick={() => setUserState({ ...userState, safety: { ...userState.safety, diet: d } })}
              className={`py-2 px-3 rounded-xl border-2 transition-all text-xs font-bold
                ${userState.safety.diet === d 
                  ? 'bg-[#D1E8E2] border-[#4a3728] text-[#4a3728]' 
                  : 'bg-gray-50 border-transparent text-gray-400 hover:border-gray-200'}
              `}
            >
              {d}
            </button>
          ))}
        </div>
      </section>
      
      <div className="text-center py-4">
        <p className="text-[10px] text-gray-400 uppercase tracking-widest">Version 1.0.2 Pixel-Patch</p>
      </div>
    </div>
  );
};

export default ProfileTab;
