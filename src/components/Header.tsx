import React from 'react';
import { HelpCircle, Gamepad2, Cpu, Sun, Moon } from 'lucide-react';
import { useGameStore } from '../store/gameStore';

/**
 * Componente Header.
 * Barra superior de navegación que contiene:
 * 1. Logotipo y título con gradientes fluidos.
 * 2. Conmutador del modo de juego (Manual/Auto).
 * 3. Botón para alternar el Tema Claro/Oscuro.
 * 4. Botón de ayuda para explicar las reglas lógicas a los estudiantes.
 */
export const Header: React.FC = () => {
  const { mode, setMode, theme, toggleTheme } = useGameStore();

  return (
    <header className="w-full max-w-6xl mx-auto px-4 pt-6 pb-4 flex flex-col md:flex-row items-center justify-between gap-4 border-b border-zinc-250 dark:border-neutral-800/80 mb-6 transition-colors duration-300">
      {/* Logotipo y Títulos */}
      <div className="flex items-center gap-3">
        <div className="p-2.5 bg-gradient-to-tr from-purple-600 to-indigo-600 rounded-xl shadow-[0_4px_12px_rgba(168,85,247,0.2)] dark:shadow-[0_4px_12px_rgba(168,85,247,0.4)]">
          <Gamepad2 className="h-6 w-6 text-white" />
        </div>
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-600 dark:from-purple-400 dark:via-indigo-400 dark:to-cyan-400 bg-clip-text text-transparent">
            Torres de Hanói
          </h1>
          <p className="text-xs text-zinc-600 dark:text-neutral-400 mt-0.5 font-bold">
            Aprende, experimenta y resuelve con algoritmos interactivos
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Selector de Modo de Juego */}
        <div className="mode-selector-container">
          {/* Botón Modo Manual */}
          <button
            onClick={() => setMode('manual')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all duration-200 ${
              mode === 'manual'
                ? 'mode-btn-active-manual'
                : 'text-zinc-500 hover:text-zinc-800 dark:text-neutral-400 dark:hover:text-neutral-200'
            }`}
          >
            <Gamepad2 className="w-4 h-4" />
            <span>Manual</span>
          </button>
          
          {/* Botón Modo Automático (Simulador) */}
          <button
            onClick={() => setMode('auto')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all duration-200 ${
              mode === 'auto'
                ? 'mode-btn-active-auto'
                : 'text-zinc-500 hover:text-zinc-800 dark:text-neutral-400 dark:hover:text-neutral-200'
            }`}
          >
            <Cpu className="w-4 h-4" />
            <span>Auto</span>
          </button>
        </div>

        {/* Botón Conmutador de Tema Claro / Oscuro */}
        <button
          onClick={toggleTheme}
          className="fluent-btn p-2.5 active:scale-[0.98]"
          title={theme === 'dark' ? 'Modo Claro' : 'Modo Oscuro'}
        >
          {theme === 'dark' ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
        </button>

        {/* Botón para mostrar el Modal de Reglas y Leyes de Hanói */}
        <button
          onClick={() => {
            alert(
              "Reglas de las Torres de Hanói:\n\n" +
              "1. Solo puedes mover un disco a la vez.\n" +
              "2. Cada movimiento consiste en tomar el disco superior de una de las pilas y colocarlo sobre otra pila.\n" +
              "3. Ningún disco puede colocarse encima de otro disco que sea más pequeño que él.\n\n" +
              "Modos de juego:\n" +
              "- Manual: Mueve los discos haciendo clic en el palo de origen y luego en el de destino.\n" +
              "- Auto: Observa cómo el algoritmo óptimo de Frame-Stewart resuelve el puzzle paso a paso."
            );
          }}
          className="fluent-btn p-2.5 active:scale-[0.98]"
          title="Ver Reglas del Juego"
        >
          <HelpCircle className="w-4.5 h-4.5" />
        </button>
      </div>
    </header>
  );
};
