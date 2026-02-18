
import React, { createContext } from 'react';
import { Ticket, OpsDocument } from './types';

interface AppContextType {
  tickets: Ticket[];
  setTickets: React.Dispatch<React.SetStateAction<Ticket[]>>;
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  // Documents Management
  documents: OpsDocument[];
  setDocuments: React.Dispatch<React.SetStateAction<OpsDocument[]>>;
}

export const AppContext = createContext<AppContextType>({
  tickets: [],
  setTickets: () => {},
  showToast: () => {},
  documents: [],
  setDocuments: () => {},
});
