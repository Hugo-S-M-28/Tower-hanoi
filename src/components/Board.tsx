import React, { useEffect } from 'react';
import { useGameStore } from '../store/gameStore';
import { Pole } from './Pole';

/**
 * Componente Board.
 * Representa el tablero físico interactivo donde se posicionan los palos.
 * Incorpora un receptor de eventos de teclado (key listener) global para permitir
 * atajos de teclado rápidos (teclas '1' a '8') en el modo de resolución manual,
 * lo cual enseña a los estudiantes cómo capturar eventos globales en React.
 */
export const Board: React.FC = () => {
  const { poleCount, selectedPole, selectPole, mode, isFinished } = useGameStore();

  // Convierte un índice de palo a su etiqueta ASCII correspondiente.
  const getPoleLabel = (idx: number) => {
    return String.fromCharCode(65 + idx);
  };

  // Efecto de teclado: Escucha las pulsaciones de teclas numéricas para seleccionar palos.
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Solo escuchamos en modo manual y mientras no se haya completado el rompecabezas.
      if (mode !== 'manual' || isFinished) return;

      // Intentamos analizar el carácter de la tecla presionada como un número entero base 10.
      const keyNum = parseInt(e.key, 10);
      
      // Si la tecla es un número y está dentro del rango de palos configurado (1 a poleCount):
      if (!isNaN(keyNum) && keyNum >= 1 && keyNum <= poleCount) {
        // Seleccionamos el palo correspondiente (ajustado a índice base 0).
        selectPole(keyNum - 1);
      }
    };

    // Suscribimos el escucha de eventos al objeto global window.
    window.addEventListener('keydown', handleKeyDown);
    
    // Función de limpieza (cleanup): removemos el listener al desmontar para evitar fugas de memoria.
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mode, poleCount, selectPole, isFinished]);

  return (
    <div className="glass-panel p-6 flex flex-col gap-4 w-full flex-1 min-w-0">
      {/* Encabezado del Tablero */}
      <div className="flex items-center justify-between border-b border-zinc-200 dark:border-neutral-800 pb-3">
        <div>
          <h2 className="fluent-title text-lg">Tablero de Juego</h2>
          {mode === 'manual' && !isFinished && (
            <p className="fluent-subtext text-[10px] mt-0.5 hidden sm:block">
              Tip: Usa los números <strong className="text-purple-650 dark:text-purple-400 font-bold">1-{poleCount}</strong> en tu teclado para mover discos rápidamente.
            </p>
          )}
        </div>
        {/* Indicador flotante que ayuda al estudiante a recordar qué palo seleccionó como origen */}
        {selectedPole !== null && (
          <span className="text-xs bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400 border border-purple-200 dark:border-purple-800/40 px-2.5 py-0.5 rounded-md animate-pulse font-bold">
            Origen: Palo {getPoleLabel(selectedPole)} (Elige destino)
          </span>
        )}
      </div>

      {/* Rejilla de Palos (Responsive Grid) */}
      {/* Usamos estilos en línea dinámicos para definir el número de columnas del grid (gridTemplateColumns) */}
      {/* según la cantidad de palos configurados, asegurando que se adapte proporcionalmente */}
      <div
        className="grid gap-2 sm:gap-4 md:gap-6 w-full py-4 items-end bg-zinc-200/40 dark:bg-neutral-950/20 rounded-xl border border-zinc-300/50 dark:border-neutral-800/40 p-2 sm:p-4 overflow-x-auto transition-colors"
        style={{
          gridTemplateColumns: `repeat(${poleCount}, minmax(110px, 1fr))`,
        }}
      >
        {Array.from({ length: poleCount }).map((_, idx) => (
          <Pole
            key={idx}
            index={idx}
            label={getPoleLabel(idx)}
          />
        ))}
      </div>
    </div>
  );
};
