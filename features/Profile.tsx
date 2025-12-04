
import React from 'react';
import { Modal, Button, Badge } from '../components/UI';
import { User, Mail, Phone, ShieldCheck, CreditCard } from 'lucide-react';
import { AppMode } from '../types';

interface ProfileProps {
  isOpen: boolean;
  onClose: () => void;
  mode: AppMode;
}

export const Profile: React.FC<ProfileProps> = ({ isOpen, onClose, mode }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="My Profile">
      <div className="text-center mb-6">
        <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-tr from-primary to-accent p-1">
            <div className="w-full h-full rounded-full bg-white dark:bg-gray-800 flex items-center justify-center text-3xl font-bold text-gray-700 dark:text-gray-200">
                JD
            </div>
        </div>
        <h2 className="text-xl font-bold mt-4">Jahongir Doe</h2>
        <div className="flex justify-center gap-2 mt-2">
            <Badge color="blue">{mode === AppMode.PERSONAL ? 'Personal' : 'Business Owner'}</Badge>
            <Badge color="yellow">Premium</Badge>
        </div>
      </div>

      <div className="space-y-4">
        <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl flex items-center gap-3">
            <Mail className="text-gray-400" size={20} />
            <div>
                <p className="text-xs text-gray-500">Email</p>
                <p className="font-medium text-sm">jahongir.doe@example.com</p>
            </div>
        </div>
        <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl flex items-center gap-3">
            <Phone className="text-gray-400" size={20} />
            <div>
                <p className="text-xs text-gray-500">Phone</p>
                <p className="font-medium text-sm">+998 90 123 45 67</p>
            </div>
        </div>
        <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl flex items-center gap-3">
            <ShieldCheck className="text-green-500" size={20} />
            <div>
                <p className="text-xs text-gray-500">ID Verification</p>
                <p className="font-medium text-sm text-green-600">Verified (MyID)</p>
            </div>
        </div>
        
        <div className="pt-4 border-t border-gray-100 dark:border-gray-700">
            <h4 className="font-bold mb-3 text-sm">Linked Cards</h4>
            <div className="flex gap-2 overflow-x-auto pb-2">
                <div className="min-w-[120px] p-3 rounded-xl bg-blue-600 text-white text-xs">
                    <p className="font-bold mb-4">Humo</p>
                    <p>•••• 4231</p>
                </div>
                <div className="min-w-[120px] p-3 rounded-xl bg-green-600 text-white text-xs">
                    <p className="font-bold mb-4">UzCard</p>
                    <p>•••• 9988</p>
                </div>
            </div>
        </div>
      </div>
      <div className="mt-6">
          <Button onClick={onClose} variant="secondary" className="w-full">Close</Button>
      </div>
    </Modal>
  );
};
