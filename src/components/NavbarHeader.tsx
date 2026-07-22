import React from 'react';
import { BackgroundTheme, BallSettings } from '../types';
import { BACKGROUND_THEMES } from '../utils/presets';
import { soundFx } from '../utils/audio';
import { 
  Sparkles, 
  Layers, 
  RotateCcw, 
  Volume2, 
  VolumeX, 
  Eye, 
  EyeOff, 
  Tv, 
  ShieldCheck,
  Maximize2
} from 'lucide-react';

interface NavbarHeaderProps {
  onResetBallPosition: () => void;
  onLaunchDualWindows: () => void;
  currentTheme: BackgroundTheme;
  onChangeTheme: (theme: BackgroundTheme) => void;
  settings: BallSettings;
  onUpdateSettings: (settings: BallSettings) => void;
  activeWindowCount: number;
  ballVisible: boolean;
  onToggleBallVisibility: () => void;
}

export const NavbarHeader: React.FC<NavbarHeaderProps> = ({
  onResetBallPosition,
  onLaunchDualWindows,
  currentTheme,
  onChangeTheme,
  settings,
  onUpdateSettings,
  activeWindowCount,
  ballVisible,
  onToggleBallVisibility,
}) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-[9999] bg-slate-900/80 backdrop-blur-xl border-b border-white/10 px-4 py-2.5 text-slate-100 flex items-center justify-between font-sans select-none shadow-xl">
      {/* Brand & App Title */}
      <div className="flex items-center gap-3">
        <div className="relative flex items-center justify-center">
          <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-cyan-500 via-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-cyan-500/25">
            <Sparkles className="w-5 h-5 text-white animate-spin-slow" />
          </div>
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-slate-900" />
        </div>

        <div>
          <h1 className="text-sm font-bold tracking-tight text-white flex items-center gap-2">
            <span>FloatDeck Overlay</span>
            <span className="text-[10px] bg-gradient-to-r from-cyan-500/30 to-indigo-500/30 text-cyan-300 border border-cyan-400/30 px-2 py-0.5 rounded-full font-mono font-semibold">
              Assistive Touch
            </span>
          </h1>
          <p className="text-[10px] text-slate-400 hidden sm:block">
            Floating Action Ball Widget & Glassmorphism Dual Popup Window
          </p>
        </div>
      </div>

      {/* Action Controls */}
      <div className="flex items-center gap-2">
        {/* 🔲 Quick Dual Window Trigger */}
        <button
          onClick={() => {
            soundFx.playPop();
            onLaunchDualWindows();
          }}
          className="bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white text-xs font-bold px-3 py-1.5 rounded-xl border border-white/20 shadow-lg shadow-indigo-500/20 flex items-center gap-1.5 transition active:scale-95"
          title="Buka Dual Popup Window (YouTube Player + Catatan/Shorts)"
        >
          <Layers className="w-4 h-4 text-white" />
          <span className="hidden sm:inline">🔲 Dual Window</span>
        </button>

        {/* Reset Ball Position Button */}
        <button
          onClick={() => {
            soundFx.playSnap();
            onResetBallPosition();
          }}
          className="bg-slate-800/80 hover:bg-slate-700 text-slate-200 text-xs px-2.5 py-1.5 rounded-xl border border-white/10 flex items-center gap-1 transition"
          title="Reset Posisi Floating Ball ke Tengah Kanan"
        >
          <RotateCcw className="w-3.5 h-3.5 text-cyan-400" />
          <span className="hidden md:inline">Reset Ball</span>
        </button>

        {/* Toggle Sound */}
        <button
          onClick={() => {
            const nextState = !settings.soundEnabled;
            soundFx.enabled = nextState;
            onUpdateSettings({ ...settings, soundEnabled: nextState });
          }}
          className="p-1.5 bg-slate-800/80 hover:bg-slate-700 text-slate-300 rounded-xl border border-white/10 transition"
          title={settings.soundEnabled ? 'Matikan Efek Suara' : 'Aktifkan Efek Suara'}
        >
          {settings.soundEnabled ? (
            <Volume2 className="w-4 h-4 text-cyan-400" />
          ) : (
            <VolumeX className="w-4 h-4 text-slate-500" />
          )}
        </button>

        {/* Background Selector dropdown */}
        <div className="hidden lg:flex items-center gap-1 bg-slate-800/80 border border-white/10 rounded-xl p-1 text-xs">
          <Tv className="w-3.5 h-3.5 text-cyan-400 ml-1" />
          <select
            value={currentTheme.id}
            onChange={(e) => {
              const selected = BACKGROUND_THEMES.find((t) => t.id === e.target.value);
              if (selected) onChangeTheme(selected);
            }}
            className="bg-transparent text-slate-200 text-xs focus:outline-none pr-1 cursor-pointer"
          >
            {BACKGROUND_THEMES.map((theme) => (
              <option key={theme.id} value={theme.id} className="bg-slate-900 text-white">
                {theme.name}
              </option>
            ))}
          </select>
        </div>
      </div>
    </header>
  );
};
