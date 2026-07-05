import React from 'react';
import { useGameStore } from '../store/gameStore';
import { Disk } from './Disk';
import { isValidMove } from '../algorithms/validator';

interface PoleProps {
  index: number; // El índice numérico de este palo (0-indexed).
  label: string; // La letra identificadora del palo (ej: "A", "B", "C").
}

/**
 * Componente Pole.
 * Dibuja un palo del juego (postigo), incluyendo su base, su eje vertical
 * y la pila de discos que tiene encima en orden inverso.
 * También se encarga de cambiar de color e iluminarse si es seleccionado
 * o si es un destino de movimiento válido.
 */
export const Pole: React.FC<PoleProps> = ({ index, label }) => {
  // Obtenemos los estados necesarios de la tienda global de Zustand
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

  // Lógica de ayuda al estudiante:
  // Determinamos si este palo es un destino legal para mover el disco seleccionado actual.
  let isValidDestination = false;
  if (selectedPole !== null && selectedPole !== index) {
    const selectedSourcePole = poles[selectedPole];
    if (selectedSourcePole && selectedSourcePole.length > 0) {
      // El disco que queremos mover es el de la cima del palo origen
      const selectedDisk = selectedSourcePole[selectedSourcePole.length - 1];
      // Validamos si se puede colocar encima de los discos del palo actual
      isValidDestination = isValidMove(selectedDisk, disks);
    }
  }

  // Ejecuta la selección cuando el usuario hace clic en el palo (solo en modo manual)
  const handlePoleClick = () => {
    if (mode === 'manual' && !isFinished) {
      selectPole(index);
    }
  };

  const isStart = startPole === index;
  const isEnd = endPole === index;

  return (
    <div
      onClick={handlePoleClick}
      className={`relative flex flex-col items-center justify-end h-[360px] md:h-[420px] px-2 rounded-2xl transition-all duration-200 ${
        mode === 'manual' && !isFinished
          ? 'cursor-pointer hover:bg-zinc-300/30 dark:hover:bg-neutral-800/10'
          : ''
      } ${
        isSelected
          ? 'bg-purple-500/5 dark:bg-purple-950/5 ring-2 ring-purple-500/50 shadow-[0_0_15px_rgba(168,85,247,0.15)]'
          : isValidDestination
          ? 'bg-cyan-500/5 dark:bg-cyan-950/5 ring-2 ring-cyan-500/40 shadow-[0_0_15px_rgba(6,182,212,0.15)]'
          : ''
      }`}
    >
      {/* Etiquetas e indicadores superiores (Ej: "A", "Inicio", "Meta") */}
      <div className="absolute top-4 flex flex-col items-center gap-1 select-none z-10">
        <span className="text-sm font-black text-zinc-700 dark:text-neutral-300 bg-white dark:bg-neutral-900 px-2.5 py-0.5 rounded-full border border-zinc-300/80 dark:border-neutral-800 shadow-sm">
          {label}
        </span>
        <div className="flex gap-1">
          {isStart && (
            <span className="text-[9px] font-bold bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400 border border-purple-200/50 dark:border-purple-800/30 px-1.5 py-0.5 rounded">
              Inicio
            </span>
          )}
          {isEnd && (
            <span className="text-[9px] font-bold bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-405 border border-cyan-200/50 dark:border-cyan-800/30 px-1.5 py-0.5 rounded animate-pulse">
              Meta
            </span>
          )}
        </div>
      </div>

      {/* Eje Vertical del Palo (cambia a color púrpura si es origen, o cian si es destino válido) */}
      <div
        className={`absolute bottom-6 w-2 md:w-3 rounded-full transition-all duration-200 ${
          isSelected
            ? 'bg-purple-500 shadow-[0_0_10px_#a855f7]'
            : isValidDestination
            ? 'bg-cyan-500 shadow-[0_0_10px_#06b6d4]'
            : 'bg-zinc-400 dark:bg-neutral-800'
        }`}
        style={{ height: '78%' }}
      />

      {/* Pila de discos (flex-col-reverse renderiza los discos apilados desde la base hacia arriba) */}
      <div className="w-full flex flex-col-reverse items-center gap-0.5 z-10 pb-6 min-h-[70%]">
        {disks.map((diskSize, idx) => {
          const isTop = idx === disks.length - 1;
          return (
            <Disk
              key={diskSize}
              size={diskSize}
              isTop={isTop}
              isSelected={isSelected}
            />
          );
        })}
      </div>

      {/* Base horizontal del palo */}
      <div
        className={`w-[85%] h-3 md:h-4 rounded-full border transition-all duration-200 ${
          isSelected
            ? 'bg-purple-100 border-purple-500 dark:bg-purple-950 dark:border-purple-500/80 shadow-[0_0_10px_rgba(168,85,247,0.2)]'
            : isValidDestination
            ? 'bg-cyan-100 border-cyan-500 dark:bg-cyan-950 dark:border-cyan-500/80'
            : 'bg-zinc-300 border-zinc-300 dark:bg-neutral-800 dark:border-neutral-800'
        }`}
      />
    </div>
  );
};
