import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import AnimatedLogo from '../components/AnimatedLogo';
import KnotLoader from '../components/KnotLoader';

export default function SignUpPage({ setIsLoggedIn }: { setIsLoggedIn?: (v: boolean) => void }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate network request
    setTimeout(() => {
      setIsSuccess(true);
      setTimeout(() => {
        if (setIsLoggedIn) setIsLoggedIn(true);
        navigate('/');
      }, 1500);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-soft-cream flex items-center justify-center p-6 relative overflow-hidden font-sans">
      
      {/* Background Thread Animations */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none">
        {/* Left thread */}
        <motion.line x1="5%" y1="0" x2="5%" y2="100%" stroke="#E49EB4" strokeWidth="1" strokeOpacity="0.4" strokeDasharray="10 5"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 3, ease: "easeInOut" }} />
        {/* Right thread */}
        <motion.line x1="95%" y1="100%" x2="95%" y2="0" stroke="#E49EB4" strokeWidth="1" strokeOpacity="0.4"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 3, ease: "easeInOut", delay: 0.5 }} />
        {/* Top crossing thread */}
        <motion.line x1="0" y1="15%" x2="100%" y2="15%" stroke="#D29D4E" strokeWidth="1" strokeOpacity="0.3" 
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2.5, ease: "easeInOut", delay: 0.8 }} />
        {/* Bottom crossing thread */}
        <motion.line x1="100%" y1="85%" x2="0" y2="85%" stroke="#D29D4E" strokeWidth="1" strokeOpacity="0.3" 
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2.5, ease: "easeInOut", delay: 1.2 }} />
      </svg>

      {/* Main Form Box */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        className="relative z-10 w-full max-w-md pt-12 my-12"
      >
        <div className="bg-white px-8 pb-10 pt-14 md:px-12 md:pb-12 shadow-2xl border border-soft-cream/20 relative rounded-sm">
          
          <AnimatedLogo />

          {isSubmitting || isSuccess ? (
            <KnotLoader isSuccess={isSuccess} />
          ) : (
            <>
              <div className="text-center mb-10">
                <h2 className="text-3xl font-serif text-deep-black mb-2 tracking-tight">Create Account</h2>
                <p className="text-[10px] text-deep-black/50 uppercase tracking-[0.2em]">Join the Knotique Family</p>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-deep-black mb-2">Full Name</label>
                  <input 
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full border-b border-deep-black/20 pb-2 bg-transparent focus:outline-none focus:border-rosy-pink transition-colors text-deep-black placeholder-deep-black/20"
                    placeholder="Jane Doe"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-deep-black mb-2">Email</label>
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border-b border-deep-black/20 pb-2 bg-transparent focus:outline-none focus:border-rosy-pink transition-colors text-deep-black placeholder-deep-black/20"
                    placeholder="you@example.com"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-deep-black mb-2">Password</label>
                  <input 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full border-b border-deep-black/20 pb-2 bg-transparent focus:outline-none focus:border-rosy-pink transition-colors text-deep-black placeholder-deep-black/20"
                    placeholder="••••••••"
                    required
                    minLength={8}
                  />
                </div>

                <button 
                  type="submit"
                  className="mt-6 w-full bg-deep-black text-soft-cream py-4 text-[11px] font-semibold uppercase tracking-[0.25em] hover:bg-rosy-pink transition-colors duration-300"
                >
                  Create Account
                </button>
              </form>
              
              <div className="mt-6 flex flex-col gap-4">
                <div className="relative flex py-2 items-center">
                  <div className="flex-grow border-t border-deep-black/10"></div>
                  <span className="flex-shrink-0 mx-4 text-deep-black/40 text-[10px] uppercase font-semibold tracking-widest">Or</span>
                  <div className="flex-grow border-t border-deep-black/10"></div>
                </div>
                <button type="button" className="w-full flex items-center justify-center gap-3 border border-deep-black/10 text-deep-black py-4 text-[11px] font-semibold uppercase tracking-[0.15em] hover:bg-soft-cream transition-colors duration-300">
                  <svg width="14" height="14" viewBox="0 0 24 24">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                  Sign up with Google
                </button>
              </div>

              <div className="mt-8 pt-6 border-t border-deep-black/5 text-center flex flex-col gap-4">
                <Link to="/login" className="text-[10px] font-semibold uppercase tracking-[0.2em] text-deep-black hover:text-rosy-pink transition-colors">
                  Already have an account? Sign In
                </Link>
                <Link to="/" className="text-[9px] font-semibold uppercase tracking-[0.2em] text-deep-black/40 hover:text-rosy-pink transition-colors">
                  &larr; Return to Home
                </Link>
              </div>
            </>
          )}

        </div>
      </motion.div>
    </div>
  );
}
