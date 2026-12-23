---
state: Implementado
date: 2026-12-04
objective: Portar los componentes del MVP de Arcade Vault de references/templates/ al nuevo enrutamiento y estilos de Next.js como un clon visual, manteniendo los tres componentes reutilizables (Nav, Auth, App), usando un proveedor de autenticación, navegación basada en hashes, y un data set estático, pero excluyendo el componente de juego (GamePlayer) en este MVP.

Depends on: (none)
---

# Phase 3 — Spec

## Header

**Estado:** Implementado  
**Fecha:** 2026-12-04  
**Objetivo:** Portar los componentes del MVP de Arcade Vault de `references/templates/` al nuevo enrutamiento y estilos de Next.js como un clon visual, manteniendo los tres componentes reutilizables (`Nav`, `Auth`, `App`), usando un proveedor de autenticación, navegación basada en hashes, y un data set estático, pero excluyendo el componente de juego (`GamePlayer`) en este MVP.

**Depends on:** (none)

## Scope

**Incluido:**
- Componente reutilizable `Nav` (`app/components/Nav.tsx`) con menú móvil y contador de créditos.
- Componente reutilizable `Auth` (`app/components/Auth.tsx`) con UI de login/sign-up (tabs).
- Componente de contenedor `App` (`app/page.tsx`) que contiene `AuthProvider`, ruta condicional, estado (`route`, `user`, `navigate`) y renderer de pantalla por nombre.
- Páginas de biblioteca (`app/biblioteca/page.tsx`) y detalle (`app/detalle/page.tsx`) que renderizan UI sin juegos.
- Componente de sala (`app/salon/page.tsx`) para el salón de la fama.
- Proveedor de datos (`app/lib/data.ts`) que contiene el mismo JSON de `data.jsx`.
- Provider de autenticación (`app/components/auth-context.tsx`) con `useAuth()` hook y `av_user` en localStorage.
- Componentes de UI compartidos (`app/components/ui/`) si es necesario (ej: skeleton loaders, botones, etc.).
- Estados de navegación y carga: skeleton loader para la cuadrícula de juegos (`app/components/LibrarySkeleton.tsx`), estado "sin juegos" cuando no hay data.

**No incluido:**
- Componente de juego (`GamePlayer`, arena, placeholders de enemigos) del original `reproductor.jsx` — excluido del MVP.
- Persistir puntajes (guardado de scores en localStorage).
- Enrutamiento de Next.js (`/biblioteca`, etc.) — mantener el router basado en hashes del original.
- Componentes de UI compartidos de las referencias que no son reutilizables (`biblioteca.jsx`, `detalle.jsx`, `salon.jsx` — tomados como páginas directamente).

## Modelo de datos

**Archivo:** `app/lib/data.ts`

```ts
export const GAMES = [
  // el JSON completo de references/data.jsx
] as const;

export type Game = typeof GAMES[number];
```

## Plan de implementación

1. **Crear estructuras de directorios:**
   - `app/components/Nav.tsx`
   - `app/components/Auth.tsx`
   - `app/components/auth-context.tsx`
   - `app/lib/data.ts`
   - `app/components/LibrarySkeleton.tsx`

2. **Escribir componente Auth Provider y hook:**
   - `AuthProvider` envuelve toda la app, da acceso a `user`/`setUser`.
   - Hook `useAuth()` para fácil acceso.

3. **Escribir componente `Nav`:**
   - Clona la estructura visual de `nav.jsx`.
   - Mantiene estado de panel móvil (`open`, `setOpen`).
   - Usa `useAuth` para la UI de cuenta/log out.

4. **Escribir componente `Auth`:**
   - Tabs "Iniciar Sesión"/"Crear Cuenta" del original `auth.jsx`.
   - Input fields: usuario, email, contraseña, confirmación.
   - UI social (placeholders), validation simple (ej: checkear si campos vacíos).
   - Llama a `onLogin` callback (pasado desde el contenedor principal).

5. **Migrar `App` (`app/page.tsx`):**
   - Provider (`<AuthProvider>`) en el layout.
   - Estado (`route`, `setRoute`) con navegación hash (`location.hash`).
   - Estado `user` vía `useAuth`.
   - Renderizado condicional: `<Library>`, `<GameDetail>`, `<Auth>`, `<HallOfFame>` según `route.name`.
   - Renderiza `<Nav>` y mantiene la UI del footer del original.

6. **Componentes de página:**
   - `Library`: import `GAMES` de `app/lib/data.ts`, renderiza cuadrícula de tarjetas usando `av-grid`, `card`, estilos `.cover-*`, etc. Añade skeleton loader cuando está "cargando" (usar `isLoading` booleano).
   - `GameDetail`: renderiza UI estática (cover placeholder, info, stats strip, botones).
   - `HallOfFame`: muestra placeholder para podium, tabla de clasificación.

7. **Verificar navegación:** El componente de `App` lee `location.hash` para establecer `route`/`navigate`. El contenedor también actualiza `location.hash` cuando `route` cambia.

8. **Actualizar `app/layout.tsx`:** Mantener el layout actual (fonts, estilos) — ya está actualizada con los estilos arcade y las fuentes de `next/font/google`.

## Criterios de aceptación

- **Build:** `npm run build` sin errores, TypeScript compila limpio.
- **Páginas:** Cada pantalla (`/biblioteca`, `/detalle/[id]`, `/auth`, `/salon`) renderiza los mismos componentes visuales mostrados en las referencias (navbar con coin counter y menú móvil, badge de auth, etc.).
- **Navbar:** Mantiene layout visual (`.av-nav`), enlaces activos (`active`), panel móvil (`av-mobile-panel`, `.av-mobile-backdrop`), contador de coins (`av-nav .coin-counter`).
- **Auth:** Tabs, inputs, UI de error, botón de submit, sin errores JS.
- **Navegación:** Cambiar entre "biblioteca", "detalle", "auth", "salon" actualiza el hash, actualiza `route`, y renderiza la pantalla correcta.
- **Estado:** El login via `Auth` actualiza `user` vía contexto y limpia al sign-out.
- **Estilos:** Todas las clases CSS (`av-nav`, `.btn`, `.card`, `.av-grid`, `.av-hero`, `.crt`, etc.) renderizan sin errores; no console.log en producción.
- **Datos:** La lista de juegos de `data.jsx` (apariencia visual de portadas, puntajes mostrados) renderiza correctamente; aplica estado "sin juegos" cuando data está vacío.
- **Mobile:** En viewport <= 840px, navbar muestra icono de hamburger, panel móvil abre/cierra sin JS errors.

## Decisiones tomadas y descartadas

- **Arquitectura:** Usar contenedor único (`App`) con `AuthProvider` para mantener el estado compartido (usuario, navegación) en la UI de Next.js, ya que el original `app.jsx` mantiene ambas cosas en un solo árbol de React. Esto asegura que el menú móvil, auth, y navegación funcionen como el original.
- **Navegación:** Mantener enrutamiento de hashes en lugar de enrutamiento de Next.js porque coincide con las referencias y es más rápido de implementar.
- **Datos:** Mantener el dataset original de `data.jsx` estático para no replicar la data de referencia.
- **Componente de juego:** Excluido del MVP — no incluir `GamePlayer` o componentes de arena.
- **Skeleton:** Agregar skeleton loader para la cuadrícula de juegos porque el original `biblioteca.jsx` no tenía estado de carga; el skeleton mejora UX y muestra carga asíncrona como en un app real.
- **Auth state:** Usar contexto de React (`AuthProvider`) con `localStorage` porque las referencias usan el mismo patrón (`av_user` en localStorage) y esto simplifica el compartir estado.

## Riesgos identificados

- **Build Errors:** Cambiar de archivos JSX a TypeScript/TSX puede causar problemas de linting o TypeScript. Mitigar con tsconfig limpio, ESLint con las reglas existentes.
- **Consistencia visual:** La migración de clases CSS puras de `styles.css` a Tailwind puede causar mismatches sutiles; hacer referencia a las clases de Tailwind dentro del HTML de componentes por ahora (no usar utilidades "atropicales" que necesitan configuración extra).
- **Menú móvil:** El toggle del panel móvil requiere manejo de foco y esc/keyboard para accesibilidad; asegurar que el hamburger button tenga `aria-label="Menú"` y enfoque programático en el panel.
- **Redirección de navegación:** Cambiar entre rutas al recargar la página puede causar errores si el hash no está en el formato esperado (`location.hash` vacío por defecto); usar `route` fallback a "biblioteca".

## Notas del spec

Este spec es el entregable de la fase 3. Una vez re-leído y aprobado, el siguiente paso es ejecutar `/spec-impl 01-arcade-vault-mvp-portar-componentes-nextjs-autorizado-reutilizable-hash-data-excluyente-juego`.
