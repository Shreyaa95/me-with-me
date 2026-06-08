'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, 
  Grid, 
  Film, 
  Bookmark, 
  Edit3, 
  Settings, 
  Lock, 
  Plus, 
  Check, 
  ShieldAlert,
  Clock,
  Heart,
  MessageCircle,
  BarChart3
} from 'lucide-react';
import { useMoodStore, MOOD_THEMES, MoodType } from '@/features/mood-detector/store';
import Image from 'next/image';
import Link from 'next/link';

interface ProfilePost {
  id: string;
  type: 'post' | 'reel' | 'memory';
  title?: string;
  mediaUrl: string;
  likes?: number;
  comments?: number;
  date: string;
}

export default function ProfilePage() {
  const { mood } = useMoodStore();
  const activeTheme = MOOD_THEMES[mood];

  const [activeTab, setActiveTab] = useState<'posts' | 'reels' | 'saved'>('posts');
  const [isEditingBio, setIsEditingBio] = useState(false);
  const [bioText, setBioText] = useState('Next-gen developer, tech enthusiast, and mood-explorer. Building zero-knowledge digital sanctuaries and adaptive social engines. 🌌🚀');
  const [displayName, setDisplayName] = useState('Bogdan Nikitin');

  // Interest Pill tags management
  const [interests, setInterests] = useState([
    { name: '#nextjs', active: true },
    { name: '#typescript', active: true },
    { name: '#rust', active: false },
    { name: '#meditation', active: true },
    { name: '#spaceexploration', active: true },
    { name: '#synthwave', active: false },
    { name: '#mindfulness', active: true },
    { name: '#history', active: false }
  ]);

  const toggleInterest = (idx: number) => {
    const nextInterests = [...interests];
    nextInterests[idx].active = !nextInterests[idx].active;
    setInterests(nextInterests);
  };

  // Profile database grid items
  const profileDatabase: ProfilePost[] = [
    // Posts tab
    { id: 'p1', type: 'post', mediaUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=500&q=80', likes: 6355, comments: 22, date: '2 hours ago' },
    { id: 'p2', type: 'post', mediaUrl: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=500&q=80', likes: 310, comments: 4, date: '4 hours ago' },
    { id: 'p3', type: 'post', mediaUrl: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=500&q=80', likes: 1240, comments: 15, date: 'May 28, 2026' },

    // Reels tab
    { id: 'r1', type: 'reel', mediaUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=500&q=80', likes: 954, comments: 120, date: '1 hour ago' },
    { id: 'r2', type: 'reel', mediaUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=500&q=80', likes: 5400, comments: 310, date: 'Yesterday' },

    // Saved memories tab
    { id: 's1', type: 'memory', title: 'Decoded my first Neural Network', mediaUrl: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=500&q=80', date: 'June 05, 2026' },
    { id: 's2', type: 'memory', title: 'Sunrise Walk near Lake Geneva', mediaUrl: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=500&q=80', date: 'May 28, 2026' }
  ];

  const filteredItems = profileDatabase.filter(item => {
    if (activeTab === 'posts') return item.type === 'post';
    if (activeTab === 'reels') return item.type === 'reel';
    return item.type === 'memory';
  });

  return (
    <div className="w-full flex flex-col gap-6">
      {/* 1. PREMIUM HEADER INFO CARD */}
      <div className="bg-white/70 backdrop-blur-md rounded-3xl border border-slate-200/50 p-6 md:p-8 shadow-sm flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8">
        {/* Avatar with dynamic glowing mood boundary border */}
        <div 
          style={{ borderColor: activeTheme.accent }}
          className="relative w-28 h-28 md:w-32 md:h-32 rounded-full p-1.5 border-3 shadow-md flex-shrink-0 animate-glow"
        >
          <div className="relative w-full h-full rounded-full overflow-hidden border border-white bg-slate-150">
            <Image
              src="/images/logo.png"
              alt="User Avatar"
              fill
              sizes="128px"
              className="object-cover mix-blend-multiply"
            />
          </div>
          <span className="absolute bottom-1 right-1 text-2xl bg-white rounded-full p-0.5 shadow-sm border border-slate-150">
            {mood === 'happy' ? '😊' : mood === 'focused' ? '💻' : mood === 'motivated' ? '🔥' : mood === 'curious' ? '🚀' : mood === 'relaxed' ? '🧘' : mood === 'lonely' ? '🫂' : '🍃'}
          </span>
        </div>

        {/* Profile metadata info */}
        <div className="flex-1 flex flex-col gap-4 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center gap-3 md:gap-5">
            <h2 className="font-extrabold text-xl text-slate-900 leading-none">{displayName}</h2>
            <span className="text-xs text-slate-400 font-bold leading-none bg-slate-900/5 border border-slate-900/10 px-2.5 py-1 rounded-full">
              @nikitinteam
            </span>
            <div className="flex gap-2">
              <button 
                onClick={() => setIsEditingBio(!isEditingBio)}
                className="text-[10px] font-extrabold bg-slate-900 text-white px-3.5 py-2 rounded-xl hover:bg-slate-800 transition-all flex items-center gap-1.5 shadow-sm"
              >
                <Edit3 className="w-3 h-3" />
                <span>{isEditingBio ? 'Save Profile' : 'Edit Bio'}</span>
              </button>
              <Link
                href="/insights"
                className="text-[10px] font-extrabold bg-[#8B5CF6] text-white px-3.5 py-2 rounded-xl hover:bg-[#7c4dff] transition-all flex items-center gap-1.5 shadow-sm"
              >
                <BarChart3 className="w-3 h-3" />
                <span>View AI Insights</span>
              </Link>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="flex justify-center md:justify-start gap-6 text-xs text-slate-500 font-bold tracking-wide">
            <span><strong className="text-slate-800 font-extrabold text-sm">3</strong> posts</span>
            <span><strong className="text-slate-800 font-extrabold text-sm">1,245</strong> followers</span>
            <span><strong className="text-slate-800 font-extrabold text-sm">420</strong> following</span>
            <span className="flex items-center gap-1"><strong className="text-slate-800 font-extrabold text-sm">2</strong> vault items</span>
          </div>

          {/* Bio Description */}
          {isEditingBio ? (
            <div className="flex flex-col gap-2">
              <input 
                type="text" 
                value={displayName} 
                onChange={(e) => setDisplayName(e.target.value)} 
                className="w-full text-xs font-bold bg-slate-100/60 border border-transparent rounded-xl px-3 py-2 outline-none" 
              />
              <textarea
                value={bioText}
                onChange={(e) => setBioText(e.target.value)}
                rows={3}
                className="w-full text-xs bg-slate-100/60 border border-transparent rounded-xl px-3 py-2 outline-none resize-none font-medium leading-relaxed text-slate-700"
              />
            </div>
          ) : (
            <p className="text-xs text-slate-505 font-medium leading-relaxed max-w-xl">
              {bioText}
            </p>
          )}
        </div>
      </div>

      {/* 2. INTEREST PIL BOX ENGINE (Toggles custom scoring parameters) */}
      <div className="bg-white/70 backdrop-blur-md rounded-3xl border border-slate-200/50 p-5 shadow-sm flex flex-col gap-4">
        <div>
          <h3 className="font-bold text-slate-850 text-sm">Adaptive Interest Recommendation Filters</h3>
          <p className="text-[10px] text-slate-400 font-medium mt-0.5">Toggle topics to dynamically weight recommendations in your feeds.</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {interests.map((tag, idx) => (
            <button
              key={tag.name}
              onClick={() => toggleInterest(idx)}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold transition-all border ${
                tag.active 
                  ? 'bg-slate-900 border-slate-900 text-white shadow-sm' 
                  : 'bg-white border-slate-150 text-slate-500 hover:border-slate-350 hover:bg-slate-50'
              }`}
            >
              {tag.active && <Check className="w-3 h-3 text-white" />}
              <span>{tag.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 3. SEGMENTED TABS (My Posts, Reels, Vault saves) */}
      <div className="flex flex-col gap-4">
        {/* Tab Headers */}
        <div className="flex border-b border-slate-200/50 justify-center gap-10">
          {[
            { id: 'posts', label: 'MY POSTS', icon: Grid },
            { id: 'reels', label: 'REELS CLIPS', icon: Film },
            { id: 'saved', label: 'VAULT COPIES', icon: Bookmark }
          ].map(tab => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 py-3 border-b-2 font-extrabold text-xs tracking-wider transition-all ${
                  isSelected 
                    ? 'border-slate-900 text-slate-900' 
                    : 'border-transparent text-slate-400 hover:text-slate-700'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Grid Results */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredItems.length > 0 ? (
              filteredItems.map(item => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="relative group aspect-square rounded-2xl overflow-hidden shadow-inner border border-slate-100 bg-slate-950 cursor-pointer"
                >
                  <img
                    src={item.mediaUrl}
                    alt="Profile Media"
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                  />

                  {/* Hover stats overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-6 text-white text-sm font-bold z-10">
                    {item.type !== 'memory' ? (
                      <>
                        <span className="flex items-center gap-1.5"><Heart className="w-5 h-5 fill-current text-white" /> {item.likes}</span>
                        <span className="flex items-center gap-1.5"><MessageCircle className="w-5 h-5 fill-current text-white" /> {item.comments}</span>
                      </>
                    ) : (
                      <div className="flex flex-col items-center gap-2 p-4 text-center">
                        <Lock className="w-5 h-5 text-amber-400" />
                        <span className="text-[10px] text-slate-200 tracking-wide uppercase leading-none font-bold">Secure note replica</span>
                        <span className="text-xs text-white mt-1 leading-snug line-clamp-2">{item.title}</span>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="col-span-full py-16 text-center text-slate-400 flex flex-col items-center justify-center gap-2">
                <Bookmark className="w-10 h-10 text-slate-300 animate-pulse" />
                <h4 className="font-bold text-slate-600">No items categorized in this view</h4>
                <p className="text-[10px] text-slate-500">Go to memory vault or posts to sync items to your profile.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}