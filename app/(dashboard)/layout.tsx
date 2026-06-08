'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useModeStore } from '@/store';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Home, 
  Search,
  Compass,
  Film,
  MessageSquare, 
  Users, 
  Sparkles, 
  Lock, 
  User,
  BarChart3,
  Settings, 
  Volume2, 
  Send, 
  Smile, 
  Zap,
  TrendingUp
} from 'lucide-react';
import { useMoodStore, MOOD_THEMES, MoodType } from '@/features/mood-detector/store';
import Image from 'next/image';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { isAuthenticated } = useModeStore();
  const { 
    mood, 
    setMood, 
    assistantOpen, 
    setAssistantOpen, 
    chatMessages, 
    addChatMessage 
  } = useMoodStore();

  React.useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  const [messageInput, setMessageInput] = React.useState('');
  const chatEndRef = React.useRef<HTMLDivElement>(null);

  const activeTheme = MOOD_THEMES[mood];

  React.useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages, assistantOpen]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageInput.trim()) return;

    const userText = messageInput.trim();
    addChatMessage(userText, 'user');
    setMessageInput('');

    // AI Mock sentiment classifier & response logic
    setTimeout(() => {
      const lower = userText.toLowerCase();
      let detectedMood: MoodType | null = null;
      let aiResponse = "I hear you. Tell me more about that.";

      if (lower.includes('relax') || lower.includes('peace') || lower.includes('calm') || lower.includes('chill') || lower.includes('nature') || lower.includes('stress')) {
        detectedMood = 'relax';
        aiResponse = "Let's wind down. I've switched your space to Relax mode for calming nature photography, light reading, and peaceful music.";
      } else if (lower.includes('social') || lower.includes('friend') || lower.includes('lonely') || lower.includes('community')) {
        detectedMood = 'social';
        aiResponse = "You're not alone. I've switched your space to Social mode. I can show you supportive communities and uplifting content.";
      } else if (lower.includes('focus') || lower.includes('code') || lower.includes('study') || lower.includes('work') || lower.includes('learn')) {
        detectedMood = 'focused';
        aiResponse = "Time to lock in! I've activated Focus mode. Your feed is now prioritized with educational resources, development posts, and technical forums.";
      } else if (lower.includes('science') || lower.includes('space') || lower.includes('curious') || lower.includes('explore') || lower.includes('history') || lower.includes('world')) {
        detectedMood = 'exploration';
        aiResponse = "Curiosity activated! I've switched your space to Exploration mode. Explore space findings, scientific discoveries, and trends.";
      }

      addChatMessage(aiResponse, 'ai');

      if (detectedMood) {
        setMood(detectedMood as MoodType);
        // Play text-to-speech if supported
        try {
          if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            const utterance = new SpeechSynthesisUtterance(aiResponse);
            window.speechSynthesis.speak(utterance);
          }
        } catch (err) {}
      }
    }, 1000);
  };

  const navigationItems = [
    { name: 'Home', href: '/feed', icon: Home },
    { name: 'Search', href: '/search', icon: Search },
    { name: 'Discover', href: '/discover', icon: Compass },
    { name: 'Reels', href: '/reels', icon: Film },
    { name: 'Messages', href: '/chat', icon: MessageSquare, badge: 3 },
    { name: 'Communities', href: '/communities', icon: Users },
    { name: 'Memory Vault', href: '/vault', icon: Lock },
    { name: 'Mood Space', href: '/assistant', icon: Sparkles },
    { name: 'AI Insights', href: '/insights', icon: BarChart3 },
    { name: 'Profile', href: '/profile', icon: User },
    { name: 'Settings', href: '/settings', icon: Settings },
  ];

  const moodButtons: { label: string; value: MoodType; emoji: string }[] = [
    { label: 'Focus', value: 'focused', emoji: '💻' },
    { label: 'Relax', value: 'relax', emoji: '🧘' },
    { label: 'Exploration', value: 'exploration', emoji: '🚀' },
    { label: 'Social', value: 'social', emoji: '🫂' },
  ];

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-[#FAF7F2] dark:bg-neutral-950">
        <div className="w-8 h-8 rounded-full border-2 border-neutral-300 dark:border-neutral-700 border-t-neutral-800 dark:border-t-neutral-100 animate-spin" />
      </div>
    );
  }

  return (
    <div
      style={{ background: activeTheme.background }}
      className="min-h-screen w-full max-w-[100vw] flex items-center justify-center p-0 md:p-4 xl:p-6 text-slate-800 transition-colors duration-1000 overflow-x-hidden font-sans"
    >
      {/* CENTRAL CONTAINER - Styled exactly like the reference UI dashboard container */}
      <div className="w-full max-w-[1400px] h-full md:h-[92vh] bg-white rounded-none md:rounded-[32px] shadow-2xl flex overflow-hidden border border-slate-100 relative">
        
        {/* LEFT SIDEBAR - Flex child sitting inside container */}
        <aside className="w-16 md:w-20 xl:w-72 border-r border-slate-100 bg-[#F8FAFC]/60 backdrop-blur-md flex flex-col justify-between p-3 md:p-4 xl:p-6 h-full flex-shrink-0 transition-all duration-300 overflow-y-auto">
          <div className="flex flex-col gap-6 xl:gap-8 flex-1 overflow-y-auto scrollbar-none">
            {/* User Profile Block with overlapping abstract gradient splash */}
            <div className="flex flex-col items-center xl:items-start gap-3 px-2 py-1">
              <div className="relative">
                {/* Abstract gradient splash behind the avatar */}
                <div 
                  style={{ backgroundColor: activeTheme.accent }}
                  className="absolute -top-1 -left-1 w-11 h-11 rounded-full opacity-30 filter blur-[2px]" 
                />
                <div className="relative w-9 h-9 rounded-full overflow-hidden border-2 border-white bg-slate-100 shadow-md">
                  <Image
                    src="/images/logo.png"
                    alt="User Avatar"
                    fill
                    sizes="36px"
                    className="object-cover"
                  />
                </div>
                <span className="absolute -bottom-1 -right-1 text-base bg-white rounded-full p-0.5 shadow-sm border border-slate-150">
                  {moodButtons.find((m) => m.value === mood)?.emoji}
                </span>
              </div>
              <div className="hidden xl:block">
                <h4 className="font-extrabold text-xs text-slate-800 leading-tight">Bogdan Nikitin</h4>
                <span className="text-[9px] text-slate-400 font-semibold mt-0.5 block">@nikitinteam</span>
              </div>
            </div>

            {/* Navigation Links */}
            <nav className="flex flex-col gap-1.5">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`flex items-center justify-center xl:justify-between px-3 xl:px-4 py-2.5 rounded-xl font-bold transition-all duration-200 group ${
                      isActive 
                        ? 'bg-black text-white shadow-md' 
                        : 'text-slate-600 hover:bg-slate-100/50 hover:text-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className={`w-4.5 h-4.5 transition-transform duration-200 group-hover:scale-105 ${isActive ? 'text-white' : 'text-slate-500 group-hover:text-slate-700'}`} />
                      <span className="hidden xl:block text-xs">{item.name}</span>
                    </div>
                    {item.badge && (
                      <span className={`text-[9px] w-4.5 h-4.5 flex items-center justify-center rounded-full font-extrabold ${isActive ? 'bg-white text-black' : 'bg-black text-white'}`}>
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Sidebar Footer - Active Mood Dashed Card with floating face emojis */}
          <div className="relative border border-dashed border-slate-200 p-3.5 rounded-2xl bg-slate-50/50 flex flex-col gap-2.5 items-center xl:items-start mt-4 flex-shrink-0">
            {/* Floating face emojis around the box */}
            <span className="absolute -top-2 -left-2 text-base animate-bounce">😊</span>
            <span className="absolute -bottom-2 -right-2 text-base animate-pulse">🧘</span>
            <span className="absolute -top-3 right-4 text-xs">🚀</span>

            <div className="hidden xl:flex items-center gap-1.5 text-[8.5px] font-extrabold text-slate-450 uppercase tracking-wider">
              <Smile className="w-3 h-3 text-slate-500" />
              <span>Active Mood Space</span>
            </div>
            
            <div className="flex items-center gap-2">
              <span className="text-lg">
                {moodButtons.find((m) => m.value === mood)?.emoji}
              </span>
              <h3 className="font-extrabold text-slate-800 text-xs capitalize leading-none hidden xl:block">{mood}</h3>
            </div>
            
            <p className="text-[9px] text-slate-450 leading-tight hidden xl:block font-medium">{activeTheme.description}</p>
          </div>
        </aside>

        {/* CENTER MAIN CONTENT AREA - scrolls independently inside the central container */}
        <main className="flex-1 h-full overflow-y-auto py-6 md:py-8 px-4 md:px-8 flex flex-col items-center bg-[#F1F5F9]/30">
          <div className="w-full max-w-4xl flex flex-col gap-6">
            {children}
          </div>
        </main>

        {/* RIGHT SIDEBAR - Sit inside container with independent scrolling */}
        <aside className="w-80 border-l border-slate-100 bg-[#F8FAFC]/60 backdrop-blur-md p-6 flex flex-col gap-6 overflow-y-auto h-full flex-shrink-0 hidden lg:flex">
          
          {/* Custom Mood Selector Box */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col gap-4">
            <h3 className="font-bold text-slate-900 flex items-center gap-2 text-xs uppercase tracking-wider">
              <Zap className="w-4 h-4 text-amber-500" />
              <span>Check-in Mood</span>
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {moodButtons.map((btn) => {
                const isSelected = btn.value === mood;
                return (
                  <button
                    key={btn.value}
                    onClick={() => setMood(btn.value)}
                    className={`flex flex-col items-center justify-center p-2.5 rounded-xl border text-[10px] font-extrabold transition-all duration-200 gap-1 ${
                      isSelected 
                        ? 'bg-black border-black text-white shadow-sm scale-[1.02]' 
                        : 'bg-white border-slate-100 hover:border-slate-350 text-slate-550'
                    }`}
                  >
                    <span className="text-sm">{btn.emoji}</span>
                    <span>{btn.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Stories Section (matching reference card heights and avatar overlap) */}
          <div className="flex flex-col gap-3">
            <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider">Stories</h3>
            <div className="flex gap-3 overflow-x-auto pb-1">
              {[
                { name: 'Anatoly Pr...', img: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=150&h=240&q=80', avatar: 'A' },
                { name: 'Lolita Earns', img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=150&h=240&q=80', avatar: 'L' }
              ].map(story => (
                <div key={story.name} className="relative w-28 h-40 rounded-2xl overflow-hidden border border-slate-100 bg-slate-950 flex-shrink-0 group cursor-pointer shadow-sm">
                  <img src={story.img} alt={story.name} className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1.5">
                    <span className="w-5 h-5 rounded-full bg-slate-800 border border-white flex items-center justify-center text-[8px] font-bold text-white">
                      {story.avatar}
                    </span>
                    <span className="text-[9px] font-extrabold text-white">{story.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Suggestions List (with follow buttons) */}
          <div className="flex flex-col gap-3">
            <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider">Suggestions</h3>
            <div className="flex flex-col gap-3">
              {[
                { name: 'Nick Shelburne', username: '@nick_s', avatar: 'N' },
                { name: 'Brittni Lando', username: '@brittni', avatar: 'B' },
                { name: 'Ivan Shevchenko', username: '@ivan_s', avatar: 'I' }
              ].map((user) => (
                <div key={user.username} className="flex items-center justify-between bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-100 flex items-center justify-center font-bold text-slate-700 text-[10px] flex-shrink-0">
                      {user.avatar}
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-bold text-[10.5px] text-slate-800 leading-tight truncate">{user.name}</h4>
                      <p className="text-[9px] text-slate-450 truncate mt-0.5">{user.username}</p>
                    </div>
                  </div>
                  <button className="text-[9px] font-extrabold bg-black text-white px-3.5 py-1.5 rounded-full hover:bg-slate-800 transition-colors shadow-sm">
                    Follow
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Recommendations Badges (circular tags with HSL pastel fills) */}
          <div className="flex flex-col gap-3">
            <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider">Recommendations</h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'UI/UX', icon: '✕', color: 'bg-sky-50 text-sky-600 border border-sky-100' },
                { label: 'Music', icon: '🎧', color: 'bg-pink-50 text-pink-600 border border-pink-100' },
                { label: 'Cooking', icon: '🍳', color: 'bg-amber-50 text-amber-600 border border-amber-100' },
                { label: 'Hiking', icon: '🏔️', color: 'bg-purple-50 text-purple-600 border border-purple-100' }
              ].map(badge => (
                <div key={badge.label} className={`flex flex-col items-center justify-center p-3 rounded-2xl ${badge.color} cursor-pointer hover:scale-[1.02] transition-transform shadow-sm gap-1.5`}>
                  <span className="text-sm font-bold">{badge.icon}</span>
                  <span className="text-[9.5px] font-extrabold">{badge.label}</span>
                </div>
              ))}
            </div>
          </div>

        </aside>

      </div>

      {/* FLOATING AI ASSISTANT DIALOG BOX */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
        <AnimatePresence>
          {assistantOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="w-96 h-[460px] bg-white/95 backdrop-blur-md rounded-[24px] border border-slate-200/50 shadow-2xl flex flex-col overflow-hidden"
            >
              {/* Header */}
              <div className="bg-black text-white p-4 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                    <Sparkles className="w-4.5 h-4.5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs leading-tight">Mewithme Companion</h4>
                    <span className="text-[9px] text-slate-400 font-medium">Adapts context & themes</span>
                  </div>
                </div>
                <button 
                  onClick={() => setAssistantOpen(false)}
                  className="text-xs text-slate-400 hover:text-white font-extrabold"
                >
                  Close
                </button>
              </div>

              {/* Chat Message Window */}
              <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3 bg-slate-50/50">
                {chatMessages.map((msg) => {
                  const isUser = msg.sender === 'user';
                  return (
                    <div
                      key={msg.id}
                      className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-[20px] px-4 py-2.5 text-xs font-semibold ${
                          isUser
                            ? 'bg-black text-white rounded-br-none shadow-sm'
                            : 'bg-white text-slate-800 border border-slate-200/30 rounded-bl-none shadow-sm'
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  );
                })}
                <div ref={chatEndRef} />
              </div>

              {/* Chat Input Field */}
              <form onSubmit={handleSendMessage} className="p-3 border-t border-slate-200/50 bg-white flex items-center gap-2">
                <input
                  type="text"
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  placeholder="Ask me to switch mood, e.g. 'I am stressed'..."
                  className="flex-1 text-xs bg-slate-150 border-none outline-none rounded-xl px-3 py-2.5 focus:ring-1 focus:ring-slate-900/10 font-bold"
                />
                <button 
                  type="submit" 
                  className="p-2.5 bg-black text-white rounded-xl hover:bg-slate-800 transition-all"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Toggle Button */}
        <button
          onClick={() => setAssistantOpen(!assistantOpen)}
          className="flex items-center justify-center w-14 h-14 rounded-full text-white shadow-xl hover:scale-105 transition-transform duration-300 border-2 border-white bg-black"
        >
          <Sparkles className="w-5.5 h-5.5 animate-pulse text-white" />
        </button>
      </div>
    </div>
  );
}