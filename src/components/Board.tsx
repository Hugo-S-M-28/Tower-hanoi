import React, { useEffect } from 'react';
import { useGameStore } from '../store/gameStore';
import { Pole } from './Pole';

export const Board: React.FC = () => {
  const { poleCount, selectedPole, selectPole, mode, isFinished } = useGameStore();

  const getPoleLabel = (idx: number) => {
    return String.fromCharCode(65 + idx);
  };

  // Keyboard shortcuts listener for manual mode
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (mode !== 'manual' || isFinished) return;

      // Listen for keys '1' to '8'
      const keyNum = parseInt(e.key, 10);
      if (!isNaN(keyNum) && keyNum >= 1 && keyNum <= poleCount) {
        selectPole(keyNum - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mode, poleCount, selectPole, isFinished]);

  return (
    <div className="glass-panel p-6 flex flex-col gap-4 w-full flex-1 min-w-0">
      <div className="flex items-center justify-between border-b border-zinc-200 dark:border-neutral-800 pb-3">
        <div>
          <h2 className="fluent-title text-lg">Tablero de Juego</h2>
          {mode === 'manual' && !isFinished && (
            <p className="fluent-subtext text-[10px] mt-0.5 hidden sm:block">
              Tip: Usa los números <strong className="text-purple-650 dark:text-purple-400 font-bold">1-{poleCount}</strong> en tu teclado para mover discos rápidamente.
            </p>
          )}
        </div>
        {selectedPole !== null && (
          <span className="text-xs bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400 border border-purple-200 dark:border-purple-800/40 px-2.5 py-0.5 rounded-md animate-pulse font-bold">
            Origen: Palo {getPoleLabel(selectedPole)} (Elige destino)
          </span>
        )}
      </div>

      {/* Responsive Grid for Poles */}
      <div
        className="grid gap-2 sm:gap-4 md:gap-6 w-full py-4 items-end bg-zinc-200/40 dark:bg-neutral-950/20 rounded-xl border border-zinc-300/50 dark:border-neutral-800/40 p-2 sm:p-4 overflow-x-auto transition-colors"
        style={{
          gridTemplateColumns: `repeat(${poleCount}, minmax(110px, 1fr))`,
        }}
      >
        {Array.from({ length: poleCount }).map((_, idx) => (
          <Pole
            key={idx}
            index={idx}
            label={getPoleLabel(idx)}
          />
        ))}
      </div>
    </div>
  );
};
