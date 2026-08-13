import React from 'react';
import { X, Bell, Zap, Award, CheckCircle } from 'lucide-react';
import { ActivityLog } from '../types';

interface NotificationsModalProps {
  isOpen: boolean;
  onClose: () => void;
  logs: ActivityLog[];
}

export const NotificationsModal: React.FC<NotificationsModalProps> = ({
  isOpen,
  onClose,
  logs,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-[32px] p-6 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-gray-100 text-gray-500 hover:text-black flex items-center justify-center font-bold"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-pink-50 text-pink-600 rounded-xl flex items-center justify-center">
            <Bell className="w-5 h-5 stroke-[2.5]" />
          </div>
          <div>
            <h3 className="text-xl font-black text-[#1D1D1F]">Notifications</h3>
            <p className="text-xs font-bold text-gray-400">Activity updates & milestones</p>
          </div>
        </div>

        <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
          {logs.map((log) => (
            <div
              key={log.id}
              className="p-3.5 bg-gray-50 rounded-2xl border border-gray-100 flex items-start gap-3"
            >
              <div className="w-8 h-8 rounded-xl bg-pink-100 text-[#FF2E63] flex items-center justify-center shrink-0 mt-0.5">
                <Zap className="w-4 h-4 fill-current" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#1D1D1F]">{log.message}</p>
                <span className="text-[10px] font-semibold text-gray-400">{log.time}</span>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={onClose}
          className="w-full mt-6 py-3 bg-black text-white rounded-xl font-black text-xs uppercase tracking-wider"
        >
          Mark All As Read
        </button>
      </div>
    </div>
  );
};
