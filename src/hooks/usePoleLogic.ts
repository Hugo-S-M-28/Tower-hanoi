import { useGameStore } from '../store/gameStore';
import { isValidMove } from '../algorithms/validator';

/**
 * Hook personalizado usePoleLogic.
 * Proporciona el estado y comportamiento de un palo individual basado en su índice.
 */
export const usePoleLogic = (index: number) => {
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

  // Determinar si este palo es un destino de movimiento válido para el disco del palo origen seleccionado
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

  return {
    disks,
    isSelected,
    isValidDestination,
    handlePoleClick,
    isStart,
    isEnd,
    mode,
    isFinished,
  };
};
