
import React from 'react';

interface BottomNavProps {
  activeTab: 'gacha' | 'backpack' | 'plan' | 'profile';
  setActiveTab: (t: 'gacha' | 'backpack' | 'plan' | 'profile') => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'gacha', label: 'GACHA', icon: '🎰' },
    { id: 'backpack', label: 'PACK', icon: '🎒' },
    { id: 'plan', label: 'PLAN', icon: '📋' },
    { id: 'profile', label: 'SAFE', icon: '🛡️' },
  ] as const;

  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t-4 border-[#4a3728] px-2 py-3 flex justify-around z-40">
      {tabs.map(tab => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`flex flex-col items-center gap-1 transition-all
            ${activeTab === tab.id ? 'scale-110 -translate-y-1' : 'opacity-40 grayscale'}
          `}
        >
          <span className="text-2xl">{tab.icon}</span>
          <span className="pixel-font text-[8px] font-bold text-[#4a3728]">{tab.label}</span>
        </button>
      ))}
    </nav>
  );
};

export default BottomNav;
