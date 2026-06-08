'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  TrendingUp, 
  Users, 
  FileText, 
  User, 
  Hash, 
  Compass, 
  ArrowRight,
  Smile,
  BookOpen,
  Eye,
  MessageCircle,
  ThumbsUp
} from 'lucide-react';
import { useMoodStore, MOOD_THEMES, MoodType } from '@/features/mood-detector/store';
import Image from 'next/image';

interface SearchResult {
  id: string;
  type: 'post' | 'user' | 'community' | 'topic';
  title: string;
  subtitle: string;
  info?: string;
  avatar?: string;
  likes?: number;
  members?: number;
  mood: MoodType;
}

export default function SearchPage() {
  const { mood } = useMoodStore();
  const activeTheme = MOOD_THEMES[mood];

  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'posts' | 'users' | 'communities' | 'topics'>('all');

  // Unified list of searchable items categorized by mood stream
  const mockDatabase: SearchResult[] = [
    // Focused content
    { id: '1', type: 'post', title: 'Next.js 16 Bundle Optimization Guide', subtitle: '@alice_dev • 2h ago', info: 'Check out the new compiler tools to speed up your web apps...', likes: 245, mood: 'focused' },
    { id: '2', type: 'post', title: 'Introduction to Rust Memory Safety', subtitle: '@rust_guru • 1d ago', info: 'How borrow checker ensures zero-cost safety abstractions without garbage collection.', likes: 521, mood: 'focused' },
    { id: '3', type: 'user', title: 'Alice Dev', subtitle: '@alice_dev', info: 'Next.js Compiler Specialist', avatar: '/images/logo.png', mood: 'focused' },
    { id: '4', type: 'user', title: 'Bogdan Nikitin', subtitle: '@nikitinteam', info: 'Full-Stack Developer & Creator', avatar: '/images/logo.png', mood: 'focused' },
    { id: '5', type: 'community', title: 'TS Wizards Coding Lab', subtitle: '8,412 members', info: 'Strict TypeScript and advanced compiler optimization research.', members: 8412, mood: 'focused' },
    { id: '6', type: 'community', title: 'Productivity Hacks Hub', subtitle: '4,102 members', info: 'Actionable tips on building focused work environments.', members: 4102, mood: 'focused' },
    { id: '7', type: 'topic', title: '#typescript', subtitle: '24.2k posts in stream', mood: 'focused' },
    { id: '8', type: 'topic', title: '#nextjs', subtitle: '18.9k posts in stream', mood: 'focused' },

    // Motivated content
    { id: 'm-p1', type: 'post', title: 'How we Bootstrapped our SaaS to 10k MRR', subtitle: '@builder_hq • 3h ago', info: 'No venture capital, just clean codebase and direct user marketing.', likes: 1405, mood: 'motivated' },
    { id: 'm-c1', type: 'community', title: 'Innovators Nexus', subtitle: '9,245 members', info: 'Bootstrapping, goal tracking, and startups.', members: 9245, mood: 'motivated' },
    { id: 'm-t1', type: 'topic', title: '#entrepreneurship', subtitle: '32.1k posts in stream', mood: 'motivated' },

    // Curious content
    { id: '26', type: 'post', title: 'Webb Space Telescope Spots Water in Inner Disk', subtitle: '@space_explorer • 2h ago', info: 'Water vapor detected around young star 370 light-years away!', likes: 4502, mood: 'curious' },
    { id: '27', type: 'community', title: 'Galaxies & Cosmos', subtitle: '31,502 members', info: 'Scientific updates and astronomical discoveries.', members: 31502, mood: 'curious' },
    { id: '28', type: 'topic', title: '#spaceexploration', subtitle: '54.2k posts in stream', mood: 'curious' },

    // Happy content
    { id: '19', type: 'post', title: 'Stunning Sunrise over Mt. Rainier', subtitle: '@george_l • 3h ago', info: 'Hiking up before dawn paid off with this gorgeous golden view!', likes: 3205, mood: 'happy' },
    { id: '20', type: 'user', title: 'Sarah Jenkins', subtitle: '@sarah_j', info: 'Nature Photographer & Life Lover', avatar: '/images/logo.png', mood: 'happy' },
    { id: '21', type: 'community', title: 'Nature Explorers', subtitle: '22,410 members', info: 'Sharing beautiful landscapes and positive energy.', members: 22410, mood: 'happy' },
    { id: '22', type: 'topic', title: '#naturephotography', subtitle: '85.4k posts in stream', mood: 'happy' },

    // Relaxed content
    { id: 'r-p1', type: 'post', title: 'Acoustic Guitar Lounge for Evening Reading', subtitle: '@guitar_lounge • 6h ago', info: 'Grab a hot cup of tea and wind down with fingerstyle tunes.', likes: 890, mood: 'relaxed' },
    { id: 'r-c1', type: 'community', title: 'Nature Ambient Sessions', subtitle: '11,402 members', info: 'Calm rain, waves, and ambient music creators.', members: 11402, mood: 'relaxed' },
    { id: 'r-t1', type: 'topic', title: '#relaxationsounds', subtitle: '25.3k posts in stream', mood: 'relaxed' },

    // Lonely / Supportive content
    { id: '15', type: 'post', title: 'You are not alone: A message for hard times', subtitle: '@support_heart • 1h ago', info: 'If you feel isolated today, remember that we are checking in. Reach out!', likes: 980, mood: 'lonely' },
    { id: '16', type: 'user', title: 'Anatoly Prystai', subtitle: '@anatoly', info: 'Warm Support Facilitator', avatar: '/images/logo.png', mood: 'lonely' },
    { id: '17', type: 'community', title: 'Supportive Connections', subtitle: '12,504 members', info: 'A safe space to discuss personal feelings and find warm listening ears.', members: 12504, mood: 'lonely' },
    { id: '18', type: 'topic', title: '#checkin', subtitle: '15.3k posts in stream', mood: 'lonely' },

    // Stressed / Calming content
    { id: '9', type: 'post', title: '3-Minute Breathing Exercise for Immediate Calm', subtitle: '@zen_mind • 30m ago', info: 'Inhale for 4s, hold for 4s, exhale for 6s. Ground your nervous system.', likes: 1890, mood: 'stressed' },
    { id: '10', type: 'post', title: 'Grounding in Nature: An Ambient Recording', subtitle: '@nature_sounds • 5h ago', info: 'Sit back and listen to the soft rain drops falling in the forest...', likes: 785, mood: 'stressed' },
    { id: '11', type: 'user', title: 'Zen Mind Guide', subtitle: '@zen_mind', info: 'Mindfulness & Breathing Coach', avatar: '/images/logo.png', mood: 'stressed' },
    { id: '12', type: 'community', title: 'Calm Breathing Circle', subtitle: '15,204 members', info: 'Daily live voice meditation spaces and relaxation circles.', members: 15204, mood: 'stressed' },
    { id: '13', type: 'topic', title: '#mindfulness', subtitle: '42.1k posts in stream', mood: 'stressed' },
    { id: '14', type: 'topic', title: '#calmness', subtitle: '31.2k posts in stream', mood: 'stressed' }
  ];

  // Mood-adaptive Trending lists
  const trendingData: Record<MoodType, { topics: string[]; communities: string[] }> = {
    focused: {
      topics: ['#typescript', '#nextjs', 'Rust Memory Safety'],
      communities: ['TS Wizards Coding Lab', 'Productivity Hacks Hub']
    },
    motivated: {
      topics: ['#entrepreneurship', 'Bootstrapped', 'SaaS'],
      communities: ['Innovators Nexus']
    },
    curious: {
      topics: ['#spaceexploration', 'Webb Space Telescope', 'Water vapor'],
      communities: ['Galaxies & Cosmos']
    },
    happy: {
      topics: ['#naturephotography', 'Sunrise', 'Mt. Rainier'],
      communities: ['Nature Explorers']
    },
    relaxed: {
      topics: ['#relaxationsounds', 'Acoustic Guitar', 'Evening Reading'],
      communities: ['Nature Ambient Sessions']
    },
    lonely: {
      topics: ['#checkin', 'You are not alone', 'Support'],
      communities: ['Supportive Connections']
    },
    stressed: {
      topics: ['#mindfulness', '#calmness', 'Breathing Exercise'],
      communities: ['Calm Breathing Circle']
    },
    relax: {
      topics: ['#relaxationsounds', 'Acoustic Guitar', 'Evening Reading'],
      communities: ['Nature Ambient Sessions']
    },
    exploration: {
      topics: ['#spaceexploration', 'Webb Space Telescope', 'Discovery'],
      communities: ['Galaxies & Cosmos']
    },
    social: {
      topics: ['#community', 'Social Connection', 'Support'],
      communities: ['Community Hub']
    }
  };

  const currentTrending = trendingData[mood];

  // Filter logic based on query, tab, and mood affinity
  const filteredResults = mockDatabase.filter(item => {
    // Tab filter
    if (activeTab !== 'all') {
      if (activeTab === 'posts' && item.type !== 'post') return false;
      if (activeTab === 'users' && item.type !== 'user') return false;
      if (activeTab === 'communities' && item.type !== 'community') return false;
      if (activeTab === 'topics' && item.type !== 'topic') return false;
    }

    // Query match
    if (searchQuery.trim().length > 0) {
      const q = searchQuery.toLowerCase();
      const titleMatch = item.title.toLowerCase().includes(q);
      const subMatch = item.subtitle.toLowerCase().includes(q);
      const infoMatch = item.info?.toLowerCase().includes(q) || false;
      const tagMatch = item.type === 'topic' && item.title.toLowerCase().includes(q);
      const isMatch = titleMatch || subMatch || infoMatch || tagMatch;
      return isMatch && item.mood === mood;
    }

    // Default: Return items matching the current active mood to show a personalized recommendations list
    return item.mood === mood;
  });

  return (
    <div className="w-full flex flex-col gap-6">
      {/* 1. SEARCH INPUT BOX */}
      <div className="bg-white/70 backdrop-blur-md rounded-3xl border border-slate-200/50 p-5 shadow-sm flex flex-col gap-4">
        <div className="relative flex items-center">
          <Search className="absolute left-4 w-5 h-5 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`Search for topics, users, or posts in the ${mood} stream...`}
            className="w-full bg-slate-100/60 border border-transparent focus:border-slate-200/80 outline-none rounded-2xl py-3.5 pl-12 pr-4 text-sm font-semibold placeholder-slate-400 text-slate-800 transition-all focus:bg-white"
          />
        </div>

        {/* Tab Filters */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {[
            { id: 'all', label: 'All Items' },
            { id: 'posts', label: 'Posts', icon: FileText },
            { id: 'users', label: 'People', icon: User },
            { id: 'communities', label: 'Communities', icon: Users },
            { id: 'topics', label: 'Topics', icon: Hash }
          ].map(tab => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all flex-shrink-0 border ${
                  isSelected 
                    ? 'bg-slate-900 border-slate-900 text-white shadow-sm' 
                    : 'bg-white/80 border-slate-100 hover:border-slate-350 text-slate-500 hover:text-slate-800'
                }`}
              >
                {Icon && <Icon className="w-3.5 h-3.5" />}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 2. RESULTS STREAM */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider px-2">
            {searchQuery ? `Search Results (${filteredResults.length})` : `Recommended for your ${mood} mood`}
          </h2>

          <div className="flex flex-col gap-3">
            <AnimatePresence mode="popLayout">
              {filteredResults.length > 0 ? (
                filteredResults.map(item => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="bg-white/70 backdrop-blur-md rounded-2xl border border-slate-200/50 p-4 shadow-sm flex items-start justify-between gap-4 hover:shadow-md transition-all group cursor-pointer"
                  >
                    <div className="flex gap-3.5 items-start">
                      {/* Icon / Avatar Box */}
                      <div className="flex-shrink-0">
                        {item.type === 'user' && (
                          <div className="relative w-10 h-10 rounded-full overflow-hidden border border-slate-100">
                            <Image
                              src={item.avatar || '/images/logo.png'}
                              alt={item.title}
                              fill
                              sizes="40px"
                              className="object-cover mix-blend-multiply"
                            />
                          </div>
                        )}
                        {item.type === 'community' && (
                          <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600 font-bold border border-slate-200/20">
                            {item.title.charAt(0)}
                          </div>
                        )}
                        {item.type === 'topic' && (
                          <div className="w-10 h-10 rounded-full bg-slate-900/5 text-slate-500 border border-slate-900/10 flex items-center justify-center">
                            <Hash className="w-4.5 h-4.5" />
                          </div>
                        )}
                        {item.type === 'post' && (
                          <div className="w-10 h-10 rounded-xl bg-slate-900/5 text-slate-600 border border-slate-900/10 flex items-center justify-center">
                            <FileText className="w-4.5 h-4.5" />
                          </div>
                        )}
                      </div>

                      {/* Content Info */}
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-xs text-slate-800 group-hover:text-slate-950">{item.title}</h4>
                          <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200/50 text-slate-400 capitalize font-bold leading-none">
                            {item.type}
                          </span>
                        </div>
                        <p className="text-[10px] text-slate-400 font-semibold mt-0.5">{item.subtitle}</p>
                        {item.info && (
                          <p className="text-xs text-slate-505 leading-relaxed mt-1.5 font-medium">{item.info}</p>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-2 text-right">
                      {item.type === 'post' && item.likes && (
                        <div className="flex items-center gap-1 text-[10px] text-slate-400 font-bold">
                          <ThumbsUp className="w-3.5 h-3.5" />
                          <span>{item.likes}</span>
                        </div>
                      )}
                      {item.type === 'community' && item.members && (
                        <div className="flex items-center gap-1 text-[10px] text-slate-400 font-bold">
                          <Users className="w-3.5 h-3.5" />
                          <span>{item.members}</span>
                        </div>
                      )}
                      <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-slate-900 group-hover:translate-x-0.5 transition-all self-end mt-auto" />
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="bg-white/50 border border-slate-200/50 rounded-3xl p-10 text-center text-slate-400 flex flex-col items-center gap-2">
                  <Compass className="w-10 h-10 text-slate-300 animate-spin" />
                  <h4 className="font-bold text-slate-600">No results found for "{searchQuery}"</h4>
                  <p className="text-[10px] text-slate-500">Try matching simple tags or categories matching your active mood stream.</p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* 3. DYNAMIC TRENDING PANEL (MOOD-AWARE) */}
        <div className="flex flex-col gap-6">
          {/* Trending Topics */}
          <div className="bg-white/70 backdrop-blur-md rounded-3xl border border-slate-200/50 p-5 shadow-sm flex flex-col gap-4">
            <h3 className="font-bold text-slate-900 flex items-center gap-2 text-sm border-b border-slate-100 pb-2">
              <TrendingUp className="w-4.5 h-4.5 text-slate-500 animate-pulse" />
              <span>Trending in {mood}</span>
            </h3>

            <div className="flex flex-col gap-2.5">
              {currentTrending.topics.map((topic, index) => (
                <div 
                  key={topic} 
                  onClick={() => setSearchQuery(topic)}
                  className="flex items-center justify-between p-2 rounded-xl hover:bg-slate-900/5 cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-400 w-5">#{index + 1}</span>
                    <span className="text-xs font-semibold text-slate-800">{topic}</span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                </div>
              ))}
            </div>
          </div>

          {/* Suggested Communities */}
          <div className="bg-white/70 backdrop-blur-md rounded-3xl border border-slate-200/50 p-5 shadow-sm flex flex-col gap-4">
            <h3 className="font-bold text-slate-900 flex items-center gap-2 text-sm border-b border-slate-100 pb-2">
              <Users className="w-4.5 h-4.5 text-slate-500" />
              <span>Matching Communities</span>
            </h3>

            <div className="flex flex-col gap-3">
              {currentTrending.communities.map(communityName => (
                <div 
                  key={communityName}
                  className="flex items-center justify-between bg-slate-50/50 p-3 rounded-xl border border-slate-100/50"
                >
                  <div>
                    <h4 className="font-bold text-xs text-slate-800">{communityName}</h4>
                    <span className="text-[9px] text-slate-400 font-semibold">Active now in {mood} stream</span>
                  </div>
                  <button className="text-[9px] font-bold bg-slate-900 text-white px-2.5 py-1.5 rounded-lg hover:bg-slate-800">
                    Join
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}