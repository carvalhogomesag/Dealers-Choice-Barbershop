import React from 'react';
import { motion } from 'motion/react';
import { SERVICES, BOOKING_URL } from '../constants';
import { Clock, DollarSign } from 'lucide-react';

export const Services = () => {
  return (
    <section id="services" className="bg-neutral-950 py-20 px-6">
      <div className="mx-auto max-w-4xl">
        <div className="mb-16 text-center">
          <p
            style={{ fontFamily: 'var(--font-display)' }}
            className="text-xs font-normal tracking-[0.3em] uppercase text-neutral-500 mb-2"
          >
            What We Offer
          </p>
          <h2
            style={{ fontFamily: 'var(--font-display)' }}
            className="text-4xl sm:text-6xl font-bold uppercase tracking-tight text-white"
          >
            Our Services
          </h2>
          <div className="mx-auto h-px w-16 bg-gold mt-4" />
        </div>

        <div className="grid gap-8">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.06, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="group relative border border-white/10 bg-black p-6 transition-all hover:border-gold/50"
            >
              <div className="mb-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h3
                    style={{ fontFamily: 'var(--font-display)' }}
                    className="text-xl font-bold uppercase tracking-tight text-white group-hover:text-gold transition-colors"
                  >
                    {service.name}
                  </h3>
                  <div className="mt-2 flex items-center gap-4 text-xs font-medium text-neutral-400 uppercase tracking-widest">
                    <span className="flex items-center gap-1">
                      <Clock size={14} /> {service.duration}
                    </span>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <span
                    style={{ fontFamily: 'var(--font-accent)' }}
                    className="block text-3xl italic font-bold text-gold leading-none"
                  >
                    ${service.price}
                  </span>
                  <span className="text-[10px] uppercase tracking-widest text-neutral-500 mt-1 block">
                    {service.duration}
                  </span>
                </div>
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block border border-white px-6 py-2 text-xs font-bold uppercase tracking-widest transition-all hover:bg-white hover:text-black"
                >
                  Book Now
                </a>
              </div>
              <p className="text-sm leading-relaxed text-neutral-400">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
