'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Mail, Lock } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useModeStore } from '@/store';

export default function LoginPage() {
  const router = useRouter();
  const { setAuthenticated } = useModeStore();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthenticated(true);
    router.push('/feed');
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
          Welcome Back!!
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-4">
          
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
                placeholder="email@gmail.com"
                required
                className="w-full pl-11 pr-4 py-3.5 text-sm rounded-full border border-neutral-200 dark:border-neutral-700 bg-transparent text-neutral-800 dark:text-neutral-100 focus:outline-none focus:border-[#F8C4B4] focus:ring-1 focus:ring-[#F8C4B4] transition-all placeholder:text-neutral-300"
              />
            </div>
          </div>

          <div className="relative pt-2">
            <label className="absolute left-6 top-0 px-1 bg-white dark:bg-neutral-900 text-[10px] font-semibold text-neutral-400 uppercase tracking-wider z-10">
              Password
            </label>
            <div className="relative flex items-center">
              <Lock className="absolute left-4 w-4 h-4 text-neutral-400 z-10" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                className="w-full pl-11 pr-12 py-3.5 text-sm rounded-full border border-neutral-200 dark:border-neutral-700 bg-transparent text-neutral-800 dark:text-neutral-100 focus:outline-none focus:border-[#F8C4B4] focus:ring-1 focus:ring-[#F8C4B4] transition-all placeholder:text-neutral-300"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 p-1 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 transition-colors z-10"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

        </div>

        <div className="flex items-center justify-end text-[10px]">
          <button type="button" className="font-semibold text-neutral-500 dark:text-neutral-400 hover:text-[#F8C4B4] transition-colors">
            Forgot Password?
          </button>
        </div>

        <button
          type="submit"
          className="w-full py-3.5 px-4 mt-2 rounded-full bg-[#FADADD] hover:bg-[#F8C4B4] text-neutral-800 text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#F8C4B4]"
        >
          Login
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
          <button onClick={handleOAuthLogin} type="button" className="flex justify-center items-center w-10 h-10 rounded-full hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors">
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
            </svg>
          </button>
          <button onClick={handleOAuthLogin} type="button" className="flex justify-center items-center w-10 h-10 rounded-full hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors">
            <svg className="w-5 h-5 text-[#1877F2]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
          </button>
          <button onClick={handleOAuthLogin} type="button" className="flex justify-center items-center w-10 h-10 rounded-full hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors">
            <svg className="w-5 h-5 text-neutral-900 dark:text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.19 2.31-.88 3.5-.88 1.5 0 2.8.62 3.65 1.65-3.07 1.87-2.48 5.86.32 7.01-.73 1.77-1.6 3.42-2.55 4.39zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.4-1.92 4.34-3.74 4.25z"/>
            </svg>
          </button>
        </div>
      </form>

      <div className="text-center text-xs text-neutral-400 mt-8">
        Don't have an account?{' '}
        <Link href="/register" className="font-semibold text-[#F8C4B4] hover:underline">
          Sign up
        </Link>
      </div>
    </motion.div>
  );
}
