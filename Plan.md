## Plan de desarrollo: Aplicación Web "Torres de Hanói"

### Objetivo

Desarrollar una aplicación web interactiva utilizando **React**, **Vite** y **pnpm** que permita aprender y resolver el problema de las Torres de Hanói. La aplicación ofrecerá dos modos de juego:

* 🤖 **Resolución automática** (el algoritmo resuelve el problema paso a paso).
* 🎮 **Resolución manual** (el usuario resuelve el rompecabezas).

Además, el usuario podrá configurar el número de discos y la cantidad de palos antes de iniciar una partida.

---

# 1. Tecnologías

| Tecnología                 | Uso                              |
| -------------------------- | -------------------------------- |
| React 19                   | Interfaz de usuario              |
| Vite                       | Bundler y servidor de desarrollo |
| pnpm                       | Gestor de paquetes               |
| TypeScript                 | Tipado estático                  |
| CSS Modules o Tailwind CSS | Estilos                          |
| React Context o Zustand    | Estado global                    |
| Framer Motion (opcional)   | Animaciones                      |
| ESLint + Prettier          | Calidad del código               |

---

# 2. Funcionalidades

## Configuración del juego

Antes de iniciar se podrá configurar:

* Número de discos

  * mínimo: 1
  * máximo: 12 (o configurable)

* Número de palos

  * mínimo: 3
  * máximo: 8

* Velocidad de animación

* Modo de juego

  * Manual
  * Automático

* Palo inicial

* Palo destino

---

# 3. Modos de juego

## Modo Manual

El jugador deberá mover los discos respetando las reglas.

Reglas:

* Solo mover un disco a la vez.
* Nunca colocar un disco grande sobre uno pequeño.
* Gana cuando todos los discos lleguen al palo destino.

Características:

* Arrastrar y soltar (Drag & Drop).
* También permitir clic para seleccionar origen y destino.
* Mostrar:

  * movimientos realizados
  * tiempo
  * movimientos mínimos
  * porcentaje de progreso

---

## Modo Automático

El sistema resolverá el problema automáticamente.

Opciones:

* ▶ Iniciar
* ⏸ Pausar
* ⏭ Siguiente movimiento
* ⏪ Movimiento anterior
* ⏹ Reiniciar

Mostrar:

* movimiento actual
* total de movimientos
* disco movido
* origen
* destino

---

# 4. Soporte para N palos

La aplicación no estará limitada a 3 palos.

Permitirá:

* 3
* 4
* 5
* ...
* N palos

Para ello:

* usar el algoritmo clásico cuando existan 3 palos.
* implementar el algoritmo de Frame-Stewart cuando haya más de tres palos.

---

# 5. Arquitectura

```
src/

├── assets/
│
├── components/
│   ├── Board
│   ├── Pole
│   ├── Disk
│   ├── Controls
│   ├── Header
│   ├── Footer
│   ├── Statistics
│   ├── ConfigPanel
│   └── MoveHistory
│
├── hooks/
│   ├── useGame
│   ├── useSolver
│   └── useTimer
│
├── algorithms/
│   ├── hanoi3.ts
│   ├── frameStewart.ts
│   └── validator.ts
│
├── context/
│   └── GameContext.tsx
│
├── types/
│
├── utils/
│
├── pages/
│   └── Home.tsx
│
├── App.tsx
└── main.tsx
```

---

# 6. Modelo de datos

```typescript
type Disk = {
    id: number;
    size: number;
}

type Pole = {
    id: number;
    disks: Disk[];
}

type Move = {
    disk: number;
    from: number;
    to: number;
}

type GameConfig = {
    disks: number;
    poles: number;
    mode: "manual" | "auto";
    speed: number;
}
```

---

# 7. Componentes

## Header

* título
* descripción

---

## ConfigPanel

Configura:

* discos
* palos
* velocidad
* modo
* comenzar

---

## Board

Contenedor principal.

Renderiza:

```
|   |   |   |
|   |   |   |
==== ==== ====
```

---

## Pole

Representa un palo.

Contiene:

```
Disk
Disk
Disk
```

---

## Disk

Cada disco tiene:

* tamaño
* color
* animación

---

## Controls

Manual

* Reiniciar

Automático

* Iniciar
* Pausar
* Paso siguiente
* Paso anterior

---

## Statistics

Mostrar:

```
Tiempo

Movimientos

Mínimos

Restantes

Estado

Velocidad
```

---

## MoveHistory

Tabla:

```
#   Disco   Origen   Destino

1      1       A         B

2      2       A         C

...
```

---

# 8. Algoritmos

## Tres palos

Algoritmo recursivo clásico.

Complejidad:

```
O(2ⁿ)
```

---

## Más de tres palos

Algoritmo:

Frame-Stewart

Este calcula una estrategia más eficiente para múltiples palos, aunque su implementación es considerablemente más compleja.

---

# 9. Flujo del juego

```
Configurar

↓

Crear tablero

↓

Modo Manual
        o
Modo Automático

↓

Resolver

↓

Mostrar estadísticas

↓

Nueva partida
```

---

# 10. Mejoras visuales

* Animaciones suaves de movimiento.
* Colores diferentes para cada disco.
* Tema claro y oscuro.
* Diseño adaptable para dispositivos móviles.
* Indicadores visuales del palo seleccionado.
* Resaltado de movimientos válidos.

---

# 11. Funciones adicionales

* Historial completo de movimientos.
* Deshacer y rehacer movimientos (modo manual).
* Exportar el historial en formato JSON.
* Mostrar la secuencia óptima de solución.
* Indicador de porcentaje completado.
* Modo pantalla completa.
* Atajos de teclado.
* Efectos de sonido opcionales.
* Persistencia de la configuración en el navegador.

---

# 12. Etapas de desarrollo

| Fase | Objetivo                                                                                   |
| ---- | ------------------------------------------------------------------------------------------ |
| 1    | Crear el proyecto con React + Vite + pnpm y configurar TypeScript, ESLint y Prettier.      |
| 2    | Implementar la estructura de componentes y el tablero.                                     |
| 3    | Modelar el estado del juego y las configuraciones.                                         |
| 4    | Implementar las reglas del juego y los movimientos manuales.                               |
| 5    | Desarrollar el algoritmo clásico para 3 palos.                                             |
| 6    | Integrar la reproducción automática con controles (iniciar, pausar, avanzar y retroceder). |
| 7    | Implementar el algoritmo de Frame-Stewart para más de 3 palos.                             |
| 8    | Añadir estadísticas, historial de movimientos y temporizador.                              |
| 9    | Incorporar animaciones, mejoras visuales y diseño responsivo.                              |
| 10   | Realizar pruebas funcionales, optimizar el rendimiento y preparar el despliegue.           |

### Resultado esperado

La aplicación permitirá explorar el problema de las Torres de Hanói tanto de forma educativa como interactiva. Los usuarios podrán experimentar con distintas configuraciones de discos y palos, resolver el rompecabezas manualmente o visualizar la solución automática paso a paso, con estadísticas y controles completos.
