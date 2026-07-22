import React, { useState, useEffect, useRef } from 'react';
import { Timer, Play, Pause, RotateCcw, Bell, Zap } from 'lucide-react';
import { soundFx } from '../../utils/audio';

export const StopwatchWindowContent: React.FC = () => {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [targetCooldown, setTargetCooldown] = useState<number | null>(null);
  const [laps, setLaps] = useState<number[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setSeconds((prev) => {
          const next = prev + 1;
          if (targetCooldown && next >= targetCooldown) {
            soundFx.playAlarm();
            setIsRunning(false);
          }
          return next;
        });
      }, 1000);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRunning, targetCooldown]);

  const toggleRun = () => {
    soundFx.playTap();
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    soundFx.playTap();
    setIsRunning(false);
    setSeconds(0);
    setTargetCooldown(null);
  };

  const addLap = () => {
    soundFx.playTap();
    setLaps((prev) => [seconds, ...prev.slice(0, 4)]);
  };

  const startPresetTimer = (duration: number) => {
    soundFx.playTap();
    setSeconds(0);
    setTargetCooldown(duration);
    setIsRunning(true);
  };

  const formatTime = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progressPercent = targetCooldown ? Math.min(100, (seconds / targetCooldown) * 100) : 0;

  return (
    <div className="flex flex-col h-full bg-slate-950/90 text-slate-100 p-2.5 gap-2 font-sans select-none justify-between">
      {/* Timer Main Display */}
      <div className="flex flex-col items-center justify-center bg-slate-900/80 border border-white/10 rounded-xl p-3 relative overflow-hidden shadow-inner">
        {/* Progress Bar Background */}
        {targetCooldown && (
          <div
            className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-amber-500 to-emerald-400 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        )}

        <div className="text-3xl font-mono font-bold tracking-wider text-cyan-300 drop-shadow-md">
          {formatTime(seconds)}
        </div>

        {targetCooldown && (
          <div className="text-[10px] text-amber-400 mt-1 font-medium flex items-center gap-1">
            <Bell className="w-3 h-3 animate-bounce" />
            <span>Target Cooldown: {targetCooldown}s</span>
          </div>
        )}
      </div>

      {/* Control Buttons */}
      <div className="flex items-center justify-center gap-2">
        <button
          onClick={toggleRun}
          className={`flex-1 py-1.5 rounded-lg font-medium text-xs flex items-center justify-center gap-1 shadow-md transition ${
            isRunning
              ? 'bg-amber-600 hover:bg-amber-500 text-white'
              : 'bg-emerald-600 hover:bg-emerald-500 text-white'
          }`}
        >
          {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-white" />}
          <span>{isRunning ? 'Jeda' : 'Mulai'}</span>
        </button>

        <button
          onClick={addLap}
          disabled={seconds === 0}
          className="bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 text-xs px-3 py-1.5 rounded-lg border border-white/10 transition"
        >
          Lap
        </button>

        <button
          onClick={resetTimer}
          className="bg-slate-800 hover:bg-rose-950 text-slate-300 hover:text-rose-300 text-xs p-2 rounded-lg border border-white/10 transition"
          title="Reset Stopwatch"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Preset Cooldowns for Games */}
      <div className="flex flex-col gap-1">
        <span className="text-[10px] text-slate-400 font-medium flex items-center gap-1">
          <Zap className="w-3 h-3 text-amber-400" />
          <span>Preset Skill / Cooldown Game:</span>
        </span>
        <div className="grid grid-cols-3 gap-1">
          <button
            onClick={() => startPresetTimer(30)}
            className="bg-slate-900 hover:bg-slate-800 border border-white/10 text-[10px] text-slate-200 py-1 rounded text-center transition"
          >
            ⚡ 30s Flash
          </button>
          <button
            onClick={() => startPresetTimer(60)}
            className="bg-slate-900 hover:bg-slate-800 border border-white/10 text-[10px] text-slate-200 py-1 rounded text-center transition"
          >
            🔥 60s Ulti
          </button>
          <button
            onClick={() => startPresetTimer(180)}
            className="bg-slate-900 hover:bg-slate-800 border border-white/10 text-[10px] text-slate-200 py-1 rounded text-center transition"
          >
            🐲 180s Lord
          </button>
        </div>
      </div>

      {/* Lap Times */}
      {laps.length > 0 && (
        <div className="bg-slate-900/60 rounded p-1 text-[10px] font-mono text-slate-400 flex flex-wrap gap-2 justify-center">
          {laps.map((l, idx) => (
            <span key={idx} className="bg-slate-800 px-1.5 py-0.5 rounded border border-white/5">
              #{laps.length - idx}: {formatTime(l)}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};
