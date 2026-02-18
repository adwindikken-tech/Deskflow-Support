
import React, { useState, useContext } from 'react';
import { 
  Plus, ToggleLeft, ToggleRight, Search, Zap, 
  Trash2, Edit3, Sparkles, BrainCircuit, X,
  AlertCircle, ChevronRight, Loader2, CheckCircle
} from 'lucide-react';
import { INITIAL_RULES } from '../constants';
import { AppContext } from '../AppContext';

const AutomationsPage: React.FC = () => {
  const [rules, setRules] = useState(INITIAL_RULES);
  const [isAdding, setIsAdding] = useState(false);
  const [isTriageRunning, setIsTriageRunning] = useState(false);
  const { showToast } = useContext(AppContext);

  const toggle = (id: string) => {
    setRules(prev => prev.map(r => r.id === id ? { ...r, enabled: !r.enabled } : r));
    showToast('Automation updated', 'success');
  };

  const deleteRule = (id: string) => {
    setRules(prev => prev.filter(r => r.id !== id));
    showToast('Rule removed', 'info');
  };

  const runTriage = async () => {
    setIsTriageRunning(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsTriageRunning(false);
    showToast('AI Triage Complete: 12 tickets re-classified', 'success');
  };

  return (
    <div className="flex-1 bg-slate-50 p-8 lg:p-12 overflow-y-auto relative">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></div>
              <span className="text-blue-600 text-[10px] font-black uppercase tracking-[0.2em]">Automation Engine v2</span>
            </div>
            <h1 className="text-4xl font-black text-slate-800 tracking-tight leading-none mb-3">Workflows</h1>
            <p className="text-slate-500 font-medium text-lg tracking-tight">Manage AI classifications, sentiment analysis, and triage logic.</p>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={runTriage}
              disabled={isTriageRunning}
              className="flex items-center gap-2.5 px-6 py-4 rounded-2xl bg-white border border-slate-200 text-slate-700 font-black text-[10px] uppercase tracking-widest hover:bg-slate-50 transition-all shadow-sm active:scale-95 disabled:opacity-50"
            >
              {isTriageRunning ? <Loader2 size={16} className="animate-spin text-blue-600"/> : <BrainCircuit size={16} className="text-blue-600" />}
              {isTriageRunning ? 'Analyzing...' : 'Run AI Triage'}
            </button>
            <button 
              onClick={() => setIsAdding(true)}
              className="flex items-center gap-3 px-8 py-4 rounded-[2rem] bg-blue-600 text-white font-black text-xs uppercase tracking-widest hover:bg-blue-700 shadow-xl shadow-blue-100 transition-all active:scale-[0.98]"
            >
              <Plus size={20}/>
              New Logic Rule
            </button>
          </div>
        </div>

        {/* AI Sentiment Highlight Card */}
        <div className="mb-8 p-6 rounded-[2.5rem] bg-slate-900 text-white relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
            <Sparkles size={80}/>
          </div>
          <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-6">
            <div className="w-16 h-16 rounded-[1.5rem] bg-blue-500 flex items-center justify-center shadow-lg shrink-0">
              <BrainCircuit size={32}/>
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-black tracking-tight mb-1">AI Sentiment Analysis is Live</h3>
              <p className="text-slate-400 text-sm font-medium max-w-lg">Automatically tag tickets as "High Priority" when Deskflow detects frustration or urgency in customer messages.</p>
            </div>
            <button className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-black text-[10px] uppercase tracking-widest border border-white/10 transition-all">
              Configure Thresholds
            </button>
          </div>
        </div>

        <div className="grid gap-6">
          {rules.map(rule => (
            <div 
              key={rule.id} 
              className={`bg-white rounded-[2.5rem] p-8 border shadow-sm transition-all duration-300 group ${
                rule.enabled ? 'border-blue-100' : 'opacity-60 border-slate-100 grayscale-[0.5]'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg transition-colors ${
                      rule.enabled ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-400'
                    }`}>
                      {rule.name.includes('AI') ? <Sparkles size={22} fill={rule.enabled ? 'white' : 'transparent'}/> : <Zap size={22} fill={rule.enabled ? 'white' : 'transparent'}/>}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-black text-xl text-slate-800 tracking-tight">{rule.name}</h3>
                        {rule.name.includes('AI') && (
                          <span className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-blue-50 text-blue-600 text-[8px] font-black uppercase tracking-widest">
                            <Sparkles size={8} /> AI Active
                          </span>
                        )}
                      </div>
                      <p className="text-slate-400 font-bold text-[10px] uppercase tracking-widest mt-0.5">Rule ID: {rule.id}</p>
                    </div>
                  </div>
                  <p className="text-slate-500 font-medium mb-6 text-base leading-relaxed">{rule.desc}</p>
                  
                  <div className="flex flex-wrap gap-4">
                    <div className="flex flex-col gap-1.5 min-w-[200px]">
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                        <ChevronRight size={10} className="text-blue-500" /> If Triggered By
                      </span>
                      <div className="px-4 py-3 rounded-xl bg-slate-50 border border-slate-100 text-slate-700 text-xs font-bold shadow-sm">
                        {rule.condition}
                      </div>
                    </div>
                    <div className="flex flex-col gap-1.5 min-w-[200px]">
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                        <ChevronRight size={10} className="text-emerald-500" /> Then Execute
                      </span>
                      <div className="px-4 py-3 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-700 text-xs font-bold shadow-sm">
                        {rule.action}
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col items-end gap-12">
                  <button 
                    onClick={() => toggle(rule.id)} 
                    className={`transition-colors duration-300 ${rule.enabled ? 'text-blue-600' : 'text-slate-300'}`}
                  >
                    {rule.enabled ? <ToggleRight size={48} strokeWidth={1}/> : <ToggleLeft size={48} strokeWidth={1}/>}
                  </button>
                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-3 rounded-2xl bg-slate-50 text-slate-400 hover:text-blue-600 transition-colors">
                      <Edit3 size={18}/>
                    </button>
                    <button 
                      onClick={() => deleteRule(rule.id)}
                      className="p-3 rounded-2xl bg-rose-50 text-rose-400 hover:text-rose-600 transition-colors"
                    >
                      <Trash2 size={18}/>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* New Rule Modal */}
      {isAdding && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-6 animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-xl rounded-[3rem] shadow-2xl overflow-hidden flex flex-col animate-in slide-in-from-bottom-8 duration-500">
            <div className="p-8 lg:p-10 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-lg">
                  <Plus size={24}/>
                </div>
                <div>
                  <h2 className="text-2xl font-black text-slate-800 tracking-tight leading-none">New Automation</h2>
                  <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-2">Define logic flow</p>
                </div>
              </div>
              <button 
                onClick={() => setIsAdding(false)}
                className="w-10 h-10 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 transition-colors"
              >
                <X size={24}/>
              </button>
            </div>
            
            <div className="p-10 space-y-8 overflow-y-auto max-h-[70vh]">
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Rule Name</label>
                <input 
                  type="text" 
                  placeholder="e.g. VIP Urgent Triage" 
                  className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-600 transition-all font-bold"
                />
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Trigger Type</label>
                <div className="grid grid-cols-2 gap-3">
                  <button className="p-5 rounded-2xl border-2 border-blue-600 bg-blue-50 text-blue-700 font-bold flex flex-col items-center gap-3">
                    <Zap size={24}/>
                    <span className="text-xs">Keywords</span>
                  </button>
                  <button className="p-5 rounded-2xl border-2 border-slate-100 bg-slate-50 text-slate-500 hover:border-blue-200 hover:bg-white transition-all font-bold flex flex-col items-center gap-3">
                    <BrainCircuit size={24}/>
                    <span className="text-xs">AI Sentiment</span>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Condition</label>
                <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 flex items-center gap-4">
                  <span className="text-xs font-black text-slate-400">IF MSG CONTAINS</span>
                  <input 
                    type="text" 
                    placeholder="broken, crack, shatter..." 
                    className="flex-1 bg-transparent border-none text-slate-800 font-bold focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Resulting Action</label>
                <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100 flex items-center gap-4">
                  <span className="text-xs font-black text-emerald-600">THEN DO</span>
                  <select className="flex-1 bg-transparent border-none text-emerald-700 font-bold focus:outline-none cursor-pointer">
                    <option>Assign Category: Damaged</option>
                    <option>Set Priority: Critical</option>
                    <option>Escalate to Tier 2</option>
                    <option>Apply Tag: Urgent</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="p-10 bg-slate-50 border-t border-slate-100">
              <button 
                onClick={() => {
                  setIsAdding(false);
                  showToast('New rule successfully integrated into triage flow', 'success');
                }}
                className="w-full py-5 rounded-3xl bg-blue-600 text-white font-black text-sm uppercase tracking-[0.2em] shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all active:scale-[0.98]"
              >
                Deploy Rule
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AutomationsPage;
