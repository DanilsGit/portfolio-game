# Paper Trails

Portafolio interactivo de una sola página, construido con React, TypeScript, Vite, CSS y GSAP. El mundo ocupa toda la ventana. Las regiones se organizan de arriba abajo. Recorre el mundo a pie, desplázate continuamente sobre una nube con la rueda o viaja desde el atlas regional.

## Ejecutar el proyecto

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

Abre la dirección que indique Vite. La compilación queda en `dist/`.

## Controles

- Usa la rueda, desliza verticalmente sobre el mundo o pulsa Re Pág y Av Pág para moverte sobre la nube. Haz clic en el suelo o un objeto para aterrizar en un punto transitable. La preferencia de movimiento reducido elimina la interpolación.
- Haz clic o toca el suelo para darle un destino al personaje. Si pulsas otro punto, el personaje recalcula su camino.
- Usa WASD o las flechas para caminar, Mayús para correr y Espacio para saltar.
- Pulsa un objeto para caminar hasta él y activar su interacción. Puedes seleccionarlo con Tab y activarlo con Intro.
- Abre **Mapa** o pulsa M, elige una región y selecciona **Volar aquí**. Los cinco destinos están disponibles desde el inicio.
- Abre **Modo rápido** para consultar el pergamino y viajar al objeto de cada tarjeta. Usa **Controles** para ver los atajos. Cierra los diálogos con Escape o con el botón de cierre.
- Con la preferencia de movimiento reducido, el viaje rápido cambia de región sin la transición de nubes.

## Arquitectura

| Directorio | Responsabilidad |
| --- | --- |
| `src/engine/` | Motor de movimiento, estados del personaje, colisiones, búsqueda de rutas y cámara. |
| `src/world/` | Coordenadas, geometría transitable, utilería, objetos y enlaces del atlas. |
| `src/hooks/` | Ciclo de vida del motor, controles, eventos de interacción y enlace con React. |
| `src/components/` | Escenas, objetos, atlas, diálogos y visor arcade. |
| `src/characters/` | Selección visual de animación por estado y orientación. |
| `src/effects/` | Transición de vuelo y carga diferida de GSAP. CSS maneja el movimiento ambiental y los efectos de interacción. |
| `src/assets/` | Arte SVG provisional del atlas, los escenarios y la utilería. |
| `src/data/` | Perfil, habilidades, experiencia, proyectos y enlaces de contacto. |
| `src/types/` | Contratos de configuración. |

La casa y el arcade comparten coordenadas con su entorno. Los objetos interiores se ordenan por profundidad, las paredes delimitan el paso y el umbral controla la puerta y el techo. El pergamino usa el punto de interacción de cada objeto como destino. El mundo usa coordenadas lógicas. Cada región mide 1440 × 720 unidades y su origen vertical depende de su posición en `regions`. Los tramos en `trails` comparten los extremos de cada frontera. La búsqueda de rutas usa una cuadrícula con A* y suaviza el trayecto con comprobaciones de visibilidad. El teclado y el ratón usan la misma geometría de colisiones. Los elementos que se superponen se ordenan por su punto de apoyo, con un ajuste opcional por objeto.

El motor interpola la cámara y publica las posiciones mediante transformaciones DOM. React responde a los cambios de región, diálogo e interacción. Las escenas se montan alrededor de la región activa. El vuelo usa una línea de tiempo para coordinar el despegue, el cambio de posición, las nubes y el aterrizaje.

## Cambiar sprites y escenarios

1. Añade los recursos a `src/assets/` e impórtalos como URL, o guárdalos en `public/` y construye su URL con `import.meta.env.BASE_URL`.
2. Define `graphic: { src }` en una pieza de utilería u objeto, o `background: { src }` en una región. Puedes usar SVG, PNG o WebP. El arte provisional se muestra si falta el archivo.
3. Para un spritesheet horizontal de cuadros iguales, define también `frames` y, si lo necesitas, `duration` en segundos. En `Player.tsx`, configura `playerAnimations` por estado y orientación. Cada estado puede incluir un recurso `default` y recursos `up`, `down`, `left` o `right`. El personaje provisional cubre los estados o recursos ausentes.
4. Añade entradas a `region.layers` para superponer recursos. `parallax` regula su desplazamiento relativo a la cámara y `foreground` los sitúa por delante del personaje.

## Configurar regiones y objetos

Edita `src/world/regions.ts`. Cada entrada contiene el tema, el punto de aterrizaje, la posición en el atlas, el camino dibujado, los polígonos transitables y los obstáculos. `path` describe el camino visual y `walkable` determina por dónde se puede caminar.

Para insertar una región, coloca su entrada en el orden de recorrido. Mantén el mismo valor de X en el extremo inferior de una región y el extremo superior de la siguiente al editar `trails`. Define el marcador `map` y, si hace falta, modifica los puntos intermedios en `src/world/atlas.ts` y el relieve en `AtlasArt.tsx`.

Para agregar un objeto interactivo, incorpora una entrada a `objects` con:

- Un `id` único en su región, `kind`, `at` y `size`. La posición se mide en el suelo desde el centro inferior del objeto.
- `label`, `hint` y un `approach` transitable fuera de sus obstáculos.
- Una `action` tipada y su identificador de contenido cuando corresponda.
- Según el caso, `graphic`, `depth`, `hover`, `hitArea`, `activationMs` o `cameraFocus`.

Los botones, el desplazamiento y la llegada funcionan con la configuración. Para una acción nueva, amplía la unión `Action` y añade su presentación y el comportamiento correspondiente. El buscador de rutas sigue usando la misma interfaz.

## Agregar proyectos, contacto y CV

Agrega el proyecto en `src/data/portfolio.ts` y vincula una pieza de tipo `cabinet` mediante `action: { type: 'project', id }`. Evita duplicar identificadores de proyecto. Puedes configurar una demo, capturas, repositorio y sitio del proyecto. El iframe se crea al seleccionar la pestaña Demo de una máquina. Para sitios que bloquean iframes, configura `embed: false` y define una captura o presentación y el enlace de la demo.

Para una runa, añade o edita la entrada en `contacts` y vincula una pieza de tipo `rune` mediante `action: { type: 'contact', id }`. La runa se activa al llegar y ofrece un enlace directo en el diálogo, con una pulsación del visitante para abrir el destino.

El CV descargable es el PDF configurado en `profile.cv`. El perfil recoge información de los CV de Daniel y vincula sus proyectos y contactos.





Las imágenes temporales del sendero están en `public/interests/`. Puedes sustituir `anime.svg`, `travel.svg` y `food.svg` o cambiar sus rutas en `src/world/regions.ts`. El retrato de la casa se configura en `public/portrait-frame.svg`.



## Despliegue en Vercel

El proyecto es una aplicación estática de Vite. Antes de publicarlo, ejecuta `npm run build` y revisa las fotos, los datos y el CV que se incluirán en el sitio público.

1. Sube el repositorio a GitHub y luego importa ese repositorio desde Vercel.
2. Selecciona el preset **Vite**, Node.js 24, el directorio raíz del proyecto, `npm run build` como comando de compilación y `dist` como directorio de salida. Vercel normalmente detecta estos valores automáticamente.
3. Revisa primero la vista previa en ordenador y celular. Cuando esté lista, publica desde la rama de producción.

No se requieren variables de entorno para el portafolio actual. Las imágenes en `public/` y el CV también se publican con el sitio.
