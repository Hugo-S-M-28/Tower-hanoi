import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Trophy, RotateCcw } from 'lucide-react';
import { useGameStore } from './store/gameStore';
import { Header } from './components/Header';
import { ConfigPanel } from './components/ConfigPanel';
import { Board } from './components/Board';
import { Statistics } from './components/Statistics';
import { MoveHistory } from './components/MoveHistory';
import { Controls } from './components/Controls';
import './styles/index.css';

/**
 * Componente principal de la aplicación (App).
 * Estructura la interfaz de usuario en columnas/filas adaptables y administra los efectos globales
 * como el cronómetro, la inicialización del tema y la animación de confeti al ganar.
 */
export const App: React.FC = () => {
  // Suscripción al estado global de la aplicación mediante useGameStore.
  const {
    isFinished,
    isTimerRunning,
    tickTime,
    resetGame,
    mode,
    moves,
    diskCount,
    poleCount,
    timeElapsed,
    theme,
  } = useGameStore();

  // Efecto 1: Inicialización y sincronización del tema visual (Claro/Oscuro).
  // Se ejecuta al montar el componente y cada vez que el tema cambia.
  useEffect(() => {
    resetGame();
    
    // Agregamos o quitamos la clase 'dark' en el elemento raíz <html>.
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [resetGame, theme]);

  // Efecto 2: Bucle del cronómetro del juego en modo manual.
  // Ejecuta un tick cada 100ms utilizando setInterval de JavaScript.
  useEffect(() => {
    let intervalId: any = null;
    
    if (isTimerRunning) {
      intervalId = setInterval(() => {
        tickTime(100);
      }, 100);
    }
    
    // Función de limpieza (cleanup): apaga el intervalo cuando el cronómetro se detiene o el componente se desmonta.
    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isTimerRunning, tickTime]);

  // Efecto 3: Lanzamiento de la animación de confeti en bucle al completarse el juego.
  useEffect(() => {
    if (isFinished) {
      const duration = 2.5 * 1000; // Duración total de la lluvia de confeti.
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

      // Retorna un número aleatorio entre un rango (para dispersar las fuentes de confeti).
      const randomInRange = (min: number, max: number) => {
        return Math.random() * (max - min) + min;
      };

      const interval: any = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        
        // Lanzamos confeti desde el lado izquierdo de la pantalla (x=0.1 a 0.3)
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
        // Lanzamos confeti desde el lado derecho de la pantalla (x=0.7 a 0.9)
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
      }, 250);

      return () => clearInterval(interval);
    }
  }, [isFinished]);

  // Formatea el tiempo del modal de victoria a formato legible de minutos y segundos.
  const formatTime = (ms: number) => {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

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
        <div className="fixed inset-0 bg-slate-900/60 dark:bg-black/85 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="glass-panel p-8 max-w-md w-full text-center border-zinc-200 dark:border-neutral-800 flex flex-col items-center gap-6 shadow-[0_8px_32px_rgba(0,0,0,0.15)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.6)]">
            
            {/* Ícono de Trofeo Animado */}
            <div className="w-16 h-16 bg-gradient-to-tr from-yellow-500 to-amber-500 rounded-2xl flex items-center justify-center shadow-lg shadow-yellow-500/20">
              <Trophy className="w-9 h-9 text-slate-950 animate-bounce" />
            </div>

            <div>
              <h3 className="text-2xl font-black text-zinc-900 dark:text-neutral-100 uppercase tracking-wide">
                ¡Resolución Completada!
              </h3>
              <p className="text-sm text-zinc-650 dark:text-neutral-400 mt-2 font-semibold">
                {mode === 'manual' 
                  ? 'Has resuelto las Torres de Hanói de forma manual respetando todas las reglas.' 
                  : 'El resolvedor automático de Frame-Stewart ha completado la simulación.'}
              </p>
            </div>

            {/* Resumen Final de Estadísticas */}
            <div className="grid grid-cols-2 gap-4 w-full bg-zinc-50 dark:bg-neutral-950 p-4 rounded-xl border border-zinc-200 dark:border-neutral-900">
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
              className="flex items-center justify-center gap-2 w-full py-3 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl transition-all shadow-[0_4px_12px_rgba(168,85,247,0.2)] dark:shadow-[0_4px_12px_rgba(168,85,247,0.4)] active:scale-[0.98]"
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
