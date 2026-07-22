import { BackgroundTheme } from '../types';

export interface VideoPreset {
  id: string;
  title: string;
  category: 'YouTube' | 'TikTok';
  youtubeId?: string;
  embedUrl?: string;
  duration?: string;
  channel?: string;
  thumbUrl?: string;
}

export const YOUTUBE_PRESETS: VideoPreset[] = [
  {
    id: 'lofi-1',
    title: 'Lofi Hip Hop Radio - Beats to Relax/Study to',
    category: 'YouTube',
    youtubeId: 'jfKfPfyJRdk',
    channel: 'Lofi Girl',
  },
  {
    id: 'gaming-synth',
    title: 'Synthwave Cyberpunk Radio - Chill Gaming Beats',
    category: 'YouTube',
    youtubeId: '4xDzrJKXOOY',
    channel: 'Lofi Girl - Synthwave',
  },
  {
    id: 'chill-game',
    title: 'Zelda & Chill Ambient Gaming Music',
    category: 'YouTube',
    youtubeId: 'GdzrrWA8e7A',
    channel: 'Miklai Beats',
  },
  {
    id: 'epic-bgm',
    title: 'Epic Gaming Music BGM Compilation',
    category: 'YouTube',
    youtubeId: '2zToEPp8tQw',
    channel: 'NCS Gaming',
  },
];

export const TIKTOK_PRESETS: VideoPreset[] = [
  {
    id: 'tt-gaming-tips',
    title: 'Pro Gaming Reflexes & Fast Finger Tips',
    category: 'TikTok',
    youtubeId: 'e-ORhEE9VVg', // Shorts embed format
    channel: '@GameTactics',
  },
  {
    id: 'tt-setup-build',
    title: 'Ultimate Mobile Gaming Setup 2026',
    category: 'TikTok',
    youtubeId: 'kJQP7kiw5Fk',
    channel: '@TechShorts',
  },
  {
    id: 'tt-speedrun',
    title: 'Insane 10-Second Boss Defeat',
    category: 'TikTok',
    youtubeId: 'dQw4w9WgXcQ',
    channel: '@SpeedrunMaster',
  },
];

export const BACKGROUND_THEMES: BackgroundTheme[] = [
  {
    id: 'cyberpunk-rpg',
    name: 'Cyberpunk Game Scene',
    category: 'game',
    bgClass: 'bg-gradient-to-br from-indigo-950 via-slate-900 to-purple-950',
    description: 'RPG HUD Simulation with Neon Glows & Health Bars',
  },
  {
    id: 'moba-arena',
    name: 'MOBA Battle Arena',
    category: 'game',
    bgClass: 'bg-gradient-to-br from-emerald-950 via-slate-900 to-cyan-950',
    description: '5v5 Strategic Map Overlay View',
  },
  {
    id: 'code-editor',
    name: 'VS Code Developer Workspace',
    category: 'code',
    bgClass: 'bg-[#1e1e1e]',
    description: 'Developer IDE with syntax code preview',
  },
  {
    id: 'gaming-stream',
    name: 'Live Streamer Overlay',
    category: 'media',
    bgClass: 'bg-gradient-to-br from-rose-950 via-slate-900 to-blue-950',
    description: 'Stream Layout with Chat & Camera Feed Frame',
  },
  {
    id: 'minimal-grid',
    name: 'Dark Glass Grid',
    category: 'abstract',
    bgClass: 'bg-slate-950',
    description: 'Clean high contrast dark geometric backdrop',
  },
];

export function extractYoutubeId(urlOrId: string): string {
  if (!urlOrId) return 'jfKfPfyJRdk';
  // Check if it's already an 11-char ID
  if (/^[a-zA-Z0-9_-]{11}$/.test(urlOrId.trim())) {
    return urlOrId.trim();
  }
  // Try regex matching for youtube.com, youtu.be, youtube.com/shorts/
  const match = urlOrId.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=|shorts\/))([\w-]{11})/);
  if (match && match[1]) {
    return match[1];
  }
  return urlOrId;
}
