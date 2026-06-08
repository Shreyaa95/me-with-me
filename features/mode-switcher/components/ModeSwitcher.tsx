'use client';

import React from 'react';
import { useModeStore, MODE_THEMES, type ModeType } from '@/store';


import { Code, Leaf, Compass, Users } from 'lucide-react';


const MODE_ICONS: Record<ModeType, React.ElementType> = {
  focus: Code,
  relax: Leaf,
  exploration: Compass,
  social: Users,
};

export default function ModeSwitcher() {
  const { mode, setMode } = useModeStore();

  return (
    <div className="bg-white/70 backdrop-blur-md border border-slate-200/50 p-1.5 rounded-2xl inline-flex gap-1 shadow-sm mb-2 w-max overflow-x-auto">
      {(Object.keys(MODE_THEMES) as ModeType[]).map((m) => {
        const Icon = MODE_ICONS[m];
        const isActive = mode === m;
        const theme = MODE_THEMES[m];

        return (
          <button
            key={m}
            onClick={() => setMode(m)}
            style={{
              backgroundColor: isActive ? theme.accent : 'transparent',
              color: isActive ? '#fff' : '#64748B',
            }}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-300 ${
              isActive ? 'shadow-md scale-105' : 'hover:bg-slate-100 hover:text-slate-800'
            }`}
          >
            <Icon className="w-4 h-4" />
            <span className="capitalize">{m}</span>
          </button>
        );
      })}
    </div>
  );
}

