import React from 'react';
import { Home, BarChart2, Box, Users, Settings, Bell } from 'lucide-react';
import { NavTab } from '../types';

interface SidebarProps {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  unreadCount?: number;
  onOpenNotifications?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  unreadCount = 2,
  onOpenNotifications,
}) => {
  const navItems = [
    { id: 'dashboard' as NavTab, label: 'Dashboard', icon: Home },
    { id: 'analytics' as NavTab, label: 'Analytics', icon: BarChart2 },
    { id: 'projects' as NavTab, label: 'Projects', icon: Box },
    { id: 'community' as NavTab, label: 'Community', icon: Users },
  ];

  return (
    <aside className="w-20 md:w-24 bg-white border-r border-gray-100 flex flex-col items-center py-8 md:py-10 space-y-8 md:space-y-10 shrink-0 z-20">
      {/* Brand Logo */}
      <button 
        onClick={() => setActiveTab('dashboard')} 
        className="w-12 h-12 bg-gradient-to-tr from-[#FF0080] to-[#7928CA] rounded-2xl flex items-center justify-center shadow-lg shadow-pink-200 transition-transform hover:scale-105 active:scale-95"
        title="Vibrant Pulse Dashboard"
      >
        <div className="w-6 h-6 border-4 border-white rounded-full" />
      </button>

      {/* Navigation Links */}
      <nav className="flex flex-col space-y-6 md:space-y-8">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              title={item.label}
              className={`relative w-10 h-10 flex items-center justify-center rounded-xl transition-all duration-200 ${
                isActive
                  ? 'bg-pink-50 text-pink-600 shadow-sm scale-105'
                  : 'text-gray-300 hover:text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Icon className="w-5 h-5 stroke-[2.5]" />
              {isActive && (
                <span className="absolute -left-3 top-1/2 -translate-y-1/2 w-1.5 h-6 bg-[#FF2E63] rounded-r-full" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer Actions / Avatar */}
      <div className="mt-auto flex flex-col items-center space-y-6">
        {onOpenNotifications && (
          <button
            onClick={onOpenNotifications}
            className="relative w-10 h-10 flex items-center justify-center text-gray-300 hover:text-pink-600 transition-colors"
            title="Notifications"
          >
            <Bell className="w-5 h-5 stroke-[2.5]" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-[#FF2E63] border-2 border-white rounded-full" />
            )}
          </button>
        )}

        <button
          onClick={() => setActiveTab('settings')}
          className={`w-10 h-10 flex items-center justify-center rounded-xl transition-colors ${
            activeTab === 'settings' ? 'bg-pink-50 text-pink-600' : 'text-gray-300 hover:text-gray-600'
          }`}
          title="Settings"
        >
          <Settings className="w-5 h-5 stroke-[2.5]" />
        </button>

        {/* User Profile Avatar */}
        <div 
          onClick={() => setActiveTab('settings')}
          className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 border-2 border-white shadow-md flex items-center justify-center text-white font-bold text-sm cursor-pointer hover:scale-105 transition-transform"
          title="Jordan Vance (JD)"
        >
          JD
        </div>
      </div>
    </aside>
  );
};
