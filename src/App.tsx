import React from 'react';
import { Trophy, RotateCcw } from 'lucide-react';
import { Header } from './components/Header';
import { ConfigPanel } from './components/ConfigPanel';
import { Board } from './components/Board';
import { Statistics } from './components/Statistics';
import { MoveHistory } from './components/MoveHistory';
import { Controls } from './components/Controls';
import { useAppLogic } from './hooks/useAppLogic';
import './styles/index.css';

/**
 * Componente principal de la aplicación (App).
 * Estructura la interfaz de usuario utilizando clases de estilos semánticas.
 * Delega toda la lógica de estado y efectos secundarios al hook useAppLogic.
 */
export const App: React.FC = () => {
  const {
    isFinished,
    resetGame,
    mode,
    moves,
    diskCount,
    poleCount,
    timeElapsed,
    formatTime,
  } = useAppLogic();

  return (
    <div className="min-h-screen flex flex-col pb-12 transition-colors duration-300">
      {/* Encabezado de la aplicación */}
      <Header />

      {/* Área del Contenido Principal */}
      <main className="w-full max-w-6xl mx-auto px-4 flex-1 flex flex-col md:flex-row gap-6">
        
        {/* Lado Izquierdo: Barra Lateral de Configuración e Historial */}
        <section className="flex flex-col gap-6 w-full md:w-auto md:min-w-[340px]">
          <ConfigPanel />
          <MoveHistory />
        </section>

        {/* Lado Derecho: Estadísticas, Tablero de los Palos y Controles de Deshacer/Rehacer */}
        <section className="flex-1 flex flex-col gap-6">
          <Statistics />
          <Board />
          <Controls />
        </section>

      </main>

      {/* Modal de Finalización / Victoria (se superpone al ganar la partida) */}
      {isFinished && (
        <div className="hanoi-victory-overlay">
          <div className="hanoi-victory-card animate-fade-in">
            
            {/* Ícono de Trofeo Animado */}
            <div className="hanoi-victory-trophy">
              <Trophy className="w-9 h-9 text-slate-950 animate-bounce" />
            </div>

            <div>
              <h3 className="hanoi-victory-title">
                ¡Resolución Completada!
              </h3>
              <p className="hanoi-victory-subtitle">
                {mode === 'manual' 
                  ? 'Has resuelto las Torres de Hanói de forma manual respetando todas las reglas.' 
                  : 'El resolvedor automático de Frame-Stewart ha completado la simulación.'}
              </p>
            </div>

            {/* Resumen Final de Estadísticas */}
            <div className="hanoi-victory-stats">
              <div>
                <p className="text-[10px] text-zinc-600 dark:text-neutral-500 uppercase tracking-wider font-extrabold">Movimientos</p>
                <p className="text-xl font-black text-purple-600 dark:text-purple-400 mt-0.5">{moves.length}</p>
              </div>
              <div>
                <p className="text-[10px] text-zinc-600 dark:text-neutral-500 uppercase tracking-wider font-extrabold">Configuración</p>
                <p className="text-sm font-bold text-cyan-600 dark:text-cyan-400 mt-1">
                  {diskCount} Discos / {poleCount} Palos
                </p>
              </div>
              {mode === 'manual' && (
                <div className="col-span-2 border-t border-zinc-200 dark:border-neutral-900 pt-3 mt-1">
                  <p className="text-[10px] text-zinc-600 dark:text-neutral-500 uppercase tracking-wider font-extrabold">Tiempo de Resolución</p>
                  <p className="text-lg font-mono font-bold text-amber-600 dark:text-amber-450 mt-0.5">
                    {formatTime(timeElapsed)}
                  </p>
                </div>
              )}
            </div>

            {/* Botón para reiniciar y comenzar una nueva partida */}
            <button
              onClick={resetGame}
              className="hanoi-victory-btn"
            >
              <RotateCcw className="w-4.5 h-4.5" />
              <span>Jugar de nuevo</span>
            </button>
            
          </div>
        </div>
      )}
    </div>
  );
};
