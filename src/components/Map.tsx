import React from 'react';

export const Map = () => {
  // Google Maps Embed URL for South Lake Union area in Seattle
  // Note: In a real scenario, you'd use the exact address
  const mapUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2689.123456789012!2d-122.338!3d47.625!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5490153700000001%3A0x0000000000000000!2sSouth%20Lake%20Union%2C%20Seattle%2C%20WA!5e0!3m2!1sen!2sus!4v1625000000000!5m2!1sen!2sus";

  return (
    <section className="bg-black py-20">
      <div className="container mx-auto px-6">
        <div className="mb-16 text-center">
          <p
            style={{ fontFamily: 'var(--font-display)' }}
            className="text-xs font-normal tracking-[0.3em] uppercase text-neutral-500 mb-2"
          >
            Find Us
          </p>
          <h2
            style={{ fontFamily: 'var(--font-display)' }}
            className="text-4xl sm:text-6xl font-bold uppercase tracking-tight text-white"
          >
            Location
          </h2>
          <div className="mx-auto h-px w-16 bg-gold mt-4" />
          <p
            style={{ fontFamily: 'var(--font-display)' }}
            className="mt-6 text-gold uppercase tracking-[0.25em] text-xs"
          >
            Waterfront Second Location • South Lake Union
          </p>
        </div>
        
        <div className="relative h-112.5 w-full overflow-hidden rounded-none border border-white/10 grayscale filter transition-all duration-700 hover:grayscale-0">
          <iframe
            src={mapUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Dealers Choice Studio Location"
            className="absolute inset-0"
          ></iframe>
        </div>
      </div>
    </section>
  );
};
