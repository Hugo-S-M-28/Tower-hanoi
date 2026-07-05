import { Move } from '../types';

// Constantes límites para evitar problemas de memoria y rendimiento en la CPU.
const MAX_K = 24; // Número máximo de discos permitido (hasta 24).
const MAX_R = 8;  // Número máximo de palos (postes) permitido (de 3 a 8).

/**
 * Tabla de Programación Dinámica (DP) para almacenar el número óptimo (mínimo) de movimientos.
 * dp[k][r] representa el número mínimo de movimientos para resolver k discos usando r palos.
 */
const dp: number[][] = Array.from({ length: MAX_K + 1 }, () => Array(MAX_R + 1).fill(0));

/**
 * Tabla de partición (split) para almacenar el punto óptimo de corte 'i'.
 * split[k][r] nos dice cuántos discos ('i') debemos mover temporalmente a un palo auxiliar
 * utilizando todos los 'r' palos antes de mover los discos restantes utilizando 'r-1' palos.
 */
const split: number[][] = Array.from({ length: MAX_K + 1 }, () => Array(MAX_R + 1).fill(0));

/**
 * Realiza el precálculo de la relación de recurrencia de Frame-Stewart utilizando programación dinámica.
 * Esto optimiza el rendimiento del resolvedor automático al evitar recalcular los subproblemas.
 */
function precalculateFrameStewart() {
  // Caso base: 1 disco con cualquier cantidad de palos siempre toma exactamente 1 movimiento.
  for (let r = 3; r <= MAX_R; r++) {
    dp[1][r] = 1;
    split[1][r] = 0;
  }

  // Caso base: k discos con 3 palos (Torres de Hanói clásica).
  // La fórmula clásica es 2^k - 1 movimientos.
  for (let k = 1; k <= MAX_K; k++) {
    dp[k][3] = Math.pow(2, k) - 1;
    split[k][3] = k - 1; // Para 3 palos, la partición óptima siempre es separar k-1 discos.
  }

  // Llenado de las tablas DP mediante la fórmula de recurrencia de Frame-Stewart:
  // T(k, r) = min_{1 <= i < k} { 2 * T(i, r) + T(k - i, r - 1) }
  // Explicación para estudiantes:
  // Queremos mover k discos usando r palos. Para hacerlo de forma óptima:
  // 1. Elegimos un número 'i' de discos (los más pequeños) y los movemos a un palo auxiliar usando los r palos (T(i, r) movimientos).
  // 2. Movemos los 'k - i' discos grandes restantes al palo destino usando 'r - 1' palos, sin tocar el palo donde dejamos los 'i' pequeños (T(k-i, r-1) movimientos).
  // 3. Volvemos a mover los 'i' discos pequeños desde el palo auxiliar al palo destino usando los r palos (T(i, r) movimientos).
  for (let r = 4; r <= MAX_R; r++) {
    for (let k = 2; k <= MAX_K; k++) {
      let minMoves = Infinity;
      let bestI = 1;

      // Probamos todos los posibles valores de partición 'i' para encontrar el que minimice los movimientos totales.
      for (let i = 1; i < k; i++) {
        const moves = 2 * dp[i][r] + dp[k - i][r - 1];
        if (moves < minMoves) {
          minMoves = moves;
          bestI = i;
        }
      }

      dp[k][r] = minMoves;
      split[k][r] = bestI;
    }
  }
}

// Ejecutamos el precálculo inmediatamente cuando el módulo es cargado.
precalculateFrameStewart();

/**
 * Resuelve el problema de las Torres de Hanói para r palos y k discos de forma óptima.
 * 
 * @param disks Cantidad de discos (1 a 24)
 * @param numPegs Cantidad de palos (3 a 8)
 * @param from Palo de origen (0-indexed)
 * @param to Palo de destino (0-indexed)
 * @returns Un arreglo de objetos Move que representan la secuencia de pasos a seguir.
 */
export function solveFrameStewart(
  disks: number,
  numPegs: number,
  from: number = 0,
  to: number = numPegs - 1
): Move[] {
  if (disks <= 0) return [];
  if (disks > MAX_K || numPegs < 3 || numPegs > MAX_R) {
    throw new Error(`Parámetros inválidos: los discos deben ser 1-${MAX_K}, y los palos 3-${MAX_R}`);
  }

  const moves: Move[] = [];
  const initialPegs = Array.from({ length: numPegs }, (_, idx) => idx);

  /**
   * Función recursiva que subdivide el problema y genera los movimientos.
   * 
   * @param k Cantidad de discos en el subproblema actual.
   * @param source Palo desde donde se toman los discos.
   * @param target Palo a donde se deben llevar los discos.
   * @param availablePegs Lista de palos disponibles para usar en este paso.
   * @param startSize El tamaño del disco más pequeño en este subproblema (para identificar los discos por su número).
   */
  function moveDisks(
    k: number,
    source: number,
    target: number,
    availablePegs: number[],
    startSize: number
  ) {
    if (k === 0) return;

    const r = availablePegs.length;

    // Caso base recursivo: si es solo 1 disco, lo movemos directamente.
    if (k === 1) {
      moves.push({ diskId: startSize, from: source, to: target });
      return;
    }

    // Caso base clásico: si solo quedan 3 palos disponibles, resolvemos usando el algoritmo clásico.
    if (r === 3) {
      const aux = availablePegs.find(p => p !== source && p !== target)!;
      // 1. Mover k-1 discos al palo auxiliar.
      moveDisks(k - 1, source, aux, availablePegs, startSize);
      // 2. Mover el disco más grande al palo destino.
      moves.push({ diskId: startSize + k - 1, from: source, to: target });
      // 3. Mover los k-1 discos del auxiliar al destino.
      moveDisks(k - 1, aux, target, availablePegs, startSize);
      return;
    }

    // Obtenemos la partición óptima precalculada 'i'
    const i = split[k][r];

    // Encontramos un palo auxiliar que no sea el origen ni el destino
    const tempTarget = availablePegs.find(p => p !== source && p !== target)!;

    // Paso 1: Mover los 'i' discos más pequeños al palo auxiliar 'tempTarget' usando los 'r' palos.
    moveDisks(i, source, tempTarget, availablePegs, startSize);

    // Creamos una lista de palos disponibles excluyendo el palo auxiliar donde guardamos los 'i' discos.
    // Esto asegura que no coloquemos un disco más grande encima de uno más pequeño durante el paso 2.
    const remainingPegs = availablePegs.filter(p => p !== tempTarget);

    // Paso 2: Mover los 'k - i' discos más grandes al destino final usando 'r - 1' palos.
    moveDisks(k - i, source, target, remainingPegs, startSize + i);

    // Paso 3: Mover de vuelta los 'i' discos pequeños del auxiliar 'tempTarget' al destino usando los 'r' palos.
    moveDisks(i, tempTarget, target, availablePegs, startSize);
  }

  // Iniciamos la recursión con el conjunto completo de palos y discos.
  moveDisks(disks, from, to, initialPegs, 1);
  return moves;
}

/**
 * Retorna el número de movimientos óptimo precalculado.
 */
export function getMinimumMovesCount(disks: number, numPegs: number): number {
  if (disks <= 0) return 0;
  if (disks > MAX_K || numPegs < 3 || numPegs > MAX_R) return 0;
  return dp[disks][numPegs];
}
