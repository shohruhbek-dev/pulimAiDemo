
import React, { useState, useRef, useEffect } from 'react';
import { 
  Home, PieChart, FileText, CreditCard, 
  Settings, MessageSquare, Briefcase, User, 
  Moon, Sun, Bell, Menu, LayoutGrid, Check, LogOut, X, Globe
} from 'lucide-react';
import { AppMode, NavPath, Language, Notification } from '../types';
import { Button, Badge } from './UI';
import { MOCK_NOTIFICATIONS, TRANSLATIONS } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  currentPath: NavPath;
  onNavigate: (path: NavPath) => void;
  mode: AppMode;
  onToggleMode: () => void;
  darkMode: boolean;
  onToggleTheme: () => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  onOpenProfile: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ 
  children, currentPath, onNavigate, mode, onToggleMode, 
  darkMode, onToggleTheme, language, setLanguage, onOpenProfile
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>(MOCK_NOTIFICATIONS);
  
  const notifRef = useRef<HTMLDivElement>(null);
  const t = TRANSLATIONS[language];

  // Close notifications on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [notifRef]);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const NavItem = ({ path, icon: Icon, label }: { path: NavPath; icon: any; label: string }) => (
    <button
      onClick={() => { onNavigate(path); setIsMobileMenuOpen(false); }}
      className={`flex items-center gap-3 w-full p-3 rounded-xl transition-all duration-200 group ${
        currentPath === path 
          ? 'bg-primary text-white shadow-lg shadow-primary/30' 
          : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 dark:text-gray-400'
      }`}
    >
      <Icon size={20} className={currentPath === path ? 'animate-pulse' : 'group-hover:scale-110 transition-transform'} />
      <span className="font-medium">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen flex bg-bgLight dark:bg-bgDark transition-colors duration-300 font-sans">
      
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex flex-col w-72 glass-card h-screen sticky top-0 border-r border-white/20 z-40">
        <div className="p-6">
          <h1 className="text-2xl font-bold flex items-center gap-2 text-primary">
            <LayoutGrid className="fill-current" /> Pulim AI
          </h1>
          <div className="mt-2 text-xs font-medium px-2 py-1 bg-primary/10 text-primary rounded inline-block">
             {mode === AppMode.PERSONAL ? 'FinHelp' : 'SmartBill'} Module
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
          <NavItem path={NavPath.DASHBOARD} icon={Home} label={t.dashboard} />
          <NavItem path={NavPath.ANALYTICS} icon={PieChart} label={t.analytics} />
          <NavItem path={NavPath.DOCUMENTS} icon={FileText} label={t.documents} />
          <NavItem path={NavPath.PAYMENTS} icon={CreditCard} label={t.payments} />
          <NavItem path={NavPath.INTEGRATIONS} icon={LayoutGrid} label={t.integrations} />
          
          <div className="pt-6 pb-2 px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">AI Tools</div>
          <NavItem path={NavPath.CHAT} icon={MessageSquare} label={t.assistant} />
          
          <div className="pt-6 pb-2 px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">System</div>
          <NavItem path={NavPath.SUBSCRIPTION} icon={Briefcase} label={t.subscription} />
          <NavItem path={NavPath.SETTINGS} icon={Settings} label={t.settings} />
        </nav>

        <div className="p-4 border-t border-white/10">
          <button 
            onClick={onToggleMode}
            className="w-full flex items-center justify-between p-3 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${mode === AppMode.PERSONAL ? 'bg-blue-100 text-blue-600' : 'bg-purple-100 text-purple-600'}`}>
                {mode === AppMode.PERSONAL ? <User size={18} /> : <Briefcase size={18} />}
              </div>
              <div className="text-left">
                <p className="text-xs text-gray-500">{t.switchMode}</p>
                <p className="text-sm font-semibold">{mode === AppMode.PERSONAL ? 'Business' : 'Personal'}</p>
              </div>
            </div>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 relative">
        
        {/* Header */}
        <header className="sticky top-0 z-30 glass border-b border-white/10 px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4 lg:hidden">
            <button onClick={() => setIsMobileMenuOpen(true)} className="p-2 hover:bg-gray-100 rounded-lg">
              <Menu size={24} />
            </button>
            <span className="font-bold text-xl text-primary">Pulim AI</span>
          </div>

          <div className="flex-1 hidden lg:block">
            <h2 className="text-xl font-semibold capitalize flex items-center gap-2">
              {t[currentPath] || currentPath}
            </h2>
          </div>

          <div className="flex items-center gap-4">
            {/* Language Switcher Mini */}
            <div className="hidden md:flex gap-1 bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
              {['en', 'uz', 'ru'].map((lang) => (
                <button
                  key={lang}
                  onClick={() => setLanguage(lang as Language)}
                  className={`text-xs font-bold px-2 py-1 rounded-md transition-all ${language === lang ? 'bg-white dark:bg-gray-700 shadow-sm text-primary' : 'text-gray-500'}`}
                >
                  {lang.toUpperCase()}
                </button>
              ))}
            </div>

            <button onClick={onToggleTheme} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              {darkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-gray-600" />}
            </button>
            
            {/* Notification Bell */}
            <div className="relative" ref={notifRef}>
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 relative transition-all active:scale-95"
              >
                <Bell size={20} />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-gray-900 animate-pulse"></span>
                )}
              </button>
              
              {showNotifications && (
                <div className="absolute right-0 top-12 w-80 bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-800 overflow-hidden animate-slide-up origin-top-right z-50">
                  <div className="p-4 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
                    <h3 className="font-bold">Notifications</h3>
                    <button onClick={markAllRead} className="text-xs text-primary hover:underline">Mark all read</button>
                  </div>
                  <div className="max-h-64 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="p-8 text-center text-gray-500 text-sm">No new notifications</div>
                    ) : (
                      notifications.map(n => (
                        <div key={n.id} className={`p-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors border-b border-gray-50 dark:border-gray-800 ${!n.isRead ? 'bg-blue-50/50 dark:bg-blue-900/10' : ''}`}>
                          <div className="flex justify-between items-start mb-1">
                            <h4 className={`text-sm font-semibold ${n.type === 'alert' ? 'text-red-500' : n.type === 'success' ? 'text-green-500' : 'text-blue-500'}`}>
                              {n.title}
                            </h4>
                            <span className="text-[10px] text-gray-400">{n.time}</span>
                          </div>
                          <p className="text-xs text-gray-600 dark:text-gray-300">{n.message}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Profile Avatar */}
            <div onClick={onOpenProfile} className="w-9 h-9 rounded-full bg-gradient-to-tr from-primary to-accent cursor-pointer border-2 border-white dark:border-gray-800 shadow-sm hover:scale-105 transition-transform flex items-center justify-center text-white font-bold text-xs">
              JD
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 p-4 lg:p-8 overflow-y-auto max-w-7xl mx-auto w-full animate-fade-in pb-20">
          {children}
        </div>
      </main>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-3/4 max-w-xs bg-white dark:bg-gray-900 shadow-2xl p-6 overflow-y-auto animate-slide-up">
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-2xl font-bold text-primary">Pulim AI</h1>
              <button onClick={() => setIsMobileMenuOpen(false)}><X size={24} /></button>
            </div>
            <div className="space-y-2">
              <NavItem path={NavPath.DASHBOARD} icon={Home} label={t.dashboard} />
              <NavItem path={NavPath.ANALYTICS} icon={PieChart} label={t.analytics} />
              <NavItem path={NavPath.DOCUMENTS} icon={FileText} label={t.documents} />
              <NavItem path={NavPath.PAYMENTS} icon={CreditCard} label={t.payments} />
              <NavItem path={NavPath.CHAT} icon={MessageSquare} label={t.assistant} />
              <NavItem path={NavPath.SETTINGS} icon={Settings} label={t.settings} />
            </div>
            <div className="mt-8 pt-6 border-t border-gray-100 dark:border-gray-800">
               <Button onClick={onToggleMode} variant="secondary" className="w-full justify-start">
                  {t.switchMode} {mode === AppMode.PERSONAL ? 'Business' : 'Personal'}
               </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
