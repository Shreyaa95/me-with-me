'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BarChart3, 
  TrendingUp, 
  Brain, 
  Cpu, 
  Calendar, 
  BookOpen, 
  Flame, 
  Users, 
  MessageCircle, 
  PenTool, 
  Award,
  Zap,
  ChevronRight,
  Sparkles,
  ArrowUpRight
} from 'lucide-react';
import { useMoodStore, MoodType } from '@/features/mood-detector/store';

type Timeframe = '7d' | '30d' | '90d';

interface AnalyticsData {
  moodDistribution: { moodName: string; pct: number; color: string; emoji: string }[];
  behaviorDistribution: { category: string; pct: number; color: string }[];
  interestsList: { tag: string; score: number; trend: string }[];
  personalInsights: string[];
  metrics: { streak: number; communities: number; posts: number; comments: number };
  badges: { title: string; desc: string; icon: string; rarity: string }[];
}

const ANALYTICS_BY_TIMEFRAME: Record<Timeframe, AnalyticsData> = {
  '7d': {
    moodDistribution: [
      { moodName: 'Focused', pct: 42, color: 'bg-indigo-500', emoji: '💻' },
      { moodName: 'Happy', pct: 28, color: 'bg-rose-400', emoji: '😊' },
      { moodName: 'Curious', pct: 20, color: 'bg-purple-500', emoji: '🚀' },
      { moodName: 'Stressed', pct: 10, color: 'bg-emerald-500', emoji: '🍃' }
    ],
    behaviorDistribution: [
      { category: 'Learning Content', pct: 45, color: 'bg-indigo-500' },
      { category: 'Entertainment / Reels', pct: 25, color: 'bg-rose-400' },
      { category: 'Communities', pct: 20, color: 'bg-purple-500' },
      { category: 'AI Assistant Companion', pct: 10, color: 'bg-emerald-500' }
    ],
    interestsList: [
      { tag: '#typescript', score: 85, trend: '+18% this week' },
      { tag: '#webdevelopment', score: 78, trend: '+12% this week' },
      { tag: '#spaceexploration', score: 62, trend: '+5% this week' },
      { tag: '#mindfulness', score: 54, trend: 'stable' },
      { tag: '#ai', score: 92, trend: '+24% this week' }
    ],
    personalInsights: [
      "You were exceptionally productive this week, peaking in Focus mode on Monday.",
      "You interacted heavily with Next.js 16 and Rust compiler coding content.",
      "Your interest in AI development and Web Architecture grew by 18% overall.",
      "You engaged 15% less with entertainment reels and more with educational streams."
    ],
    metrics: { streak: 12, communities: 8, posts: 24, comments: 145 },
    badges: [
      { title: 'Cognitive Wizard', desc: 'Maintained a 5-day Focus streak', icon: '⚡', rarity: 'Legendary' },
      { title: 'Zen Master', desc: 'Completed 10 breathing exercises', icon: '🧘', rarity: 'Rare' },
      { title: 'Bootstrapper', desc: 'Shared startup launch milestone', icon: '🔥', rarity: 'Epic' }
    ]
  },
  '30d': {
    moodDistribution: [
      { moodName: 'Focused', pct: 35, color: 'bg-indigo-500', emoji: '💻' },
      { moodName: 'Happy', pct: 30, color: 'bg-rose-400', emoji: '😊' },
      { moodName: 'Curious', pct: 15, color: 'bg-purple-500', emoji: '🚀' },
      { moodName: 'Relaxed', pct: 10, color: 'bg-teal-500', emoji: '🧘' },
      { moodName: 'Stressed', pct: 6, color: 'bg-emerald-500', emoji: '🍃' },
      { moodName: 'Lonely', pct: 4, color: 'bg-indigo-450', emoji: '🫂' }
    ],
    behaviorDistribution: [
      { category: 'Learning Content', pct: 40, color: 'bg-indigo-500' },
      { category: 'Entertainment / Reels', pct: 30, color: 'bg-rose-400' },
      { category: 'Communities', pct: 18, color: 'bg-purple-500' },
      { category: 'AI Assistant Companion', pct: 12, color: 'bg-emerald-500' }
    ],
    interestsList: [
      { tag: '#typescript', score: 90, trend: '+42% this month' },
      { tag: '#webdevelopment', score: 82, trend: '+28% this month' },
      { tag: '#spaceexploration', score: 55, trend: '+12% this month' },
      { tag: '#mindfulness', score: 68, trend: '+15% this month' },
      { tag: '#ai', score: 95, trend: '+52% this month' }
    ],
    personalInsights: [
      "Consistent growth in technical categories over the past 30 days.",
      "Mindfulness checks helped buffer stressed peaks during final bundle optimization tasks.",
      "Engagement with communities increased by 25% following group audio lounge check-ins.",
      "Highly balanced distribution between focused work and relaxing soundscapes."
    ],
    metrics: { streak: 28, communities: 12, posts: 84, comments: 412 },
    badges: [
      { title: 'Cognitive Wizard', desc: 'Maintained a 5-day Focus streak', icon: '⚡', rarity: 'Legendary' },
      { title: 'Zen Master', desc: 'Completed 10 breathing exercises', icon: '🧘', rarity: 'Rare' },
      { title: 'Bootstrapper', desc: 'Shared startup launch milestone', icon: '🔥', rarity: 'Epic' },
      { title: 'Community Pillar', desc: 'Joined 10 separate forums', icon: '🏛️', rarity: 'Rare' }
    ]
  },
  '90d': {
    moodDistribution: [
      { moodName: 'Focused', pct: 38, color: 'bg-indigo-500', emoji: '💻' },
      { moodName: 'Happy', pct: 25, color: 'bg-rose-400', emoji: '😊' },
      { moodName: 'Curious', pct: 18, color: 'bg-purple-500', emoji: '🚀' },
      { moodName: 'Relaxed', pct: 12, color: 'bg-teal-500', emoji: '🧘' },
      { moodName: 'Stressed', pct: 4, color: 'bg-emerald-500', emoji: '🍃' },
      { moodName: 'Lonely', pct: 3, color: 'bg-indigo-450', emoji: '🫂' }
    ],
    behaviorDistribution: [
      { category: 'Learning Content', pct: 48, color: 'bg-indigo-500' },
      { category: 'Entertainment / Reels', pct: 22, color: 'bg-rose-400' },
      { category: 'Communities', pct: 20, color: 'bg-purple-500' },
      { category: 'AI Assistant Companion', pct: 10, color: 'bg-emerald-500' }
    ],
    interestsList: [
      { tag: '#typescript', score: 94, trend: '+80% this quarter' },
      { tag: '#webdevelopment', score: 85, trend: '+64% this quarter' },
      { tag: '#spaceexploration', score: 70, trend: '+35% this quarter' },
      { tag: '#mindfulness', score: 62, trend: '+18% this quarter' },
      { tag: '#ai', score: 98, trend: '+95% this quarter' }
    ],
    personalInsights: [
      "You built a solid foundation in TS and Next.js compiler design over the quarter.",
      "Self-awareness dashboards indicated a 40% decrease in stressed periods relative to last quarter.",
      "The memory sanctuary vault was utilized weekly, locking in 42 personal notes.",
      "Learning streaks averaged 14 days, demonstrating high commitment to educational content."
    ],
    metrics: { streak: 72, communities: 15, posts: 210, comments: 1104 },
    badges: [
      { title: 'Cognitive Wizard', desc: 'Maintained a 5-day Focus streak', icon: '⚡', rarity: 'Legendary' },
      { title: 'Zen Master', desc: 'Completed 10 breathing exercises', icon: '🧘', rarity: 'Rare' },
      { title: 'Bootstrapper', desc: 'Shared startup launch milestone', icon: '🔥', rarity: 'Epic' },
      { title: 'Community Pillar', desc: 'Joined 10 separate forums', icon: '🏛️', rarity: 'Rare' },
      { title: 'Archivist', desc: 'Saved 30 entries in Memory Vault', icon: '🔒', rarity: 'Epic' }
    ]
  }
};

export default function AIInsightsDashboard() {
  const { mood } = useMoodStore();
  const [timeframe, setTimeframe] = useState<Timeframe>('7d');

  const currentData = ANALYTICS_BY_TIMEFRAME[timeframe];

  return (
    <div className="w-full flex flex-col gap-6 text-slate-100 min-h-screen pb-12 rounded-3xl overflow-hidden p-2 md:p-6" style={{ backgroundColor: '#0B1020' }}>
      {/* 1. HERO HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center p-6 rounded-3xl border border-white/5 bg-[#151B2F] shadow-lg gap-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#8B5CF6]/10 border border-[#8B5CF6]/30 flex items-center justify-center text-[#8B5CF6] shadow-sm">
            <BarChart3 className="w-5.5 h-5.5 animate-pulse" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-white tracking-tight flex items-center gap-2">
              <span>AI Self-Awareness Insights</span>
              <span className="text-[10px] font-extrabold bg-[#14B8A6]/20 text-[#14B8A6] border border-[#14B8A6]/30 px-2 py-0.5 rounded-full uppercase">
                Active core
              </span>
            </h2>
            <p className="text-xs text-slate-400 mt-1 leading-normal">Self-reflection analytics, interest graphs, and personalized growth engines.</p>
          </div>
        </div>

        {/* Timeframe selector chips */}
        <div className="flex bg-[#1D2440] p-1.5 rounded-2xl border border-white/5 gap-1 self-end md:self-auto">
          {[
            { id: '7d', label: 'Last 7 Days' },
            { id: '30d', label: '30 Days' },
            { id: '90d', label: '90 Days' }
          ].map(opt => (
            <button
              key={opt.id}
              onClick={() => setTimeframe(opt.id as Timeframe)}
              className={`text-xs font-bold px-4 py-2.5 rounded-xl transition-all ${
                timeframe === opt.id 
                  ? 'bg-[#8B5CF6] text-white shadow-md' 
                  : 'text-slate-450 hover:text-white'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* 2. DYNAMIC GROWTH & LEARNING METRICS STATS BAR */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Learning Streak', val: `${currentData.metrics.streak} Days`, desc: 'Continuous study activities', icon: Flame, color: 'text-amber-500 border-amber-500/10 bg-amber-500/5' },
          { label: 'Communities Joined', val: `${currentData.metrics.communities}`, desc: 'Active forums joined', icon: Users, color: 'text-[#8B5CF6] border-[#8B5CF6]/10 bg-[#8B5CF6]/5' },
          { label: 'Posts Shared', val: `${currentData.metrics.posts}`, desc: 'Content updates shared', icon: PenTool, color: 'text-[#14B8A6] border-[#14B8A6]/10 bg-[#14B8A6]/5' },
          { label: 'Comments Made', val: `${currentData.metrics.comments}`, desc: 'Contributions made in threads', icon: MessageCircle, color: 'text-rose-500 border-rose-500/10 bg-rose-500/5' }
        ].map(stat => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-[#151B2F] border border-white/5 p-5 rounded-3xl flex flex-col justify-between gap-4 shadow-md">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-450 uppercase tracking-widest">{stat.label}</span>
                <div className={`p-2 rounded-xl border ${stat.color.split(' ')[1]} ${stat.color.split(' ')[2]}`}>
                  <Icon className={`w-4.5 h-4.5 ${stat.color.split(' ')[0]}`} />
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-extrabold text-white tracking-tight leading-none">{stat.val}</h3>
                <p className="text-[10px] text-slate-450 mt-1 font-semibold">{stat.desc}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT TWO COLUMNS */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          
          {/* Mood Distribution Graph */}
          <div className="bg-[#151B2F] border border-white/5 p-6 rounded-3xl shadow-lg flex flex-col gap-5">
            <h3 className="font-bold text-white text-sm flex items-center gap-2 border-b border-white/5 pb-3">
              <Brain className="w-4.5 h-4.5 text-[#14B8A6]" />
              <span>Weekly Mood Analytics Breakdown</span>
            </h3>

            <div className="flex flex-col gap-4">
              <AnimatePresence mode="popLayout">
                {currentData.moodDistribution.map(item => (
                  <motion.div 
                    key={item.moodName}
                    layout
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex flex-col gap-1.5"
                  >
                    <div className="flex justify-between text-xs font-bold text-slate-300">
                      <span className="flex items-center gap-2">
                        <span>{item.emoji}</span>
                        <span>{item.moodName} Stream</span>
                      </span>
                      <span>{item.pct}%</span>
                    </div>
                    <div className="w-full h-2.5 bg-[#1D2440] rounded-full overflow-hidden border border-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${item.pct}%` }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                        className={`h-full ${item.color} rounded-full shadow-inner`}
                      />
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Behavior Analysis Graph */}
          <div className="bg-[#151B2F] border border-white/5 p-6 rounded-3xl shadow-lg flex flex-col gap-5">
            <h3 className="font-bold text-white text-sm flex items-center gap-2 border-b border-white/5 pb-3">
              <Cpu className="w-4.5 h-4.5 text-[#8B5CF6]" />
              <span>Time-Spent Behavior Analysis</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {currentData.behaviorDistribution.map(item => (
                <div key={item.category} className="bg-[#1D2440]/60 p-4 rounded-2xl border border-white/5 flex flex-col justify-between gap-3 shadow-inner">
                  <div className="flex justify-between items-start gap-4">
                    <span className="text-xs font-bold text-slate-350 leading-snug">{item.category}</span>
                    <span className={`text-base font-extrabold leading-none ${item.color.replace('bg-', 'text-')}`}>
                      {item.pct}%
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-[#0B1020] rounded-full overflow-hidden">
                    <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT ONE COLUMN: PERSONALIZED AI INSIGHTS & INTEREST PILLS */}
        <div className="flex flex-col gap-6">
          
          {/* AI Growth Insights summaries */}
          <div className="bg-[#151B2F] border border-[#8B5CF6]/10 p-5 rounded-3xl shadow-lg flex flex-col gap-4 relative overflow-hidden">
            {/* Subtle glow circle */}
            <div className="absolute -right-8 -top-8 w-24 h-24 rounded-full bg-[#8B5CF6]/15 filter blur-lg pointer-events-none" />

            <h3 className="font-bold text-white text-sm flex items-center gap-2 border-b border-white/5 pb-3 relative z-10">
              <Sparkles className="w-4.5 h-4.5 text-[#8B5CF6]" />
              <span>Personalized AI Insights</span>
            </h3>

            <div className="flex flex-col gap-3 relative z-10">
              {currentData.personalInsights.map((ins, idx) => (
                <div key={idx} className="flex gap-2.5 items-start bg-[#1D2440]/40 p-3 rounded-xl border border-white/5 hover:border-[#8B5CF6]/30 transition-colors">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#14B8A6] mt-1.5 flex-shrink-0" />
                  <p className="text-xs text-slate-300 leading-relaxed font-semibold">{ins}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Interest Analytics Pills */}
          <div className="bg-[#151B2F] border border-white/5 p-5 rounded-3xl shadow-lg flex flex-col gap-4">
            <h3 className="font-bold text-white text-sm flex items-center gap-2 border-b border-white/5 pb-3">
              <TrendingUp className="w-4.5 h-4.5 text-slate-450" />
              <span>Most Active Interests</span>
            </h3>

            <div className="flex flex-col gap-3">
              {currentData.interestsList.map(item => (
                <div key={item.tag} className="flex items-center justify-between p-2.5 rounded-2xl bg-[#1D2440]/40 border border-white/5 hover:bg-[#1D2440]/60 transition-colors">
                  <div className="flex items-center gap-2">
                    <span className="w-7 h-7 rounded-xl bg-slate-800 flex items-center justify-center text-slate-400 font-extrabold text-xs">
                      #
                    </span>
                    <span className="text-xs font-bold text-white">{item.tag.substring(1)}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-bold text-[#14B8A6] block leading-tight">{item.trend}</span>
                    <span className="text-[9px] text-slate-400 font-semibold leading-tight">Score: {item.score}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Scalability Future Badges */}
          <div className="bg-[#151B2F] border border-white/5 p-5 rounded-3xl shadow-lg flex flex-col gap-4">
            <h3 className="font-bold text-white text-sm flex items-center gap-2 border-b border-white/5 pb-3">
              <Award className="w-4.5 h-4.5 text-amber-500" />
              <span>Earned Growth Badges</span>
            </h3>

            <div className="flex flex-col gap-3">
              {currentData.badges.map(badge => (
                <div key={badge.title} className="flex items-center justify-between p-3 rounded-2xl bg-[#1D2440]/40 border border-white/5 shadow-inner">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{badge.icon}</span>
                    <div>
                      <h4 className="font-bold text-xs text-white leading-tight">{badge.title}</h4>
                      <p className="text-[9px] text-slate-450 mt-0.5 font-medium">{badge.desc}</p>
                    </div>
                  </div>
                  <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded uppercase ${
                    badge.rarity === 'Legendary' 
                      ? 'bg-amber-500/10 text-amber-500' 
                      : badge.rarity === 'Epic' 
                        ? 'bg-indigo-500/10 text-indigo-400' 
                        : 'bg-[#14B8A6]/10 text-[#14B8A6]'
                  }`}>
                    {badge.rarity}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
