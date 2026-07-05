import React from 'react';
import { HelpCircle, Gamepad2, Cpu, Sun, Moon } from 'lucide-react';
import { useHeaderLogic } from '../hooks/useHeaderLogic';

/**
 * Componente Header.
 * Barra superior de navegación.
 * Delega la lógica de negocio a useHeaderLogic y la presentación a clases CSS semánticas.
 */
export const Header: React.FC = () => {
  const { mode, setMode, theme, toggleTheme, showRules } = useHeaderLogic();

  return (
    <header className="hanoi-header">
      {/* Logotipo y Títulos */}
      <div className="flex items-center gap-3">
        <div className="hanoi-header-logo">
          <Gamepad2 className="h-6 w-6 text-white" />
        </div>
        <div>
          <h1 className="hanoi-header-title">
            Torres de Hanói
          </h1>
          <p className="hanoi-header-subtitle">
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
          onClick={showRules}
          className="fluent-btn p-2.5 active:scale-[0.98]"
          title="Ver Reglas del Juego"
        >
          <HelpCircle className="w-4.5 h-4.5" />
        </button>
      </div>
    </header>
  );
};
