'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, 
  Plus, 
  MessageSquare, 
  Calendar, 
  BookOpen, 
  UserPlus, 
  UserCheck, 
  Send, 
  ChevronLeft, 
  CheckCircle,
  Clock,
  Sparkles
} from 'lucide-react';
import { useMoodStore, MOOD_THEMES } from '@/features/mood-detector/store';
import Image from 'next/image';

interface Discussion {
  id: string;
  title: string;
  author: string;
  replies: number;
  date: string;
}

interface EventItem {
  id: string;
  title: string;
  date: string;
  time: string;
  rsvps: number;
  attending: boolean;
}

interface GroupChat {
  id: string;
  sender: string;
  text: string;
  time: string;
}

interface Community {
  id: string;
  name: string;
  description: string;
  category: string;
  membersCount: number;
  joined: boolean;
  members: { name: string; role: 'Admin' | 'Mod' | 'Member'; online: boolean }[];
  discussions: Discussion[];
  events: EventItem[];
  chats: GroupChat[];
}

export default function CommunitiesPage() {
  const { mood } = useMoodStore();
  const activeTheme = MOOD_THEMES[mood];

  // Active view: 'list' or a community ID
  const [activeCommunityId, setActiveCommunityId] = useState<string | null>(null);
  const [communityTab, setCommunityTab] = useState<'feed' | 'chat' | 'events' | 'members'>('feed');
  
  // Creation States
  const [isCreating, setIsCreating] = useState(false);
  const [createName, setCreateName] = useState('');
  const [createDesc, setCreateDesc] = useState('');
  const [createCategory, setCreateCategory] = useState('focused');

  // Input states inside community view
  const [discussionTitle, setDiscussionTitle] = useState('');
  const [chatInput, setChatInput] = useState('');

  const [communities, setCommunities] = useState<Community[]>([
    {
      id: 'com-focused',
      name: 'TS Coding Wizards',
      description: 'Advanced TypeScript patterns, Next.js optimization strategies, and serverless compiler pipelines.',
      category: 'focused',
      membersCount: 1240,
      joined: true,
      members: [
        { name: 'Alice Dev', role: 'Admin', online: true },
        { name: 'Nick Shelburne', role: 'Mod', online: true },
        { name: 'Bogdan Nikitin', role: 'Member', online: true }
      ],
      discussions: [
        { id: 'd1', title: 'Why Strict null checks are a must-have in production codebase', author: 'Alice Dev', replies: 28, date: '2h ago' },
        { id: 'd2', title: 'Managing Prisma connection pool sizing inside Next.js Serverless Edge', author: 'Nick Shelburne', replies: 14, date: '5h ago' }
      ],
      events: [
        { id: 'e1', title: 'Next.js 15 Compiler Optimization Hackathon', date: 'June 12, 2026', time: '6:00 PM', rsvps: 45, attending: true },
        { id: 'e2', title: 'TypeScript 5.x decorators Q&A panel', date: 'June 18, 2026', time: '5:30 PM', rsvps: 18, attending: false }
      ],
      chats: [
        { id: 'ch1', sender: 'Alice Dev', text: 'Hey guys, check out the new layout optimizations.', time: '10:05 AM' },
        { id: 'ch2', sender: 'Nick Shelburne', text: 'Looks clean! The compile time drops under 1.2s.', time: '10:10 AM' }
      ]
    },
    {
      id: 'com-stressed',
      name: 'Mindfulness & Meditation',
      description: 'A quiet space for sharing breathing routines, peaceful thoughts, and relaxation ambient audio tracks.',
      category: 'stressed',
      membersCount: 890,
      joined: false,
      members: [
        { name: 'Zen Mind', role: 'Admin', online: true },
        { name: 'Anatoly Prystai', role: 'Mod', online: false }
      ],
      discussions: [
        { id: 'd3', title: 'Breathing routines that lower blood pressure in under 2 minutes', author: 'Zen Mind', replies: 42, date: '1d ago' }
      ],
      events: [
        { id: 'e3', title: 'Weekly Guided Calm Breath Circle', date: 'June 10, 2026', time: '8:00 AM', rsvps: 120, attending: false }
      ],
      chats: [
        { id: 'ch3', sender: 'Zen Mind', text: 'Welcome everyone, take a deep breath today.', time: 'Yesterday' }
      ]
    },
    {
      id: 'com-lonely',
      name: 'Support Circles',
      description: 'Supporting each other through mental health struggles, isolation, and sharing motivational journeys.',
      category: 'lonely',
      membersCount: 420,
      joined: true,
      members: [
        { name: 'Sarah Jenkins', role: 'Admin', online: true },
        { name: 'Bogdan Nikitin', role: 'Member', online: true }
      ],
      discussions: [
        { id: 'd4', title: 'It is okay to not be okay. Let’s do a check-in.', author: 'Sarah Jenkins', replies: 89, date: '3h ago' }
      ],
      events: [
        { id: 'e4', title: 'Group Healing Sharing Circle', date: 'June 14, 2026', time: '7:00 PM', rsvps: 34, attending: true }
      ],
      chats: [
        { id: 'ch4', sender: 'Sarah Jenkins', text: 'Thank you all for being here today.', time: '12:00 PM' }
      ]
    },
    {
      id: 'com-exploring',
      name: 'Cosmology & Space History',
      description: 'Exploring the history of civilizations, quantum mechanics, cosmology, and emerging scientific findings.',
      category: 'exploring',
      membersCount: 2410,
      joined: false,
      members: [
        { name: 'Cosmic explorer', role: 'Admin', online: true },
        { name: 'Brittni Lando', role: 'Mod', online: true }
      ],
      discussions: [
        { id: 'd5', title: 'Helix Nebula exoplanet water detection: What does it mean?', author: 'Cosmic explorer', replies: 56, date: '12h ago' }
      ],
      events: [
        { id: 'e5', title: 'James Webb deep universe panel discussion', date: 'June 15, 2026', time: '8:30 PM', rsvps: 89, attending: false }
      ],
      chats: [
        { id: 'ch5', sender: 'Cosmic explorer', text: 'Did everyone check the new nebula snapshots?', time: '2h ago' }
      ]
    }
  ]);

  // Join/Leave Toggle
  const handleToggleJoin = (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Stop navigation click

    setCommunities(prev => 
      prev.map(com => {
        if (com.id === id) {
          const newJoined = !com.joined;
          return {
            ...com,
            joined: newJoined,
            membersCount: newJoined ? com.membersCount + 1 : com.membersCount - 1
          };
        }
        return com;
      })
    );
  };

  // Create discussion thread
  const handleCreateDiscussion = (e: React.FormEvent, communityId: string) => {
    e.preventDefault();
    if (!discussionTitle.trim()) return;

    const newDisc: Discussion = {
      id: Math.random().toString(36).substring(7),
      title: discussionTitle.trim(),
      author: 'Bogdan Nikitin',
      replies: 0,
      date: 'Just now'
    };

    setCommunities(prev =>
      prev.map(com => {
        if (com.id === communityId) {
          return {
            ...com,
            discussions: [newDisc, ...com.discussions]
          };
        }
        return com;
      })
    );

    setDiscussionTitle('');
  };

  // Send group chat message
  const handleSendChatMessage = (e: React.FormEvent, communityId: string) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const newChat: GroupChat = {
      id: Math.random().toString(36).substring(7),
      sender: 'Bogdan Nikitin',
      text: chatInput.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setCommunities(prev =>
      prev.map(com => {
        if (com.id === communityId) {
          return {
            ...com,
            chats: [...com.chats, newChat]
          };
        }
        return com;
      })
    );

    setChatInput('');
  };

  // Event RSVP Toggle
  const handleToggleRsvp = (communityId: string, eventId: string) => {
    setCommunities(prev =>
      prev.map(com => {
        if (com.id === communityId) {
          return {
            ...com,
            events: com.events.map(ev => {
              if (ev.id === eventId) {
                const newAttending = !ev.attending;
                return {
                  ...ev,
                  attending: newAttending,
                  rsvps: newAttending ? ev.rsvps + 1 : ev.rsvps - 1
                };
              }
              return ev;
            })
          };
        }
        return com;
      })
    );
  };

  // Create new community
  const handleCreateCommunity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!createName.trim()) return;

    const newCom: Community = {
      id: `com-custom-${Math.random().toString(36).substring(7)}`,
      name: createName.trim(),
      description: createDesc.trim() || 'A custom interest community.',
      category: createCategory,
      membersCount: 1,
      joined: true,
      members: [{ name: 'Bogdan Nikitin', role: 'Admin', online: true }],
      discussions: [],
      events: [],
      chats: [{ id: 'ch-init', sender: 'System', text: `Welcome to ${createName}! Chat room initialized.`, time: 'Just now' }]
    };

    setCommunities([newCom, ...communities]);
    setCreateName('');
    setCreateDesc('');
    setIsCreating(false);
  };

  const selectedCommunity = communities.find(c => c.id === activeCommunityId);

  return (
    <div className="w-full flex flex-col gap-6">
      <AnimatePresence mode="wait">
        {!activeCommunityId ? (
          /* 1. COMMUNITY DIRECTORY & DISCOVERY VIEW */
          <motion.div
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col gap-6"
          >
            {/* Header */}
            <div className="bg-white/60 border border-slate-200/50 backdrop-blur-sm p-6 rounded-3xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center text-white shadow-sm">
                  <Users className="w-5.5 h-5.5" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Interest Communities</h2>
                  <p className="text-xs text-slate-500 mt-0.5">Explore discussion forums, chats, and events matching your state.</p>
                </div>
              </div>
              <button
                onClick={() => setIsCreating(!isCreating)}
                style={{ backgroundColor: activeTheme.accent }}
                className="text-white font-bold text-xs px-4 py-2.5 rounded-xl hover:scale-102 transition-transform flex items-center gap-2 shadow-sm"
              >
                <Plus className="w-4 h-4" />
                <span>Create Community</span>
              </button>
            </div>

            {/* Create Community Form */}
            <AnimatePresence>
              {isCreating && (
                <motion.form
                  onSubmit={handleCreateCommunity}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-white/70 backdrop-blur-md rounded-2xl border border-slate-200/50 p-5 shadow-sm flex flex-col gap-4 overflow-hidden"
                >
                  <h3 className="font-bold text-sm text-slate-800">Launch New Community</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      value={createName}
                      onChange={(e) => setCreateName(e.target.value)}
                      placeholder="Community Name..."
                      className="text-sm bg-slate-100/60 border-none outline-none rounded-xl px-3 py-2.5"
                    />
                    <select
                      value={createCategory}
                      onChange={(e) => setCreateCategory(e.target.value)}
                      className="text-sm bg-slate-100/60 border-none outline-none rounded-xl px-3 py-2.5 font-semibold text-slate-700"
                    >
                      <option value="focused">💻 Focused</option>
                      <option value="stressed">🍃 Stressed / Calming</option>
                      <option value="lonely">🫂 Lonely / Supportive</option>
                      <option value="exploring">🚀 Exploring / Science</option>
                    </select>
                  </div>
                  <textarea
                    value={createDesc}
                    onChange={(e) => setCreateDesc(e.target.value)}
                    placeholder="Short description of the group theme..."
                    rows={2}
                    className="w-full text-sm bg-slate-100/60 border-none outline-none rounded-xl px-3 py-2.5 resize-none"
                  />
                  <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => setIsCreating(false)}
                      className="text-xs font-bold text-slate-500 px-3 py-2 hover:bg-slate-50 rounded-xl"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      style={{ backgroundColor: activeTheme.accent }}
                      className="text-white font-bold text-xs px-4 py-2 rounded-xl"
                    >
                      Launch Group
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>

            {/* List Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {communities.map(com => (
                <div 
                  key={com.id} 
                  onClick={() => setActiveCommunityId(com.id)}
                  className="bg-white/70 backdrop-blur-md rounded-3xl border border-slate-200/50 p-6 shadow-sm flex flex-col justify-between gap-5 hover:shadow-md transition-shadow cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-900/5 border border-slate-900/10 text-slate-500 rounded-md capitalize">
                        {com.category}
                      </span>
                      <span className="text-xs text-slate-400 font-semibold">{com.membersCount} members</span>
                    </div>
                    <h3 className="font-bold text-slate-900 mt-3.5 text-base leading-snug">{com.name}</h3>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed">{com.description}</p>
                  </div>

                  <div className="flex gap-2 items-center border-t border-slate-100/50 pt-4 mt-2">
                    <button
                      onClick={(e) => handleToggleJoin(com.id, e)}
                      className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl font-bold text-xs border transition-all ${
                        com.joined 
                          ? 'bg-slate-900 border-slate-900 text-white shadow-sm' 
                          : 'bg-white border-slate-200 hover:border-slate-300 text-slate-700'
                      }`}
                    >
                      {com.joined ? (
                        <>
                          <UserCheck className="w-4 h-4" />
                          <span>Joined</span>
                        </>
                      ) : (
                        <>
                          <UserPlus className="w-4 h-4" />
                          <span>Join Community</span>
                        </>
                      )}
                    </button>
                    <button className="p-2.5 rounded-xl bg-slate-900/5 hover:bg-slate-900/10 text-slate-600 border border-slate-900/5">
                      <MessageSquare className="w-4.5 h-4.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ) : (
          /* 2. SPECIFIC COMMUNITY DASHBOARD VIEW */
          selectedCommunity && (
            <motion.div
              key="details"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex flex-col gap-6"
            >
              {/* Detail Header */}
              <div className="bg-white/60 border border-slate-200/50 backdrop-blur-sm p-6 rounded-3xl flex flex-col gap-4">
                <button
                  onClick={() => setActiveCommunityId(null)}
                  className="flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-slate-950 transition-colors self-start"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Back to Communities</span>
                </button>
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900 leading-tight">{selectedCommunity.name}</h2>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">{selectedCommunity.description}</p>
                  </div>
                  <button
                    onClick={(e) => handleToggleJoin(selectedCommunity.id, e)}
                    className={`flex items-center gap-1.5 py-2.5 px-4 rounded-xl font-bold text-xs border transition-all ${
                      selectedCommunity.joined 
                        ? 'bg-slate-900 border-slate-900 text-white shadow-sm' 
                        : 'bg-white border-slate-200 hover:border-slate-300 text-slate-700'
                    }`}
                  >
                    {selectedCommunity.joined ? (
                      <>
                        <UserCheck className="w-4 h-4" />
                        <span>Joined ({selectedCommunity.membersCount})</span>
                      </>
                    ) : (
                      <>
                        <UserPlus className="w-4 h-4" />
                        <span>Join Group ({selectedCommunity.membersCount})</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Sub tabs */}
                <div className="flex gap-2 border-t border-slate-100 pt-4 mt-2">
                  {[
                    { id: 'feed', label: 'Discussions', icon: BookOpen },
                    { id: 'chat', label: 'Community Chat', icon: MessageSquare },
                    { id: 'events', label: 'Events', icon: Calendar },
                    { id: 'members', label: 'Members', icon: Users }
                  ].map(tab => {
                    const Icon = tab.icon;
                    const isSelected = communityTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setCommunityTab(tab.id as any)}
                        className={`flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-xl transition-all ${
                          isSelected
                            ? 'bg-slate-900 text-white shadow-sm'
                            : 'text-slate-500 hover:bg-slate-900/5'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Sub tab details rendering */}
              <div className="w-full">
                {/* DISCUSSIONS TAB */}
                {communityTab === 'feed' && (
                  <div className="flex flex-col gap-6">
                    {/* Create thread form */}
                    {selectedCommunity.joined ? (
                      <form onSubmit={(e) => handleCreateDiscussion(e, selectedCommunity.id)} className="bg-white/70 backdrop-blur-md rounded-2xl border border-slate-200/50 p-5 shadow-sm flex flex-col gap-4">
                        <h3 className="font-bold text-xs text-slate-800 uppercase tracking-wider">Start a Discussion</h3>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={discussionTitle}
                            onChange={(e) => setDiscussionTitle(e.target.value)}
                            placeholder="What is your discussion topic? Ask a question..."
                            className="flex-1 text-sm bg-slate-50 border-none outline-none rounded-xl px-4 py-3"
                          />
                          <button
                            type="submit"
                            style={{ backgroundColor: activeTheme.accent }}
                            className="text-white font-bold text-xs px-5 py-3 rounded-xl hover:scale-102 transition-transform shadow-sm"
                          >
                            Post Topic
                          </button>
                        </div>
                      </form>
                    ) : (
                      <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-4 text-center text-amber-800 font-semibold text-xs">
                        ⚠️ You must join this community to write topics and discuss details.
                      </div>
                    )}

                    {/* Discussions List */}
                    <div className="flex flex-col gap-4">
                      {selectedCommunity.discussions.length > 0 ? (
                        selectedCommunity.discussions.map(disc => (
                          <div key={disc.id} className="bg-white/70 backdrop-blur-md rounded-2xl border border-slate-200/50 p-5 shadow-sm flex items-center justify-between gap-6 hover:shadow-md transition-shadow">
                            <div>
                              <h4 className="font-bold text-slate-950 text-sm leading-snug">{disc.title}</h4>
                              <div className="flex items-center gap-3 text-[10px] text-slate-400 font-bold uppercase mt-2.5">
                                <span>By {disc.author}</span>
                                <span>•</span>
                                <span>{disc.date}</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold flex-shrink-0">
                              <MessageSquare className="w-4.5 h-4.5" />
                              <span>{disc.replies} replies</span>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="bg-white/40 border border-slate-200/50 p-8 text-center rounded-2xl text-slate-400 text-xs">
                          No discussions launched yet. Start the first topic!
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* COMMUNITY CHAT TAB */}
                {communityTab === 'chat' && (
                  <div className="bg-white/70 backdrop-blur-md rounded-3xl border border-slate-200/50 h-[450px] overflow-hidden shadow-sm flex flex-col justify-between">
                    {/* Chat Messages */}
                    <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-3.5 bg-slate-50/20">
                      {selectedCommunity.chats.map(msg => (
                        <div key={msg.id} className="flex flex-col gap-1 text-xs">
                          <div className="flex items-center gap-2">
                            <span className="font-extrabold text-slate-800">{msg.sender}</span>
                            <span className="text-slate-400 text-[9px]">{msg.time}</span>
                          </div>
                          <p className="bg-white border border-slate-100 rounded-xl px-3.5 py-2.5 text-slate-700 leading-normal font-medium max-w-[80%] self-start">
                            {msg.text}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Chat Input */}
                    {selectedCommunity.joined ? (
                      <form onSubmit={(e) => handleSendChatMessage(e, selectedCommunity.id)} className="p-3 border-t border-slate-200/50 bg-white/50 flex items-center gap-2">
                        <input
                          type="text"
                          value={chatInput}
                          onChange={(e) => setChatInput(e.target.value)}
                          placeholder="Send a message to community chat..."
                          className="flex-1 text-sm bg-slate-100 border-none outline-none rounded-xl px-4 py-2.5"
                        />
                        <button
                          type="submit"
                          style={{ backgroundColor: activeTheme.accent }}
                          className="text-white font-bold text-xs px-5 py-2.5 rounded-xl hover:scale-102 transition-transform shadow-sm"
                        >
                          Send
                        </button>
                      </form>
                    ) : (
                      <div className="bg-amber-500/10 border-t border-amber-500/20 p-4 text-center text-amber-800 font-semibold text-xs">
                        ⚠️ Join community to chat with other members.
                      </div>
                    )}
                  </div>
                )}

                {/* EVENTS TAB */}
                {communityTab === 'events' && (
                  <div className="flex flex-col gap-4">
                    {selectedCommunity.events.length > 0 ? (
                      selectedCommunity.events.map(ev => (
                        <div key={ev.id} className="bg-white/70 backdrop-blur-md rounded-2xl border border-slate-200/50 p-5 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                          <div className="flex items-start gap-4">
                            <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center flex-shrink-0">
                              <Calendar className="w-5.5 h-5.5" />
                            </div>
                            <div>
                              <h4 className="font-bold text-slate-950 text-sm leading-snug">{ev.title}</h4>
                              <div className="flex items-center gap-3 text-[10px] text-slate-400 font-bold uppercase mt-2">
                                <span className="flex items-center gap-1">
                                  <Clock className="w-3 h-3" />
                                  <span>{ev.date} @ {ev.time}</span>
                                </span>
                                <span>•</span>
                                <span>{ev.rsvps} attending</span>
                              </div>
                            </div>
                          </div>

                          {selectedCommunity.joined ? (
                            <button
                              onClick={() => handleToggleRsvp(selectedCommunity.id, ev.id)}
                              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl font-bold text-xs border transition-all ${
                                ev.attending
                                  ? 'bg-emerald-500 border-emerald-500 text-white shadow-sm'
                                  : 'bg-white border-slate-200 hover:border-slate-300 text-slate-700'
                              }`}
                            >
                              {ev.attending ? (
                                <>
                                  <CheckCircle className="w-4 h-4" />
                                  <span>Going</span>
                                </>
                              ) : (
                                <span>RSVP</span>
                              )}
                            </button>
                          ) : (
                            <button disabled className="px-4 py-2 border border-slate-200 rounded-xl text-slate-400 text-xs font-bold bg-slate-50 cursor-not-allowed">
                              Join Group to RSVP
                            </button>
                          )}
                        </div>
                      ))
                    ) : (
                      <div className="bg-white/40 border border-slate-200/50 p-8 text-center rounded-2xl text-slate-400 text-xs">
                        No upcoming events scheduled. Check back soon!
                      </div>
                    )}
                  </div>
                )}

                {/* MEMBERS TAB */}
                {communityTab === 'members' && (
                  <div className="bg-white/70 backdrop-blur-md rounded-2xl border border-slate-200/50 p-5 shadow-sm flex flex-col gap-4">
                    <h3 className="font-bold text-xs text-slate-800 uppercase tracking-wider">Group Directory</h3>
                    <div className="flex flex-col gap-2.5">
                      {selectedCommunity.members.map(member => (
                        <div key={member.name} className="flex items-center justify-between bg-slate-50/30 p-3 rounded-xl border border-slate-100/50">
                          <div className="flex items-center gap-3">
                            <div className="relative w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-700 text-xs">
                              {member.name.charAt(0)}
                              {member.online && (
                                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border border-white" />
                              )}
                            </div>
                            <div>
                              <h4 className="font-bold text-xs text-slate-800 leading-tight">{member.name}</h4>
                              <span className="text-[9px] text-slate-400 font-bold uppercase">{member.role}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )
        )}
      </AnimatePresence>
    </div>
  );
}