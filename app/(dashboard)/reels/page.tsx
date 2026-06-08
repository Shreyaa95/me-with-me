'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Heart, 
  MessageCircle, 
  Share2, 
  Bookmark, 
  Volume2, 
  VolumeX, 
  Play, 
  Sparkles,
  UserCheck,
  UserPlus,
  Loader2
} from 'lucide-react';
import { useMoodStore, MOOD_THEMES, MoodType } from '@/features/mood-detector/store';
import Image from 'next/image';

interface ReelVideo {
  id: string;
  url: string;
  creator: {
    name: string;
    username: string;
    avatar: string;
  };
  description: string;
  mood: MoodType;
  likes: number;
  comments: number;
  tags: string[];
}

export default function ReelsPage() {
  const { mood } = useMoodStore();
  const activeTheme = MOOD_THEMES[mood];

  const [muted, setMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [likedReels, setLikedReels] = useState<Record<string, boolean>>({});
  const [savedReels, setSavedReels] = useState<Record<string, boolean>>({});
  const [followedCreators, setFollowedCreators] = useState<Record<string, boolean>>({});
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  // Core database of source clips
  const sourceReels: Record<MoodType, ReelVideo[]> = {
    stressed: [
      {
        id: 'r-stressed-1',
        url: 'https://assets.mixkit.co/videos/preview/mixkit-forest-stream-in-the-sunlight-529-large.mp4',
        creator: { name: 'Zen Nature', username: '@zen_nature', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80' },
        description: 'Take 30 seconds to focus on this calming forest stream. Let the tension flow out of your body. 🍃',
        mood: 'stressed',
        likes: 1240,
        comments: 89,
        tags: ['#mindfulness', '#calm', '#forest']
      },
      {
        id: 'r-stressed-2',
        url: 'https://assets.mixkit.co/videos/preview/mixkit-soft-ocean-waves-crashing-on-shore-1505-large.mp4',
        creator: { name: 'Ocean Breathe', username: '@ocean_breathe', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80' },
        description: 'Sync your breath with the waves. Inhale as they rise, exhale as they fall.',
        mood: 'stressed',
        likes: 890,
        comments: 45,
        tags: ['#relaxation', '#ocean', '#breath']
      }
    ],
    focused: [
      {
        id: 'r-focused-1',
        url: 'https://assets.mixkit.co/videos/preview/mixkit-typing-on-a-computer-keyboard-close-up-12345-large.mp4',
        creator: { name: 'Code Master', username: '@codemaster', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80' },
        description: 'Focused coding session. Bundling Next.js 15 apps dynamically. Let’s build something incredible today!',
        mood: 'focused',
        likes: 954,
        comments: 120,
        tags: ['#developer', '#coding', '#typescript']
      },
      {
        id: 'r-focused-2',
        url: 'https://assets.mixkit.co/videos/preview/mixkit-close-up-of-hands-writing-in-a-notebook-41804-large.mp4',
        creator: { name: 'Study Focus', username: '@study_focus', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80' },
        description: 'Active recall studying. Retain 80% of what you read using the Feynman technique.',
        mood: 'focused',
        likes: 540,
        comments: 67,
        tags: ['#studytips', '#focus', '#learning']
      }
    ],
    happy: [
      {
        id: 'r-happy-1',
        url: 'https://assets.mixkit.co/videos/preview/mixkit-young-woman-running-in-a-wildflower-field-42416-large.mp4',
        creator: { name: 'Happy Soul', username: '@happysoul', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80' },
        description: 'Chasing sunsets and smiles in this wild field! Have a beautiful day everyone! 🌸🌞',
        mood: 'happy',
        likes: 3420,
        comments: 198,
        tags: ['#happiness', '#joy', '#summer']
      }
    ],
    lonely: [
      {
        id: 'r-lonely-1',
        url: 'https://assets.mixkit.co/videos/preview/mixkit-pouring-hot-tea-into-a-cup-43187-large.mp4',
        creator: { name: 'Cozy Corner', username: '@cozy_corner', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80' },
        description: 'Making a warm cup of chamomile tea for you. Sit down and chat. We are here together. ☕🫂',
        mood: 'lonely',
        likes: 1540,
        comments: 324,
        tags: ['#wellness', '#cozy', '#connection']
      }
    ],
    relaxed: [
      {
        id: 'r-relaxed-1',
        url: 'https://assets.mixkit.co/videos/preview/mixkit-playing-dj-music-controller-close-up-34426-large.mp4',
        creator: { name: 'DJ Beat', username: '@djbeat', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80' },
        description: 'Wind down with this synthwave lounge mix. Perfect for coding, reading, or relaxing. 🎛️🧘',
        mood: 'relaxed',
        likes: 5400,
        comments: 310,
        tags: ['#synthwave', '#lounge', '#relax']
      }
    ],
    curious: [
      {
        id: 'r-curious-1',
        url: 'https://assets.mixkit.co/videos/preview/mixkit-stars-and-nebula-in-space-deep-exploration-32986-large.mp4',
        creator: { name: 'Space Exploration', username: '@space_explorer', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80' },
        description: 'Journeying through the Helix Nebula. It is located 700 light-years away in the constellation Aquarius. 🚀🪐',
        mood: 'curious',
        likes: 4120,
        comments: 289,
        tags: ['#cosmology', '#hubble', '#space']
      }
    ],
    motivated: [
      {
        id: 'r-motivated-1',
        url: 'https://assets.mixkit.co/videos/preview/mixkit-young-woman-running-in-a-wildflower-field-42416-large.mp4',
        creator: { name: 'Goal Achievers', username: '@goals_hq', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80' },
        description: 'Set your targets, wake up early, and make it happen. Every step counts! 🔥📈',
        mood: 'motivated',
        likes: 2304,
        comments: 112,
        tags: ['#motivation', '#goals', '#success']
      }
    ],
    relax: [
      {
        id: 'r-relax-1',
        url: 'https://assets.mixkit.co/videos/preview/mixkit-forest-stream-in-the-sunlight-529-large.mp4',
        creator: { name: 'Nature Relax', username: '@nature_relax', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80' },
        description: 'Peaceful forest stream to calm your mind. Let the gentle sounds wash over you. 🍃',
        mood: 'relax',
        likes: 1890,
        comments: 145,
        tags: ['#nature', '#relax', '#peace']
      }
    ],
    exploration: [
      {
        id: 'r-exploration-1',
        url: 'https://assets.mixkit.co/videos/preview/mixkit-stars-and-nebula-in-space-deep-exploration-32986-large.mp4',
        creator: { name: 'Space Explorer', username: '@space_explorer', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80' },
        description: 'Journeying through distant galaxies. The universe is vast and full of wonders. 🚀🪐',
        mood: 'exploration',
        likes: 3200,
        comments: 210,
        tags: ['#space', '#exploration', '#cosmos']
      }
    ],
    social: [
      {
        id: 'r-social-1',
        url: 'https://assets.mixkit.co/videos/preview/mixkit-young-woman-running-in-a-wildflower-field-42416-large.mp4',
        creator: { name: 'Community Builder', username: '@community_hq', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80' },
        description: 'Building connections and sharing moments. Community is what makes us stronger together. 💜',
        mood: 'social',
        likes: 2150,
        comments: 178,
        tags: ['#community', '#social', '#connection']
      }
    ]
  };

  // State to hold the active stream of reels (which expands infinitely)
  const [reelsStream, setReelsStream] = useState<ReelVideo[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  // Reset stream when user switches mood
  useEffect(() => {
    const initialClips = sourceReels[mood] || [];
    setReelsStream(initialClips);
    setActiveIndex(0);
    setIsPlaying(true);
    if (containerRef.current) {
      containerRef.current.scrollTop = 0;
    }
  }, [mood]);

  // Infinite Scroll Engine: Load more reels when active index gets close to the end
  useEffect(() => {
    if (reelsStream.length === 0) return;
    
    // Trigger loading of more clips when user is at the second-to-last video
    if (activeIndex >= reelsStream.length - 1) {
      setIsLoadingMore(true);
      
      setTimeout(() => {
        const baseClips = sourceReels[mood] || [];
        // Clone and assign new unique IDs to simulate incoming dynamic feed recommendations
        const newClips = baseClips.map((clip, idx) => ({
          ...clip,
          id: `${clip.id}-infinite-${Date.now()}-${idx}`
        }));
        
        setReelsStream(prev => [...prev, ...newClips]);
        setIsLoadingMore(false);
      }, 800); // Small delay to show a loading placeholder spinner
    }
  }, [activeIndex, reelsStream.length, mood]);

  // Video playback controller
  useEffect(() => {
    if (reelsStream.length === 0) return;

    const currentReelId = reelsStream[activeIndex]?.id;
    
    // Pause all videos, play only the active one
    Object.keys(videoRefs.current).forEach((key) => {
      const video = videoRefs.current[key];
      if (video) {
        if (key === currentReelId && isPlaying) {
          video.play().catch(() => {});
        } else {
          video.pause();
          video.currentTime = 0;
        }
      }
    });
  }, [activeIndex, isPlaying, reelsStream]);

  // Scroll handler that tracks snapping index natively
  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const container = e.currentTarget;
    const scrollPos = container.scrollTop;
    const height = container.clientHeight;
    
    // Calculate snapped index
    const index = Math.round(scrollPos / height);
    if (index !== activeIndex && index >= 0 && index < reelsStream.length) {
      setActiveIndex(index);
      setIsPlaying(true);
    }
  };

  const handleVideoClick = () => {
    setIsPlaying(!isPlaying);
  };

  const handleLike = (id: string) => {
    setLikedReels(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSave = (id: string) => {
    setSavedReels(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleFollow = (username: string) => {
    setFollowedCreators(prev => ({ ...prev, [username]: !prev[username] }));
  };

  return (
    <div className="w-full flex flex-col items-center gap-6">
      {/* Dynamic Header Info */}
      <div className="w-full max-w-md bg-white/60 border border-slate-200/50 backdrop-blur-sm px-5 py-3.5 rounded-2xl flex items-center justify-between shadow-sm">
        <div>
          <h2 className="font-bold text-slate-900 text-sm flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-slate-600 animate-spin" />
            <span>Mood-Adaptive Reels</span>
          </h2>
          <p className="text-[10px] text-slate-400 font-semibold uppercase mt-0.5">{mood} stream</p>
        </div>
        <button
          onClick={() => setMuted(!muted)}
          className="p-2 bg-slate-900 text-white rounded-xl hover:scale-105 transition-transform"
        >
          {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>
      </div>

      {/* INFINITE SCROLL CONTAINER (NATIVE CSS SNAP SCROLLING) */}
      <div className="relative w-[380px] h-[640px] bg-black rounded-3xl border border-slate-200/50 overflow-hidden shadow-2xl">
        {reelsStream.length > 0 ? (
          <div 
            ref={containerRef}
            onScroll={handleScroll}
            className="w-full h-full overflow-y-scroll snap-y snap-mandatory scrollbar-none flex flex-col"
            style={{ scrollBehavior: 'smooth' }}
          >
            {reelsStream.map((reel, index) => (
              <div 
                key={reel.id} 
                className="w-full h-full snap-start snap-always relative flex-shrink-0 flex items-center justify-center bg-zinc-950"
              >
                <video
                  ref={el => { videoRefs.current[reel.id] = el; }}
                  src={reel.url}
                  loop
                  muted={muted}
                  playsInline
                  onClick={handleVideoClick}
                  className="w-full h-full object-cover cursor-pointer"
                />

                {/* Play Indicator Overlay */}
                {activeIndex === index && !isPlaying && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30 pointer-events-none z-10">
                    <div className="w-16 h-16 rounded-full bg-white/25 flex items-center justify-center backdrop-blur-sm">
                      <Play className="w-8 h-8 text-white fill-current translate-x-0.5" />
                    </div>
                  </div>
                )}

                {/* Floating Side Action Panel */}
                <div className="absolute bottom-20 right-4 flex flex-col gap-4.5 z-20 items-center">
                  {/* Creator Follow Avatar */}
                  <div className="relative flex flex-col items-center">
                    <div className="relative w-11 h-11 rounded-full border-2 border-white overflow-hidden shadow-md">
                      <Image
                        src={reel.creator.avatar}
                        alt="Creator Avatar"
                        fill
                        sizes="44px"
                        className="object-cover"
                      />
                    </div>
                    <button 
                      onClick={() => handleFollow(reel.creator.username)}
                      className={`absolute -bottom-1.5 p-1 rounded-full text-white transition-all ${
                        followedCreators[reel.creator.username]
                          ? 'bg-emerald-500 hover:bg-emerald-600'
                          : 'bg-indigo-500 hover:bg-indigo-600'
                      }`}
                    >
                      {followedCreators[reel.creator.username] 
                        ? <UserCheck className="w-3.5 h-3.5" /> 
                        : <UserPlus className="w-3.5 h-3.5" />
                      }
                    </button>
                  </div>

                  {/* Like Button */}
                  <button 
                    onClick={() => handleLike(reel.id)}
                    className="flex flex-col items-center gap-1 hover:scale-105 transition-transform"
                  >
                    <div className={`w-11 h-11 rounded-full flex items-center justify-center shadow-lg border border-white/10 ${
                      likedReels[reel.id] 
                        ? 'bg-red-500 text-white' 
                        : 'bg-white/10 text-white backdrop-blur-sm hover:bg-white/20'
                    }`}>
                      <Heart className={`w-5 h-5 ${likedReels[reel.id] ? 'fill-current' : ''}`} />
                    </div>
                    <span className="text-[10px] text-white font-bold drop-shadow-md">
                      {reel.likes + (likedReels[reel.id] ? 1 : 0)}
                    </span>
                  </button>

                  {/* Comment Button */}
                  <button className="flex flex-col items-center gap-1 hover:scale-105 transition-transform">
                    <div className="w-11 h-11 rounded-full bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 flex items-center justify-center shadow-lg border border-white/10">
                      <MessageCircle className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] text-white font-bold drop-shadow-md">
                      {reel.comments}
                    </span>
                  </button>

                  {/* Save Button */}
                  <button 
                    onClick={() => handleSave(reel.id)}
                    className="flex flex-col items-center gap-1 hover:scale-105 transition-transform"
                  >
                    <div className={`w-11 h-11 rounded-full flex items-center justify-center shadow-lg border border-white/10 ${
                      savedReels[reel.id] 
                        ? 'bg-amber-500 text-white' 
                        : 'bg-white/10 text-white backdrop-blur-sm hover:bg-white/20'
                    }`}>
                      <Bookmark className={`w-5 h-5 ${savedReels[reel.id] ? 'fill-current' : ''}`} />
                    </div>
                    <span className="text-[10px] text-white font-bold drop-shadow-md">Save</span>
                  </button>

                  {/* Share Button */}
                  <button className="flex flex-col items-center gap-1 hover:scale-105 transition-transform">
                    <div className="w-11 h-11 rounded-full bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 flex items-center justify-center shadow-lg border border-white/10">
                      <Share2 className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] text-white font-bold drop-shadow-md">Share</span>
                  </button>
                </div>

                {/* Bottom Metadata Info overlay */}
                <div className="absolute bottom-5 left-4 right-20 z-20 flex flex-col gap-2.5 text-white">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-xs leading-none">
                      {reel.creator.name}
                    </span>
                    <span className="text-[10px] text-white/60 font-semibold leading-none">
                      {reel.creator.username}
                    </span>
                  </div>
                  <p className="text-xs text-white/95 leading-relaxed drop-shadow-sm font-medium">
                    {reel.description}
                  </p>
                  <div className="flex gap-1.5 flex-wrap">
                    {reel.tags.map(t => (
                      <span key={t} className="text-[10px] font-bold bg-white/15 px-2 py-0.5 rounded-md backdrop-blur-sm">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            {/* Spinner indicator when loading more items at the bottom */}
            {isLoadingMore && (
              <div className="w-full h-full snap-start flex items-center justify-center bg-zinc-950 text-white flex-shrink-0">
                <div className="flex flex-col items-center gap-2">
                  <Loader2 className="w-8 h-8 animate-spin text-white/70" />
                  <span className="text-xs text-white/50">Fetching new reels...</span>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center text-slate-400 p-8 flex flex-col items-center justify-center gap-2.5 w-full h-full">
            <Sparkles className="w-10 h-10 text-slate-600 animate-pulse" />
            <h3 className="font-bold text-sm text-slate-300">No Reels matched to {mood} yet.</h3>
            <p className="text-[10px] text-slate-500 max-w-[200px]">We are loading new content for you in a moment.</p>
          </div>
        )}
      </div>
    </div>
  );
}