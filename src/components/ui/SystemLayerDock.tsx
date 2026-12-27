import {
  Camera,
  ChevronLeft,
  Eye,
  EyeOff,
  Layers,
  Sparkles,
  User,
} from 'lucide-react';
import {
  BODY_SYSTEMS,
  CAMERA_PRESET_LIST,
} from '../../data/systemsRegistry';
import { useAnatoLabStore } from '../../store/useAnatoLabStore';

export function SystemLayerDock() {
  const activeSystems = useAnatoLabStore((s) => s.activeSystems);
  const showMannequin = useAnatoLabStore((s) => s.showMannequin);
  const mannequinOpacity = useAnatoLabStore((s) => s.mannequinOpacity);
  const viewPreset = useAnatoLabStore((s) => s.viewPreset);
  const leftDockOpen = useAnatoLabStore((s) => s.leftDockOpen);

  const toggleSystem = useAnatoLabStore((s) => s.toggleSystem);
  const setSystemOpacity = useAnatoLabStore((s) => s.setSystemOpacity);
  const toggleMannequin = useAnatoLabStore((s) => s.toggleMannequin);
  const setMannequinOpacity = useAnatoLabStore((s) => s.setMannequinOpacity);
  const showAllSystems = useAnatoLabStore((s) => s.showAllSystems);
  const focusCnsPreset = useAnatoLabStore((s) => s.focusCnsPreset);
  const setViewPreset = useAnatoLabStore((s) => s.setViewPreset);
  const setLeftDockOpen = useAnatoLabStore((s) => s.setLeftDockOpen);

  const visibleCount = BODY_SYSTEMS.filter((s) => activeSystems[s.id]?.visible).length;

  if (!leftDockOpen) {
    return (
      <div className="pointer-events-none fixed top-[108px] left-3 z-20 sm:top-[82px] sm:left-4">
        <button
          type="button"
          onClick={() => setLeftDockOpen(true)}
          className="anatolab-glass pointer-events-auto inline-flex items-center gap-2 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-[#4F86E8]/40 hover:text-[#4F86E8] dark:text-slate-100"
          aria-label="Open System Layers Dock"
        >
          <Layers className="h-4 w-4 text-[#4F86E8]" />
          <span>Systems</span>
          <span className="rounded-md bg-[#4F86E8]/15 px-1.5 py-0.5 text-[10px] font-bold text-[#4F86E8]">
            {visibleCount}/{BODY_SYSTEMS.length}
          </span>
        </button>
      </div>
    );
  }

  return (
    <aside
      aria-label="Body Systems & Camera Presets"
      className="pointer-events-none fixed top-[108px] bottom-20 left-3 z-20 flex w-[276px] flex-col sm:top-[76px] sm:left-4 sm:w-[292px]"
    >
      <div className="anatolab-glass pointer-events-auto flex max-h-full flex-col overflow-hidden rounded-2xl">
        {/* Dock Header */}
        <div className="flex items-center justify-between border-b border-slate-200/70 px-3.5 py-2.5 dark:border-blue-300/12">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-[#4F86E8]" />
            <h2 className="font-display text-xs font-bold tracking-wide text-slate-800 uppercase dark:text-slate-100">
              System Layers
            </h2>
            <span className="rounded-md bg-[#4F86E8]/12 px-1.5 py-0.5 text-[10px] font-bold text-[#4F86E8]">
              {visibleCount}/7
            </span>
          </div>
          <button
            type="button"
            onClick={() => setLeftDockOpen(false)}
            className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-white/8 dark:hover:text-slate-200"
            aria-label="Collapse System Layers Dock"
            title="Collapse Dock"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="anatolab-scroll flex-1 space-y-3 overflow-y-auto p-3">
          {/* Quick Presets Row */}
          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={focusCnsPreset}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-amber-500/25 bg-amber-500/10 px-2.5 py-1.5 text-[11px] font-semibold text-amber-700 transition hover:bg-amber-500/18 dark:text-amber-300"
            >
              <Sparkles className="h-3.5 w-3.5" />
              CNS Focus
            </button>
            <button
              type="button"
              onClick={showAllSystems}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#4F86E8]/25 bg-[#4F86E8]/10 px-2.5 py-1.5 text-[11px] font-semibold text-[#3B73D9] transition hover:bg-[#4F86E8]/18 dark:text-blue-300"
            >
              <Eye className="h-3.5 w-3.5" />
              All Systems
            </button>
          </div>

          {/* 7 Body Systems with 0%–100% Virtual Dissection Opacity Sliders */}
          <div className="space-y-1.5">
            {BODY_SYSTEMS.map((sys) => {
              const layer = activeSystems[sys.id];
              const isVisible = layer.visible;
              const pct = Math.round(layer.opacity * 100);

              return (
                <div
                  key={sys.id}
                  className={`rounded-xl border px-2.5 py-2 transition ${
                    isVisible
                      ? 'border-slate-200/90 bg-white/75 dark:border-blue-300/18 dark:bg-[#132645]/75'
                      : 'border-transparent bg-slate-100/50 opacity-75 hover:opacity-100 dark:bg-white/[0.03]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => toggleSystem(sys.id)}
                      className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
                    >
                      <span
                        className="h-3 w-3 shrink-0 rounded-full ring-2 ring-white/80 dark:ring-slate-900"
                        style={{
                          backgroundColor: sys.color,
                          opacity: isVisible ? Math.max(0.25, layer.opacity) : 0.35,
                        }}
                      />
                      <span className="truncate text-xs font-semibold text-slate-800 dark:text-slate-100">
                        {sys.name}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleSystem(sys.id)}
                      aria-label={`${isVisible ? 'Hide' : 'Show'} ${sys.name}`}
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition ${
                        isVisible
                          ? 'bg-[#4F86E8]/12 text-[#4F86E8] hover:bg-[#4F86E8]/20'
                          : 'text-slate-400 hover:bg-slate-200/70 hover:text-slate-600 dark:hover:bg-white/8 dark:hover:text-slate-200'
                      }`}
                    >
                      {isVisible ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                    </button>
                  </div>

                  {isVisible && (
                    <div className="mt-2 flex items-center gap-2 pl-5">
                      <input
                        type="range"
                        min={0}
                        max={100}
                        step={5}
                        value={pct}
                        aria-label={`${sys.name} opacity (${pct}%)`}
                        onChange={(e) => setSystemOpacity(sys.id, Number(e.target.value) / 100)}
                        className="anatolab-slider flex-1"
                      />
                      <span className="w-8 text-right font-mono text-[10px] font-medium text-slate-500 dark:text-slate-400">
                        {pct}%
                      </span>
                    </div>
                  )}
                </div>
              );
            })}

            {/* Outer Body Silhouette Toggle + 0%–100% Opacity Slider */}
            <div className="rounded-xl border border-dashed border-slate-200/90 px-2.5 py-2 dark:border-blue-300/15">
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={toggleMannequin}
                  className="flex items-center gap-2 text-left text-xs font-medium text-slate-600 dark:text-slate-300"
                >
                  <User className="h-3.5 w-3.5 text-[#4F86E8]" />
                  <span>Body Silhouette</span>
                </button>
                <button
                  type="button"
                  onClick={toggleMannequin}
                  aria-label={`${showMannequin ? 'Hide' : 'Show'} body silhouette`}
                  className={`flex h-7 w-7 items-center justify-center rounded-lg transition ${
                    showMannequin
                      ? 'bg-[#4F86E8]/12 text-[#4F86E8]'
                      : 'text-slate-400 hover:bg-slate-200/60 dark:hover:bg-white/8'
                  }`}
                >
                  {showMannequin ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                </button>
              </div>

              {showMannequin && (
                <div className="mt-2 flex items-center gap-2 pl-5">
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    value={Math.round(mannequinOpacity * 100)}
                    aria-label={`Body silhouette opacity (${Math.round(mannequinOpacity * 100)}%)`}
                    onChange={(e) => setMannequinOpacity(Number(e.target.value) / 100)}
                    className="anatolab-slider flex-1"
                  />
                  <span className="w-8 text-right font-mono text-[10px] font-medium text-slate-500 dark:text-slate-400">
                    {Math.round(mannequinOpacity * 100)}%
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Camera Region Presets */}
          <div className="border-t border-slate-200/70 pt-3 dark:border-blue-300/12">
            <div className="mb-2 flex items-center gap-1.5 text-[11px] font-bold tracking-wide text-slate-500 uppercase dark:text-slate-400">
              <Camera className="h-3.5 w-3.5 text-[#4F86E8]" />
              <span>Camera Regions</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {CAMERA_PRESET_LIST.map((preset) => {
                const active = viewPreset === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setViewPreset(preset.id)}
                    className={`rounded-xl px-2.5 py-2 text-xs font-semibold transition ${
                      active
                        ? 'bg-[#4F86E8] text-white shadow-sm shadow-[#4F86E8]/30'
                        : 'border border-slate-200/80 bg-white/70 text-slate-700 hover:border-[#4F86E8]/40 hover:text-[#4F86E8] dark:border-blue-300/15 dark:bg-[#0D1C35]/70 dark:text-slate-200 dark:hover:border-[#4F86E8]/50'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
