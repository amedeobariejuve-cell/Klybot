import React from 'react';
import { Flame, Trophy, PlusSquare, User } from 'lucide-react';

export type ActiveTab = 'feed' | 'rankings' | 'publish' | 'profile';

interface BottomNavProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  savedCount: number;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange, savedCount }) => {
  return (
    <nav className="absolute bottom-0 left-0 right-0 h-16 bg-[#0F0F0E]/95 backdrop-blur-md border-t border-white/10 z-30 flex items-center justify-around px-2 max-w-[480px] mx-auto">
      {/* Feed Tab */}
      <button
        onClick={() => onTabChange('feed')}
        className={`flex flex-col items-center gap-1 transition cursor-pointer py-1 px-3 rounded-xl ${
          activeTab === 'feed' ? 'text-[#D4AF37]' : 'text-white/60 hover:text-white'
        }`}
      >
        <Flame className="w-5 h-5" />
        <span className="text-[10px] font-semibold tracking-wider uppercase">Feed</span>
      </button>

      {/* Rankings Tab */}
      <button
        onClick={() => onTabChange('rankings')}
        className={`flex flex-col items-center gap-1 transition cursor-pointer py-1 px-3 rounded-xl ${
          activeTab === 'rankings' ? 'text-[#D4AF37]' : 'text-white/60 hover:text-white'
        }`}
      >
        <Trophy className="w-5 h-5" />
        <span className="text-[10px] font-semibold tracking-wider uppercase">Classifica</span>
      </button>

      {/* Publish Tab (+) */}
      <button
        onClick={() => onTabChange('publish')}
        className="flex items-center justify-center w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#C85A32] to-[#D4AF37] text-black shadow-lg shadow-[#C85A32]/40 hover:scale-105 transition cursor-pointer"
        title="Pubblica Piatto"
      >
        <PlusSquare className="w-6 h-6 stroke-[2.5]" />
      </button>

      {/* Profile Tab */}
      <button
        onClick={() => onTabChange('profile')}
        className={`flex flex-col items-center gap-1 transition cursor-pointer py-1 px-3 rounded-xl relative ${
          activeTab === 'profile' ? 'text-[#D4AF37]' : 'text-white/60 hover:text-white'
        }`}
      >
        <User className="w-5 h-5" />
        <span className="text-[10px] font-semibold tracking-wider uppercase">Profilo</span>
        {savedCount > 0 && (
          <span className="absolute top-0 right-2 w-4 h-4 bg-[#C85A32] text-white text-[9px] font-bold rounded-full flex items-center justify-center">
            {savedCount}
          </span>
        )}
      </button>
    </nav>
  );
};
