import React from 'react';
import { useGameStore } from '../store/gameStore';
import { Disk } from './Disk';
import { isValidMove } from '../algorithms/validator';

interface PoleProps {
  index: number;
  label: string;
}

export const Pole: React.FC<PoleProps> = ({ index, label }) => {
  const {
    poles,
    selectedPole,
    selectPole,
    mode,
    startPole,
    endPole,
    isFinished,
  } = useGameStore();

  const disks = poles[index] || [];
  const isSelected = selectedPole === index;

  // Determine if this pole is a valid destination for the currently selected disk
  let isValidDestination = false;
  if (selectedPole !== null && selectedPole !== index) {
    const selectedSourcePole = poles[selectedPole];
    if (selectedSourcePole && selectedSourcePole.length > 0) {
      const selectedDisk = selectedSourcePole[selectedSourcePole.length - 1];
      isValidDestination = isValidMove(selectedDisk, disks);
    }
  }

  const handlePoleClick = () => {
    if (mode === 'manual' && !isFinished) {
      selectPole(index);
    }
  };

  const isStart = startPole === index;
  const isEnd = endPole === index;

  return (
    <div
      onClick={handlePoleClick}
      className={`relative flex flex-col items-center justify-end h-[360px] md:h-[420px] px-2 rounded-2xl transition-all duration-200 ${
        mode === 'manual' && !isFinished
          ? 'cursor-pointer hover:bg-zinc-300/30 dark:hover:bg-neutral-800/10'
          : ''
      } ${
        isSelected
          ? 'bg-purple-500/5 dark:bg-purple-950/5 ring-2 ring-purple-500/50 shadow-[0_0_15px_rgba(168,85,247,0.15)]'
          : isValidDestination
          ? 'bg-cyan-500/5 dark:bg-cyan-950/5 ring-2 ring-cyan-500/40 shadow-[0_0_15px_rgba(6,182,212,0.15)]'
          : ''
      }`}
    >
      {/* Label and badges */}
      <div className="absolute top-4 flex flex-col items-center gap-1 select-none z-10">
        <span className="text-sm font-black text-zinc-700 dark:text-neutral-300 bg-white dark:bg-neutral-900 px-2.5 py-0.5 rounded-full border border-zinc-300/80 dark:border-neutral-800 shadow-sm">
          {label}
        </span>
        <div className="flex gap-1">
          {isStart && (
            <span className="text-[9px] font-bold bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400 border border-purple-200/50 dark:border-purple-800/30 px-1.5 py-0.5 rounded">
              Inicio
            </span>
          )}
          {isEnd && (
            <span className="text-[9px] font-bold bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-405 border border-cyan-200/50 dark:border-cyan-800/30 px-1.5 py-0.5 rounded animate-pulse">
              Meta
            </span>
          )}
        </div>
      </div>

      {/* The Vertical Pole Shaft */}
      <div
        className={`absolute bottom-6 w-2 md:w-3 rounded-full transition-all duration-200 ${
          isSelected
            ? 'bg-purple-500 shadow-[0_0_10px_#a855f7]'
            : isValidDestination
            ? 'bg-cyan-500 shadow-[0_0_10px_#06b6d4]'
            : 'bg-zinc-400 dark:bg-neutral-800'
        }`}
        style={{ height: '78%' }}
      />

      {/* The Disks Stack */}
      <div className="w-full flex flex-col-reverse items-center gap-0.5 z-10 pb-6 min-h-[70%]">
        {disks.map((diskSize, idx) => {
          const isTop = idx === disks.length - 1;
          return (
            <Disk
              key={diskSize}
              size={diskSize}
              isTop={isTop}
              isSelected={isSelected}
            />
          );
        })}
      </div>

      {/* The Pole Base */}
      <div
        className={`w-[85%] h-3 md:h-4 rounded-full border transition-all duration-200 ${
          isSelected
            ? 'bg-purple-100 border-purple-500 dark:bg-purple-950 dark:border-purple-500/80 shadow-[0_0_10px_rgba(168,85,247,0.2)]'
            : isValidDestination
            ? 'bg-cyan-100 border-cyan-500 dark:bg-cyan-950 dark:border-cyan-500/80'
            : 'bg-zinc-400 border-zinc-450 dark:bg-neutral-800 dark:border-neutral-800'
        }`}
      />
    </div>
  );
};
