import React from 'react';
import { useGameStore } from '../store/gameStore';

interface DiskProps {
  size: number;        // El tamaño o identificador único del disco (ej: 1 es el más pequeño, N el mayor).
  isTop: boolean;       // Indica si este disco es el de la cima de su palo (solo el superior se puede mover).
  isSelected: boolean;  // Indica si el palo en el que está el disco está seleccionado como origen.
}

/**
 * Componente Disk.
 * Dibuja un disco individual. Calcula de forma automática su ancho y color de forma
 * proporcional a su tamaño relativo respecto al total de discos.
 */
export const Disk: React.FC<DiskProps> = ({ size, isTop, isSelected }) => {
  const { diskCount, mode } = useGameStore();

  // Explicación para estudiantes de la generación de colores HSL dinámicos:
  // HSL (Hue, Saturation, Lightness) permite cambiar de color alternando el valor de Matiz (Hue) de 0 a 360 grados.
  // Dividimos la escala de 0 a 280 (del rojo al violeta/índigo) entre la cantidad total de discos
  // para que cada tamaño de disco tenga un matiz de color único y visualmente distinguible.
  const hue = Math.round((size / diskCount) * 280); 
  const color1 = `hsl(${hue}, 85%, 55%)`; // Color base del degradado.
  const color2 = `hsl(${(hue + 40) % 360}, 90%, 45%)`; // Color secundario del degradado.
  const glowColor = `rgba(${Math.round(hue % 255)}, 100, 255, 0.35)`; // Brillo neon personalizado.

  // El ancho del disco aumenta proporcionalmente según su tamaño.
  // El disco más pequeño ocupa el 15% del espacio disponible, y el más grande ocupa el 95%.
  const widthPercent = 15 + (size / diskCount) * 80;

  return (
    <div
      className={`h-7 md:h-8 rounded-full border border-slate-950/20 flex items-center justify-center font-mono text-[10px] md:text-xs font-bold text-white shadow-md transition-all duration-200 ${
        isTop && mode === 'manual' ? 'cursor-pointer hover:-translate-y-0.5 hover:brightness-110' : ''
      } ${
        isSelected && isTop 
          ? 'ring-2 ring-purple-500 dark:ring-white ring-offset-2 ring-offset-white dark:ring-offset-neutral-950 animate-bounce' 
          : ''
      }`}
      style={{
        width: `${widthPercent}%`,
        background: `linear-gradient(135deg, ${color1}, ${color2})`,
        boxShadow: `0 4px 8px rgba(0, 0, 0, 0.2), 0 0 12px ${glowColor}`,
      }}
    >
      {/* Etiqueta con el número del disco en el centro */}
      <span className="bg-black/30 px-1.5 py-0.5 rounded-full select-none font-sans text-[10px] font-extrabold">
        {size}
      </span>
    </div>
  );
};
