import React, { useState, useRef } from 'react';
import { FloatingWindowData } from '../types';
import { YoutubeWindowContent } from './windows/YoutubeWindowContent';
import { TiktokWindowContent } from './windows/TiktokWindowContent';
import { NotesWindowContent } from './windows/NotesWindowContent';
import { StopwatchWindowContent } from './windows/StopwatchWindowContent';
import { SystemMonitorWindowContent } from './windows/SystemMonitorWindowContent';
import { CalculatorWindowContent } from './windows/CalculatorWindowContent';
import { 
  X, 
  Minus, 
  Square, 
  Maximize2, 
  GripHorizontal, 
  Youtube, 
  Video, 
  FileText, 
  Timer, 
  Activity, 
  Calculator,
  Grip
} from 'lucide-react';
import { soundFx } from '../utils/audio';

interface FloatingWindowProps {
  windowData: FloatingWindowData;
  onClose: (id: string) => void;
  onUpdatePosition: (id: string, pos: { x: number; y: number }) => void;
  onUpdateSize: (id: string, size: { width: number; height: number }) => void;
  onToggleMinimize: (id: string) => void;
  onToggleMaximize: (id: string) => void;
  onBringToFront: (id: string) => void;
  onUpdateCustomData: (id: string, field: string, value: unknown) => void;
}

export const FloatingWindow: React.FC<FloatingWindowProps> = ({
  windowData,
  onClose,
  onUpdatePosition,
  onUpdateSize,
  onToggleMinimize,
  onToggleMaximize,
  onBringToFront,
  onUpdateCustomData,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const dragStartRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const posStartRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const sizeStartRef = useRef<{ width: number; height: number }>({ width: 0, height: 0 });

  // Window drag handlers
  const handleHeaderPointerDown = (e: React.PointerEvent) => {
    onBringToFront(windowData.id);
    if (windowData.isMaximized) return;

    setIsDragging(true);
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    posStartRef.current = { ...windowData.position };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handleHeaderPointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    const deltaX = e.clientX - dragStartRef.current.x;
    const deltaY = e.clientY - dragStartRef.current.y;

    const newX = Math.max(0, Math.min(window.innerWidth - 100, posStartRef.current.x + deltaX));
    const newY = Math.max(0, Math.min(window.innerHeight - 80, posStartRef.current.y + deltaY));

    onUpdatePosition(windowData.id, { x: newX, y: newY });
  };

  const handleHeaderPointerUp = (e: React.PointerEvent) => {
    if (!isDragging) return;
    setIsDragging(false);
    try {
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  // Resize handler
  const handleResizePointerDown = (e: React.PointerEvent) => {
    e.stopPropagation();
    onBringToFront(windowData.id);
    setIsResizing(true);
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    sizeStartRef.current = { ...windowData.size };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handleResizePointerMove = (e: React.PointerEvent) => {
    if (!isResizing) return;
    const deltaX = e.clientX - dragStartRef.current.x;
    const deltaY = e.clientY - dragStartRef.current.y;

    const newWidth = Math.max(260, Math.min(window.innerWidth - windowData.position.x - 10, sizeStartRef.current.width + deltaX));
    const newHeight = Math.max(220, Math.min(window.innerHeight - windowData.position.y - 10, sizeStartRef.current.height + deltaY));

    onUpdateSize(windowData.id, { width: newWidth, height: newHeight });
  };

  const handleResizePointerUp = (e: React.PointerEvent) => {
    if (!isResizing) return;
    setIsResizing(false);
    try {
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  const getWindowIcon = () => {
    switch (windowData.type) {
      case 'youtube':
        return <Youtube className="w-4 h-4 text-red-500" />;
      case 'tiktok':
        return <Video className="w-4 h-4 text-cyan-400" />;
      case 'notes':
        return <FileText className="w-4 h-4 text-amber-400" />;
      case 'stopwatch':
        return <Timer className="w-4 h-4 text-emerald-400" />;
      case 'system':
        return <Activity className="w-4 h-4 text-purple-400" />;
      case 'calculator':
        return <Calculator className="w-4 h-4 text-blue-400" />;
      default:
        return <Grip className="w-4 h-4 text-slate-400" />;
    }
  };

  const renderContent = () => {
    switch (windowData.type) {
      case 'youtube':
        return (
          <YoutubeWindowContent
            videoId={windowData.videoId}
            onUpdateVideoId={(id) => onUpdateCustomData(windowData.id, 'videoId', id)}
          />
        );
      case 'tiktok':
        return (
          <TiktokWindowContent
            videoId={windowData.videoId}
            onUpdateVideoId={(id) => onUpdateCustomData(windowData.id, 'videoId', id)}
          />
        );
      case 'notes':
        return (
          <NotesWindowContent
            noteContent={windowData.noteContent}
            onUpdateNotes={(txt) => onUpdateCustomData(windowData.id, 'noteContent', txt)}
          />
        );
      case 'stopwatch':
        return <StopwatchWindowContent />;
      case 'system':
        return <SystemMonitorWindowContent />;
      case 'calculator':
        return <CalculatorWindowContent />;
      default:
        return <div className="p-4 text-xs text-slate-300">Window Content</div>;
    }
  };

  if (windowData.isMinimized) {
    return null;
  }

  const windowStyle: React.CSSProperties = windowData.isMaximized
    ? {
        position: 'fixed',
        left: '12px',
        top: '64px',
        width: 'calc(100vw - 24px)',
        height: 'calc(100vh - 76px)',
        zIndex: windowData.zIndex,
      }
    : {
        position: 'fixed',
        left: `${windowData.position.x}px`,
        top: `${windowData.position.y}px`,
        width: `${windowData.size.width}px`,
        height: `${windowData.size.height}px`,
        zIndex: windowData.zIndex,
      };

  return (
    <div
      style={windowStyle}
      onClick={() => onBringToFront(windowData.id)}
      className="flex flex-col rounded-2xl border border-white/15 bg-slate-900/85 backdrop-blur-xl shadow-2xl overflow-hidden text-slate-100 animate-scale-up select-none"
    >
      {/* Title Header Bar */}
      <div
        onPointerDown={handleHeaderPointerDown}
        onPointerMove={handleHeaderPointerMove}
        onPointerUp={handleHeaderPointerUp}
        className="flex items-center justify-between px-3 py-2 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border-b border-white/10 cursor-grab active:cursor-grabbing shrink-0"
      >
        {/* Left: Window Title & Icon */}
        <div className="flex items-center gap-2 truncate">
          <GripHorizontal className="w-3.5 h-3.5 text-slate-500 shrink-0" />
          {getWindowIcon()}
          <span className="text-xs font-semibold tracking-wide text-slate-200 truncate">
            {windowData.title}
          </span>
        </div>

        {/* Right: Window Controls */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={(e) => {
              e.stopPropagation();
              soundFx.playTap();
              onToggleMinimize(windowData.id);
            }}
            title="Minimize Panel"
            className="p-1 hover:bg-slate-700 text-slate-300 rounded transition"
          >
            <Minus className="w-3 h-3" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              soundFx.playTap();
              onToggleMaximize(windowData.id);
            }}
            title={windowData.isMaximized ? 'Restore Size' : 'Maximize Panel'}
            className="p-1 hover:bg-slate-700 text-slate-300 rounded transition"
          >
            {windowData.isMaximized ? <Square className="w-3 h-3" /> : <Maximize2 className="w-3 h-3" />}
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              soundFx.playTap();
              onClose(windowData.id);
            }}
            title="Close Window"
            className="p-1 hover:bg-rose-600/80 text-rose-300 hover:text-white rounded transition ml-1"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Body Area */}
      <div className="flex-1 overflow-hidden relative">{renderContent()}</div>

      {/* Resizable Corner Handle */}
      {!windowData.isMaximized && (
        <div
          onPointerDown={handleResizePointerDown}
          onPointerMove={handleResizePointerMove}
          onPointerUp={handleResizePointerUp}
          className="absolute bottom-0 right-0 w-4 h-4 cursor-se-resize flex items-center justify-center text-slate-500 hover:text-cyan-400 transition"
          title="Drag to resize window"
        >
          <div className="w-2 h-2 border-r-2 border-b-2 border-current" />
        </div>
      )}
    </div>
  );
};
