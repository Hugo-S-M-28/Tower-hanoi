/**
 * Interfaz que representa la estructura de un Disco.
 */
export interface Disk {
  id: number; // Identificador numérico que representa el tamaño relativo del disco.
}

/**
 * Interfaz que representa un movimiento en el tablero.
 * Se utiliza para registrar cada paso realizado y en el historial.
 */
export interface Move {
  diskId: number; // El identificador o tamaño del disco que fue movido.
  from: number;   // Índice del palo origen (0-indexed, donde 0 es A, 1 es B, etc.).
  to: number;     // Índice del palo destino (0-indexed).
}

/**
 * Tipo que representa los modos de juego soportados.
 * - 'manual': El usuario arrastra/selecciona discos.
 * - 'auto': La computadora resuelve el rompecabezas mediante el simulador.
 */
export type GameMode = 'manual' | 'auto';
