import React from 'react';
import { TrendingUp, Plus, Award } from 'lucide-react';

interface HeroBannerProps {
  streakDays: number;
  pulseScore: number;
  onOpenAnalytics: () => void;
  onLogProgress: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  streakDays,
  pulseScore,
  onOpenAnalytics,
  onLogProgress,
}) => {
  return (
    <section className="min-h-[280px] bg-gradient-to-r from-[#4D77FF] via-[#A259FF] to-[#FF3E83] rounded-[32px] md:rounded-[40px] p-8 md:p-12 text-white relative overflow-hidden shadow-2xl shadow-blue-200/50 flex flex-col justify-between">
      {/* Background Decorative Blur Orbs */}
      <div className="absolute top-[-20%] right-[-10%] w-[400px] md:w-[500px] h-[400px] md:h-[500px] bg-white/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[40%] w-[180px] md:w-[200px] h-[180px] md:h-[200px] bg-yellow-400/30 rounded-full blur-[60px] pointer-events-none" />

      <div className="relative z-10">
        <div className="flex flex-wrap items-center gap-3">
          <span className="bg-white/20 backdrop-blur-lg px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 text-yellow-300" />
            Level Up Your Streak
          </span>
          <span className="bg-black/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-yellow-200 flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" />
            {streakDays} Days Consistent
          </span>
        </div>

        <h2 className="text-3xl sm:text-5xl md:text-6xl font-black mt-4 md:mt-6 leading-[0.95] max-w-lg tracking-tight">
          Your Creative Pulse is Rising.
        </h2>

        <p className="mt-4 md:mt-6 text-blue-50 text-sm sm:text-base md:text-lg font-medium max-w-md opacity-90 leading-relaxed">
          You've maintained consistency for <strong className="text-yellow-300 font-bold">{streakDays} days</strong>. Pulse score is currently <strong className="text-white font-bold">{pulseScore}</strong>!
        </p>
      </div>

      <div className="relative z-10 mt-8 flex flex-wrap items-center gap-4">
        <button
          onClick={onOpenAnalytics}
          className="bg-white text-[#4D77FF] hover:bg-blue-50 px-6 md:px-8 py-3.5 md:py-4 rounded-[20px] font-black text-xs md:text-sm uppercase tracking-wider shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer"
        >
          View Analytics
        </button>

        <button
          onClick={onLogProgress}
          className="bg-white/15 hover:bg-white/25 border border-white/30 text-white px-5 py-3.5 md:py-4 rounded-[20px] font-bold text-xs md:text-sm flex items-center gap-2 backdrop-blur-md transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          Log Today's Pulse
        </button>

        {/* Community Collaborators Stack */}
        <div className="ml-auto hidden sm:flex items-center -space-x-3">
          <div className="w-10 h-10 rounded-full border-4 border-white/20 bg-pink-400 flex items-center justify-center font-bold text-xs shadow-md">
            +
          </div>
          <div className="w-10 h-10 rounded-full border-4 border-white/20 bg-blue-300 flex items-center justify-center font-bold text-xs text-blue-900 shadow-md">
            EC
          </div>
          <div className="w-10 h-10 rounded-full border-4 border-white/20 bg-green-300 flex items-center justify-center font-bold text-xs text-green-900 shadow-md">
            MV
          </div>
        </div>
      </div>
    </section>
  );
};
