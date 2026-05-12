import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  
  // Parallax scale and opacity effect linked to scroll position
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.4]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 200]);

  return (
    <section ref={ref} className="relative h-[150vh] w-full bg-deep-black">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        
        {/* Parallax Background */}
        <motion.div 
          style={{ scale }}
          className="absolute inset-0 w-full h-full origin-center"
        >
          <img 
            src="/bg1.png" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-80" 
            onError={(e) => {
              // Fallback if user named it .jpg instead
              (e.target as HTMLImageElement).src = '/bg1.jpg';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/60" />
        </motion.div>
        
        {/* Foreground Content */}
        <motion.div 
          style={{ opacity, y: textY }}
          className="relative z-10 flex flex-col items-center justify-center text-center px-6 max-w-4xl mx-auto mt-10"
        >
          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-7xl lg:text-[6rem] font-serif text-soft-cream mb-8 tracking-tight leading-[1.1] drop-shadow-md"
          >
            Handcrafted <br/><span className="italic text-warm-gold font-light">Elegance</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-lg md:text-xl text-soft-cream/90 max-w-2xl font-light leading-relaxed tracking-wide drop-shadow-sm"
          >
            Curated crochet pieces designed to bring warmth, beauty, and texture into your everyday life.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
