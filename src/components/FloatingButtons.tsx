import React from 'react';
import { MessageCircle, Calendar } from 'lucide-react';
import { WHATSAPP_URL, BOOKING_URL } from '../constants';

export const FloatingButtons = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">

      {/* WhatsApp — sem alteração */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110 active:scale-95"
        aria-label="WhatsApp"
      >
        <MessageCircle size={28} />
      </a>

      {/* Book Now — com pulse dourado e tooltip */}
      <div className="group relative flex items-center justify-end">

        {/* Tooltip */}
        <span
          style={{ fontFamily: 'var(--font-display)' }}
          className="
            absolute right-16 whitespace-nowrap
            bg-white text-black text-[10px] font-bold
            uppercase tracking-[0.15em] px-3 py-1.5
            opacity-0 translate-x-2
            group-hover:opacity-100 group-hover:translate-x-0
            transition-all duration-200 pointer-events-none
          "
        >
          Book Now
        </span>

        {/* Anel pulsante */}
        <span className="absolute inset-0 rounded-full bg-gold/30 animate-ping pointer-events-none" />

        {/* Botão */}
        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gold text-black shadow-lg transition-transform hover:scale-110 active:scale-95"
          aria-label="Book Now"
        >
          <Calendar size={24} />
        </a>

      </div>
    </div>
  );
};
