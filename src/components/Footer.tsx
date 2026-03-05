import React from 'react';
import { Instagram, Mail, Phone, MapPin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-black py-20 px-6">
      <div className="mx-auto max-w-6xl grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <h3
            style={{ fontFamily: 'var(--font-display)' }}
            className="mb-6 text-lg font-bold uppercase tracking-[0.2em] text-white"
          >
            Location
          </h3>
          <div className="flex items-start gap-3 text-neutral-400">
            <MapPin className="mt-1 shrink-0" size={18} />
            <p className="text-sm leading-relaxed">
              Dealers Choice Studio<br />
              2000 Westlake Ave N<br />
              Seattle, WA 98109
            </p>
          </div>
        </div>

        <div>
          <h3
            style={{ fontFamily: 'var(--font-display)' }}
            className="mb-6 text-lg font-bold uppercase tracking-[0.2em] text-white"
          >
            Contact
          </h3>
          <div className="space-y-4 text-neutral-400">
            <a href="tel:+12068593746" className="flex items-center gap-3 text-sm hover:text-white transition-colors">
              <Phone size={18} /> (206) 859-3746
            </a>
            <a href="mailto:dealerschoicestudio@gmail.com" className="flex items-center gap-3 text-sm hover:text-white transition-colors">
              <Mail size={18} /> dealerschoicestudio@gmail.com
            </a>
            <a href="https://instagram.com" className="flex items-center gap-3 text-sm hover:text-white transition-colors">
              <Instagram size={18} /> @dealerschoicestudio
            </a>
          </div>
        </div>

        <div>
          <h3
            style={{ fontFamily: 'var(--font-display)' }}
            className="mb-6 text-lg font-bold uppercase tracking-[0.2em] text-white"
          >
            Hours
          </h3>
          <div className="space-y-2 text-sm text-neutral-400">
            <div className="flex justify-between border-b border-white/5 pb-1">
              <span>Mon - Sun</span>
              <span>10:00 am - 10:00 pm</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="mt-20 border-t border-white/5 pt-10 text-center">
        <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-600">
          © {new Date().getFullYear()} Dealers Choice Studio. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};
