'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  TrendingUp, 
  Smile, 
  Compass, 
  Brain, 
  Zap, 
  User, 
  Settings, 
  Check, 
  Clock, 
  Play, 
  Pause, 
  RotateCcw,
  Volume2,
  Calendar,
  Layers,
  Heart
} from 'lucide-react';
import { useMoodStore, MOOD_THEMES, MoodType } from '@/features/mood-detector/store';

export default function AssistantPage() {
  const { mood, setMood, chatMessages } = useMoodStore();

  // Local typing helper: the dashboard uses MoodType = 'focus' | 'relax' | 'exploration' | 'social'
  // This file also references a subset of moods in UI logic.
  const moodKey = mood as unknown as 'stressed' | 'relaxed' | 'lonely' | MoodType;
  const activeTheme = MOOD_THEMES[mood];

  // AI Assistant Customization states
  const [personality, setPersonality] = useState<'empathetic' | 'coach' | 'mentor' | 'creative'>('empathetic');
  const [voiceTone, setVoiceTone] = useState<'warm' | 'robotic' | 'whisper' | 'energetic'>('warm');
  const [knowledgeSync, setKnowledgeSync] = useState(true);

  // Pomodoro widget states
  const [pomodoroTime, setPomodoroTime] = useState(25 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  // Breathing widget states
  const [breathingPhase, setBreathingPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');
  const [secondsInPhase, setSecondsInPhase] = useState(4);

  // Pomodoro timer logic
  useEffect(() => {
    let interval: any = null;
    if (timerRunning && pomodoroTime > 0) {
      interval = setInterval(() => {
        setPomodoroTime(prev => prev - 1);
      }, 1000);
    } else if (pomodoroTime === 0) {
      setTimerRunning(false);
      // Play audio ring if supported
      try {
        const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-600.wav');
        audio.volume = 0.2;
        audio.play();
      } catch (e) {}
    }
    return () => clearInterval(interval);
  }, [timerRunning, pomodoroTime]);

  // Breathing coach loop logic (4s inhale, 4s hold, 6s exhale)
  useEffect(() => {
    const interval = setInterval(() => {
      setSecondsInPhase(prev => {
        if (prev <= 1) {
          if (breathingPhase === 'inhale') {
            setBreathingPhase('hold');
            return 4; // hold for 4s
          } else if (breathingPhase === 'hold') {
            setBreathingPhase('exhale');
            return 6; // exhale for 6s
          } else {
            setBreathingPhase('inhale');
            return 4; // inhale for 4s
          }
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [breathingPhase]);

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remaining = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remaining.toString().padStart(2, '0')}`;
  };

  const resetPomodoro = () => {
    setTimerRunning(false);
    setPomodoroTime(25 * 60);
  };

  // Mock mood history timeline data (past 7 days)
  const moodHistory = [
    { day: 'Mon', mood: 'focused' as MoodType, emoji: '💻', note: 'Learned Rust borrow-checker details' },
    { day: 'Tue', mood: 'motivated' as MoodType, emoji: '🔥', note: 'Logged 10k MRR bootstrap customer' },
    { day: 'Wed', mood: 'stressed' as MoodType, emoji: '🍃', note: 'High compilation workload' },
    { day: 'Thu', mood: 'lonely' as MoodType, emoji: '🫂', note: 'Late night remote study hours' },
    { day: 'Fri', mood: 'relaxed' as MoodType, emoji: '🧘', note: 'Listened to acoustic guitar sets' },
    { day: 'Sat', mood: 'curious' as MoodType, emoji: '🚀', note: 'Researched Helix Nebula space disk' },
    {
      day: 'Sun',
      mood,
      emoji: '🍃',
      note: 'Active stream session now',
    }
  ];

  // Mock analytics scores
  const moodDistribution = [
    { type: 'Focused', pct: 30, color: 'bg-sky-500' },
    { type: 'Motivated', pct: 20, color: 'bg-orange-500' },
    { type: 'Curious', pct: 15, color: 'bg-purple-500' },
    { type: 'Happy', pct: 15, color: 'bg-pink-400' },
    { type: 'Relaxed', pct: 10, color: 'bg-teal-500' },
    { type: 'Stressed', pct: 5, color: 'bg-emerald-500' },
    { type: 'Lonely', pct: 5, color: 'bg-indigo-500' }
  ];

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.12 } }
      }}
      className="w-full flex flex-col gap-6"
    >
      {/* 1. TOP HEADER PANEL */}
      <div className="bg-white/60 border border-slate-200/50 backdrop-blur-sm p-6 rounded-3xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-sm">
        <div className="flex items-center gap-4">
          <motion.div 
            animate={{ scale: [1, 1.08, 1], rotate: [0, 5, -5, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center text-white shadow-sm border border-slate-800/20"
          >
            <Sparkles className="w-5.5 h-5.5" style={{ color: activeTheme.accent }} />
          </motion.div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <span>AI Insight Dashboard</span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">Control your AI companion avatar, review emotional analytics, and activate widgets.</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT COLUMN: ANALYTICS & TIMELINE */}
        <motion.div 
          variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }}
          className="lg:col-span-2 flex flex-col gap-6"
        >
          
          {/* Mood History Timeline */}
          <div className="bg-white/70 backdrop-blur-md rounded-3xl border border-slate-200/50 p-5 shadow-sm flex flex-col gap-4">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2 border-b border-slate-100 pb-2">
              <Calendar className="w-4 h-4 text-slate-500" />
              <span>7-Day Mood Timeline</span>
            </h3>

            <div className="overflow-x-auto pb-2 scrollbar-none">
              <div className="grid grid-cols-7 gap-2 min-w-[500px] sm:min-w-0">
                {moodHistory.map((item, idx) => {
                  const isToday = idx === 6;
                  return (
                    <motion.div 
                      key={item.day} 
                      whileHover={{ scale: 1.02 }}
                      className="flex flex-col items-center p-2.5 rounded-2xl border text-center transition-all"
                      style={isToday ? { 
                        backgroundColor: activeTheme.accent, 
                        borderColor: activeTheme.accent,
                        color: '#fff',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                      } : {}}
                    >
                    <span className={`text-[10px] font-bold ${isToday ? 'text-white/80' : 'text-slate-400'}`}>
                      {item.day}
                    </span>
                    <span className="text-xl my-2 block">{item.emoji}</span>
                    <span className={`text-[9px] font-bold uppercase truncate max-w-full ${isToday ? 'text-white/80' : 'text-slate-500'}`}>
                      {item.mood.substring(0, 4)}
                    </span>
                  </motion.div>
                  );
                })}
              </div>
            </div>
            <p className="text-[10px] text-slate-400 mt-1 font-semibold">
              Tip: Your active mood matches <span className="text-slate-600 font-bold capitalize">{mood}</span>. Use the right sidebar to check in with other vibes.
            </p>
          </div>

          {/* Mood Distribution Progress Graph */}
          <div className="bg-white/70 backdrop-blur-md rounded-3xl border border-slate-200/50 p-5 shadow-sm flex flex-col gap-4">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2 border-b border-slate-100 pb-2">
              <TrendingUp className="w-4.5 h-4.5 text-slate-500" />
              <span>Usage Sentiment Breakdown</span>
            </h3>

            <div className="flex flex-col gap-3.5">
              {moodDistribution.map(item => (
                <div key={item.type} className="flex flex-col gap-1.5">
                  <div className="flex justify-between text-xs font-bold text-slate-700 min-w-0">
                    <span className="truncate">{item.type} Space</span>
                    <span className="flex-shrink-0">{item.pct}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${item.pct}%` }}
                      transition={{ 
                        duration: moodKey === 'relaxed' || moodKey === 'relax' ? 2 : 1.2, 
                        ease: [0.23, 1, 0.32, 1] 
                      }}
                      className={`h-full ${item.color} rounded-full`}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-slate-50/50 border border-slate-100 rounded-2xl p-4 mt-2">
              <h4 className="font-bold text-xs text-slate-800 flex items-center gap-2">
                <Brain className="w-4 h-4 text-slate-500" />
                <span>AI Recommendation Core Insight</span>
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed mt-1.5 font-medium">
                You spend 35% of your time in the Focused Space coding and exploring guides. When stress signals rise above 15%, Mewithme Companion automatically prompts a calming forest soundscape to ground your breathing.
              </p>
            </div>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: AI CONFIGURATION & INTERACTIVE WIDGETS */}
        <motion.div 
          variants={{ hidden: { opacity: 0, x: 20 }, visible: { opacity: 1, x: 0 } }}
          className="flex flex-col gap-6"
        >
          
          {/* Mood-Adaptive Contextual Widgets (Breathing / Pomodoro) */}
          <AnimatePresence mode="wait">
            {moodKey === 'stressed' || moodKey === 'relaxed' || moodKey === 'lonely' ? (
              /* Breathing Synchronizer Widget */
              <motion.div
                key="breathing-widget"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white/70 backdrop-blur-md rounded-3xl border border-slate-200/50 p-5 shadow-sm flex flex-col items-center gap-4 text-center"
              >
                <div>
                  <h3 className="font-bold text-slate-800 text-sm">Diaphragmatic Breath Sync</h3>
                  <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">parasympathetic grounder</span>
                </div>

                {/* Pulsing visualizer circle */}
                <div className="relative w-36 h-36 flex items-center justify-center">
                  <motion.div
                    animate={{
                      scale: breathingPhase === 'inhale' ? 1.4 : breathingPhase === 'hold' ? 1.4 : 0.95,
                      opacity: breathingPhase === 'exhale' ? 0.1 : 0.25
                    }}
                    transition={{
                      duration: breathingPhase === 'inhale' ? 4 : breathingPhase === 'hold' ? 1 : 6,
                      ease: [0.45, 0.05, 0.55, 0.95]
                    }}
                    style={{ backgroundColor: activeTheme.accent }}
                    className="absolute w-20 h-20 rounded-full opacity-20 filter blur-sm"
                  />
                  <motion.div
                    animate={{
                      scale: breathingPhase === 'inhale' ? 1.25 : breathingPhase === 'hold' ? 1.25 : 0.9,
                    }}
                    transition={{
                      duration: breathingPhase === 'inhale' ? 4 : breathingPhase === 'hold' ? 1 : 6,
                      ease: [0.45, 0.05, 0.55, 0.95]
                    }}
                    style={{ backgroundColor: activeTheme.accent }}
                    className="w-16 h-16 rounded-full flex items-center justify-center text-white font-extrabold text-lg shadow-md border border-white/20"
                  >
                    {secondsInPhase}
                  </motion.div>
                </div>

                <div>
                  <span className="text-xs font-extrabold text-slate-800 uppercase tracking-widest capitalize block">
                    {breathingPhase}...
                  </span>
                  <span className="text-[10px] text-slate-400 font-medium">
                    {breathingPhase === 'inhale' && 'Breathe deep in through your nose'}
                    {breathingPhase === 'hold' && 'Hold and suspend the stillness'}
                    {breathingPhase === 'exhale' && 'Slowly release through your mouth'}
                  </span>
                </div>
              </motion.div>
            ) : (
              /* Pomodoro Focus Timer Widget */
              <motion.div
                key="pomodoro-widget"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white/70 backdrop-blur-md rounded-3xl border border-slate-200/50 p-5 shadow-sm flex flex-col items-center gap-4 text-center"
              >
                <div>
                  <h3 className="font-bold text-slate-800 text-sm">Focus Pomodoro Session</h3>
                  <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">cognitive deep-work</span>
                </div>

                <div className="text-3xl font-extrabold tracking-widest text-slate-900 my-2 font-mono">
                  {formatTime(pomodoroTime)}
                </div>

                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => setTimerRunning(!timerRunning)}
                    style={{ backgroundColor: activeTheme.accent }}
                    className="text-white p-2.5 rounded-xl hover:scale-105 active:scale-95 transition-all shadow-sm"
                  >
                    {timerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                  </button>
                  <button 
                    onClick={resetPomodoro}
                    className="p-2.5 border border-slate-200 bg-white hover:border-slate-350 text-slate-500 rounded-xl hover:scale-105 active:scale-95 transition-all shadow-sm"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* AI companion customizer */}
          <div className="bg-white/70 backdrop-blur-md rounded-3xl border border-slate-200/50 p-5 shadow-sm flex flex-col gap-4">
            <h3 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-2">
              Companion Profile Settings
            </h3>

            {/* Personality settings */}
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">AI Personality Model</label>
              <div className="grid grid-cols-2 gap-1.5">
                {[
                  { id: 'empathetic', label: 'Listener' },
                  { id: 'coach', label: 'Life Coach' },
                  { id: 'mentor', label: 'Tech Mentor' },
                  { id: 'creative', label: 'Spark' }
                ].map(opt => (
                  <button
                    key={opt.id}
                    onClick={() => setPersonality(opt.id as 'empathetic' | 'coach' | 'mentor' | 'creative')}
                    className={`text-xs px-2.5 py-2 rounded-xl border font-bold transition-all ${
                      personality === opt.id
                        ? 'text-white shadow-sm'
                        : 'bg-white border-slate-100 hover:border-slate-300 text-slate-500'
                    }`}
                    style={personality === opt.id ? { backgroundColor: activeTheme.accent, borderColor: activeTheme.accent } : {}}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Voice Tone settings */}
            <div className="flex flex-col gap-2 mt-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Speech Voice Accent</label>
              <div className="grid grid-cols-2 gap-1.5">
                {[
                  { id: 'warm', label: 'Warm Whisper' },
                  { id: 'robotic', label: 'Cyber Synth' },
                  { id: 'whisper', label: 'Soft Calm' },
                  { id: 'energetic', label: 'Bold Spark' }
                ].map(opt => (
                  <button
                    key={opt.id}
                    onClick={() => setVoiceTone(opt.id as 'warm' | 'robotic' | 'whisper' | 'energetic')}
                    className={`text-xs px-2.5 py-2 rounded-xl border font-bold transition-all ${
                      voiceTone === opt.id
                        ? 'text-white shadow-sm'
                        : 'bg-white border-slate-100 hover:border-slate-300 text-slate-500'
                    }`}
                    style={voiceTone === opt.id ? { backgroundColor: activeTheme.accent, borderColor: activeTheme.accent } : {}}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Personal Knowledge Sync toggle */}
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100">
              <div>
                <h4 className="font-bold text-xs text-slate-800">Local Knowledge Integration</h4>
                <p className="text-[9px] text-slate-400 mt-0.5">Sync companion logs with your Vault notes.</p>
              </div>
              <button 
                onClick={() => setKnowledgeSync(!knowledgeSync)}
                className="w-10 h-6.5 rounded-full p-1 transition-colors duration-200 outline-none"
                style={{ backgroundColor: knowledgeSync ? activeTheme.accent : '#E2E8F0' }}
              >
                <div className={`w-4.5 h-4.5 rounded-full bg-white transition-transform duration-200 ${
                  knowledgeSync ? 'translate-x-3.5' : 'translate-x-0'
                }`} />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}