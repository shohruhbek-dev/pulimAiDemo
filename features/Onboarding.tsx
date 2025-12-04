import React, { useState } from 'react';
import { AppMode } from '../types';
import { Button, Card } from '../components/UI';
import { ArrowRight, Check, User, Briefcase, Lock, CreditCard } from 'lucide-react';

interface OnboardingProps {
  onComplete: (mode: AppMode) => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const [selectedMode, setSelectedMode] = useState<AppMode>(AppMode.PERSONAL);

  const nextStep = () => setStep(s => s + 1);

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <div className="text-center space-y-6 animate-slide-up">
            <div className="w-20 h-20 bg-primary rounded-2xl mx-auto flex items-center justify-center shadow-xl shadow-primary/40 mb-8 rotate-3">
              <span className="text-4xl text-white font-bold">P</span>
            </div>
            <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white">
              Welcome to <span className="text-primary">Pulim AI</span>
            </h1>
            <p className="text-gray-500 text-lg max-w-md mx-auto">
              The smartest way to manage money in Uzbekistan. Powered by AI, designed for you.
            </p>
            <Button onClick={nextStep} className="w-full py-4 text-lg">Get Started <ArrowRight size={20} /></Button>
          </div>
        );
      case 1:
        return (
          <div className="space-y-6 animate-slide-up">
            <h2 className="text-2xl font-bold text-center">How do you plan to use Pulim?</h2>
            <div className="grid grid-cols-1 gap-4">
              <div 
                onClick={() => setSelectedMode(AppMode.PERSONAL)}
                className={`p-6 rounded-2xl border-2 cursor-pointer transition-all flex items-center gap-4 ${selectedMode === AppMode.PERSONAL ? 'border-primary bg-blue-50 dark:bg-blue-900/20' : 'border-gray-200 dark:border-gray-700'}`}
              >
                <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-xl text-blue-600"><User /></div>
                <div>
                  <h3 className="font-bold">FinHelp (Personal)</h3>
                  <p className="text-sm text-gray-500">Track spending, save money, plan budget.</p>
                </div>
                {selectedMode === AppMode.PERSONAL && <Check className="ml-auto text-primary" />}
              </div>

              <div 
                onClick={() => setSelectedMode(AppMode.BUSINESS)}
                className={`p-6 rounded-2xl border-2 cursor-pointer transition-all flex items-center gap-4 ${selectedMode === AppMode.BUSINESS ? 'border-primary bg-blue-50 dark:bg-blue-900/20' : 'border-gray-200 dark:border-gray-700'}`}
              >
                <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-xl text-purple-600"><Briefcase /></div>
                <div>
                  <h3 className="font-bold">SmartBill (Business)</h3>
                  <p className="text-sm text-gray-500">Invoicing, taxes, payroll & analytics.</p>
                </div>
                {selectedMode === AppMode.BUSINESS && <Check className="ml-auto text-primary" />}
              </div>
            </div>
            <Button onClick={nextStep} className="w-full">Continue</Button>
          </div>
        );
      case 2:
        return (
          <div className="space-y-6 animate-slide-up">
            <h2 className="text-2xl font-bold text-center">Connect your financial life</h2>
            <p className="text-center text-gray-500 text-sm">Securely link your accounts to get AI-powered insights.</p>
            
            <div className="space-y-3">
              {['Humo & UzCard', 'Click & Payme', 'Soliq (Tax API)'].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                  <div className="flex items-center gap-3">
                    <Lock size={18} className="text-green-500" />
                    <span className="font-medium">{item}</span>
                  </div>
                  <div className="w-12 h-6 bg-gray-200 dark:bg-gray-600 rounded-full relative cursor-pointer">
                    <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-all"></div>
                  </div>
                </div>
              ))}
            </div>
            <div className="pt-4">
              <Button onClick={() => onComplete(selectedMode)} className="w-full">Finish Setup</Button>
              <button onClick={() => onComplete(selectedMode)} className="w-full mt-3 text-sm text-gray-500 hover:text-primary">Skip for now</button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-bgLight dark:bg-bgDark flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {renderStep()}
        {step > 0 && (
          <div className="mt-8 flex justify-center gap-2">
            {[0, 1, 2].map(i => (
              <div key={i} className={`h-1 rounded-full transition-all duration-300 ${i === step ? 'w-8 bg-primary' : 'w-2 bg-gray-300'}`} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
