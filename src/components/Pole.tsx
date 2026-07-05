import React from 'react';
import { Disk } from './Disk';
import { usePoleLogic } from '../hooks/usePoleLogic';

interface PoleProps {
  index: number; // El índice numérico de este palo (0-indexed).
  label: string; // La letra identificadora del palo (ej: "A", "B", "C").
}

/**
 * Componente Pole.
 * Dibuja un palo del juego (postigo), incluyendo su base, su eje vertical
 * y la pila de discos.
 * Delega la validación de movimientos y lógica al hook usePoleLogic.
 */
export const Pole: React.FC<PoleProps> = ({ index, label }) => {
  const {
    disks,
    isSelected,
    isValidDestination,
    handlePoleClick,
    isStart,
    isEnd,
    mode,
    isFinished,
  } = usePoleLogic(index);

  return (
    <div
      onClick={handlePoleClick}
      className={`hanoi-pole-container ${
        mode === 'manual' && !isFinished ? 'hanoi-pole-clickable' : ''
      } ${
        isSelected
          ? 'hanoi-pole-selected'
          : isValidDestination
          ? 'hanoi-pole-valid-destination'
          : ''
      }`}
    >
      {/* Etiquetas e indicadores superiores (Ej: "A", "Inicio", "Meta") */}
      <div className="absolute top-4 flex flex-col items-center gap-1 select-none z-10">
        <span className="hanoi-pole-label">
          {label}
        </span>
        <div className="flex gap-1">
          {isStart && (
            <span className="hanoi-pole-badge-start">
              Inicio
            </span>
          )}
          {isEnd && (
            <span className="hanoi-pole-badge-end">
              Meta
            </span>
          )}
        </div>
      </div>

      {/* Eje Vertical del Palo (cambia a color púrpura si es origen, o cian si es destino válido) */}
      <div
        className={`hanoi-pole-shaft ${
          isSelected
            ? 'hanoi-pole-shaft-selected'
            : isValidDestination
            ? 'hanoi-pole-shaft-valid'
            : 'hanoi-pole-shaft-normal'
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
        className={`hanoi-pole-base ${
          isSelected
            ? 'hanoi-pole-base-selected'
            : isValidDestination
            ? 'hanoi-pole-base-valid'
            : 'hanoi-pole-base-normal'
        }`}
      />
    </div>
  );
};
