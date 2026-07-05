import React from 'react';
import { History, Download, ChevronDown, ChevronUp } from 'lucide-react';
import { useMoveHistoryLogic } from '../hooks/useMoveHistoryLogic';

/**
 * Componente MoveHistory.
 * Muestra el historial completo de movimientos en una tabla interactiva colapsable.
 * Delega la lógica de negocio y exportación a useMoveHistoryLogic.
 */
export const MoveHistory: React.FC = () => {
  const {
    moves,
    isOpen,
    toggleOpen,
    getPoleLabel,
    handleExportJSON,
  } = useMoveHistoryLogic();

  return (
    <div className="hanoi-history-panel">
      {/* Botón de Encabezado Colapsable */}
      <button
        onClick={toggleOpen}
        className="hanoi-history-header-btn"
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
          {isOpen ? (
            <ChevronUp className="w-4.5 h-4.5 text-zinc-400 dark:text-neutral-500" />
          ) : (
            <ChevronDown className="w-4.5 h-4.5 text-zinc-400 dark:text-neutral-500" />
          )}
        </div>
      </button>

      {/* Contenido del Historial Expandido */}
      {isOpen && (
        <div className="hanoi-history-content">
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
              <div className="hanoi-history-table-container">
                <table className="hanoi-history-table">
                  <thead>
                    <tr className="hanoi-history-table-header">
                      <th className="hanoi-history-table-cell">Paso</th>
                      <th className="hanoi-history-table-cell">Disco</th>
                      <th className="hanoi-history-table-cell text-center">Origen</th>
                      <th className="hanoi-history-table-cell text-center">Destino</th>
                    </tr>
                  </thead>
                  <tbody>
                    {moves.map((move, idx) => (
                      <tr
                        key={idx}
                        className="hanoi-history-table-row"
                      >
                        <td className="hanoi-history-table-cell font-mono text-zinc-555 dark:text-neutral-555">{idx + 1}</td>
                        <td className="hanoi-history-table-cell font-semibold">
                          <span className="inline-block px-2 py-0.5 rounded-full bg-zinc-200/60 dark:bg-neutral-800/80 text-[10px] text-zinc-700 dark:text-neutral-300 font-mono font-bold">
                            Disco {move.diskId}
                          </span>
                        </td>
                        <td className="hanoi-history-table-cell text-center font-mono font-black text-purple-700 dark:text-purple-400">
                          {getPoleLabel(move.from)}
                        </td>
                        <td className="hanoi-history-table-cell text-center font-mono font-black text-cyan-700 dark:text-cyan-400">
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
