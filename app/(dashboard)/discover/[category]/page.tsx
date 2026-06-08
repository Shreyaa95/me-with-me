'use client';

import React, { useState, use } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, 
  Check, 
  Plus, 
  Flame, 
  Users, 
  UserCheck, 
  UserPlus, 
  Heart, 
  Bookmark, 
  MessageCircle, 
  BookOpen, 
  Video,
  ChevronRight,
  TrendingUp,
  BookmarkCheck,
  Send,
  Sparkles
} from 'lucide-react';
import { useMoodStore, MOOD_THEMES, MoodType } from '@/features/mood-detector/store';
import Link from 'next/link';

interface CategoryDetails {
  name: string;
  emoji: string;
  description: string;
  longDescription: string;
  color: string;
  accent: string;
  themeColor: string;
  pastelBg: string;
}

const CATEGORY_MAP: Record<string, CategoryDetails> = {
  technology: { name: 'Technology', emoji: '🚀', description: 'Software, hardware architecture, compilers, and tech news.', longDescription: 'Deep dive into computer engineering, modular API construction, next-generation build tooling, compiler internals, and strict type safety.', color: 'text-sky-550 bg-sky-500/10 border-sky-500/20', accent: '#0EA5E9', themeColor: 'sky', pastelBg: 'bg-[#F0F9FF]/80 border-[#E0F2FE]' },
  ai: { name: 'Artificial Intelligence', emoji: '🧠', description: 'LLMs, agents, neural networks, and computer vision.', longDescription: 'Exploring edge parameter scaling, zero-knowledge inference models, agentic loop architectures, transformer mechanics, and semantic safety guidelines.', color: 'text-violet-500 bg-violet-500/10 border-violet-500/20', accent: '#8b5cf6', themeColor: 'violet', pastelBg: 'bg-[#F5F3FF]/80 border-[#EDE9FE]' },
  news: { name: 'World News', emoji: '🌍', description: 'Global developments, updates, and current world affairs.', longDescription: 'Analyzing international trade grids, geopolitical developments, infrastructure achievements, and global news logs.', color: 'text-rose-500 bg-rose-500/10 border-rose-500/20', accent: '#f43f5e', themeColor: 'rose', pastelBg: 'bg-[#FFF1F2]/80 border-[#FFE4E6]' },
  education: { name: 'Education', emoji: '📚', description: 'System design, engineering guidelines, and lectures.', longDescription: 'A catalog of technical research, structural systems architectures, academic guidelines, and structured lecture materials.', color: 'text-amber-500 bg-amber-500/10 border-amber-500/20', accent: '#fbbf24', themeColor: 'amber', pastelBg: 'bg-[#FEFCE8]/80 border-[#FEF08A]' },
  science: { name: 'Science', emoji: '🔬', description: 'Astrophysics telemetry, quantum theory, and chemistry.', longDescription: 'Documenting deep space spectrum telemetry, quantum superposition theories, atomic alignments, and biochemical research structures.', color: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20', accent: '#34d399', themeColor: 'emerald', pastelBg: 'bg-[#FAF5FF]/80 border-[#F3E8FF]' },
  history: { name: 'History', emoji: '🏛', description: 'Ancient civilizations, papyri analyses, and artifacts.', longDescription: 'Investigating ancient trade routes, carbonized scroll readings, archaeological excavations, and social evolution of early empires.', color: 'text-yellow-600 bg-yellow-500/10 border-yellow-500/20', accent: '#eab308', themeColor: 'yellow', pastelBg: 'bg-[#FEFCE8]/80 border-[#FEF08A]' },
  creativity: { name: 'Creativity', emoji: '🎨', description: 'Design frameworks, UI design guides, and graphic arts.', longDescription: 'Studying minimal interface friction, user experience guidelines, aesthetic gradients, color grids, and tactile layout feedback.', color: 'text-purple-500 bg-purple-500/10 border-purple-500/20', accent: '#a855f7', themeColor: 'purple', pastelBg: 'bg-[#FAF5FF]/80 border-[#F3E8FF]' },
  entrepreneurship: { name: 'Entrepreneurship', emoji: '💼', description: 'Bootstrapping startups, SaaS models, and pitch decks.', longDescription: 'Formulating lean bootstrapping checklists, Micro-SaaS pricing matrices, single-founder operating playbooks, and equity tables.', color: 'text-orange-500 bg-orange-500/10 border-orange-500/20', accent: '#fb923c', themeColor: 'orange', pastelBg: 'bg-[#FFFBEB]/80 border-[#FEF3C7]' },
  photography: { name: 'Photography', emoji: '📷', description: 'Optics, street photography, and color theory tips.', longDescription: 'Harnessing golden hour shadow angles, custom lens configurations, manual exposure ratios, and dynamic color grading.', color: 'text-teal-500 bg-teal-500/10 border-teal-500/20', accent: '#2dd4bf', themeColor: 'teal', pastelBg: 'bg-[#F0FDFA]/80 border-[#CCFBF1]' },
  music: { name: 'Music', emoji: '🎵', description: 'Ambient synths, retro soundscapes, and audio synthesis.', longDescription: 'Analyzing modular frequency modulations, soundscape environments, lo-fi programming tracks, and spatial sound physics.', color: 'text-pink-500 bg-pink-500/10 border-pink-500/20', accent: '#f472b6', themeColor: 'pink', pastelBg: 'bg-[#FFF1F2]/80 border-[#FFE4E6]' },
  gaming: { name: 'Gaming', emoji: '🎮', description: 'Unreal compiler logs, game mechanics, and speedruns.', longDescription: 'Reviewing rendering pipelines, collision checks, virtual machine designs, game engines, and mechanics theory.', color: 'text-indigo-500 bg-indigo-500/10 border-indigo-500/20', accent: '#818cf8', themeColor: 'indigo', pastelBg: 'bg-[#F5F3FF]/80 border-[#EDE9FE]' },
  travel: { name: 'Travel', emoji: '✈️', description: 'Hidden hiking routes, photography journals, and logs.', longDescription: 'Mapping out off-grid routes, travel journals, local community checkins, and geographic mapping resources.', color: 'text-cyan-500 bg-cyan-500/10 border-cyan-500/20', accent: '#22d3ee', themeColor: 'cyan', pastelBg: 'bg-[#F0FDFA]/80 border-[#CCFBF1]' },
  fitness: { name: 'Fitness', emoji: '💪', description: 'Body composition logs, strength splits, and diet tips.', longDescription: 'Configuring load progression metrics, cardiovascular outputs, recovery biofeedback logs, and nutritional balance guidelines.', color: 'text-red-500 bg-red-500/10 border-red-500/20', accent: '#f87171', themeColor: 'red', pastelBg: 'bg-[#FFF1F2]/80 border-[#FFE4E6]' },
  wellness: { name: 'Mental Wellness', emoji: '🧘', description: 'Breathing stimulations, meditation guides, and HRV stats.', longDescription: 'Harnessing diaphragmatic paced breathing, parasympathetic nervous stimulation, HRV tracking, and mental sanctuary routines.', color: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20', accent: '#10b981', themeColor: 'emerald', pastelBg: 'bg-[#F0FDF4]/80 border-[#DCFCE7]' }
};

const defaultCategory: CategoryDetails = {
  name: 'General Discovery',
  emoji: '🔍',
  description: 'Explore topics, posts, and communities.',
  longDescription: 'Browse the collective knowledge hub. Learn, expand your horizons, and connect with people sharing these general interests.',
  color: 'text-[#8B5CF6] bg-[#8B5CF6]/10 border-[#8B5CF6]/20',
  accent: '#8B5CF6',
  themeColor: 'purple',
  pastelBg: 'bg-slate-50 border-slate-100'
};

// Mock post items catalog mapped to category
interface PostItem {
  id: string;
  title: string;
  desc: string;
  author: string;
  date: string;
  likes: number;
  commentsCount: number;
  imageUrl: string;
}

const CATEGORY_POSTS: Record<string, PostItem[]> = {
  technology: [
    { id: 't1', title: 'TypeScript 6.0 ahead-of-time inference', desc: 'Detailed parsing of AST representations allowing compiler execution to perform strict checks faster.', author: 'Bogdan Nikitin', date: '2h ago', likes: 120, commentsCount: 12, imageUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=400&q=80' },
    { id: 't2', title: 'Rust compiler pipelines on edge environments', desc: 'Understanding ahead-of-time compiles in lightweight WASM targets inside mobile devices.', author: 'Systems Geek', date: 'Yesterday', likes: 84, commentsCount: 5, imageUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=400&q=80' }
  ],
  ai: [
    { id: 'a1', title: 'Zero-Knowledge parameters in neural networks', desc: 'How edge computing keeps AI queries isolated to protected runtime memories.', author: 'Dr. Evelyn Carter', date: '1h ago', likes: 320, commentsCount: 28, imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80' },
    { id: 'a2', title: 'Generative Agent loops and task scheduler pipelines', desc: 'Implementing queue managers that prevent conversational loops in autonomous agents.', author: 'Agent Dev', date: '3d ago', likes: 195, commentsCount: 14, imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=400&q=80' }
  ],
  science: [
    { id: 's1', title: 'Spectral analysis of the Helix Nebula layers', desc: 'Analyzing carbon monoxide and molecular hydrogen grids in stellar gas pockets.', author: 'Space Observer', date: '3h ago', likes: 450, commentsCount: 42, imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80' }
  ],
  wellness: [
    { id: 'w1', title: 'Vagus breathing checkins to buffer cortisol spikes', desc: 'Paced diaphragmatic inhalation setups that stimulate the vagal nerve system.', author: 'Zen Coach Ana', date: '4h ago', likes: 980, commentsCount: 110, imageUrl: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=400&q=80' }
  ]
};

// Generic fallback posts when category has no mapped posts
const genericPosts: PostItem[] = [
  { id: 'gp1', title: 'Collective Knowledge and Learning Loops', desc: 'How building customized notes and tracking mental sanity boosts platform engagement.', author: 'Growth Editor', date: '2d ago', likes: 45, commentsCount: 2, imageUrl: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=400&q=80' },
  { id: 'gp2', title: 'Tactile Interface designs in dark environments', desc: 'Minimizing eye strain by configuring harmonized violet and deep blue surface palettes.', author: 'Aesthetic Guild', date: '5d ago', likes: 78, commentsCount: 8, imageUrl: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=400&q=80' }
];

interface CategoryCreator {
  name: string;
  handle: string;
  avatar: string;
  role: string;
}

const CATEGORY_CREATORS: Record<string, CategoryCreator[]> = {
  technology: [
    { name: 'Bogdan Nikitin', handle: '@nikitinteam', avatar: 'B', role: 'TypeScript Architect' },
    { name: 'Lars Thorsen', handle: '@thorsen_codes', avatar: 'L', role: 'Micro-SaaS Specialist' }
  ],
  ai: [
    { name: 'Dr. Evelyn Carter', handle: '@evelyn_c', avatar: 'E', role: 'AI Safety Specialist' }
  ],
  wellness: [
    { name: 'Zen Coach Ana', handle: '@ana_mindful', avatar: 'A', role: 'Mindfulness Guide' }
  ]
};

const defaultCreators = [
  { name: 'Bogdan Nikitin', handle: '@nikitinteam', avatar: 'B', role: 'System Developer' },
  { name: 'Brittni Lando', handle: '@brittni', avatar: 'B', role: 'Creative Director' }
];

interface DynamicDiscussion {
  id: string;
  topic: string;
  user: string;
  replies: number;
}

const CATEGORY_DISCUSSIONS: Record<string, DynamicDiscussion[]> = {
  technology: [
    { id: 'td1', topic: 'Should we force strict typechecking in minor scripts?', user: '@l_codes', replies: 28 },
    { id: 'td2', topic: 'React 19 Server Actions vs standard REST endpoints', user: '@b_team', replies: 42 }
  ],
  ai: [
    { id: 'ad1', topic: 'Will edge LLMs replace API dependencies by 2027?', user: '@evelyn_c', replies: 84 },
    { id: 'ad2', topic: 'Best models for local sandbox tasks under 3B params', user: '@agent_x', replies: 19 }
  ]
};

const defaultDiscussions = [
  { id: 'gd1', topic: 'How to structure your personal growth workspace?', user: '@growth_guide', replies: 14 },
  { id: 'gd2', topic: 'Which mood adaptivity filters do you use most?', user: '@mewithme_user', replies: 9 }
];

interface LearningResource {
  title: string;
  author: string;
  type: string;
  progress: string;
}

const CATEGORY_RESOURCES: Record<string, LearningResource[]> = {
  technology: [
    { title: 'TypeScript Compile internals and AST mapping', author: 'TypeScript Foundation', type: 'Advanced Course', progress: '12 lectures' },
    { title: 'Rust compiler pipelines on edge environments', author: 'Systems Guild', type: 'Syllabus', progress: '4 chapters' }
  ],
  ai: [
    { title: 'Designing Conversational Agentic Pipelines', author: 'DeepMind Team', type: 'Interactive Notebook', progress: '6 tutorials' }
  ],
  wellness: [
    { title: 'Vagus breathing checkins to buffer cortisol spikes', author: 'Ana Wellness', type: 'Audio Meditations', progress: '5 sessions' }
  ]
};

const defaultResources = [
  { title: 'Introduction to Mood-Adaptive Platforms', author: 'Mewithme Guides', type: 'Interactive Course', progress: '4 segments' }
];

export default function CategoryDetailPage({ params }: { params: Promise<{ category: string }> }) {
  const { category: categorySlug } = use(params);
  const { mood } = useMoodStore();

  const details = CATEGORY_MAP[categorySlug] || defaultCategory;
  const posts = CATEGORY_POSTS[categorySlug] || genericPosts;
  const creators = CATEGORY_CREATORS[categorySlug] || defaultCreators;
  const discussions = CATEGORY_DISCUSSIONS[categorySlug] || defaultDiscussions;
  const resources = CATEGORY_RESOURCES[categorySlug] || defaultResources;

  const [isFollowed, setIsFollowed] = useState(false);
  const [discussionInputs, setDiscussionInputs] = useState('');
  const [localDiscussions, setLocalDiscussions] = useState<DynamicDiscussion[]>(discussions);
  const [likedPosts, setLikedPosts] = useState<Record<string, boolean>>({});
  const [savedPosts, setSavedPosts] = useState<Record<string, boolean>>({});

  const handleFollowCategory = () => {
    setIsFollowed(!isFollowed);
  };

  const handlePostLike = (id: string) => {
    setLikedPosts(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handlePostSave = (id: string) => {
    setSavedPosts(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleAddDiscussion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!discussionInputs.trim()) return;

    const newDisc: DynamicDiscussion = {
      id: Math.random().toString(36).substring(7),
      topic: discussionInputs.trim(),
      user: '@nikitinteam',
      replies: 0
    };

    setLocalDiscussions(prev => [newDisc, ...prev]);
    setDiscussionInputs('');
  };

  return (
    <div className="w-full flex flex-col gap-6 text-slate-800 pb-12">
      
      {/* 1. HEADER HERO */}
      <div className="bg-white border border-slate-100 p-6 rounded-3xl shadow-sm relative overflow-hidden flex flex-col gap-5">
        {/* Glow overlay colored by category accent */}
        <div 
          className="absolute -right-12 -top-12 w-36 h-36 rounded-full opacity-10 filter blur-xl pointer-events-none"
          style={{ backgroundColor: details.accent }}
        />

        <div className="flex items-center justify-between border-b border-slate-100 pb-4 relative z-10">
          <Link href="/discover" className="flex items-center gap-2 text-xs font-bold text-slate-450 hover:text-slate-700 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Discover Hub</span>
          </Link>

          <button
            onClick={handleFollowCategory}
            style={{ backgroundColor: isFollowed ? 'transparent' : 'black', borderColor: isFollowed ? details.accent : 'black' }}
            className={`text-xs font-extrabold px-4 py-2 rounded-xl flex items-center gap-2 border transition-all ${
              isFollowed 
                ? 'text-white' 
                : 'text-white shadow-sm hover:scale-[1.02]'
            }`}
          >
            {isFollowed ? <Check className="w-3.5 h-3.5" style={{ color: details.accent }} /> : <Plus className="w-3.5 h-3.5" />}
            <span style={{ color: isFollowed ? details.accent : '#ffffff' }}>
              {isFollowed ? 'Following Category' : 'Follow Category'}
            </span>
          </button>
        </div>

        <div className="relative z-10 flex gap-4 items-start">
          <span className="text-4xl p-2 bg-slate-50 border border-slate-100 rounded-2xl">
            {details.emoji}
          </span>
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 tracking-tight capitalize">{details.name} Center</h2>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed max-w-2xl font-semibold">{details.longDescription}</p>
          </div>
        </div>
      </div>

      {/* 2. CATEGORY LAYOUT GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LEFT COLUMN: FEATURED POSTS & DISCUSSIONS */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          
          {/* FEATURED POSTS */}
          <div className="bg-white border border-slate-100 p-6 rounded-3xl shadow-sm flex flex-col gap-5">
            <h3 className="font-extrabold text-slate-900 text-sm flex items-center gap-2 border-b border-slate-100 pb-3">
              <Sparkles className="w-4.5 h-4.5" style={{ color: details.accent }} />
              <span>Featured Posts in {details.name}</span>
            </h3>

            <div className="flex flex-col gap-5">
              {posts.map(post => {
                const isLiked = likedPosts[post.id];
                const isSaved = savedPosts[post.id];
                const totalLikes = post.likes + (isLiked ? 1 : 0);

                return (
                  <article key={post.id} className={`p-5 rounded-2xl border flex flex-col sm:flex-row gap-5 hover:shadow-md transition-all ${details.pastelBg}`}>
                    <div className="w-full sm:w-36 h-28 rounded-xl overflow-hidden border border-slate-100 bg-slate-100 flex-shrink-0 shadow-sm">
                      <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover" />
                    </div>

                    <div className="flex-1 flex flex-col justify-between gap-3">
                      <div>
                        <div className="flex items-center justify-between text-[10px] text-slate-450 font-bold mb-1">
                          <span>{post.author}</span>
                          <span>{post.date}</span>
                        </div>
                        <h4 className="font-extrabold text-sm text-slate-800 leading-snug">{post.title}</h4>
                        <p className="text-[11px] text-slate-500 mt-1.5 font-semibold leading-relaxed">{post.desc}</p>
                      </div>

                      <div className="flex items-center justify-between border-t border-slate-200/40 pt-3 mt-1">
                        <span className="text-[9px] font-bold text-slate-450 uppercase tracking-widest">Article Log</span>

                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => handlePostLike(post.id)}
                            className={`flex items-center gap-1 text-[10px] font-bold ${
                              isLiked ? 'text-rose-500' : 'text-slate-500'
                            }`}
                          >
                            <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-current' : ''}`} />
                            <span>{totalLikes}</span>
                          </button>
                          <button
                            onClick={() => handlePostSave(post.id)}
                            className={`text-slate-450 hover:text-slate-700 ${isSaved ? 'text-amber-500' : ''}`}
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

          {/* DISCUSSIONS FORUM */}
          <div className="bg-white border border-slate-100 p-6 rounded-3xl shadow-sm flex flex-col gap-5">
            <h3 className="font-extrabold text-slate-900 text-sm flex items-center gap-2 border-b border-slate-100 pb-3">
              <MessageCircle className="w-4.5 h-4.5" style={{ color: details.accent }} />
              <span>Trending Discussions</span>
            </h3>

            {/* Add discussion input */}
            <form onSubmit={handleAddDiscussion} className="flex gap-2">
              <input
                type="text"
                placeholder="Ask a question or share a thought in this category..."
                value={discussionInputs}
                onChange={(e) => setDiscussionInputs(e.target.value)}
                className="flex-1 bg-slate-50 border border-slate-150 rounded-xl px-4 py-2.5 text-xs text-slate-800 placeholder-slate-450 outline-none focus:border-slate-300 transition-colors font-semibold"
              />
              <button 
                type="submit"
                style={{ backgroundColor: 'black' }}
                className="text-white font-extrabold text-xs px-4 rounded-xl shadow-sm flex items-center justify-center hover:scale-[1.01] transition-transform"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>

            <div className="flex flex-col gap-3">
              {localDiscussions.map(disc => (
                <div key={disc.id} className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50/50 border border-slate-150 hover:bg-slate-50 transition-colors">
                  <div>
                    <h5 className="font-bold text-xs text-slate-800 leading-snug">{disc.topic}</h5>
                    <span className="text-[9px] text-slate-450 mt-1 block font-semibold">Started by {disc.user}</span>
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-slate-500 font-bold bg-white px-2.5 py-1 rounded-lg border border-slate-200">
                    <MessageCircle className="w-3 h-3" />
                    <span>{disc.replies} replies</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: CREATORS, RESOURCES, REELS */}
        <div className="flex flex-col gap-6">
          
          {/* LEARNING RESOURCES */}
          <div className="bg-white border border-slate-100 p-5 rounded-3xl shadow-sm flex flex-col gap-4">
            <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider border-b border-slate-100 pb-3">
              <BookOpen className="w-4.5 h-4.5" style={{ color: details.accent }} />
              <span>Learning Resources</span>
            </h3>

            <div className="flex flex-col gap-3">
              {resources.map(res => (
                <div key={res.title} className="p-3.5 rounded-2xl bg-slate-50/50 border border-slate-150 flex flex-col gap-2 shadow-inner">
                  <div className="flex justify-between items-start">
                    <span className="text-[9px] font-extrabold text-[#14B8A6] bg-[#14B8A6]/10 px-2 py-0.5 rounded-md uppercase">
                      {res.type}
                    </span>
                    <span className="text-[8.5px] text-slate-450 font-bold">{res.progress}</span>
                  </div>
                  <h4 className="font-bold text-xs text-slate-800 leading-tight">{res.title}</h4>
                  <span className="text-[9.5px] text-slate-400 block font-semibold">Source: {res.author}</span>
                </div>
              ))}
            </div>
          </div>

          {/* TOP CATEGORY CREATORS */}
          <div className="bg-white border border-slate-100 p-5 rounded-3xl shadow-sm flex flex-col gap-4">
            <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider border-b border-slate-100 pb-3">
              <Users className="w-4.5 h-4.5" style={{ color: details.accent }} />
              <span>Top Category Creators</span>
            </h3>

            <div className="flex flex-col gap-3">
              {creators.map(creator => {
                const [followed, setFollowed] = useState(false);
                return (
                  <div key={creator.handle} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50/50 border border-slate-150">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center font-bold text-white text-[10px] flex-shrink-0">
                        {creator.avatar}
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-bold text-xs text-slate-800 leading-tight truncate">{creator.name}</h4>
                        <p className="text-[9px] text-slate-455 truncate mt-0.5">{creator.role}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => setFollowed(!followed)}
                      className={`text-[8.5px] font-extrabold px-2.5 py-1.5 rounded-lg flex-shrink-0 transition-all ${
                        followed 
                          ? 'bg-slate-200 text-slate-700 border border-slate-350' 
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

          {/* POPULAR REELS */}
          <div className="bg-white border border-slate-100 p-5 rounded-3xl shadow-sm flex flex-col gap-4">
            <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider border-b border-slate-100 pb-3">
              <Video className="w-4.5 h-4.5" style={{ color: details.accent }} />
              <span>Popular {details.name} Reels</span>
            </h3>

            <div className="grid grid-cols-2 gap-3">
              {[
                { title: 'AST Parsers in 60s', views: '1.2k views', img: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=200&q=80' },
                { title: 'Designing Edge models', views: '4.5k views', img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=200&q=80' }
              ].map(reel => (
                <Link href="/reels" key={reel.title} className="relative aspect-[9/16] rounded-xl overflow-hidden border border-slate-200 group bg-slate-950 flex flex-col justify-end p-2.5">
                  <img src={reel.img} alt={reel.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-102 transition-transform duration-300 opacity-60" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
                  <div className="relative z-10">
                    <h5 className="font-bold text-[9px] text-white leading-tight line-clamp-2">{reel.title}</h5>
                    <span className="text-[7.5px] text-slate-400 block mt-0.5">{reel.views}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
