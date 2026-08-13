import React from 'react';
import { X, TrendingUp, Zap, Award, Calendar, CheckCircle2 } from 'lucide-react';
import { ActivityLog } from '../types';

interface AnalyticsModalProps {
  isOpen: boolean;
  onClose: () => void;
  streakDays: number;
  pulseScore: number;
  activityLogs: ActivityLog[];
}

export const AnalyticsModal: React.FC<AnalyticsModalProps> = ({
  isOpen,
  onClose,
  streakDays,
  pulseScore,
  activityLogs,
}) => {
  if (!isOpen) return null;

  const weeklyData = [
    { day: 'Mon', hours: 3.5, active: true },
    { day: 'Tue', hours: 4.2, active: true },
    { day: 'Wed', hours: 2.8, active: true },
    { day: 'Thu', hours: 5.0, active: true },
    { day: 'Fri', hours: 3.8, active: true },
    { day: 'Sat', hours: 4.5, active: true },
    { day: 'Sun', hours: 2.0, active: true },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-2xl rounded-[36px] p-6 sm:p-10 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-10 h-10 rounded-full bg-gray-100 text-gray-500 hover:text-black flex items-center justify-center font-bold transition-colors"
        >
          <X className="w-5 h-5 stroke-[2.5]" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-gradient-to-tr from-[#FF0080] to-[#7928CA] rounded-2xl flex items-center justify-center text-white shadow-lg shadow-pink-200">
            <TrendingUp className="w-6 h-6 stroke-[2.5]" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-[#1D1D1F]">Pulse Analytics</h2>
            <p className="text-xs font-bold text-gray-400">12-Day Consistency Stream</p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-pink-50 rounded-2xl p-4 border border-pink-100">
            <span className="text-[10px] font-black uppercase text-pink-500 tracking-wider">
              Pulse Score
            </span>
            <p className="text-3xl font-black text-pink-600 mt-1">{pulseScore}</p>
            <span className="text-[10px] font-bold text-pink-400">+12% this week</span>
          </div>

          <div className="bg-blue-50 rounded-2xl p-4 border border-blue-100">
            <span className="text-[10px] font-black uppercase text-blue-500 tracking-wider">
              Streak
            </span>
            <p className="text-3xl font-black text-blue-600 mt-1">{streakDays} Days</p>
            <span className="text-[10px] font-bold text-blue-400">Personal record!</span>
          </div>

          <div className="bg-purple-50 rounded-2xl p-4 border border-purple-100 col-span-2 sm:col-span-1">
            <span className="text-[10px] font-black uppercase text-purple-500 tracking-wider">
              Focus Hours
            </span>
            <p className="text-3xl font-black text-purple-600 mt-1">25.8 hrs</p>
            <span className="text-[10px] font-bold text-purple-400">Avg 3.7h/day</span>
          </div>
        </div>

        {/* Weekly Chart Visual */}
        <div className="bg-gray-50 rounded-2xl p-6 mb-8 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-gray-400" />
              <span className="text-xs font-black text-[#1D1D1F] uppercase tracking-wider">
                Weekly Creative Output
              </span>
            </div>
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full">
              7/7 Active Days
            </span>
          </div>

          <div className="flex items-end justify-between gap-2 h-32 pt-4">
            {weeklyData.map((d, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full bg-gray-200 rounded-xl h-24 relative flex items-end overflow-hidden">
                  <div
                    className="w-full bg-gradient-to-t from-[#4D77FF] to-[#FF3E83] rounded-xl transition-all duration-500"
                    style={{ height: `${(d.hours / 5) * 100}%` }}
                  />
                </div>
                <span className="text-[11px] font-bold text-gray-500">{d.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Activity Stream */}
        <div>
          <h3 className="text-sm font-black text-[#1D1D1F] uppercase tracking-wider mb-4 flex items-center gap-2">
            <Zap className="w-4 h-4 text-orange-500" />
            Recent Pulse Logs
          </h3>
          <div className="space-y-3 max-h-40 overflow-y-auto pr-1">
            {activityLogs.map((log) => (
              <div
                key={log.id}
                className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100 text-xs font-semibold"
              >
                <div className="w-2 h-2 rounded-full bg-[#FF2E63]" />
                <span className="flex-1 text-gray-700">{log.message}</span>
                <span className="text-[10px] font-bold text-gray-400 whitespace-nowrap">
                  {log.time}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex justify-end">
          <button
            onClick={onClose}
            className="bg-[#1D1D1F] text-white px-8 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-black transition-colors"
          >
            Close Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};
