# Arquitectura

## Pila tecnológica

| Pieza | Motivo |
| --- | --- |
| React 19 + TypeScript estricto | Componentes tipados y composición clara. |
| Vite + Tailwind CSS 4 | Compilación rápida; tokens de color y tipografía en `@theme` (`src/index.css`). |
| `motion` | Transiciones de página, apertura de libros y animación SVG (`pathLength`, atributos). |
| `lucide-react` | Iconografía SVG ligera, con importación por icono. |
| Canvas 2D propio | Campo de estrellas con profundidad y modo «warp»; Three.js no aportaba un beneficio proporcional. |
| Web Audio API | La música ambiental se sintetiza en el navegador: no hay archivos de audio que alojar. |

## Estructura

```
src/
  animations/     Variantes de motion compartidas
  audio/          Motor de música ambiental (clase sin dependencias de React)
  components/     Piezas reutilizables (libro, navegación, campo de estrellas…)
    book/         Portada, lector, diálogo y composición tipográfica de cada pieza
    constellation/, garden/, observatory/   Ilustraciones SVG
  config/         Secciones y constantes del sitio
  context/        Progreso de exploración (persistido en localStorage)
  data/           Todo el contenido literario, separado de la presentación
  hooks/          Medios, diálogos accesibles, música, secuencia de la constelación
  sections/       Una sección de página por archivo
  types/          Contratos de datos
  utils/          Geometría, aleatoriedad, almacenamiento, scroll
```

## Decisiones relevantes

- **Contenido separado:** `src/data` solo exporta datos tipados; ningún componente contiene texto literario salvo los textos de interfaz.
- **Lector único:** `BookReader` se usa en el diálogo de la biblioteca (`variant="dialog"`) y en el libro de las noches (`variant="inline"`). En pantallas ≥ 900 px muestra un pliego de dos páginas; en móviles, una sola columna vertical con gestos de deslizamiento (solo en puntero táctil).
- **Constelación:** las posiciones de las estrellas están en `data/constellation.ts`; el contorno se suaviza con una curva Catmull-Rom (`utils/geometry.ts`) y los trazos se dibujan con `pathLength`. Las estrellas seleccionables son elementos con `role="button"`, foco de teclado y área táctil de 26 unidades de radio. El SVG usa `touch-action: manipulation`, por lo que no bloquea el desplazamiento vertical.
- **Habitación secreta:** se desbloquea al visitar las cinco secciones; el botón «Prefiero entrar ahora» evita bloqueos. El progreso se guarda con manejo de errores de almacenamiento.
- **Accesibilidad:** diálogos con foco contenido y retorno del foco (`useDialogBehavior`), pestañas con teclado, regiones `aria-live`, objetivos táctiles de al menos 44 px y `prefers-reduced-motion` respetado tanto en CSS como en `MotionConfig` y en el canvas.
- **Rendimiento:** canvas limitado a DPR 1,5, entre 80 y 190 estrellas según el ancho, secciones cargadas con `React.lazy`, animaciones basadas en `transform` y `opacity`.

## Música

Se activa solo con la acción del usuario (política de autoplay). `AmbientMusic` encadena acordes lentos (La menor 7, Fa mayor 7, Do mayor 7, Sol mayor 7) y campanillas pentatónicas con eco.
