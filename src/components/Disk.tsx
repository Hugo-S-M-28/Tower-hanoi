import React from 'react';
import { useDiskLogic } from '../hooks/useDiskLogic';

interface DiskProps {
  size: number;        // El tamaño o identificador único del disco (ej: 1 es el más pequeño, N el mayor).
  isTop: boolean;       // Indica si este disco es el de la cima de su palo (solo el superior se puede mover).
  isSelected: boolean;  // Indica si el palo en el que está el disco está seleccionado como origen.
}

/**
 * Componente Disk.
 * Dibuja un disco individual.
 * Delega los cálculos dinámicos de colores HSL y tamaños relativos al hook useDiskLogic.
 */
export const Disk: React.FC<DiskProps> = ({ size, isTop, isSelected }) => {
  const { color1, color2, glowColor, widthPercent, mode } = useDiskLogic(size);

  return (
    <div
      className={`hanoi-disk ${
        isTop && mode === 'manual' ? 'hanoi-disk-interactive' : ''
      } ${
        isSelected && isTop ? 'hanoi-disk-selected' : ''
      }`}
      style={{
        width: `${widthPercent}%`,
        background: `linear-gradient(135deg, ${color1}, ${color2})`,
        boxShadow: `0 4px 8px rgba(0, 0, 0, 0.2), 0 0 12px ${glowColor}`,
      }}
    >
      {/* Etiqueta con el número del disco en el centro */}
      <span className="hanoi-disk-label">
        {size}
      </span>
    </div>
  );
};
