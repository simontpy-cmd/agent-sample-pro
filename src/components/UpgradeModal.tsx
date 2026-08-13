import React from 'react';
import { X, Sparkles, Check, Zap } from 'lucide-react';

interface UpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const UpgradeModal: React.FC<UpgradeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-gradient-to-br from-white via-pink-50/30 to-purple-50/30 w-full max-w-lg rounded-[36px] p-8 shadow-2xl relative border border-white">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/80 text-gray-500 hover:text-black flex items-center justify-center font-bold shadow-sm"
        >
          <X className="w-5 h-5 stroke-[2.5]" />
        </button>

        <div className="w-14 h-14 bg-gradient-to-tr from-[#FF0080] to-[#7928CA] rounded-3xl flex items-center justify-center text-white shadow-xl shadow-pink-300 mb-6">
          <Sparkles className="w-8 h-8 stroke-[2.5]" />
        </div>

        <span className="bg-[#FF2E63]/10 text-[#FF2E63] text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-full">
          Vibrant Pro Membership
        </span>

        <h2 className="text-3xl font-black text-[#1D1D1F] mt-3">
          Unlock Unlimited Pulse & AI Sprints
        </h2>
        <p className="text-sm font-semibold text-gray-500 mt-2">
          Elevate your creative output with advanced telemetry, AI milestone auto-categorization, and guild collaboration.
        </p>

        <div className="mt-6 space-y-3">
          {[
            'Unlimited Goals & Active Streams',
            'Advanced Pulse Analytics & Export',
            'AI Goal Generation & Task Decomposition',
            'Custom Vibrant Color Accent Themes',
            'Priority Guild Leaderboard Ranking',
          ].map((feature, idx) => (
            <div key={idx} className="flex items-center gap-3 text-xs font-bold text-gray-800">
              <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                <Check className="w-3.5 h-3.5 stroke-[3]" />
              </div>
              <span>{feature}</span>
            </div>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-between bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
          <div>
            <span className="text-2xl font-black text-[#1D1D1F]">$12</span>
            <span className="text-xs font-bold text-gray-400"> / month</span>
          </div>
          <button
            onClick={() => {
              alert('Upgraded to Vibrant Pro!');
              onClose();
            }}
            className="bg-[#FF2E63] text-white px-6 py-3 rounded-xl font-black text-xs uppercase tracking-wider shadow-lg shadow-pink-200 hover:scale-105 active:scale-95 transition-all"
          >
            Claim 14-Day Free Trial
          </button>
        </div>
      </div>
    </div>
  );
};
