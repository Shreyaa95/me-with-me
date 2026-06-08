'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useMoodStore, MOOD_THEMES } from '@/features/mood-detector/store';
import { 
  MessageSquare, 
  Send, 
  Smile, 
  Image as ImageIcon, 
  Mic, 
  MicOff, 
  PhoneOff,
  Users, 
  Circle,
  Plus,
  Paperclip,
  CheckCheck,
  Headphones,
  Loader2
} from 'lucide-react';
import Image from 'next/image';

interface Message {
  id: string;
  sender: 'me' | 'them';
  senderName: string;
  text: string;
  mediaUrl?: string;
  reactions: string[]; // List of emojis attached
  time: string;
}

interface ChatRoom {
  id: string;
  name: string;
  type: 'dm' | 'group' | 'voice';
  username?: string;
  lastMsg: string;
  online: boolean;
  typing: boolean;
  participantsCount?: number;
  activeSpeakers?: string[];
}

export default function ChatPage() {
  const { mood } = useMoodStore();
  const activeTheme = MOOD_THEMES[mood];

  const [activeTab, setActiveTab] = useState<'dm' | 'group' | 'voice'>('dm');
  const [activeRoomId, setActiveRoomId] = useState('dm-1');
  const [inputText, setInputText] = useState('');
  const [mediaUrlInput, setMediaUrlInput] = useState('');
  const [showMediaForm, setShowMediaForm] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  // Voice state
  const [isInVoiceRoom, setIsInVoiceRoom] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  // Chatrooms & Channels database
  const [chatRooms, setChatRooms] = useState<ChatRoom[]>([
    { id: 'dm-1', name: 'Alice Dev', type: 'dm', username: '@alice_dev', lastMsg: 'It is super fast, the server...', online: true, typing: false },
    { id: 'dm-2', name: 'Anatoly Prystai', type: 'dm', username: '@anatoly', lastMsg: 'Let me know if you need the ambient files', online: false, typing: false },
    { id: 'dm-3', name: 'Sarah Jenkins', type: 'dm', username: '@sarah_j', lastMsg: 'Thanks for checking in today!', online: true, typing: false },
    
    { id: 'group-1', name: 'TS Wizards Coding Lab', type: 'group', lastMsg: 'Alice: Strict null checks saved us 5 hours...', online: true, typing: false, participantsCount: 8 },
    { id: 'group-2', name: 'Calm Breathing Circle', type: 'group', lastMsg: 'Zen: Daily meditation live session at 8am', online: true, typing: false, participantsCount: 15 },
    
    { id: 'voice-1', name: 'TS Coding Audio Lounge', type: 'voice', lastMsg: 'Click to join audio channel', online: true, typing: false, participantsCount: 3, activeSpeakers: ['Alice Dev', 'Nick Shelburne'] },
    { id: 'voice-2', name: 'Relaxing soundscape room', type: 'voice', lastMsg: 'Click to join audio channel', online: true, typing: false, participantsCount: 1, activeSpeakers: [] }
  ]);

  // Messages database categorized by room ID
  const [messagesDb, setMessagesDb] = useState<Record<string, Message[]>>({
    'dm-1': [
      { id: 'm1', sender: 'them', senderName: 'Alice Dev', text: 'Hey Bogdan! Did you check out that new coding tutorial on Next.js 15?', reactions: ['👍'], time: '10:30 AM' },
      { id: 'm2', sender: 'me', senderName: 'Bogdan Nikitin', text: 'Not yet, I am currently working on the mood detection layout. How is the speed?', reactions: [], time: '10:32 AM' },
      { id: 'm3', sender: 'them', senderName: 'Alice Dev', text: 'It is super fast, the server response times are under 100ms!', reactions: ['🔥', '😂'], time: '10:35 AM' }
    ],
    'dm-2': [
      { id: 'm4', sender: 'them', senderName: 'Anatoly Prystai', text: 'Hello! I uploaded some new calming rain ambient tracks to S3.', reactions: [], time: 'Yesterday' }
    ],
    'dm-3': [
      { id: 'm5', sender: 'them', senderName: 'Sarah Jenkins', text: 'Thanks for checking in today! It means a lot.', reactions: ['❤️'], time: 'Yesterday' }
    ],
    'group-1': [
      { id: 'mg1', sender: 'them', senderName: 'Alice Dev', text: 'Strict null checks saved us 5 hours of debugging today.', reactions: ['👍'], time: '09:12 AM' },
      { id: 'mg2', sender: 'them', senderName: 'Nick Shelburne', text: 'Absolutely, strict compile-checks prevent runtime crashes.', reactions: ['🔥'], time: '09:15 AM' }
    ],
    'group-2': [
      { id: 'mg3', sender: 'them', senderName: 'Zen Mind', text: 'Daily meditation live session at 8am in the calm communities panel.', reactions: ['🍃'], time: 'Yesterday' }
    ]
  });

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messagesDb, activeRoomId, isTyping]);

  const activeRoom = chatRooms.find(r => r.id === activeRoomId);
  const activeMessages = messagesDb[activeRoomId] || [];

  // Handle typing indicator simulation
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputText(e.target.value);
    if (!isTyping && e.target.value.length > 0) {
      setIsTyping(true);
      // Simulate typing timer
      setTimeout(() => {
        setIsTyping(false);
      }, 2000);
    }
  };

  // Send Message
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() && !mediaUrlInput.trim()) return;

    const newMsg: Message = {
      id: Math.random().toString(36).substring(7),
      sender: 'me',
      senderName: 'Bogdan Nikitin',
      text: inputText.trim(),
      mediaUrl: mediaUrlInput.trim() || undefined,
      reactions: [],
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessagesDb(prev => ({
      ...prev,
      [activeRoomId]: [...(prev[activeRoomId] || []), newMsg]
    }));

    setInputText('');
    setMediaUrlInput('');
    setShowMediaForm(false);

    // Simulate typing & automatic response engine
    if (activeRoom?.type === 'dm') {
      setTimeout(() => {
        // Toggle typing state on conversation partner
        setChatRooms(prev => 
          prev.map(r => r.id === activeRoomId ? { ...r, typing: true } : r)
        );

        setTimeout(() => {
          const companionResponse: Message = {
            id: Math.random().toString(36).substring(7),
            sender: 'them',
            senderName: activeRoom.name,
            text: `Awesome! I received your message. Let's build out the rest of the mood dashboard.`,
            reactions: [],
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          };

          setMessagesDb(prev => ({
            ...prev,
            [activeRoomId]: [...(prev[activeRoomId] || []), companionResponse]
          }));

          setChatRooms(prev => 
            prev.map(r => r.id === activeRoomId ? { ...r, typing: false, lastMsg: companionResponse.text } : r)
          );
        }, 1500);
      }, 800);
    }
  };

  // Add Emoji Reaction to Message
  const handleAddReaction = (messageId: string, emoji: string) => {
    setMessagesDb(prev => ({
      ...prev,
      [activeRoomId]: prev[activeRoomId].map(msg => {
        if (msg.id === messageId) {
          const exists = msg.reactions.includes(emoji);
          const newReactions = exists 
            ? msg.reactions.filter(r => r !== emoji) 
            : [...msg.reactions, emoji];
          return {
            ...msg,
            reactions: newReactions
          };
        }
        return msg;
      })
    }));
  };

  // Switch Room Tab
  const handleTabChange = (tab: 'dm' | 'group' | 'voice') => {
    setActiveTab(tab);
    const firstRoom = chatRooms.find(r => r.type === tab);
    if (firstRoom) {
      setActiveRoomId(firstRoom.id);
    }
  };

  return (
    <div className="w-full flex bg-white/70 backdrop-blur-md rounded-3xl border border-slate-200/50 h-[600px] overflow-hidden shadow-sm">
      {/* 1. CHATROOMS LIST PANEL */}
      <div className="w-80 border-r border-slate-200/50 flex flex-col">
        {/* Tab Headers */}
        <div className="p-4 border-b border-slate-100 flex gap-1 bg-white/50">
          {[
            { id: 'dm', label: 'DMs', icon: MessageSquare },
            { id: 'group', label: 'Groups', icon: Users },
            { id: 'voice', label: 'Voice', icon: Headphones }
          ].map(tab => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id as any)}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold transition-all ${
                  isSelected 
                    ? 'bg-slate-900 text-white shadow-sm' 
                    : 'text-slate-500 hover:bg-slate-100/50'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Channels scroll container */}
        <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-2">
          {chatRooms
            .filter(room => room.type === activeTab)
            .map(room => {
              const isSelected = activeRoomId === room.id;
              return (
                <div
                  key={room.id}
                  onClick={() => {
                    setActiveRoomId(room.id);
                    if (room.type !== 'voice') setIsInVoiceRoom(false);
                  }}
                  className={`flex items-center justify-between p-3 rounded-2xl cursor-pointer transition-all ${
                    isSelected 
                      ? 'bg-slate-900 text-white shadow-sm' 
                      : 'hover:bg-slate-100/50 text-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="relative w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-700 text-xs">
                      {room.name.charAt(0)}
                      {room.online && room.type !== 'voice' && (
                        <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white" />
                      )}
                      {room.type === 'voice' && (
                        <span className="absolute bottom-0 right-0 w-3 h-3 bg-indigo-500 rounded-full border-2 border-white" />
                      )}
                    </div>
                    <div>
                      <h4 className="font-bold text-xs leading-tight">{room.name}</h4>
                      <p className={`text-[10px] truncate max-w-[140px] mt-0.5 ${
                        isSelected ? 'text-slate-300' : 'text-slate-400'
                      }`}>
                        {room.typing ? 'Typing...' : room.lastMsg}
                      </p>
                    </div>
                  </div>
                  {room.participantsCount && (
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                      isSelected ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                    }`}>
                      {room.participantsCount}
                    </span>
                  )}
                </div>
              );
            })}
        </div>
      </div>

      {/* 2. CHAT THREAD WORKSPACE */}
      <div className="flex-1 flex flex-col bg-slate-50/30 relative">
        {activeRoom ? (
          <>
            {/* Thread Header */}
            <div className="p-4 border-b border-slate-100 bg-white/50 flex items-center justify-between z-10">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-700 text-xs">
                  {activeRoom.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-xs leading-tight">{activeRoom.name}</h4>
                  <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider flex items-center gap-1.5">
                    {activeRoom.type === 'dm' && (
                      <>
                        <Circle className={`w-2 h-2 fill-current ${activeRoom.online ? 'text-emerald-500' : 'text-slate-300'}`} />
                        <span>{activeRoom.online ? 'Online' : 'Offline'}</span>
                      </>
                    )}
                    {activeRoom.type === 'group' && <span>Group Chat</span>}
                    {activeRoom.type === 'voice' && <span>Voice Room</span>}
                  </span>
                </div>
              </div>

              {activeRoom.type === 'voice' && !isInVoiceRoom && (
                <button
                  onClick={() => setIsInVoiceRoom(true)}
                  style={{ backgroundColor: activeTheme.accent }}
                  className="text-white font-bold text-xs px-4 py-2 rounded-xl hover:scale-102 transition-transform shadow-sm"
                >
                  Join Channel
                </button>
              )}
            </div>

            {/* MAIN ACTIVE SCREEN PANEL */}
            <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-4">
              
              {/* VOICE ROOM VIEW OVERLAY */}
              {activeRoom.type === 'voice' && isInVoiceRoom ? (
                <div className="flex-1 flex flex-col items-center justify-center gap-6">
                  <div className="w-20 h-20 rounded-full bg-indigo-500/10 border-2 border-indigo-400 flex items-center justify-center text-indigo-500 animate-pulse">
                    <Headphones className="w-9 h-9" />
                  </div>
                  <div className="text-center">
                    <h3 className="font-bold text-slate-900">Connected to Voice Lounge</h3>
                    <p className="text-xs text-slate-400 mt-1">Participants are speaking in real-time.</p>
                  </div>

                  {/* Active Speakers waveform visualizer cards */}
                  <div className="flex gap-4 items-center">
                    {['Alice Dev', 'Nick Shelburne', 'Bogdan Nikitin'].map(speaker => {
                      const isTalking = activeRoom.activeSpeakers?.includes(speaker) || (speaker === 'Bogdan Nikitin' && !isMuted);
                      return (
                        <div key={speaker} className="flex flex-col items-center gap-2">
                          <div className={`relative w-12 h-12 rounded-full bg-slate-200 border-2 flex items-center justify-center text-xs font-bold ${
                            isTalking ? 'border-emerald-500 scale-105 shadow-md' : 'border-white'
                          }`}>
                            {speaker.charAt(0)}
                            {isTalking && (
                              <div className="absolute -bottom-1 flex gap-0.5 justify-center w-full">
                                <span className="w-1 h-3 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                                <span className="w-1 h-4 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: '0.3s' }} />
                                <span className="w-1 h-3 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: '0.5s' }} />
                              </div>
                            )}
                          </div>
                          <span className="text-[10px] font-bold text-slate-500">{speaker.split(' ')[0]}</span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Control triggers */}
                  <div className="flex gap-4 items-center mt-4">
                    <button
                      onClick={() => setIsMuted(!isMuted)}
                      className={`p-3.5 rounded-full border shadow-sm transition-all ${
                        isMuted 
                          ? 'bg-red-500 text-white border-red-500 hover:bg-red-600' 
                          : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                    </button>
                    <button
                      onClick={() => {
                        setIsInVoiceRoom(false);
                        setIsMuted(false);
                      }}
                      className="p-3.5 rounded-full bg-red-600 text-white border border-red-600 hover:bg-red-700 shadow-md transition-all"
                    >
                      <PhoneOff className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ) : activeRoom.type === 'voice' ? (
                /* Disconnected Voice lounge panel */
                <div className="flex-1 flex flex-col items-center justify-center text-center text-slate-400 gap-2">
                  <Headphones className="w-12 h-12 text-slate-300" />
                  <h4 className="font-bold text-slate-700 mt-2">Audio Discussions Lobby</h4>
                  <p className="text-xs max-w-[280px]">Join the voice channel to discuss technology, learn, or relax together.</p>
                </div>
              ) : (
                /* REGULAR DMs & GROUPS CHAT MESSAGES */
                <>
                  {activeMessages.map((msg) => {
                    const isMe = msg.sender === 'me';
                    return (
                      <div
                        key={msg.id}
                        className={`flex ${isMe ? 'justify-end' : 'justify-start'} group relative`}
                      >
                        <div className="flex flex-col gap-1 max-w-[70%]">
                          {/* Sender name on groups */}
                          {!isMe && activeRoom.type === 'group' && (
                            <span className="text-[10px] font-bold text-slate-500 mb-0.5 ml-1">
                              {msg.senderName}
                            </span>
                          )}

                          {/* Message Bubble Card */}
                          <div className={`px-4 py-2.5 rounded-2xl text-sm relative ${
                            isMe
                              ? 'bg-slate-900 text-white rounded-br-none'
                              : 'bg-white text-slate-800 border border-slate-200/50 rounded-bl-none shadow-sm'
                          }`}>
                            {msg.text}

                            {/* Media attachment */}
                            {msg.mediaUrl && (
                              <div className="relative w-48 h-32 rounded-xl overflow-hidden mt-2 shadow-inner border border-slate-100">
                                <Image
                                  src={msg.mediaUrl}
                                  alt="Shared Media"
                                  fill
                                  className="object-cover"
                                />
                              </div>
                            )}

                            {/* Emojis Reactions list display */}
                            {msg.reactions.length > 0 && (
                              <div className="absolute -bottom-2.5 right-2 flex gap-0.5 bg-white border border-slate-100 rounded-full px-1.5 py-0.5 shadow-sm text-xs z-10">
                                {msg.reactions.map((emoji, idx) => (
                                  <span key={idx}>{emoji}</span>
                                ))}
                              </div>
                            )}
                          </div>

                          {/* Reactions Emoji Picker Panel (Visible on Hover) */}
                          <div className={`absolute top-0 -translate-y-8 flex gap-1 bg-white border border-slate-200/50 rounded-full p-1 shadow-md z-30 opacity-0 group-hover:opacity-100 transition-opacity ${
                            isMe ? 'right-0' : 'left-0'
                          }`}>
                            {['❤️', '😂', '👍', '😮', '😢'].map(emoji => (
                              <button
                                key={emoji}
                                onClick={() => handleAddReaction(msg.id, emoji)}
                                className="hover:scale-125 transition-transform px-1 text-sm"
                              >
                                {emoji}
                              </button>
                            ))}
                          </div>

                          {/* Meta time / delivery ticks */}
                          <div className={`flex items-center gap-1 mt-1 ${isMe ? 'justify-end' : 'justify-start'}`}>
                            <span className="text-[9px] text-slate-400 font-semibold">{msg.time}</span>
                            {isMe && <CheckCheck className="w-3 h-3 text-slate-400" />}
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {/* Partner Typing indicator bubble */}
                  {activeRoom.typing && (
                    <div className="flex justify-start">
                      <div className="bg-white text-slate-500 border border-slate-200/50 px-4 py-2.5 rounded-2xl rounded-bl-none shadow-sm text-xs flex items-center gap-1.5 font-bold">
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>{activeRoom.name} is typing...</span>
                      </div>
                    </div>
                  )}

                  <div ref={chatEndRef} />
                </>
              )}
            </div>

            {/* 3. INPUT BAR (DMs & Groups only) */}
            {activeRoom.type !== 'voice' && (
              <div className="p-3 border-t border-slate-200/50 bg-white/50 flex flex-col gap-2 z-10">
                {/* Media Attachment Link Form */}
                <AnimatePresence>
                  {showMediaForm && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="flex gap-2 overflow-hidden pb-1"
                    >
                      <input
                        type="text"
                        value={mediaUrlInput}
                        onChange={(e) => setMediaUrlInput(e.target.value)}
                        placeholder="Paste image/media link..."
                        className="flex-1 text-xs bg-slate-100 border-none outline-none rounded-xl px-3 py-2 text-slate-700 font-semibold"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Primary controls */}
                <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowMediaForm(!showMediaForm)}
                    className={`p-2.5 rounded-xl border transition-colors ${
                      showMediaForm 
                        ? 'bg-slate-900 border-slate-900 text-white' 
                        : 'bg-white border-slate-200 hover:border-slate-300 text-slate-500'
                    }`}
                  >
                    <Paperclip className="w-4 h-4" />
                  </button>
                  <input
                    type="text"
                    value={inputText}
                    onChange={handleInputChange}
                    placeholder="Type a message..."
                    className="flex-1 text-sm bg-slate-100 border-none outline-none rounded-xl px-4 py-3"
                  />
                  <button
                    type="submit"
                    style={{ backgroundColor: activeTheme.accent }}
                    className="text-white font-bold text-xs px-5 py-3 rounded-xl hover:scale-102 transition-transform shadow-sm"
                  >
                    Send
                  </button>
                </form>
              </div>
            )}
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center text-slate-400 gap-2">
            <MessageSquare className="w-12 h-12 text-slate-300 animate-pulse" />
            <h4 className="font-bold text-slate-700">No active thread</h4>
            <p className="text-xs">Select a contact or join a group chat room to start talking.</p>
          </div>
        )}
      </div>
    </div>
  );
}