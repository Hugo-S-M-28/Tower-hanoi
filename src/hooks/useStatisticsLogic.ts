import { useGameStore } from '../store/gameStore';
import { getMinimumMovesCount } from '../algorithms/frameStewart';

/**
 * Hook personalizado useStatisticsLogic.
 * Agrupa y procesa las estadísticas en tiempo real de la partida en juego.
 */
export const useStatisticsLogic = () => {
  const {
    moves,
    diskCount,
    poleCount,
    mode,
    autoMoves,
    autoMoveIndex,
    timeElapsed,
    poles,
    endPole,
  } = useGameStore();

  // Formatea un valor de tiempo en milisegundos a una cadena con formato: MM:SS.t
  const formatTime = (ms: number) => {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const tenths = Math.floor((ms % 1000) / 100);
    
    return `${minutes.toString().padStart(2, '0')}:${seconds
      .toString()
      .padStart(2, '0')}.${tenths}`;
  };

  const currentMovesCount = moves.length;
  
  // Cantidad mínima teórica de movimientos para la cantidad actual de discos y palos
  const optimalMovesCount = getMinimumMovesCount(diskCount, poleCount);

  // Cálculo del progreso porcentual
  let progressPercent = 0;
  if (mode === 'auto') {
    progressPercent = autoMoves.length > 0 ? Math.round((autoMoveIndex / autoMoves.length) * 100) : 0;
  } else {
    const disksOnTarget = poles[endPole]?.length || 0;
    progressPercent = diskCount > 0 ? Math.round((disksOnTarget / diskCount) * 100) : 0;
  }

  return {
    mode,
    timeElapsed,
    currentMovesCount,
    optimalMovesCount,
    progressPercent,
    formatTime,
  };
};
