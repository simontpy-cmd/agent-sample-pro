import React from 'react';
import { Search, Plus, Sparkles } from 'lucide-react';

interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onOpenNewGoal: () => void;
  onOpenUpgradeModal: () => void;
  milestonesCount?: number;
}

export const Header: React.FC<HeaderProps> = ({
  searchQuery,
  setSearchQuery,
  onOpenNewGoal,
  onOpenUpgradeModal,
  milestonesCount = 4,
}) => {
  return (
    <header className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
      <div>
        <h1 className="text-3xl md:text-4xl font-black tracking-tight text-[#1D1D1F]">
          Hi, Jordan! ☀️
        </h1>
        <p className="text-gray-400 font-bold mt-1 text-sm md:text-base">
          You have <span className="text-[#FF2E63] font-black">{milestonesCount} milestones</span> to reach today.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3 md:gap-4">
        {/* Search Goals */}
        <div className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search goals..."
            className="bg-white border-none rounded-2xl py-3 px-6 pr-12 shadow-sm text-sm focus:ring-2 focus:ring-pink-500 outline-none w-56 md:w-64 font-medium text-[#1D1D1F] placeholder-gray-300 transition-all"
          />
          <div className="absolute right-4 top-3 text-gray-300 pointer-events-none">
            <Search className="w-4 h-4 stroke-[3]" />
          </div>
        </div>

        {/* Add Goal Button */}
        <button
          onClick={onOpenNewGoal}
          className="bg-pink-50 text-pink-600 hover:bg-pink-100 px-5 py-3 rounded-2xl font-black text-sm flex items-center gap-2 transition-all hover:scale-105 active:scale-95"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span className="hidden sm:inline">NEW GOAL</span>
        </button>

        {/* UPGRADE Button */}
        <button
          onClick={onOpenUpgradeModal}
          className="bg-[#FF2E63] text-white px-6 md:px-8 py-3 rounded-2xl font-black text-sm shadow-lg shadow-pink-200 hover:scale-105 active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
        >
          <Sparkles className="w-4 h-4" />
          UPGRADE
        </button>
      </div>
    </header>
  );
};
