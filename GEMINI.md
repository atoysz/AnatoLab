# AnatoLab — Full-Body 3D Anatomy Lab

## Goal & Users
Interactive full-body 3D anatomy atlas, virtual dissection lab, Astra-style AI Anatomy Tutor, and 3D OSPE Spotter for MBBS students. Hosted standalone at `anatolab.medchamp-study.com` and linked from MedChamp V2 (`medchamp-study.com`). Educational revision only.

## Tech Stack
- Vite + React + TypeScript + Tailwind CSS
- 3D: `three`, `@react-three/fiber`, `@react-three/drei`
- State: `zustand` (shared between 3D Canvas and UI panels)
- Icons: `lucide-react`

## Design System (Locked to MedChamp V2)
- Pastel Light: `#F9FAFD` background, `#FFFFFF` cards, `#4F86E8` primary accent.
- Soft Midnight-Blue Dark: `#10203A` → `#091323` background, subtle glass panels, crisp high-contrast labels.
- Inline theme-init script in `index.html` (zero white flash on reload). Full touch support for Xiaomi Pad 7 Pro & mobile.

## Full-Body Modular System Architecture
- Organize 3D anatomy by toggleable **Body Systems** in standard anatomical order (`skeletal`, `muscular`, `cardiovascular`, `respiratory`, `digestive`, `urinary`, `nervous`) so each system can be shown, hidden, faded (X-Ray), or isolated independently with equal visual priority.
- Design the 3D scene around a pluggable **Model Registry** (`src/data/systemsRegistry.ts`) so procedural starter assemblies can be swapped 1-for-1 with real compressed `.glb` meshes (Z-Anatomy / BodyParts3D / NIH 3D) per system without rewriting UI code.
- Open in a balanced **Full-Body 3D Anatomy Atlas** landing view showing the upright human anatomy cleanly centered across all systems (with `skeletal`, `cardiovascular`, `respiratory`, `digestive`, `urinary`, and `nervous` visible and `muscular` toggleable so deep structures remain unobstructed).

## 3D Performance Rules
- NEVER call React `setState` inside `useFrame` (mutate Three.js refs only).
- Cap pixel ratio with `dpr={[1, 2]}` on `<Canvas>`.
- Wrap all 3D views & GLTF loaders in `<Suspense>` + a WebGL Error Boundary so WebGL issues never blank-screen the app.

## Folder Conventions
- `src/components/canvas/` — R3F `<Canvas>`, Body System assemblies, GLB loader, camera controller, 3D pins
- `src/components/ui/` — Top bar, Left System Layer Dock, Right Clinical Inspector, Bottom 3D Toolbar, AI Tutor, OSPE Spotter
- `src/data/systemsRegistry.ts` — Body system definitions & `.glb` asset registry
- `src/data/anatomyCatalog.ts` — Typed MBBS structure metadata (system, region, function, blood supply, innervation, relations, clinical lesions, exam pearls)
- `src/store/useAnatoLabStore.ts` — Zustand store (activeSystems, selectedId, hoveredId, isolatedId, xrayMode, showPins, viewPreset, mode, theme)