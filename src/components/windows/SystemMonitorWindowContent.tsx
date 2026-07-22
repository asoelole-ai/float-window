import React, { useState, useEffect } from 'react';
import { Activity, Gauge, Wifi, Cpu, RefreshCw, Zap } from 'lucide-react';

export const SystemMonitorWindowContent: React.FC = () => {
  const [fps, setFps] = useState(60);
  const [ping, setPing] = useState(18);
  const [cpuUsage, setCpuUsage] = useState(32);
  const [ramUsage, setRamUsage] = useState(48);
  const [fpsHistory, setFpsHistory] = useState<number[]>([58, 59, 60, 60, 59, 60, 60, 59, 60, 60]);

  // Simulate live dynamic system statistics updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Small realistic fluctuations
      const newFps = Math.floor(58 + Math.random() * 4);
      const newPing = Math.floor(14 + Math.random() * 12);
      const newCpu = Math.floor(28 + Math.random() * 15);
      const newRam = Math.floor(45 + Math.random() * 8);

      setFps(newFps);
      setPing(newPing);
      setCpuUsage(newCpu);
      setRamUsage(newRam);

      setFpsHistory((prev) => [...prev.slice(1), newFps]);
    }, 1200);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col h-full bg-slate-950/90 text-slate-100 p-2.5 gap-2 font-sans select-none justify-between">
      {/* Top Metrics Grid */}
      <div className="grid grid-cols-2 gap-2">
        {/* FPS Card */}
        <div className="bg-slate-900/80 border border-emerald-500/30 rounded-xl p-2 flex flex-col items-center">
          <div className="flex items-center gap-1 text-[10px] text-emerald-400 font-semibold uppercase tracking-wider">
            <Gauge className="w-3 h-3" />
            <span>Game FPS</span>
          </div>
          <div className="text-2xl font-mono font-bold text-emerald-300 mt-1">
            {fps} <span className="text-[10px] text-slate-400 font-normal">FPS</span>
          </div>
          <div className="text-[9px] text-slate-500">Target: 60 Hz</div>
        </div>

        {/* Ping Card */}
        <div className="bg-slate-900/80 border border-cyan-500/30 rounded-xl p-2 flex flex-col items-center">
          <div className="flex items-center gap-1 text-[10px] text-cyan-400 font-semibold uppercase tracking-wider">
            <Wifi className="w-3 h-3" />
            <span>Network Ping</span>
          </div>
          <div className="text-2xl font-mono font-bold text-cyan-300 mt-1">
            {ping} <span className="text-[10px] text-slate-400 font-normal">ms</span>
          </div>
          <div className="text-[9px] text-emerald-400 font-medium">Koneksi Bagus</div>
        </div>
      </div>

      {/* Dynamic Graph Visualizer */}
      <div className="bg-slate-900/90 border border-white/10 rounded-xl p-2 flex flex-col gap-1">
        <div className="flex justify-between items-center text-[10px] text-slate-400">
          <span className="flex items-center gap-1">
            <Activity className="w-3 h-3 text-cyan-400" /> Frame Time Graph
          </span>
          <span className="font-mono text-emerald-400">16.6ms</span>
        </div>

        {/* Bar Chart */}
        <div className="h-10 flex items-end justify-between gap-1 pt-1 px-1">
          {fpsHistory.map((val, idx) => {
            const heightPercent = Math.max(20, Math.min(100, (val / 60) * 100));
            return (
              <div
                key={idx}
                className="flex-1 bg-gradient-to-t from-cyan-600 to-emerald-400 rounded-t transition-all duration-300"
                style={{ height: `${heightPercent}%` }}
                title={`${val} FPS`}
              />
            );
          })}
        </div>
      </div>

      {/* CPU / RAM Usage Bars */}
      <div className="flex flex-col gap-1.5 text-[10px]">
        <div>
          <div className="flex justify-between text-slate-300 mb-0.5">
            <span className="flex items-center gap-1"><Cpu className="w-2.5 h-2.5 text-purple-400" /> CPU Load</span>
            <span className="font-mono text-purple-300">{cpuUsage}%</span>
          </div>
          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-purple-500 rounded-full transition-all duration-500" style={{ width: `${cpuUsage}%` }} />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-slate-300 mb-0.5">
            <span>RAM Memory</span>
            <span className="font-mono text-amber-300">{ramUsage}% (3.8 / 8.0 GB)</span>
          </div>
          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-amber-500 rounded-full transition-all duration-500" style={{ width: `${ramUsage}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
};
