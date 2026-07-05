import { useEffect } from 'react';
import { useGameStore } from '../store/gameStore';

/**
 * Hook personalizado useBoardLogic.
 * Registra y elimina los listeners del teclado y gestiona los estados del tablero interactivo.
 */
export const useBoardLogic = () => {
  const { poleCount, selectedPole, selectPole, mode, isFinished } = useGameStore();

  const getPoleLabel = (idx: number) => {
    return String.fromCharCode(65 + idx);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (mode !== 'manual' || isFinished) return;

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

  return {
    poleCount,
    selectedPole,
    mode,
    isFinished,
    getPoleLabel,
  };
};
