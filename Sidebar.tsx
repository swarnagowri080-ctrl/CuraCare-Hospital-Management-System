import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  UserCheck, 
  Calendar, 
  Receipt, 
  FileText, 
  LogOut,
  Hospital
} from 'lucide-react';
import { User } from '../types';

export type ActiveTab = 'dashboard' | 'patients' | 'doctors' | 'appointments' | 'billing' | 'records';

interface SidebarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  currentUser: User;
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, currentUser, onLogout }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'patients', label: 'Patient Management', icon: Users },
    { id: 'doctors', label: 'Doctor Directory', icon: UserCheck },
    { id: 'appointments', label: 'Appointments', icon: Calendar },
    { id: 'billing', label: 'Billing & Invoices', icon: Receipt },
    { id: 'records', label: 'Medical Records', icon: FileText },
  ];

  return (
    <aside className="w-64 bg-[#FFFFFF] border-r border-[#EADDE0] flex flex-col shrink-0 select-none">
      {/* Brand Header */}
      <div className="h-16 px-6 border-b border-[#EADDE0] flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-[#B87580] text-white flex items-center justify-center font-bold shadow-sm">
          <Hospital size={20} />
        </div>
        <div>
          <div className="font-bold text-[#343039] text-base leading-tight">CuraCare</div>
          <div className="text-[11px] text-[#777078] font-mono">Java Desktop v4.2</div>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        <div className="px-3 pb-2 text-[10px] font-bold text-[#777078] uppercase tracking-wider">
          Main Modules
        </div>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as ActiveTab)}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition text-left ${
                isActive
                  ? 'bg-[#F5E5E5] text-[#B87580] font-semibold shadow-sm'
                  : 'text-[#343039] hover:bg-[#FAF7F7] hover:text-[#B87580]'
              }`}
            >
              <Icon size={18} className={isActive ? 'text-[#B87580]' : 'text-[#777078]'} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* User Info & Logout Footer */}
      <div className="p-4 border-t border-[#EADDE0] bg-[#FAF7F7]/50">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-9 h-9 rounded-full bg-[#B87580]/10 text-[#B87580] flex items-center justify-center font-bold text-sm border border-[#B87580]/30">
            {currentUser.fullName.charAt(0)}
          </div>
          <div className="overflow-hidden">
            <div className="font-semibold text-xs text-[#343039] truncate">{currentUser.fullName}</div>
            <div className="text-[11px] text-[#777078] truncate">{currentUser.role}</div>
          </div>
        </div>

        <button
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-2 py-2 px-3 bg-white border border-[#EADDE0] hover:border-[#C65D68] hover:text-[#C65D68] text-[#777078] text-xs font-medium rounded-lg transition shadow-2xs"
        >
          <LogOut size={14} />
          <span>Sign Out Session</span>
        </button>
      </div>
    </aside>
  );
};
