# 🗼 Torres de Hanói Interactivas (React + Vite + TypeScript)

Una aplicación web moderna, interactiva y educativa diseñada para explorar, resolver y comprender el clásico problema lógico de las **Torres de Hanói**, adaptado tanto para la resolución clásica de 3 palos como para configuraciones de múltiples palos (hasta 8 palos y 24 discos) usando algoritmos avanzados de **Programación Dinámica**.

La interfaz de usuario ha sido rediseñada implementando los principios de **Fluent Design** (basados en la estética limpia de Windows), ofreciendo un rendimiento excepcional y compatibilidad completa con **Modo Claro** y **Modo Oscuro** de alta legibilidad y contraste.

---

## 🚀 Características Principales

1. **Dos Modos de Juego**:
   * 🎮 **Resolución Manual**: El usuario arrastra o selecciona los discos para resolver el puzzle paso a paso por su cuenta. Incluye validación de movimientos en tiempo real para evitar colocar discos grandes sobre pequeños.
   * 🤖 **Resolución Automática**: Un resolvedor algorítmico óptimo resuelve el puzzle mostrando el flujo paso a paso con controles de reproducción (Iniciar, Pausar, Paso Anterior, Siguiente Paso, Intervalo de Velocidad).
2. **Altamente Configurable**:
   * Ajuste dinámico de discos (desde 1 hasta 24 discos).
   * Ajuste dinámico de palos (desde 3 hasta 8 postes).
   * Elección libre del palo de origen y del palo de destino para iniciar el juego desde cualquier combinación.
3. **Estadísticas y Registro**:
   * Cronómetro de resolución (solo en modo manual).
   * Contador de movimientos realizados frente al número óptimo (mínimo) teórico de movimientos para esa configuración.
   * Porcentaje de progreso de resolución en tiempo real.
   * **Historial de Movimientos**: Un panel colapsable que registra cada paso secuencial del juego.
   * **Exportación JSON**: Descarga la lista completa de tus movimientos en formato `.json` para analizar tu desempeño.
4. **Usabilidad y Accesibilidad**:
   * **Atajos de Teclado**: En modo manual, presiona las teclas numéricas `1` a `8` para seleccionar palos rápidamente sin usar el ratón.
   * **Diseño Fluido (Fluent Design)**: Sombras suaves, paneles acrílicos translúcidos en modo claro, grises oscuros profundos y negros puros (`#0c0c0e`) en modo oscuro, y bordes limpios de alto contraste que aseguran legibilidad perfecta del texto.
   * **Animaciones y Efectos**: Lluvia de confeti de alto rendimiento utilizando `canvas-confetti` al completar el juego con éxito.

---

## 📐 Fundamento Matemático y Algoritmos

### 1. El Problema Clásico (3 Palos)

Para una configuración clásica de 3 palos y $N$ discos, el problema se resuelve con un algoritmo recursivo de **Divide y Vencerás**.

* **Complejidad de Tiempo**: $O(2^N)$
* **Movimientos Óptimos**: $2^N - 1$
* A medida que $N$ crece, el número de pasos se duplica exponencialmente. Por ello, para evitar colgar el navegador del estudiante, el modo automático se restringe a un máximo de 20 discos cuando se juega con 3 palos.

### 2. El Problema de Múltiples Palos (Algoritmo de Frame-Stewart)

Cuando el número de palos $r$ es mayor que 3 ($r > 3$), el problema se conoce como el *Problema de Reve*. Se resuelve de manera óptima utilizando el **Algoritmo de Frame-Stewart** a través de **Programación Dinámica (DP)**.

La relación de recurrencia que sigue este resolvedor es:
$$T(k, r) = \min_{1 \le i < k} \{ 2 \cdot T(i, r) + T(k - i, r - 1) \}$$

**Explicación para Estudiantes:**
Para mover $k$ discos usando $r$ palos:

1. Se selecciona un número óptimo $i$ de discos (los más pequeños) y se mueven al palo auxiliar usando los $r$ palos disponibles ($T(i, r)$ movimientos).
2. Se mueven los $k - i$ discos grandes restantes al palo destino usando $r - 1$ palos ($T(k - i, r - 1)$ movimientos), puesto que el palo auxiliar que contiene los discos pequeños queda bloqueado.
3. Se vuelven a mover los $i$ discos pequeños del palo auxiliar al palo de destino final usando los $r$ palos ($T(i, r)$ movimientos).

La aplicación precalcula y llena esta tabla al inicio para permitir soluciones instantáneas de hasta 24 discos con un número óptimo de movimientos.

---

## 📁 Estructura del Código Fuente

* `src/algorithms/`
  * [frameStewart.ts](file:///c:/Users/hsm76/Documents/VS%20Pro/tower-of-hanoi-main/src/algorithms/frameStewart.ts): Implementación del resolvedor de Frame-Stewart por Programación Dinámica y el cálculo del número mínimo de movimientos óptimos.
  * [hanoi3.ts](file:///c:/Users/hsm76/Documents/VS%20Pro/tower-of-hanoi-main/src/algorithms/hanoi3.ts): Resolvedor recursivo clásico para 3 palos.
  * [validator.ts](file:///c:/Users/hsm76/Documents/VS%20Pro/tower-of-hanoi-main/src/algorithms/validator.ts): Validador lógico de movimientos (no colocar discos grandes sobre pequeños).
* `src/store/`
  * [gameStore.ts](file:///c:/Users/hsm76/Documents/VS%20Pro/tower-of-hanoi-main/src/store/gameStore.ts): Tienda de estado global del juego (Zustand). Controla la lógica de selección de palos, historial de movimientos, pilas de deshacer (`undoStack`) / rehacer (`redoStack`), bucle del cronómetro e inicialización del tema visual.
* `src/components/`
  * `Board.tsx`: Contenedor principal del tablero que dibuja los palos de forma dinámica y escucha los atajos de teclado.
  * `Pole.tsx`: Dibuja un palo individual y calcula visualmente los colores de selección (púrpura para origen, cian para destino válido) y maneja las áreas interactivas.
  * `Disk.tsx`: Renderiza un disco con su tamaño proporcional, color HSL correspondiente e indicador visual numérico.
  * `ConfigPanel.tsx`: Panel lateral con los controles deslizantes (sliders) para configurar el rompecabezas.
  * `MoveHistory.tsx`: Tabla interactiva con el historial de jugadas y el exportador a JSON.
  * `Header.tsx`: Barra superior con el selector de modo de juego (Manual/Auto), toggle de Modo Claro/Oscuro y modal de reglas del juego.
  * `Statistics.tsx`: Muestra el tiempo transcurrido, movimientos realizados, mínimo óptimo y porcentaje de progreso.
* `src/styles/`
  * [index.css](file:///c:/Users/hsm76/Documents/VS%20Pro/tower-of-hanoi-main/src/styles/index.css): Contiene los estilos base de Tailwind y las clases de colores y contrastes personalizados para garantizar la compatibilidad entre el Modo Claro y Oscuro.

---

## 🛠️ Instalación y Desarrollo

Este proyecto está construido sobre Node.js utilizando **Vite** como empaquetador y **pnpm** como gestor de dependencias.

### Requisitos Previos

* Node.js (versión 18 o superior)
* pnpm instalado en tu sistema (`npm install -g pnpm`)

### Pasos para iniciar

1. **Instalar Dependencias**:

   ```bash
   pnpm install
   ```

2. **Iniciar Servidor de Desarrollo**:

   ```bash
   pnpm dev
   ```

   Abre [http://localhost:3000](http://localhost:3000) en tu navegador para ver y jugar.

3. **Verificar Errores de Tipado (TypeScript)**:

   ```bash
   npx tsc --noEmit
   ```

4. **Compilar para Producción**:

   ```bash
   pnpm build
   ```

   Esto generará el paquete compilado en la carpeta `dist/`.
