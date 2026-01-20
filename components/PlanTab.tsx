
import React from 'react';
import { UserState, Goal } from '../types';

interface PlanTabProps {
  userState: UserState;
  setUserState: (s: UserState) => void;
}

const PlanTab: React.FC<PlanTabProps> = ({ userState, setUserState }) => {
  const goals = Object.values(Goal);

  return (
    <div className="animate-fade-in space-y-8">
      <h2 className="pixel-font text-lg text-[#4a3728] mb-6">PLAN & GOALS</h2>

      <section className="bg-white p-6 rounded-2xl border-4 border-[#4a3728] shadow-lg">
        <p className="text-xs font-bold text-gray-400 mb-4 uppercase tracking-widest">Active Goal</p>
        <div className="grid grid-cols-2 gap-3">
          {goals.map(g => (
            <button
              key={g}
              onClick={() => setUserState({ ...userState, goal: g })}
              className={`p-4 rounded-xl border-2 transition-all text-sm font-bold flex flex-col items-center gap-2
                ${userState.goal === g 
                  ? 'bg-[#FFD6E0] border-[#4a3728] text-[#4a3728]' 
                  : 'bg-gray-50 border-transparent text-gray-400 hover:border-gray-200'}
              `}
            >
              <span className="text-2xl">
                {g === Goal.BULKING ? '💪' : g === Goal.FAT_LOSS ? '🏃' : g === Goal.BLOOD_SUGAR ? '🩸' : '🌈'}
              </span>
              {g}
            </button>
          ))}
        </div>
      </section>

      <section className="bg-[#D1E8E2] p-6 rounded-2xl border-4 border-[#4a3728] shadow-lg">
        <div className="flex justify-between items-center mb-4">
          <p className="text-xs font-bold text-[#4a3728] uppercase tracking-widest">Smart Reminders</p>
          <div className="w-12 h-6 bg-[#4a3728] rounded-full p-1 relative">
            <div className="w-4 h-4 bg-white rounded-full"></div>
          </div>
        </div>
        <p className="text-xs text-[#4a3728]/70 leading-relaxed mb-4">
          Receive goal-based meal suggestions before lunch and dinner.
        </p>
        <div className="space-y-2">
          {['Lunch (11:30)', 'Dinner (18:30)', 'Snacks (21:00)'].map(time => (
            <div key={time} className="flex justify-between items-center bg-white/40 p-2 rounded-lg text-xs font-bold text-[#4a3728]">
              <span>{time}</span>
              <span className="text-green-600">ON</span>
            </div>
          ))}
        </div>
      </section>
      
      <div className="p-4 bg-yellow-50 border-2 border-yellow-200 rounded-xl">
        <p className="text-[10px] text-yellow-700 italic">
          "Your supply drop frequency is tuned for {userState.goal}. You'll see more {userState.goal === Goal.BULKING ? 'protein-heavy' : 'balanced'} options."
        </p>
      </div>
    </div>
  );
};

export default PlanTab;
