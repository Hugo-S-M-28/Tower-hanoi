import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './App';
import './styles/index.css';

/**
 * Punto de entrada inicial de la aplicación React (Entrypoint).
 * 
 * Explicación para estudiantes:
 * 1. ReactDOM.createRoot: Inicializa el árbol de componentes virtuales de React
 *    vinculándolo con el contenedor div id="root" del documento index.html.
 * 2. React.StrictMode: Envuelve la aplicación para activar advertencias y chequeos
 *    adicionales durante el desarrollo (ej: detectar renders dobles, APIs obsoletas).
 */
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
