
import React from 'react';
import { MessageSquare, Sparkles, Terminal } from 'lucide-react';
import { Ticket } from '../types';
import { CUSTOMERS } from '../constants';

const TicketDetail: React.FC<{ ticket: Ticket | null }> = ({ ticket }) => {
  if (!ticket) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center bg-[#F9FAFB] p-12 text-center animate-enter">
        <div className="w-20 h-20 rounded-[2rem] bg-white shadow-xl shadow-slate-100 border border-slate-100 flex items-center justify-center mb-6 animate-pulse">
          <MessageSquare size={32} className="text-slate-300" />
        </div>
        <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest">Select a ticket to view details</h3>
      </div>
    );
  }

  const customer = CUSTOMERS.find(c => c.id === ticket.customerId);

  return (
    <div className="flex-1 flex flex-col bg-[#F9FAFB] overflow-hidden relative border-r border-slate-100">
      {/* Header */}
      <div className="h-20 flex items-center justify-between px-8 bg-white/80 backdrop-blur-md border-b border-slate-100 shrink-0 sticky top-0 z-20">
        <div className="flex items-center gap-5 animate-enter">
          <div className="w-11 h-11 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 text-white flex items-center justify-center font-black text-sm shadow-lg shadow-blue-200">
            {customer?.name.charAt(0)}
          </div>
          <div>
            <h2 className="text-base font-black text-slate-900 tracking-tight">{customer?.name}</h2>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{ticket.id}</span>
              <span className="w-1 h-1 rounded-full bg-slate-300"></span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{ticket.channel}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4 animate-enter delay-100">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-[10px] font-black uppercase tracking-widest text-blue-600 shadow-sm">
            <Sparkles size={12} className="text-blue-500" />
            AI Confidence: {ticket.confidence}%
          </div>
        </div>
      </div>

      {/* Messages Stream */}
      <div className="flex-1 overflow-y-auto p-8 space-y-8 scroll-smooth">
        {ticket.messages.map((msg, i) => {
          const isAgent = msg.from === 'agent';
          const isSystem = msg.from === 'system';

          if (isSystem) {
            return (
              <div key={i} className="flex justify-center items-center gap-4 animate-enter" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="h-px bg-slate-200 flex-1"></div>
                <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-[0.15em]">
                  <Terminal size={12} /> {msg.text}
                </div>
                <div className="h-px bg-slate-200 flex-1"></div>
              </div>
            );
          }

          return (
            <div 
              key={i} 
              className={`flex ${isAgent ? 'justify-end' : 'justify-start'} animate-enter`}
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className={`max-w-[85%] group`}>
                 {/* iMessage Style Bubble */}
                 <div className={`px-5 py-3 text-[15px] leading-relaxed tracking-tight shadow-sm transition-all duration-300 hover:shadow-md ${
                   isAgent 
                    ? 'bg-[#007AFF] text-white rounded-[20px] rounded-br-none' 
                    : 'bg-[#E9E9EB] text-slate-900 rounded-[20px] rounded-bl-none'
                 }`}>
                   {msg.text}
                   
                   {msg.attachments?.length > 0 && (
                     <div className="mt-4 flex flex-wrap gap-2">
                       {msg.attachments.map((at, j) => (
                         <div key={j} className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-xl border backdrop-blur-sm ${
                           isAgent ? 'bg-white/20 border-white/10 text-white' : 'bg-white/50 border-black/5 text-slate-600'
                         }`}>
                           {at}
                         </div>
                       ))}
                     </div>
                   )}
                 </div>
                 
                 {/* Timestamp */}
                 <div className={`mt-2 flex items-center gap-2 text-[10px] font-bold text-slate-300 uppercase tracking-widest ${isAgent ? 'justify-end mr-1' : 'justify-start ml-1'}`}>
                    {isAgent ? 'Deskflow AI' : customer?.name} • {msg.time}
                 </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TicketDetail;
