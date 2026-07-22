import React, { useState } from 'react';

export const CrosshairOverlay: React.FC = () => {
  const [style, setStyle] = useState<'dot' | 'cross' | 'ring' | 'chevron'>('cross');
  const [color, setColor] = useState('#06b6d4'); // Cyan default
  const [size, setSize] = useState(16);
  const [gap, setGap] = useState(4);

  return (
    <div className="fixed inset-0 z-[9980] pointer-events-none flex items-center justify-center">
      {/* Center Reticle */}
      <div className="relative flex items-center justify-center">
        {style === 'dot' && (
          <div
            className="rounded-full animate-pulse shadow-md"
            style={{
              width: `${size / 2}px`,
              height: `${size / 2}px`,
              backgroundColor: color,
              boxShadow: `0 0 10px ${color}`,
            }}
          />
        )}

        {style === 'cross' && (
          <div className="relative flex items-center justify-center">
            {/* Center dot */}
            <div className="w-1 h-1 rounded-full bg-white shadow-sm" />

            {/* Top bar */}
            <div
              className="absolute rounded-full"
              style={{
                width: '2px',
                height: `${size}px`,
                backgroundColor: color,
                bottom: `${gap}px`,
                boxShadow: `0 0 8px ${color}`,
              }}
            />
            {/* Bottom bar */}
            <div
              className="absolute rounded-full"
              style={{
                width: '2px',
                height: `${size}px`,
                backgroundColor: color,
                top: `${gap}px`,
                boxShadow: `0 0 8px ${color}`,
              }}
            />
            {/* Left bar */}
            <div
              className="absolute rounded-full"
              style={{
                height: '2px',
                width: `${size}px`,
                backgroundColor: color,
                right: `${gap}px`,
                boxShadow: `0 0 8px ${color}`,
              }}
            />
            {/* Right bar */}
            <div
              className="absolute rounded-full"
              style={{
                height: '2px',
                width: `${size}px`,
                backgroundColor: color,
                left: `${gap}px`,
                boxShadow: `0 0 8px ${color}`,
              }}
            />
          </div>
        )}

        {style === 'ring' && (
          <div
            className="rounded-full border-2 animate-pulse"
            style={{
              width: `${size * 1.5}px`,
              height: `${size * 1.5}px`,
              borderColor: color,
              boxShadow: `0 0 12px ${color}`,
            }}
          />
        )}

        {style === 'chevron' && (
          <div
            className="w-0 h-0 border-l-4 border-r-4 border-b-8 border-l-transparent border-r-transparent"
            style={{ borderBottomColor: color, filter: `drop-shadow(0 0 6px ${color})` }}
          />
        )}
      </div>
    </div>
  );
};
