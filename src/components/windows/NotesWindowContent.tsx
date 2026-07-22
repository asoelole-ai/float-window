import React, { useState, useEffect } from 'react';
import { FileText, Copy, Check, Trash2, ListCheck, Sparkles, Save } from 'lucide-react';

interface NotesWindowContentProps {
  noteContent?: string;
  onUpdateNotes: (content: string) => void;
}

export const NotesWindowContent: React.FC<NotesWindowContentProps> = ({
  noteContent = '',
  onUpdateNotes,
}) => {
  const [text, setText] = useState(
    noteContent ||
      `📝 FloatDeck Catatan Game & Taktik
-----------------------------------
• Build Hero / Combo:
  1. Skill 2 -> Skill 1 -> Ultimate
  2. Item Core: Swift Boots, Blade of Despair
• Catatan Timer Boss Spawn: 15:30
• Password Room Tournament: #FL2026`
  );
  const [copied, setCopied] = useState(false);
  const [savedStatus, setSavedStatus] = useState(false);

  useEffect(() => {
    if (noteContent) {
      setText(noteContent);
    }
  }, [noteContent]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setText(val);
    onUpdateNotes(val);
    setSavedStatus(true);
    setTimeout(() => setSavedStatus(false), 1500);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleInsertTemplate = (templateType: string) => {
    let snippet = '';
    if (templateType === 'cheat') {
      snippet = `\n[🎮 Cheat / Build Template]\n• Main Skill Max: Skill 1\n• Runes: Attack Speed + Crit\n• Target Enemy: Marksman / Mage`;
    } else if (templateType === 'checklist') {
      snippet = `\n[☑️ Checklist Tugas / Game Quest]\n[ ] Daily Mission 1\n[ ] Claim Battle Pass Reward\n[ ] Upgrade Emblem Level 60`;
    }
    const updated = text + snippet;
    setText(updated);
    onUpdateNotes(updated);
  };

  return (
    <div className="flex flex-col h-full bg-slate-950/90 text-slate-100 p-2 gap-2 font-sans select-none">
      {/* Top Toolbar */}
      <div className="flex items-center justify-between bg-slate-900/80 border border-white/10 rounded-lg p-1 px-2 text-xs">
        <div className="flex items-center gap-1.5 text-cyan-400 font-medium">
          <FileText className="w-3.5 h-3.5" />
          <span>Note Pad</span>
          {savedStatus && (
            <span className="text-[9px] text-emerald-400 flex items-center gap-0.5 animate-fade-in">
              <Save className="w-2.5 h-2.5" /> Autosaved
            </span>
          )}
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => handleInsertTemplate('cheat')}
            title="Sisipkan Template Build Game"
            className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] px-2 py-0.5 rounded border border-white/10 transition"
          >
            + Build
          </button>
          <button
            onClick={() => handleInsertTemplate('checklist')}
            title="Sisipkan Checklist Quest"
            className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] px-2 py-0.5 rounded border border-white/10 transition"
          >
            + Quest
          </button>
          <button
            onClick={handleCopy}
            className="bg-cyan-600 hover:bg-cyan-500 text-white text-[10px] px-2 py-0.5 rounded flex items-center gap-1 transition"
          >
            {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
            <span>{copied ? 'Tercopy' : 'Copy'}</span>
          </button>
          <button
            onClick={() => {
              setText('');
              onUpdateNotes('');
            }}
            title="Bersihkan Catatan"
            className="hover:bg-rose-500/20 text-rose-400 p-1 rounded transition"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Editable Area */}
      <textarea
        value={text}
        onChange={handleChange}
        placeholder="Tulis catatan, taktik game, atau kode cheat di sini..."
        className="flex-1 w-full bg-slate-900/60 border border-white/10 rounded-lg p-2.5 text-xs font-mono text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 resize-none leading-relaxed"
      />
    </div>
  );
};
