import { useGameStore } from '../store/gameStore';

/**
 * Hook personalizado useControlsLogic.
 * Extrae los controles de deshacer, rehacer y reiniciar del estado global.
 */
export const useControlsLogic = () => {
  const { mode, undo, redo, undoStack, redoStack, resetGame } = useGameStore();

  return {
    mode,
    undo,
    redo,
    undoStackLength: undoStack.length,
    redoStackLength: redoStack.length,
    resetGame,
  };
};
