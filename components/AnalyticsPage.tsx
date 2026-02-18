
import React, { useMemo, useContext, useState, useEffect } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, 
  ResponsiveContainer, PieChart, Pie, Cell,
  AreaChart, Area, CartesianGrid
} from 'recharts';
import { 
  MessageCircle, Sparkles, TrendingUp, 
  FileSpreadsheet, Download, ShieldCheck, 
  Search, ArrowUpRight, Clock, ChevronDown, RefreshCw,
  Lightbulb, ShieldAlert, Zap, CheckCircle2, ChevronRight
} from 'lucide-react';
import { AppContext } from '../AppContext';
import { CATEGORIES, ORDERS, CUSTOMERS } from '../constants';
import { getWebsiteOptimizationAdvice, OptimizationAdvice } from '../services/geminiService';

const AnalyticsPage: React.FC = () => {
  const { tickets } = useContext(AppContext);
  const [dateRange, setDateRange] = useState('7d');
  const [adviceList, setAdviceList] = useState<OptimizationAdvice[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Custom Tooltip for Recharts
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900/95 backdrop-blur-md border border-white/10 p-4 rounded-2xl shadow-2xl">
          <p className="text-[10px] font-black uppercase tracking-widest text-blue-400 mb-2">{label}</p>
          {payload.map((entry: any, index: number) => (
            <div key={index} className="flex items-center justify-between gap-8 mb-1">
              <span className="text-white/60 text-xs font-medium">{entry.name}:</span>
              <span className="text-white font-black text-xs">{entry.value}</span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  const fetchAdvice = async () => {
    setIsAnalyzing(true);
    const advice = await getWebsiteOptimizationAdvice(tickets);
    setAdviceList(advice);
    setIsAnalyzing(false);
  };

  useEffect(() => {
    fetchAdvice();
  }, [tickets.length]);

  const filteredTickets = useMemo(() => {
    const now = new Date();
    return tickets.filter(t => {
      const ticketDate = new Date(t.createdAt);
      const diffDays = (now.getTime() - ticketDate.getTime()) / (1000 * 3600 * 24);
      if (dateRange === '24h') return diffDays <= 1;
      if (dateRange === '7d') return diffDays <= 7;
      return true;
    });
  }, [tickets, dateRange]);

  const stats = useMemo(() => {
    const res = filteredTickets.filter(t => t.status === 'resolved');
    return {
      total: filteredTickets.length,
      resolved: res.length,
      autoRate: Math.round((res.length / Math.max(filteredTickets.length, 1)) * 100),
      avgTime: "42m",
      csat: "4.8/5"
    };
  }, [filteredTickets]);

  const categoryData = useMemo(() => {
    const counts: Record<string, number> = {};
    filteredTickets.forEach(t => {
      const name = CATEGORIES.find(c => c.id === t.category)?.name || 'Other';
      counts[name] = (counts[name] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ 
      name: name.length > 15 ? name.slice(0, 15) + '...' : name, 
      value 
    }));
  }, [filteredTickets]);

  const trendData = useMemo(() => [
    { date: 'Mon', inflow: 42, resolved: 38 },
    { date: 'Tue', inflow: 58, resolved: 52 },
    { date: 'Wed', inflow: 45, resolved: 44 },
    { date: 'Thu', inflow: 61, resolved: 58 },
    { date: 'Fri', inflow: 75, resolved: 68 },
    { date: 'Sat', inflow: 32, resolved: 30 },
    { date: 'Sun', inflow: 28, resolved: 27 },
  ], []);

  const issueReport = useMemo(() => {
    return filteredTickets
      .filter(t => ['damaged', 'refund', 'return', 'cancel'].includes(t.category))
      .map(t => {
        const customer = CUSTOMERS.find(c => c.id === t.customerId);
        const order = ORDERS.find(o => o.id === t.orderId);
        const mockProduct = t.category === 'damaged' ? 'Premium Headphones' : 
                          t.category === 'return' ? 'Luxe Smartwatch' : 
                          'Assorted Accessories';
        const mockSolution = t.status === 'resolved' ? 'Refund Processed' : 'Triage Required';

        return {
          id: t.id,
          orderId: t.orderId,
          customerName: customer?.name || 'Unknown',
          issue: CATEGORIES.find(c => c.id === t.category)?.name || 'Problem',
          product: mockProduct,
          value: order?.total || 0,
          status: t.status,
          solution: mockSolution
        };
      });
  }, [filteredTickets]);

  const COLORS = ['#3b82f6', '#8b5cf6', '#f59e0b', '#ef4444', '#10b981', '#ec4899', '#14b8a6'];

  return (
    <div className="flex-1 bg-slate-50 p-6 lg:p-12 overflow-y-auto scroll-smooth">
      <div className="max-w-6xl mx-auto space-y-8 lg:space-y-12 pb-20">
        
        {/* Header with Date Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-blue-600 w-8 h-1 rounded-full"></span>
              <span className="text-blue-600 text-[10px] font-black uppercase tracking-[0.2em]">Insights Engine</span>
            </div>
            <h1 className="text-3xl lg:text-4xl font-black text-slate-800 tracking-tight leading-none">Operational Metrics</h1>
            <p className="text-slate-400 font-medium text-sm lg:text-lg mt-2 lg:mt-3 tracking-tight">AI-augmented heuristics and automated efficiency auditing.</p>
          </div>
          
          <div className="flex items-center gap-3 self-start lg:self-auto">
            <div className="relative">
              <select 
                value={dateRange} 
                onChange={(e) => setDateRange(e.target.value)}
                className="appearance-none bg-white px-5 py-3 pr-12 rounded-2xl shadow-sm border border-slate-200 text-xs font-black text-slate-800 uppercase tracking-widest focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all cursor-pointer"
              >
                <option value="24h">Last 24 Hours</option>
                <option value="7d">Last 7 Days</option>
                <option value="30d">Last 30 Days</option>
              </select>
              <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            </div>
            <button className="p-3 bg-white rounded-2xl border border-slate-200 shadow-sm text-slate-400 hover:text-blue-600 transition-all">
              <Download size={18}/>
            </button>
          </div>
        </div>

        {/* REFINED: AI Proactive Optimization Section */}
        <div className="bg-white rounded-[2.5rem] p-8 lg:p-10 border border-blue-100 shadow-[0_20px_60px_rgba(37,99,235,0.04)] relative overflow-hidden">
          <div className="absolute top-0 right-0 p-12 opacity-[0.02] pointer-events-none select-none">
            <Sparkles size={160} className="text-blue-600" />
          </div>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 relative z-10">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-[20px] bg-blue-600 text-white flex items-center justify-center shadow-xl shadow-blue-100">
                <Lightbulb size={28} />
              </div>
              <div>
                <h3 className="font-black text-slate-800 text-xl tracking-tight leading-none">Proactive Optimization</h3>
                <p className="text-blue-500 text-[10px] font-black uppercase tracking-[0.2em] mt-2">AI-Synthesized Prevention Strategy</p>
              </div>
            </div>
            <button 
              onClick={fetchAdvice}
              disabled={isAnalyzing}
              className="flex items-center gap-3 px-6 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-500 text-[10px] font-black uppercase tracking-widest hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-all disabled:opacity-50 group"
            >
              <RefreshCw size={14} className={isAnalyzing ? 'animate-spin' : 'group-hover:rotate-180 transition-transform duration-700'} />
              {isAnalyzing ? 'Recalculating Insights...' : 'Recalibrate Advice'}
            </button>
          </div>

          <div className="relative z-10">
            {isAnalyzing ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[1, 2, 3].map(i => (
                  <div key={i} className="bg-slate-50/50 rounded-[2rem] h-[260px] border border-slate-100 animate-pulse"></div>
                ))}
              </div>
            ) : adviceList.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {adviceList.map((advice, i) => (
                  <div 
                    key={i} 
                    className="bg-white p-8 rounded-[2rem] border border-slate-100 flex flex-col hover:border-blue-300 hover:shadow-2xl hover:shadow-blue-500/5 hover:-translate-y-1.5 transition-all duration-300 group"
                  >
                    <div className="flex items-start justify-between mb-6">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-[11px] font-black group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        0{i + 1}
                      </div>
                      <span className={`px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest ${
                        advice.impact_score === 'High' ? 'bg-emerald-50 text-emerald-600' : 
                        advice.impact_score === 'Medium' ? 'bg-amber-50 text-amber-600' : 
                        'bg-slate-50 text-slate-400'
                      }`}>
                        {advice.impact_score} Impact
                      </span>
                    </div>
                    
                    <h4 className="font-black text-slate-800 text-base tracking-tight mb-4 leading-snug">{advice.title}</h4>
                    
                    <div className="flex-1 space-y-3 mb-8">
                      {advice.action_items.map((item, j) => (
                        <div key={j} className="flex gap-2.5">
                          <div className="mt-1 flex-shrink-0">
                            <div className="w-1.5 h-1.5 rounded-full bg-blue-200" />
                          </div>
                          <p className="text-[13px] text-slate-500 font-medium leading-relaxed">{item}</p>
                        </div>
                      ))}
                    </div>
                    
                    <button className="w-full py-3 bg-slate-50 text-slate-400 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-emerald-50 hover:text-emerald-600 transition-all flex items-center justify-center gap-2 group/btn">
                      Implement Action <ChevronRight size={14} className="group-hover/btn:translate-x-1 transition-transform"/>
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 bg-slate-50/50 rounded-[2rem] border border-dashed border-slate-200">
                <ShieldAlert size={48} strokeWidth={1} className="mb-4 text-slate-200"/>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Heuristics Engine requires more data</p>
              </div>
            )}
          </div>
        </div>

        {/* Primary Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: 'Stream Volume', value: stats.total, trend: '+14%', icon: MessageCircle, color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: 'AI Resolution', value: stats.resolved, trend: '+8%', icon: ShieldCheck, color: 'text-emerald-600', bg: 'bg-emerald-50' },
            { label: 'Defect Rate', value: stats.autoRate + '%', trend: '+2%', icon: Zap, color: 'text-amber-600', bg: 'bg-amber-50' },
            { label: 'Latency', value: stats.avgTime, trend: '-4m', icon: Clock, color: 'text-rose-600', bg: 'bg-rose-50' }
          ].map((stat, i) => (
            <div key={i} className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm group hover:shadow-xl transition-all duration-300">
              <div className="flex items-start justify-between mb-6">
                <div className={`w-12 h-12 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform`}>
                  <stat.icon size={22} strokeWidth={2}/>
                </div>
                <div className="flex items-center gap-1 text-[10px] font-black text-emerald-500 bg-emerald-50 px-2 py-1 rounded-lg">
                  <TrendingUp size={10}/>
                  {stat.trend}
                </div>
              </div>
              <p className="text-4xl font-black text-slate-800 tracking-tighter mb-1">{stat.value}</p>
              <p className="text-slate-400 font-bold uppercase text-[9px] tracking-[0.2em]">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Volume Trend Chart */}
        <div className="bg-white rounded-[2.5rem] p-10 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h3 className="font-black text-slate-800 text-sm uppercase tracking-[0.2em] mb-1">Inflow & Resolution Heuristics</h3>
              <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Global ticket lifecycle</p>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-600"></div>
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Inflow</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Resolved</span>
              </div>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="colorInflow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorResolved" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="date" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontBold: 700, fill: '#94a3b8' }} 
                  dy={10}
                />
                <YAxis hide />
                <Tooltip content={<CustomTooltip />} />
                <Area 
                  type="monotone" 
                  dataKey="inflow" 
                  name="Ticket Inflow"
                  stroke="#3b82f6" 
                  strokeWidth={4}
                  fillOpacity={1} 
                  fill="url(#colorInflow)" 
                />
                <Area 
                  type="monotone" 
                  dataKey="resolved" 
                  name="AI Handled"
                  stroke="#10b981" 
                  strokeWidth={4}
                  fillOpacity={1} 
                  fill="url(#colorResolved)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Defect Auditor Table */}
        <div className="bg-white rounded-[2.5rem] lg:rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden">
          <div className="p-10 border-b border-slate-50 flex flex-col md:flex-row items-center justify-between gap-6 bg-slate-50/20">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-100">
                <FileSpreadsheet size={24} />
              </div>
              <div>
                <h3 className="font-black text-slate-800 text-lg tracking-tight">AI Defect & Issue Auditor</h3>
                <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mt-0.5">Automated content extraction</p>
              </div>
            </div>
            <div className="flex items-center gap-3 w-full md:w-auto">
              <div className="relative flex-1 md:flex-none">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/>
                <input placeholder="Filter report..." className="w-full md:w-56 pl-9 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-[10px] font-bold focus:outline-none focus:ring-4 focus:ring-blue-500/5 transition-all"/>
              </div>
              <button className="flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-950 text-white text-[10px] font-black uppercase tracking-widest hover:bg-blue-600 transition-all shrink-0">
                Export <ArrowUpRight size={14}/>
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[900px]">
              <thead>
                <tr className="bg-slate-50/50 border-b border-slate-100 text-[9px] font-black text-slate-400 uppercase tracking-[0.2em]">
                  <th className="px-10 py-5">Order #</th>
                  <th className="px-6 py-5">Customer</th>
                  <th className="px-6 py-5">Issue Type</th>
                  <th className="px-6 py-5">Product SKU</th>
                  <th className="px-6 py-5">Value</th>
                  <th className="px-6 py-5 text-right pr-10">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {issueReport.length > 0 ? issueReport.map((row, i) => (
                  <tr key={i} className="hover:bg-blue-50/30 transition-colors group">
                    <td className="px-10 py-6 font-mono font-bold text-slate-800 text-[11px] tracking-tight">#{row.orderId}</td>
                    <td className="px-6 py-6 text-sm font-bold text-slate-700 tracking-tight">{row.customerName}</td>
                    <td className="px-6 py-6">
                      <span className={`px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-tight ${
                        row.issue === 'Damaged Item' ? 'bg-red-50 text-red-600' : 'bg-amber-50 text-amber-600'
                      }`}>
                        {row.issue}
                      </span>
                    </td>
                    <td className="px-6 py-6 text-[11px] font-bold text-slate-400 italic">{row.product}</td>
                    <td className="px-6 py-6 text-sm font-black text-slate-800 tracking-tighter tabular-nums">€{row.value.toFixed(2)}</td>
                    <td className="px-6 py-6 text-right pr-10">
                       <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-50 border border-slate-100">
                        <div className={`w-1.5 h-1.5 rounded-full ${row.status === 'resolved' ? 'bg-emerald-500' : 'bg-amber-400'}`}></div>
                        <span className="text-[9px] font-black uppercase text-slate-400 tracking-tight">{row.status}</span>
                      </div>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan={6} className="px-10 py-16 text-center text-slate-300 font-bold text-xs uppercase tracking-[0.2em] italic">
                      Zero issues identified in stream
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Visual Distributions */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          <div className="bg-white rounded-[2rem] p-10 border border-slate-100 shadow-sm">
            <h3 className="font-black text-slate-800 mb-8 uppercase tracking-[0.2em] text-[10px]">Queue Segmentation</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryData} layout="vertical" margin={{ left: 10 }}>
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" width={100} tick={{ fontSize: 10, fontBold: 800, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f8fafc' }} />
                  <Bar dataKey="value" name="Ticket Count" fill="#3b82f6" radius={[0, 10, 10, 0]} barSize={24} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="bg-white rounded-[2rem] p-10 border border-slate-100 shadow-sm">
            <h3 className="font-black text-slate-800 mb-8 uppercase tracking-[0.2em] text-[10px]">Category Proportions</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie 
                    data={categoryData} 
                    cx="50%" 
                    cy="50%" 
                    innerRadius={70} 
                    outerRadius={100} 
                    dataKey="value" 
                    paddingAngle={6}
                    stroke="none"
                  >
                    {categoryData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
