
import React, { useEffect, useState, useRef } from 'react';
import { 
  Menu, X, Check, Zap, 
  BarChart3, Inbox, RotateCcw, AlertCircle, 
  Search, ShieldCheck, Mail, ArrowRight, Layout,
  Layers, Sparkles, Command
} from 'lucide-react';

const LandingPage: React.FC<{ onLogin: () => void }> = ({ onLogin }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  return (
    <div className="relative overflow-hidden bg-[var(--bg-primary)] font-sans text-slate-900">
      
      {/* --- BACKGROUND LAYERS (Subtle, Calm) --- */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none">
        {/* Subtle Grid - Low opacity for texture */}
        <div className="absolute inset-0 bg-grid opacity-40"></div>
        
        {/* Slow Drifting Light Fields */}
        <div className="absolute top-[-20%] left-[10%] w-[600px] h-[600px] bg-indigo-100/30 rounded-full mix-blend-multiply filter blur-[100px] animate-blob"></div>
        <div className="absolute top-[10%] right-[-10%] w-[500px] h-[500px] bg-blue-50/40 rounded-full mix-blend-multiply filter blur-[80px] animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-20 left-[20%] w-[600px] h-[600px] bg-purple-50/30 rounded-full mix-blend-multiply filter blur-[100px] animate-blob animation-delay-4000"></div>
        
        {/* Soft Vignette to focus center */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/40 to-white/80"></div>
      </div>

      {/* --- CONTENT (Z-10) --- */}
      <div className="relative z-10">

        {/* 1. NAVIGATION (Glass & Precise) */}
        <header className="fixed top-0 w-full bg-white/70 backdrop-blur-xl border-b border-white/50 z-50 transition-all duration-300">
          <div className="max-w-[1200px] mx-auto px-6 h-[72px] flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-2 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center text-white shadow-lg shadow-slate-900/10 group-hover:scale-105 transition-transform duration-500 ease-out">
                <Zap size={16} fill="currentColor" />
              </div>
              <span className="text-slate-900 font-bold text-lg tracking-tight">Deskflow</span>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {['How it works', 'Features', 'Pricing'].map((item) => (
                <button 
                  key={item} 
                  onClick={() => scrollTo(item.toLowerCase().replace(/\s/g, '-'))}
                  className="px-4 py-2 rounded-full text-slate-500 font-medium text-sm hover:text-slate-900 hover:bg-slate-100/50 transition-all duration-300"
                >
                  {item}
                </button>
              ))}
            </nav>

            {/* Actions */}
            <div className="hidden md:flex items-center gap-3">
              <button onClick={onLogin} className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors px-3">
                Log in
              </button>
              <button onClick={onLogin} className="btn-primary">
                Request access
              </button>
            </div>

            {/* Mobile Toggle */}
            <button className="md:hidden text-slate-900 p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden absolute top-[72px] left-0 w-full bg-white/95 backdrop-blur-xl border-b border-slate-100 p-6 flex flex-col gap-2 shadow-xl animate-fade-in-down">
              {['How it works', 'Features', 'Pricing'].map((item) => (
                <button 
                  key={item} 
                  onClick={() => scrollTo(item.toLowerCase().replace(/\s/g, '-'))}
                  className="text-left py-4 text-base font-semibold text-slate-900 border-b border-slate-50"
                >
                  {item}
                </button>
              ))}
              <div className="flex flex-col gap-3 mt-6">
                <button onClick={onLogin} className="text-center py-3 font-medium text-sm">Log in</button>
                <button onClick={onLogin} className="btn-primary w-full justify-center">Request access</button>
              </div>
            </div>
          )}
        </header>

        {/* 2. HERO SECTION (Balanced & Authoritative) */}
        <section className="pt-36 md:pt-48 pb-24 md:pb-32 px-6">
          <div className="max-w-[1200px] mx-auto text-center">
            <div className="max-w-[840px] mx-auto mb-16">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-50 border border-slate-100 text-slate-500 text-[11px] font-semibold uppercase tracking-widest mb-8 animate-on-scroll">
                 <Sparkles size={12} className="text-indigo-500" /> Intelligent Operations
              </div>
              
              {/* Headline */}
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 mb-6 leading-[1.05] tracking-tight text-balance animate-on-scroll" style={{ animationDelay: '100ms' }}>
                Customer support,<br/>
                <span className="text-slate-400">structured.</span>
              </h1>
              
              {/* Subhead */}
              <p className="text-lg text-slate-500 max-w-xl mx-auto leading-relaxed mb-10 animate-on-scroll" style={{ animationDelay: '200ms' }}>
                Deskflow replaces the chaos of a shared inbox with intelligent workflows.
                Handle cancellations, returns, and WISMO questions faster with AI that assists, not replaces.
              </p>
              
              {/* CTAs */}
              <div className="flex flex-col sm:flex-row justify-center gap-3 animate-on-scroll" style={{ animationDelay: '300ms' }}>
                <button onClick={() => scrollTo('how-it-works')} className="btn-primary group">
                  See how it works <ArrowRight size={14} className="ml-2 group-hover:translate-x-0.5 transition-transform duration-300" />
                </button>
                <button className="btn-secondary">
                  Built for Shopify teams
                </button>
              </div>
            </div>

            {/* Visual Mockup (Stable Float) */}
            <div className="max-w-[960px] mx-auto mt-20 animate-on-scroll" style={{ animationDelay: '400ms' }}>
               <div className="relative rounded-2xl bg-white p-2 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.1)] border border-slate-100 animate-float group">
                  {/* Subtle Glow behind */}
                  <div className="absolute inset-0 bg-gradient-to-t from-indigo-50 via-white to-white opacity-50 rounded-2xl -z-10"></div>
                  
                  <div className="bg-white rounded-xl overflow-hidden border border-slate-100 aspect-[16/10] relative z-10 flex flex-col">
                    {/* Mockup Header */}
                    <div className="h-10 border-b border-slate-50 bg-slate-50/30 flex items-center px-4 gap-2">
                       <div className="flex gap-1.5">
                         <div className="w-2 h-2 rounded-full bg-slate-200"></div>
                         <div className="w-2 h-2 rounded-full bg-slate-200"></div>
                         <div className="w-2 h-2 rounded-full bg-slate-200"></div>
                       </div>
                    </div>
                    
                    {/* Mockup Content */}
                    <div className="flex h-full">
                       {/* Sidebar */}
                       <div className="w-56 border-r border-slate-50 bg-slate-50/20 p-5 hidden md:flex flex-col gap-3">
                          <div className="w-full h-8 bg-indigo-50/50 border border-indigo-50 rounded-lg"></div>
                          <div className="w-full h-8 bg-transparent border border-transparent rounded-lg"></div>
                          <div className="w-full h-8 bg-transparent border border-transparent rounded-lg"></div>
                       </div>
                       
                       {/* Chat Area */}
                       <div className="flex-1 p-8 bg-white flex flex-col relative">
                          {/* Header Placeholder */}
                          <div className="flex justify-between items-center mb-12">
                             <div className="h-6 w-32 bg-slate-100 rounded-md"></div>
                             <div className="h-8 w-20 bg-indigo-600 rounded-lg opacity-10"></div>
                          </div>
                          
                          {/* Messages */}
                          <div className="space-y-6 max-w-lg mx-auto w-full">
                             {/* User Msg */}
                             <div className="flex gap-4">
                                <div className="w-8 h-8 rounded-full bg-slate-100 shrink-0"></div>
                                <div className="bg-slate-50 p-4 rounded-2xl rounded-tl-none border border-slate-100 text-sm text-slate-600 shadow-sm leading-relaxed">
                                   My order #1234 arrived damaged. Can I get a refund?
                                </div>
                             </div>
                             
                             {/* AI Msg */}
                             <div className="flex gap-4 flex-row-reverse group/msg cursor-default">
                                <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white shrink-0 shadow-md shadow-indigo-200">
                                   <Zap size={14} fill="currentColor"/>
                                </div>
                                <div className="bg-white border border-indigo-50 p-5 rounded-2xl rounded-tr-none text-sm text-slate-800 shadow-[0_4px_20px_-4px_rgba(79,70,229,0.1)] relative transition-transform duration-500 ease-out group-hover/msg:scale-[1.01] group-hover/msg:shadow-lg">
                                   <span className="absolute -top-2.5 left-4 bg-indigo-50 border border-indigo-100 text-indigo-600 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wide flex items-center gap-1">
                                     <Sparkles size={10} /> AI Draft
                                   </span>
                                   Hi there! I'm so sorry about the damage. I've processed a full refund for order #1234 immediately.
                                </div>
                             </div>
                          </div>
                       </div>
                    </div>
                  </div>
               </div>
            </div>
          </div>
        </section>

        {/* 3. PROBLEM SECTION (Clean & Airy) */}
        <section className="py-32 bg-white relative">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="text-center max-w-[600px] mx-auto mb-24">
              <h2 className="text-3xl font-bold text-slate-900 mb-4 animate-on-scroll">Why support breaks as you grow</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-20 items-center">
               <div className="space-y-8">
                  {[
                    { icon: Inbox, title: "The Inbox Trap", text: "Treating every email like a unique conversation creates bottlenecks." },
                    { icon: RotateCcw, title: "Context Switching", text: "Agents lose hours toggling between Shopify, email, and slack." },
                    { icon: AlertCircle, title: "Invisible Issues", text: "You don't know 20% of returns are due to sizing until it's too late." },
                    { icon: Layers, title: "Manual Triage", text: "Senior staff wasting time tagging tickets instead of solving complex issues." },
                    { icon: Search, title: "Lost Data", text: "Feedback gets buried in closed tickets, never reaching the product team." }
                  ].map((item, i) => (
                     <div key={i} className="flex gap-6 p-4 -ml-4 rounded-2xl hover:bg-slate-50/80 transition-colors duration-300 animate-on-scroll group cursor-default" style={{ animationDelay: `${i * 100}ms` }}>
                        <div className="w-10 h-10 rounded-xl bg-white border border-slate-100 shadow-sm flex items-center justify-center shrink-0 text-slate-400 group-hover:text-indigo-600 group-hover:border-indigo-100 group-hover:-translate-y-1 transition-all duration-500 ease-spring">
                           <item.icon size={18} />
                        </div>
                        <div>
                           <h3 className="text-base font-bold text-slate-900 mb-1">{item.title}</h3>
                           <p className="text-slate-500 text-sm leading-relaxed">{item.text}</p>
                        </div>
                     </div>
                  ))}
               </div>

               <div className="relative animate-on-scroll" style={{ animationDelay: '300ms' }}>
                  {/* Visual Comparison */}
                  <div className="bg-slate-50 p-10 rounded-[32px] border border-slate-100">
                     <div className="text-center mb-10">
                        <span className="text-slate-400 font-bold text-[10px] uppercase tracking-widest bg-white px-3 py-1 rounded-full border border-slate-100">Before: Chaos</span>
                        <div className="mt-8 space-y-3 opacity-40 grayscale blur-[1px]">
                           <div className="bg-white p-4 rounded-xl border border-slate-200 w-full h-12 shadow-sm"></div>
                           <div className="bg-white p-4 rounded-xl border-slate-200 w-full h-12 shadow-sm"></div>
                           <div className="bg-white p-4 rounded-xl border-slate-200 w-full h-12 shadow-sm"></div>
                        </div>
                     </div>
                     <div className="bg-white p-8 rounded-2xl shadow-[0_20px_50px_-10px_rgba(0,0,0,0.08)] relative z-10 scale-105 border border-slate-100 transition-transform duration-700 hover:scale-[1.07] hover:shadow-[0_30px_60px_-12px_rgba(0,0,0,0.12)] ease-spring">
                        <div className="text-center mb-6">
                           <span className="text-emerald-600 font-bold text-[10px] uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full">After: Deskflow</span>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                           <div className="bg-indigo-50/40 p-5 rounded-xl border border-indigo-50">
                              <div className="text-indigo-600 font-bold text-base mb-1">WISMO</div>
                              <div className="text-[10px] text-indigo-400 font-bold uppercase tracking-wider">Auto-Resolved</div>
                           </div>
                           <div className="bg-slate-50 p-5 rounded-xl border border-slate-100">
                              <div className="text-slate-900 font-bold text-base mb-1">Returns</div>
                              <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Structured</div>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
          </div>
        </section>

        {/* 4. HOW IT WORKS (Spacious & Staggered) */}
        <section id="how-it-works" className="py-32 bg-slate-50/50 border-y border-slate-100">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="text-center mb-32 animate-on-scroll">
               <h2 className="text-3xl font-bold text-slate-900">How it works</h2>
            </div>

            <div className="space-y-32">
               {/* Step 1 */}
               <div className="grid md:grid-cols-2 gap-20 items-center">
                  <div className="order-2 md:order-1 animate-on-scroll">
                     <span className="text-indigo-500 font-bold text-xs uppercase tracking-widest mb-4 block">01 Organization</span>
                     <h3 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">Category-first sorting</h3>
                     <p className="text-slate-500 text-lg leading-relaxed">Deskflow automatically sorts incoming tickets into buckets like Returns, Cancellations, and Product Questions. No manual tagging required.</p>
                  </div>
                  <div className="order-1 md:order-2 animate-on-scroll" style={{ animationDelay: '200ms' }}>
                     <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/40 border border-slate-100 p-1 aspect-[4/3] flex items-center justify-center relative overflow-hidden group card-hover">
                        <div className="absolute inset-0 bg-slate-50/30"></div>
                        <div className="w-3/4 space-y-3 relative z-10">
                           <div className="flex justify-between items-center p-4 bg-white rounded-xl border border-slate-100 shadow-sm transition-transform duration-700 ease-spring group-hover:translate-x-2">
                              <span className="font-semibold text-sm text-slate-700">Returns</span>
                              <span className="bg-slate-50 px-2 py-0.5 rounded text-[10px] font-bold text-slate-400">12</span>
                           </div>
                           <div className="flex justify-between items-center p-4 bg-white rounded-xl border border-slate-100 shadow-sm transition-transform duration-700 delay-75 ease-spring group-hover:translate-x-4">
                              <span className="font-semibold text-sm text-slate-700">Cancellations</span>
                              <span className="bg-slate-50 px-2 py-0.5 rounded text-[10px] font-bold text-slate-400">4</span>
                           </div>
                           <div className="flex justify-between items-center p-4 bg-indigo-600 rounded-xl border border-indigo-500 shadow-lg shadow-indigo-200 transition-transform duration-700 delay-150 ease-spring group-hover:translate-x-6">
                              <span className="font-semibold text-sm text-white">WISMO</span>
                              <span className="bg-white/20 text-white px-2 py-0.5 rounded text-[10px] font-bold">42</span>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>

               {/* Step 2 */}
               <div className="grid md:grid-cols-2 gap-20 items-center">
                  <div className="animate-on-scroll">
                     <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/40 border border-slate-100 overflow-hidden relative group card-hover">
                        <div className="border-b border-slate-50 p-4 flex justify-between items-center bg-slate-50/30">
                           <div className="w-24 h-4 bg-slate-100 rounded opacity-50"></div>
                           <div className="w-16 h-6 bg-emerald-50 border border-emerald-100 rounded text-emerald-600 text-[10px] flex items-center justify-center font-bold uppercase tracking-wide">Paid</div>
                        </div>
                        <div className="p-8 space-y-6">
                           <div className="flex gap-5">
                              <div className="w-12 h-12 bg-slate-100 rounded-xl border border-slate-100"></div>
                              <div className="space-y-3 flex-1">
                                 <div className="w-3/4 h-4 bg-slate-100 rounded"></div>
                                 <div className="w-1/2 h-4 bg-slate-50 rounded"></div>
                              </div>
                           </div>
                           <div className="w-full h-px bg-slate-50"></div>
                           <div className="flex justify-between opacity-40 group-hover:opacity-100 transition-opacity duration-500">
                              <div className="w-20 h-8 bg-slate-100 rounded-lg"></div>
                              <div className="w-20 h-8 bg-slate-100 rounded-lg"></div>
                           </div>
                        </div>
                     </div>
                  </div>
                  <div className="animate-on-scroll" style={{ animationDelay: '200ms' }}>
                     <span className="text-indigo-500 font-bold text-xs uppercase tracking-widest mb-4 block">02 Context</span>
                     <h3 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">Everything in one view</h3>
                     <p className="text-slate-500 text-lg leading-relaxed">Order details, shipping status, and operational actions (like "Create Return Label") live right next to the conversation.</p>
                  </div>
               </div>

               {/* Step 3 */}
               <div className="grid md:grid-cols-2 gap-20 items-center">
                  <div className="order-2 md:order-1 animate-on-scroll">
                     <span className="text-indigo-500 font-bold text-xs uppercase tracking-widest mb-4 block">03 Automation</span>
                     <h3 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">AI assists, you decide</h3>
                     <p className="text-slate-500 text-lg leading-relaxed">Deskflow drafts the perfect response based on your policies and order status. Your team reviews, edits if needed, and sends.</p>
                  </div>
                  <div className="order-1 md:order-2 animate-on-scroll" style={{ animationDelay: '200ms' }}>
                     <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/40 border border-slate-100 p-8 flex items-center justify-center relative card-hover">
                        <div className="w-full bg-indigo-50/30 border border-indigo-50 rounded-xl p-6 relative">
                           <div className="absolute -top-3 left-6 bg-indigo-600 text-white text-[10px] px-3 py-1 rounded-full font-bold uppercase tracking-wide flex items-center gap-1 shadow-md shadow-indigo-200">
                              <Sparkles size={10} /> AI Suggestion
                           </div>
                           <p className="text-sm text-slate-800 leading-relaxed font-medium">
                              "Hi Emma, I see your order #1234 is delayed. I've gone ahead and refunded your shipping costs as an apology..."
                           </p>
                           <div className="mt-6 flex gap-3">
                              <button className="bg-indigo-600 text-white px-5 py-2 rounded-lg text-[10px] font-bold uppercase tracking-wider shadow-lg shadow-indigo-100 hover:shadow-xl transition-shadow">Approve</button>
                              <button className="bg-white text-slate-500 border border-slate-200 px-5 py-2 rounded-lg text-[10px] font-bold uppercase tracking-wider hover:bg-slate-50 transition-colors">Edit</button>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
          </div>
        </section>

        {/* 5. FEATURES GRID (Refined cards) */}
        <section id="features" className="py-32 bg-white">
           <div className="max-w-[1200px] mx-auto px-6">
              <div className="text-center mb-24 animate-on-scroll">
                 <h2 className="text-3xl font-bold text-slate-900">Built for e-commerce</h2>
              </div>
              
              <div className="grid md:grid-cols-3 gap-8">
                 {[
                    { 
                       icon: Zap, 
                       title: "Support Automation", 
                       points: ["Auto-triage tickets", "Spam filtering", "Duplicate detection"] 
                    },
                    { 
                       icon: RotateCcw, 
                       title: "Operations Sync", 
                       points: ["Shopify Integration", "DHL Label Generation", "Refund Processing"] 
                    },
                    { 
                       icon: BarChart3, 
                       title: "Actionable Insights", 
                       points: ["Defect tracking", "Return reasons", "Agent performance"] 
                    }
                 ].map((card, i) => (
                    <div key={i} className="bg-white p-8 rounded-2xl border border-slate-100 card-hover group animate-on-scroll" style={{ animationDelay: `${i * 100}ms` }}>
                       <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 mb-6 group-hover:bg-indigo-50 group-hover:text-indigo-600 group-hover:-translate-y-1 transition-all duration-300 ease-spring">
                          <card.icon size={20} />
                       </div>
                       <h3 className="text-lg font-bold text-slate-900 mb-4">{card.title}</h3>
                       <ul className="space-y-3">
                          {card.points.map((pt, j) => (
                             <li key={j} className="flex items-center gap-3 text-slate-500 text-sm font-medium">
                                <div className="w-1 h-1 bg-slate-300 rounded-full group-hover:bg-indigo-400 transition-colors"></div>
                                {pt}
                             </li>
                          ))}
                       </ul>
                    </div>
                 ))}
              </div>
           </div>
        </section>

        {/* 6. CONTENT GAP ANALYSIS (Table Style) */}
        <section className="py-32 bg-slate-50/50 border-y border-slate-100">
           <div className="max-w-[1200px] mx-auto px-6">
              <div className="text-center mb-16 animate-on-scroll">
                 <h2 className="text-3xl font-bold text-slate-900">Find out what's missing</h2>
              </div>
              
              <div className="max-w-[800px] mx-auto bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-[0_20px_40px_-12px_rgba(0,0,0,0.06)] animate-on-scroll card-hover">
                 <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                       <thead>
                          <tr className="bg-slate-50/50 border-b border-slate-100 text-[10px] uppercase tracking-widest text-slate-400 font-bold">
                             <th className="p-6">Customer Question</th>
                             <th className="p-6">Frequency</th>
                             <th className="p-6">Suggestion</th>
                          </tr>
                       </thead>
                       <tbody className="divide-y divide-slate-50">
                          {[
                             { q: "Does the medium run small?", f: "45/week", s: "Add sizing chart to PDP" },
                             { q: "How do I return this?", f: "32/week", s: "Make return link visible" },
                             { q: "Where is my package?", f: "112/week", s: "Add tracking link to email" }
                          ].map((row, i) => (
                             <tr key={i} className="hover:bg-slate-50/30 transition-colors">
                                <td className="p-6 text-sm font-semibold text-slate-700">"{row.q}"</td>
                                <td className="p-6 text-sm text-slate-500">{row.f}</td>
                                <td className="p-6 text-sm text-indigo-600 font-medium">{row.s}</td>
                             </tr>
                          ))}
                       </tbody>
                    </table>
                 </div>
                 <div className="bg-indigo-50/30 p-6 flex gap-4 items-center border-t border-indigo-50/50">
                    <Zap className="text-indigo-600 shrink-0" size={18} />
                    <div>
                       <p className="font-bold text-indigo-900 text-xs mb-0.5">Key Insight</p>
                       <p className="text-xs text-indigo-700/80">Fixing these 3 gaps could reduce your ticket volume by 18% next week.</p>
                    </div>
                 </div>
              </div>
           </div>
        </section>

        {/* 7. WHO IT'S FOR */}
        <section className="py-32 bg-white">
           <div className="max-w-[900px] mx-auto px-6">
              <div className="grid md:grid-cols-2 gap-20">
                 <div className="animate-on-scroll">
                    <h3 className="mb-8 flex items-center gap-3 font-bold text-lg text-slate-900">
                       <div className="w-6 h-6 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 border border-emerald-100"><Check size={14}/></div>
                       Built for
                    </h3>
                    <ul className="space-y-4">
                       {['DTC Brands on Shopify', 'Teams of 2-20 agents', 'High ticket volume', 'Operational focus'].map((item, i) => (
                          <li key={i} className="flex gap-3 text-slate-600 text-sm font-medium group">
                             <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-2 group-hover:scale-125 transition-transform duration-300"></div>
                             {item}
                          </li>
                       ))}
                    </ul>
                 </div>
                 <div className="animate-on-scroll" style={{ animationDelay: '100ms' }}>
                    <h3 className="mb-8 flex items-center gap-3 font-bold text-lg text-slate-400">
                       <div className="w-6 h-6 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 border border-slate-100"><X size={14}/></div>
                       Not for
                    </h3>
                    <ul className="space-y-4">
                       {['Enterprise Call Centers', 'Service Agencies', 'Zero-touch Automation', 'Complex Phone Trees'].map((item, i) => (
                          <li key={i} className="flex gap-3 text-slate-400 text-sm group">
                             <div className="w-1.5 h-1.5 bg-slate-300 rounded-full mt-2 group-hover:scale-125 transition-transform duration-300"></div>
                             {item}
                          </li>
                       ))}
                    </ul>
                 </div>
              </div>
           </div>
        </section>

        {/* 8. PRICING (Premium Cards) */}
        <section id="pricing" className="py-32 bg-slate-50 border-t border-slate-100">
           <div className="max-w-[1200px] mx-auto px-6">
              <div className="text-center mb-20 animate-on-scroll">
                 <h2 className="text-3xl font-bold text-slate-900 mb-4">Simple pricing</h2>
                 <p className="text-slate-500">No per-seat pricing. Unlimited users on all plans.</p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-6 max-w-[1000px] mx-auto items-start">
                 {/* Starter */}
                 <div className="bg-white p-8 rounded-2xl border border-slate-200 card-hover animate-on-scroll" style={{ animationDelay: '100ms' }}>
                    <h3 className="text-base font-bold mb-2 text-slate-900">Starter</h3>
                    <div className="text-3xl font-bold mb-4 text-slate-900 tracking-tight">€29<span className="text-sm font-normal text-slate-400 ml-1">/mo</span></div>
                    <p className="text-sm mb-8 text-slate-500">For solo founders.</p>
                    <button onClick={() => onLogin()} className="btn-secondary w-full mb-8 text-xs">Choose Starter</button>
                    <ul className="space-y-4">
                       {["500 tickets/mo", "Email channel", "Basic AI"].map((f, i) => (
                         <li key={i} className="text-xs flex gap-3 text-slate-500 font-medium">
                           <Check size={14} className="text-slate-900 shrink-0"/> {f}
                         </li>
                       ))}
                    </ul>
                 </div>

                 {/* Growth - Highlighted */}
                 <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 text-white relative shadow-2xl shadow-slate-900/20 transform md:-translate-y-4 hover:-translate-y-5 transition-transform duration-500 ease-spring animate-on-scroll z-10" style={{ animationDelay: '200ms' }}>
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-indigo-500 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">Most Popular</div>
                    <h3 className="text-base font-bold mb-2">Growth</h3>
                    <div className="text-3xl font-bold mb-4 tracking-tight">€59<span className="text-sm font-normal text-slate-400 ml-1">/mo</span></div>
                    <p className="text-sm mb-8 text-slate-400">For growing teams.</p>
                    <button onClick={() => onLogin()} className="w-full py-3 bg-white text-slate-900 rounded-lg font-bold text-xs hover:bg-slate-100 transition-colors shadow-lg">Choose Growth</button>
                    <ul className="space-y-4">
                       {["2,000 tickets/mo", "Operations Sync", "Analytics Dashboard"].map((f, i) => (
                         <li key={i} className="text-xs flex gap-3 text-slate-300 font-medium">
                           <div className="w-4 h-4 rounded-full bg-slate-800 flex items-center justify-center text-white"><Check size={10}/></div> {f}
                         </li>
                       ))}
                    </ul>
                 </div>

                 {/* Scale */}
                 <div className="bg-white p-8 rounded-2xl border border-slate-200 card-hover animate-on-scroll" style={{ animationDelay: '300ms' }}>
                    <h3 className="text-base font-bold mb-2 text-slate-900">Scale</h3>
                    <div className="text-3xl font-bold mb-4 text-slate-900 tracking-tight">€99<span className="text-sm font-normal text-slate-400 ml-1">/mo</span></div>
                    <p className="text-sm mb-8 text-slate-500">For established brands.</p>
                    <button onClick={() => onLogin()} className="btn-secondary w-full mb-8 text-xs">Choose Scale</button>
                    <ul className="space-y-4">
                       {["Unlimited tickets", "Dedicated Manager", "API Access"].map((f, i) => (
                         <li key={i} className="text-xs flex gap-3 text-slate-500 font-medium">
                           <Check size={14} className="text-slate-900 shrink-0"/> {f}
                         </li>
                       ))}
                    </ul>
                 </div>
              </div>
           </div>
        </section>

        {/* 9. FINAL CTA (Calm & Balanced) */}
        <section className="py-32 bg-white relative overflow-hidden">
           <div className="absolute inset-0 bg-gradient-to-t from-slate-50 to-transparent pointer-events-none"></div>
           <div className="max-w-[600px] mx-auto px-6 text-center relative z-10">
              <h2 className="text-4xl font-bold text-slate-900 mb-8 leading-tight animate-on-scroll tracking-tight">
                 Deskflow doesn't replace your support team. <br/><span className="text-slate-400">It gives them structure.</span>
              </h2>
              <div className="flex flex-col sm:flex-row justify-center gap-3 animate-on-scroll" style={{ animationDelay: '100ms' }}>
                 <button onClick={onLogin} className="btn-primary">
                    Request early access
                 </button>
                 <button className="btn-secondary">
                    See demo
                 </button>
              </div>
           </div>
        </section>

        {/* 10. FOOTER */}
        <footer className="bg-slate-50 text-slate-400 py-16 border-t border-slate-100">
           <div className="max-w-[1200px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
              <div className="flex items-center gap-3">
                 <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-slate-900 border border-slate-200 shadow-sm">
                    <Zap size={14} fill="currentColor" />
                 </div>
                 <span className="text-slate-900 font-bold text-base tracking-tight">Deskflow</span>
              </div>
              <div className="flex gap-8 text-sm font-medium">
                 <a href="#" className="hover:text-slate-900 transition-colors">Privacy</a>
                 <a href="#" className="hover:text-slate-900 transition-colors">Terms</a>
                 <a href="#" className="hover:text-slate-900 transition-colors">Twitter</a>
              </div>
              <div className="text-sm opacity-60">
                 © 2024 Deskflow Inc.
              </div>
           </div>
        </footer>

      </div>
    </div>
  );
};

export default LandingPage;
