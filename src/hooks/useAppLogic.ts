import { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { useGameStore } from '../store/gameStore';

/**
 * Hook personalizado useAppLogic.
 * Encapsula la lógica de sincronización del tema, cronómetro del juego,
 * animación de victoria con confeti y proporciona las variables de estado necesarias para App.tsx.
 */
export const useAppLogic = () => {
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

  // Sincronización del tema visual (Claro/Oscuro) al arrancar y cambiar el estado
  useEffect(() => {
    resetGame();
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [resetGame, theme]);

  // Bucle del cronómetro en modo manual
  useEffect(() => {
    let intervalId: any = null;
    if (isTimerRunning) {
      intervalId = setInterval(() => {
        tickTime(100);
      }, 100);
    }
    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isTimerRunning, tickTime]);

  // Animación de confeti en bucle al finalizar el juego
  useEffect(() => {
    if (isFinished) {
      const duration = 2.5 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

      const randomInRange = (min: number, max: number) => {
        return Math.random() * (max - min) + min;
      };

      const interval: any = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
      }, 250);

      return () => clearInterval(interval);
    }
  }, [isFinished]);

  // Formatea el tiempo transcurrido en el modal
  const formatTime = (ms: number) => {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return {
    isFinished,
    resetGame,
    mode,
    moves,
    diskCount,
    poleCount,
    timeElapsed,
    formatTime,
  };
};
