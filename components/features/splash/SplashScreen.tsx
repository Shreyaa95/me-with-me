'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

export default function SplashScreen() {
  const router = useRouter();
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    let exitTimeout: NodeJS.Timeout;

    const handleExit = () => {
      setIsExiting(true);
      exitTimeout = setTimeout(() => {
        router.push('/login');
      }, 500); // Wait for the pop-out animation to complete
    };

    const speechTimeout = setTimeout(() => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        try {
          const utterance = new SpeechSynthesisUtterance("Welcome to Mewithme. How are you feeling today?");
          
          utterance.onend = () => {
            setTimeout(() => {
              handleExit();
            }, 1000);
          };
          
          utterance.onerror = () => {
            setTimeout(() => {
              handleExit();
            }, 1000);
          };

          window.speechSynthesis.speak(utterance);
        } catch (e) {
          handleExit();
        }
      } else {
        handleExit();
      }
    }, 3200);

    return () => {
      clearTimeout(speechTimeout);
      if (exitTimeout) clearTimeout(exitTimeout);
    };
  }, [router]);

  return (
    <div
      style={{
        background: 'radial-gradient(circle at 50% 50%, #ffffff 0%, #f8f9fa 50%, #e9ecef 100%)',
      }}
      className="flex items-center justify-center min-h-screen w-full max-w-[100vw] overflow-hidden"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.3 }}
        animate={{ opacity: isExiting ? 0 : 1, scale: isExiting ? 0.3 : 1 }}
        transition={{ type: 'spring', stiffness: 120, damping: 10 }}
        className="mix-blend-multiply"
      >
        <Image
          src="/images/logo.png"
          alt="Logo"
          width={280}
          height={280}
          priority
          className="mix-blend-multiply"
        />
      </motion.div>
    </div>
  );
}
