
import React, { useState } from 'react';
import { BackpackItem } from '../types';

interface BackpackProps {
  items: BackpackItem[];
  setItems: (i: BackpackItem[]) => void;
}

const BackpackTab: React.FC<BackpackProps> = ({ items, setItems }) => {
  const [newItemName, setNewItemName] = useState('');

  const toggleItem = (id: string) => {
    setItems(items.map(item => item.id === id ? { ...item, checked: !item.checked } : item));
  };

  const clearChecked = () => {
    setItems(items.filter(item => !item.checked));
  };

  const handleAddItem = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!newItemName.trim()) return;

    const newItem: BackpackItem = {
      id: Math.random().toString(36).substr(2, 9),
      name: newItemName.trim(),
      quantity: '1 serving',
      checked: false
    };

    setItems([newItem, ...items]);
    setNewItemName('');
  };

  return (
    <div className="animate-fade-in flex flex-col h-full">
      <div className="flex justify-between items-center mb-6">
        <h2 className="pixel-font text-lg text-[#4a3728]">BACKPACK</h2>
        {items.some(i => i.checked) && (
          <button onClick={clearChecked} className="text-xs font-bold text-red-500 underline uppercase">Clear Done</button>
        )}
      </div>

      {/* Quick Add Input */}
      <form onSubmit={handleAddItem} className="mb-6 flex gap-2">
        <input 
          type="text" 
          value={newItemName}
          onChange={(e) => setNewItemName(e.target.value)}
          placeholder="Add extra item..."
          className="flex-1 px-4 py-3 bg-white border-2 border-[#4a3728] rounded-xl text-sm font-bold focus:outline-none focus:ring-2 focus:ring-[#FFD6E0] placeholder:text-gray-300"
        />
        <button 
          type="submit"
          className="px-4 py-3 bg-[#D1E8E2] border-2 border-[#4a3728] rounded-xl font-bold shadow-[2px_2px_0_0_#4a3728] active:translate-y-0.5 active:shadow-none transition-all"
        >
          +
        </button>
      </form>

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
          <span className="text-6xl grayscale opacity-50">🎒</span>
          <p className="text-[#4a3728] font-bold">Your backpack is empty!</p>
          <p className="text-xs text-gray-400">Draw a meal or add items manually to start your list.</p>
        </div>
      ) : (
        <div className="space-y-3 pb-24">
          {items.map(item => (
            <div 
              key={item.id} 
              onClick={() => toggleItem(item.id)}
              className={`p-4 rounded-xl border-2 transition-all cursor-pointer flex items-center gap-4
                ${item.checked ? 'bg-gray-100 border-gray-200 opacity-60' : 'bg-white border-[#4a3728] shadow-[4px_4px_0_0_rgba(0,0,0,0.05)]'}
              `}
            >
              <div className={`w-6 h-6 rounded-md border-2 border-[#4a3728] flex items-center justify-center
                ${item.checked ? 'bg-[#4a3728]' : 'bg-white'}
              `}>
                {item.checked && <span className="text-white text-xs">✓</span>}
              </div>
              <div className="flex-1">
                <p className={`font-bold text-[#4a3728] ${item.checked ? 'line-through' : ''}`}>{item.name}</p>
                <p className="text-[10px] text-gray-400 uppercase tracking-widest">{item.quantity}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BackpackTab;
