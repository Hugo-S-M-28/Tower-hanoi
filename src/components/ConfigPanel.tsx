import React from 'react';
import { Settings, Play, Pause, RotateCcw, FastForward, Rewind } from 'lucide-react';
import { useGameStore } from '../store/gameStore';

export const ConfigPanel: React.FC = () => {
  const {
    diskCount,
    setDiskCount,
    poleCount,
    setPoleCount,
    startPole,
    setStartPole,
    endPole,
    setEndPole,
    mode,
    speed,
    setSpeed,
    resetGame,
    isPlaying,
    startPlayback,
    pausePlayback,
    stepForward,
    stepBackward,
    autoMoves,
    autoMoveIndex,
  } = useGameStore();

  const handleDiskChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDiskCount(parseInt(e.target.value, 10));
  };

  const handlePoleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPoleCount(parseInt(e.target.value, 10));
  };

  const handleSpeedChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSpeed(parseInt(e.target.value, 10));
  };

  const getPoleLabel = (idx: number) => {
    return String.fromCharCode(65 + idx); // A, B, C, D...
  };

  return (
    <div className="glass-panel p-6 flex flex-col gap-6 w-full max-w-sm">
      <div className="flex items-center gap-2 border-b border-zinc-200 dark:border-neutral-800 pb-3">
        <Settings className="w-5 h-5 text-purple-650 dark:text-purple-450" />
        <h2 className="fluent-title text-lg">Configuración</h2>
      </div>

      {/* Disk Count Slider */}
      <div className="flex flex-col gap-2">
        <div className="flex justify-between items-center">
          <label className="fluent-label text-sm">Discos</label>
          <span className="bg-purple-55 dark:bg-purple-950/30 border border-purple-200/50 dark:border-purple-900/30 text-purple-750 dark:text-purple-400 px-2 py-0.5 rounded-md text-xs font-bold font-mono">
            {diskCount}
          </span>
        </div>
        <input
          type="range"
          min="1"
          max="24"
          value={diskCount}
          onChange={handleDiskChange}
          disabled={isPlaying}
          className="w-full h-1.5 bg-zinc-200 dark:bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-purple-600 dark:accent-purple-500 disabled:opacity-50"
        />
        {diskCount > 15 && mode === 'auto' && poleCount === 3 && (
          <span className="text-[10px] text-amber-600 dark:text-amber-400 font-medium">
            ⚠️ Con 3 palos, la resolución automática tardará mucho para más de 15 discos.
          </span>
        )}
      </div>

      {/* Pole Count Slider */}
      <div className="flex flex-col gap-2">
        <div className="flex justify-between items-center">
          <label className="fluent-label text-sm">Palos (Postes)</label>
          <span className="bg-cyan-55 dark:bg-cyan-950/30 border border-cyan-200/50 dark:border-cyan-900/30 text-cyan-750 dark:text-cyan-400 px-2 py-0.5 rounded-md text-xs font-bold font-mono">
            {poleCount}
          </span>
        </div>
        <input
          type="range"
          min="3"
          max="8"
          value={poleCount}
          onChange={handlePoleChange}
          disabled={isPlaying}
          className="w-full h-1.5 bg-zinc-200 dark:bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-cyan-600 dark:accent-cyan-500 disabled:opacity-50"
        />
      </div>

      {/* Start Pole Selection */}
      <div className="flex flex-col gap-2">
        <label className="fluent-label text-sm">Palo Origen</label>
        <div className="grid grid-cols-4 gap-2">
          {Array.from({ length: poleCount }).map((_, idx) => {
            const active = startPole === idx;
            const disabled = endPole === idx || isPlaying;
            return (
              <button
                key={idx}
                onClick={() => setStartPole(idx)}
                disabled={disabled}
                className={`py-1.5 rounded-lg text-xs font-bold border transition-all duration-150 ${
                  active
                    ? 'bg-purple-600 border-purple-500 text-white shadow-[0_2px_8px_rgba(168,85,247,0.25)]'
                    : disabled
                    ? 'opacity-30 cursor-not-allowed border-transparent bg-zinc-100 text-zinc-400 dark:bg-neutral-900/50 dark:text-neutral-600'
                    : 'border-zinc-200 hover:bg-zinc-100 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:bg-neutral-800 text-zinc-650 dark:text-neutral-400 hover:text-zinc-800 dark:hover:text-neutral-200'
                }`}
              >
                {getPoleLabel(idx)}
              </button>
            );
          })}
        </div>
      </div>

      {/* End Pole Selection */}
      <div className="flex flex-col gap-2">
        <label className="fluent-label text-sm">Palo Destino</label>
        <div className="grid grid-cols-4 gap-2">
          {Array.from({ length: poleCount }).map((_, idx) => {
            const active = endPole === idx;
            const disabled = startPole === idx || isPlaying;
            return (
              <button
                key={idx}
                onClick={() => setEndPole(idx)}
                disabled={disabled}
                className={`py-1.5 rounded-lg text-xs font-bold border transition-all duration-150 ${
                  active
                    ? 'bg-cyan-600 border-cyan-500 text-white shadow-[0_2px_8px_rgba(6,182,212,0.25)]'
                    : disabled
                    ? 'opacity-30 cursor-not-allowed border-transparent bg-zinc-100 text-zinc-400 dark:bg-neutral-900/50 dark:text-neutral-600'
                    : 'border-zinc-200 hover:bg-zinc-100 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:bg-neutral-800 text-zinc-650 dark:text-neutral-400 hover:text-zinc-800 dark:hover:text-neutral-200'
                }`}
              >
                {getPoleLabel(idx)}
              </button>
            );
          })}
        </div>
      </div>

      {/* Autoplay Controls (Only visible in auto mode) */}
      {mode === 'auto' && (
        <div className="flex flex-col gap-4 border-t border-zinc-200 dark:border-neutral-800 pt-4 mt-2">
          {/* Speed slider */}
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center">
              <label className="fluent-label text-xs">Intervalo de Paso</label>
              <span className="text-xs font-mono font-bold text-cyan-650 dark:text-cyan-450">{speed} ms</span>
            </div>
            <input
              type="range"
              min="50"
              max="1500"
              step="50"
              value={speed}
              onChange={handleSpeedChange}
              className="w-full h-1 bg-zinc-200 dark:bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-cyan-600 dark:accent-cyan-500"
            />
          </div>

          {/* Autoplay buttons */}
          <div className="flex items-center justify-center gap-2">
            <button
              onClick={stepBackward}
              disabled={autoMoveIndex <= 0 || isPlaying}
              className="fluent-btn p-2.5 active:scale-[0.98]"
              title="Paso Anterior"
            >
              <Rewind className="w-4.5 h-4.5" />
            </button>

            {isPlaying ? (
              <button
                onClick={pausePlayback}
                className="flex items-center gap-2 px-5 py-2.5 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-xl shadow-md transition-all active:scale-[0.98]"
              >
                <Pause className="w-4.5 h-4.5 fill-white" />
                <span>Pausar</span>
              </button>
            ) : (
              <button
                onClick={startPlayback}
                disabled={autoMoveIndex >= autoMoves.length}
                className="flex items-center gap-2 px-5 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-xl disabled:opacity-45 shadow-[0_4px_12px_rgba(6,182,212,0.2)] dark:shadow-[0_4px_12px_rgba(6,182,212,0.4)] transition-all active:scale-[0.98]"
              >
                <Play className="w-4.5 h-4.5 fill-white" />
                <span>Resolver</span>
              </button>
            )}

            <button
              onClick={stepForward}
              disabled={autoMoveIndex >= autoMoves.length || isPlaying}
              className="fluent-btn p-2.5 active:scale-[0.98]"
              title="Siguiente Paso"
            >
              <FastForward className="w-4.5 h-4.5" />
            </button>

            <button
              onClick={resetGame}
              className="fluent-btn p-2.5 hover:text-rose-500 dark:hover:text-rose-400 active:scale-[0.98]"
              title="Reiniciar Simulación"
            >
              <RotateCcw className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>
      )}

      {/* Manual Controls reset (Only visible in manual mode) */}
      {mode === 'manual' && (
        <div className="border-t border-zinc-200 dark:border-neutral-800 pt-4 mt-2">
          <button
            onClick={resetGame}
            className="flex items-center justify-center gap-2 w-full py-2.5 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl shadow-[0_4px_12px_rgba(168,85,247,0.2)] dark:shadow-[0_4px_12px_rgba(168,85,247,0.4)] transition-all active:scale-[0.98]"
          >
            <RotateCcw className="w-4.5 h-4.5" />
            <span>Reiniciar Partida</span>
          </button>
        </div>
      )}
    </div>
  );
};
