import React from 'react';
import { Timer, MoveUp, Award, Percent } from 'lucide-react';
import { useGameStore } from '../store/gameStore';
import { getMinimumMovesCount } from '../algorithms/frameStewart';

/**
 * Componente Statistics.
 * Muestra el estado del juego actual en tiempo real a los estudiantes:
 * 1. Tiempo transcurrido (en modo manual).
 * 2. Cantidad de movimientos realizados.
 * 3. Cantidad óptima mínima teórica calculada con Frame-Stewart/clásico.
 * 4. Porcentaje de progreso de resolución de los discos.
 */
export const Statistics: React.FC = () => {
  // Suscripción al estado global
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

  /**
   * Formatea un valor de tiempo en milisegundos a una cadena con formato: MM:SS.t (Décimas de segundo).
   * Ayuda a los estudiantes a comprender cómo manipular cadenas y formateo básico en JS/TS.
   */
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
  
  // Obtenemos la cantidad mínima teórica de movimientos para la cantidad actual de discos y palos.
  const optimalMovesCount = getMinimumMovesCount(diskCount, poleCount);

  // Cálculo del porcentaje de progreso:
  let progressPercent = 0;
  if (mode === 'auto') {
    // En modo automático, es el índice del movimiento actual sobre el total de movimientos de la simulación.
    progressPercent = autoMoves.length > 0 ? Math.round((autoMoveIndex / autoMoves.length) * 100) : 0;
  } else {
    // En modo manual, contamos cuántos discos se han apilado correctamente en el palo de destino final.
    const disksOnTarget = poles[endPole]?.length || 0;
    progressPercent = diskCount > 0 ? Math.round((disksOnTarget / diskCount) * 100) : 0;
  }

  return (
    <div className="glass-panel p-5 grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
      {/* Tarjeta 1: Tiempo Transcurrido */}
      <div className="flex items-center gap-3 stat-card p-3">
        <div className="p-2 bg-amber-500/15 text-amber-600 dark:text-amber-400 rounded-lg animate-pulse-glow">
          <Timer className="w-5 h-5 animate-pulse" />
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-wider text-zinc-500 dark:text-neutral-450 font-extrabold">Tiempo</p>
          <p className="text-sm font-mono font-black text-amber-650 dark:text-amber-400">
            {mode === 'manual' ? formatTime(timeElapsed) : 'N/A (Auto)'}
          </p>
        </div>
      </div>

      {/* Tarjeta 2: Contador de Movimientos */}
      <div className="flex items-center gap-3 stat-card p-3">
        <div className="p-2 bg-purple-500/15 text-purple-600 dark:text-purple-400 rounded-lg">
          <MoveUp className="w-5 h-5" />
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-wider text-zinc-500 dark:text-neutral-450 font-extrabold">Movimientos</p>
          <p className="text-sm font-black text-purple-700 dark:text-purple-400">
            {currentMovesCount}
          </p>
        </div>
      </div>

      {/* Tarjeta 3: Mínimo Óptimo Teórico */}
      <div className="flex items-center gap-3 stat-card p-3">
        <div className="p-2 bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 rounded-lg">
          <Award className="w-5 h-5" />
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-wider text-zinc-500 dark:text-neutral-450 font-extrabold">Óptimo Mínimo</p>
          <p className="text-sm font-black text-cyan-600 dark:text-cyan-400">
            {optimalMovesCount}
          </p>
        </div>
      </div>

      {/* Tarjeta 4: Progreso Porcentual y Barra Visual */}
      <div className="flex items-center gap-3 stat-card p-3">
        <div className="p-2 bg-emerald-500/15 text-emerald-600 dark:text-emerald-450 rounded-lg">
          <Percent className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[10px] uppercase tracking-wider text-zinc-500 dark:text-neutral-450 font-extrabold">Progreso</p>
          <div className="flex items-center gap-2">
            <span className="text-sm font-black text-emerald-600 dark:text-emerald-400">
              {progressPercent}%
            </span>
            <div className="flex-1 h-1.5 bg-zinc-200 dark:bg-neutral-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-emerald-500 dark:bg-emerald-500 transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
