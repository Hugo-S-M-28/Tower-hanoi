import { useGameStore } from '../store/gameStore';

/**
 * Hook personalizado useDiskLogic.
 * Calcula las propiedades visuales de un disco (colores degradados HSL, brillo, ancho proporcional)
 * basado en su tamaño relativo.
 */
export const useDiskLogic = (size: number) => {
  const { diskCount, mode } = useGameStore();

  const hue = Math.round((size / diskCount) * 280);
  const color1 = `hsl(${hue}, 85%, 55%)`;
  const color2 = `hsl(${(hue + 40) % 360}, 90%, 45%)`;
  const glowColor = `rgba(${Math.round(hue % 255)}, 100, 255, 0.35)`;

  const widthPercent = 15 + (size / diskCount) * 80;

  return {
    color1,
    color2,
    glowColor,
    widthPercent,
    mode,
  };
};
