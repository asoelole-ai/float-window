import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Position, BallSettings } from '../types';
import { soundFx } from '../utils/audio';
import { 
  Sparkles, 
  Gamepad2, 
  Zap, 
  ShieldAlert, 
  CircleDot, 
  Maximize2,
  X
} from 'lucide-react';

interface FloatingBallProps {
  position: Position;
  setPosition: (pos: Position) => void;
  settings: BallSettings;
  isOpen: boolean;
  onToggleOpen: () => void;
  activeWindowCount: number;
}

export const FloatingBall: React.FC<FloatingBallProps> = ({
  position,
  setPosition,
  settings,
  isOpen,
  onToggleOpen,
  activeWindowCount,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isIdle, setIsIdle] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const dragStartRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const ballPosStartRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const idleTimerRef = useRef<NodeJS.Timeout | null>(null);
  const hasMovedRef = useRef(false);

  // Reset idle timer
  const resetIdleTimer = useCallback(() => {
    setIsIdle(false);
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    if (!isOpen && !isDragging) {
      idleTimerRef.current = setTimeout(() => {
        setIsIdle(true);
      }, 3000);
    }
  }, [isOpen, isDragging]);

  useEffect(() => {
    resetIdleTimer();
    return () => {
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    };
  }, [position, resetIdleTimer, isOpen]);

  // Snap ball to screen edge if enabled
  const snapToEdge = useCallback(
    (currentX: number, currentY: number) => {
      if (!settings.autoSnap) return { x: currentX, y: currentY };
      const screenWidth = window.innerWidth;
      const screenHeight = window.innerHeight;
      const margin = 10;
      const ballRadius = settings.size / 2;

      let targetX = currentX;
      // Snap to nearest side
      if (currentX < screenWidth / 2) {
        targetX = margin;
      } else {
        targetX = screenWidth - settings.size - margin;
      }

      // Clamp Y to screen boundaries
      let targetY = Math.max(margin, Math.min(screenHeight - settings.size - margin, currentY));

      soundFx.playSnap();
      return { x: targetX, y: targetY };
    },
    [settings.autoSnap, settings.size]
  );

  // Pointer event handlers for drag
  const handlePointerDown = (e: React.PointerEvent) => {
    e.preventDefault();
    setIsDragging(true);
    hasMovedRef.current = false;
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    ballPosStartRef.current = { ...position };
    setIsIdle(false);
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    const deltaX = e.clientX - dragStartRef.current.x;
    const deltaY = e.clientY - dragStartRef.current.y;

    if (Math.abs(deltaX) > 4 || Math.abs(deltaY) > 4) {
      hasMovedRef.current = true;
    }

    const newX = Math.max(0, Math.min(window.innerWidth - settings.size, ballPosStartRef.current.x + deltaX));
    const newY = Math.max(0, Math.min(window.innerHeight - settings.size, ballPosStartRef.current.y + deltaY));

    setPosition({ x: newX, y: newY });
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDragging) return;
    setIsDragging(false);
    try {
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }

    if (hasMovedRef.current) {
      const snapped = snapToEdge(position.x, position.y);
      setPosition(snapped);
    } else {
      // Tap detected!
      soundFx.playTap();
      onToggleOpen();
    }
  };

  // Color mapping based on settings
  const colorMap = {
    cyan: 'from-cyan-500 to-blue-600 shadow-cyan-500/40 border-cyan-400/50',
    purple: 'from-purple-500 to-indigo-600 shadow-purple-500/40 border-purple-400/50',
    emerald: 'from-emerald-500 to-teal-600 shadow-emerald-500/40 border-emerald-400/50',
    amber: 'from-amber-500 to-orange-600 shadow-amber-500/40 border-amber-400/50',
    rose: 'from-rose-500 to-pink-600 shadow-rose-500/40 border-rose-400/50',
  };

  const glowMap = {
    cyan: 'rgba(6, 182, 212, 0.5)',
    purple: 'rgba(168, 85, 247, 0.5)',
    emerald: 'rgba(16, 185, 129, 0.5)',
    amber: 'rgba(245, 158, 11, 0.5)',
    rose: 'rgba(244, 63, 94, 0.5)',
  };

  const currentTheme = colorMap[settings.themeColor] || colorMap.cyan;
  const currentGlow = glowMap[settings.themeColor] || glowMap.cyan;

  const renderIcon = () => {
    if (isOpen) return <X className="w-6 h-6 text-white transition-transform duration-300 rotate-90" />;
    switch (settings.iconStyle) {
      case 'deck':
        return <Sparkles className="w-6 h-6 text-white" />;
      case 'gamepad':
        return <Gamepad2 className="w-6 h-6 text-white" />;
      case 'lightning':
        return <Zap className="w-6 h-6 text-white" />;
      case 'shield':
        return <ShieldAlert className="w-6 h-6 text-white" />;
      case 'assistive':
      default:
        return <CircleDot className="w-6 h-6 text-white animate-pulse" />;
    }
  };

  const opacityStyle = isDragging || isHovered || isOpen ? 1 : isIdle ? settings.idleOpacity : 0.85;

  return (
    <div
      id="floatdeck-ball"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        width: `${settings.size}px`,
        height: `${settings.size}px`,
        opacity: opacityStyle,
        transition: isDragging ? 'none' : 'left 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), top 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.3s ease',
      }}
      className={`fixed z-[9990] touch-none select-none cursor-grab active:cursor-grabbing flex items-center justify-center rounded-full border bg-gradient-to-br shadow-xl backdrop-blur-md ${currentTheme}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onMouseEnter={() => {
        setIsHovered(true);
        setIsIdle(false);
      }}
      onMouseLeave={() => setIsHovered(false)}
      title="FloatDeck Ball - Drag to move or Tap to open menu"
    >
      {/* Outer Pulse Ring */}
      <div 
        className="absolute inset-0 rounded-full animate-ping opacity-25 pointer-events-none"
        style={{ backgroundColor: currentGlow, animationDuration: '3s' }}
      />

      {/* Inner Concentric Rings for Assistive Touch look */}
      <div className="absolute inset-1 rounded-full border border-white/30 pointer-events-none" />

      {/* Icon Content */}
      <div className="relative z-10 flex items-center justify-center">
        {renderIcon()}
      </div>

      {/* Active Windows Badge Indicator */}
      {activeWindowCount > 0 && !isOpen && (
        <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-slate-900 shadow-md animate-bounce">
          {activeWindowCount}
        </span>
      )}

      {/* Dragging tooltip */}
      {isDragging && (
        <div className="absolute top-full mt-2 bg-slate-900/90 text-white text-[10px] font-mono px-2 py-0.5 rounded backdrop-blur border border-white/10 whitespace-nowrap pointer-events-none shadow-lg">
          {Math.round(position.x)}, {Math.round(position.y)}
        </div>
      )}
    </div>
  );
};
