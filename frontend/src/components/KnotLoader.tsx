import { motion } from 'framer-motion';

export default function KnotLoader({ isSuccess }: { isSuccess: boolean }) {
  // mathematical path for an elegant infinity/knot shape!
  const knotPath = "M 30,50 C 30,20 70,20 50,50 C 30,80 70,80 70,50 C 70,20 30,20 50,50 Z";
  const checkPath = "M 35,50 L 45,60 L 65,40";

  return (
    <div className="flex flex-col items-center justify-center h-full w-full py-16">
      <div className="relative w-24 h-24">
        <svg width="100%" height="100%" viewBox="0 0 100 100">
          {/* Loop Animation */}
          {!isSuccess && (
            <motion.path
              d={knotPath}
              fill="none"
              stroke="#E49EB4" /* rosy-pink yarn */
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{
                duration: 2,
                ease: "easeInOut",
                repeat: Infinity,
                repeatType: "loop"
              }}
            />
          )}

          {/* Success Checkmark Animation */}
          {isSuccess && (
            <motion.path
              d={checkPath}
              fill="none"
              stroke="#D29D4E" /* warm-gold */
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            />
          )}
        </svg>
      </div>

      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, repeat: isSuccess ? 0 : Infinity, repeatType: "reverse" }}
        className={`text-[10px] uppercase tracking-[0.2em] font-semibold mt-6 ${isSuccess ? 'text-warm-gold' : 'text-deep-black/70'}`}
      >
        {isSuccess ? "Successfully Logged In" : "Tying the knot..."}
      </motion.p>
    </div>
  );
}
