import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function TextToImageMorph() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  // Scale the text massively so the background image inside it reveals the full screen
  const scale = useTransform(scrollYProgress, [0, 1], [1, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.9, 1], [1, 1, 0]);

  return (
    <section ref={ref} className="relative h-[300vh] bg-deep-black">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center bg-deep-black">
        
        {/* Background image behind text */}
        <div className="absolute inset-0 w-full h-full pointer-events-none z-0">
          <img 
            src="/bg3.jpg" 
            alt="Reveal Finale" 
            className="w-full h-full object-cover opacity-80" 
            onError={(e) => { (e.target as HTMLImageElement).src = '/bg3.png'; }} 
          />
        </div>

        {/* Text Mask overlay */}
        <motion.div 
          style={{ scale, opacity }}
          className="relative z-10 w-full h-full flex items-center justify-center origin-center pointer-events-none bg-soft-cream/90 backdrop-blur-sm"
          animate={{ mixBlendMode: 'screen' }}
        >
          <div className="text-[10vw] md:text-[6.5vw] font-serif font-black tracking-tighter leading-[0.95] text-deep-black drop-shadow-xl text-center px-4">
            The Knotique &mdash;<br/>Dreamily Hooked,<br/>Treasured Dearly
          </div>
        </motion.div>

      </div>
    </section>
  );
}
