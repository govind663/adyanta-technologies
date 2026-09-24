import React from 'react';
import { MessageSquare } from 'lucide-react';
import { COMPANY_INFO } from '@/data/mockData';
import { storageService } from '@/services/storageService';

export const WhatsAppFloatingButton: React.FC = () => {
  const handleClick = () => {
    storageService.recordEvent('Floating WhatsApp Click');
    window.open(COMPANY_INFO.whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <button
      onClick={handleClick}
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 left-6 z-40 bg-emerald-600 hover:bg-emerald-700 text-white p-3.5 rounded-full shadow-xl hover:shadow-2xl transition-all duration-200 transform hover:scale-105 flex items-center gap-2 group cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-500"
    >
      <MessageSquare className="w-6 h-6 fill-current" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 ease-in-out text-xs font-semibold px-0 group-hover:px-1">
        WhatsApp Us
      </span>
    </button>
  );
};

export const WhatsAppButton = WhatsAppFloatingButton;
