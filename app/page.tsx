'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { useModeStore } from '@/store';

export default function SplashPage() {
  const router = useRouter();
  const { setAuthenticated } = useModeStore();
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    // Reset session so the user always goes through the registration flow on fresh startup/entry
    setAuthenticated(false);

    // Wait 2.8 seconds, then trigger redirection to register page
    const timer = setTimeout(() => {
      setShowSplash(false);
      setTimeout(() => {
        router.push('/register');
      }, 500); // Allow fadeout animation to complete
    }, 2500);

    return () => clearTimeout(timer);
  }, [router, setAuthenticated]);

  return (
    <AnimatePresence>
      {showSplash && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FAF7F2] dark:bg-neutral-950"
        >
          {/* Logo container with pulse & rotate animation */}
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ 
              scale: [0.5, 1.05, 1],
              opacity: 1,
            }}
            transition={{ 
              duration: 1.2,
              ease: [0.34, 1.56, 0.64, 1],
            }}
            className="flex flex-col items-center gap-6"
          >
            <div className="relative w-36 h-36 md:w-44 md:h-44 rounded-full bg-white dark:bg-neutral-900 shadow-2xl flex items-center justify-center p-6 border border-slate-100/50">
              {/* Inner glowing ring */}
              <motion.div 
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 2.5,
                  ease: 'easeInOut',
                }}
                className="absolute inset-0 rounded-full bg-[#FADADD]/30 dark:bg-neutral-800/30 filter blur-md"
              />
              <div className="relative w-full h-full">
                <Image
                  src="/images/logo.png"
                  alt="Logo"
                  fill
                  priority
                  sizes="(max-width: 768px) 144px, 176px"
                  className="object-contain"
                />
              </div>
            </div>


          </motion.div>

          {/* Loading spinner at the bottom */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="absolute bottom-16 flex flex-col items-center gap-2"
          >
            <div className="w-5 h-5 rounded-full border-2 border-neutral-300 dark:border-neutral-700 border-t-neutral-800 dark:border-t-neutral-100 animate-spin" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
