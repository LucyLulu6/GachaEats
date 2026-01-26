
import React, { useState, useEffect, useCallback } from 'react';
import { 
  DietType, 
  Goal, 
  Cuisine, 
  UserState, 
  MealCombo, 
  BackpackItem 
} from './types';
import GachaHome from './components/GachaHome';
import BackpackTab from './components/Backpack';
import PlanTab from './components/PlanTab';
import ProfileTab from './components/ProfileTab';
import BottomNav from './components/BottomNav';
import ResultCard from './components/ResultCard';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'gacha' | 'backpack' | 'plan' | 'profile'>('gacha');
  const [userState, setUserState] = useState<UserState>({
    safety: {
      allergens: [],
      noPork: false,
      noAlcohol: false,
      diet: DietType.NONE,
      sensitivity: 'Normal'
    },
    goal: Goal.FEEL_GOOD,
    todayFlavor: {
      cuisine: Cuisine.HOME,
      taste: ['Balanced'],
      cooking: []
    }
  });

  const [backpack, setBackpack] = useState<BackpackItem[]>([]);
  const [currentMeal, setCurrentMeal] = useState<MealCombo | null>(null);
  const [mealImages, setMealImages] = useState<Record<string, string>>({});
  const [showResult, setShowResult] = useState(false);

  const handleDraw = useCallback((meal: MealCombo, images: Record<string, string>) => {
    setCurrentMeal(meal);
    setMealImages(images);
    setShowResult(true);
  }, []);

  const addToBackpack = (items: string[]) => {
    const newItems: BackpackItem[] = items.map(name => ({
      id: Math.random().toString(36).substr(2, 9),
      name,
      quantity: '1 serving',
      checked: false
    }));
    setBackpack([...backpack, ...newItems]);
    setActiveTab('backpack');
    setShowResult(false);
  };

  return (
    <div className="max-w-md mx-auto h-screen flex flex-col bg-[#FFF9F2] shadow-xl border-x-4 border-[#4a3728] overflow-hidden relative">
      {/* HUD Header */}
      <header className="flex-none p-3 flex justify-between items-center bg-[#FDF0D5] border-b-4 border-[#4a3728] z-30">
        <div 
          onClick={() => setActiveTab('profile')}
          className="flex items-center gap-2 bg-white px-2 py-1 rounded-full border-2 border-[#4a3728] cursor-pointer hover:bg-yellow-50 active:scale-95 transition-all"
        >
          <span className="text-lg">🛡️</span>
          <span className="text-[10px] font-bold text-[#4a3728] truncate max-w-[80px]">
            {userState.safety.allergens.length > 0 ? userState.safety.allergens.join(', ') : 'Safe!'}
          </span>
        </div>
        <div className="pixel-font text-[10px] text-[#4a3728]">GACHA EATS</div>
        <div 
          onClick={() => setActiveTab('gacha')}
          className="bg-white px-2 py-1 rounded-full border-2 border-[#4a3728] cursor-pointer hover:bg-yellow-50"
        >
          <span className="text-[10px] font-bold text-[#4a3728]">{userState.goal}</span>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 min-h-0 overflow-y-auto p-4 scrollbar-hide mb-[76px]">
        {activeTab === 'gacha' && (
          <GachaHome 
            userState={userState} 
            setUserState={setUserState} 
            onDraw={handleDraw} 
          />
        )}
        {activeTab === 'backpack' && (
          <BackpackTab items={backpack} setItems={setBackpack} />
        )}
        {activeTab === 'plan' && (
          <PlanTab userState={userState} setUserState={setUserState} />
        )}
        {activeTab === 'profile' && (
          <ProfileTab userState={userState} setUserState={setUserState} />
        )}
      </main>

      {/* Result Modal */}
      {showResult && currentMeal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <ResultCard 
            meal={currentMeal} 
            images={mealImages}
            onClose={() => setShowResult(false)} 
            onReRoll={() => setShowResult(false)}
            onAddToBackpack={addToBackpack}
          />
        </div>
      )}

      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
};

export default App;
