import React, { useState, useEffect, useCallback } from 'react';
import { Position, BallSettings, FloatingWindowData, WindowType, BackgroundTheme } from './types';
import { BACKGROUND_THEMES, YOUTUBE_PRESETS, TIKTOK_PRESETS } from './utils/presets';
import { FloatingBall } from './components/FloatingBall';
import { PopupMenu } from './components/PopupMenu';
import { FloatingWindow } from './components/FloatingWindow';
import { CrosshairOverlay } from './components/CrosshairOverlay';
import { BackgroundSimulator } from './components/BackgroundSimulator';
import { NavbarHeader } from './components/NavbarHeader';
import { soundFx } from './utils/audio';
import { Youtube, Video, FileText, Timer, Activity, Calculator, Minimize2, Sparkles, Layers } from 'lucide-react';

export default function App() {
  // Floating Ball position & settings state
  const [ballPosition, setBallPosition] = useState<Position>({
    x: typeof window !== 'undefined' ? window.innerWidth - 80 : 300,
    y: typeof window !== 'undefined' ? window.innerHeight / 2 - 26 : 250,
  });

  const [ballSettings, setBallSettings] = useState<BallSettings>({
    size: 52,
    idleOpacity: 0.35,
    autoSnap: true,
    themeColor: 'cyan',
    soundEnabled: true,
    iconStyle: 'assistive',
  });

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [ballVisible, setBallVisible] = useState(true);
  const [crosshairActive, setCrosshairActive] = useState(false);
  const [currentTheme, setCurrentTheme] = useState<BackgroundTheme>(BACKGROUND_THEMES[0]);
  const [windows, setWindows] = useState<FloatingWindowData[]>([]);
  const [topZIndex, setTopZIndex] = useState(100);

  // Recalculate screen bounds on window resize
  useEffect(() => {
    const handleResize = () => {
      setBallPosition((prev) => ({
        x: Math.min(prev.x, window.innerWidth - ballSettings.size - 10),
        y: Math.min(prev.y, window.innerHeight - ballSettings.size - 10),
      }));
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [ballSettings.size]);

  // Bring window to front
  const handleBringToFront = useCallback((id: string) => {
    setTopZIndex((prev) => {
      const nextZ = prev + 1;
      setWindows((prevWins) =>
        prevWins.map((w) => (w.id === id ? { ...w, zIndex: nextZ } : w))
      );
      return nextZ;
    });
  }, []);

  // Launch single window
  const handleLaunchWindow = (type: WindowType, title: string) => {
    const nextZ = topZIndex + 1;
    setTopZIndex(nextZ);

    const id = `${type}-${Date.now()}`;
    // Position windows cascade-style in center of screen
    const offsetX = (windows.length % 4) * 30 + 40;
    const offsetY = (windows.length % 4) * 30 + 80;

    let defaultSize = { width: 380, height: 320 };
    if (type === 'tiktok') {
      defaultSize = { width: 310, height: 460 };
    } else if (type === 'youtube') {
      defaultSize = { width: 420, height: 340 };
    } else if (type === 'calculator') {
      defaultSize = { width: 280, height: 300 };
    }

    const newWindow: FloatingWindowData = {
      id,
      type,
      title,
      position: { x: offsetX, y: offsetY },
      size: defaultSize,
      isMinimized: false,
      isMaximized: false,
      zIndex: nextZ,
      videoId: type === 'tiktok' ? TIKTOK_PRESETS[0].youtubeId : YOUTUBE_PRESETS[0].youtubeId,
    };

    setWindows((prev) => [...prev, newWindow]);
    setIsMenuOpen(false);
  };

  // 🔲 Dual Popup Window Feature
  // Launches BOTH YouTube Media Player AND TikTok/Notes window simultaneously side-by-side!
  const handleLaunchDualWindows = () => {
    const z1 = topZIndex + 1;
    const z2 = topZIndex + 2;
    setTopZIndex(z2);

    const win1: FloatingWindowData = {
      id: `youtube-dual-${Date.now()}`,
      type: 'youtube',
      title: '🔲 Pemutar Media YouTube',
      position: { x: 40, y: 80 },
      size: { width: 420, height: 340 },
      isMinimized: false,
      isMaximized: false,
      zIndex: z1,
      videoId: YOUTUBE_PRESETS[0].youtubeId,
    };

    const win2: FloatingWindowData = {
      id: `tiktok-dual-${Date.now()}`,
      type: 'tiktok',
      title: '🔲 TikTok / Shorts Feed',
      position: { x: 480, y: 80 },
      size: { width: 310, height: 460 },
      isMinimized: false,
      isMaximized: false,
      zIndex: z2,
      videoId: TIKTOK_PRESETS[0].youtubeId,
    };

    setWindows((prev) => [...prev, win1, win2]);
    setIsMenuOpen(false);
  };

  // Close window
  const handleCloseWindow = (id: string) => {
    setWindows((prev) => prev.filter((w) => w.id !== id));
  };

  // Position & Size updates
  const handleUpdatePosition = (id: string, pos: Position) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, position: pos } : w))
    );
  };

  const handleUpdateSize = (id: string, size: { width: number; height: number }) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, size } : w))
    );
  };

  // Minimize / Maximize
  const handleToggleMinimize = (id: string) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isMinimized: !w.isMinimized } : w))
    );
  };

  const handleToggleMaximize = (id: string) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isMaximized: !w.isMaximized } : w))
    );
  };

  const handleUpdateCustomData = (id: string, field: string, value: unknown) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, [field]: value } : w))
    );
  };

  // Reset ball position
  const handleResetBallPosition = () => {
    setBallPosition({
      x: window.innerWidth - ballSettings.size - 20,
      y: window.innerHeight / 2 - ballSettings.size / 2,
    });
  };

  const activeWindowCount = windows.filter((w) => !w.isMinimized).length;
  const minimizedWindows = windows.filter((w) => w.isMinimized);

  return (
    <div className="relative w-screen h-screen overflow-hidden select-none bg-slate-950 text-slate-100 font-sans">
      {/* Background Game / App Simulator Canvas */}
      <BackgroundSimulator
        currentTheme={currentTheme}
        onChangeTheme={setCurrentTheme}
      />

      {/* Top Navbar Header */}
      <NavbarHeader
        onResetBallPosition={handleResetBallPosition}
        onLaunchDualWindows={handleLaunchDualWindows}
        currentTheme={currentTheme}
        onChangeTheme={setCurrentTheme}
        settings={ballSettings}
        onUpdateSettings={setBallSettings}
        activeWindowCount={activeWindowCount}
        ballVisible={ballVisible}
        onToggleBallVisibility={() => setBallVisible(!ballVisible)}
      />

      {/* FPS Crosshair Center Overlay */}
      {crosshairActive && <CrosshairOverlay />}

      {/* Floating Action Ball Widget (Assistive Touch) */}
      {ballVisible && (
        <FloatingBall
          position={ballPosition}
          setPosition={setBallPosition}
          settings={ballSettings}
          isOpen={isMenuOpen}
          onToggleOpen={() => setIsMenuOpen(!isMenuOpen)}
          activeWindowCount={activeWindowCount}
        />
      )}

      {/* Pop-up Menu Melayang */}
      <PopupMenu
        ballPosition={ballPosition}
        ballSize={ballSettings.size}
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onLaunchWindow={handleLaunchWindow}
        onLaunchDualWindows={handleLaunchDualWindows}
        onToggleCrosshair={() => setCrosshairActive(!crosshairActive)}
        crosshairActive={crosshairActive}
        settings={ballSettings}
        onUpdateSettings={setBallSettings}
        activeWindowCount={activeWindowCount}
      />

      {/* Floating Windows Stack */}
      {windows.map((win) => (
        <FloatingWindow
          key={win.id}
          windowData={win}
          onClose={handleCloseWindow}
          onUpdatePosition={handleUpdatePosition}
          onUpdateSize={handleUpdateSize}
          onToggleMinimize={handleToggleMinimize}
          onToggleMaximize={handleToggleMaximize}
          onBringToFront={handleBringToFront}
          onUpdateCustomData={handleUpdateCustomData}
        />
      ))}

      {/* Minimized Windows Tray at Bottom Left */}
      {minimizedWindows.length > 0 && (
        <div className="fixed bottom-3 left-3 z-[9998] flex items-center gap-1.5 bg-slate-900/80 backdrop-blur-xl border border-white/10 p-1.5 rounded-2xl shadow-2xl max-w-md overflow-x-auto">
          <span className="text-[10px] text-slate-400 font-medium px-1 flex items-center gap-1">
            <Minimize2 className="w-3 h-3 text-cyan-400" />
            <span>Minimized ({minimizedWindows.length}):</span>
          </span>
          {minimizedWindows.map((win) => (
            <button
              key={win.id}
              onClick={() => {
                soundFx.playTap();
                handleToggleMinimize(win.id);
                handleBringToFront(win.id);
              }}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-white/10 text-[11px] px-2 py-1 rounded-xl font-medium transition truncate max-w-[120px]"
            >
              {win.title}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
