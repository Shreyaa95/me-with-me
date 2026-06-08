'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Mail, 
  Lock, 
  User, 
  ArrowRight, 
  Loader2,
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useModeStore } from '@/store';

export default function RegisterPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();
  const { setAuthenticated } = useModeStore();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate registration delay
    setTimeout(() => {
      setIsLoading(false);
      setAuthenticated(true);
      router.push('/feed');
    }, 1500);
  };

  const handleOAuthLogin = () => {
    setAuthenticated(true);
    router.push('/feed');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="w-full max-w-[320px] mx-auto space-y-8"
    >
      <div className="text-center space-y-1">
        <h1 className="text-2xl font-extrabold tracking-tight text-neutral-800 dark:text-neutral-100">
          Create Account
        </h1>
        <p className="text-[10px] font-semibold text-neutral-400 uppercase tracking-widest">
          Join the community
        </p>
      </div>

      <form onSubmit={handleRegister} className="space-y-5">
        <div className="space-y-4">
          
          {/* Full Name */}
          <div className="relative pt-2">
            <label className="absolute left-6 top-0 px-1 bg-white dark:bg-neutral-900 text-[10px] font-semibold text-neutral-400 uppercase tracking-wider z-10">
              Full Name
            </label>
            <div className="relative flex items-center">
              <User className="absolute left-4 w-4 h-4 text-neutral-400 z-10" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                required
                className="w-full pl-11 pr-4 py-3.5 text-sm rounded-full border border-neutral-200 dark:border-neutral-700 bg-transparent text-neutral-800 dark:text-neutral-100 focus:outline-none focus:border-[#F8C4B4] focus:ring-1 focus:ring-[#F8C4B4] transition-all placeholder:text-neutral-300"
              />
            </div>
          </div>

          {/* Email */}
          <div className="relative pt-2">
            <label className="absolute left-6 top-0 px-1 bg-white dark:bg-neutral-900 text-[10px] font-semibold text-neutral-400 uppercase tracking-wider z-10">
              Email
            </label>
            <div className="relative flex items-center">
              <Mail className="absolute left-4 w-4 h-4 text-neutral-400 z-10" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                required
                className="w-full pl-11 pr-4 py-3.5 text-sm rounded-full border border-neutral-200 dark:border-neutral-700 bg-transparent text-neutral-800 dark:text-neutral-100 focus:outline-none focus:border-[#F8C4B4] focus:ring-1 focus:ring-[#F8C4B4] transition-all placeholder:text-neutral-300"
              />
            </div>
          </div>

          {/* Password */}
          <div className="relative pt-2">
            <label className="absolute left-6 top-0 px-1 bg-white dark:bg-neutral-900 text-[10px] font-semibold text-neutral-400 uppercase tracking-wider z-10">
              Password
            </label>
            <div className="relative flex items-center">
              <Lock className="absolute left-4 w-4 h-4 text-neutral-400 z-10" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full pl-11 pr-4 py-3.5 text-sm rounded-full border border-neutral-200 dark:border-neutral-700 bg-transparent text-neutral-800 dark:text-neutral-100 focus:outline-none focus:border-[#F8C4B4] focus:ring-1 focus:ring-[#F8C4B4] transition-all placeholder:text-neutral-300"
              />
            </div>
          </div>

        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-3.5 px-4 mt-2 rounded-full bg-[#FADADD] hover:bg-[#F8C4B4] text-neutral-800 text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#F8C4B4] flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <>
              Register <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-neutral-100 dark:border-neutral-800"></div>
          </div>
          <div className="relative flex justify-center text-[10px]">
            <span className="px-2 bg-white dark:bg-neutral-900 text-neutral-400 tracking-wider">
              - or -
            </span>
          </div>
        </div>

        <div className="flex justify-center items-center gap-4">
          <button onClick={handleOAuthLogin} type="button" className="flex justify-center items-center w-10 h-10 rounded-full hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors border border-neutral-200 dark:border-neutral-700">
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
            </svg>
          </button>
          <button onClick={handleOAuthLogin} type="button" className="flex justify-center items-center w-10 h-10 rounded-full hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors border border-neutral-200 dark:border-neutral-700">
            <svg className="w-5 h-5 text-neutral-900 dark:text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
          </button>
        </div>
      </form>

      <div className="text-center text-xs text-neutral-400 mt-8">
        Already have an account?{' '}
        <Link href="/login" className="font-semibold text-[#F8C4B4] hover:underline">
          Log in
        </Link>
      </div>
    </motion.div>
  );
}