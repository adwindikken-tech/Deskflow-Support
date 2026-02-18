
import React, { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { Ticket } from '../types';
import { CUSTOMERS } from '../constants';

interface TicketListProps {
  tickets: Ticket[];
  selected: string | null;
  onSelect: (id: string) => void;
  category: string;
}

const TicketList: React.FC<TicketListProps> = ({ tickets, selected, onSelect, category }) => {
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    let f = tickets.filter(t => {
      if (category === 'mine') return t.assignedTo === 'me' && t.status !== 'resolved';
      if (category === 'all_tickets') return true; // Show everything
      if (category === 'closed') return t.status === 'resolved';
      
      // For specific categories (WISMO, Refund), only show UNASSIGNED (The Queue)
      return t.category === category && t.status !== 'resolved' && t.assignedTo === null;
    });
    
    if (search) {
      const s = search.toLowerCase();
      f = f.filter(t => t.subject.toLowerCase().includes(s) || CUSTOMERS.find(c => c.id === t.customerId)?.name.toLowerCase().includes(s));
    }
    // Sort by Date (newest first)
    return f.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [tickets, category, search]);

  return (
    <div className="w-[340px] bg-white border-r border-slate-100 flex flex-col h-full overflow-hidden transition-all duration-500 z-10">
      <div className="p-6 border-b border-slate-50 z-20 bg-white/80 backdrop-blur-md sticky top-0">
        <div className="relative group">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-500 transition-colors duration-300" />
          <input 
            value={search} 
            onChange={e => setSearch(e.target.value)}
            placeholder="Search stream..." 
            className="w-full pl-11 pr-4 py-3.5 bg-slate-50 hover:bg-slate-100 focus:bg-white rounded-2xl border border-transparent focus:border-blue-100 focus:ring-4 focus:ring-blue-500/10 transition-all duration-300 text-sm font-medium placeholder:text-slate-400 outline-none"
          />
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center pt-20 text-slate-400">
             <div className="text-[10px] font-bold uppercase tracking-widest opacity-60">No tickets found</div>
          </div>
        ) : (
          filtered.map((t, idx) => {
            const customer = CUSTOMERS.find(c => c.id === t.customerId);
            const isSelected = selected === t.id;
            return (
              <button 
                key={t.id} 
                onClick={() => onSelect(t.id)}
                style={{ animationDelay: `${idx * 50}ms` }}
                className={`group w-full p-5 text-left rounded-2xl border transition-all duration-300 ease-out animate-enter ${
                  isSelected 
                    ? 'bg-blue-600 border-blue-600 shadow-[0_8px_20px_-6px_rgba(37,99,235,0.4)] scale-[1.02] z-10' 
                    : 'bg-white border-transparent hover:border-slate-100 hover:shadow-lg hover:shadow-slate-200/50 hover:-translate-y-0.5'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className={`font-bold text-sm tracking-tight truncate flex-1 transition-colors ${isSelected ? 'text-white' : 'text-slate-900'}`}>
                    {customer?.name}
                  </span>
                  <span className={`text-[10px] font-bold uppercase ml-2 tracking-widest transition-colors ${isSelected ? 'text-blue-200' : 'text-slate-300'}`}>
                    {new Date(t.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <p className={`text-[13px] leading-relaxed line-clamp-2 transition-colors ${isSelected ? 'text-blue-100 font-medium' : 'text-slate-500 group-hover:text-slate-600'}`}>
                  {t.subject}
                </p>
                <div className="mt-4 flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full shadow-sm transition-all ${
                    t.status === 'open' ? 'bg-amber-400 shadow-amber-400/50' : 
                    t.status === 'pending' ? 'bg-blue-400 shadow-blue-400/50' :
                    'bg-emerald-400 shadow-emerald-400/50'
                  }`} />
                  <span className={`text-[10px] font-black uppercase tracking-widest transition-colors ${isSelected ? 'text-blue-200' : 'text-slate-400'}`}>
                    {t.status}
                  </span>
                  {t.assignedTo === 'me' && (
                    <span className={`ml-auto text-[9px] font-bold px-1.5 py-0.5 rounded border ${isSelected ? 'bg-blue-500 border-blue-400 text-white' : 'bg-slate-50 border-slate-100 text-slate-400'}`}>
                      Yours
                    </span>
                  )}
                </div>
              </button>
            );
          })
        )}
      </div>
    </div>
  );
};

export default TicketList;
