
import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { Onboarding } from './features/Onboarding';
import { Dashboard } from './features/Dashboard';
import { AIChat } from './features/AIChat';
import { Payments, Documents, Integrations } from './features/FinanceTools';
import { Analytics } from './features/Analytics';
import { Settings } from './features/Settings';
import { Profile } from './features/Profile';
import { AppMode, NavPath, Language, Transaction } from './types';
import { Card, Badge, Modal } from './components/UI';
import { MOCK_TRANSACTIONS, MOCK_BUSINESS_TRANSACTIONS } from './constants';

const App: React.FC = () => {
  // State
  const [hasOnboarded, setHasOnboarded] = useState(false);
  const [currentPath, setCurrentPath] = useState<NavPath>(NavPath.DASHBOARD);
  const [appMode, setAppMode] = useState<AppMode>(AppMode.PERSONAL);
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState<Language>('en');
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  
  // All transactions view state
  const [isActivityModalOpen, setIsActivityModalOpen] = useState(false);

  // Initialize Theme
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleOnboardingComplete = (selectedMode: AppMode) => {
    setAppMode(selectedMode);
    setHasOnboarded(true);
  };

  const toggleMode = () => {
    setAppMode(prev => prev === AppMode.PERSONAL ? AppMode.BUSINESS : AppMode.PERSONAL);
  };

  const allTransactions = appMode === AppMode.PERSONAL ? MOCK_TRANSACTIONS : MOCK_BUSINESS_TRANSACTIONS;

  // Render Page Content
  const renderContent = () => {
    switch (currentPath) {
      case NavPath.DASHBOARD:
        return <Dashboard mode={appMode} onViewAllActivity={() => setIsActivityModalOpen(true)} />;
      case NavPath.CHAT:
        return <AIChat mode={appMode} />;
      case NavPath.PAYMENTS:
        return <Payments mode={appMode} />;
      case NavPath.DOCUMENTS:
        return appMode === AppMode.BUSINESS ? <Documents /> : (
          <div className="flex flex-col items-center justify-center h-full text-center p-12">
            <h2 className="text-2xl font-bold mb-2">Business Feature</h2>
            <p className="text-gray-500 mb-6">Switch to SmartBill (Business Mode) to access invoicing.</p>
            <button onClick={toggleMode} className="text-primary font-bold underline">Switch Mode</button>
          </div>
        );
      case NavPath.INTEGRATIONS:
        return <Integrations />;
      case NavPath.ANALYTICS:
        return <Analytics mode={appMode} />;
      case NavPath.SETTINGS:
        return <Settings darkMode={darkMode} onToggleTheme={() => setDarkMode(!darkMode)} language={language} setLanguage={setLanguage} />;
      case NavPath.SUBSCRIPTION:
        return (
           <div className="animate-fade-in grid md:grid-cols-2 gap-6">
             <Card className="border-2 border-transparent">
               <h3 className="text-xl font-bold">Free</h3>
               <p className="text-3xl font-bold my-4">0 UZS</p>
               <ul className="space-y-2 text-sm text-gray-500 mb-6">
                 <li>• Basic Expense Tracking</li>
                 <li>• 1 Linked Card</li>
                 <li>• Standard AI Support</li>
               </ul>
               <button className="w-full py-2 rounded-xl bg-gray-200 text-gray-700 font-bold">Current Plan</button>
             </Card>
             <Card className="border-2 border-primary bg-primary/5">
               <div className="flex justify-between">
                <h3 className="text-xl font-bold text-primary">Premium</h3>
                <Badge color="blue">Best Value</Badge>
               </div>
               <p className="text-3xl font-bold my-4">29,000 UZS<span className="text-sm font-normal text-gray-500">/mo</span></p>
               <ul className="space-y-2 text-sm text-gray-600 mb-6">
                 <li>• Unlimited Accounts</li>
                 <li>• Advanced Business Analytics</li>
                 <li>• Tax Automation</li>
                 <li>• Priority AI Support</li>
               </ul>
               <button className="w-full py-2 rounded-xl bg-primary text-white font-bold shadow-lg shadow-primary/30">Upgrade Now</button>
             </Card>
           </div>
        );
      default:
        return <div>Page not found</div>;
    }
  };

  if (!hasOnboarded) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  return (
    <>
      <Layout
        currentPath={currentPath}
        onNavigate={setCurrentPath}
        mode={appMode}
        onToggleMode={toggleMode}
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode(!darkMode)}
        language={language}
        setLanguage={setLanguage}
        onOpenProfile={() => setIsProfileOpen(true)}
      >
        {renderContent()}
      </Layout>

      {/* Global Modals */}
      <Profile isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} mode={appMode} />

      <Modal isOpen={isActivityModalOpen} onClose={() => setIsActivityModalOpen(false)} title="Full Transaction History">
        <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
            {allTransactions.map(tx => (
                <div key={tx.id} className="flex justify-between items-center p-3 border-b border-gray-100 dark:border-gray-800 last:border-0">
                    <div className="flex items-center gap-3">
                        <span className="text-2xl">{tx.logo}</span>
                        <div>
                            <p className="font-bold text-sm">{tx.title}</p>
                            <p className="text-xs text-gray-500">{tx.date} • {tx.category}</p>
                        </div>
                    </div>
                    <div className="text-right">
                        <p className={`font-bold text-sm ${tx.amount > 0 ? 'text-green-500' : 'text-gray-900 dark:text-white'}`}>
                            {tx.amount > 0 ? '+' : ''}{tx.amount.toLocaleString()} UZS
                        </p>
                        <Badge color={tx.status === 'completed' ? 'green' : 'yellow'}>{tx.status}</Badge>
                    </div>
                </div>
            ))}
            <button className="w-full text-center text-primary text-sm font-bold mt-4">Load More</button>
        </div>
      </Modal>
    </>
  );
};

export default App;
