
import React from 'react';
import { Card, Button } from '../components/UI';
import { Shield, Globe, Bell, Download, Trash2, Moon, CreditCard } from 'lucide-react';
import { Language } from '../types';

interface SettingsProps {
  darkMode: boolean;
  onToggleTheme: () => void;
  language: Language;
  setLanguage: (lang: Language) => void;
}

export const Settings: React.FC<SettingsProps> = ({ darkMode, onToggleTheme, language, setLanguage }) => {
  return (
    <div className="space-y-6 animate-fade-in max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold">Account Settings</h2>
      
      {/* Preferences */}
      <Card>
        <h3 className="text-lg font-bold mb-4">Preferences</h3>
        <div className="space-y-4">
            <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-700">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-100 text-blue-600 rounded-lg"><Globe size={18} /></div>
                    <span>Language</span>
                </div>
                <div className="flex gap-2">
                    {(['en', 'uz', 'ru'] as Language[]).map(l => (
                        <button 
                            key={l}
                            onClick={() => setLanguage(l)}
                            className={`px-3 py-1 rounded-md text-sm font-bold border transition-colors ${language === l ? 'bg-primary text-white border-primary' : 'bg-transparent text-gray-500 border-gray-200'}`}
                        >
                            {l.toUpperCase()}
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-700">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-purple-100 text-purple-600 rounded-lg"><Moon size={18} /></div>
                    <span>Dark Mode</span>
                </div>
                <button 
                    onClick={onToggleTheme}
                    className={`w-12 h-6 rounded-full transition-colors relative ${darkMode ? 'bg-primary' : 'bg-gray-300'}`}
                >
                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${darkMode ? 'left-7' : 'left-1'}`}></div>
                </button>
            </div>

            <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-700">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-green-100 text-green-600 rounded-lg"><CreditCard size={18} /></div>
                    <span>Primary Currency</span>
                </div>
                <select className="bg-transparent font-bold outline-none text-right">
                    <option>UZS (So'm)</option>
                    <option>USD ($)</option>
                </select>
            </div>
        </div>
      </Card>

      {/* Security */}
      <Card>
          <h3 className="text-lg font-bold mb-4">Security</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-700">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-orange-100 text-orange-600 rounded-lg"><Shield size={18} /></div>
                    <div>
                        <p className="font-medium">Two-Factor Authentication (2FA)</p>
                        <p className="text-xs text-gray-500">Secure your account with SMS codes</p>
                    </div>
                </div>
                <Button variant="secondary" className="text-xs py-2 h-auto">Enable</Button>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-700">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-yellow-100 text-yellow-600 rounded-lg"><Bell size={18} /></div>
                    <div>
                        <p className="font-medium">Login Alerts</p>
                        <p className="text-xs text-gray-500">Get notified of new device logins</p>
                    </div>
                </div>
                <div className="w-12 h-6 bg-green-500 rounded-full relative cursor-pointer"><div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div></div>
            </div>
          </div>
      </Card>

      {/* Data Management */}
      <Card>
          <h3 className="text-lg font-bold mb-4">Data Management</h3>
          <div className="flex flex-col md:flex-row gap-4">
              <Button variant="secondary" className="flex-1"><Download size={18} /> Export Financial Data (CSV)</Button>
              <Button variant="danger" className="flex-1 opacity-80 hover:opacity-100"><Trash2 size={18} /> Delete Account</Button>
          </div>
      </Card>
    </div>
  );
};
