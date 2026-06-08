'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Camera, Image as ImageIcon, Type, Video } from 'lucide-react';

interface StoryUploaderProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function StoryUploader({ isOpen, onClose }: StoryUploaderProps) {
  const [selectedType, setSelectedType] = useState<'camera' | 'image' | 'text' | 'video' | null>(null);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center"
      >
        <button 
          onClick={() => {
            setSelectedType(null);
            onClose();
          }}
          className="absolute top-6 right-6 text-white hover:bg-white/10 p-2 rounded-full transition-colors z-[70]"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="relative w-[420px] h-[720px] bg-slate-900 rounded-3xl border border-white/10 shadow-2xl overflow-hidden flex flex-col justify-between p-6">
          {!selectedType ? (
            <div className="flex-1 flex flex-col items-center justify-center gap-6">
              <h2 className="text-white font-bold text-xl mb-4">Create Story</h2>
              
              <div className="grid grid-cols-2 gap-4 w-full">
                <button 
                  onClick={() => setSelectedType('camera')}
                  className="flex flex-col items-center gap-3 p-6 bg-white/10 hover:bg-white/20 rounded-2xl transition-all"
                >
                  <div className="w-16 h-16 bg-gradient-to-tr from-pink-500 to-amber-500 rounded-full flex items-center justify-center">
                    <Camera className="w-8 h-8 text-white" />
                  </div>
                  <span className="text-white font-medium">Camera</span>
                </button>
                
                <button 
                  onClick={() => setSelectedType('image')}
                  className="flex flex-col items-center gap-3 p-6 bg-white/10 hover:bg-white/20 rounded-2xl transition-all"
                >
                  <div className="w-16 h-16 bg-gradient-to-tr from-blue-500 to-indigo-500 rounded-full flex items-center justify-center">
                    <ImageIcon className="w-8 h-8 text-white" />
                  </div>
                  <span className="text-white font-medium">Photo</span>
                </button>

                <button 
                  onClick={() => setSelectedType('video')}
                  className="flex flex-col items-center gap-3 p-6 bg-white/10 hover:bg-white/20 rounded-2xl transition-all"
                >
                  <div className="w-16 h-16 bg-gradient-to-tr from-red-500 to-orange-500 rounded-full flex items-center justify-center">
                    <Video className="w-8 h-8 text-white" />
                  </div>
                  <span className="text-white font-medium">Video</span>
                </button>
                
                <button 
                  onClick={() => setSelectedType('text')}
                  className="flex flex-col items-center gap-3 p-6 bg-white/10 hover:bg-white/20 rounded-2xl transition-all"
                >
                  <div className="w-16 h-16 bg-gradient-to-tr from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                    <Type className="w-8 h-8 text-white" />
                  </div>
                  <span className="text-white font-medium">Text</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col h-full w-full">
              <div className="flex-1 flex items-center justify-center border-2 border-dashed border-white/20 rounded-xl mb-4 bg-white/5">
                <span className="text-white/50 capitalize text-lg">{selectedType} Placeholder</span>
              </div>
              
              <div className="flex gap-4">
                <button 
                  onClick={() => setSelectedType(null)}
                  className="flex-1 py-3 px-4 rounded-xl bg-white/10 text-white font-bold hover:bg-white/20"
                >
                  Back
                </button>
                <button 
                  onClick={() => {
                    setSelectedType(null);
                    onClose();
                  }}
                  className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-pink-500 to-amber-500 text-white font-bold hover:opacity-90"
                >
                  Share Story
                </button>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
