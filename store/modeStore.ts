import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type ModeType = 'focus' | 'relax' | 'exploration' | 'social';

export const MODE_THEMES: Record<ModeType, { accent: string; description: string }> = {
  focus: {
    accent: '#3b82f6',
    description: 'Coding content, productivity communities, and minimal distractions.',
  },
  relax: {
    accent: '#10b981',
    description: 'Nature content, positive stories, and a calm experience.',
  },
  exploration: {
    accent: '#8b5cf6',
    description: 'Science discoveries, space exploration, and world news.',
  },
  social: {
    accent: '#f59e0b',
    description: 'Friends activity, group chats, and trending conversations.',
  },
};

interface ModeStore {
  mode: ModeType;
  setMode: (mode: ModeType) => void;
  isAssistantOpen: boolean;
  setAssistantOpen: (open: boolean) => void;
  isAuthenticated: boolean;
  setAuthenticated: (auth: boolean) => void;
}

export const useModeStore = create<ModeStore>()(
  persist(
    (set) => ({
      mode: 'focus',
      setMode: (mode) => set({ mode }),
      isAssistantOpen: false,
      setAssistantOpen: (isAssistantOpen) => set({ isAssistantOpen }),
      isAuthenticated: false,
      setAuthenticated: (isAuthenticated) => set({ isAuthenticated }),
    }),
    {
      name: 'dynamic-mode-storage',
    }
  )
);

