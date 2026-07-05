export interface Disk {
  id: number; // Represents the size of the disk
}

export interface Move {
  diskId: number;
  from: number; // 0-indexed pole index
  to: number;   // 0-indexed pole index
}

export type GameMode = 'manual' | 'auto';
