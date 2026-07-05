import React from 'react';
import { Pole } from './Pole';
import { useBoardLogic } from '../hooks/useBoardLogic';

/**
 * Componente Board.
 * Representa el tablero físico interactivo donde se posicionan los palos.
 * Delega la lógica del teclado y estado al hook useBoardLogic.
 */
export const Board: React.FC = () => {
  const { poleCount, selectedPole, mode, isFinished, getPoleLabel } = useBoardLogic();

  return (
    <div className="hanoi-board-container">
      {/* Encabezado del Tablero */}
      <div className="flex items-center justify-between border-b border-zinc-200 dark:border-neutral-800 pb-3">
        <div>
          <h2 className="fluent-title text-lg">Tablero de Juego</h2>
          {mode === 'manual' && !isFinished && (
            <p className="fluent-subtext text-[10px] mt-0.5 hidden sm:block">
              Tip: Usa los números <strong className="text-purple-650 dark:text-purple-400 font-bold">1-{poleCount}</strong> en tu teclado para mover discos rápidamente.
            </p>
          )}
        </div>
        {/* Indicador flotante que ayuda al estudiante a recordar qué palo seleccionó como origen */}
        {selectedPole !== null && (
          <span className="text-xs bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400 border border-purple-200 dark:border-purple-800/40 px-2.5 py-0.5 rounded-md animate-pulse font-bold">
            Origen: Palo {getPoleLabel(selectedPole)} (Elige destino)
          </span>
        )}
      </div>

      {/* Rejilla de Palos (Responsive Grid) */}
      <div
        className="hanoi-board-grid"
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
