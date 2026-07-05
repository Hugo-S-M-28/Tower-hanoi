import React from 'react';
import { Undo2, Redo2, RotateCcw } from 'lucide-react';
import { useControlsLogic } from '../hooks/useControlsLogic';

/**
 * Componente Controls.
 * Proporciona los botones interactivos de "Deshacer", "Rehacer" y "Reiniciar"
 * en el modo de resolución manual.
 * Delega la lógica de negocio al hook useControlsLogic.
 */
export const Controls: React.FC = () => {
  const {
    mode,
    undo,
    redo,
    undoStackLength,
    redoStackLength,
    resetGame,
  } = useControlsLogic();

  // Si no estamos en el modo manual, estos controles de usuario no deben dibujarse en pantalla.
  if (mode !== 'manual') return null;

  return (
    <div className="flex items-center justify-center gap-3 w-full controls-card p-4">
      {/* Botón Deshacer (Undo) - Extrae el estado anterior de la pila undoStack */}
      <button
        onClick={undo}
        disabled={undoStackLength === 0}
        className="flex items-center gap-2 px-4 py-2 fluent-btn active:scale-[0.98]"
        title="Deshacer Movimiento"
      >
        <Undo2 className="w-4 h-4" />
        <span>Deshacer ({undoStackLength})</span>
      </button>

      {/* Botón Rehacer (Redo) - Extrae el estado siguiente de la pila redoStack */}
      <button
        onClick={redo}
        disabled={redoStackLength === 0}
        className="flex items-center gap-2 px-4 py-2 fluent-btn active:scale-[0.98]"
        title="Rehacer Movimiento"
      >
        <Redo2 className="w-4 h-4" />
        <span>Rehacer ({redoStackLength})</span>
      </button>

      {/* Botón Reiniciar (Reset) - Limpia todo el historial de juego y vuelve al estado de origen */}
      <button
        onClick={resetGame}
        className="flex items-center gap-2 px-4 py-2 reset-btn active:scale-[0.98]"
        title="Reiniciar Tablero"
      >
        <RotateCcw className="w-4 h-4" />
        <span>Reiniciar</span>
      </button>
    </div>
  );
};
