import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HERO_IMAGES, BOOKING_URL, LOGO_URL } from '../constants';

export const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      <AnimatePresence>
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 2 }}
          className="absolute inset-0"
        >
          <div 
            className="h-full w-full bg-cover bg-center animate-slow-zoom"
            style={{ backgroundImage: `url(${HERO_IMAGES[currentIndex]})` }}
          />
          <div className="absolute inset-0 bg-black/40" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">

        {/* Logo */}
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mb-6 h-32 w-32 overflow-hidden rounded-full border-2 border-white bg-black shadow-2xl"
        >
          <img
            src={LOGO_URL}
            alt="Dealers Choice Studio Logo"
            className="h-full w-full object-contain"
            referrerPolicy="no-referrer"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
              (e.target as HTMLImageElement).parentElement!.innerHTML = `
                <div class="flex h-full w-full flex-col items-center justify-center border border-white text-[10px] font-bold leading-tight uppercase tracking-tighter">
                  <span class="border-b border-white px-1">Dealers</span>
                  <span class="my-1 text-4xl">D</span>
                  <span class="border-t border-white px-1">Choice</span>
                </div>
              `;
            }}
          />
        </motion.div>

        {/* Título */}
        <motion.h1
          initial={{ y: 32, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.45, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="leading-none"
        >
          <span
            style={{ fontFamily: 'var(--font-display)' }}
            className="block text-5xl sm:text-7xl font-bold uppercase tracking-[0.06em] text-white"
          >
            Dealers Choice
          </span>
          <span
            style={{ fontFamily: 'var(--font-accent)' }}
            className="block text-4xl sm:text-6xl italic font-bold text-gold mt-1"
          >
            Studio
          </span>
        </motion.h1>

        {/* Subtítulo */}
        <motion.p
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          style={{ fontFamily: 'var(--font-display)' }}
          className="text-gold text-xs font-normal tracking-[0.28em] uppercase mt-6"
        >
          Waterfront Second Location · South Lake Union
        </motion.p>

        {/* Botão */}
        <motion.a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.5 }}
          className="mt-10 inline-block rounded-none border border-white bg-white px-8 py-4 text-sm font-bold tracking-widest text-black uppercase transition-colors hover:bg-transparent hover:text-white"
        >
          Book Now
        </motion.a>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          className="absolute bottom-10 left-0 w-full animate-bounce text-center"
        >
          <p className="text-[10px] tracking-widest uppercase opacity-50">Scroll Down</p>
        </motion.div>

      </div>
    </section>
  );
};
