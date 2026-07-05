import React from 'react';
import { Undo2, Redo2, RotateCcw } from 'lucide-react';
import { useGameStore } from '../store/gameStore';

/**
 * Componente Controls.
 * Proporciona los botones interactivos de "Deshacer", "Rehacer" y "Reiniciar"
 * en el modo de resolución manual.
 * Ayuda a los estudiantes a comprender cómo se consumen funciones de la pila
 * de historial para controlar el flujo de navegación temporal en una aplicación.
 */
export const Controls: React.FC = () => {
  const { mode, undo, redo, undoStack, redoStack, resetGame } = useGameStore();

  // Si no estamos en el modo manual, estos controles de usuario no deben dibujarse en pantalla.
  if (mode !== 'manual') return null;

  return (
    <div className="flex items-center justify-center gap-3 w-full controls-card p-4">
      {/* Botón Deshacer (Undo) - Extrae el estado anterior de la pila undoStack */}
      <button
        onClick={undo}
        disabled={undoStack.length === 0}
        className="flex items-center gap-2 px-4 py-2 fluent-btn active:scale-[0.98]"
        title="Deshacer Movimiento"
      >
        <Undo2 className="w-4 h-4" />
        <span>Deshacer ({undoStack.length})</span>
      </button>

      {/* Botón Rehacer (Redo) - Extrae el estado siguiente de la pila redoStack */}
      <button
        onClick={redo}
        disabled={redoStack.length === 0}
        className="flex items-center gap-2 px-4 py-2 fluent-btn active:scale-[0.98]"
        title="Rehacer Movimiento"
      >
        <Redo2 className="w-4 h-4" />
        <span>Rehacer ({redoStack.length})</span>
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
