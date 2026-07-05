import React from 'react';
import { useGameStore } from '../store/gameStore';

/**
 * Hook personalizado useConfigPanelLogic.
 * Agrupa la lectura del estado y los callbacks de configuración (discos, palos, velocidad de autoplay).
 */
export const useConfigPanelLogic = () => {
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
    return String.fromCharCode(65 + idx);
  };

  return {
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
  };
};
