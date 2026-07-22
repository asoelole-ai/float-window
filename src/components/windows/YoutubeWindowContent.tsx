import React, { useState } from 'react';
import { YOUTUBE_PRESETS, extractYoutubeId } from '../../utils/presets';
import { Play, Search, Youtube, ExternalLink, Music, RefreshCw, Volume2, Sparkles } from 'lucide-react';

interface YoutubeWindowContentProps {
  videoId?: string;
  onUpdateVideoId: (id: string) => void;
}

export const YoutubeWindowContent: React.FC<YoutubeWindowContentProps> = ({
  videoId = 'jfKfPfyJRdk',
  onUpdateVideoId,
}) => {
  const [inputUrl, setInputUrl] = useState('');
  const [currentId, setCurrentId] = useState(videoId);

  const handleApplyVideo = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputUrl.trim()) return;
    const extracted = extractYoutubeId(inputUrl);
    setCurrentId(extracted);
    onUpdateVideoId(extracted);
    setInputUrl('');
  };

  const handleSelectPreset = (id: string) => {
    setCurrentId(id);
    onUpdateVideoId(id);
  };

  return (
    <div className="flex flex-col h-full bg-slate-950/90 text-slate-100 p-2 gap-2 select-none overflow-hidden font-sans">
      {/* URL Search Bar */}
      <form onSubmit={handleApplyVideo} className="flex gap-1.5 items-center bg-slate-900/90 border border-white/10 rounded-lg p-1">
        <Youtube className="w-4 h-4 text-red-500 shrink-0 ml-1" />
        <input
          type="text"
          value={inputUrl}
          onChange={(e) => setInputUrl(e.target.value)}
          placeholder="Tempel URL YouTube / Video ID..."
          className="flex-1 bg-transparent text-xs text-white placeholder-slate-400 focus:outline-none px-1"
        />
        <button
          type="submit"
          className="bg-red-600 hover:bg-red-500 text-white text-xs px-2.5 py-1 rounded-md flex items-center gap-1 transition font-medium"
        >
          <Search className="w-3 h-3" />
          <span>Putar</span>
        </button>
      </form>

      {/* Embedded Iframe Container */}
      <div className="relative flex-1 w-full bg-black rounded-lg overflow-hidden border border-white/10 shadow-inner group min-h-[160px]">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${currentId}?autoplay=1&enablejsapi=1&origin=${window.location.origin}`}
          title="FloatDeck YouTube Player"
          className="w-full h-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>

      {/* Quick Presets & Control Strip */}
      <div className="flex flex-col gap-1 shrink-0">
        <div className="flex items-center justify-between text-[11px] text-slate-400 px-1 font-medium">
          <span className="flex items-center gap-1">
            <Music className="w-3 h-3 text-cyan-400" />
            <span>Preset Musik & Highlights:</span>
          </span>
          <span className="text-[10px] text-slate-500">ID: {currentId}</span>
        </div>

        <div className="grid grid-cols-2 gap-1.5">
          {YOUTUBE_PRESETS.map((preset) => (
            <button
              key={preset.id}
              onClick={() => handleSelectPreset(preset.youtubeId || 'jfKfPfyJRdk')}
              className={`text-left p-1.5 rounded-md text-[11px] border transition flex items-center gap-1.5 truncate ${
                currentId === preset.youtubeId
                  ? 'bg-red-500/20 border-red-500/50 text-red-300 font-semibold'
                  : 'bg-slate-900/60 border-white/5 hover:bg-slate-800 text-slate-300'
              }`}
            >
              <Play className="w-3 h-3 shrink-0 text-red-400 fill-red-400" />
              <div className="truncate">
                <div className="truncate font-medium">{preset.title}</div>
                <div className="text-[9px] text-slate-400">{preset.channel}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
