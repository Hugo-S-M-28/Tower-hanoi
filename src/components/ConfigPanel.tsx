import React from 'react';
import { Settings, Play, Pause, RotateCcw, FastForward, Rewind } from 'lucide-react';
import { useConfigPanelLogic } from '../hooks/useConfigPanelLogic';

/**
 * Componente ConfigPanel.
 * Panel interactivo lateral que permite al usuario configurar y simular el juego.
 * Delega la lógica de negocio a useConfigPanelLogic.
 */
export const ConfigPanel: React.FC = () => {
  const {
    diskCount,
    poleCount,
    startPole,
    setStartPole,
    endPole,
    setEndPole,
    mode,
    speed,
    resetGame,
    isPlaying,
    startPlayback,
    pausePlayback,
    stepForward,
    stepBackward,
    autoMoves,
    autoMoveIndex,
    handleDiskChange,
    handlePoleChange,
    handleSpeedChange,
    getPoleLabel,
  } = useConfigPanelLogic();

  return (
    <div className="hanoi-config-panel">
      {/* Título de la Sección */}
      <div className="flex items-center gap-2 border-b border-zinc-200 dark:border-neutral-800 pb-3">
        <Settings className="w-5 h-5 text-purple-650 dark:text-purple-450" />
        <h2 className="fluent-title text-lg">Configuración</h2>
      </div>

      {/* Control Deslizante (Slider) de Discos */}
      <div className="flex flex-col gap-2">
        <div className="flex justify-between items-center">
          <label className="fluent-label text-sm">Discos</label>
          <span className="hanoi-badge-purple">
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
          className="hanoi-config-slider"
        />
        {/* Advertencia matemática sobre el crecimiento exponencial en el algoritmo clásico (3 palos) */}
        {diskCount > 15 && mode === 'auto' && poleCount === 3 && (
          <span className="text-[10px] text-amber-600 dark:text-amber-400 font-medium">
            ⚠️ Con 3 palos, la resolución automática tardará mucho para más de 15 discos.
          </span>
        )}
      </div>

      {/* Control Deslizante (Slider) de Palos */}
      <div className="flex flex-col gap-2">
        <div className="flex justify-between items-center">
          <label className="fluent-label text-sm">Palos (Postes)</label>
          <span className="hanoi-badge-cyan">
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
          className="hanoi-config-slider"
        />
      </div>

      {/* Selección del Palo de Origen (donde comienzan los discos) */}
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
                className={
                  active
                    ? 'hanoi-config-btn-active-purple'
                    : disabled
                    ? 'hanoi-config-btn-disabled'
                    : 'hanoi-config-btn-normal'
                }
              >
                {getPoleLabel(idx)}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selección del Palo de Destino (donde deben terminar los discos) */}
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
                className={
                  active
                    ? 'hanoi-config-btn-active-cyan'
                    : disabled
                    ? 'hanoi-config-btn-disabled'
                    : 'hanoi-config-btn-normal'
                }
              >
                {getPoleLabel(idx)}
              </button>
            );
          })}
        </div>
      </div>

      {/* Panel de Reproducción Automática (solo visible en modo 'auto') */}
      {mode === 'auto' && (
        <div className="flex flex-col gap-4 border-t border-zinc-200 dark:border-neutral-800 pt-4 mt-2">
          {/* Slider para ajustar la velocidad de los pasos */}
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center">
              <label className="fluent-label text-xs">Intervalo de Paso</label>
              <span className="text-xs font-mono font-bold text-cyan-650 dark:text-cyan-455">{speed} ms</span>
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

          {/* Botones de reproducción multimedia del resolvedor */}
          <div className="flex items-center justify-center gap-2">
            {/* Retroceder un paso en la simulación */}
            <button
              onClick={stepBackward}
              disabled={autoMoveIndex <= 0 || isPlaying}
              className="fluent-btn p-2.5 active:scale-[0.98]"
              title="Paso Anterior"
            >
              <Rewind className="w-4.5 h-4.5" />
            </button>

            {/* Iniciar / Pausar el resolvedor automático */}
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

            {/* Avanzar un paso en la simulación */}
            <button
              onClick={stepForward}
              disabled={autoMoveIndex >= autoMoves.length || isPlaying}
              className="fluent-btn p-2.5 active:scale-[0.98]"
              title="Siguiente Paso"
            >
              <FastForward className="w-4.5 h-4.5" />
            </button>

            {/* Reiniciar la simulación */}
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

      {/* Botón rápido de reiniciar en el menú lateral (solo visible en modo manual) */}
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
