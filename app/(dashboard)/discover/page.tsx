
'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  Flame, 
  Sparkles, 
  Cpu, 
  Brain, 
  Globe, 
  BookOpen, 
  Atom, 
  Compass, 
  PenTool, 
  Briefcase, 
  Camera, 
  Music, 
  Gamepad2, 
  Plane, 
  Dumbbell, 
  Smile, 
  Bookmark, 
  Heart, 
  Share2, 
  Users, 
  TrendingUp, 
  UserPlus, 
  UserCheck, 
  Plus, 
  Check, 
  BookMarked,
  ArrowRight,
  ExternalLink
} from 'lucide-react';
import { useMoodStore, MOOD_THEMES, MoodType } from '@/features/mood-detector/store';
import Link from 'next/link';

// Define Categories
interface Category {
  id: string;
  slug: string;
  name: string;
  emoji: string;
  description: string;
  trendingCount: string;
  icon: React.ComponentType<any>;
  color: string;
  pastelBg: string;
}

const CATEGORIES: Category[] = [
  { id: 'cat1', slug: 'technology', name: 'Technology', emoji: '🚀', description: 'Software, hardware architecture, compilers, and tech news.', trendingCount: '1.2k today', icon: Cpu, color: 'text-sky-500 bg-sky-500/10 border-sky-500/20', pastelBg: 'bg-[#F0F9FF]/80 border-[#E0F2FE]' },
  { id: 'cat2', slug: 'ai', name: 'Artificial Intelligence', emoji: '🧠', description: 'LLMs, agents, neural networks, and computer vision.', trendingCount: '3.4k today', icon: Brain, color: 'text-violet-500 bg-violet-500/10 border-violet-500/20', pastelBg: 'bg-[#F5F3FF]/80 border-[#EDE9FE]' },
  { id: 'cat3', slug: 'news', name: 'World News', emoji: '🌍', description: 'Global developments, updates, and current world affairs.', trendingCount: '920 today', icon: Globe, color: 'text-rose-500 bg-rose-500/10 border-rose-500/20', pastelBg: 'bg-[#FFF1F2]/80 border-[#FFE4E6]' },
  { id: 'cat4', slug: 'education', name: 'Education', emoji: '📚', description: 'System design, engineering guidelines, and lectures.', trendingCount: '650 today', icon: BookOpen, color: 'text-amber-600 bg-amber-500/10 border-amber-500/20', pastelBg: 'bg-[#FEFCE8]/80 border-[#FEF08A]' },
  { id: 'cat5', slug: 'science', name: 'Science', emoji: '🔬', description: 'Astrophysics telemetry, quantum theory, and chemistry.', trendingCount: '1.5k today', icon: Atom, color: 'text-emerald-600 bg-emerald-500/10 border-emerald-500/20', pastelBg: 'bg-[#FAF5FF]/80 border-[#F3E8FF]' },
  { id: 'cat6', slug: 'history', name: 'History', emoji: '🏛', description: 'Ancient civilizations, papyri analyses, and artifacts.', trendingCount: '320 today', icon: Compass, color: 'text-yellow-600 bg-yellow-500/10 border-yellow-500/20', pastelBg: 'bg-[#FEFCE8]/80 border-[#FEF08A]' },
  { id: 'cat7', slug: 'creativity', name: 'Creativity', emoji: '🎨', description: 'Design frameworks, UI design guides, and graphic arts.', trendingCount: '480 today', icon: PenTool, color: 'text-purple-500 bg-purple-500/10 border-purple-500/20', pastelBg: 'bg-[#FAF5FF]/80 border-[#F3E8FF]' },
  { id: 'cat8', slug: 'entrepreneurship', name: 'Entrepreneurship', emoji: '💼', description: 'Bootstrapping startups, SaaS models, and pitch decks.', trendingCount: '1.1k today', icon: Briefcase, color: 'text-orange-500 bg-orange-500/10 border-orange-500/20', pastelBg: 'bg-[#FFFBEB]/80 border-[#FEF3C7]' },
  { id: 'cat9', slug: 'photography', name: 'Photography', emoji: '📷', description: 'Optics, street photography, and color theory tips.', trendingCount: '290 today', icon: Camera, color: 'text-teal-600 bg-teal-500/10 border-teal-500/20', pastelBg: 'bg-[#F0FDFA]/80 border-[#CCFBF1]' },
  { id: 'cat10', slug: 'music', name: 'Music', emoji: '🎵', description: 'Ambient synths, retro soundscapes, and audio synthesis.', trendingCount: '810 today', icon: Music, color: 'text-pink-500 bg-pink-500/10 border-pink-500/20', pastelBg: 'bg-[#FFF1F2]/80 border-[#FFE4E6]' },
  { id: 'cat11', slug: 'gaming', name: 'Gaming', emoji: '🎮', description: 'Unreal compiler logs, game mechanics, and speedruns.', trendingCount: '2.1k today', icon: Gamepad2, color: 'text-indigo-500 bg-indigo-500/10 border-indigo-500/20', pastelBg: 'bg-[#F5F3FF]/80 border-[#EDE9FE]' },
  { id: 'cat12', slug: 'travel', name: 'Travel', emoji: '✈️', description: 'Hidden hiking routes, photography journals, and logs.', trendingCount: '530 today', icon: Plane, color: 'text-cyan-605 bg-cyan-500/10 border-cyan-500/20', pastelBg: 'bg-[#F0FDFA]/80 border-[#CCFBF1]' },
  { id: 'cat13', slug: 'fitness', name: 'Fitness', emoji: '💪', description: 'Body composition logs, strength splits, and diet tips.', trendingCount: '780 today', icon: Dumbbell, color: 'text-red-500 bg-red-500/10 border-red-500/20', pastelBg: 'bg-[#FFF1F2]/80 border-[#FFE4E6]' },
  { id: 'cat14', slug: 'wellness', name: 'Mental Wellness', emoji: '🧘', description: 'Breathing stimulations, meditation guides, and HRV stats.', trendingCount: '1.9k today', icon: Smile, color: 'text-emerald-600 bg-emerald-500/10 border-emerald-500/20', pastelBg: 'bg-[#F0FDF4]/80 border-[#DCFCE7]' }
];

interface DiscoverPost {
  id: string;
  categorySlug: string;
  title: string;
  description: string;
  author: { name: string; username: string; avatar: string };
  likes: number;
  comments: number;
  readTime: string;
  imageUrl: string;
  moodAffinity: MoodType[];
}

const MOCK_DISCOVER_POSTS: DiscoverPost[] = [
  {
    id: 'dp1',
    categorySlug: 'ai',
    title: 'Zero-Knowledge AI Agent Architecture on Mobile edge devices',
    description: 'A study on running lightweight local parameter models directly inside mobile sandbox layers to protect conversational user telemetry.',
    author: { name: 'Dr. Evelyn Carter', username: '@evelyn_c', avatar: 'E' },
    likes: 855,
    comments: 34,
    readTime: '6 min read',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
    moodAffinity: ['focused']
  },
  {
    id: 'dp2',
    categorySlug: 'wellness',
    title: 'Stimulating the Vagus Nerve to buffer workspace anxiety',
    description: 'How simple 5-second inhalation holds paired with 8-second slow exhalations triggers your parasympathetic system to suppress acute adrenaline peaks.',
    author: { name: 'Zen Coach Ana', username: '@ana_mindful', avatar: 'A' },
    likes: 2104,
    comments: 180,
    readTime: '4 min read',
    imageUrl: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=600&q=80',
    moodAffinity: ['focused', 'relax', 'social']
  },
  {
    id: 'dp3',
    categorySlug: 'technology',
    title: 'TypeScript 6.0 Compiler Optimizations & Ahead-of-Time Type Inference',
    description: 'Examining changes in compilation tree allocations that allow large scale repositories to compute strict type assertions up to 40% faster.',
    author: { name: 'Bogdan Nikitin', username: '@nikitinteam', avatar: 'B' },
    likes: 1205,
    comments: 42,
    readTime: '8 min read',
    imageUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80',
    moodAffinity: ['focused', 'motivated']
  },
  {
    id: 'dp4',
    categorySlug: 'history',
    title: 'Deciphering Ptolemaic Grain Ledger Papyri',
    description: 'Recent spectral scanning of carbonized scrolls from Alexandria exposes the sophisticated logistics used to transport grain down the Nile in Roman Egypt.',
    author: { name: 'Prof. Julian Vance', username: '@julian_v', avatar: 'J' },
    likes: 420,
    comments: 15,
    readTime: '11 min read',
    imageUrl: 'https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&w=600&q=80',
    moodAffinity: ['curious', 'relaxed']
  },
  {
    id: 'dp5',
    categorySlug: 'entrepreneurship',
    title: 'Bootstrapping a micro-SaaS to $10k MRR without outside funding',
    description: 'How focusing on modular APIs and hyper-specific customer categories allows modern developers to scale products solo while maintaining high margins.',
    author: { name: 'Lars Thorsen', username: '@thorsen_codes', avatar: 'L' },
    likes: 934,
    comments: 55,
    readTime: '7 min read',
    imageUrl: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=600&q=80',
    moodAffinity: ['motivated', 'focused']
  },
  {
    id: 'dp6',
    categorySlug: 'photography',
    title: 'Street Photography: Navigating Hard Shadows and Golden Hour Aesthetics',
    description: 'Practical guide to matching high contrast natural lighting grids to dynamic ISO structures to capture crisp silhouettes in city alleys.',
    author: { name: 'Brittni Lando', username: '@brittni', avatar: 'B' },
    likes: 542,
    comments: 18,
    readTime: '5 min read',
    imageUrl: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=600&q=80',
    moodAffinity: ['happy', 'relaxed', 'curious']
  }
];

interface DiscoverCommunity {
  id: string;
  name: string;
  description: string;
  members: number;
  activityLevel: 'High' | 'Medium' | 'Low';
  icon: string;
  category: string;
}

const MOCK_COMMUNITIES: DiscoverCommunity[] = [
  { id: 'dc1', name: 'TS Wizards Coding Lab', description: 'Advanced TypeScript type architectures and compile configurations.', members: 12400, activityLevel: 'High', icon: '💻', category: 'technology' },
  { id: 'dc2', name: 'Innovators Nexus', description: 'Discussing lean startups, product updates, and growth strategies.', members: 8900, activityLevel: 'High', icon: '🚀', category: 'entrepreneurship' },
  { id: 'dc3', name: 'Calm Breathing Circle', description: 'Vagus breathing checkins, mindfulness, and biofeedback sharing.', members: 15400, activityLevel: 'High', icon: '🧘', category: 'wellness' },
  { id: 'dc4', name: 'Astrophysics & Cosmos', description: 'For space exploration enthusiasts, telemetry logs, and photos.', members: 6200, activityLevel: 'Medium', icon: '🌌', category: 'science' },
  { id: 'dc5', name: 'History & Artifacts Room', description: 'Sharing archaeological reports, ancient artifacts, and research.', members: 4300, activityLevel: 'Medium', icon: '🏛️', category: 'history' }
];

export default function DiscoverHubPage() {
  const { mood } = useMoodStore();
  const activeTheme = MOOD_THEMES[mood];

  const [searchQuery, setSearchQuery] = useState('');
  const [trendingTimeframe, setTrendingTimeframe] = useState<'today' | 'week' | 'month'>('today');
  const [followedCategories, setFollowedCategories] = useState<Record<string, boolean>>({
    'technology': true,
    'ai': true,
    'wellness': false
  });
  const [joinedCommunities, setJoinedCommunities] = useState<Record<string, boolean>>({
    'TS Wizards Coding Lab': true
  });
  const [likedPosts, setLikedPosts] = useState<Record<string, boolean>>({});
  const [savedPosts, setSavedPosts] = useState<Record<string, boolean>>({});

  // 1. ADAPTIVE PERSONALIZATION: Sort and rank content based on user mood
  const getPersonalizedPosts = () => {
    let sorted = [...MOCK_DISCOVER_POSTS];
    
    // Boost posts that match the current active mood
    sorted.sort((a, b) => {
      const matchA = a.moodAffinity.includes(mood) ? 1 : 0;
      const matchB = b.moodAffinity.includes(mood) ? 1 : 0;
      return matchB - matchA; // Put matching moods first
    });

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      sorted = sorted.filter(p => 
        p.title.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q) || 
        p.categorySlug.toLowerCase().includes(q)
      );
    }
    return sorted;
  };

  const filteredCategories = CATEGORIES.filter(cat => {
    if (!searchQuery.trim()) return true;
    return cat.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
           cat.description.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const toggleFollowCategory = (slug: string) => {
    setFollowedCategories(prev => ({ ...prev, [slug]: !prev[slug] }));
  };

  const toggleJoinCommunity = (name: string) => {
    setJoinedCommunities(prev => ({ ...prev, [name]: !prev[name] }));
  };

  const toggleLikePost = (id: string) => {
    setLikedPosts(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleSavePost = (id: string) => {
    setSavedPosts(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const getPostPastelBg = (slug: string) => {
    const cat = CATEGORIES.find(c => c.slug === slug);
    return cat?.pastelBg || 'bg-slate-50 border-slate-100';
  };

  return (
    <div className="w-full flex flex-col gap-6 text-slate-800 pb-12">
      
      {/* 1. TOP HEADER - SEARCH & MOOD SUMMARY BANNER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center p-6 rounded-3xl border border-slate-100 bg-white shadow-sm gap-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-900 shadow-sm">
            <Compass className="w-5.5 h-5.5 animate-spin-slow" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
              <span>Discover Hub Center</span>
              <span className="text-[10px] font-extrabold bg-slate-900/5 text-slate-600 border border-slate-900/10 px-2.5 py-0.5 rounded-full uppercase">
                {mood} stream
              </span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">Explore specialized categories, learning resources, and community circles.</p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search topics, categories..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 border border-slate-150 rounded-2xl pl-10 pr-4 py-2.5 text-xs text-slate-800 placeholder-slate-400 outline-none focus:border-slate-300 transition-all font-semibold"
          />
        </div>
      </div>

      {/* DYNAMIC PROACTIVE DISCOVER SUGGESTION */}
      <div className="bg-white border border-slate-100 p-5 rounded-3xl shadow-sm relative overflow-hidden">
        {/* Subtle glow circle */}
        <div 
          style={{ backgroundColor: activeTheme.accent }}
          className="absolute -right-8 -top-8 w-24 h-24 rounded-full opacity-10 filter blur-lg pointer-events-none" 
        />
        <div className="flex gap-4 items-center relative z-10">
          <div className="w-10 h-10 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-900 flex-shrink-0 animate-pulse">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-extrabold text-[10px] text-slate-500 uppercase tracking-wider leading-none">AI Adaptive Recommendation</h4>
            <p className="text-xs text-slate-700 mt-1.5 leading-relaxed font-semibold">
                {mood === 'focused' && "We are prioritizing developer channels, strict type inference articles, and tech resources."}
              {mood === 'motivated' && "We are highlighting Micro-SaaS guides, entrepreneur forums, and productivity systems."}
              {mood === 'curious' && "We are serving Helix Nebula telescope updates, Egyptian papyri deciphering, and science feeds."}
              {mood === 'stressed' && "We have surfaced vagus stimulation breathing hacks, cozy ambient tracks, and mental wellness logs."}
              {mood === 'relaxed' && "Enjoy peaceful outdoor journals, street photography clips, and lo-fi retro audio sets."}
              {mood === 'happy' && "Displaying cheerful creative spaces, photography aesthetics, and fun community feeds."}
              {mood === 'lonely' && "Connecting you with supportive chat groups, check-in circles, and positive mental checkins."}
            </p>
          </div>
        </div>
      </div>

      {/* 2. MAIN HUB CONTENT GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LEFT & CENTER COLUMNS (2/3 width): CATEGORIES & FEATURED CONTENT */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          
          {/* CATEGORY GRID */}
          <div className="bg-white border border-slate-100 p-6 rounded-3xl shadow-sm flex flex-col gap-5">
            <div>
              <h3 className="font-extrabold text-slate-900 text-sm flex items-center gap-2">
                <TrendingUp className="w-4.5 h-4.5 text-slate-500" />
                <span>Explore Main Knowledge Categories</span>
              </h3>
              <p className="text-[10px] text-slate-400 mt-1 font-semibold">Join and follow topics to customize content streams.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredCategories.map(cat => {
                const Icon = cat.icon;
                const isFollowed = followedCategories[cat.slug];
                return (
                  <div 
                    key={cat.id} 
                    className={`rounded-2xl border flex flex-col justify-between gap-4 p-4 shadow-sm hover:scale-[1.01] transition-all group border-slate-200 ${cat.pastelBg}`}
                  >
                    <div className="flex gap-3.5 items-start">
                      <div className={`w-9 h-9 rounded-xl border flex items-center justify-center flex-shrink-0 bg-white border-slate-200/50 ${cat.color.split(' ')[0]}`}>
                        <Icon className="w-4.5 h-4.5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <Link href={`/discover/${cat.slug}`} className="font-bold text-xs text-slate-800 group-hover:text-black transition-colors flex items-center gap-1.5 leading-none">
                          <span>{cat.name}</span>
                          <span className="text-[9px]">{cat.emoji}</span>
                        </Link>
                        <span className="text-[8.5px] font-bold text-slate-400 block mt-1 uppercase tracking-wide">{cat.trendingCount}</span>
                        <p className="text-[10px] text-slate-500 mt-2 font-semibold leading-relaxed">{cat.description}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-slate-200/20 pt-3.5 mt-1">
                      <Link href={`/discover/${cat.slug}`} className="text-[9px] font-extrabold text-slate-700 hover:underline flex items-center gap-1">
                        <span>Open Category</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                      <button
                        onClick={() => toggleFollowCategory(cat.slug)}
                        className={`text-[9px] font-extrabold px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
                          isFollowed 
                            ? 'bg-slate-200 text-slate-700 border border-slate-300' 
                            : 'bg-black text-white hover:bg-slate-850 shadow-sm'
                        }`}
                      >
                        {isFollowed ? <Check className="w-2.5 h-2.5" /> : <Plus className="w-2.5 h-2.5" />}
                        <span>{isFollowed ? 'Following' : 'Follow'}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* FEATURED CONTENT FEED */}
          <div className="bg-white border border-slate-100 p-6 rounded-3xl shadow-sm flex flex-col gap-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-extrabold text-slate-900 text-sm flex items-center gap-2">
              <Sparkles className="w-4.5 h-4.5 text-slate-600" />
                <span>Featured Discover Articles</span>
              </h3>
              
              {/* Timeframe switch */}
              <div className="flex bg-slate-50 p-0.5 rounded-xl border border-slate-200 gap-0.5">
                {(['today', 'week', 'month'] as const).map(tf => (
                  <button
                    key={tf}
                    onClick={() => setTrendingTimeframe(tf)}
                    className={`text-[9px] font-extrabold px-2.5 py-1.5 rounded-lg uppercase transition-all ${
                      trendingTimeframe === tf 
                        ? 'bg-black text-white shadow-sm' 
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    {tf}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-6">
              {getPersonalizedPosts().map(post => {
                const cat = CATEGORIES.find(c => c.slug === post.categorySlug);
                const isLiked = likedPosts[post.id];
                const isSaved = savedPosts[post.id];
                const totalLikes = post.likes + (isLiked ? 1 : 0);

                return (
                  <article 
                    key={post.id} 
                    className={`p-5 rounded-2xl border flex flex-col sm:flex-row gap-5 hover:shadow-md transition-all ${getPostPastelBg(post.categorySlug)}`}
                  >
                    {/* Cover image */}
                    <div className="w-full sm:w-40 h-32 rounded-xl overflow-hidden border border-slate-100 bg-slate-100 flex-shrink-0 relative shadow-sm">
                      <img 
                        src={post.imageUrl} 
                        alt={post.title} 
                        className="w-full h-full object-cover" 
                      />
                      <span className="absolute top-2 left-2 text-[9px] font-extrabold bg-white/90 text-slate-800 border border-slate-200 px-2 py-0.5 rounded-md uppercase">
                        {cat?.name || post.categorySlug}
                      </span>
                    </div>

                    {/* Metadata & Description */}
                    <div className="flex-1 flex flex-col justify-between gap-3">
                      <div>
                        <div className="flex items-center justify-between text-[10px] text-slate-400 font-bold mb-1">
                          <span className="flex items-center gap-1.5">
                            <span className="w-4 h-4 rounded-full bg-slate-200 flex items-center justify-center text-[8px] text-slate-700">
                              {post.author.avatar}
                            </span>
                            <span>{post.author.name}</span>
                          </span>
                          <span>{post.readTime}</span>
                        </div>
                        <h4 className="font-extrabold text-sm text-slate-800 hover:text-black transition-colors leading-snug">
                          {post.title}
                        </h4>
                        <p className="text-[11px] text-slate-500 mt-2 font-semibold leading-relaxed">
                          {post.description}
                        </p>
                      </div>

                      {/* Footer Actions */}
                      <div className="flex items-center justify-between border-t border-slate-200/20 pt-3 mt-1">
                        <Link href={`/discover/${post.categorySlug}`} className="text-[9px] font-extrabold text-slate-700 hover:underline flex items-center gap-0.5">
                          <span>View category page</span>
                          <ArrowRight className="w-2.5 h-2.5" />
                        </Link>

                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => toggleLikePost(post.id)}
                            className={`flex items-center gap-1 text-[10px] font-bold ${
                              isLiked ? 'text-rose-500' : 'text-slate-500 hover:text-slate-850'
                            }`}
                          >
                            <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-current' : ''}`} />
                            <span>{totalLikes}</span>
                          </button>
                          <button
                            onClick={() => toggleSavePost(post.id)}
                            className={`text-slate-400 hover:text-slate-800 ${isSaved ? 'text-amber-500' : ''}`}
                          >
                            <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* LEARNING & KNOWLEDGE SECTION */}
          <div className="bg-white border border-slate-100 p-6 rounded-3xl shadow-sm flex flex-col gap-4">
            <h3 className="font-extrabold text-slate-900 text-sm flex items-center gap-2 border-b border-slate-100 pb-3">
            <BookMarked className="w-4.5 h-4.5 text-slate-600" />
              <span>Learning & Academic Knowledge Center</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { title: 'TypeScript Compiler Architecture Guide', resource: 'Tutorial Series', link: '/discover/technology', desc: 'Understanding parsing AST logs, type check phases, and emitting javascript.', label: 'Coding' },
                { title: 'LLM Agent System Prompt Design Patterns', resource: 'Reference Documentation', link: '/discover/ai', desc: 'Detailed outline of agentic loops, tool calling mechanisms, and fallback pipelines.', label: 'AI' },
                { title: 'Excavation findings of the Library of Alexandria', resource: 'Scholarly Database', link: '/discover/history', desc: 'Digital logs of preserved papyri segments deciphered by university scholars.', label: 'History' },
                { title: 'Neurofeedback stimulation of HRV values', resource: 'Science Journal', link: '/discover/wellness', desc: 'A compilation of studies measuring heart rate variability values against paced breathing cycles.', label: 'Wellness' }
              ].map(item => (
                <div key={item.title} className="bg-slate-50/50 p-4 rounded-xl border border-slate-200 hover:border-slate-300 transition-colors flex flex-col justify-between gap-3.5">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[8.5px] font-extrabold bg-slate-200 text-slate-700 border border-slate-300 px-2 py-0.5 rounded-full uppercase">
                        {item.label}
                      </span>
                      <span className="text-[9px] text-slate-400 font-semibold">{item.resource}</span>
                    </div>
                    <h4 className="font-bold text-xs text-slate-800 mt-2 leading-snug">{item.title}</h4>
                    <p className="text-[10px] text-slate-400 mt-1.5 font-medium leading-relaxed">{item.desc}</p>
                  </div>
                  <Link href={item.link} className="text-[9px] font-extrabold text-slate-700 hover:underline flex items-center gap-1 self-start mt-1">
                    <span>Explore resources</span>
                    <ArrowRight className="w-2.5 h-2.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT SIDEBAR COLUMN (1/3 width): SUGGESTED GROUPS, CREATORS & TOPICS */}
        <div className="flex flex-col gap-6">
          
          {/* COMMUNITY DISCOVERY */}
          <div className="bg-white border border-slate-100 p-5 rounded-3xl shadow-sm flex flex-col gap-4">
            <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider border-b border-slate-100 pb-3">
              <Users className="w-4.5 h-4.5 text-slate-500" />
              <span>Trending Communities</span>
            </h3>

            <div className="flex flex-col gap-3">
              {MOCK_COMMUNITIES.map(comm => {
                const isJoined = joinedCommunities[comm.name];
                return (
                  <div key={comm.id} className="flex flex-col gap-3 p-3.5 rounded-2xl bg-slate-50/50 border border-slate-200 hover:bg-slate-50 transition-all">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl p-1.5 rounded-xl bg-white border border-slate-100 flex items-center justify-center flex-shrink-0 w-9 h-9">
                        {comm.icon}
                      </span>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-xs text-slate-800 leading-tight truncate">{comm.name}</h4>
                        <span className="text-[9px] text-slate-400 mt-0.5 block font-semibold">
                          {comm.members.toLocaleString()} members • {comm.activityLevel} Activity
                        </span>
                      </div>
                    </div>
                    
                    <p className="text-[10px] text-slate-400 leading-normal font-medium">{comm.description}</p>

                    <div className="flex items-center justify-between border-t border-slate-200/40 pt-2.5 mt-0.5">
                      <Link href={`/discover/${comm.category}`} className="text-[8.5px] font-extrabold text-slate-600 hover:underline uppercase">
                        View Hub
                      </Link>
                      <button
                        onClick={() => toggleJoinCommunity(comm.name)}
                        className={`text-[9px] font-extrabold px-3 py-1.5 rounded-lg flex items-center gap-1 transition-all ${
                          isJoined 
                            ? 'bg-slate-200 text-slate-600 border border-slate-300' 
                            : 'bg-black text-white hover:bg-slate-800 shadow-sm'
                        }`}
                      >
                        {isJoined ? <Check className="w-2.5 h-2.5" /> : <Plus className="w-2.5 h-2.5" />}
                        <span>{isJoined ? 'Joined' : 'Join'}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* SUGGESTED USERS/CREATORS */}
          <div className="bg-white border border-slate-100 p-5 rounded-3xl shadow-sm flex flex-col gap-4">
            <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider border-b border-slate-100 pb-3">
              <UserPlus className="w-4.5 h-4.5 text-slate-500" />
              <span>Suggested Knowledge Creators</span>
            </h3>

            <div className="flex flex-col gap-3">
              {[
                { name: 'Dr. Evelyn Carter', username: '@evelyn_c', role: 'AI Safety Specialist', avatar: 'E' },
                { name: 'Prof. Julian Vance', username: '@julian_v', role: 'Ptolemaic Egypt Scholar', avatar: 'J' },
                { name: 'Zen Coach Ana', username: '@ana_mindful', role: 'Breathing Coach', avatar: 'A' },
                { name: 'Lars Thorsen', username: '@thorsen_codes', role: 'Micro-SaaS Specialist', avatar: 'L' }
              ].map(user => {
                const [followed, setFollowed] = useState(false);
                return (
                  <div key={user.username} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50/50 border border-slate-200">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-700 text-[10px] flex-shrink-0">
                        {user.avatar}
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-bold text-xs text-slate-800 leading-tight truncate">{user.name}</h4>
                        <p className="text-[9px] text-slate-400 truncate mt-0.5">{user.role}</p>
                      </div>
                    </div>
                    
                    <button 
                      onClick={() => setFollowed(!followed)}
                      className={`text-[8.5px] font-extrabold px-2.5 py-1.5 rounded-lg flex-shrink-0 transition-all ${
                        followed 
                          ? 'bg-slate-200 text-slate-600 border border-slate-300' 
                          : 'bg-black text-white hover:bg-slate-800'
                      }`}
                    >
                      {followed ? 'Following' : 'Follow'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* REALTIME POPULAR TOPICS */}
          <div className="bg-white border border-slate-100 p-5 rounded-3xl shadow-sm flex flex-col gap-4">
            <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider border-b border-slate-100 pb-3">
              <TrendingUp className="w-4.5 h-4.5 text-slate-500" />
              <span>Realtime Popular Topics</span>
            </h3>

            <div className="flex flex-wrap gap-2">
              {[
                { tag: '#typescript6', trend: '+45% today' },
                { tag: '#edgeaiagents', trend: '+92% today' },
                { tag: '#vagusnervehack', trend: '+28% today' },
                { tag: '#libraryofalexandria', trend: '+12% today' },
                { tag: '#microsaasbootstrapping', trend: '+54% today' },
                { tag: '#quantumphysics', trend: '+8% today' },
                { tag: '#nextjs16', trend: '+75% today' }
              ].map(item => (
                <div 
                  key={item.tag} 
                  className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 shadow-sm hover:border-slate-300 cursor-pointer"
                >
                  <span className="text-[10px] font-bold text-slate-700">{item.tag}</span>
                  <span className="text-[8px] font-extrabold text-slate-500">{item.trend}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
