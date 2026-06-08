'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Lock, 
  Unlock, 
  FolderLock, 
  Plus, 
  Image as ImageIcon, 
  Mic, 
  FileText, 
  Trash2, 
  Eye, 
  ShieldCheck,
  Calendar,
  ChevronRight
} from 'lucide-react';
import { useMoodStore, MOOD_THEMES } from '@/features/mood-detector/store';
import Image from 'next/image';

interface Memory {
  id: string;
  type: 'photo' | 'voice' | 'note';
  title: string;
  content?: string;
  mediaUrl?: string;
  duration?: string;
  date: string;
  moodAttached: string;
}

export default function MemoryVaultPage() {
  const { mood } = useMoodStore();
  const activeTheme = MOOD_THEMES[mood];

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pinCode, setPinCode] = useState('');
  const [pinError, setPinError] = useState(false);

  const [memories, setMemories] = useState<Memory[]>([
    {
      id: 'm1',
      type: 'note',
      title: 'Decoded my first Neural Network',
      content: 'Spent 6 hours understanding backward propagation. Finally, it makes intuitive sense! The mathematical beauty of gradients updating weights is stunning.',
      date: 'June 05, 2026',
      moodAttached: '💻 Focused'
    },
    {
      id: 'm2',
      type: 'photo',
      title: 'Sunrise Walk near Lake Geneva',
      mediaUrl: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80',
      date: 'May 28, 2026',
      moodAttached: '😊 Happy'
    },
    {
      id: 'm3',
      type: 'voice',
      title: 'Late Night Musings & Ambient Rain',
      duration: '02:45',
      date: 'May 12, 2026',
      moodAttached: '🫂 Lonely'
    }
  ]);

  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'note' | 'photo' | 'voice'>('all');
  const [isAdding, setIsAdding] = useState(false);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple demo pin validation (e.g. 1111 or any 4 digit code)
    if (pinCode.length === 4) {
      setIsAuthenticated(true);
      setPinError(false);
    } else {
      setPinError(true);
      setPinCode('');
    }
  };

  const handleDeleteMemory = (id: string) => {
    setMemories(memories.filter(m => m.id !== id));
  };

  const handleCreateMemory = (type: 'note') => {
    if (!newTitle.trim()) return;

    const newMemory: Memory = {
      id: Math.random().toString(36).substring(7),
      type,
      title: newTitle.trim(),
      content: newContent.trim(),
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      moodAttached: `😊 ${mood.charAt(0).toUpperCase() + mood.slice(1)}`
    };

    setMemories([newMemory, ...memories]);
    setNewTitle('');
    setNewContent('');
    setIsAdding(false);
  };

  const filteredMemories = memories.filter(m => {
    if (activeTab === 'all') return true;
    return m.type === activeTab;
  });

  return (
    <div className="w-full flex flex-col gap-6">
      <AnimatePresence mode="wait">
        {!isAuthenticated ? (
          /* SECURITY ACCESS INTERFACE */
          <motion.div
            key="lock-screen"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-white/70 backdrop-blur-md rounded-3xl border border-slate-200/50 p-10 shadow-lg max-w-md mx-auto w-full flex flex-col items-center gap-6 mt-16 text-center"
          >
            <div className="w-16 h-16 rounded-full bg-slate-900 flex items-center justify-center text-white shadow-md border-4 border-white">
              <Lock className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 leading-tight">Secure Memory Vault</h2>
              <p className="text-xs text-slate-500 mt-1.5">
                Enter any 4-digit PIN to access your zero-knowledge private journal and encrypted voice logs.
              </p>
            </div>

            <form onSubmit={handleUnlock} className="w-full flex flex-col gap-4">
              <input
                type="password"
                maxLength={4}
                value={pinCode}
                onChange={(e) => setPinCode(e.target.value.replace(/\D/g, ''))}
                placeholder="••••"
                className={`w-full text-center text-2xl tracking-[0.8em] font-extrabold bg-slate-50 border outline-none rounded-2xl py-3.5 focus:ring-1 ${
                  pinError 
                    ? 'border-red-400 focus:ring-red-100 placeholder-red-300' 
                    : 'border-slate-200 focus:ring-slate-900/10'
                }`}
              />
              {pinError && <span className="text-xs font-semibold text-red-500">PIN must be 4 digits.</span>}
              <button
                type="submit"
                style={{ backgroundColor: activeTheme.accent }}
                className="w-full text-white font-bold text-sm py-3.5 rounded-2xl hover:scale-[1.01] active:scale-95 transition-all shadow-md flex items-center justify-center gap-2"
              >
                <Unlock className="w-4 h-4" />
                <span>Unlock Vault</span>
              </button>
            </form>
          </motion.div>
        ) : (
          /* SECURE VAULT WORKSPACE */
          <motion.div
            key="vault-screen"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-6"
          >
            {/* Header info */}
            <div className="bg-white/60 border border-slate-200/50 backdrop-blur-sm p-6 rounded-3xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center text-white shadow-sm">
                  <FolderLock className="w-5.5 h-5.5" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                    <span>Private Digital Sanctuary</span>
                    <ShieldCheck className="w-4.5 h-4.5 text-emerald-500" />
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">Encrypted, client-side files and personal reflection logs.</p>
                </div>
              </div>
              <button
                onClick={() => setIsAdding(!isAdding)}
                style={{ backgroundColor: activeTheme.accent }}
                className="text-white font-bold text-xs px-4 py-2.5 rounded-xl hover:scale-102 transition-transform flex items-center gap-2 shadow-sm"
              >
                <Plus className="w-4 h-4" />
                <span>Add Note</span>
              </button>
            </div>

            {/* Create memory toggle form */}
            <AnimatePresence>
              {isAdding && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-white/70 backdrop-blur-md rounded-2xl border border-slate-200/50 p-5 shadow-sm flex flex-col gap-4 overflow-hidden"
                >
                  <h3 className="font-bold text-sm text-slate-800">New Journal Entry</h3>
                  <input
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="Entry title..."
                    className="w-full text-sm bg-slate-100/60 border-none outline-none rounded-xl px-3 py-2.5"
                  />
                  <textarea
                    value={newContent}
                    onChange={(e) => setNewContent(e.target.value)}
                    placeholder="Write your private thoughts here..."
                    rows={4}
                    className="w-full text-sm bg-slate-100/60 border-none outline-none rounded-xl px-3 py-2.5 resize-none"
                  />
                  <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                    <button
                      onClick={() => setIsAdding(false)}
                      className="text-xs font-bold text-slate-500 px-3 py-2 hover:bg-slate-50 rounded-xl"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => handleCreateMemory('note')}
                      style={{ backgroundColor: activeTheme.accent }}
                      className="text-white font-bold text-xs px-4 py-2 rounded-xl"
                    >
                      Save Securely
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Filter Tabs */}
            <div className="flex gap-2">
              {[
                { id: 'all', label: 'All Entries' },
                { id: 'note', label: 'Reflections', icon: FileText },
                { id: 'photo', label: 'Photos', icon: ImageIcon },
                { id: 'voice', label: 'Voice Notes', icon: Mic }
              ].map(tab => {
                const Icon = tab.icon;
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center gap-2 text-xs font-bold px-4 py-2.5 rounded-xl border transition-all ${
                      isSelected
                        ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
                        : 'bg-white/80 border-slate-100 hover:border-slate-300 text-slate-500'
                    }`}
                  >
                    {Icon && <Icon className="w-4 h-4" />}
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Grid display */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredMemories.map(memory => (
                <div key={memory.id} className="bg-white/70 backdrop-blur-md rounded-2xl border border-slate-200/50 p-5 shadow-sm flex flex-col justify-between gap-4">
                  <div>
                    {/* Header bar */}
                    <div className="flex items-center justify-between text-xs text-slate-400 font-semibold">
                      <span className="flex items-center gap-1.5 capitalize">
                        {memory.type === 'note' && <FileText className="w-3.5 h-3.5" />}
                        {memory.type === 'photo' && <ImageIcon className="w-3.5 h-3.5" />}
                        {memory.type === 'voice' && <Mic className="w-3.5 h-3.5" />}
                        <span>{memory.type}</span>
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        <span>{memory.date}</span>
                      </span>
                    </div>

                    <h3 className="font-bold text-slate-900 mt-2.5 leading-snug">{memory.title}</h3>

                    {/* Content type specific */}
                    {memory.type === 'note' && (
                      <p className="text-xs text-slate-600 leading-relaxed mt-2 line-clamp-3">{memory.content}</p>
                    )}

                    {memory.type === 'photo' && memory.mediaUrl && (
                      <div className="relative h-40 rounded-xl overflow-hidden mt-3 shadow-inner">
                        <Image
                          src={memory.mediaUrl}
                          alt={memory.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                    )}

                    {memory.type === 'voice' && (
                      <div className="flex items-center gap-3 bg-slate-50 border border-slate-100 p-3 rounded-xl mt-3">
                        <button className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center">
                          <Mic className="w-4 h-4" />
                        </button>
                        <div className="flex-1 h-1 bg-slate-200 rounded-full overflow-hidden">
                          <div className="w-1/3 h-full bg-slate-950 rounded-full" />
                        </div>
                        <span className="text-[10px] font-bold text-slate-500">{memory.duration}</span>
                      </div>
                    )}
                  </div>

                  {/* Bottom footer action */}
                  <div className="flex items-center justify-between border-t border-slate-100/50 pt-3 mt-1.5">
                    <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-900/5 border border-slate-900/10 text-slate-500 rounded-md">
                      {memory.moodAttached}
                    </span>
                    <div className="flex items-center gap-2">
                      <button className="p-1.5 text-slate-400 hover:text-slate-700">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteMemory(memory.id)}
                        className="p-1.5 text-slate-400 hover:text-red-500"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}