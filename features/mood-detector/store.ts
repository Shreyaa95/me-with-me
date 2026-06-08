import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type MoodType = 'focused' | 'motivated' | 'curious' | 'happy' | 'relaxed' | 'lonely' | 'stressed' | 'relax' | 'exploration' | 'social';

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: Date;
}

export interface MoodTheme {
  primary: string;
  secondary: string;
  background: string;
  accent: string;
  text: string;
  description: string;
}

export const MOOD_THEMES: Record<MoodType, MoodTheme> = {
  focused: {
    primary: '#E0F2FE',
    secondary: '#F0FDFA',
    background: 'radial-gradient(circle at 50% 50%, #E0F2FE 0%, #F0FDFA 45%, #FFFFFF 100%)',
    accent: '#0EA5E9',
    text: '#1E293B',
    description: 'Calm and sharp. Optimized for learning, coding, and productivity.'
  },
  motivated: {
    primary: '#ECFDF5',
    secondary: '#F0FDFA',
    background: 'radial-gradient(circle at 50% 50%, #ECFDF5 0%, #F0FDFA 45%, #FFFFFF 100%)',
    accent: '#10B981',
    text: '#064E3B',
    description: 'Energized and driven to tackle goals and make progress.'
  },
  curious: {
    primary: '#FAF5FF',
    secondary: '#ECFEFF',
    background: 'radial-gradient(circle at 50% 50%, #FAF5FF 0%, #ECFEFF 40%, #FFFFFF 100%)',
    accent: '#A855F7',
    text: '#3B0764',
    description: 'Curious and exploring. Space discoveries, science, history, and world news.'
  },
  happy: {
    primary: '#FEFCE8',
    secondary: '#FEF9C3',
    background: 'radial-gradient(circle at 50% 50%, #FEFCE8 0%, #FEF9C3 45%, #FFFFFF 100%)',
    accent: '#F59E0B',
    text: '#451A03',
    description: 'Joyful and positive. Celebrate good moments and spread positivity.'
  },
  relaxed: {
    primary: '#F0FDFA',
    secondary: '#E6F4F1',
    background: 'radial-gradient(circle at 50% 50%, #F0FDFA 0%, #E6F4F1 45%, #FFFFFF 100%)',
    accent: '#14B8A6',
    text: '#042F2E',
    description: 'Calm and peaceful. Nature, ambient music, and wellness recommendations.'
  },
  lonely: {
    primary: '#FDF4FF',
    secondary: '#FAE8FF',
    background: 'radial-gradient(circle at 50% 50%, #FDF4FF 0%, #FAE8FF 45%, #FFFFFF 100%)',
    accent: '#D946EF',
    text: '#4A044E',
    description: 'Seeking connection. Reach out to others or enjoy some self-care.'
  },
  stressed: {
    primary: '#FFF1F2',
    secondary: '#FFE4E6',
    background: 'radial-gradient(circle at 50% 50%, #FFF1F2 0%, #FFE4E6 45%, #FFFFFF 100%)',
    accent: '#F43F5E',
    text: '#4C0519',
    description: 'Take a breath. Try some calming exercises or take a break.'
  },
  relax: {
    primary: '#F0FDFA',
    secondary: '#E6F4F1',
    background: 'radial-gradient(circle at 50% 50%, #F0FDFA 0%, #E6F4F1 45%, #FFFFFF 100%)',
    accent: '#14B8A6',
    text: '#042F2E',
    description: 'Calm and peaceful. Nature, ambient music, and wellness recommendations.'
  },
  exploration: {
    primary: '#FAF5FF',
    secondary: '#ECFEFF',
    background: 'radial-gradient(circle at 50% 50%, #FAF5FF 0%, #ECFEFF 40%, #FFFFFF 100%)',
    accent: '#A855F7',
    text: '#3B0764',
    description: 'Curious and exploring. Space discoveries, science, history, and world news.'
  },
  social: {
    primary: '#FFEDD5',
    secondary: '#FADADD',
    background: 'radial-gradient(circle at 50% 50%, #FFEDD5 0%, #FADADD 45%, #FFFFFF 100%)',
    accent: '#F97316',
    text: '#431407',
    description: 'Connected and warm. Friends activity, communities, and trending conversations.'
  }
};

interface MoodStore {
  mood: MoodType;
  setMood: (mood: MoodType) => void;
  assistantOpen: boolean;
  setAssistantOpen: (open: boolean) => void;
  chatMessages: ChatMessage[];
  addChatMessage: (text: string, sender: 'user' | 'ai') => void;
  clearChat: () => void;
}

export const useMoodStore = create<MoodStore>()(
  persist(
    (set) => ({
      mood: 'focused',
      setMood: (mood) => set({ mood }),
      assistantOpen: false,
      setAssistantOpen: (open) => set({ assistantOpen: open }),
      chatMessages: [
        {
          id: 'welcome',
          sender: 'ai',
          text: "Hello! I am your Mewithme AI companion. How are you feeling today?",
          timestamp: new Date()
        }
      ],
      addChatMessage: (text, sender) => set((state) => ({
        chatMessages: [
          ...state.chatMessages,
          {
            id: Math.random().toString(36).substring(7),
            sender,
            text,
            timestamp: new Date()
          }
        ]
      })),
      clearChat: () => set({
        chatMessages: [
          {
            id: 'welcome',
            sender: 'ai',
            text: "How are you feeling today?",
            timestamp: new Date()
          }
        ]
      })
    }),
    {
      name: 'mood-storage',
      partialize: (state) => ({ mood: state.mood }),
    }
  )
);
