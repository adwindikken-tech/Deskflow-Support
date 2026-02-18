
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { 
  Zap, Check, X, Table
} from 'lucide-react';
import { 
  INITIAL_TICKETS, INITIAL_DOCUMENTS 
} from './constants';
import { Ticket, OpsDocument } from './types';
import { AppContext } from './AppContext';
import Sidebar from './components/Sidebar';
import CategorySidebar from './components/CategorySidebar';
import TicketList from './components/TicketList';
import TicketDetail from './components/TicketDetail';
import ActionsPanel from './components/ActionsPanel';
import AutomationsPage from './components/AutomationsPage';
import AnalyticsPage from './components/AnalyticsPage';
import DefectSheet from './components/DefectSheet';
import LandingPage from './components/LandingPage';

const Toast: React.FC<{ message: string; type: string; onClose: () => void }> = ({ message, type, onClose }) => {
  useEffect(() => {
    const t = setTimeout(onClose, 3000);
    return () => clearTimeout(t);
  }, [onClose]);

  const bg = type === 'success' ? 'bg-emerald-500' : type === 'error' ? 'bg-red-500' : 'bg-slate-700';
  return (
    <div className={`fixed bottom-6 right-6 px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 z-[60] text-white text-sm font-medium animate-in slide-in-from-bottom-5 duration-300 ${bg}`}>
      {type === 'success' ? <Check size={18}/> : type === 'error' ? <X size={18}/> : <Zap size={18}/>}
      {message}
    </div>
  );
};

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [tickets, setTickets] = useState<Ticket[]>(INITIAL_TICKETS);
  const [documents, setDocuments] = useState<OpsDocument[]>(INITIAL_DOCUMENTS);
  
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [categoryFilter, setCategoryFilter] = useState('mine'); // Default to My Inbox
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);

  const showToast = useCallback((message: string, type: 'success' | 'error' | 'info' = 'info') => {
    setToast({ message, type });
  }, []);

  const contextValue = useMemo(() => ({ 
    tickets, setTickets, showToast, 
    documents, setDocuments
  }), [tickets, showToast, documents]);

  const selectedTicket = useMemo(() => tickets.find(t => t.id === selectedId) || null, [tickets, selectedId]);

  if (!isLoggedIn) return <LandingPage onLogin={() => setIsLoggedIn(true)} />;

  return (
    <AppContext.Provider value={contextValue}>
      {/* Apply overflow-hidden HERE for the dashboard, not globally */}
      <div className="flex h-screen bg-slate-100 overflow-hidden font-inter">
        <Sidebar page={currentPage} setPage={setCurrentPage} onLogout={() => setIsLoggedIn(false)}/>
        
        <main className="flex-1 overflow-hidden flex flex-col">
          {currentPage === 'dashboard' && (
            <div className="flex h-full overflow-hidden">
              <CategorySidebar selected={categoryFilter} onSelect={setCategoryFilter} tickets={tickets} />
              <TicketList 
                tickets={tickets} 
                selected={selectedId} 
                onSelect={setSelectedId} 
                category={categoryFilter} 
              />
              <TicketDetail ticket={selectedTicket} />
              <ActionsPanel ticket={selectedTicket} />
            </div>
          )}
          {currentPage === 'automations' && <AutomationsPage />}
          {currentPage === 'analytics' && <AnalyticsPage />}
          {currentPage === 'sheet' && <DefectSheet />}
        </main>

        {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      </div>
    </AppContext.Provider>
  );
}
