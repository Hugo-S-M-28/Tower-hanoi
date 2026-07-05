/**
 * Valida si un disco de un tamaño dado puede colocarse en un palo de destino.
 * 
 * Regla matemática fundamental de las Torres de Hanói:
 * Un disco solo puede colocarse sobre un palo vacío o encima de un disco que sea
 * estrictamente mayor (más grande) que él. ¡Nunca se puede colocar un disco grande
 * sobre uno pequeño!
 * 
 * @param diskSize Tamaño del disco que se desea mover (un número entero, donde mayor número significa mayor tamaño).
 * @param destinationPoleDisks Arreglo que contiene los tamaños de los discos actualmente en el palo de destino.
 *                             El índice 0 representa el disco del fondo (el primero que se colocó),
 *                             y el último índice representa el disco superior (el de arriba).
 * @returns true si el movimiento es legal/válido, false en caso contrario.
 */
export function isValidMove(diskSize: number, destinationPoleDisks: number[]): boolean {
  // Si el palo de destino no tiene discos, el movimiento siempre es válido.
  if (destinationPoleDisks.length === 0) {
    return true; 
  }
  
  // El disco de la cima del palo destino es el último elemento del arreglo.
  const topDisk = destinationPoleDisks[destinationPoleDisks.length - 1];
  
  // El movimiento es válido solo si el disco a mover es más pequeño que el de la cima.
  return diskSize < topDisk;
}
