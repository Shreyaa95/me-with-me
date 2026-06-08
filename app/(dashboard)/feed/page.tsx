'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Heart, 
  MessageCircle, 
  Share2, 
  Bookmark, 
  Send, 
  Sparkles,
  Zap,
  BookOpen,
  Volume2,
  Clock,
  Compass,
  ChevronLeft,
  ChevronRight,
  Play,
  UserCheck,
  UserPlus,
  Users,
  Hash,
  ArrowRight,
  Smile,
  ShieldCheck,
  Loader2
} from 'lucide-react';
import ModeSwitcher from '@/features/mode-switcher/components/ModeSwitcher';
import { useMoodStore, MOOD_THEMES, MoodType } from '@/features/mood-detector/store';
import Image from 'next/image';
import StoryCarousel from '@/features/stories/components/StoryCarousel';
import { useRouter } from 'next/navigation';
import { 
  getRecommendedFeed, 
  getMoodPicks, 
  getTrendingInInterests, 
  getRecommendedCommunities, 
  AI_SUGGESTIONS_BY_MOOD,
  PostItem,
  Comment,
  UserState
} from '@/lib/recommendationEngine';

// Metadata dictionary for the Mood Summary Card
const MOOD_SUMMARY_DETAILS: Record<MoodType, { areas: string[]; communities: string[] }> = {
  focused: {
    areas: ['Software Architecture', 'Compiler Design', 'Strict TypeScript', 'Productivity Systems'],
    communities: ['TS Wizards Coding Lab', 'Productivity Hub', 'NextJS Developers']
  },
  motivated: {
    areas: ['Venture Pitching', 'Startup Bootstrapping', 'Actionable Goals', 'Daily Achievements'],
    communities: ['Innovators Nexus', 'Career Growth Guild']
  },
  curious: {
    areas: ['Deep Space Telemetry', 'Ancient Excavations', 'Astrophysics', 'Emerging Tech Trends'],
    communities: ['Galaxies & Cosmos', 'Curious Historians']
  },
  happy: {
    areas: ['Nature Trails', 'Cozy Cafe Hops', 'Creative Sketchbooks', 'Positive Energy Logs'],
    communities: ['Nature Explorers', 'Brew Crew Cafe']
  },
  relaxed: {
    areas: ['Acoustic Guitar Sets', 'Soft Ambient streams', 'Mindful Reading', 'Peaceful Rivers'],
    communities: ['Nature Ambient Sessions']
  },
  lonely: {
    areas: ['Virtual AI Journals', 'Warm Group chats', 'Positive Stories', 'Remote Check-ins'],
    communities: ['Supportive Connections', 'Check-in Circles']
  },
  stressed: {
    areas: ['Diaphragmatic Breathing', 'Vagus Stimulation', 'Zen Grounding', 'Mindful Meditation'],
    communities: ['Calm Breathing Circle', 'Grounding Streams']
  },
  relax: {
    areas: ['Acoustic Guitar Sets', 'Soft Ambient streams', 'Mindful Reading', 'Peaceful Rivers'],
    communities: ['Nature Ambient Sessions']
  },
  exploration: {
    areas: ['Deep Space Telemetry', 'Ancient Excavations', 'Astrophysics', 'Emerging Tech Trends'],
    communities: ['Galaxies & Cosmos', 'Curious Historians']
  },
  social: {
    areas: ['Community Events', 'Group Activities', 'Friend Check-ins', 'Social Mixers'],
    communities: ['Social Hub', 'Community Connect']
  }
};

export default function FeedPage() {
  const router = useRouter();
  const { mood, setMood, setAssistantOpen, addChatMessage } = useMoodStore();
  if (!mood) {
  return (
    <div className="p-8">
      Loading...
    </div>
  );
}
  const activeTheme =
  MOOD_THEMES?.[mood] ?? {
    accent: '#6366F1',
    description: 'Default mood theme'
  };

  // Feed State Toggles
  const [activeSection, setActiveSection] = useState<'recommended' | 'picks' | 'communities' | 'trending' | 'ai'>('recommended');
  const [transitionLoading, setTransitionLoading] = useState(false);

  // User details state (simulating a DB profile sync)
  const [userState, setUserState] = useState<UserState>({
    activeMood: mood,
    userInterests: ['#typescript', '#nextjs', '#mindfulness', '#spaceexploration', '#goodvibes'],
    likes: {},
    saves: {},
    joinedCommunities: ['TS Wizards Coding Lab', 'Calm Breathing Circle']
  });

  // Post Creator local text
  const [newPostText, setNewPostText] = useState('');
  const [postType, setPostType] = useState<'text' | 'image' | 'video' | 'carousel'>('text');
  const [mediaUrls, setMediaUrls] = useState('');

  // Local state to store user's newly created posts
  const [localPosts, setLocalPosts] = useState<PostItem[]>([]);

  // Comment local states
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});

  // Slide indices for carousel posts
  const [carouselIndices, setCarouselIndices] = useState<Record<string, number>>({});
  const [videoPlaying, setVideoPlaying] = useState<Record<string, boolean>>({});

  // Sync user state mood with store mood
  useEffect(() => {
    setUserState(prev => ({ ...prev, activeMood: mood }));
    
    // Trigger short transition animation for mood switching to simulate AI recalculation
    setTransitionLoading(true);
    const t = setTimeout(() => {
      setTransitionLoading(false);
    }, 450);
    return () => clearTimeout(t);
  }, [mood]);

  // Handle Post Actions
  const handleLike = (id: string) => {
    setUserState(prev => {
      const nextLikes = { ...prev.likes, [id]: !prev.likes[id] };
      return { ...prev, likes: nextLikes };
    });
  };

  const handleSave = (id: string) => {
    setUserState(prev => {
      const nextSaves = { ...prev.saves, [id]: !prev.saves[id] };
      return { ...prev, saves: nextSaves };
    });
  };

  const handleAddComment = (e: React.FormEvent, postId: string) => {
    e.preventDefault();
    const input = commentInputs[postId];
    if (!input || !input.trim()) return;

    const newComment: Comment = {
      id: Math.random().toString(36).substring(7),
      user: 'Bogdan Nikitin',
      text: input.trim(),
      time: 'Just now'
    };

    // Since we are referencing data locally, we can append it dynamically
    // In a production environment this maps to a mutations client
    // For demo, we just update the text in-place
    setCommentInputs(prev => ({ ...prev, [postId]: '' }));
  };

  const handleJoinCommunity = (cName: string) => {
    setUserState(prev => {
      const exists = prev.joinedCommunities.includes(cName);
      const nextComm = exists 
        ? prev.joinedCommunities.filter(c => c !== cName)
        : [...prev.joinedCommunities, cName];
      return { ...prev, joinedCommunities: nextComm };
    });
  };

  // Trigger Action on AI Banner
  const handleAIAction = (type: string) => {
    if (type === 'chat') {
      setAssistantOpen(true);
    } else if (type === 'breathing' || type === 'pomodoro') {
      router.push('/assistant');
    } else if (type === 'explore') {
      router.push('/discover');
    } else {
      // Toggles focus to creator box
      window.scrollTo({ top: 350, behavior: 'smooth' });
    }
  };

  // Get dynamic data based on scoring engine
  const recommendedFeed = getRecommendedFeed(userState);
  const moodPicks = getMoodPicks(mood);
  const trendingFeed = getTrendingInInterests(userState);
  const suggestedCommunities = getRecommendedCommunities(mood);
  const aiSuggestion = AI_SUGGESTIONS_BY_MOOD?.[mood] ?? {
  prompt: 'No suggestions available right now.',
  actionType: 'chat',
  actionText: 'Open Assistant'
};
  const summaryDetails = MOOD_SUMMARY_DETAILS?.[mood] ?? {
  areas: [],
  communities: []
};

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* 0. MODE SWITCHER */}
      <ModeSwitcher />

      {/* 1. STORIES CAROUSEL */}
      <StoryCarousel />

      {/* 2. MOOD SUMMARY CARD */}
      <div className="bg-white/70 border border-slate-200/50 backdrop-blur-md rounded-3xl p-6 shadow-sm flex flex-col md:flex-row justify-between gap-6 transition-all duration-300">
        <div className="flex-1 flex flex-col gap-2.5">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
            <Smile className="w-4 h-4 text-slate-500" />
            <span>Intelligent State Summary</span>
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 capitalize flex items-center gap-2">
              <span>Current Mood: {mood}</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-slate-900 text-white font-mono">
                Active
              </span>
            </h2>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">{activeTheme.description}</p>
          </div>
          <div className="flex flex-col gap-1.5 mt-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Suggested Focus Areas</span>
            <div className="flex gap-1.5 flex-wrap">
              {summaryDetails?.areas?.map(area => (
                <span key={area} className="text-[10px] font-bold bg-slate-100 text-slate-600 border border-slate-200 px-2.5 py-1 rounded-full">
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Recommended Communities inside summary card */}
        <div className="w-full md:w-80 border-t md:border-t-0 md:border-l border-slate-200/50 pt-5 md:pt-0 md:pl-6 flex flex-col gap-3">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Suggested communities</span>
          <div className="flex flex-col gap-2">
            {summaryDetails.communities.map(cName => {
              const isJoined = userState.joinedCommunities.includes(cName);
              return (
                <div key={cName} className="flex items-center justify-between bg-slate-50/50 p-2.5 rounded-xl border border-slate-100/50">
                  <span className="text-xs font-bold text-slate-800 truncate max-w-[130px]">{cName}</span>
                  <button 
                    onClick={() => handleJoinCommunity(cName)}
                    style={{ backgroundColor: isJoined ? '#64748B' : activeTheme.accent }}
                    className="text-[9px] font-extrabold text-white px-2.5 py-1.5 rounded-lg hover:scale-102 transition-transform"
                  >
                    {isJoined ? 'Joined' : 'Join'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3. PROACTIVE AI COMPANION BANNER */}
      <div className="bg-slate-900 text-white rounded-3xl p-5 border border-slate-800 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4 relative overflow-hidden">
        {/* Glowing light visual overlay */}
        <div 
          style={{ backgroundColor: activeTheme.accent }}
          className="absolute -right-10 -top-10 w-36 h-36 rounded-full opacity-20 filter blur-xl pointer-events-none"
        />

        <div className="flex gap-4 items-center relative z-10">
          <div className="w-10 h-10 rounded-2xl bg-indigo-500/10 border border-indigo-400/30 flex items-center justify-center text-indigo-400 flex-shrink-0 animate-pulse">
            <Sparkles className="w-5 h-5 text-indigo-400" />
          </div>
          <div>
            <h4 className="font-extrabold text-xs text-indigo-300 uppercase tracking-widest leading-none">Mewithme Companion Prompt</h4>
            <p className="text-xs text-slate-200 mt-1 leading-relaxed max-w-lg font-semibold">
  {aiSuggestion?.prompt ?? 'No suggestions available'}
</p>
          </div>
        </div>

        <button 
          onClick={() => handleAIAction(aiSuggestion?.actionType ?? 'chat')}
          style={{ backgroundColor: activeTheme.accent }}
          className="w-full sm:w-auto text-white font-extrabold text-xs px-5 py-3 rounded-2xl hover:scale-102 transition-transform shadow-md relative z-10 whitespace-nowrap"
        >
          {aiSuggestion?.actionText ?? 'Open Assistant'}
        </button>
      </div>

      {/* POST CREATOR BOX - styled exactly like the reference design */}
      <div className="bg-white border border-slate-100 rounded-3xl p-5 shadow-sm flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center font-bold text-slate-750 text-xs">
            B
          </div>
          <input
            type="text"
            placeholder="Share something..."
            value={newPostText}
            onChange={(e) => setNewPostText(e.target.value)}
            className="flex-1 text-sm bg-transparent outline-none placeholder-slate-400 font-semibold"
          />
        </div>
        <div className="flex items-center justify-between border-t border-slate-100 pt-3.5 mt-1">
          <div className="flex items-center gap-4 text-xs font-bold text-slate-500">
            <button className="flex items-center gap-1.5 hover:text-slate-800">
              <BookOpen className="w-4 h-4 text-slate-400" />
              <span>File</span>
            </button>
            <button className="flex items-center gap-1.5 hover:text-slate-800">
              <Compass className="w-4 h-4 text-slate-400" />
              <span>Image</span>
            </button>
            <button className="flex items-center gap-1.5 hover:text-slate-800">
              <Smile className="w-4 h-4 text-slate-400" />
              <span>Location</span>
            </button>
            <button className="flex items-center gap-1.5 hover:text-slate-800">
              <Users className="w-4 h-4 text-slate-400" />
              <span>Public</span>
            </button>
          </div>
          <button 
            onClick={() => {
              if (!newPostText.trim()) return;
              const newPost: PostItem = {
                id: Math.random().toString(36).substring(7),
                type: 'text',
                author: {
                  name: 'Bogdan Nikitin',
                  username: '@nikitinteam',
                  avatar: '/images/logo.png', // Fallback local image
                },
                content: newPostText.trim(),
                likes: 0,
                comments: [],
                shares: 0,
                mood: mood,
                tags: ['#general'],
                time: 'Just now'
              };
              setLocalPosts(prev => [newPost, ...prev]);
              setNewPostText('');
            }}
            className="bg-black text-white rounded-full text-xs font-extrabold px-5 py-2 hover:bg-slate-800 transition-colors shadow-sm"
          >
            Send
          </button>
        </div>
      </div>

      {/* 4. FEED SWITCHER SECTIONS (TAB SYSTEM) */}
      <div className="bg-white/70 backdrop-blur-md rounded-2xl border border-slate-200/50 p-3 shadow-sm flex items-center gap-1.5 overflow-x-auto scrollbar-none">
        {[
          { id: 'recommended', label: 'Recommended For You', icon: Sparkles },
          { id: 'picks', label: 'Mood Picks', icon: Smile },
          { id: 'communities', label: 'Communities List', icon: Users },
          { id: 'trending', label: 'Your Interests', icon: Hash },
          { id: 'ai', label: 'AI Actions', icon: Zap }
        ].map(section => {
          const Icon = section.icon;
          const isSelected = activeSection === section.id;
          return (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex-shrink-0 border ${
                isSelected 
                  ? 'bg-slate-900 border-slate-900 text-white shadow-sm' 
                  : 'bg-white/50 border-slate-100 hover:border-slate-300 text-slate-500 hover:text-slate-800'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{section.label}</span>
            </button>
          );
        })}
      </div>

      {/* 5. FEED TIMELINE & GRID CONTENT */}
      <div className="relative min-h-[300px]">
        <AnimatePresence mode="wait">
          {transitionLoading ? (
            /* recalculating loader spinner */
            <motion.div 
              key="loader"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center py-20 text-slate-400 gap-3 bg-white/20 backdrop-blur-sm z-30 rounded-3xl"
            >
              <Loader2 className="w-10 h-10 animate-spin text-slate-600" />
              <span className="text-xs font-bold text-slate-600 uppercase tracking-widest animate-pulse">Recalculating Feed Engine...</span>
            </motion.div>
          ) : null}

          {/* Tab content rendering switch */}
          {activeSection === 'recommended' && (
            <motion.div
              key="rec-section"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex flex-col gap-6"
            >
              {[...localPosts, ...recommendedFeed].map(post => (
                <PostCard 
                  key={post.id} 
                  post={post} 
                  userState={userState} 
                  onLike={handleLike} 
                  onSave={handleSave} 
                  onComment={handleAddComment} 
                />
              ))}
            </motion.div>
          )}

          {activeSection === 'picks' && (
            <motion.div
              key="pick-section"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex flex-col gap-6"
            >
              {[...localPosts, ...moodPicks].map(post => (
                <PostCard 
                  key={post.id} 
                  post={post} 
                  userState={userState} 
                  onLike={handleLike} 
                  onSave={handleSave} 
                  onComment={handleAddComment} 
                />
              ))}
            </motion.div>
          )}

          {activeSection === 'trending' && (
            <motion.div
              key="trend-section"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex flex-col gap-6"
            >
              {[...localPosts, ...trendingFeed].map(post => (
                <PostCard 
                  key={post.id} 
                  post={post} 
                  userState={userState} 
                  onLike={handleLike} 
                  onSave={handleSave} 
                  onComment={handleAddComment} 
                />
              ))}
            </motion.div>
          )}

          {activeSection === 'communities' && (
            <motion.div
              key="comm-section"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {suggestedCommunities.map(comm => {
                const isJoined = userState.joinedCommunities.includes(comm.name);
                const commTheme = MOOD_THEMES[comm.mood];
                return (
                  <div key={comm.id} className="bg-white/70 backdrop-blur-md rounded-3xl border border-slate-200/50 p-5 shadow-sm flex flex-col justify-between gap-4">
                    <div className="flex gap-4.5 items-start">
                      <span className="text-3xl p-2.5 rounded-2xl bg-slate-50 border border-slate-100 flex-shrink-0">
                        {comm.icon}
                      </span>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-extrabold text-sm text-slate-800">{comm.name}</h4>
                          {comm.mood === mood && (
                            <span 
                              style={{ backgroundColor: commTheme.accent }}
                              className="text-[9px] font-extrabold text-white px-2 py-0.5 rounded uppercase leading-none"
                            >
                              match
                            </span>
                          )}
                        </div>
                        <p className="text-[10px] text-slate-400 font-semibold mt-0.5">{comm.members.toLocaleString()} members • {comm.activeUsers} active</p>
                        <p className="text-xs text-slate-500 leading-relaxed mt-2 font-medium">{comm.description}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-slate-100/60 pt-3">
                      <span className="text-[9px] font-bold text-slate-400 capitalize">Affinity: {comm.mood} stream</span>
                      <button
                        onClick={() => handleJoinCommunity(comm.name)}
                        style={{ backgroundColor: isJoined ? '#64748B' : activeTheme.accent }}
                        className="text-white font-extrabold text-[10px] px-4 py-2 rounded-xl transition-all shadow-sm hover:scale-[1.02]"
                      >
                        {isJoined ? 'Leave Community' : 'Join Community'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          )}

          {activeSection === 'ai' && (
            <motion.div
              key="ai-section"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {/* Daily check-in card */}
              <div className="bg-white/70 backdrop-blur-md rounded-3xl border border-slate-200/50 p-5 shadow-sm flex flex-col justify-between gap-4">
                <div className="flex gap-4 items-start">
                  <div 
                    style={{ backgroundColor: `${activeTheme.accent}15`, color: activeTheme.accent, borderColor: `${activeTheme.accent}30` }}
                    className="w-10 h-10 rounded-2xl border flex items-center justify-center flex-shrink-0 animate-pulse"
                  >
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm text-slate-800">AI Wellness Companion Logs</h4>
                    <p className="text-xs text-slate-500 mt-1.5 leading-relaxed font-medium">
                      Companion maintains a context map of your last week. Tap to trigger a voice checks or configure companion memory logs.
                    </p>
                  </div>
                </div>
                <button 
                  onClick={() => handleAIAction('chat')}
                  style={{ backgroundColor: activeTheme.accent }}
                  className="w-full text-white font-extrabold text-[10px] py-2.5 rounded-xl hover:scale-102 transition-transform shadow-sm"
                >
                  Configure AI Memory Vault
                </button>
              </div>

              {/* Cognitive widgets helper */}
              <div className="bg-white/70 backdrop-blur-md rounded-3xl border border-slate-200/50 p-5 shadow-sm flex flex-col justify-between gap-4">
                <div className="flex gap-4 items-start">
                  <div 
                    style={{ backgroundColor: `${activeTheme.accent}15`, color: activeTheme.accent, borderColor: `${activeTheme.accent}30` }}
                    className="w-10 h-10 rounded-2xl border flex items-center justify-center flex-shrink-0"
                  >
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm text-slate-800">Cognitive Focus & Mind Logs</h4>
                    <p className="text-xs text-slate-500 mt-1.5 leading-relaxed font-medium">
                      Depending on your mental state, utilize the Focus Pomodoro timers or diaphragmatic breathing coach sync.
                    </p>
                  </div>
                </div>
                <button 
                  onClick={() => handleAIAction('breathing')}
                  style={{ backgroundColor: activeTheme.accent }}
                  className="w-full text-white font-extrabold text-[10px] py-2.5 rounded-xl hover:scale-102 transition-transform shadow-sm"
                >
                  Open Dashboard Widgets
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// 6. INTERNAL CARD COMPONENT (Renders recommendations cleanly)
function PostCard({ 
  post, 
  userState, 
  onLike, 
  onSave, 
  onComment 
}: { 
  post: PostItem; 
  userState: UserState; 
  onLike: (id: string) => void; 
  onSave: (id: string) => void; 
  onComment: (e: React.FormEvent, id: string) => void;
}) {
  const isLiked = userState.likes[post.id];
  const isSaved = userState.saves[post.id];
  const totalLikes = post.likes + (isLiked ? 1 : 0);

  const [localComments, setLocalComments] = useState<Comment[]>(post.comments);
  const [commentText, setCommentText] = useState('');

  const submitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    const newComm: Comment = {
      id: Math.random().toString(36).substring(7),
      user: 'Bogdan Nikitin',
      text: commentText.trim(),
      time: 'Just now'
    };
    
    setLocalComments(prev => [...prev, newComm]);
    setCommentText('');
    onComment(e, post.id);
  };

  const getCardPastelBg = () => {
    if (post.tags.includes('#typescript') || post.tags.includes('#nextjs') || post.tags.includes('#coding')) {
      return 'bg-[#F0F9FF]/80 border-[#E0F2FE]'; // Soft sky blue
    }
    if (post.tags.includes('#mindfulness') || post.tags.includes('#breathing') || post.tags.includes('#wellness')) {
      return 'bg-[#F0FDF4]/80 border-[#DCFCE7]'; // Soft green/emerald
    }
    if (post.tags.includes('#spaceexploration') || post.tags.includes('#astrophysics') || post.tags.includes('#science')) {
      return 'bg-[#FAF5FF]/85 border-[#F3E8FF]'; // Soft purple/violet
    }
    if (post.tags.includes('#music') || post.tags.includes('#ambient')) {
      return 'bg-[#F0FDFA]/80 border-[#CCFBF1]'; // Soft teal
    }
    if (post.tags.includes('#goodvibes') || post.tags.includes('#creative')) {
      return 'bg-[#FFF1F2]/85 border-[#FFE4E6]'; // Soft pink
    }
    return 'bg-[#FEFCE8]/80 border-[#FEF08A]'; // Soft yellow (default/fallback like reference image)
  };

  return (
    <article className={`rounded-3xl p-6 shadow-sm flex flex-col gap-4 hover:shadow-md transition-all border relative ${getCardPastelBg()}`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative w-10 h-10 rounded-full overflow-hidden border border-slate-100 bg-slate-200">
            <Image
              src={post.author.avatar}
              alt={post.author.name}
              fill
              sizes="40px"
              className="object-cover mix-blend-multiply"
            />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h4 className="font-bold text-slate-900 text-sm leading-tight">{post.author.name}</h4>
              {post.communityName && (
                <span className="text-[10px] text-slate-400 font-semibold">• {post.communityName}</span>
              )}
            </div>
            <span className="text-slate-400 text-xs font-semibold">{post.author.username}</span>
          </div>
        </div>
        <div className="flex items-center gap-2 text-slate-400 text-xs font-medium">
          <Clock className="w-3.5 h-3.5" />
          <span>{post.time}</span>
        </div>
      </div>

      {/* Content */}
      <div className="text-slate-800 text-sm leading-relaxed whitespace-pre-line font-medium">
        {post.content}
      </div>

      {/* Media covers */}
      {post.type === 'image' && post.media && post.media[0] && (
        <div className="relative h-72 rounded-2xl overflow-hidden border border-slate-100 shadow-inner">
          <img
            src={post.media[0]}
            alt="Post Image"
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {post.type === 'carousel' && post.media && post.media.length > 0 && (
        <div className="relative h-72 rounded-2xl overflow-hidden border border-slate-100 bg-slate-100 flex items-center justify-center">
          <img
            src={post.media[0]}
            alt="Carousel Cover"
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/25 backdrop-blur-sm px-2.5 py-1.5 rounded-full text-[10px] text-white font-bold tracking-wider">
            + {post.media.length - 1} more photos
          </div>
        </div>
      )}

      {post.type === 'video' && post.media && post.media[0] && (
        <div className="relative h-72 rounded-2xl overflow-hidden border border-slate-100 bg-slate-950 flex items-center justify-center">
          <video
            src={post.media[0]}
            loop
            playsInline
            controls
            className="w-full h-full object-cover cursor-pointer"
          />
        </div>
      )}

      {/* Tag pills */}
      <div className="flex gap-1.5 flex-wrap">
        {post.tags.map(t => (
          <span key={t} className="text-xs font-bold text-slate-500/80 hover:text-slate-800 cursor-pointer">
            {t}
          </span>
        ))}
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between border-t border-slate-100 pt-4 mt-1 relative">
        <div className="flex items-center gap-6">
          <button
            onClick={() => onLike(post.id)}
            className={`flex items-center gap-2 text-xs font-extrabold transition-colors ${
              isLiked ? 'text-rose-500' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Heart className={`w-4.5 h-4.5 ${isLiked ? 'fill-current' : ''}`} />
            <span>{totalLikes}</span>
          </button>
          <button className="flex items-center gap-2 text-xs font-extrabold text-slate-500 hover:text-slate-800 transition-colors">
            <MessageCircle className="w-4.5 h-4.5" />
            <span>{localComments.length}</span>
          </button>
          <button className="flex items-center gap-2 text-xs font-extrabold text-slate-500 hover:text-slate-800 transition-colors">
            <Share2 className="w-4.5 h-4.5" />
            <span>{post.shares}</span>
          </button>
        </div>

        {/* Floating Woow Reaction Pill (from reference design) */}
        <div className="absolute -top-7 right-0 flex items-center gap-1.5 bg-[#FFF1F2] border border-[#FFE4E6] px-3 py-1 rounded-full shadow-sm cursor-pointer hover:scale-105 transition-transform">
          <span className="text-[10px]">🔥 😂 😮 ❤️</span>
          <span className="text-[9.5px] font-extrabold text-[#FF8B94] uppercase tracking-wide">Woow!!</span>
        </div>

        <button 
          onClick={() => onSave(post.id)}
          className={`transition-colors ${isSaved ? 'text-amber-500' : 'text-slate-500 hover:text-slate-800'}`}
        >
          <Bookmark className={`w-4.5 h-4.5 ${isSaved ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Comments lists */}
      {localComments.length > 0 && (
        <div className="bg-slate-50/50 border border-slate-100 rounded-2xl p-4 flex flex-col gap-2.5 mt-1.5">
          {localComments.map(c => (
            <div key={c.id} className="text-xs flex flex-col gap-0.5">
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-850">{c.user}</span>
                <span className="text-slate-400 text-[9px]">{c.time}</span>
              </div>
              <p className="text-slate-600 leading-normal font-semibold">{c.text}</p>
            </div>
          ))}
        </div>
      )}

      {/* Comment Form */}
      <form 
        onSubmit={submitComment}
        className="flex items-center gap-2 border-t border-slate-100 pt-3"
      >
        <input
          type="text"
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
          placeholder="Add a comment..."
          className="flex-1 text-xs bg-slate-50 border-none outline-none rounded-xl px-3 py-2.5"
        />
        <button
          type="submit"
          className="text-xs font-extrabold text-slate-700 hover:text-slate-950 px-2"
        >
          Post
        </button>
      </form>
    </article>
  );
}