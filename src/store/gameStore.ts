import { create } from 'zustand';
import { GameMode, Move } from '../types';
import { solveFrameStewart } from '../algorithms/frameStewart';
import { isValidMove } from '../algorithms/validator';

/**
 * Interfaz que define el estado de la aplicación y las acciones disponibles.
 * Diseñada para que estudiantes comprendan cómo estructurar el estado global de un juego.
 */
interface GameState {
  // Configuración del juego
  diskCount: number;      // Número de discos actual (configurado por el usuario, 1 a 24).
  poleCount: number;      // Número de palos (postes) actual (3 a 8).
  startPole: number;      // Índice del palo donde inician todos los discos.
  endPole: number;        // Índice del palo a donde se deben mover todos los discos.
  mode: GameMode;         // Modo de juego: 'manual' (juega el usuario) o 'auto' (resolución automática).
  speed: number;          // Velocidad/intervalo de reproducción en milisegundos para el modo autoplay.

  // Estado dinámico del tablero
  poles: number[][];      // Matriz que representa los palos y los discos apilados.
                          // Ejemplo: [[4, 3, 2, 1], [], []] -> Todos los discos en el primer palo.
  selectedPole: number | null; // Palo actualmente seleccionado en el modo manual (esperando click en destino).
  moves: Move[];          // Historial secuencial de movimientos realizados.
  undoStack: number[][][]; // Pila para deshacer (permite retroceder en el historial de estados).
  redoStack: number[][][]; // Pila para rehacer (permite avanzar en el historial de estados deshechos).

  // Estado del resolvedor automático (Autoplay)
  autoMoves: Move[];      // Lista de movimientos óptimos calculada con el resolvedor Frame-Stewart.
  autoMoveIndex: number;  // Índice del siguiente movimiento a reproducir en el resolvedor.
  isPlaying: boolean;     // Bandera que indica si la reproducción automática está activa.

  // Estadísticas del juego
  timeElapsed: number;    // Tiempo transcurrido en milisegundos.
  isTimerRunning: boolean; // Indica si el cronómetro está contando.
  isFinished: boolean;    // Indica si el usuario/algoritmo completó con éxito el rompecabezas.

  // Acciones (modificadores de estado / Setters)
  setDiskCount: (count: number) => void;
  setPoleCount: (count: number) => void;
  setStartPole: (poleIndex: number) => void;
  setEndPole: (poleIndex: number) => void;
  setMode: (mode: GameMode) => void;
  setSpeed: (speed: number) => void;

  selectPole: (poleIndex: number) => boolean;
  moveDisk: (from: number, to: number) => boolean;
  undo: () => void;
  redo: () => void;
  resetGame: () => void;

  startPlayback: () => void;
  pausePlayback: () => void;
  stepForward: () => boolean;
  stepBackward: () => boolean;

  // Acciones del cronómetro
  startTimer: () => void;
  stopTimer: () => void;
  tickTime: (ms: number) => void;

  // Preferencias visuales
  theme: 'dark' | 'light';
  toggleTheme: () => void;
}

/**
 * Clonador profundo auxiliar para evitar la mutación directa del estado de React/Zustand.
 * En React, nunca debemos mutar el estado directamente para que los componentes se rendericen correctamente.
 */
const clonePoles = (poles: number[][]): number[][] => poles.map(pole => [...pole]);

/**
 * Tienda (store) de Zustand que maneja de forma centralizada todo el estado de la aplicación.
 */
export const useGameStore = create<GameState>((set, get) => {
  let autoplayIntervalId: any = null;

  // Limpia el intervalo de reproducción para evitar fugas de memoria.
  const clearAutoplay = () => {
    if (autoplayIntervalId) {
      clearInterval(autoplayIntervalId);
      autoplayIntervalId = null;
    }
  };

  return {
    // Valores iniciales por defecto (Modo Oscuro, 4 discos, 3 palos)
    diskCount: 4,
    poleCount: 3,
    startPole: 0,
    endPole: 2,
    mode: 'manual',
    speed: 500,
    theme: 'dark',

    poles: [],
    selectedPole: null,
    moves: [],
    undoStack: [],
    redoStack: [],
    autoMoves: [],
    autoMoveIndex: 0,
    isPlaying: false,
    timeElapsed: 0,
    isTimerRunning: false,
    isFinished: false,

    // Configura la cantidad de discos (1 a 24) y reinicia el tablero.
    setDiskCount: (count) => {
      const validCount = Math.max(1, Math.min(count, 24));
      set({ diskCount: validCount });
      get().resetGame();
    },

    // Configura la cantidad de palos (3 a 8) y ajusta los palos origen y destino si quedan fuera de rango.
    setPoleCount: (count) => {
      const validCount = Math.max(3, Math.min(count, 8));
      const currentStart = get().startPole;
      const currentEnd = get().endPole;
      
      const startPole = Math.min(currentStart, validCount - 1);
      let endPole = Math.min(currentEnd, validCount - 1);
      
      if (startPole === endPole) {
        endPole = startPole === 0 ? validCount - 1 : 0;
      }

      set({ 
        poleCount: validCount,
        startPole,
        endPole
      });
      get().resetGame();
    },

    // Establece el palo de inicio. No puede ser igual al de destino.
    setStartPole: (poleIndex) => {
      const { poleCount, endPole } = get();
      const validIndex = Math.max(0, Math.min(poleIndex, poleCount - 1));
      
      if (validIndex === endPole) return;
      
      set({ startPole: validIndex });
      get().resetGame();
    },

    // Establece el palo final. No puede ser igual al de inicio.
    setEndPole: (poleIndex) => {
      const { poleCount, startPole } = get();
      const validIndex = Math.max(0, Math.min(poleIndex, poleCount - 1));
      
      if (validIndex === startPole) return;
      
      set({ endPole: validIndex });
      get().resetGame();
    },

    // Cambia el modo de juego (Manual o Simulación Automática).
    setMode: (mode) => {
      clearAutoplay();
      set({ mode, isPlaying: false });
      get().resetGame();
    },

    // Establece el intervalo entre cada paso del resolvedor.
    setSpeed: (speed) => {
      const validSpeed = Math.max(50, Math.min(speed, 2000));
      set({ speed: validSpeed });
      
      // Si está reproduciendo, reiniciamos el cronómetro con la nueva velocidad.
      if (get().isPlaying) {
        get().pausePlayback();
        get().startPlayback();
      }
    },

    /**
     * Lógica de selección de palos en modo manual.
     * Si no hay palo seleccionado, selecciona el palo de origen (siempre que tenga discos).
     * Si ya hay uno seleccionado, intenta realizar el movimiento al palo secundario.
     */
    selectPole: (poleIndex) => {
      const { selectedPole, poles, moveDisk } = get();

      if (selectedPole === null) {
        if (poles[poleIndex] && poles[poleIndex].length > 0) {
          set({ selectedPole: poleIndex });
        }
        return false;
      } else {
        if (selectedPole === poleIndex) {
          // Deselecciona si se hace click en el mismo palo.
          set({ selectedPole: null });
          return false;
        } else {
          // Intenta mover y deselecciona el palo origen.
          const success = moveDisk(selectedPole, poleIndex);
          set({ selectedPole: null });
          return success;
        }
      }
    },

    /**
     * Mueve el disco superior de un palo a otro si cumple la regla de validación.
     */
    moveDisk: (from, to) => {
      const { poles, diskCount, endPole, undoStack, moves, mode, isTimerRunning, startTimer } = get();
      const sourcePole = poles[from];
      const destPole = poles[to];

      if (!sourcePole || sourcePole.length === 0) return false;

      const topDisk = sourcePole[sourcePole.length - 1];

      if (isValidMove(topDisk, destPole)) {
        // En el modo manual, el cronómetro inicia automáticamente con el primer movimiento.
        if (mode === 'manual' && !isTimerRunning && moves.length === 0) {
          startTimer();
        }

        const newPoles = clonePoles(poles);
        newPoles[from].pop(); // Extraemos el disco del palo origen.
        newPoles[to].push(topDisk); // Lo añadimos al palo destino.

        const newMove: Move = { diskId: topDisk, from, to };
        const newMoves = [...moves, newMove];

        // Condición de victoria: todos los discos están en el palo de destino.
        const isFinished = newPoles[endPole].length === diskCount;

        set({
          poles: newPoles,
          moves: newMoves,
          undoStack: [...undoStack, clonePoles(poles)], // Guardamos el estado anterior para deshacer.
          redoStack: [], // Limpiamos la pila de rehacer al hacer un movimiento nuevo.
          isFinished,
        });

        if (isFinished) {
          get().stopTimer();
        }

        return true;
      }

      return false;
    },

    /**
     * Deshace el último movimiento realizado (Historial / Undo).
     */
    undo: () => {
      const { undoStack, redoStack, poles, moves } = get();
      if (undoStack.length === 0) return;

      const newPoles = undoStack[undoStack.length - 1];
      const nextUndoStack = undoStack.slice(0, -1);
      const nextRedoStack = [...redoStack, clonePoles(poles)];
      const nextMoves = moves.slice(0, -1);

      set({
        poles: newPoles,
        undoStack: nextUndoStack,
        redoStack: nextRedoStack,
        moves: nextMoves,
        isFinished: false,
      });
    },

    /**
     * Rehace el último movimiento que fue deshecho (Redo).
     */
    redo: () => {
      const { undoStack, redoStack, poles, moves, diskCount, endPole } = get();
      if (redoStack.length === 0) return;

      const newPoles = redoStack[redoStack.length - 1];
      const nextRedoStack = redoStack.slice(0, -1);
      const nextUndoStack = [...undoStack, clonePoles(poles)];

      // Reconstruimos cuál fue el movimiento aplicando la diferencia entre tableros.
      let reconstructedMove: Move | null = null;
      let fromIdx = -1;
      let toIdx = -1;
      let movedDiskId = -1;

      for (let p = 0; p < poles.length; p++) {
        if (poles[p].length > newPoles[p].length) {
          fromIdx = p;
          movedDiskId = poles[p][poles[p].length - 1];
        } else if (poles[p].length < newPoles[p].length) {
          toIdx = p;
        }
      }

      if (fromIdx !== -1 && toIdx !== -1) {
        reconstructedMove = { diskId: movedDiskId, from: fromIdx, to: toIdx };
      }

      const nextMoves = reconstructedMove ? [...moves, reconstructedMove] : moves;
      const isFinished = newPoles[endPole].length === diskCount;

      set({
        poles: newPoles,
        undoStack: nextUndoStack,
        redoStack: nextRedoStack,
        moves: nextMoves,
        isFinished,
      });

      if (isFinished) {
        get().stopTimer();
      }
    },

    /**
     * Reinicia el tablero al estado inicial (limpia historiales, cronómetro y calcula solución).
     */
    resetGame: () => {
      clearAutoplay();
      const { diskCount, poleCount, startPole, mode, endPole } = get();

      // Crear los palos vacíos.
      const initialPoles = Array.from({ length: poleCount }, () => [] as number[]);
      
      // Apilar todos los discos en el palo de origen de mayor a menor [diskCount, ..., 1].
      const startingDisks = Array.from({ length: diskCount }, (_, idx) => diskCount - idx);
      initialPoles[startPole] = startingDisks;

      // Si el modo es automático, precargamos la solución del resolvedor.
      let autoMoves: Move[] = [];
      try {
        if (mode === 'auto') {
          autoMoves = solveFrameStewart(diskCount, poleCount, startPole, endPole);
        }
      } catch (err) {
        console.error(err);
      }

      set({
        poles: initialPoles,
        selectedPole: null,
        moves: [],
        undoStack: [],
        redoStack: [],
        autoMoves,
        autoMoveIndex: 0,
        isPlaying: false,
        timeElapsed: 0,
        isTimerRunning: false,
        isFinished: false,
      });
    },

    // Inicia el bucle de simulación automática (Autoplay).
    startPlayback: () => {
      const { mode, isPlaying, stepForward, speed } = get();
      if (mode !== 'auto' || isPlaying) return;

      set({ isPlaying: true });

      autoplayIntervalId = setInterval(() => {
        const canContinue = stepForward();
        if (!canContinue) {
          get().pausePlayback();
        }
      }, speed);
    },

    // Pausa el resolvedor automático.
    pausePlayback: () => {
      clearAutoplay();
      set({ isPlaying: false });
    },

    // Avanza un paso en la simulación automática.
    stepForward: () => {
      const { autoMoves, autoMoveIndex, poles, diskCount, endPole } = get();
      if (autoMoveIndex >= autoMoves.length) return false;

      const move = autoMoves[autoMoveIndex];
      const newPoles = clonePoles(poles);
      const topDisk = newPoles[move.from].pop();
      
      if (topDisk === undefined) return false;

      newPoles[move.to].push(topDisk);

      const nextIndex = autoMoveIndex + 1;
      const isFinished = nextIndex === autoMoves.length || newPoles[endPole].length === diskCount;

      const newMove: Move = { diskId: topDisk, from: move.from, to: move.to };

      set({
        poles: newPoles,
        autoMoveIndex: nextIndex,
        moves: [...get().moves, newMove],
        isFinished,
      });

      return nextIndex < autoMoves.length;
    },

    // Retrocede un paso en la simulación automática.
    stepBackward: () => {
      const { autoMoves, autoMoveIndex, poles } = get();
      if (autoMoveIndex <= 0) return false;

      const previousIndex = autoMoveIndex - 1;
      const move = autoMoves[previousIndex]; // El paso que vamos a deshacer.
      
      // Para deshacer, movemos el disco del destino (move.to) al origen (move.from).
      const newPoles = clonePoles(poles);
      const topDisk = newPoles[move.to].pop();

      if (topDisk === undefined) return false;

      newPoles[move.from].push(topDisk);

      set({
        poles: newPoles,
        autoMoveIndex: previousIndex,
        moves: get().moves.slice(0, -1),
        isFinished: false,
      });

      return true;
    },

    // Funciones básicas para el cronómetro del juego.
    startTimer: () => {
      set({ isTimerRunning: true });
    },

    stopTimer: () => {
      set({ isTimerRunning: false });
    },

    tickTime: (ms) => {
      if (get().isTimerRunning) {
        set((state) => ({ timeElapsed: state.timeElapsed + ms }));
      }
    },

    // Alterna el tema de la aplicación (Claro / Oscuro) manipulando la clase 'dark' del documento HTML.
    toggleTheme: () => {
      const currentTheme = get().theme;
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      
      if (newTheme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      
      set({ theme: newTheme });
    },
  };
});
