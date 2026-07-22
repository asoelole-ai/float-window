import React, { useState } from 'react';
import { Calculator, Delete, RotateCcw } from 'lucide-react';
import { soundFx } from '../../utils/audio';

export const CalculatorWindowContent: React.FC = () => {
  const [display, setDisplay] = useState('0');
  const [formula, setFormula] = useState('');

  const handleNum = (num: string) => {
    soundFx.playTap();
    if (display === '0' || display === 'Error') {
      setDisplay(num);
    } else {
      setDisplay((prev) => prev + num);
    }
  };

  const handleOp = (op: string) => {
    soundFx.playTap();
    setFormula(display + ' ' + op + ' ');
    setDisplay('0');
  };

  const handleClear = () => {
    soundFx.playTap();
    setDisplay('0');
    setFormula('');
  };

  const handleEquals = () => {
    soundFx.playTap();
    try {
      const expr = formula + display;
      // Sanitize simple math evaluation
      const sanitized = expr.replace(/×/g, '*').replace(/÷/g, '/');
      // eslint-disable-next-line no-eval
      const res = eval(sanitized);
      setDisplay(String(res));
      setFormula('');
    } catch {
      setDisplay('Error');
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-950/90 text-slate-100 p-2 gap-2 font-mono select-none justify-between">
      {/* Display Screen */}
      <div className="bg-slate-900/90 border border-white/10 rounded-xl p-2.5 flex flex-col items-end justify-center min-h-[50px]">
        <div className="text-[10px] text-slate-400 h-3">{formula}</div>
        <div className="text-xl font-bold text-cyan-300 truncate w-full text-right">
          {display}
        </div>
      </div>

      {/* Numpad Buttons */}
      <div className="grid grid-cols-4 gap-1 flex-1">
        <button onClick={handleClear} className="bg-rose-900/60 hover:bg-rose-800 text-rose-300 text-xs font-bold p-2 rounded transition">
          C
        </button>
        <button onClick={() => handleOp('÷')} className="bg-slate-800 hover:bg-slate-700 text-cyan-400 font-bold p-2 rounded transition">
          ÷
        </button>
        <button onClick={() => handleOp('×')} className="bg-slate-800 hover:bg-slate-700 text-cyan-400 font-bold p-2 rounded transition">
          ×
        </button>
        <button onClick={() => handleOp('-')} className="bg-slate-800 hover:bg-slate-700 text-cyan-400 font-bold p-2 rounded transition">
          -
        </button>

        <button onClick={() => handleNum('7')} className="bg-slate-900 hover:bg-slate-800 text-slate-200 text-sm font-semibold p-2 rounded transition">
          7
        </button>
        <button onClick={() => handleNum('8')} className="bg-slate-900 hover:bg-slate-800 text-slate-200 text-sm font-semibold p-2 rounded transition">
          8
        </button>
        <button onClick={() => handleNum('9')} className="bg-slate-900 hover:bg-slate-800 text-slate-200 text-sm font-semibold p-2 rounded transition">
          9
        </button>
        <button onClick={() => handleOp('+')} className="bg-slate-800 hover:bg-slate-700 text-cyan-400 font-bold p-2 rounded transition">
          +
        </button>

        <button onClick={() => handleNum('4')} className="bg-slate-900 hover:bg-slate-800 text-slate-200 text-sm font-semibold p-2 rounded transition">
          4
        </button>
        <button onClick={() => handleNum('5')} className="bg-slate-900 hover:bg-slate-800 text-slate-200 text-sm font-semibold p-2 rounded transition">
          5
        </button>
        <button onClick={() => handleNum('6')} className="bg-slate-900 hover:bg-slate-800 text-slate-200 text-sm font-semibold p-2 rounded transition">
          6
        </button>
        <button onClick={handleEquals} rowSpan={2} className="row-span-2 bg-cyan-600 hover:bg-cyan-500 text-white font-bold p-2 rounded transition flex items-center justify-center text-base">
          =
        </button>

        <button onClick={() => handleNum('1')} className="bg-slate-900 hover:bg-slate-800 text-slate-200 text-sm font-semibold p-2 rounded transition">
          1
        </button>
        <button onClick={() => handleNum('2')} className="bg-slate-900 hover:bg-slate-800 text-slate-200 text-sm font-semibold p-2 rounded transition">
          2
        </button>
        <button onClick={() => handleNum('3')} className="bg-slate-900 hover:bg-slate-800 text-slate-200 text-sm font-semibold p-2 rounded transition">
          3
        </button>

        <button onClick={() => handleNum('0')} className="col-span-2 bg-slate-900 hover:bg-slate-800 text-slate-200 text-sm font-semibold p-2 rounded transition">
          0
        </button>
        <button onClick={() => handleNum('.')} className="bg-slate-900 hover:bg-slate-800 text-slate-200 text-sm font-semibold p-2 rounded transition">
          .
        </button>
      </div>
    </div>
  );
};
