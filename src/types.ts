export type WindowType = 
  | 'youtube' 
  | 'tiktok' 
  | 'notes' 
  | 'stopwatch' 
  | 'system' 
  | 'calculator' 
  | 'web';

export interface Position {
  x: number;
  y: number;
}

export interface Size {
  width: number;
  height: number;
}

export interface FloatingWindowData {
  id: string;
  type: WindowType;
  title: string;
  position: Position;
  size: Size;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  // Specific payload per window type
  videoUrl?: string;
  videoId?: string;
  noteContent?: string;
  timerSeconds?: number;
  timerRunning?: boolean;
  timerMode?: 'stopwatch' | 'timer';
  timerTarget?: number;
}

export interface BallSettings {
  size: number; // in px e.g. 52
  idleOpacity: number; // 0.2 - 1.0
  autoSnap: boolean;
  themeColor: 'cyan' | 'purple' | 'emerald' | 'amber' | 'rose';
  soundEnabled: boolean;
  iconStyle: 'assistive' | 'deck' | 'gamepad' | 'lightning' | 'shield';
}

export interface BackgroundTheme {
  id: string;
  name: string;
  category: 'game' | 'code' | 'media' | 'abstract';
  previewUrl?: string;
  bgClass: string;
  description: string;
}
