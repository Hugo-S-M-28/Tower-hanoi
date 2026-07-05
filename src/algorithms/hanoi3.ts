import { Move } from '../types';

/**
 * Resolvedor recursivo clásico de las Torres de Hanói para exactamente 3 palos (postes).
 * Retorna un arreglo con la lista secuencial de movimientos necesarios.
 * 
 * Complejidad matemática:
 * La complejidad de tiempo de este algoritmo clásico es exponencial: O(2^n).
 * Esto significa que por cada disco adicional, el número de movimientos requeridos se duplica.
 * Por ejemplo:
 * - 3 discos = 7 movimientos.
 * - 10 discos = 1023 movimientos.
 * - 20 discos = 1,048,575 movimientos.
 * - 24 discos = 16,777,215 movimientos (tardaría minutos u horas en el navegador).
 * 
 * @param disks Cantidad de discos a resolver.
 * @param from Índice del palo origen (0-indexed, ej. 0 es palo A).
 * @param to Índice del palo destino (0-indexed, ej. 2 es palo C).
 * @param aux Índice del palo auxiliar (0-indexed, ej. 1 es palo B).
 */
export function solveHanoi3(
  disks: number,
  from: number = 0,
  to: number = 2,
  aux: number = 1
): Move[] {
  // Prevenimos que el navegador se congele limitando el solver automático a 20 discos para 3 palos.
  if (disks > 20) {
    throw new Error('Para 3 palos, la resolución automática está limitada a 20 discos debido a la complejidad exponencial O(2^n).');
  }

  const moves: Move[] = [];

  /**
   * Función recursiva auxiliar que implementa la estrategia de Divide y Vencerás.
   * 
   * @param n Número de discos a mover en esta iteración.
   * @param source Palo desde donde movemos los discos.
   * @param target Palo hacia donde movemos los discos.
   * @param spare Palo auxiliar libre que podemos usar temporalmente.
   */
  function solve(n: number, source: number, target: number, spare: number) {
    // Si no hay discos que mover, finalizamos esta rama recursiva.
    if (n === 0) return;

    // Paso 1: Mover los n-1 discos superiores del palo origen al palo auxiliar (spare),
    // usando el palo destino como auxiliar temporal.
    solve(n - 1, source, spare, target);

    // Paso 2: Mover el disco restante más grande (n) directamente del palo origen al destino.
    moves.push({ diskId: n, from: source, to: target });

    // Paso 3: Mover los n-1 discos que habíamos dejado en el auxiliar (spare) hacia el destino,
    // usando el palo origen como auxiliar temporal.
    solve(n - 1, spare, target, source);
  }

  // Iniciamos el proceso recursivo.
  solve(disks, from, to, aux);
  return moves;
}
