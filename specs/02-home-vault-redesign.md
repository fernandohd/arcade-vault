---
state: Implementado
---
# 01-home-vault-redesign

## Date: 2026-12-23

## State: Implementado

## One-sentence objective
Rediseñar la home page para que tenga estilo vault inspirado en las referencias home-about, y trasladar la home actual a la ruta /games.

## Scope

**Included:**
- Nueva página home en la ruta `/` con estilo visual inspirado en `05-arcade-vault\references\templates\home-about\home.jsx`
- Home actual trasladada y accessible en la ruta `/games` conservando su contenido original
- Actualización del componente `nav.jsx` para soportar la nueva estructura de rutas
- Todos los estilos, secciones y distribución visual de la nueva home (hero, why, games preview, stats, activity/leaderboard, pricing, CTA final)

**Not included:**
- Implementación de la feature "About" o "Acerca de" (explicitmente excluido por el usuario)
- Cualquier cambio en la estructura de rutas além de `/` y `/games`
- Nueva navegación móvil aparte de la actualización menor en `nav.jsx`
- Base de datos, persistencia o cuentas de usuario

## Data model
No se introducen nuevas estructuras de datos. La nueva home reutiliza la misma interfaz de navegación y los mismos tipos de contenido (juegos, puntuaciones, precios) que ya existen. No se añaden nuevos modelos de datos ni schemas.

## Implementation plan

1. **Crear nuevo componente Home** (`app/components/home-vault.jsx`) con la estructura y estilos idénticos a `home.jsx` de las referencias home-about, adaptando colores y tipografía al proyecto Arcade Vault.
2. **Mover home actual a ruta `/games`** — crear/actualizar `app/games/page.tsx` o `app/games/home.tsx` con el contenido de `home.jsx` actual.
3. **Actualizar layout raíz** (`app/layout.tsx`) si es necesario para soportar ambas rutas y estilos.
4. **Crear página `/games`** — configurar la ruta Next.js para que `/games` renderice el home actual.
5. **Actualizar navigation (`nav.jsx`)** — asegurar que los enlaces "Inicio" y "Acerca de" funcionen correctamente con las nuevas rutas (`/` y `/games`).
6. **Verificar estilos de Tailwind** — confirmar que los colores neon/cyan/magenta/verde del proyecto coinciden o se adaptan al estilo de las referencias.
7. **Probar navegación** — navegar a `/` y `/games` para confirmar que ambas páginas cargan y se ven correctamente.

## Acceptance criteria

- [ ] La home en la ruta `/` tiene el mismo diseño visual que `home.jsx` de `05-arcade-vault\references\templates\home-about` (hero, secciones, distribución idéntica)
- [ ] La home en la ruta `/games` muestra el contenido original de la home actual sin cambios visuales significativos
- [ ] El navegación entre `/`, `/games`, y rutas secundarias (biblioteca, salon, auth) funciona correctamente
- [ ] No hay errores de consola ni advertencias de React relacionados con el rediseño
- [ ] Los estilos de Tailwind (colores neon, modo oscuro) se aplican correctamente en ambas páginas
- [ ] No se incluye ningún componente o lógica de la feature "About" en ninguno de los two archivos

## Decisions taken and discarded

- **Decision: Home en / con estilo referencias.** Se eligió replicar el diseño de `home.jsx` de home-about para la nueva home en `/`, en lugar de crear un diseño desde cero, para cumplir el requisito de que "la misma debe verse como las referencias".
- **Decision: Home actual a /games.** Se decidió trasladar la home actual a `/games` en lugar de eliminarla, para preservar el contenido existente y dar a los usuarios acceso a la versión original.
- **Decision: Sin About en el spec.** Se descartó explícitamente incluir cualquier implementación de la feature "About" o "Acerca de", tal como solicitó el usuario.
- **Decision: Mismo contenido, nueva ruta.** Para la home en `/games`, se usa el contenido existente exactamente, en lugar de reescribirlo o adaptarlo, para mantener la fidelidad a la versión original.

## Identified risks

- **Riesgo de desviación visual:** Si los colores o estilos de Tailwind del proyecto no coinciden exactamente con las referencias, la home en `/` podría no verse "idéntica" tal como se solicita. Mitigar revisando los valores de color y ajustando previamente.
- **Riesgo de enredos de navegación:** Al tener dos homes (en `/` y `/games`), es fácil que la navegación se confunda. Mitigar probando exhaustivamente todos los enlaces en nav.jsx.
- **Riesgo de duplicidad de contenido.** Si no se delimita bien qué contenido va en cada ruta, podría haber confusión sobre dónde está cada versión. Mitigar documentando claramente en el spec que `/` es la nueva y `/games` es la original.