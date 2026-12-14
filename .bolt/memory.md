# Project memory

## Product intent & audience

- **Editor3D**: web-based 3D development tool inspired by Roblox Studio, built incrementally in stages; repo `Sandromatiass014/Editor3D`.
- Audience: users creating 3D scenes on **mobile-first devices** (low/mid-range phones) and desktop.
- Long-term roadmap (not yet built): Supabase/rooms, multiplayer, plugin manager, code editor, Service Worker; architecture must accommodate without rewrites.

## Brand personality & voice

- Professional developer-tool feel — explicitly **not** a casual mobile-game UI.
- Portuguese-language UI (Ribbon categories: Início, Modelo, Avatar, Interface, Script, Teste, Plugins, Ver).

## Visual design & UX direction

- Dark theme: graphite/dark-gray background, discreet elements, moderate **green** accents; lucide-react icons, legible typography.
- Compact buttons on desktop; large touch-friendly controls on mobile.
- Layout: top bar + Ribbon, dominant 3D viewport, mobile bottom toolbar; Object Palette visible ≥1024px; Explorer/Properties via responsive drawers below 1280px (one drawer at a time; close via X, outside tap, Escape); status bar on desktop.
- Mobile gestures: 1-finger orbit, 2-finger zoom, tap to select, gizmo drag to transform.
- Honest UI: unavailable features visibly disabled, never fake-functional.

## Decisions, constraints & rationale

- **Stack (fixed)**: React + Vite + TypeScript (strict) + Tailwind + Three.js + @react-three/fiber + @react-three/drei + Zustand. No other 3D engine; minimal deps (Play mode added **no** new physics dependency).
- **Obsidian Vault untouchable** (`Home.md`, `.obsidian/`, folders `00`–`11`); app code in root `src/`, `public/`, config files. Never replace `.gitignore`.
- Zustand store holds only serializable data — no Three.js refs; selectors to limit re-renders.
- Object types: Cube, Ramp, Sphere, Cylinder, SpawnLocation; factory with unique IDs, one component per type.
- TransformControls (Drei) only on selected object; refs during manipulation, persisted to store on completion.
- Mobile perf: PerformanceMonitor, adaptive DPR, `frameloop="demand"`, no shadows, shared materials/geometries, InstancedMesh-ready, no per-frame setState.
- Architecture: modular `src/{app,components/{ui,layout},features/{editor,objects,selection,tools,ribbon,menus,play},engine/three,stores,types,lib,styles}`.
- No arbitrary code execution in browser (Script tab is future prep).
- Workflow: inspect repo before changes; never recreate whole project; stop after each stage; report honestly (only claim tests actually run); check Git state / create backups in `.backup/<parte>/` before modifying (no Git yet).
- **Done stages**: 1–3 (editor, Explorer/Properties, save/JSON); Parte 4 (bundle optimization, lazy viewport, vendor split; only >500 kB chunk is `three-core` ~688 kB on demand — accepted); Parte 4B (code-inspection validation, 21 tests passing); Parte 4C (responsive drawer fixes, shared Explorer/Properties selection, Mais menu positioning/layers).
- **Parte 5 (done): Modo Play + simplified physics** — custom AABB physics in `src/features/play/` (`play.types.ts`, `physics.ts`, `play.store.ts`, `PlaySimulation.tsx`, `PlayControls.tsx`, `PlayHud.tsx`, `usePlayKeyboard.ts`); modified `App.tsx`, `TopBar.tsx`, `EditorCanvas.tsx`. Backups in `.backup/parte5/`.
  - Character spawns at SpawnLocation (fallback: ground center), ground 40×40, gravity/jump, per-axis AABB collision against objects flagged "Colisão", fall → respawn, movement relative to camera.
  - Controls: virtual joystick + PULAR button (touch, safe-area aware); WASD/arrows + Space + P on desktop; HUD with Pausar/Continuar/Reiniciar/Parar and XYZ readout (only HUD synced to React state, positions via refs).
  - Play hides Ribbon, palette, Explorer/Properties, toolbar; simulation fully separate from edited scene; no persistence of play state.
  - **Known limitations**: Ramp collides as full box (no walkable slope); collision ignores object rotation; build entry grew ~39.5→47.7 kB (gzip 13.3 kB).
- Play camera behavior and any further Play features not specified beyond `04 - Sistemas/Modo Play.md` scope.

## Open questions & assumptions

- Repo not yet connected to Git/GitHub remote — sync status must be checked/established.
- No browser in dev environment: real-device validation pending for Parts 4B/4C/5 (dev server available for user testing) — visual/touch checks (joystick, jump, collisions, HUD, drawers, Mais menu overlap) explicitly not yet performed.
- Previous unresolved drawer-breakpoint question resolved by Parte 4C drawers; remaining visual confirmation pending.
- Next recommended stage per Roadmap: real-device testing of Play mode, then **stage 5 — Supabase e salas** (external integration; requires user authorization and product decisions: accounts, room model).
- Future stages to define: multiplayer scope, JSON scene schema evolution, plugin API surface.