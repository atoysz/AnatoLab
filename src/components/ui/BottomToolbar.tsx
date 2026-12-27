import { useEffect, useState } from 'react';
import {
  Crosshair,
  FlipHorizontal2,
  MapPin,
  RotateCcw,
  Scan,
  Scissors,
} from 'lucide-react';
import { ANATOMY_MAP } from '../../data/anatomyCatalog';
import { BODY_SYSTEM_MAP } from '../../data/systemsRegistry';
import { useAnatoLabStore } from '../../store/useAnatoLabStore';
import {
  getAnatomicalSliceLevel,
  getSliceWorldCoord,
  type SlicerMode,
} from '../canvas/clippingPlane';

const SLICER_OPTIONS: { id: SlicerMode; label: string; shortLabel: string }[] = [
  { id: 'off', label: 'Off', shortLabel: 'Off' },
  { id: 'axial', label: 'Axial (Transverse)', shortLabel: 'Axial' },
  { id: 'sagittal', label: 'Sagittal', shortLabel: 'Sagittal' },
  { id: 'coronal', label: 'Coronal', shortLabel: 'Coronal' },
];

function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return (
    tag === 'INPUT' ||
    tag === 'TEXTAREA' ||
    tag === 'SELECT' ||
    target.isContentEditable
  );
}

export function BottomToolbar() {
  const mode = useAnatoLabStore((s) => s.mode);
  const ospePhase = useAnatoLabStore((s) => s.ospe.phase);
  const selectedId = useAnatoLabStore((s) => s.selectedId);
  const selectedMeshUuid = useAnatoLabStore((s) => s.selectedMeshUuid);
  const hoveredId = useAnatoLabStore((s) => s.hoveredId);
  const hoveredMeshLabel = useAnatoLabStore((s) => s.hoveredMeshLabel);
  const isolatedId = useAnatoLabStore((s) => s.isolatedId);
  const xrayMode = useAnatoLabStore((s) => s.xrayMode);
  const showPins = useAnatoLabStore((s) => s.showPins);
  const localModel = useAnatoLabStore((s) => s.localModel);
  const localMeshes = useAnatoLabStore((s) => s.localMeshes);

  const slicerMode = useAnatoLabStore((s) => s.slicerMode);
  const slicerPosition = useAnatoLabStore((s) => s.slicerPosition);
  const slicerFlipped = useAnatoLabStore((s) => s.slicerFlipped);

  const resetView = useAnatoLabStore((s) => s.resetView);
  const toggleXray = useAnatoLabStore((s) => s.toggleXray);
  const toggleIsolate = useAnatoLabStore((s) => s.toggleIsolate);
  const togglePins = useAnatoLabStore((s) => s.togglePins);
  const setSlicerMode = useAnatoLabStore((s) => s.setSlicerMode);
  const setSlicerPosition = useAnatoLabStore((s) => s.setSlicerPosition);
  const toggleSlicerFlipped = useAnatoLabStore((s) => s.toggleSlicerFlipped);
  const setSlicerDragging = useAnatoLabStore((s) => s.setSlicerDragging);

  const [slicerOpen, setSlicerOpen] = useState(false);

  // Desktop keyboard shortcuts (R, X, P, Esc) when not typing in an input
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || isTypingTarget(e.target)) return;
      const key = e.key.toLowerCase();
      const state = useAnatoLabStore.getState();

      if (key === 'escape') {
        if (state.isolatedId) {
          state.toggleIsolate();
        } else if (state.selectedId || state.unmappedSelection) {
          state.selectStructure(null);
        } else if (state.slicerMode !== 'off') {
          state.setSlicerMode('off');
          setSlicerOpen(false);
        }
      } else if (key === 'r') {
        e.preventDefault();
        state.resetView();
      } else if (key === 'x') {
        e.preventDefault();
        state.toggleXray();
      } else if (key === 'p') {
        if (!state.localModel && !(state.mode === 'ospe' && state.ospe.phase === 'active')) {
          e.preventDefault();
          state.togglePins();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const isOspeActive = mode === 'ospe' && ospePhase === 'active';

  const canIsolate =
    !isOspeActive && Boolean(selectedId || (localModel && selectedMeshUuid));
  const isIsolated = localModel
    ? Boolean(
        selectedMeshUuid &&
          localMeshes.length > 1 &&
          localMeshes.every((m) => m.uuid === selectedMeshUuid || !m.visible)
      )
    : Boolean(selectedId && isolatedId === selectedId);

  const hoveredItem = !isOspeActive && hoveredId ? ANATOMY_MAP[hoveredId] : null;
  const hoveredSys = hoveredItem ? BODY_SYSTEM_MAP[hoveredItem.system] : null;
  const isSlicerActive = slicerMode !== 'off';

  const sliceLevelLabel =
    slicerMode !== 'off'
      ? getAnatomicalSliceLevel(
          slicerMode,
          getSliceWorldCoord(slicerMode, slicerPosition, Boolean(localModel)),
          Boolean(localModel)
        )
      : null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-3 z-20 flex flex-col items-center gap-2 px-3 sm:bottom-4">
      {/* Live Hover Caption (automatically suppressed during active OSPE rounds) */}
      {!isOspeActive &&
        (hoveredItem && hoveredSys ? (
          <div className="anatolab-glass pointer-events-none flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs shadow-md">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: hoveredSys.color }}
            />
            <span className="font-semibold text-slate-900 dark:text-white">
              {hoveredItem.name}
            </span>
            <span className="hidden text-slate-400 sm:inline">·</span>
            <span className="hidden text-[11px] text-slate-500 sm:inline dark:text-slate-300">
              {hoveredSys.name}
            </span>
          </div>
        ) : hoveredMeshLabel ? (
          <div className="anatolab-glass pointer-events-none flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs shadow-md">
            <span className="h-2 w-2 rounded-full bg-[#4F86E8]" />
            <span className="font-semibold text-slate-900 dark:text-white">
              {hoveredMeshLabel}
            </span>
            <span className="hidden text-slate-400 sm:inline">·</span>
            <span className="hidden text-[11px] text-slate-500 sm:inline dark:text-slate-300">
              Click to inspect mesh
            </span>
          </div>
        ) : null)}

      {/* Real-Time MRI/CT Anatomical Cross-Section Slicer Panel */}
      {slicerOpen && (
        <div className="anatolab-glass pointer-events-auto w-full max-w-md rounded-2xl px-3.5 py-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <Scissors className="h-3.5 w-3.5 text-[#4F86E8]" />
              <span className="font-display text-[11px] font-bold tracking-wide text-slate-700 uppercase dark:text-slate-200">
                Cutaway Plane
              </span>
              {sliceLevelLabel && (
                <span className="rounded-md bg-[#4F86E8]/14 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#3B73D9] dark:text-blue-200">
                  {sliceLevelLabel}
                </span>
              )}
            </div>

            <div className="flex items-center gap-1 rounded-xl bg-slate-100/80 p-0.5 dark:bg-[#0B172B]/80">
              {SLICER_OPTIONS.map((opt) => {
                const active = slicerMode === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setSlicerMode(opt.id);
                      if (opt.id === 'off') setSlicerOpen(false);
                    }}
                    title={opt.label}
                    className={`rounded-lg px-2 py-1 text-[11px] font-semibold transition ${
                      active
                        ? 'bg-[#4F86E8] text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                    }`}
                  >
                    {opt.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {isSlicerActive && (
            <div className="mt-2.5 flex items-center gap-2.5">
              <input
                type="range"
                min={-100}
                max={100}
                step={1}
                value={Math.round(slicerPosition * 100)}
                aria-label="Cross-section slice position"
                onPointerDown={() => setSlicerDragging(true)}
                onPointerUp={() => setSlicerDragging(false)}
                onPointerCancel={() => setSlicerDragging(false)}
                onBlur={() => setSlicerDragging(false)}
                onChange={(e) => setSlicerPosition(Number(e.target.value) / 100)}
                className="anatolab-slider flex-1"
              />
              <button
                type="button"
                onClick={toggleSlicerFlipped}
                aria-pressed={slicerFlipped}
                className={`inline-flex shrink-0 items-center gap-1 rounded-xl border px-2.5 py-1.5 text-[11px] font-semibold transition ${
                  slicerFlipped
                    ? 'border-[#4F86E8] bg-[#4F86E8]/15 text-[#3B73D9] dark:text-blue-200'
                    : 'border-slate-200/90 bg-white/80 text-slate-700 hover:border-[#4F86E8]/40 dark:border-blue-300/15 dark:bg-[#0E1E38] dark:text-slate-200'
                }`}
                title="Reverse clipped half"
              >
                <FlipHorizontal2 className="h-3.5 w-3.5" />
                <span>Flip Side</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* Main Compact 3D Toolbar */}
      <div
        role="toolbar"
        aria-label="3D Viewport Controls"
        className="anatolab-glass pointer-events-auto flex items-center gap-1 rounded-2xl p-1.5 sm:gap-1.5"
      >
        <button
          type="button"
          onClick={resetView}
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-[#4F86E8] sm:px-3 dark:text-slate-200 dark:hover:bg-white/8 dark:hover:text-blue-300"
          title="Reset camera and clear slicer (Shortcut: R)"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Reset View</span>
          <span className="sm:hidden">Reset</span>
        </button>

        <span className="h-5 w-px bg-slate-200/80 dark:bg-blue-300/15" />

        <button
          type="button"
          onClick={toggleXray}
          aria-pressed={xrayMode}
          className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-semibold transition sm:px-3 ${
            xrayMode
              ? 'bg-[#4F86E8] text-white shadow-sm shadow-[#4F86E8]/30'
              : 'text-slate-700 hover:bg-slate-100 hover:text-[#4F86E8] dark:text-slate-200 dark:hover:bg-white/8 dark:hover:text-blue-300'
          }`}
          title="Toggle translucent X-Ray mode (Shortcut: X)"
        >
          <Scan className="h-3.5 w-3.5" />
          <span className="hidden md:inline">X-Ray Mode</span>
          <span className="md:hidden">X-Ray</span>
        </button>

        <button
          type="button"
          onClick={toggleIsolate}
          disabled={!canIsolate}
          aria-pressed={isIsolated}
          className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-semibold transition sm:px-3 ${
            isIsolated
              ? 'bg-[#4F86E8] text-white shadow-sm shadow-[#4F86E8]/30'
              : canIsolate
                ? 'text-slate-700 hover:bg-slate-100 hover:text-[#4F86E8] dark:text-slate-200 dark:hover:bg-white/8 dark:hover:text-blue-300'
                : 'cursor-not-allowed text-slate-400 opacity-50 dark:text-slate-500'
          }`}
          title={
            canIsolate
              ? 'Isolate selected structure (Esc to exit)'
              : isOspeActive
                ? 'Disabled during active OSPE round'
                : 'Select a structure first to isolate'
          }
        >
          <Crosshair className="h-3.5 w-3.5" />
          <span className="hidden md:inline">Isolate Selected</span>
          <span className="md:hidden">Isolate</span>
        </button>

        {!localModel && !isOspeActive && (
          <button
            type="button"
            onClick={togglePins}
            aria-pressed={showPins}
            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-semibold transition sm:px-3 ${
              showPins
                ? 'bg-[#4F86E8]/14 text-[#3B73D9] dark:bg-[#4F86E8]/25 dark:text-blue-200'
                : 'text-slate-700 hover:bg-slate-100 hover:text-[#4F86E8] dark:text-slate-200 dark:hover:bg-white/8 dark:hover:text-blue-300'
            }`}
            title="Toggle 3D anatomical pins (Shortcut: P)"
          >
            <MapPin className="h-3.5 w-3.5" />
            <span className="hidden md:inline">3D Pins</span>
            <span className="md:hidden">Pins</span>
          </button>
        )}

        <span className="h-5 w-px bg-slate-200/80 dark:bg-blue-300/15" />

        <button
          type="button"
          onClick={() => setSlicerOpen((prev) => !prev)}
          aria-pressed={isSlicerActive || slicerOpen}
          className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-semibold transition sm:px-3 ${
            isSlicerActive
              ? 'bg-[#4F86E8] text-white shadow-sm shadow-[#4F86E8]/30'
              : slicerOpen
                ? 'bg-[#4F86E8]/14 text-[#3B73D9] dark:bg-[#4F86E8]/25 dark:text-blue-200'
                : 'text-slate-700 hover:bg-slate-100 hover:text-[#4F86E8] dark:text-slate-200 dark:hover:bg-white/8 dark:hover:text-blue-300'
          }`}
          title="Real-time MRI/CT anatomical cross-section slicer"
        >
          <Scissors className="h-3.5 w-3.5" />
          <span className="hidden md:inline">Cutaway Plane</span>
          <span className="md:hidden">Slice</span>
        </button>
      </div>
    </div>
  );
}
