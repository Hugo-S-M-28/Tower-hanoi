import React from 'react';
import { useGameStore } from '../store/gameStore';

interface DiskProps {
  size: number; // The size/id of the disk
  isTop: boolean; // Is it the top disk on its pole?
  isSelected: boolean; // Is the pole it's on currently selected?
}

export const Disk: React.FC<DiskProps> = ({ size, isTop, isSelected }) => {
  const { diskCount, mode } = useGameStore();

  // Calculate dynamic colors based on disk size relative to total disks
  // This generates a beautiful gradient spectrum automatically for any disk count (1 to 24)
  const hue = Math.round((size / diskCount) * 280); // 0 to 280 (red to purple/indigo)
  const color1 = `hsl(${hue}, 85%, 55%)`;
  const color2 = `hsl(${(hue + 40) % 360}, 90%, 45%)`;
  const glowColor = `rgba(${Math.round(hue % 255)}, 100, 255, 0.35)`;

  // Width is proportional to size (minimum width 15% to maximum width 95%)
  const widthPercent = 15 + (size / diskCount) * 80;

  return (
    <div
      className={`h-7 md:h-8 rounded-full border border-slate-950/20 flex items-center justify-center font-mono text-[10px] md:text-xs font-bold text-white shadow-md transition-all duration-200 ${
        isTop && mode === 'manual' ? 'cursor-pointer hover:-translate-y-0.5 hover:brightness-110' : ''
      } ${
        isSelected && isTop 
          ? 'ring-2 ring-purple-500 dark:ring-white ring-offset-2 ring-offset-white dark:ring-offset-neutral-950 animate-bounce' 
          : ''
      }`}
      style={{
        width: `${widthPercent}%`,
        background: `linear-gradient(135deg, ${color1}, ${color2})`,
        boxShadow: `0 4px 8px rgba(0, 0, 0, 0.2), 0 0 12px ${glowColor}`,
      }}
    >
      <span className="bg-black/30 px-1.5 py-0.5 rounded-full select-none font-sans text-[10px] font-extrabold">
        {size}
      </span>
    </div>
  );
};
