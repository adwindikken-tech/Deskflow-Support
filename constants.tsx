
import React from 'react';
import { 
  Inbox, Package, CreditCard, RotateCcw, AlertTriangle, 
  MapPin, XCircle, HelpCircle, Mail, MessageCircle, Instagram, CheckCircle2,
  LayoutGrid, UserCheck
} from 'lucide-react';
import { Customer, Order, Shipment, Category, Ticket, AutomationRule, OpsDocument } from './types';

export const CUSTOMERS: Customer[] = [
  { id: 'c1', name: 'Emma Thompson', email: 'emma.t@gmail.com' },
  { id: 'c2', name: 'Marcus Chen', email: 'mchen@outlook.com' },
  { id: 'c3', name: 'Sophie Martin', email: 'sophie.martin@yahoo.fr' },
  { id: 'c4', name: 'James Wilson', email: 'jwilson@icloud.com' },
  { id: 'c5', name: 'Yuki Tanaka', email: 'yuki.t@gmail.com' },
  { id: 'c6', name: 'Carlos Rodriguez', email: 'carlos.r@hotmail.com' },
  { id: 'c7', name: 'Anna Kowalski', email: 'anna.k@wp.pl' },
  { id: 'c8', name: 'David Miller', email: 'dmiller@gmail.com' },
];

export const ORDERS: Order[] = [
  { id: 'ORD-1847', customerId: 'c1', total: 175.97, fulfillment: 'shipped', returnStatus: null },
  { id: 'ORD-1832', customerId: 'c2', total: 299.99, fulfillment: 'delivered', returnStatus: 'initiated' },
  { id: 'ORD-1819', customerId: 'c3', total: 239.98, fulfillment: 'shipped', returnStatus: null },
  { id: 'ORD-1805', customerId: 'c4', total: 349.99, fulfillment: 'unfulfilled', returnStatus: null },
  { id: 'ORD-1791', customerId: 'c5', total: 99.98, fulfillment: 'delivered', returnStatus: 'received' },
  { id: 'ORD-1778', customerId: 'c6', total: 239.98, fulfillment: 'shipped', returnStatus: null },
  { id: 'ORD-1764', customerId: 'c7', total: 129.99, fulfillment: 'delivered', returnStatus: null },
  { id: 'ORD-1750', customerId: 'c8', total: 119.98, fulfillment: 'in_transit', returnStatus: null },
];

export const SHIPMENTS: Shipment[] = [
  { orderId: 'ORD-1847', carrier: 'DHL', tracking: 'DHL789456123', status: 'in_transit', eta: '2024-03-22' },
  { orderId: 'ORD-1832', carrier: 'DHL', tracking: 'DHL456789321', status: 'delivered', eta: '2024-03-19' },
  { orderId: 'ORD-1819', carrier: 'DHL', tracking: 'DHL321654987', status: 'in_transit', eta: '2024-03-23' },
  { orderId: 'ORD-1805', carrier: 'DHL', tracking: 'DHL147258369', status: 'pending', eta: '2024-03-25' },
  { orderId: 'ORD-1791', carrier: 'DHL', tracking: 'DHL963852741', status: 'delivered', eta: '2024-03-17' },
  { orderId: 'ORD-1778', carrier: 'DHL', tracking: 'DHL741852963', status: 'delayed', eta: '2024-03-26' },
  { orderId: 'ORD-1764', carrier: 'DHL', tracking: 'DHL852963741', status: 'delivered', eta: '2024-03-15' },
  { orderId: 'ORD-1750', carrier: 'DHL', tracking: 'DHL159753486', status: 'in_transit', eta: '2024-03-24' },
];

export const CATEGORIES: Category[] = [
  { id: 'mine', name: 'My Inbox', icon: Inbox, color: 'blue' },
  { id: 'all_tickets', name: 'All Tickets', icon: LayoutGrid, color: 'slate' },
  // Unassigned Queues
  { id: 'wismo', name: 'Where is my order?', icon: Package, color: 'blue' },
  { id: 'refund', name: 'Refund Request', icon: CreditCard, color: 'purple' },
  { id: 'return', name: 'Return Request', icon: RotateCcw, color: 'orange' },
  { id: 'damaged', name: 'Damaged Item', icon: AlertTriangle, color: 'red' },
  { id: 'address', name: 'Address Change', icon: MapPin, color: 'amber' },
  { id: 'cancel', name: 'Cancellation', icon: XCircle, color: 'rose' },
  { id: 'closed', name: 'Resolved', icon: CheckCircle2, color: 'emerald' },
];

export const INITIAL_TICKETS: Ticket[] = [
  { id: 't1', customerId: 'c1', orderId: 'ORD-1847', channel: 'email', subject: 'Where is my order?', status: 'open', assignedTo: 'me', category: 'wismo', createdAt: '2024-03-20T09:15:00', confidence: 92, messages: [{ from: 'customer', text: 'Hi, I placed order #ORD-1847 five days ago. Where is my package?', time: '09:15', attachments: [] }] },
  { id: 't2', customerId: 'c2', orderId: 'ORD-1832', channel: 'email', subject: 'I want a refund', status: 'open', assignedTo: null, category: 'refund', createdAt: '2024-03-20T08:42:00', confidence: 88, messages: [{ from: 'customer', text: 'I want a full refund for my smart watch please.', time: '08:42', attachments: [] }] },
  { id: 't3', customerId: 'c3', orderId: 'ORD-1819', channel: 'email', subject: 'Change my address', status: 'pending', assignedTo: 'me', category: 'address', createdAt: '2024-03-20T08:30:00', confidence: 91, messages: [{ from: 'customer', text: 'Please update my shipping address to: 45 Rue de Lyon, Paris', time: '08:30', attachments: [] }] },
  { id: 't4', customerId: 'c4', orderId: 'ORD-1805', channel: 'instagram', subject: 'Package damaged', status: 'open', assignedTo: null, category: 'damaged', createdAt: '2024-03-20T08:15:00', confidence: 85, messages: [{ from: 'customer', text: 'My headphones arrived broken! Box was crushed.', time: '08:15', attachments: [] }] },
  { id: 't5', customerId: 'c5', orderId: 'ORD-1791', channel: 'email', subject: 'Return wrong color', status: 'open', assignedTo: null, category: 'return', createdAt: '2024-03-20T07:58:00', confidence: 89, messages: [{ from: 'customer', text: 'I ordered black but got white. Want to return it.', time: '07:58', attachments: [] }] },
  { id: 't6', customerId: 'c6', orderId: 'ORD-1778', channel: 'chat', subject: 'Order delayed', status: 'pending', assignedTo: null, category: 'wismo', createdAt: '2024-03-20T07:45:00', confidence: 90, messages: [{ from: 'customer', text: 'Tracking shows delayed. When will it arrive?', time: '07:45', attachments: [] }] },
  { id: 't7', customerId: 'c7', orderId: 'ORD-1764', channel: 'email', subject: 'Invoice request', status: 'resolved', assignedTo: 'me', category: 'question', createdAt: '2024-03-19T16:30:00', confidence: 95, messages: [{ from: 'customer', text: 'Can you send me the invoice?', time: '16:30', attachments: [] }, { from: 'agent', text: 'Hi Anna! Invoice attached.', time: '16:38', attachments: ['invoice.pdf'] }] },
  { id: 't8', customerId: 'c8', orderId: 'ORD-1750', channel: 'instagram', subject: 'Cancel my order', status: 'open', assignedTo: null, category: 'cancel', createdAt: '2024-03-20T06:55:00', confidence: 93, messages: [{ from: 'customer', text: 'Please cancel my order immediately!', time: '06:55', attachments: [] }] },
];

export const CHANNEL_ICONS = {
  email: Mail,
  chat: MessageCircle,
  instagram: Instagram,
};

export const INITIAL_RULES: AutomationRule[] = [
  { id: 'a1', name: 'AI Classify WISMO', desc: 'Auto-detect tracking questions', enabled: true, condition: 'Keywords: where, track', action: 'Category → WISMO' },
  { id: 'a2', name: 'AI Classify Returns', desc: 'Auto-detect return requests', enabled: true, condition: 'Keywords: return, exchange', action: 'Category → Return' },
  { id: 'a3', name: 'AI Classify Refunds', desc: 'Auto-detect refund requests', enabled: true, condition: 'Keywords: refund, money', action: 'Category → Refund' },
  { id: 'a4', name: 'High Value Priority', desc: 'Boost priority for €200+', enabled: true, condition: 'order.total > 200', action: 'Priority +20' },
  { id: 'a5', name: 'Refund Policy', desc: 'Require return received', enabled: true, condition: 'Category = Refund', action: 'Check: return received' },
];

export const INITIAL_DOCUMENTS: OpsDocument[] = [
  {
    id: 'doc_1',
    name: 'Q1 Defect Log',
    type: 'sheet',
    updatedAt: '2024-03-20T10:00:00',
    columns: [
      { id: '1', name: 'Customer Name' },
      { id: '2', name: 'Order ID' },
      { id: '3', name: 'Product Type' },
      { id: '4', name: 'Issue Description' }
    ],
    rows: []
  },
  {
    id: 'doc_2',
    name: 'Return Fraud Tracker',
    type: 'sheet',
    updatedAt: '2024-03-18T14:30:00',
    columns: [
      { id: '1', name: 'Customer Name' },
      { id: '2', name: 'Return Reason' },
      { id: '3', name: 'Risk Score' }
    ],
    rows: []
  }
];
