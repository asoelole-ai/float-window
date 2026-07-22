import React, { useState } from 'react';
import { BackgroundTheme } from '../types';
import { BACKGROUND_THEMES } from '../utils/presets';
import { Gamepad, Code2, Tv, Grid, Shield, Flame, Heart, Cpu, Sparkles } from 'lucide-react';

interface BackgroundSimulatorProps {
  currentTheme: BackgroundTheme;
  onChangeTheme: (theme: BackgroundTheme) => void;
}

export const BackgroundSimulator: React.FC<BackgroundSimulatorProps> = ({
  currentTheme,
  onChangeTheme,
}) => {
  const [hp, setHp] = useState(85);
  const [mp, setMp] = useState(60);

  const handleCastSkill = () => {
    setHp((prev) => Math.max(10, prev - 15));
    setMp((prev) => (prev <= 10 ? 100 : prev - 20));
  };

  const handleHeal = () => {
    setHp(100);
    setMp(100);
  };

  return (
    <div className={`fixed inset-0 w-full h-full overflow-hidden transition-colors duration-500 ${currentTheme.bgClass} flex flex-col justify-between p-6 pointer-events-auto select-none`}>
      {/* Background Ambient Elements for Cyberpunk / Game themes */}
      {currentTheme.id === 'cyberpunk-rpg' && (
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(168,85,247,0.15),transparent_70%)] pointer-events-none">
          <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        </div>
      )}

      {currentTheme.id === 'minimal-grid' && (
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />
      )}

      {/* Simulated Game HUD Top Bar */}
      <div className="relative z-10 flex items-center justify-between bg-slate-900/60 backdrop-blur-md border border-white/10 rounded-2xl p-3 max-w-4xl mx-auto w-full shadow-2xl">
        {/* Player Avatar & Health/Mana */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 to-indigo-600 p-0.5 shadow-lg">
              <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center font-bold text-cyan-300">
                LVL 88
              </div>
            </div>
            <div className="absolute -bottom-1 -right-1 bg-emerald-500 w-3.5 h-3.5 rounded-full border-2 border-slate-900" />
          </div>

          <div className="flex flex-col gap-1 w-48">
            <div className="flex justify-between text-xs font-bold text-slate-200">
              <span className="flex items-center gap-1 text-rose-400">
                <Heart className="w-3 h-3 fill-rose-400" /> HP
              </span>
              <span>{hp} / 100</span>
            </div>
            <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden border border-white/5">
              <div
                className="h-full bg-gradient-to-r from-rose-600 to-rose-400 transition-all duration-300 rounded-full"
                style={{ width: `${hp}%` }}
              />
            </div>

            <div className="flex justify-between text-[11px] font-bold text-slate-300 mt-0.5">
              <span className="flex items-center gap-1 text-cyan-400">
                <Flame className="w-3 h-3 text-cyan-400" /> MP
              </span>
              <span>{mp} / 100</span>
            </div>
            <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden border border-white/5">
              <div
                className="h-full bg-gradient-to-r from-cyan-600 to-cyan-400 transition-all duration-300 rounded-full"
                style={{ width: `${mp}%` }}
              />
            </div>
          </div>
        </div>

        {/* Center Theme Info Banner */}
        <div className="hidden md:flex flex-col items-center text-center">
          <span className="text-[10px] uppercase font-mono tracking-widest text-cyan-400 font-bold bg-cyan-950/60 border border-cyan-500/30 px-2 py-0.5 rounded-full">
            Simulasi Game Engine
          </span>
          <span className="text-sm font-bold text-slate-200 mt-0.5">{currentTheme.name}</span>
          <span className="text-[11px] text-slate-400">{currentTheme.description}</span>
        </div>

        {/* Interactive Controls for Game Scene Test */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleCastSkill}
            className="bg-purple-600/80 hover:bg-purple-500 text-white text-xs px-3 py-1.5 rounded-xl border border-purple-400/30 transition flex items-center gap-1 font-medium shadow-lg"
          >
            <Flame className="w-3.5 h-3.5" /> Serang Boss
          </button>
          <button
            onClick={handleHeal}
            className="bg-emerald-600/80 hover:bg-emerald-500 text-white text-xs px-3 py-1.5 rounded-xl border border-emerald-400/30 transition flex items-center gap-1 font-medium shadow-lg"
          >
            <Heart className="w-3.5 h-3.5 fill-white" /> Restore HP
          </button>
        </div>
      </div>

      {/* Code Editor Theme View Special Content */}
      {currentTheme.id === 'code-editor' && (
        <div className="relative z-10 my-auto max-w-3xl mx-auto w-full bg-slate-900/80 border border-white/10 rounded-2xl p-4 font-mono text-xs text-slate-300 backdrop-blur-md shadow-2xl">
          <div className="flex items-center gap-2 border-b border-white/10 pb-2 mb-3 text-slate-400 text-[11px]">
            <Code2 className="w-4 h-4 text-cyan-400" />
            <span>FloatDeckController.tsx — Visual Studio Code Preview</span>
          </div>
          <pre className="overflow-x-auto text-cyan-300 leading-relaxed">
            <code>
{`// FloatDeck Overlay Glassmorphism Assistive Touch Core Engine
import { FloatingBall, PopupMenu, FloatingWindow } from './components';

export function FloatDeckApp() {
  const [isOpen, setIsOpen] = useState(false);
  
  // Floating Action Ball Draggable & Non-Intrusive Overlay
  return (
    <FloatDeckOverlay 
      mode="glassmorphism"
      dualWindowSupported={true}
      nonBlocking={true}
    />
  );
}`}
            </code>
          </pre>
        </div>
      )}

      {/* Bottom Scene Helper Banner */}
      <div className="relative z-10 max-w-2xl mx-auto w-full bg-slate-900/60 backdrop-blur-md border border-white/10 rounded-2xl p-3 text-center text-xs text-slate-300 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-slate-400 text-[11px]">
          <Sparkles className="w-4 h-4 text-cyan-400 shrink-0" />
          <span>Ganti Latar belakang untuk menguji transparansi FloatDeck Ball & Popup Overlay!</span>
        </div>

        <div className="flex items-center gap-1 overflow-x-auto">
          {BACKGROUND_THEMES.map((theme) => (
            <button
              key={theme.id}
              onClick={() => onChangeTheme(theme)}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-medium transition border whitespace-nowrap ${
                currentTheme.id === theme.id
                  ? 'bg-cyan-600 border-cyan-400 text-white font-bold shadow-md'
                  : 'bg-slate-800/80 border-white/10 text-slate-400 hover:text-slate-200'
              }`}
            >
              {theme.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
