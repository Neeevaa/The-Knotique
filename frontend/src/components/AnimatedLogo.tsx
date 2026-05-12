import { motion } from 'framer-motion';

export default function AnimatedLogo() {
  return (
    <div className="absolute -top-12 left-1/2 -translate-x-1/2 flex flex-col items-center">
      <div className="relative w-24 h-24 flex items-center justify-center">
        
        {/* The stitching circle animation wrapping the logo */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
          <motion.circle
            cx="50"
            cy="50"
            r="48"
            fill="none"
            stroke="#E49EB4" /* rosy-pink */
            strokeWidth="2"
            strokeDasharray="6 6" /* This creates the dotted "stitch" look */
            initial={{ pathLength: 0, rotate: -90 }}
            animate={{ pathLength: 1, rotate: 0 }}
            transition={{ duration: 2.5, ease: "easeInOut", delay: 0.5 }}
          />
        </svg>

        {/* The physical logo picture settling into the stitch */}
        <motion.div
           initial={{ opacity: 0, scale: 0.3 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 1, type: "spring", bounce: 0.4, delay: 1 }}
           className="w-20 h-20 rounded-full overflow-hidden bg-white flex items-center justify-center border border-soft-cream/30 z-10 shadow-md"
        >
          <img 
            src="/hero_logo.png" 
            alt="The Knotique" 
            className="w-full h-full object-cover mix-blend-multiply" 
          />
        </motion.div>

      </div>
    </div>
  );
}
