import React from 'react';
import { Undo2, Redo2, RotateCcw } from 'lucide-react';
import { useGameStore } from '../store/gameStore';

export const Controls: React.FC = () => {
  const { mode, undo, redo, undoStack, redoStack, resetGame } = useGameStore();

  if (mode !== 'manual') return null;

  return (
    <div className="flex items-center justify-center gap-3 w-full controls-card p-4">
      <button
        onClick={undo}
        disabled={undoStack.length === 0}
        className="flex items-center gap-2 px-4 py-2 fluent-btn active:scale-[0.98]"
        title="Deshacer Movimiento"
      >
        <Undo2 className="w-4 h-4" />
        <span>Deshacer ({undoStack.length})</span>
      </button>

      <button
        onClick={redo}
        disabled={redoStack.length === 0}
        className="flex items-center gap-2 px-4 py-2 fluent-btn active:scale-[0.98]"
        title="Rehacer Movimiento"
      >
        <Redo2 className="w-4 h-4" />
        <span>Rehacer ({redoStack.length})</span>
      </button>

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
