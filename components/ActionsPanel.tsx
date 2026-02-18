
import React, { useState, useEffect, useContext } from 'react';
import { 
  Sparkles, Send, RefreshCw, Paperclip, Truck, Package, 
  DollarSign, RotateCcw, FileSpreadsheet, Loader2, 
  CheckCircle2, X, FileText, Check, ShieldCheck, MapPin, 
  Database, ExternalLink, UserCheck, MessageCircle
} from 'lucide-react';
import { Ticket, OpsDocument } from '../types';
import { AppContext } from '../AppContext';
import { ORDERS, SHIPMENTS, CUSTOMERS } from '../constants';
import { generateAIDraft, extractDataForSheet } from '../services/geminiService';

const ActionsPanel: React.FC<{ ticket: Ticket | null }> = ({ ticket }) => {
  const { setTickets, showToast, documents, setDocuments } = useContext(AppContext);
  const [reply, setReply] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isLogging, setIsLogging] = useState(false);
  const [showDocPicker, setShowDocPicker] = useState(false);
  
  // Specific action states
  const [isDHLProcessing, setIsDHLProcessing] = useState(false);
  const [attachments, setAttachments] = useState<string[]>([]);
  const [processingAction, setProcessingAction] = useState<'none' | 'refund' | 'swap' | 'address_sync'>('none');
  const [completedActions, setCompletedActions] = useState<Set<string>>(new Set());

  const order = ticket ? ORDERS.find(o => o.id === ticket.orderId) : null;
  const shipment = order ? SHIPMENTS.find(s => s.orderId === order.id) : null;
  const customer = ticket ? CUSTOMERS.find(c => c.id === ticket.customerId) : null;

  useEffect(() => {
    setCompletedActions(new Set());
    setProcessingAction('none');
    setShowDocPicker(false);
    
    if (ticket && ticket.status !== 'resolved') {
      const getDraft = async () => {
        setIsGenerating(true);
        const draft = await generateAIDraft(ticket, order, shipment, customer);
        setReply(draft);
        setAttachments([]);
        setIsGenerating(false);
      };
      getDraft();
    } else {
        setReply('');
    }
  }, [ticket?.id]);

  const addSystemMessage = (text: string) => {
    if (!ticket) return;
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setTickets(prev => prev.map(t => t.id === ticket.id ? {
      ...t, 
      messages: [...t.messages, { from: 'system', text, time: now, attachments: [] }]
    } : t));
  };

  const handleSend = () => {
    if (!ticket || !reply.trim()) return;
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setTickets(prev => prev.map(t => t.id === ticket.id ? {
      ...t, 
      status: 'pending', 
      assignedTo: 'me', // Sending a message auto-assigns/keeps it assigned
      messages: [...t.messages, { from: 'agent', text: reply, time: now, attachments }]
    } : t));
    setReply('');
    setAttachments([]);
    showToast('Reply dispatched', 'success');
  };
  
  const handleResolve = () => {
      if (!ticket) return;
      setTickets(prev => prev.map(t => t.id === ticket.id ? { ...t, status: 'resolved' } : t));
      showToast('Ticket resolved and moved to Closed History', 'success');
  }

  const handleSimulateReply = () => {
      if (!ticket) return;
      const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setTickets(prev => prev.map(t => t.id === ticket.id ? { 
          ...t, 
          status: 'open', 
          assignedTo: 'me', // Auto-assign to me on reopen if it wasn't
          messages: [...t.messages, { from: 'customer', text: 'Thanks for the update! I have another question...', time: now, attachments: [] }] 
        } : t));
      showToast('Customer replied - Ticket Re-opened in your Inbox', 'info');
  }

  const handleAssignToMe = () => {
      if (!ticket) return;
      setTickets(prev => prev.map(t => t.id === ticket.id ? { ...t, assignedTo: 'me' } : t));
      showToast('Ticket assigned to you', 'success');
  }

  const handleAddToSheet = async (docId: string) => {
    if (!ticket) return;
    setIsLogging(true);
    setShowDocPicker(false);
    
    const targetDoc = documents.find(d => d.id === docId);
    if (!targetDoc) return;

    try {
      const extractedData = await extractDataForSheet(ticket, targetDoc.columns, customer || undefined, order || undefined);
      
      const newRow = {
        id: `row_${Date.now()}`,
        data: extractedData,
        createdAt: new Date().toISOString()
      };

      setDocuments(prev => prev.map(doc => doc.id === docId ? {
          ...doc,
          rows: [...doc.rows, newRow]
      } : doc));

      addSystemMessage(`Logged to document: ${targetDoc.name}`);
      showToast(`Logged to ${targetDoc.name}`, 'success');
    } catch (e) {
      showToast('Failed to log case', 'error');
    } finally {
      setIsLogging(false);
    }
  };

  const handleDHLGenerate = async () => {
    setIsDHLProcessing(true);
    await new Promise(r => setTimeout(r, 1200));
    
    const labelName = `DHL_LABEL_${order?.id}.pdf`;
    if (!attachments.includes(labelName)) {
      setAttachments(prev => [...prev, labelName]);
    }
    setReply(prev => `Hi ${customer?.name.split(' ')[0] || 'there'},\n\nI've generated your prepaid DHL Return Label for order #${order?.id}.\n\nIt is attached to this email as a PDF.`);
    setIsDHLProcessing(false);
    addSystemMessage(`DHL Label Generated`);
    showToast('DHL Label Created & Attached', 'success');
  };

  const handleAddressSync = async () => {
    if (completedActions.has('address_sync')) return;
    setProcessingAction('address_sync');
    await new Promise(r => setTimeout(r, 1800));
    setCompletedActions(prev => new Set(prev).add('address_sync'));
    setProcessingAction('none');
    addSystemMessage(`Shopify: Address updated`);
    showToast(`Address synchronized with Shopify`, 'success');
  };
  
  const handleRefund = async () => {
    if (completedActions.has('refund')) return;
    setProcessingAction('refund');
    await new Promise(r => setTimeout(r, 1500));
    setCompletedActions(prev => new Set(prev).add('refund'));
    setProcessingAction('none');
    addSystemMessage(`Full Refund Processed (€${order?.total})`);
    showToast(`Refund processed successfully`, 'success');
  };


  const removeAttachment = (name: string) => {
    setAttachments(prev => prev.filter(a => a !== name));
  };

  if (!ticket) return <div className="w-[380px] bg-[#F9FAFB] border-l border-slate-100" />;

  return (
    <div className="w-[380px] bg-white flex flex-col h-full overflow-hidden border-l border-slate-100 relative">
        
      {/* Document Picker Modal */}
      {showDocPicker && (
          <div className="absolute inset-0 bg-white/95 backdrop-blur-md z-50 flex flex-col p-6 animate-in fade-in duration-200">
              <div className="flex justify-between items-center mb-6">
                  <h3 className="font-black text-slate-800">Select Document</h3>
                  <button onClick={() => setShowDocPicker(false)}><X size={20} className="text-slate-400"/></button>
              </div>
              <div className="flex-1 overflow-y-auto space-y-3">
                  {documents.map(doc => (
                      <button 
                        key={doc.id}
                        onClick={() => handleAddToSheet(doc.id)}
                        className="w-full text-left p-4 rounded-xl border border-slate-200 hover:border-blue-500 hover:bg-blue-50 transition-all group"
                      >
                          <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
                                  <FileSpreadsheet size={16} />
                              </div>
                              <div>
                                  <p className="font-bold text-sm text-slate-800">{doc.name}</p>
                                  <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">{doc.rows.length} records</p>
                              </div>
                          </div>
                      </button>
                  ))}
              </div>
          </div>
      )}
      
      <div className="flex-1 overflow-y-auto p-6 space-y-10">
        
        {/* Order Context */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Order Info</h3>
            {order && <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">Order Live</span>}
          </div>
          <div className="space-y-3">
            {order && (
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-400">
                  <Package size={18} />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-black text-slate-800">#{order.id}</p>
                  <p className="text-[11px] text-slate-400 font-bold uppercase tracking-tight">€{order.total.toFixed(2)} • {order.fulfillment.replace('_', ' ')}</p>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Smart Solutions */}
        <section>
          <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Operational Actions</h3>
          <div className="space-y-3">
            
            {/* CLAIM TICKET BUTTON */}
            {ticket.assignedTo === null && ticket.status !== 'resolved' && (
                <button 
                  onClick={handleAssignToMe}
                  className="w-full group flex items-center gap-4 p-4 rounded-2xl bg-slate-900 text-white hover:bg-blue-600 transition-all shadow-lg active:scale-95"
                >
                  <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                    <UserCheck size={18} />
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-black">Assign to Me</p>
                    <p className="text-[9px] text-white/60 uppercase font-black tracking-widest">Move to Inbox</p>
                  </div>
                </button>
            )}
            
            {/* RESOLVE BUTTON */}
            {ticket.status !== 'resolved' && (
                <button 
                  onClick={handleResolve}
                  className="w-full group flex items-center gap-4 p-4 rounded-2xl bg-white border border-slate-200 text-slate-700 hover:border-emerald-500 hover:text-emerald-600 hover:bg-emerald-50 transition-all active:scale-95"
                >
                  <div className="w-9 h-9 rounded-xl bg-slate-50 group-hover:bg-emerald-200 group-hover:text-emerald-700 flex items-center justify-center shrink-0 transition-colors">
                    <CheckCircle2 size={18} />
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-black">Resolve Ticket</p>
                    <p className="text-[9px] text-slate-400 group-hover:text-emerald-500 uppercase font-black tracking-widest">Close Case</p>
                  </div>
                </button>
            )}

            {/* QUICK ACTIONS GRID */}
             <div className="grid grid-cols-2 gap-3 pt-2">
                 <button onClick={handleDHLGenerate} disabled={isDHLProcessing} className="p-3 rounded-2xl border border-slate-200 flex flex-col items-center gap-2 hover:bg-slate-50 active:scale-95 transition-all">
                     <div className="w-8 h-8 bg-slate-100 rounded-xl flex items-center justify-center text-slate-600"><Truck size={16}/></div>
                     <span className="text-[10px] font-bold">DHL Label</span>
                 </button>
                 <button onClick={handleRefund} disabled={completedActions.has('refund')} className="p-3 rounded-2xl border border-slate-200 flex flex-col items-center gap-2 hover:bg-slate-50 active:scale-95 transition-all">
                     <div className="w-8 h-8 bg-slate-100 rounded-xl flex items-center justify-center text-slate-600"><DollarSign size={16}/></div>
                     <span className="text-[10px] font-bold">Refund</span>
                 </button>
                 <button onClick={handleAddressSync} disabled={completedActions.has('address_sync')} className="p-3 rounded-2xl border border-slate-200 flex flex-col items-center gap-2 hover:bg-slate-50 active:scale-95 transition-all col-span-2">
                     <div className="w-8 h-8 bg-slate-100 rounded-xl flex items-center justify-center text-slate-600"><MapPin size={16}/></div>
                     <span className="text-[10px] font-bold">Sync Shipping Address</span>
                 </button>
             </div>


            {/* DEFECT LOG BUTTON */}
            <button 
              onClick={() => setShowDocPicker(true)}
              disabled={isLogging}
              className="w-full group flex items-center gap-4 p-4 rounded-2xl bg-white border border-slate-200 hover:border-blue-600 hover:bg-blue-50/30 transition-all disabled:opacity-50 active:scale-95 mt-2"
            >
              <div className="w-9 h-9 rounded-xl bg-slate-50 text-slate-400 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center shrink-0 transition-all">
                {isLogging ? <Loader2 size={18} className="animate-spin"/> : <FileSpreadsheet size={18} />}
              </div>
              <div className="text-left">
                <p className="text-xs font-black text-slate-800">Add to Defect Log</p>
                <p className="text-[9px] text-slate-400 uppercase font-black tracking-widest group-hover:text-blue-600">Select Doc to Sync</p>
              </div>
            </button>
          </div>
        </section>
      </div>

      {/* Composer Area */}
      {ticket.status !== 'resolved' ? (
      <div className="p-6 border-t border-slate-100 bg-slate-50/40">
        <div className="flex items-center justify-between mb-4 px-1">
          <div className="flex items-center gap-2">
            <Sparkles size={14} className="text-blue-600" />
            <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest">Reply Assistant</span>
          </div>
          <button onClick={() => setIsGenerating(true)} className="p-1.5 hover:bg-white rounded-lg"><RefreshCw size={14} className={isGenerating ? 'animate-spin' : ''}/></button>
        </div>
        
        <div className="relative mb-4">
          <textarea 
            value={reply} 
            onChange={e => setReply(e.target.value)}
            className="w-full h-32 p-4 rounded-2xl border border-slate-200 bg-white text-sm focus:ring-4 focus:ring-blue-500/5 outline-none resize-none"
            placeholder="Type your reply..."
            disabled={isGenerating}
          />
        </div>

        {attachments.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {attachments.map(at => (
              <div key={at} className="px-3 py-1 bg-blue-50 text-blue-700 text-[10px] font-bold rounded-lg flex items-center gap-2">
                {at} <button onClick={() => removeAttachment(at)}><X size={10}/></button>
              </div>
            ))}
          </div>
        )}

        <button 
          onClick={handleSend}
          disabled={!reply.trim()}
          className="w-full py-3 rounded-xl bg-slate-950 text-white font-black text-xs uppercase tracking-widest hover:bg-blue-600 transition-all flex items-center justify-center gap-2"
        >
          Send Reply <Send size={14} />
        </button>
      </div>
      ) : (
          <div className="p-6 bg-slate-50 border-t border-slate-100 text-center">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">This ticket is closed</p>
          </div>
      )}
    </div>
  );
};

export default ActionsPanel;
