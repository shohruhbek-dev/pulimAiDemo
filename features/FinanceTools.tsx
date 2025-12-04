
import React, { useState } from 'react';
import { Card, Button, Input, Badge } from '../components/UI';
import { INTEGRATIONS_LIST } from '../constants';
import { CreditCard, FileText, Download, Share2, Plus, Zap, Wifi, Smartphone, Umbrella, Briefcase, Users, Truck } from 'lucide-react';
import { AppMode } from '../types';

// --- Payments Screen ---
interface PaymentsProps {
  mode: AppMode;
}

export const Payments: React.FC<PaymentsProps> = ({ mode }) => {
  const isBusiness = mode === AppMode.BUSINESS;
  const [activeTab, setActiveTab] = useState<'utilities' | 'business'>('utilities');

  const categories = [
    { name: 'Mobile', icon: Smartphone, color: 'text-blue-500 bg-blue-100' },
    { name: 'Utilities', icon: Zap, color: 'text-yellow-500 bg-yellow-100' },
    { name: 'Internet', icon: Wifi, color: 'text-purple-500 bg-purple-100' },
    { name: 'Insurance', icon: Umbrella, color: 'text-green-500 bg-green-100' },
  ];

  const businessCategories = [
    { name: 'Payroll', icon: Users, color: 'text-indigo-500 bg-indigo-100' },
    { name: 'Vendors', icon: Truck, color: 'text-orange-500 bg-orange-100' },
    { name: 'Taxes', icon: FileText, color: 'text-red-500 bg-red-100' },
    { name: 'Rent', icon: Briefcase, color: 'text-teal-500 bg-teal-100' },
  ];

  const displayCategories = (isBusiness && activeTab === 'business') ? businessCategories : categories;

  return (
    <div className="space-y-6 animate-fade-in">
      {isBusiness && (
          <div className="flex gap-2 p-1 bg-gray-100 dark:bg-gray-800 rounded-xl w-fit">
              <button 
                onClick={() => setActiveTab('business')}
                className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'business' ? 'bg-white dark:bg-gray-700 shadow-sm text-primary' : 'text-gray-500'}`}
              >
                  Business & Payroll
              </button>
              <button 
                onClick={() => setActiveTab('utilities')}
                className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'utilities' ? 'bg-white dark:bg-gray-700 shadow-sm text-primary' : 'text-gray-500'}`}
              >
                  Utilities & Ops
              </button>
          </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {displayCategories.map((cat, i) => (
          <Card key={i} className="flex flex-col items-center justify-center py-8 gap-3 hover:scale-105 transition-transform cursor-pointer group">
            <div className={`p-4 rounded-full ${cat.color} dark:bg-opacity-20 group-hover:scale-110 transition-transform`}>
              <cat.icon size={24} />
            </div>
            <span className="font-semibold">{cat.name}</span>
          </Card>
        ))}
      </div>

      <Card>
        <h3 className="text-lg font-bold mb-4">
            {isBusiness && activeTab === 'business' ? 'Scheduled Business Payments' : 'Saved Payments'}
        </h3>
        <div className="space-y-3">
          {(isBusiness && activeTab === 'business' ? [1,2,3] : [1, 2]).map((i) => (
            <div key={i} className="flex items-center justify-between p-3 border border-gray-100 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-white ${isBusiness && activeTab === 'business' ? 'bg-indigo-600' : 'bg-blue-600'}`}>
                    {isBusiness && activeTab === 'business' ? 'E' : 'U'}
                </div>
                <div>
                  <p className="font-semibold">
                      {isBusiness && activeTab === 'business' ? `Employee Group ${String.fromCharCode(64+i)}` : 'Ucell Main'}
                  </p>
                  <p className="text-xs text-gray-500">
                      {isBusiness && activeTab === 'business' ? 'Payroll • Due Today' : '+998 93 123 45 67'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                  {isBusiness && activeTab === 'business' && <span className="font-bold text-sm">{(i * 4500000).toLocaleString()} UZS</span>}
                  <Button variant="secondary" className="px-4 py-1 text-sm h-auto">Pay</Button>
              </div>
            </div>
          ))}
        </div>
        <Button className="w-full mt-4" variant="ghost">+ Add New {isBusiness ? 'Batch' : 'Payment'}</Button>
      </Card>
    </div>
  );
};

// --- Documents Screen (SmartBill) ---
export const Documents: React.FC = () => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">E-Invoices & Contracts</h2>
        <Button><Plus size={18} /> Create Invoice</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="group relative overflow-hidden">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-gray-500">Invoice #INV-{2024000+i}</p>
                <h3 className="font-bold text-lg">Tech Solutions LLC</h3>
                <p className="text-sm mt-1 font-mono">12,500,000 UZS</p>
              </div>
              <Badge color={i === 1 ? 'green' : 'yellow'}>{i === 1 ? 'Paid' : 'Pending'}</Badge>
            </div>
            <div className="mt-6 flex gap-2 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity">
              <Button variant="secondary" className="flex-1 text-xs py-2 h-auto"><Download size={14} /> PDF</Button>
              <Button variant="secondary" className="flex-1 text-xs py-2 h-auto"><Share2 size={14} /> Send</Button>
            </div>
          </Card>
        ))}
      </div>
      
      <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-primary text-white rounded-xl">
            <FileText size={24} />
          </div>
          <div>
            <h4 className="font-bold text-primary">AI Auto-Fill</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">Upload a contract photo and let Pulim draft the invoice automatically.</p>
          </div>
          <Button className="ml-auto" variant="primary">Try Now</Button>
        </div>
      </Card>
    </div>
  );
};

// --- Integrations Screen ---
export const Integrations: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
      {INTEGRATIONS_LIST.map((item) => (
        <Card key={item.id} className={`border-2 transition-all ${item.connected ? 'border-success/30 bg-green-50/50 dark:bg-green-900/10' : 'border-transparent hover:border-gray-200'}`}>
          <div className="flex items-center justify-between mb-4">
            <span className="text-3xl">{item.logo}</span>
            <div className={`w-3 h-3 rounded-full ${item.connected ? 'bg-green-500 animate-pulse' : 'bg-gray-300'}`} />
          </div>
          <h3 className="font-bold text-lg">{item.name}</h3>
          <p className="text-sm text-gray-500 mb-4 capitalize">{item.type} Integration</p>
          <Button 
            variant={item.connected ? "secondary" : "primary"} 
            className="w-full text-sm"
          >
            {item.connected ? 'Manage' : 'Connect'}
          </Button>
        </Card>
      ))}
      <Card className="flex flex-col items-center justify-center border-dashed border-2 border-gray-300 dark:border-gray-700 bg-transparent min-h-[200px] hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors cursor-pointer">
        <Plus size={32} className="text-gray-400 mb-2" />
        <p className="text-gray-500 font-medium">Request Integration</p>
      </Card>
    </div>
  );
};
