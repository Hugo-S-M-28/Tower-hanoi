import { useState } from 'react';
import { useGameStore } from '../store/gameStore';

/**
 * Hook personalizado useMoveHistoryLogic.
 * Administra el estado expandido/colapsado y maneja el proceso de exportación a archivo JSON.
 */
export const useMoveHistoryLogic = () => {
  const { moves } = useGameStore();
  const [isOpen, setIsOpen] = useState(false);

  const getPoleLabel = (idx: number) => {
    return String.fromCharCode(65 + idx);
  };

  const handleExportJSON = () => {
    if (moves.length === 0) return;
    
    const exportData = moves.map((move, index) => ({
      paso: index + 1,
      disco: move.diskId,
      origen: getPoleLabel(move.from),
      destino: getPoleLabel(move.to),
    }));

    const blob = new Blob([JSON.stringify(exportData, null, 2)], {
      type: 'application/json',
    });
    
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `hanoi-historial-movimientos.json`;
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    URL.revokeObjectURL(url);
  };

  const toggleOpen = () => {
    setIsOpen(prev => !prev);
  };

  return {
    moves,
    isOpen,
    toggleOpen,
    getPoleLabel,
    handleExportJSON,
  };
};
