
export type Channel = 'email' | 'chat' | 'instagram';
export type TicketStatus = 'open' | 'pending' | 'resolved';
export type FulfillmentStatus = 'unfulfilled' | 'shipped' | 'delivered' | 'in_transit';
export type ShipmentStatus = 'pending' | 'in_transit' | 'delivered' | 'delayed';
export type ReturnStatus = 'initiated' | 'received' | null;

export interface Customer {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface Order {
  id: string;
  customerId: string;
  total: number;
  fulfillment: FulfillmentStatus;
  returnStatus: ReturnStatus;
}

export interface Shipment {
  orderId: string;
  carrier: string;
  tracking: string;
  status: ShipmentStatus;
  eta: string;
}

export interface Message {
  from: 'customer' | 'agent' | 'system';
  text: string;
  time: string;
  attachments: string[];
}

export interface Ticket {
  id: string;
  customerId: string;
  orderId: string;
  channel: Channel;
  subject: string;
  status: TicketStatus;
  category: string;
  assignedTo: string | null; // 'me' or null for unassigned
  createdAt: string;
  confidence: number;
  messages: Message[];
}

export interface Category {
  id: string;
  name: string;
  icon: any; // Lucide icon component
  color: string;
}

export interface AutomationRule {
  id: string;
  name: string;
  desc: string;
  enabled: boolean;
  condition: string;
  action: string;
}

// Operations / Sheets Types
export interface SheetRow {
  id: string;
  data: Record<string, string>;
  createdAt: string;
}

export interface SheetColumn {
  id: string;
  name: string;
}

export interface OpsDocument {
  id: string;
  name: string;
  type: 'sheet';
  updatedAt: string;
  columns: SheetColumn[];
  rows: SheetRow[];
}
