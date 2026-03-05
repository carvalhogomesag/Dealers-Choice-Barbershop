import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_IMAGES } from '../constants';

export const Gallery = () => {
  // Array clonado: [última, ...todas, primeira]
  const images = [
    GALLERY_IMAGES[GALLERY_IMAGES.length - 1],
    ...GALLERY_IMAGES,
    GALLERY_IMAGES[0],
  ];

  const total = images.length;
  const [index, setIndex] = useState(1);         // começa na primeira real
  const [transition, setTransition] = useState(true);
  const isAnimating = useRef(false);

  // Navega para o próximo ou anterior
  const go = useCallback((dir: 1 | -1) => {
    if (isAnimating.current) return;
    isAnimating.current = true;
    setTransition(true);
    setIndex((prev) => prev + dir);
  }, []);

  // Ao terminar a transição, verifica se está num clone e reposiciona
  const handleTransitionEnd = useCallback(() => {
    isAnimating.current = false;

    setIndex((prev) => {
      // Chegou no clone da primeira (lado direito)
      if (prev === total - 1) {
        setTransition(false);
        return 1;
      }
      // Chegou no clone da última (lado esquerdo)
      if (prev === 0) {
        setTransition(false);
        return total - 2;
      }
      return prev;
    });
  }, [total]);

  // Reativa a transition no próximo frame após reposicionamento silencioso
  useEffect(() => {
    if (!transition) {
      const id = requestAnimationFrame(() => {
        requestAnimationFrame(() => setTransition(true));
      });
      return () => cancelAnimationFrame(id);
    }
  }, [transition]);

  // Swipe no mobile
  const touchStart = useRef<number | null>(null);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStart.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStart.current === null) return;
    const diff = touchStart.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) go(diff > 0 ? 1 : -1);
    touchStart.current = null;
  };

  // Índice real para os dots (desconta o clone)
  const realIndex = index === 0
    ? GALLERY_IMAGES.length - 1
    : index === total - 1
    ? 0
    : index - 1;

  return (
    <section className="bg-black py-20 overflow-hidden">

      {/* Título */}
      <div className="px-6 mb-12">
        <div className="text-center">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            style={{ fontFamily: 'var(--font-display)' }}
            className="text-[10px] tracking-[0.3em] uppercase text-neutral-500 mb-3"
          >
            Our Work
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ fontFamily: 'var(--font-display)' }}
            className="text-4xl sm:text-6xl font-bold uppercase tracking-tight text-white"
          >
            The{' '}
            <span
              style={{ fontFamily: 'var(--font-accent)' }}
              className="italic text-gold"
            >
              Gallery
            </span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            viewport={{ once: true }}
            className="h-px bg-gold mx-auto mt-4"
          />
        </div>
      </div>

      {/* Carrossel */}
      <div
        className="relative"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {/* Track */}
        <div
          className="flex"
          style={{
            transform: `translateX(calc(-${index} * (min(80vw, 560px) + 16px)))`,
            transition: transition ? 'transform 0.45s cubic-bezier(0.25, 0.46, 0.45, 0.94)' : 'none',
            paddingLeft: 'calc((100vw - min(80vw, 560px)) / 2)',
          }}
          onTransitionEnd={handleTransitionEnd}
        >
          {images.map((src, i) => {
            const isActive = i === index;
            return (
              <div
                key={i}
                className="shrink-0 mr-4"
                style={{ width: 'min(80vw, 560px)' }}
              >
                <div
                  className="overflow-hidden"
                  style={{
                    aspectRatio: '4/3',
                    filter: isActive ? 'grayscale(0)' : 'grayscale(1)',
                    opacity: isActive ? 1 : 0.4,
                    transform: isActive ? 'scale(1)' : 'scale(0.95)',
                    transition: 'all 0.45s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                  }}
                >
                  <img
                    src={src}
                    alt={`Dealers Choice Studio — Gallery ${i}`}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=800&fm=webp';
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Seta esquerda */}
        <button
          onClick={() => go(-1)}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-10
            flex items-center justify-center
            w-11 h-11 border border-white/20 bg-black/60
            text-white hover:border-gold hover:text-gold
            transition-colors backdrop-blur-sm"
          aria-label="Anterior"
        >
          <ChevronLeft size={20} />
        </button>

        {/* Seta direita */}
        <button
          onClick={() => go(1)}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-10
            flex items-center justify-center
            w-11 h-11 border border-white/20 bg-black/60
            text-white hover:border-gold hover:text-gold
            transition-colors backdrop-blur-sm"
          aria-label="Próxima"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Dots de navegação */}
      <div className="flex justify-center gap-2 mt-8">
        {GALLERY_IMAGES.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              if (!isAnimating.current) {
                setTransition(true);
                setIndex(i + 1);
              }
            }}
            className="transition-all duration-300"
            style={{
              width: i === realIndex ? 24 : 6,
              height: 6,
              background: i === realIndex ? '#d4af37' : 'rgba(255,255,255,0.2)',
            }}
            aria-label={`Ir para imagem ${i + 1}`}
          />
        ))}
      </div>

    </section>
  );
};
