import React, { useState } from 'react';
import { History, Download, ChevronDown, ChevronUp } from 'lucide-react';
import { useGameStore } from '../store/gameStore';

/**
 * Componente MoveHistory.
 * Muestra el historial completo de movimientos en una tabla interactiva colapsable.
 * Además, enseña a los estudiantes cómo generar y descargar dinámicamente un archivo JSON
 * en el navegador del cliente mediante el uso de objetos Blob y URLs de objeto virtuales.
 */
export const MoveHistory: React.FC = () => {
  const { moves } = useGameStore();
  const [isOpen, setIsOpen] = useState(false); // Controla el estado colapsado (abierto/cerrado) del panel.

  // Helper para convertir el índice numérico del palo en una letra para el reporte del usuario.
  const getPoleLabel = (idx: number) => {
    return String.fromCharCode(65 + idx);
  };

  /**
   * Genera un archivo en formato JSON conteniendo la lista de movimientos y lo descarga automáticamente.
   * Explicación para estudiantes de cómo funciona la descarga dinámica en JavaScript:
   */
  const handleExportJSON = () => {
    if (moves.length === 0) return;
    
    // 1. Estructuramos la lista en un objeto JSON limpio y mapeado.
    const exportData = moves.map((move, index) => ({
      paso: index + 1,
      disco: move.diskId,
      origen: getPoleLabel(move.from),
      destino: getPoleLabel(move.to),
    }));

    // 2. Creamos un Blob (Binary Large Object) que contiene los datos del JSON formateado como texto plano UTF-8.
    const blob = new Blob([JSON.stringify(exportData, null, 2)], {
      type: 'application/json',
    });
    
    // 3. Generamos una URL de objeto temporal en el navegador que apunta a este bloque de memoria.
    const url = URL.createObjectURL(blob);
    
    // 4. Creamos un elemento de enlace <a> invisible en la memoria del documento, configurando su atributo download.
    const link = document.createElement('a');
    link.href = url;
    link.download = `hanoi-historial-movimientos.json`;
    
    // 5. Insertamos el enlace en el DOM, forzamos un clic automático mediante código y luego lo removemos.
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // 6. Liberamos el objeto URL de la memoria del navegador una vez completado.
    URL.revokeObjectURL(url);
  };

  return (
    <div className="glass-panel overflow-hidden w-full transition-all">
      {/* Botón de Encabezado Colapsable */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 hover:bg-zinc-55 dark:hover:bg-neutral-800/30 transition-colors border-b border-zinc-200 dark:border-neutral-800"
      >
        <div className="flex items-center gap-2">
          <History className="w-5 h-5 text-purple-600 dark:text-purple-400" />
          <span className="fluent-title">
            Historial de Movimientos ({moves.length})
          </span>
        </div>
        <div className="flex items-center gap-2">
          {moves.length > 0 && (
            <span className="text-[10px] font-bold bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400 px-2 py-0.5 rounded-full border border-purple-200 dark:border-purple-800/40">
              Pasos
            </span>
          )}
          {isOpen ? <ChevronUp className="w-4.5 h-4.5 text-zinc-400 dark:text-neutral-500" /> : <ChevronDown className="w-4.5 h-4.5 text-zinc-400 dark:text-neutral-500" />}
        </div>
      </button>

      {/* Contenido del Historial Expandido */}
      {isOpen && (
        <div className="p-4 flex flex-col gap-4 max-h-[300px] overflow-y-auto">
          {moves.length === 0 ? (
            <p className="text-sm text-zinc-500 dark:text-neutral-500 text-center py-6 font-medium">
              No se han realizado movimientos todavía.
            </p>
          ) : (
            <div className="flex flex-col gap-3">
              <div className="flex justify-between items-center">
                <span className="fluent-subtext text-xs">Detalles secuenciales del juego</span>
                {/* Botón para descargar el JSON */}
                <button
                  onClick={handleExportJSON}
                  className="flex items-center gap-1.5 px-3 py-1 fluent-btn text-xs transition-all shadow-sm"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Exportar JSON</span>
                </button>
              </div>

              {/* Tabla de movimientos */}
              <div className="border border-zinc-200 dark:border-neutral-800/80 rounded-xl overflow-hidden bg-zinc-55 dark:bg-neutral-900/20">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-zinc-100 dark:bg-neutral-900/50 border-b border-zinc-200 dark:border-neutral-800 text-zinc-550 dark:text-neutral-400 font-bold uppercase tracking-wider">
                      <th className="p-2.5">Paso</th>
                      <th className="p-2.5">Disco</th>
                      <th className="p-2.5 text-center">Origen</th>
                      <th className="p-2.5 text-center">Destino</th>
                    </tr>
                  </thead>
                  <tbody>
                    {moves.map((move, idx) => (
                      <tr
                        key={idx}
                        className="border-b border-zinc-200/40 dark:border-neutral-900/20 hover:bg-zinc-100/30 dark:hover:bg-neutral-900/20 text-zinc-700 dark:text-neutral-350 transition-colors"
                      >
                        <td className="p-2.5 font-mono text-zinc-555 dark:text-neutral-555">{idx + 1}</td>
                        <td className="p-2.5 font-semibold">
                          <span className="inline-block px-2 py-0.5 rounded-full bg-zinc-200/60 dark:bg-neutral-800/80 text-[10px] text-zinc-700 dark:text-neutral-300 font-mono font-bold">
                            Disco {move.diskId}
                          </span>
                        </td>
                        <td className="p-2.5 text-center font-mono font-black text-purple-700 dark:text-purple-400">
                          {getPoleLabel(move.from)}
                        </td>
                        <td className="p-2.5 text-center font-mono font-black text-cyan-700 dark:text-cyan-400">
                          {getPoleLabel(move.to)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
