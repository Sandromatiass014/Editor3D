# Project memory

## Product intent & audience

- **Editor3D**: web-based 3D development tool inspired by Roblox Studio, built incrementally in stages; repo `Sandromatiass014/Editor3D`.
- Audience: users creating 3D scenes on **mobile-first devices** (low/mid-range phones) and desktop.
- Long-term roadmap (not yet built): Play mode, physics, Supabase/auth, multiplayer, JSON import/export, plugin manager, code editor, joystick controls, Service Worker; architecture must accommodate without rewrites.

## Brand personality & voice

- Professional developer-tool feel — explicitly **not** a casual mobile-game UI.
- Portuguese-language UI (Ribbon categories: Início, Modelo, Avatar, Interface, Script, Teste, Plugins, Ver).

## Visual design & UX direction

- Dark theme: graphite/dark-gray background, discreet elements, moderate **green** accents; lucide-react icons, legible typography.
- Compact buttons on desktop; large touch-friendly controls on mobile.
- Layout: top bar + Ribbon, dominant 3D viewport, mobile bottom toolbar; Object Palette visible ≥1024px; Explorer/Properties panels only ≥1280px (`xl` breakpoint); status bar on desktop.
- Mobile gestures: 1-finger orbit, 2-finger zoom, tap to select, gizmo drag to transform.
- Honest UI: unavailable features visibly disabled, never fake-functional.

## Decisions, constraints & rationale

- **Stack (fixed)**: React + Vite + TypeScript (strict) + Tailwind + Three.js + @react-three/fiber + @react-three/drei + Zustand. No other 3D engine; minimal deps.
- **Obsidian Vault untouchable** (`Home.md`, `.obsidian/`, folders `00`–`11`); app code in root `src/`, `public/`, config files. Never replace `.gitignore`.
- Zustand store holds only serializable data (ID, name, type, transform, color, anchored, collidable) — no Three.js refs; selectors to limit re-renders.
- Object types: Cube, Ramp, Sphere, Cylinder, SpawnLocation; factory with unique IDs, one component per type.
- TransformControls (Drei) only on selected object; refs during manipulation, persisted to store on completion.
- Mobile perf: PerformanceMonitor, adaptive DPR, `frameloop="demand"`, no shadows, shared materials/geometries, InstancedMesh-ready, no per-frame setState.
- Architecture: modular `src/{app,components/{ui,layout},features/{editor,objects,selection,tools,ribbon,menus},engine/three,stores,types,lib,styles}`.
- No arbitrary code execution in browser (Script tab is future prep).
- Workflow: inspect repo before changes; never recreate whole project; stop after each stage; report honestly (only claim tests actually run).
- **Parte 4 (done)**: bundle optimization — lazy viewport, vendor splitting, memoized scene objects. Main chunk ~36.9 kB; only >500 kB chunk is `three-core` (~688 kB, on demand) — accepted.
- **Parte 4B (done)**: visual/responsive validation without browser — static code inspection + re-ran existing 21 tests (6 files, all passing). No files modified.
  - Verified via tests: localStorage roundtrip, corrupt-storage handling, export/import validation (5 MB limit, duplicate IDs, NaN/Infinito, sanitized filenames), undo/redo (50 ops, gizmo drag = 1 op), autosave debounce 700ms.
  - **Known issues (unfixed, awaiting decision)**: (1) Explorer/Properties unavailable 1024–1279px (tablet landscape can't edit properties); (2) possible overlap of mobile "Mais" menu (`bottom-[82px]`) with Output panel on phones — unconfirmed without browser.

## Open questions & assumptions

- Repo not yet connected to Git/GitHub remote — sync status must be checked/established.
- No browser in dev environment: real-device visual/interaction testing pending at 1440×900, 1180×820, 844×390 (dev server available for user validation).
- How to resolve the tablet `xl` breakpoint gap (lower to `lg`? collapsible panels?) — user decision needed.
- Future stages to define: Play mode mechanics, physics engine choice, JSON scene schema, plugin API surface.