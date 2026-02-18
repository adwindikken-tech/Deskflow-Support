
import React from 'react';
import { Zap, MessageSquare, BarChart2, Settings, LogOut, User, Table } from 'lucide-react';

interface SidebarProps {
  page: string;
  setPage: (p: string) => void;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ page, setPage, onLogout }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Support', icon: MessageSquare },
    { id: 'sheet', label: 'Operations', icon: Table },
    { id: 'automations', label: 'Automations', icon: Zap },
    { id: 'analytics', label: 'Analytics', icon: BarChart2 },
  ];

  return (
    <div className="w-[80px] bg-white/80 backdrop-blur-xl border-r border-slate-200/50 flex flex-col h-full items-center py-8 z-50 transition-all duration-500">
      <div 
        className="mb-12 cursor-pointer group relative" 
        onClick={() => setPage('dashboard')}
      >
        <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.4)] group-hover:shadow-[0_12px_24px_-8px_rgba(37,99,235,0.6)] group-hover:scale-105 group-active:scale-95 transition-all duration-300 ease-out">
          <Zap size={24} fill="currentColor" className="group-hover:rotate-12 transition-transform duration-300" />
        </div>
      </div>
      
      <nav className="flex-1 space-y-6 w-full px-4 flex flex-col items-center">
        {menuItems.map((item, idx) => (
          <button 
            key={item.id} 
            onClick={() => setPage(item.id)}
            style={{ animationDelay: `${idx * 50}ms` }}
            className={`group relative p-3 rounded-2xl transition-all duration-300 ease-out animate-enter ${
              page === item.id 
                ? 'bg-slate-900 text-white shadow-lg shadow-slate-200 scale-100' 
                : 'text-slate-400 hover:text-slate-900 hover:bg-slate-50 hover:scale-105 active:scale-90'
            }`}
          >
            <item.icon size={22} strokeWidth={page === item.id ? 2.5 : 2} className="transition-all" />
            
            {/* Tooltip */}
            <div className="absolute left-14 bg-slate-900 text-white text-[10px] font-bold px-3 py-1.5 rounded-lg opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 pointer-events-none transition-all duration-200 whitespace-nowrap uppercase tracking-widest z-[100] shadow-xl">
              {item.label}
              <div className="absolute left-0 top-1/2 -translate-x-1 -translate-y-1/2 w-2 h-2 bg-slate-900 rotate-45"></div>
            </div>
          </button>
        ))}
      </nav>
      
      <div className="flex flex-col gap-6 items-center border-t border-slate-100 pt-8 w-full animate-enter delay-300">
        <button className="text-slate-400 hover:text-slate-900 hover:rotate-90 transition-all duration-500 p-2 rounded-xl hover:bg-slate-50">
          <Settings size={22} />
        </button>
        <div className="w-9 h-9 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center overflow-hidden cursor-pointer hover:ring-4 hover:ring-blue-50 transition-all duration-300 hover:scale-105">
          <User size={16} className="text-slate-400" />
        </div>
        <button onClick={onLogout} className="text-slate-300 hover:text-rose-500 hover:bg-rose-50 p-2 rounded-xl transition-all duration-300 active:scale-90">
          <LogOut size={20} />
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
