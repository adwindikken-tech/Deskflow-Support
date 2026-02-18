
import React from 'react';
import { CATEGORIES } from '../constants';
import { Ticket } from '../types';

interface CategorySidebarProps {
  selected: string;
  onSelect: (id: string) => void;
  tickets: Ticket[];
}

const CategorySidebar: React.FC<CategorySidebarProps> = ({ selected, onSelect, tickets }) => {
  return (
    <div className="w-[260px] bg-white/50 backdrop-blur-sm border-r border-slate-100 flex flex-col pt-10 px-4 transition-all duration-500">
      <h2 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-6 px-4 animate-enter">Workspace</h2>
      
      <div className="space-y-1">
        {CATEGORIES.map((cat, idx) => {
          const Icon = cat.icon;
          const isSelected = selected === cat.id;
          
          // Count Logic
          let count = 0;
          if (cat.id === 'mine') {
            count = tickets.filter(t => t.assignedTo === 'me' && t.status !== 'resolved').length;
          } else if (cat.id === 'all_tickets') {
            count = tickets.length;
          } else if (cat.id === 'closed') {
            count = tickets.filter(t => t.status === 'resolved').length;
          } else {
            // Category Queues (Unassigned only)
            count = tickets.filter(t => t.category === cat.id && t.status !== 'resolved' && t.assignedTo === null).length;
          }
          
          return (
            <button 
              key={cat.id} 
              onClick={() => onSelect(cat.id)}
              style={{ animationDelay: `${idx * 30}ms` }}
              className={`group w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ease-out animate-enter active:scale-[0.98] ${
                isSelected 
                  ? 'bg-white shadow-[0_4px_12px_-2px_rgba(0,0,0,0.05)] text-blue-700 translate-x-1' 
                  : 'text-slate-500 hover:bg-white/60 hover:text-slate-800'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`transition-transform duration-300 ${isSelected ? 'scale-110' : 'group-hover:scale-110'}`}>
                   <Icon size={16} strokeWidth={isSelected ? 2.5 : 2} className={isSelected ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-600'} />
                </div>
                <span className="tracking-tight">{cat.name}</span>
              </div>
              {count > 0 && (
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md transition-all duration-300 ${
                  isSelected 
                    ? 'bg-blue-50 text-blue-600' 
                    : 'bg-slate-100 text-slate-400 group-hover:bg-slate-200'
                }`}>
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CategorySidebar;
