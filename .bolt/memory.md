# Project memory

## Product intent & audience

- **Editor3D**: web-based 3D development tool inspired by Roblox Studio, built incrementally in stages; repo `Sandromatiass014/Editor3D`.
- Audience: users creating 3D scenes on **mobile-first devices** (including low/mid-range phones) and desktop.
- Long-term roadmap includes (not yet built): Play mode, physics, Supabase/auth, multiplayer, JSON import/export, plugin manager, code editor, joystick controls, Service Worker. Architecture must accommodate these without rewrites.

## Brand personality & voice

- Professional developer-tool feel — explicitly **not** a casual mobile-game UI.
- Portuguese-language UI (Ribbon categories: Início, Modelo, Avatar, Interface, Script, Teste, Plugins, Ver).

## Visual design & UX direction

- Dark theme: graphite/dark-gray background, discreet elements, moderate **green** accents.
- Compact buttons on desktop; large touch-friendly controls on mobile.
- Consistent icons (lucide-react in use), legible typography.
- Layout: top bar + Ribbon (categorized), 3D viewport dominant, bottom toolbar on mobile; reserved space for Explorer/Properties panels.
- Mobile gestures: 1-finger orbit, 2-finger zoom, tap to select, gizmo drag to transform — must not conflict with camera or tools.
- Honest UI: unavailable features must be visibly marked as such, never fake-functional buttons.

## Decisions, constraints & rationale

- **Stack (fixed)**: React + Vite + TypeScript (strict) + Tailwind + Three.js + @react-three/fiber + @react-three/drei + Zustand. No other 3D engine; minimal deps.
- **Obsidian Vault is untouchable** (`Home.md`, `.obsidian/`, numbered folders `00`–`11`); app code lives in root `src/`, `public/`, config files. Never replace `.gitignore`, only update if needed.
- Zustand store holds only serializable data (ID, name, type, position, rotation, scale, color, anchored, collidable) — no Three.js/mesh references; use selectors to limit re-renders.
- Object types: Cube, Ramp, Sphere, Cylinder, SpawnLocation (unique visual), via a factory with unique IDs; separate component per type.
- TransformControls (Drei) only on selected object; Three.js refs during manipulation, persisted to store on completion.
- Mobile perf: PerformanceMonitor, adaptive DPR, `frameloop="demand"`, no shadows initially, shared materials/geometries, InstancedMesh-ready, no per-frame setState, no heavy postprocessing.
- Architecture: modular `src/{app,components/{ui,layout},features/{editor,objects,selection,tools,ribbon,menus},engine/three,stores,types,lib,styles}`; small files, no monoliths.
- No arbitrary code execution in browser (Script tab is future prep only).
- Workflow: inspect repo before changes; never recreate the whole project; stop after each stage; report honestly (only claim tests actually run).
- **Bundle optimization (Parte 4, done)**: lazy loading of the 3D viewport on demand, split vendors, memoized scene objects, shared ramp geometry. Files touched: `vite.config.ts`, `App.tsx`, `EditorCanvas.tsx`, `SceneObject.tsx`, `ObjectMesh.tsx`. Entry main chunk dropped to ~36.9 kB; `three-react` chunk ~339 kB; only remaining >500 kB chunk is `three-core` (~688 kB), loaded on demand — acceptable.
- Tests: 6 files / 21 tests passing; TypeScript and build pass.

## Open questions & assumptions

- Repo not yet connected to Git/GitHub remote — sync status must be checked/established.
- Visual/interaction testing on real devices and console inspection not yet performed (no browser in dev environment) — needs verification; target viewports noted: 1440×900, 1180×820, 844×390.
- Future stages to define: Play mode mechanics, physics engine choice, JSON schema for scene export/import, plugin API surface.