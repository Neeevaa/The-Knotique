import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function ImageRevealSection() {
  const containerRef = useRef(null);
  
  // Track scroll inside this specific section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"]
  });

  // Scale the clip path from a small inset box to full screen
  const clipPathBase = useTransform(
    scrollYProgress, 
    [0, 1], 
    ["inset(30% 30% 30% 30% round 20px)", "inset(0% 0% 0% 0% round 0px)"]
  );

  return (
    <section ref={containerRef} className="relative h-screen w-full bg-soft-cream flex items-center justify-center overflow-hidden">
      
      {/* The revealing image container */}
      <motion.div 
        style={{ clipPath: clipPathBase }}
        className="absolute inset-0 w-full h-full"
      >
        <img 
          src="/bg2.png" 
          alt="Reveal Showcase" 
          className="w-full h-full object-cover" 
          onError={(e) => {
            (e.target as HTMLImageElement).src = '/bg2.jpg';
          }}
        />
        <div className="absolute inset-0 bg-black/40" />
      </motion.div>

      {/* Foreground text that appears as we scroll to center */}
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.6 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center px-6"
      >
        <span className="text-warm-gold text-sm tracking-[0.3em] uppercase block mb-4 font-semibold drop-shadow-md">
          The Process
        </span>
        <h2 className="text-5xl md:text-7xl font-serif text-soft-cream tracking-tighter drop-shadow-lg">
          Woven with Love
        </h2>
      </motion.div>

    </section>
  );
}
