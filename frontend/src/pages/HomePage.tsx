import { useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ImageRevealSection from '../components/ImageRevealSection';
import HorizontalCategories from '../components/HorizontalCategories';
import StackingReviews from '../components/StackingReviews';
import TextToImageMorph from '../components/TextToImageMorph';

export default function HomePage({ isLoggedIn }: { isLoggedIn?: boolean }) {
  return (
    <div className="bg-soft-cream min-h-screen text-deep-black font-sans selection:bg-rosy-pink/30">
      <Navbar isLoggedIn={isLoggedIn} />
      <main>
        <Hero />
        <ImageRevealSection />
        <HorizontalCategories />
        <StackingReviews />
        <TextToImageMorph />
      </main>
      <footer className="bg-deep-black text-soft-cream py-20 text-center">
        <div className="max-w-7xl mx-auto px-6 flex flex-col items-center justify-center gap-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden border border-soft-cream/10 shadow-sm bg-white flex items-center justify-center">
              <img src="/hero_logo.png" alt="Logo" className="w-full h-full object-cover mix-blend-multiply" />
            </div>
            <div className="text-3xl font-serif font-semibold tracking-tighter">
              The Knotique.
            </div>
          </div>
          <div className="flex gap-8 text-[11px] uppercase tracking-[0.2em] text-soft-cream/70">
            <a href="#" className="hover:text-rosy-pink transition-colors">Instagram</a>
            <a href="#" className="hover:text-rosy-pink transition-colors">Pinterest</a>
            <a href="#" className="hover:text-rosy-pink transition-colors">Contact</a>
          </div>
          <p className="text-[10px] tracking-widest uppercase text-soft-cream/40 mt-4">
            &copy; {new Date().getFullYear()} The Knotique. Built with care.
          </p>
        </div>
      </footer>
    </div>
  );
}
