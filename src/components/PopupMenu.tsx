import React, { useState } from 'react';
import { Position, BallSettings, WindowType } from '../types';
import { soundFx } from '../utils/audio';
import { 
  Layers, 
  Youtube, 
  Video, 
  FileText, 
  Timer, 
  Activity, 
  Calculator, 
  Target, 
  Settings, 
  X, 
  Sparkles, 
  Volume2, 
  VolumeX, 
  Sliders, 
  Minimize2,
  Tv
} from 'lucide-react';

interface PopupMenuProps {
  ballPosition: Position;
  ballSize: number;
  isOpen: boolean;
  onClose: () => void;
  onLaunchWindow: (type: WindowType, title: string) => void;
  onLaunchDualWindows: () => void;
  onToggleCrosshair: () => void;
  crosshairActive: boolean;
  settings: BallSettings;
  onUpdateSettings: (newSettings: BallSettings) => void;
  activeWindowCount: number;
}

export const PopupMenu: React.FC<PopupMenuProps> = ({
  ballPosition,
  ballSize,
  isOpen,
  onClose,
  onLaunchWindow,
  onLaunchDualWindows,
  onToggleCrosshair,
  crosshairActive,
  settings,
  onUpdateSettings,
  activeWindowCount,
}) => {
  const [activeTab, setActiveTab] = useState<'launcher' | 'settings'>('launcher');

  if (!isOpen) return null;

  // Calculate popup position near ball while ensuring inside screen bounds
  const popupWidth = 340;
  const popupHeight = 420;

  let left = ballPosition.x + ballSize + 12;
  if (left + popupWidth > window.innerWidth) {
    left = ballPosition.x - popupWidth - 12;
  }
  if (left < 10) left = 10;

  let top = ballPosition.y - 120;
  if (top + popupHeight > window.innerHeight) {
    top = window.innerHeight - popupHeight - 10;
  }
  if (top < 60) top = 60;

  return (
    <div
      style={{ left: `${left}px`, top: `${top}px`, width: `${popupWidth}px` }}
      className="fixed z-[9995] bg-slate-900/90 border border-white/20 backdrop-blur-2xl shadow-2xl rounded-3xl p-4 text-slate-100 flex flex-col gap-3 font-sans animate-scale-up select-none"
    >
      {/* Header Bar */}
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/30">
            <Sparkles className="w-4 h-4 text-white animate-pulse" />
          </div>
          <div>
            <h3 className="text-sm font-bold tracking-wide text-white flex items-center gap-1.5">
              <span>FloatDeck Overlay</span>
              <span className="text-[10px] bg-cyan-500/20 text-cyan-300 px-1.5 py-0.5 rounded-full border border-cyan-500/30 font-mono">
                v2.6
              </span>
            </h3>
            <p className="text-[10px] text-slate-400">Assistive Touch Floating Deck</p>
          </div>
        </div>

        {/* Tab Switcher & Close Button */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => {
              soundFx.playTap();
              setActiveTab(activeTab === 'launcher' ? 'settings' : 'launcher');
            }}
            className={`p-1.5 rounded-lg border transition ${
              activeTab === 'settings'
                ? 'bg-cyan-600 border-cyan-400 text-white'
                : 'bg-slate-800 border-white/10 text-slate-400 hover:text-slate-200'
            }`}
            title="Pengaturan FloatDeck"
          >
            <Sliders className="w-4 h-4" />
          </button>

          {/* ❌ Close / Minimize Panel Button */}
          <button
            onClick={() => {
              soundFx.playPop();
              onClose();
            }}
            className="p-1.5 bg-rose-950/80 hover:bg-rose-600 border border-rose-500/40 text-rose-300 hover:text-white rounded-lg transition"
            title="Tutup Panel ke Floating Ball"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {activeTab === 'launcher' ? (
        <div className="flex flex-col gap-3">
          {/* 🔲 Dual Popup Window Feature Header Button */}
          <button
            onClick={() => {
              soundFx.playPop();
              onLaunchDualWindows();
            }}
            className="w-full relative overflow-hidden bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white p-3 rounded-2xl border border-white/20 shadow-xl shadow-indigo-500/20 flex items-center justify-between group transition active:scale-[0.98]"
          >
            <div className="flex items-center gap-2.5 z-10">
              <div className="p-2 bg-white/15 rounded-xl backdrop-blur">
                <Layers className="w-5 h-5 text-white animate-bounce" />
              </div>
              <div className="text-left">
                <div className="text-xs font-bold flex items-center gap-1">
                  <span>🔲 Buka Dual Popup Window</span>
                  <span className="text-[9px] bg-amber-400 text-slate-950 px-1 rounded font-bold uppercase">
                    PRO
                  </span>
                </div>
                <div className="text-[10px] text-slate-200 opacity-90">
                  Pemutar Media + Catatan / Tools sekaligus
                </div>
              </div>
            </div>

            <div className="z-10 bg-white/20 px-2 py-1 rounded-lg text-[10px] font-bold tracking-wider uppercase group-hover:bg-white text-slate-900 transition">
              Buka 2x
            </div>
            {/* Ambient shimmer */}
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition duration-500" />
          </button>

          {/* Quick Launcher Grid */}
          <div className="grid grid-cols-2 gap-2">
            {/* Pemutar Media YouTube */}
            <button
              onClick={() => {
                soundFx.playPop();
                onLaunchWindow('youtube', 'Pemutar Media YouTube');
              }}
              className="bg-slate-800/80 hover:bg-red-950/50 border border-white/10 hover:border-red-500/50 p-2.5 rounded-xl flex items-center gap-2 text-left transition group"
            >
              <div className="p-2 rounded-lg bg-red-500/20 text-red-400 group-hover:scale-110 transition">
                <Youtube className="w-4 h-4" />
              </div>
              <div className="truncate">
                <div className="text-xs font-semibold text-slate-200">YouTube Player</div>
                <div className="text-[9px] text-slate-400">Video & Musik</div>
              </div>
            </button>

            {/* TikTok / Shorts Player */}
            <button
              onClick={() => {
                soundFx.playPop();
                onLaunchWindow('tiktok', 'TikTok & Shorts Stream');
              }}
              className="bg-slate-800/80 hover:bg-cyan-950/50 border border-white/10 hover:border-cyan-500/50 p-2.5 rounded-xl flex items-center gap-2 text-left transition group"
            >
              <div className="p-2 rounded-lg bg-cyan-500/20 text-cyan-400 group-hover:scale-110 transition">
                <Video className="w-4 h-4" />
              </div>
              <div className="truncate">
                <div className="text-xs font-semibold text-slate-200">TikTok / Shorts</div>
                <div className="text-[9px] text-slate-400">Vertical Feed</div>
              </div>
            </button>

            {/* Catatan Melayang */}
            <button
              onClick={() => {
                soundFx.playPop();
                onLaunchWindow('notes', 'Catatan Game & Taktik');
              }}
              className="bg-slate-800/80 hover:bg-amber-950/50 border border-white/10 hover:border-amber-500/50 p-2.5 rounded-xl flex items-center gap-2 text-left transition group"
            >
              <div className="p-2 rounded-lg bg-amber-500/20 text-amber-400 group-hover:scale-110 transition">
                <FileText className="w-4 h-4" />
              </div>
              <div className="truncate">
                <div className="text-xs font-semibold text-slate-200">Catatan Melayang</div>
                <div className="text-[9px] text-slate-400">Cheat & Strategy</div>
              </div>
            </button>

            {/* Timer Cooldown */}
            <button
              onClick={() => {
                soundFx.playPop();
                onLaunchWindow('stopwatch', 'Timer Skill Cooldown');
              }}
              className="bg-slate-800/80 hover:bg-emerald-950/50 border border-white/10 hover:border-emerald-500/50 p-2.5 rounded-xl flex items-center gap-2 text-left transition group"
            >
              <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400 group-hover:scale-110 transition">
                <Timer className="w-4 h-4" />
              </div>
              <div className="truncate">
                <div className="text-xs font-semibold text-slate-200">Timer Skill</div>
                <div className="text-[9px] text-slate-400">Cooldown Alarm</div>
              </div>
            </button>

            {/* Monitor Performance */}
            <button
              onClick={() => {
                soundFx.playPop();
                onLaunchWindow('system', 'System & FPS Monitor');
              }}
              className="bg-slate-800/80 hover:bg-purple-950/50 border border-white/10 hover:border-purple-500/50 p-2.5 rounded-xl flex items-center gap-2 text-left transition group"
            >
              <div className="p-2 rounded-lg bg-purple-500/20 text-purple-400 group-hover:scale-110 transition">
                <Activity className="w-4 h-4" />
              </div>
              <div className="truncate">
                <div className="text-xs font-semibold text-slate-200">Monitor FPS</div>
                <div className="text-[9px] text-slate-400">Ping & Memory</div>
              </div>
            </button>

            {/* Kalkulator Game */}
            <button
              onClick={() => {
                soundFx.playPop();
                onLaunchWindow('calculator', 'Kalkulator Damage');
              }}
              className="bg-slate-800/80 hover:bg-blue-950/50 border border-white/10 hover:border-blue-500/50 p-2.5 rounded-xl flex items-center gap-2 text-left transition group"
            >
              <div className="p-2 rounded-lg bg-blue-500/20 text-blue-400 group-hover:scale-110 transition">
                <Calculator className="w-4 h-4" />
              </div>
              <div className="truncate">
                <div className="text-xs font-semibold text-slate-200">Kalkulator</div>
                <div className="text-[9px] text-slate-400">Hitung Hit/Stats</div>
              </div>
            </button>
          </div>

          {/* Crosshair Overlay Quick Toggle */}
          <div className="flex items-center justify-between bg-slate-800/60 border border-white/10 rounded-xl p-2.5">
            <div className="flex items-center gap-2">
              <Target className={`w-4 h-4 ${crosshairActive ? 'text-emerald-400' : 'text-slate-400'}`} />
              <div>
                <div className="text-xs font-semibold text-slate-200">FPS Crosshair Overlay</div>
                <div className="text-[10px] text-slate-400">Target titik tengah layar</div>
              </div>
            </div>

            <button
              onClick={() => {
                soundFx.playTap();
                onToggleCrosshair();
              }}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition border ${
                crosshairActive
                  ? 'bg-emerald-600 border-emerald-400 text-white'
                  : 'bg-slate-700 border-white/10 text-slate-300 hover:bg-slate-600'
              }`}
            >
              {crosshairActive ? 'AKTIF' : 'MATI'}
            </button>
          </div>
        </div>
      ) : (
        /* Settings Tab */
        <div className="flex flex-col gap-3 text-xs">
          {/* Ball Size Slider */}
          <div className="flex flex-col gap-1 bg-slate-800/50 p-2.5 rounded-xl border border-white/5">
            <div className="flex justify-between text-slate-300 font-medium">
              <span>Ukuran Floating Ball:</span>
              <span className="font-mono text-cyan-400">{settings.size}px</span>
            </div>
            <input
              type="range"
              min="40"
              max="72"
              value={settings.size}
              onChange={(e) =>
                onUpdateSettings({ ...settings, size: Number(e.target.value) })
              }
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          {/* Idle Transparency Slider */}
          <div className="flex flex-col gap-1 bg-slate-800/50 p-2.5 rounded-xl border border-white/5">
            <div className="flex justify-between text-slate-300 font-medium">
              <span>Transparansi Saat Diam (Idle):</span>
              <span className="font-mono text-cyan-400">{Math.round(settings.idleOpacity * 100)}%</span>
            </div>
            <input
              type="range"
              min="0.1"
              max="1.0"
              step="0.05"
              value={settings.idleOpacity}
              onChange={(e) =>
                onUpdateSettings({ ...settings, idleOpacity: Number(e.target.value) })
              }
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          {/* Theme Color Selector */}
          <div className="flex flex-col gap-1.5 bg-slate-800/50 p-2.5 rounded-xl border border-white/5">
            <span className="text-slate-300 font-medium">Tema Warna Glow:</span>
            <div className="flex gap-2">
              {(['cyan', 'purple', 'emerald', 'amber', 'rose'] as const).map((color) => (
                <button
                  key={color}
                  onClick={() => onUpdateSettings({ ...settings, themeColor: color })}
                  className={`w-7 h-7 rounded-full transition transform active:scale-95 border-2 ${
                    color === 'cyan'
                      ? 'bg-cyan-500'
                      : color === 'purple'
                      ? 'bg-purple-500'
                      : color === 'emerald'
                      ? 'bg-emerald-500'
                      : color === 'amber'
                      ? 'bg-amber-500'
                      : 'bg-rose-500'
                  } ${settings.themeColor === color ? 'border-white scale-110 shadow-lg' : 'border-transparent opacity-60'}`}
                />
              ))}
            </div>
          </div>

          {/* Auto Snap Edge & Sound Toggles */}
          <div className="flex flex-col gap-2 bg-slate-800/50 p-2.5 rounded-xl border border-white/5">
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-slate-300 font-medium">Tempel Otomatis ke Tepi (Snap):</span>
              <input
                type="checkbox"
                checked={settings.autoSnap}
                onChange={(e) =>
                  onUpdateSettings({ ...settings, autoSnap: e.target.checked })
                }
                className="w-4 h-4 accent-cyan-400 rounded cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between cursor-pointer border-t border-white/5 pt-2">
              <span className="text-slate-300 font-medium flex items-center gap-1.5">
                {settings.soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-cyan-400" /> : <VolumeX className="w-3.5 h-3.5 text-slate-500" />}
                Efeck Suara Audio Tactile:
              </span>
              <input
                type="checkbox"
                checked={settings.soundEnabled}
                onChange={(e) => {
                  soundFx.enabled = e.target.checked;
                  onUpdateSettings({ ...settings, soundEnabled: e.target.checked });
                }}
                className="w-4 h-4 accent-cyan-400 rounded cursor-pointer"
              />
            </label>
          </div>
        </div>
      )}

      {/* Footer Close Quick Bar */}
      <div className="border-t border-white/10 pt-2 flex items-center justify-between text-[11px] text-slate-400">
        <span>{activeWindowCount} Popup Aktif</span>
        <button
          onClick={onClose}
          className="text-cyan-400 hover:underline font-semibold flex items-center gap-1"
        >
          <Minimize2 className="w-3 h-3" />
          <span>Sembunyikan Menu</span>
        </button>
      </div>
    </div>
  );
};
