import { useGameStore } from '../store/gameStore';

/**
 * Hook personalizado useHeaderLogic.
 * Proporciona el estado y manejadores para el componente Header, incluyendo la regla de juego alert.
 */
export const useHeaderLogic = () => {
  const { mode, setMode, theme, toggleTheme } = useGameStore();

  const showRules = () => {
    alert(
      "Reglas de las Torres de Hanói:\n\n" +
      "1. Solo puedes mover un disco a la vez.\n" +
      "2. Cada movimiento consiste en tomar el disco superior de una de las pilas y colocarlo sobre otra pila.\n" +
      "3. Ningún disco puede colocarse encima de otro disco que sea más pequeño que él.\n\n" +
      "Modos de juego:\n" +
      "- Manual: Mueve los discos haciendo clic en el palo de origen y luego en el de destino.\n" +
      "- Auto: Observa cómo el algoritmo óptimo de Frame-Stewart resuelve el puzzle paso a paso."
    );
  };

  return {
    mode,
    setMode,
    theme,
    toggleTheme,
    showRules,
  };
};
