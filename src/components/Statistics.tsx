import React from 'react';
import { Timer, MoveUp, Award, Percent } from 'lucide-react';
import { useStatisticsLogic } from '../hooks/useStatisticsLogic';

/**
 * Componente Statistics.
 * Muestra el estado del juego actual en tiempo real.
 * Delega los cálculos y procesamiento al hook useStatisticsLogic.
 */
export const Statistics: React.FC = () => {
  const {
    mode,
    timeElapsed,
    currentMovesCount,
    optimalMovesCount,
    progressPercent,
    formatTime,
  } = useStatisticsLogic();

  return (
    <div className="hanoi-stats-container">
      {/* Tarjeta 1: Tiempo Transcurrido */}
      <div className="hanoi-stat-card-wrapper">
        <div className="hanoi-stat-icon-time">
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
      <div className="hanoi-stat-card-wrapper">
        <div className="hanoi-stat-icon-moves">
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
      <div className="hanoi-stat-card-wrapper">
        <div className="hanoi-stat-icon-optimal">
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
      <div className="hanoi-stat-card-wrapper">
        <div className="hanoi-stat-icon-progress">
          <Percent className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[10px] uppercase tracking-wider text-zinc-500 dark:text-neutral-450 font-extrabold">Progreso</p>
          <div className="flex items-center gap-2">
            <span className="text-sm font-black text-emerald-600 dark:text-emerald-400">
              {progressPercent}%
            </span>
            <div className="hanoi-progress-track">
              <div 
                className="hanoi-progress-fill"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
