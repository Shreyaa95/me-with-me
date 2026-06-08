'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Plus, Sparkles, Volume2 } from 'lucide-react';
import Image from 'next/image';
import { useMoodStore } from '@/features/mood-detector/store';
import StoryUploader from './StoryUploader';

export interface StorySlide {
  id: string;
  type: 'image' | 'video' | 'text' | 'poll';
  src?: string;
  content?: string;
  background?: string;
  question?: string;
  options?: string[];
  votes?: number[];
}

export interface UserStoryGroup {
  id: string;
  name: string;
  avatar: string;
  slides: StorySlide[];
  mood: string;
}

export default function StoryCarousel() {
  const { mood } = useMoodStore();
  const [selectedGroupIndex, setSelectedGroupIndex] = useState<number | null>(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [pollVotes, setPollVotes] = useState<Record<string, number>>({});
  const [isUploaderOpen, setIsUploaderOpen] = useState(false);

  const storyGroups: UserStoryGroup[] = [
    {
      id: 'g1',
      name: 'Lolita Earns',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80',
      mood: 'happy',
      slides: [
        { id: 's1-1', type: 'image', src: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=800&q=80' },
        { id: 's1-2', type: 'text', content: 'What a beautiful morning! Sending positivity to everyone ✨', background: 'linear-gradient(135deg, #FADADD 0%, #F8C4B4 100%)' },
        { id: 's1-3', type: 'poll', question: 'Are you sharing positive vibes today?', options: ['Yes!', 'Trying my best'], votes: [120, 45] }
      ]
    },
    {
      id: 'g2',
      name: 'Anatoly Prystai',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80',
      mood: 'stressed',
      slides: [
        { id: 's2-1', type: 'video', src: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4' },
        { id: 's2-2', type: 'poll', question: 'Time for a breathing break?', options: ['Count me in 🍃', 'Later'], votes: [89, 12] }
      ]
    },
    {
      id: 'g3',
      name: 'Nick Shelburne',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80',
      mood: 'focused',
      slides: [
        { id: 's3-1', type: 'text', content: 'Debugging TypeScript compiler options. Strict mode always!', background: 'linear-gradient(135deg, #0EA5E9 0%, #0369A1 100%)' },
        { id: 's3-2', type: 'image', src: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=800&q=80' }
      ]
    },
    {
      id: 'g4',
      name: 'Brittni Lando',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80',
      mood: 'exploring',
      slides: [
        { id: 's4-1', type: 'video', src: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4' },
        { id: 's4-2', type: 'image', src: 'https://images.unsplash.com/photo-1454789548928-9efd52dc4031?auto=format&fit=crop&w=800&q=80' },
        { id: 's4-3', type: 'text', content: 'Fun fact: A day on Venus is longer than a year on Venus! 🪐', background: 'linear-gradient(135deg, #A855F7 0%, #6B21A8 100%)' }
      ]
    }
  ];

  // Auto-play progress loop
  useEffect(() => {
    if (selectedGroupIndex === null) return;

    const group = storyGroups[selectedGroupIndex];
    const duration = 4000; // 4 seconds per slide
    const intervalTime = 40;
    const steps = duration / intervalTime;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          // Move to next slide
          if (activeSlideIndex < group.slides.length - 1) {
            setActiveSlideIndex(activeSlideIndex + 1);
            return 0;
          } else {
            // Move to next story group or close
            if (selectedGroupIndex < storyGroups.length - 1) {
              setSelectedGroupIndex(selectedGroupIndex + 1);
              setActiveSlideIndex(0);
              return 0;
            } else {
              // Close viewer
              setSelectedGroupIndex(null);
              return 0;
            }
          }
        }
        return prev + (100 / steps);
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [selectedGroupIndex, activeSlideIndex]);

  const handleOpenGroup = (index: number) => {
    setSelectedGroupIndex(index);
    setActiveSlideIndex(0);
    setProgress(0);
  };

  const handleNextSlide = () => {
    if (selectedGroupIndex === null) return;
    const group = storyGroups[selectedGroupIndex];

    if (activeSlideIndex < group.slides.length - 1) {
      setActiveSlideIndex(activeSlideIndex + 1);
      setProgress(0);
    } else if (selectedGroupIndex < storyGroups.length - 1) {
      setSelectedGroupIndex(selectedGroupIndex + 1);
      setActiveSlideIndex(0);
      setProgress(0);
    } else {
      setSelectedGroupIndex(null);
    }
  };

  const handlePrevSlide = () => {
    if (selectedGroupIndex === null) return;

    if (activeSlideIndex > 0) {
      setActiveSlideIndex(activeSlideIndex - 1);
      setProgress(0);
    } else if (selectedGroupIndex > 0) {
      setSelectedGroupIndex(selectedGroupIndex - 1);
      const prevGroup = storyGroups[selectedGroupIndex - 1];
      setActiveSlideIndex(prevGroup.slides.length - 1);
      setProgress(0);
    } else {
      setSelectedGroupIndex(null);
    }
  };

  const handleVote = (slideId: string, optionIndex: number) => {
    setPollVotes(prev => ({
      ...prev,
      [`${slideId}-${optionIndex}`]: (prev[`${slideId}-${optionIndex}`] || 0) + 1
    }));
  };

  const activeGroup = selectedGroupIndex !== null ? storyGroups[selectedGroupIndex] : null;
  const activeSlide = activeGroup ? activeGroup.slides[activeSlideIndex] : null;

  return (
    <div className="flex flex-col gap-3">
      <h3 className="font-bold text-slate-800 text-sm uppercase tracking-wider">Active Stories</h3>
      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none">
        {/* Add story bubble */}
        <div 
          onClick={() => setIsUploaderOpen(true)}
          className="flex flex-col items-center gap-1.5 cursor-pointer flex-shrink-0"
        >
          <div className="w-16 h-16 rounded-full border-2 border-dashed border-slate-300 flex items-center justify-center bg-white/50 hover:border-slate-500 transition-colors">
            <Plus className="w-6 h-6 text-slate-500" />
          </div>
          <span className="text-xs font-semibold text-slate-600">Add Story</span>
        </div>

        {/* Story Groups */}
        {storyGroups.map((group, index) => (
          <div 
            key={group.id} 
            onClick={() => handleOpenGroup(index)}
            className="flex flex-col items-center gap-1.5 cursor-pointer flex-shrink-0"
          >
            <div className="relative p-0.5 rounded-full bg-gradient-to-tr from-amber-400 to-pink-500 shadow-sm hover:scale-105 transition-transform duration-300">
              <div className="relative w-15 h-15 rounded-full overflow-hidden border-2 border-white bg-slate-200">
                <Image
                  src={group.avatar}
                  alt={group.name}
                  fill
                  sizes="60px"
                  className="object-cover"
                />
              </div>
            </div>
            <span className="text-xs font-medium text-slate-600 max-w-[85px] truncate">{group.name}</span>
          </div>
        ))}
      </div>

      {/* FULL SCREEN STORY OVERLAY VIEW */}
      <AnimatePresence>
        {activeGroup && activeSlide && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center"
          >
            <button 
              onClick={() => setSelectedGroupIndex(null)}
              className="absolute top-6 right-6 text-white/70 hover:text-white p-2 hover:bg-white/10 rounded-full transition-colors z-55"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="relative w-[420px] h-[720px] bg-slate-900 rounded-3xl border border-white/10 shadow-2xl overflow-hidden flex flex-col justify-between p-6">
              {/* Progress bars indicator */}
              <div className="absolute top-4 left-6 right-6 flex gap-1.5 z-20">
                {activeGroup.slides.map((slide, idx) => (
                  <div key={slide.id} className="flex-1 h-1 bg-white/20 rounded-full overflow-hidden">
                    <div 
                      style={{ 
                        width: idx === activeSlideIndex 
                          ? `${progress}%` 
                          : idx < activeSlideIndex 
                            ? '100%' 
                            : '0%' 
                      }} 
                      className="h-full bg-white transition-all duration-75 ease-linear"
                    />
                  </div>
                ))}
              </div>

              {/* Slide Header (User avatar and metadata) */}
              <div className="flex items-center justify-between mt-4 z-20">
                <div className="flex items-center gap-3">
                  <div className="relative w-9 h-9 rounded-full overflow-hidden border border-white/20">
                    <Image
                      src={activeGroup.avatar}
                      alt={activeGroup.name}
                      fill
                      sizes="36px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-xs">{activeGroup.name}</h4>
                    <span className="text-[10px] text-white/50 capitalize font-semibold flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      <span>{activeGroup.mood} Story</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* SLIDE CONTENT AREA */}
              <div className="flex-1 flex items-center justify-center my-6 relative overflow-hidden rounded-2xl">
                {/* Image Slide */}
                {activeSlide.type === 'image' && activeSlide.src && (
                  <Image
                    src={activeSlide.src}
                    alt="Story Slide"
                    fill
                    priority
                    className="object-cover"
                  />
                )}

                {/* Video Slide */}
                {activeSlide.type === 'video' && activeSlide.src && (
                  <video
                    src={activeSlide.src}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover"
                  />
                )}

                {/* Text Slide */}
                {activeSlide.type === 'text' && activeSlide.content && (
                  <div 
                    style={{ background: activeSlide.background }} 
                    className="w-full h-full flex items-center justify-center text-center p-8 text-white font-extrabold text-lg leading-snug"
                  >
                    {activeSlide.content}
                  </div>
                )}

                {/* Poll Slide */}
                {activeSlide.type === 'poll' && activeSlide.question && activeSlide.options && (
                  <div className="w-full h-full bg-gradient-to-br from-indigo-900 to-slate-900 flex flex-col items-center justify-center p-6 text-center text-white gap-6">
                    <h3 className="font-extrabold text-base leading-snug max-w-xs">{activeSlide.question}</h3>
                    <div className="flex flex-col gap-3.5 w-full max-w-[280px]">
                      {activeSlide.options.map((opt, optIdx) => {
                        const optKey = `${activeSlide.id}-${optIdx}`;
                        const votes = pollVotes[optKey] || 0;
                        const initialVotes = activeSlide.votes ? activeSlide.votes[optIdx] : 0;
                        const totalVotes = (activeSlide.votes ? activeSlide.votes.reduce((a, b) => a + b, 0) : 0) + 
                          Object.keys(pollVotes)
                            .filter(k => k.startsWith(activeSlide.id))
                            .reduce((sum, k) => sum + pollVotes[k], 0);

                        const percentage = totalVotes > 0 
                          ? Math.round(((initialVotes + votes) / totalVotes) * 100) 
                          : 0;

                        return (
                          <button
                            key={opt}
                            onClick={() => handleVote(activeSlide.id, optIdx)}
                            className="relative w-full bg-white/10 hover:bg-white/20 border border-white/10 py-3 px-4 rounded-xl font-bold text-sm overflow-hidden text-left"
                          >
                            <div 
                              style={{ width: `${percentage}%` }} 
                              className="absolute left-0 top-0 bottom-0 bg-white/20 transition-all duration-500"
                            />
                            <div className="relative flex justify-between">
                              <span>{opt}</span>
                              {percentage > 0 && <span className="text-white/60">{percentage}%</span>}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Navigation buttons inside overlay */}
              <button 
                onClick={handlePrevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white p-2.5 rounded-full backdrop-blur-sm z-25"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button 
                onClick={handleNextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white p-2.5 rounded-full backdrop-blur-sm z-25"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <StoryUploader isOpen={isUploaderOpen} onClose={() => setIsUploaderOpen(false)} />
    </div>
  );
}