import React, { useState } from 'react';
import { Bell, Search, User as UserIcon, ShieldAlert, CheckCircle, Info, Minimize2, Maximize2, X, RefreshCw } from 'lucide-react';
import { Notification, User } from '../types';

interface TopNavProps {
  title: string;
  notifications: Notification[];
  currentUser: User;
  onRefreshData?: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({ title, notifications, currentUser, onRefreshData }) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [unreadList, setUnreadList] = useState<Notification[]>(notifications);

  const unreadCount = unreadList.filter(n => !n.read).length;

  const markAllRead = () => {
    setUnreadList(prev => prev.map(n => ({ ...n, read: true })));
  };

  return (
    <header className="h-16 bg-[#FFFFFF] border-b border-[#EADDE0] px-6 flex items-center justify-between shrink-0 select-none">
      {/* Desktop Window Title Bar Controls (Simulated Java Swing Frame) */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5 mr-2">
          <div className="w-3 h-3 rounded-full bg-[#C65D68] cursor-pointer" title="Close" onClick={() => alert("Application termination requested. Close browser tab to exit.")} />
          <div className="w-3 h-3 rounded-full bg-[#D49B52] cursor-pointer" title="Minimize" />
          <div className="w-3 h-3 rounded-full bg-[#4C9675] cursor-pointer" title="Maximize" />
        </div>
        <div className="h-4 w-px bg-[#EADDE0]" />
        <h2 className="text-lg font-bold text-[#343039] tracking-tight">{title}</h2>
      </div>

      {/* Right Toolbar */}
      <div className="flex items-center gap-4">
        {/* Global Search Bar */}
        <div className="relative hidden md:block w-64">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-[#777078]">
            <Search size={14} />
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search patients, doctors..."
            className="w-full pl-9 pr-4 py-1.5 bg-[#FAF7F7] border border-[#EADDE0] rounded-lg text-xs text-[#343039] focus:outline-none focus:border-[#B87580] transition"
          />
        </div>

        {/* Refresh button */}
        {onRefreshData && (
          <button
            onClick={onRefreshData}
            title="Refresh Database State"
            className="p-2 text-[#777078] hover:text-[#B87580] hover:bg-[#FAF7F7] rounded-lg transition"
          >
            <RefreshCw size={16} />
          </button>
        )}

        {/* Notification Bell */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 text-[#777078] hover:text-[#B87580] hover:bg-[#FAF7F7] rounded-lg transition relative"
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-[#C65D68] text-white rounded-full text-[10px] font-bold flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-[#EADDE0] py-2 z-50">
              <div className="px-4 py-2 border-b border-[#EADDE0] flex items-center justify-between">
                <span className="font-bold text-xs text-[#343039] uppercase tracking-wider">Hospital Alerts</span>
                {unreadCount > 0 && (
                  <button onClick={markAllRead} className="text-[11px] text-[#B87580] hover:underline font-medium">
                    Mark all read
                  </button>
                )}
              </div>
              <div className="max-h-72 overflow-y-auto divide-y divide-[#FAF7F7]">
                {unreadList.map((n) => (
                  <div key={n.id} className={`p-3 hover:bg-[#FAF7F7] transition ${!n.read ? 'bg-[#F5E5E5]/30' : ''}`}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-semibold text-xs text-[#343039]">{n.title}</span>
                      <span className="text-[10px] text-[#777078]">{n.timestamp}</span>
                    </div>
                    <p className="text-xs text-[#777078] leading-snug">{n.message}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Role Badge */}
        <div className="flex items-center gap-2 pl-3 border-l border-[#EADDE0]">
          <div className="w-8 h-8 rounded-lg bg-[#F5E5E5] text-[#B87580] flex items-center justify-center font-bold text-xs">
            {currentUser.role.charAt(0)}
          </div>
          <div className="hidden lg:block text-left">
            <div className="text-xs font-bold text-[#343039]">{currentUser.fullName}</div>
            <div className="text-[10px] text-[#777078] font-mono">{currentUser.department}</div>
          </div>
        </div>
      </div>
    </header>
  );
};
