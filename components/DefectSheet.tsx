
import React, { useContext, useState } from 'react';
import { AppContext } from '../AppContext';
import { Table, Plus, Trash2, X, Settings2, Download, Search, FileSpreadsheet, ChevronLeft, FolderOpen, MoreHorizontal, Check } from 'lucide-react';

const DefectSheet: React.FC = () => {
  const { documents, setDocuments, showToast } = useContext(AppContext);
  const [activeDocId, setActiveDocId] = useState<string | null>(null);
  
  // Doc Editing State
  const [isConfiguring, setIsConfiguring] = useState(false);
  const [newColName, setNewColName] = useState('');
  const [search, setSearch] = useState('');
  
  // Creation State
  const [isCreating, setIsCreating] = useState(false);
  const [newDocName, setNewDocName] = useState('');

  const activeDoc = documents.find(d => d.id === activeDocId);

  // --- Document Management ---
  const handleCreateDoc = () => {
      if(!newDocName.trim()) return;
      
      const newDoc = {
          id: `doc_${Date.now()}`,
          name: newDocName,
          type: 'sheet' as const,
          updatedAt: new Date().toISOString(),
          columns: [{ id: '1', name: 'Column A' }, { id: '2', name: 'Column B' }],
          rows: []
      };
      setDocuments(prev => [newDoc, ...prev]);
      showToast('New spreadsheet created', 'success');
      setIsCreating(false);
      setNewDocName('');
      setActiveDocId(newDoc.id);
  }

  // --- Sheet Logic (Applies to Active Doc) ---
  const addColumn = () => {
    if (!newColName.trim() || !activeDoc) return;
    const exists = activeDoc.columns.some(c => c.name.toLowerCase() === newColName.toLowerCase());
    if (exists) { showToast('Column already exists', 'error'); return; }
    
    setDocuments(prev => prev.map(d => d.id === activeDocId ? {
        ...d,
        columns: [...d.columns, { id: `col_${Date.now()}`, name: newColName }]
    } : d));
    setNewColName('');
  };

  const deleteRow = (rowId: string) => {
      if(!activeDoc) return;
      setDocuments(prev => prev.map(d => d.id === activeDocId ? {
          ...d,
          rows: d.rows.filter(r => r.id !== rowId)
      } : d));
  }

  // --- VIEW: FILE EXPLORER ---
  if (!activeDoc) {
      return (
          <div className="flex-1 bg-[#F9FAFB] p-12 overflow-y-auto">
              <div className="max-w-6xl mx-auto">
                  <div className="flex items-center justify-between mb-12">
                      <div>
                          <h1 className="text-3xl font-black text-slate-800 tracking-tight">Operations Drive</h1>
                          <p className="text-slate-500 font-medium mt-2">Manage defect logs, return trackers, and operational sheets.</p>
                      </div>
                      <button 
                        onClick={() => setIsCreating(true)}
                        className="px-6 py-4 bg-blue-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all flex items-center gap-3 active:scale-95"
                      >
                          <Plus size={18}/> New Sheet
                      </button>
                  </div>

                  {isCreating && (
                      <div className="mb-8 p-6 bg-white rounded-[2rem] border border-blue-100 shadow-xl shadow-blue-50/50 animate-in slide-in-from-top-4">
                          <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Name your new file</label>
                          <div className="flex gap-4">
                              <input 
                                autoFocus
                                value={newDocName}
                                onChange={(e) => setNewDocName(e.target.value)}
                                placeholder="e.g. Q4 Returns Log"
                                className="flex-1 px-6 py-4 bg-slate-50 rounded-2xl border border-slate-200 font-bold focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none"
                                onKeyDown={(e) => e.key === 'Enter' && handleCreateDoc()}
                              />
                              <button onClick={handleCreateDoc} className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-black transition-colors">
                                  Create
                              </button>
                              <button onClick={() => setIsCreating(false)} className="px-6 py-4 text-slate-400 hover:text-slate-600 transition-colors">
                                  Cancel
                              </button>
                          </div>
                      </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                      {documents.map(doc => (
                          <div 
                            key={doc.id}
                            onClick={() => setActiveDocId(doc.id)}
                            className="group bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl hover:border-blue-200 hover:-translate-y-1 transition-all cursor-pointer relative"
                          >
                              <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 mb-6 group-hover:scale-110 transition-transform">
                                  <FileSpreadsheet size={24} />
                              </div>
                              <h3 className="font-bold text-slate-800 text-lg mb-1">{doc.name}</h3>
                              <p className="text-xs text-slate-400 font-medium">Edited {new Date(doc.updatedAt).toLocaleDateString()}</p>
                              
                              <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                                  <button className="p-2 hover:bg-slate-100 rounded-full"><MoreHorizontal size={16} className="text-slate-400"/></button>
                              </div>
                          </div>
                      ))}
                      
                      {/* Empty State / Create New Card */}
                      <button onClick={() => setIsCreating(true)} className="border-2 border-dashed border-slate-200 rounded-[2rem] flex flex-col items-center justify-center text-slate-300 hover:border-blue-300 hover:text-blue-500 hover:bg-blue-50/50 transition-all min-h-[200px]">
                          <Plus size={32} />
                          <span className="text-xs font-black uppercase tracking-widest mt-4">Create New</span>
                      </button>
                  </div>
              </div>
          </div>
      );
  }

  // --- VIEW: SHEET EDITOR ---
  const filteredRows = activeDoc.rows.filter(row => 
    Object.values(row.data).some(val => (val as string).toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="flex-1 flex flex-col bg-[#F9FAFB] overflow-hidden">
      {/* Header */}
      <div className="h-20 bg-white flex items-center justify-between px-6 border-b border-slate-100 shrink-0">
        <div className="flex items-center gap-4">
          <button onClick={() => setActiveDocId(null)} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
              <ChevronLeft size={20} className="text-slate-500"/>
          </button>
          <div className="w-11 h-11 rounded-[14px] bg-emerald-500 text-white flex items-center justify-center shadow-lg shadow-emerald-100">
            <FileSpreadsheet size={22} />
          </div>
          <div>
            <h2 className="text-base font-black text-slate-900 tracking-tight leading-none">{activeDoc.name}</h2>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1.5 flex items-center gap-1.5">
              Auto-saving...
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
            <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Filter data..."
                  className="pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold focus:ring-2 focus:ring-blue-500/10 outline-none w-48 transition-all"
                />
            </div>
            <button 
                onClick={() => setIsConfiguring(!isConfiguring)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                isConfiguring ? 'bg-slate-900 text-white shadow-xl' : 'bg-white border border-slate-200 text-slate-500 hover:bg-slate-50'
                }`}
            >
                <Settings2 size={14} /> Columns
            </button>
            <button className="p-2.5 bg-white border border-slate-200 text-slate-400 rounded-xl hover:bg-slate-50 transition-colors">
                <Download size={18} />
            </button>
        </div>
      </div>

      {/* Configuration Tray */}
      {isConfiguring && (
        <div className="p-6 bg-slate-100 border-b border-slate-200 animate-in slide-in-from-top-4 duration-300">
            <div className="flex items-center gap-4">
                <input 
                    value={newColName}
                    onChange={e => setNewColName(e.target.value)}
                    placeholder="New Column Name"
                    className="px-4 py-2 bg-white rounded-xl text-sm outline-none border border-slate-300"
                    onKeyDown={e => e.key === 'Enter' && addColumn()}
                />
                <button onClick={addColumn} className="px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold uppercase">Add</button>
            </div>
            <div className="flex flex-wrap gap-2 mt-4">
                {activeDoc.columns.map(col => (
                    <span key={col.id} className="px-3 py-1 bg-white border border-slate-300 rounded-lg text-xs font-bold text-slate-600">{col.name}</span>
                ))}
            </div>
        </div>
      )}

      {/* Table Surface */}
      <div className="flex-1 overflow-auto p-8">
        <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden min-h-[500px]">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[1000px]">
                <thead>
                  <tr className="bg-slate-50/50">
                    <th className="py-5 px-6 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 w-16">#</th>
                    {activeDoc.columns.map(col => (
                      <th key={col.id} className="py-5 px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">{col.name}</th>
                    ))}
                    <th className="py-5 px-6 border-b border-slate-100"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {filteredRows.map((row, i) => (
                    <tr key={row.id} className="group hover:bg-blue-50/20 transition-all duration-200">
                      <td className="py-5 px-6 text-[10px] font-bold text-slate-300">{i + 1}</td>
                      {activeDoc.columns.map(col => (
                        <td key={col.id} className="py-5 px-4 text-[13px] font-bold text-slate-700 tracking-tight leading-snug">
                          {row.data[col.name] === "N/A" || !row.data[col.name] ? (
                            <span className="text-slate-300 font-medium italic">--</span>
                          ) : (
                            row.data[col.name]
                          )}
                        </td>
                      ))}
                      <td className="py-5 px-6 text-right">
                        <button onClick={() => deleteRow(row.id)} className="p-2 text-slate-200 hover:text-rose-500 transition-colors opacity-0 group-hover:opacity-100"><Trash2 size={16}/></button>
                      </td>
                    </tr>
                  ))}
                  {filteredRows.length === 0 && (
                      <tr><td colSpan={10} className="py-20 text-center text-slate-400 text-xs font-bold uppercase tracking-widest">Document Empty</td></tr>
                  )}
                </tbody>
              </table>
            </div>
        </div>
      </div>
    </div>
  );
};

export default DefectSheet;
