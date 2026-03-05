import React from 'react';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Gallery } from './components/Gallery';
import { Map } from './components/Map';
import { FloatingButtons } from './components/FloatingButtons';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen font-sans">
      <Hero />
      <Gallery />
      <Services />
      <Map />
      <Footer />
      <FloatingButtons />
    </div>
  );
}
