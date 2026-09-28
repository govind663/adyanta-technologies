import React from "react";
import { MessageSquare } from "lucide-react";
import { COMPANY_INFO } from "@/data/mockData";
import { storageService } from "@/services/storageService";

export const WhatsAppFloatingButton: React.FC = () => {
  const handleClick = () => {
    storageService.recordEvent("Floating WhatsApp Click");

    window.open(
      COMPANY_INFO.whatsappUrl,
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Chat with ADYANTA Technologies on WhatsApp"
      title="Chat with us on WhatsApp"
      className="fixed bottom-6 left-6 z-40 flex cursor-pointer items-center gap-2 rounded-full bg-emerald-600 p-3.5 text-white shadow-xl transition-all duration-200 hover:scale-105 hover:bg-emerald-700 hover:shadow-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 dark:focus:ring-offset-background"
    >
      <MessageSquare
        className="h-6 w-6 fill-current"
        aria-hidden="true"
      />

      <span className="max-w-0 overflow-hidden whitespace-nowrap px-0 text-xs font-semibold transition-all duration-300 ease-in-out group-hover:max-w-xs group-hover:px-1">
        WhatsApp Us
      </span>
    </button>
  );
};

export const WhatsAppButton = WhatsAppFloatingButton;