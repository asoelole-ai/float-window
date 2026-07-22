import React, { useState } from 'react';
import { TIKTOK_PRESETS, extractYoutubeId } from '../../utils/presets';
import { Video, ChevronUp, ChevronDown, Sparkles, ExternalLink, Play, RotateCcw } from 'lucide-react';

interface TiktokWindowContentProps {
  videoId?: string;
  onUpdateVideoId: (id: string) => void;
}

export const TiktokWindowContent: React.FC<TiktokWindowContentProps> = ({
  videoId = 'e-ORhEE9VVg',
  onUpdateVideoId,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [inputUrl, setInputUrl] = useState('');

  const activePreset = TIKTOK_PRESETS[currentIdx] || TIKTOK_PRESETS[0];
  const activeId = videoId || activePreset.youtubeId || 'e-ORhEE9VVg';

  const handleNext = () => {
    const nextIdx = (currentIdx + 1) % TIKTOK_PRESETS.length;
    setCurrentIdx(nextIdx);
    if (TIKTOK_PRESETS[nextIdx].youtubeId) {
      onUpdateVideoId(TIKTOK_PRESETS[nextIdx].youtubeId!);
    }
  };

  const handlePrev = () => {
    const prevIdx = (currentIdx - 1 + TIKTOK_PRESETS.length) % TIKTOK_PRESETS.length;
    setCurrentIdx(prevIdx);
    if (TIKTOK_PRESETS[prevIdx].youtubeId) {
      onUpdateVideoId(TIKTOK_PRESETS[prevIdx].youtubeId!);
    }
  };

  const handleCustomLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputUrl) return;
    const extracted = extractYoutubeId(inputUrl);
    onUpdateVideoId(extracted);
    setInputUrl('');
  };

  return (
    <div className="flex flex-col h-full bg-slate-950/95 text-slate-100 p-2 gap-2 font-sans select-none overflow-hidden">
      {/* Top Bar Form */}
      <form onSubmit={handleCustomLink} className="flex gap-1 items-center bg-slate-900 border border-white/10 rounded-lg p-1">
        <Video className="w-3.5 h-3.5 text-cyan-400 ml-1 shrink-0" />
        <input
          type="text"
          value={inputUrl}
          onChange={(e) => setInputUrl(e.target.value)}
          placeholder="Paste Shorts / TikTok Link..."
          className="flex-1 bg-transparent text-[11px] text-white placeholder-slate-500 focus:outline-none px-1"
        />
        <button
          type="submit"
          className="bg-cyan-600 hover:bg-cyan-500 text-white text-[10px] px-2 py-1 rounded font-medium transition"
        >
          Muat
        </button>
      </form>

      {/* Main Vertical Player Frame */}
      <div className="relative flex-1 bg-black rounded-lg overflow-hidden border border-cyan-500/30 shadow-lg flex items-center justify-center">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${activeId}?autoplay=1&loop=1&playlist=${activeId}`}
          title="FloatDeck Shorts / TikTok Frame"
          className="w-full h-full border-0 object-cover"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />

        {/* Floating Side Action Bar */}
        <div className="absolute right-2 bottom-6 flex flex-col gap-2 z-10 bg-slate-900/80 p-1.5 rounded-full border border-white/20 backdrop-blur-md">
          <button
            onClick={handlePrev}
            title="Video Sebelumnya"
            className="p-1.5 hover:bg-cyan-500/30 text-white rounded-full transition active:scale-90"
          >
            <ChevronUp className="w-4 h-4 text-cyan-300" />
          </button>
          <button
            onClick={handleNext}
            title="Video Selanjutnya (Swipe Down)"
            className="p-1.5 hover:bg-cyan-500/30 text-white rounded-full transition active:scale-90"
          >
            <ChevronDown className="w-4 h-4 text-cyan-300" />
          </button>
        </div>
      </div>

      {/* Bottom Info Bar */}
      <div className="flex items-center justify-between bg-slate-900/80 border border-white/5 rounded-md px-2 py-1 text-[11px] text-slate-300">
        <div className="truncate pr-2">
          <span className="font-semibold text-cyan-300">{activePreset.channel}: </span>
          <span className="text-slate-200">{activePreset.title}</span>
        </div>
        <button
          onClick={handleNext}
          className="shrink-0 flex items-center gap-1 bg-cyan-950 hover:bg-cyan-900 border border-cyan-500/40 text-cyan-300 px-2 py-0.5 rounded text-[10px] font-medium transition"
        >
          <span>Lanjut</span>
          <Play className="w-2.5 h-2.5 fill-cyan-300" />
        </button>
      </div>
    </div>
  );
};
