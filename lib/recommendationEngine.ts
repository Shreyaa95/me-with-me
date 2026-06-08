import { MoodType } from '@/features/mood-detector/store';

export interface Comment {
  id: string;
  user: string;
  text: string;
  time: string;
}

export interface PostItem {
  id: string;
  author: {
    name: string;
    username: string;
    avatar: string;
  };
  content: string;
  type: 'text' | 'image' | 'video' | 'carousel';
  media?: string[];
  mood: MoodType;
  likes: number;
  comments: Comment[];
  shares: number;
  time: string;
  tags: string[];
  communityName?: string;
}

export interface CommunityItem {
  id: string;
  name: string;
  description: string;
  members: number;
  mood: MoodType;
  activeUsers: number;
  icon: string;
}

export interface UserState {
  activeMood: MoodType;
  userInterests: string[];
  likes: Record<string, boolean>;
  saves: Record<string, boolean>;
  joinedCommunities: string[];
}

// 1. Mock Post Database covering all 7 moods
export const MOCK_POSTS_DATABASE: PostItem[] = [
  // FOCUSED
  {
    id: 'f-1',
    author: { name: 'Alice Dev', username: '@alice_dev', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80' },
    content: 'Building a Rust-based markdown compiler to replace our heavy JS parser. Compiling 50,000 lines under 35ms! TypeScript strict checks saved us hours today. 💻⚙️',
    type: 'carousel',
    media: [
      'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=800&q=80'
    ],
    mood: 'focused',
    likes: 840,
    comments: [
      { id: 'fc-1', user: 'Bogdan Nikitin', text: 'This is brilliant! Compile times are crucial.', time: '1h ago' }
    ],
    shares: 120,
    time: '2 hours ago',
    tags: ['#typescript', '#coding', '#rustlang', '#nextjs'],
    communityName: 'TS Wizards Coding Lab'
  },
  {
    id: 'f-2',
    author: { name: 'Dr. Evelyn Carter', username: '@evelyn_c', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&h=150&q=80' },
    content: 'Desk ergonomics study session: Neutral wrists, monitor at eye height, and 20-20-20 rule for eye rest. Lock in and block out distractions.',
    type: 'image',
    media: ['https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80'],
    mood: 'focused',
    likes: 410,
    comments: [],
    shares: 42,
    time: '4 hours ago',
    tags: ['#productivity', '#focus', '#learning'],
    communityName: 'Productivity Hub'
  },

  // MOTIVATED
  {
    id: 'm-1',
    author: { name: 'Elon Builder', username: '@builder_hq', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80' },
    content: 'We just signed our first enterprise customer for the mood metrics API! 6 months of bootstrapped hustle. If you are coding in your room today: keep going. Your breakthrough is closer than you think! 🔥🚀',
    type: 'image',
    media: ['https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80'],
    mood: 'motivated',
    likes: 2450,
    comments: [
      { id: 'mc-1', user: 'Sarah Jenkins', text: 'Inspirational! Hard work pays off.', time: '30m ago' }
    ],
    shares: 310,
    time: '3 hours ago',
    tags: ['#entrepreneurship', '#startup', '#success', '#goals'],
    communityName: 'Innovators Nexus'
  },
  {
    id: 'm-2',
    author: { name: 'Coach Alex', username: '@alex_coach', avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=150&h=150&q=80' },
    content: 'Weekly goal tracking: Break down large objectives into daily bite-sized tasks. Action precedes motivation. Lock in your weekly plan today!',
    type: 'text',
    mood: 'motivated',
    likes: 540,
    comments: [],
    shares: 89,
    time: '5 hours ago',
    tags: ['#goals', '#careergrowth', '#productivity'],
    communityName: 'Innovators Nexus'
  },

  // CURIOUS
  {
    id: 'c-1',
    author: { name: 'Space Explorer', username: '@space_explorer', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80' },
    content: 'The James Webb Telescope just mapped the Helix Nebula disk in high spectral resolution. Check out the water vapor signature located 700 light-years away in Aquarius! 🌌🪐',
    type: 'image',
    media: ['https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80'],
    mood: 'curious',
    likes: 3500,
    comments: [
      { id: 'cc-1', user: 'Brittni Lando', text: 'Space physics is absolutely mind-boggling!', time: '1h ago' }
    ],
    shares: 412,
    time: '1 hour ago',
    tags: ['#spaceexploration', '#science', '#astronomy'],
    communityName: 'Galaxies & Cosmos'
  },
  {
    id: 'c-2',
    author: { name: 'Brittni Lando', username: '@brittni', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80' },
    content: 'Recent excavation in Alexandria revealed papyri detailing trade routes in the 2nd century. Fascinating insight into ancient maritime commerce networks.',
    type: 'text',
    mood: 'curious',
    likes: 890,
    comments: [],
    shares: 110,
    time: '3 hours ago',
    tags: ['#history', '#discoveries', '#science'],
    communityName: 'Curious Historians'
  },

  // HAPPY
  {
    id: 'h-1',
    author: { name: 'George Lobko', username: '@george_l', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80' },
    content: 'Spent a beautiful morning hiking up to Lake Geneva. Sunrise was glowing golden! Life is about these peaceful creative breaks. 🏞️☀️',
    type: 'carousel',
    media: [
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80'
    ],
    mood: 'happy',
    likes: 4120,
    comments: [
      { id: 'hc-1', user: 'Vitaliy Boyko', text: 'This photo quality is stellar!', time: '2h ago' }
    ],
    shares: 245,
    time: '5 hours ago',
    tags: ['#naturephotography', '#travel', '#goodvibes'],
    communityName: 'Nature Explorers'
  },
  {
    id: 'h-2',
    author: { name: 'Vitaliy Boyko', username: '@vitaliy_b', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80' },
    content: 'Found a new cozy coffee spot. The coconut latte is absolutely delicious! Highly recommend visiting. ☕😊',
    type: 'text',
    mood: 'happy',
    likes: 540,
    comments: [],
    shares: 12,
    time: 'Yesterday',
    tags: ['#coffee', '#goodvibes', '#cozy'],
    communityName: 'Brew Crew Cafe'
  },

  // RELAXED
  {
    id: 'r-1',
    author: { name: 'Zen Nature', username: '@zen_nature', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80' },
    content: 'Sit back and listen to the soft rain drops falling on the forest leaves. Close your eyes and wind down. 🍃🧘',
    type: 'video',
    media: ['https://assets.mixkit.co/videos/preview/mixkit-forest-stream-in-the-sunlight-529-large.mp4'],
    mood: 'relaxed',
    likes: 1890,
    comments: [],
    shares: 310,
    time: '3 hours ago',
    tags: ['#naturephotography', '#relaxationsounds', '#peace', '#ambientrain'],
    communityName: 'Nature Ambient Sessions'
  },
  {
    id: 'r-2',
    author: { name: 'Acoustic Guitar', username: '@guitar_lounge', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80' },
    content: 'Sharing a smooth acoustic fingerstyle cover for your relaxing evening. Perfect for light reading.',
    type: 'text',
    mood: 'relaxed',
    likes: 740,
    comments: [
      { id: 'rc-1', user: 'Bogdan Nikitin', text: 'Helped me wind down after hours of TS compilation.', time: '1h ago' }
    ],
    shares: 65,
    time: '6 hours ago',
    tags: ['#relaxationsounds', '#guitar', '#music'],
    communityName: 'Nature Ambient Sessions'
  },

  // LONELY
  {
    id: 'l-1',
    author: { name: 'Sarah Jenkins', username: '@sarah_j', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80' },
    content: 'It is easy to feel isolated when working remotely. If you are feeling down today, please know you are not alone in this stream. We check-in. Tell us: how are you really holding up? 🫂❤️',
    type: 'text',
    mood: 'lonely',
    likes: 1540,
    comments: [
      { id: 'lc-1', user: 'Anatoly Prystai', text: 'Thank you Sarah, holding up okay.', time: '40m ago' }
    ],
    shares: 184,
    time: '2 hours ago',
    tags: ['#upliftingstories', '#checkin', '#wellnesscircle', '#youarenotalone'],
    communityName: 'Supportive Connections'
  },
  {
    id: 'l-2',
    author: { name: 'Anatoly Prystai', username: '@anatoly', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80' },
    content: 'Connecting with people who share your struggles heals isolation. Join the support room tonight. I will be hosting a calm live check-in.',
    type: 'image',
    media: ['https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=800&q=80'],
    mood: 'lonely',
    likes: 890,
    comments: [],
    shares: 45,
    time: '4 hours ago',
    tags: ['#supportcommunities', '#wellnesscircle', '#checkin'],
    communityName: 'Supportive Connections'
  },

  // STRESSED
  {
    id: 's-1',
    author: { name: 'Zen Mind Guide', username: '@zen_mind', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80' },
    content: 'Take 2 minutes to restore. Focus on the visual. Inhale for 4 seconds, hold for 4 seconds, exhale for 6 seconds. Let your shoulders drop. 🧘🍃',
    type: 'video',
    media: ['https://assets.mixkit.co/videos/preview/mixkit-soft-ocean-waves-crashing-on-shore-1505-large.mp4'],
    mood: 'stressed',
    likes: 3105,
    comments: [
      { id: 'sc-1', user: 'Alice Dev', text: 'Instantly lowered my heart rate. Needed this.', time: '10m ago' }
    ],
    shares: 412,
    time: '30 mins ago',
    tags: ['#mindfulness', '#breathing', '#calmness', '#wellness'],
    communityName: 'Calm Breathing Circle'
  },
  {
    id: 's-2',
    author: { name: 'Mindfulness Coach', username: '@wellness_coach', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&h=150&q=80' },
    content: 'Deep breathing stimulates the vagus nerve and shuts down cortisol spikes. Try listing 5 things you can see, 4 you can touch, and 3 you can hear to ground yourself.',
    type: 'text',
    mood: 'stressed',
    likes: 1405,
    comments: [],
    shares: 215,
    time: '2 hours ago',
    tags: ['#mindfulness', '#calmness', '#positivemindset'],
    communityName: 'Calm Breathing Circle'
  }
];

// 2. Mock Communities database
export const MOCK_COMMUNITIES: CommunityItem[] = [
  { id: 'c-dev', name: 'TS Wizards Coding Lab', description: 'Strict TypeScript and advanced compilation techniques.', members: 8412, mood: 'focused', activeUsers: 342, icon: '💻' },
  { id: 'c-prod', name: 'Productivity Hub', description: 'Systems, block scheduling, and deep work setups.', members: 4102, mood: 'focused', activeUsers: 104, icon: '⚙️' },
  { id: 'c-innov', name: 'Innovators Nexus', description: 'Bootstrapping, product launches, and scaling.', members: 9245, mood: 'motivated', activeUsers: 512, icon: '🔥' },
  { id: 'c-space', name: 'Galaxies & Cosmos', description: 'Deep space physics, astronomy, and telemetry.', members: 15320, mood: 'curious', activeUsers: 1405, icon: '🪐' },
  { id: 'c-hist', name: 'Curious Historians', description: 'Ancient papyri excavations, trade routes, and text recoveries.', members: 5410, mood: 'curious', activeUsers: 84, icon: '📜' },
  { id: 'c-nature', name: 'Nature Explorers', description: 'Landscape photography, trail discoveries, and outdoor vibes.', members: 22410, mood: 'happy', activeUsers: 890, icon: '🏔️' },
  { id: 'c-brew', name: 'Brew Crew Cafe', description: 'Exploring cozy roasters, latte designs, and beans.', members: 3102, mood: 'happy', activeUsers: 56, icon: '☕' },
  { id: 'c-zen', name: 'Nature Ambient Sessions', description: 'Relaxing rain streams and acoustic lounge loops.', members: 11402, mood: 'relaxed', activeUsers: 645, icon: '🧘' },
  { id: 'c-support', name: 'Supportive Connections', description: 'Listening ears, remote life checks, and supportive notes.', members: 12504, mood: 'lonely', activeUsers: 412, icon: '🫂' },
  { id: 'c-breath', name: 'Calm Breathing Circle', description: 'Live voice circles, breathing coaches, and grounding tools.', members: 15204, mood: 'stressed', activeUsers: 1205, icon: '🍃' }
];

// 3. Recommendation Scoring Engine Algorithm
export function scorePost(post: PostItem, userState: UserState): number {
  let score = 0;

  // Rule A: Mood Affinity Match (Highest weight)
  if (post.mood === userState.activeMood) {
    score += 150;
  }

  // Rule B: Interests Matching (Tags)
  post.tags.forEach(tag => {
    if (userState.userInterests.includes(tag.toLowerCase())) {
      score += 35;
    }
  });

  // Rule C: Likes/Saves and Community alignment
  if (post.communityName && userState.joinedCommunities.includes(post.communityName)) {
    score += 25;
  }

  // Small popularity booster
  score += post.likes * 0.005;

  return score;
}

// 4. Selectors to feed different layout sections
export function getRecommendedFeed(userState: UserState): PostItem[] {
  return [...MOCK_POSTS_DATABASE]
    .map(post => ({ post, score: scorePost(post, userState) }))
    .sort((a, b) => b.score - a.score)
    .map(item => item.post);
}

export function getMoodPicks(mood: MoodType): PostItem[] {
  return MOCK_POSTS_DATABASE.filter(post => post.mood === mood);
}

export function getTrendingInInterests(userState: UserState): PostItem[] {
  return MOCK_POSTS_DATABASE.filter(post => {
    // Matches at least one interest tag
    const hasTagMatch = post.tags.some(tag => userState.userInterests.includes(tag.toLowerCase()));
    // And is relatively aligned to mood or high value
    return hasTagMatch;
  }).sort((a, b) => b.likes - a.likes);
}

export function getRecommendedCommunities(mood: MoodType): CommunityItem[] {
  // Bubbles communities matching mood, otherwise returns top members
  return [...MOCK_COMMUNITIES].sort((a, b) => {
    if (a.mood === mood && b.mood !== mood) return -1;
    if (b.mood === mood && a.mood !== mood) return 1;
    return b.members - a.members;
  });
}

// Proactive AI suggestions cards mapping
export const AI_SUGGESTIONS_BY_MOOD: Record<MoodType, { prompt: string; actionText: string; actionType: 'chat' | 'breathing' | 'pomodoro' | 'post' | 'explore' }> = {
  focused: {
    prompt: "You are in Focus Mode. Would you like to set a Pomodoro timer and continue your learning streak?",
    actionText: "Open Pomodoro Timer",
    actionType: 'pomodoro'
  },
  motivated: {
    prompt: "Ready to lock in? Review your goals or log a new achievement milestone to tracking.",
    actionText: "Update Goal Logs",
    actionType: 'post'
  },
  curious: {
    prompt: "New discoveries found! Space and science articles have been compiled for your review.",
    actionText: "Explore Discover Hub",
    actionType: 'explore'
  },
  happy: {
    prompt: "Vibes are positive today! Share a photo or travel memory to check in with friends.",
    actionText: "Create a Post",
    actionType: 'post'
  },
  relaxed: {
    prompt: "Peaceful atmosphere activated. Would you like to check out nature streams and acoustic guitar covers?",
    actionText: "Listen to Relaxed picks",
    actionType: 'explore'
  },
  lonely: {
    prompt: "You are not alone. Would you like to talk with your AI Companion, or join a live support circle?",
    actionText: "Start AI Companion Chat",
    actionType: 'chat'
  },
  stressed: {
    prompt: "Heart rate or tension indicator flagged. Take a 2-minute breathing and mindfulness exercise to restore.",
    actionText: "Start Breathing Guide",
    actionType: 'breathing'
  },
  relax: {
    prompt: "Peaceful atmosphere activated. Would you like to check out nature streams and acoustic guitar covers?",
    actionText: "Listen to Relax picks",
    actionType: 'explore'
  },
  exploration: {
    prompt: "New discoveries found! Space and science articles have been compiled for your review.",
    actionText: "Explore Discover Hub",
    actionType: 'explore'
  },
  social: {
    prompt: "Vibes are positive today! Share a photo or travel memory to check in with friends.",
    actionText: "Create a Post",
    actionType: 'post'
  }
};
