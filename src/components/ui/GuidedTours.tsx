import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  GraduationCap,
  Play,
  Route,
  Sparkles,
} from 'lucide-react';
import { ANATOMY_MAP } from '../../data/anatomyCatalog';
import {
  GUIDED_TOURS,
  type GuidedTour,
  type GuidedTourStop,
  type TourCategoryGroup,
} from '../../data/guidedTours';
import { normalizeAnatomyTerm } from '../../data/lectureNotes';
import { matchMeshToCatalog } from '../../data/meshMatcher';
import { useAnatoLabStore } from '../../store/useAnatoLabStore';

type CategoryFilter = 'all' | TourCategoryGroup;

const CATEGORY_TABS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'cns', label: 'CNS' },
  { id: 'thorax', label: 'Thorax' },
  { id: 'abdomen', label: 'Abdomen' },
  { id: 'msk', label: 'MSK' },
];

export function GuidedTours() {
  const activeTourId = useAnatoLabStore((s) => s.activeTourId);
  const activeTourStopIndex = useAnatoLabStore((s) => s.activeTourStopIndex);
  const brainManifest = useAnatoLabStore((s) => s.brainManifest);
  const discoveredSystemMeshes = useAnatoLabStore((s) => s.discoveredSystemMeshes);

  const setActiveTourState = useAnatoLabStore((s) => s.setActiveTourState);
  const applyTourSystems = useAnatoLabStore((s) => s.applyTourSystems);
  const resetDefaultLayers = useAnatoLabStore((s) => s.resetDefaultLayers);
  const resetNeuroSubLayers = useAnatoLabStore((s) => s.resetNeuroSubLayers);
  const selectBrainNode = useAnatoLabStore((s) => s.selectBrainNode);
  const selectSystemMesh = useAnatoLabStore((s) => s.selectSystemMesh);
  const selectStructure = useAnatoLabStore((s) => s.selectStructure);
  const flyCameraTo = useAnatoLabStore((s) => s.flyCameraTo);
  const setRightPanelTab = useAnatoLabStore((s) => s.setRightPanelTab);

  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');

  const activeTour = activeTourId
    ? GUIDED_TOURS.find((t) => t.id === activeTourId) ?? null
    : null;

  const filteredTours = useMemo(
    () =>
      categoryFilter === 'all'
        ? GUIDED_TOURS
        : GUIDED_TOURS.filter((t) => t.categoryGroup === categoryFilter),
    [categoryFilter]
  );

  const totalStops = useMemo(
    () => GUIDED_TOURS.reduce((sum, t) => sum + t.stops.length, 0),
    []
  );

  const focusStop = (stop: GuidedTourStop) => {
    // 1. Prefer matching the real 437-part Z-Anatomy brain mesh if brainQuery is specified
    if (stop.brainQuery && brainManifest.length > 0) {
      const q = stop.brainQuery.toLowerCase();
      const exactMatches = brainManifest.filter((n) => n.label.toLowerCase() === q);
      const match =
        exactMatches.find((n) => n.side === 'median') ??
        exactMatches.find((n) => n.side === 'left') ??
        exactMatches[0] ??
        brainManifest.find((n) => n.label.toLowerCase().includes(q));
      if (match) {
        selectBrainNode(match.id, {
          matchedCatalogId:
            stop.catalogId ??
            matchMeshToCatalog(match.label, 'nervous') ??
            matchMeshToCatalog(match.region, 'nervous'),
          requestMeshFocus: true,
        });
        return;
      }
    }

    // 2. Match discovered full-body Z-Anatomy GLB bone, muscle, or vessel mesh
    if (stop.systemMeshQuery) {
      const qNorm = normalizeAnatomyTerm(stop.systemMeshQuery);
      const allMeshes = Object.values(discoveredSystemMeshes).flat();
      const exactMatches = allMeshes.filter(
        (m) =>
          normalizeAnatomyTerm(m.baseName) === qNorm ||
          normalizeAnatomyTerm(m.label) === qNorm
      );
      const mesh =
        exactMatches.find((m) => m.side === 'median') ??
        exactMatches.find((m) => m.side === 'right') ??
        exactMatches.find((m) => m.side === 'left') ??
        exactMatches[0] ??
        allMeshes.find((m) => normalizeAnatomyTerm(m.baseName).includes(qNorm));
      if (mesh) {
        selectSystemMesh(mesh, { requestMeshFocus: true });
        return;
      }
    }

    // 3. Fall back cleanly to MBBS catalog structure
    if (stop.catalogId && ANATOMY_MAP[stop.catalogId]) {
      selectStructure(stop.catalogId);
      return;
    }

    // 4. Explicit camera coordinates fallback
    if (stop.cameraPosition && stop.cameraTarget) {
      flyCameraTo(stop.cameraPosition, stop.cameraTarget);
    }
  };

  const handleStartTour = (tour: GuidedTour) => {
    applyTourSystems(tour.systemsConfig, tour.neuroConfig);
    setActiveTourState(tour.id, 0);
    if (tour.stops[0]) {
      focusStop(tour.stops[0]);
    }
  };

  const handleGoToStop = (tour: GuidedTour, idx: number) => {
    const clamped = Math.max(0, Math.min(tour.stops.length - 1, idx));
    setActiveTourState(tour.id, clamped);
    focusStop(tour.stops[clamped]);
  };

  // ==================== TOUR CATALOG VIEW ====================
  if (!activeTour) {
    return (
      <div className="anatolab-scroll flex-1 space-y-3 overflow-y-auto p-4">
        <div className="rounded-xl border border-[#4F86E8]/22 bg-gradient-to-br from-[#4F86E8]/[0.1] to-transparent p-3.5 dark:from-[#4F86E8]/[0.18]">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#4F86E8] text-white">
                <Route className="h-3.5 w-3.5" />
              </div>
              <div>
                <div className="font-display text-xs font-bold text-slate-900 dark:text-white">
                  Guided MBBS 3D Tours
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-300">
                  Auto-dissecting anatomical walkthroughs
                </div>
              </div>
            </div>
            <span className="shrink-0 rounded-full bg-[#4F86E8]/14 px-2 py-0.5 font-mono text-[10px] font-bold text-[#3B73D9] dark:text-blue-200">
              {GUIDED_TOURS.length} tours · {totalStops} stops
            </span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            Launch a curated walkthrough to peel layers automatically, fly between key landmarks,
            and review high-yield clinical correlations step by step.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter tours by body region"
          className="flex items-center gap-1 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {CATEGORY_TABS.map((tab) => {
            const count =
              tab.id === 'all'
                ? GUIDED_TOURS.length
                : GUIDED_TOURS.filter((t) => t.categoryGroup === tab.id).length;
            const active = categoryFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategoryFilter(tab.id)}
                className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition ${
                  active
                    ? 'border-[#4F86E8] bg-[#4F86E8] text-white shadow-xs'
                    : 'border-slate-200/85 bg-white/75 text-slate-600 hover:border-[#4F86E8]/45 hover:text-[#4F86E8] dark:border-blue-300/15 dark:bg-[#0D1D37]/75 dark:text-slate-300'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`font-mono text-[9px] ${
                    active ? 'text-white/85' : 'text-slate-400 dark:text-slate-500'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="space-y-2.5">
          {filteredTours.map((tour) => (
            <div
              key={tour.id}
              className="rounded-2xl border border-slate-200/85 bg-white/80 p-3.5 transition hover:border-[#4F86E8]/45 dark:border-blue-300/15 dark:bg-[#0D1D37]/80"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="mb-1 flex items-center gap-1.5">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: tour.accentColor }}
                    />
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600 dark:bg-white/10 dark:text-slate-300">
                      {tour.badge}
                    </span>
                    <span className="font-mono text-[10px] text-slate-400">
                      {tour.stops.length} stops
                    </span>
                  </div>
                  <h3 className="font-display text-xs font-bold text-slate-900 dark:text-white">
                    {tour.title}
                  </h3>
                </div>
              </div>

              <p className="mt-1.5 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                {tour.description}
              </p>

              <button
                type="button"
                onClick={() => handleStartTour(tour)}
                className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#4F86E8] px-3 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-[#3B73D9]"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>Start 3D Tour</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ==================== ACTIVE TOUR STEPPER VIEW ====================
  const stop = activeTour.stops[activeTourStopIndex] ?? activeTour.stops[0];
  const isFirst = activeTourStopIndex === 0;
  const isLast = activeTourStopIndex >= activeTour.stops.length - 1;

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
      {/* Tour Header */}
      <div className="border-b border-slate-200/70 bg-slate-50/75 px-4 py-2.5 dark:border-blue-300/12 dark:bg-[#0B172B]/70">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setActiveTourState(null, 0)}
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 transition hover:text-[#4F86E8] dark:text-slate-400"
          >
            <ArrowLeft className="h-3 w-3" />
            All Tours
          </button>
          <span className="rounded-md bg-[#4F86E8]/14 px-2 py-0.5 font-mono text-[10px] font-bold text-[#3B73D9] dark:text-blue-200">
            Stop {activeTourStopIndex + 1} / {activeTour.stops.length}
          </span>
        </div>

        <h3 className="mt-1 font-display text-sm font-bold text-slate-900 dark:text-white">
          {activeTour.title}
        </h3>

        {/* Stepper Dots */}
        <div className="mt-2 flex items-center gap-1">
          {activeTour.stops.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => handleGoToStop(activeTour, idx)}
              aria-label={`Jump to stop ${idx + 1}: ${s.title}`}
              className={`h-1.5 flex-1 rounded-full transition ${
                idx === activeTourStopIndex
                  ? 'bg-[#4F86E8]'
                  : idx < activeTourStopIndex
                    ? 'bg-[#4F86E8]/45'
                    : 'bg-slate-200 dark:bg-white/15'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Stop Content */}
      <div className="anatolab-scroll flex-1 space-y-3.5 overflow-y-auto p-4">
        <div className="rounded-xl border border-slate-200/85 bg-white/85 p-3.5 dark:border-blue-300/15 dark:bg-[#0D1D37]/85">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h4 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                {stop.title}
              </h4>
              <p className="mt-0.5 text-[11px] font-medium text-[#4F86E8] dark:text-blue-300">
                {stop.subtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => focusStop(stop)}
              className="shrink-0 rounded-lg border border-slate-200/80 px-2 py-1 text-[10px] font-semibold text-slate-600 hover:border-[#4F86E8] hover:text-[#4F86E8] dark:border-blue-300/15 dark:text-slate-300"
              title="Re-focus camera on this landmark"
            >
              <Compass className="h-3.5 w-3.5" />
            </button>
          </div>

          <p className="mt-2.5 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
            {stop.narration}
          </p>
        </div>

        {/* High-Yield MBBS Pearl */}
        <div className="rounded-xl border border-[#4F86E8]/30 bg-gradient-to-br from-[#4F86E8]/[0.12] to-[#4F86E8]/[0.04] p-3.5 dark:from-[#4F86E8]/[0.2] dark:to-[#4F86E8]/[0.08]">
          <div className="mb-1 flex items-center gap-1.5 text-[10px] font-bold tracking-wide text-[#3B73D9] uppercase dark:text-blue-200">
            <GraduationCap className="h-3.5 w-3.5" />
            MBBS High-Yield Pearl
          </div>
          <p className="text-xs leading-relaxed font-medium text-slate-800 dark:text-blue-50">
            {stop.pearl}
          </p>
        </div>

        {/* Quick Jump Actions: Study Guide & AI Tutor */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setRightPanelTab('inspector')}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200/90 bg-white/85 px-2.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-[#4F86E8] hover:text-[#4F86E8] dark:border-blue-300/18 dark:bg-[#0D1D37]/80 dark:text-slate-200"
          >
            <BookOpen className="h-3.5 w-3.5 text-[#4F86E8]" />
            <span>Study Guide</span>
          </button>

          <button
            type="button"
            onClick={() => setRightPanelTab('tutor')}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-[#4F86E8]/30 bg-white/85 px-2.5 py-2 text-xs font-semibold text-[#3B73D9] transition hover:bg-[#4F86E8]/10 dark:bg-[#0D1D37]/80 dark:text-blue-200"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Ask AI Tutor</span>
          </button>
        </div>

        {/* Stop List */}
        <div className="space-y-1 pt-1">
          <div className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
            Tour Itinerary
          </div>
          {activeTour.stops.map((s, idx) => {
            const active = idx === activeTourStopIndex;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => handleGoToStop(activeTour, idx)}
                className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-[11px] transition ${
                  active
                    ? 'bg-[#4F86E8]/14 font-bold text-[#3B73D9] dark:bg-[#4F86E8]/22 dark:text-blue-200'
                    : 'text-slate-600 hover:bg-slate-100/70 dark:text-slate-300 dark:hover:bg-white/5'
                }`}
              >
                <span className="font-mono text-[10px] opacity-70">{idx + 1}.</span>
                <span className="truncate">{s.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Prev / Next Footer Controls */}
      <div className="grid grid-cols-2 gap-2 border-t border-slate-200/70 bg-white/60 p-3 dark:border-blue-300/12 dark:bg-[#0A1629]/75">
        <button
          type="button"
          disabled={isFirst}
          onClick={() => handleGoToStop(activeTour, activeTourStopIndex - 1)}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200/90 bg-white/85 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-[#4F86E8] hover:text-[#4F86E8] disabled:cursor-not-allowed disabled:opacity-45 dark:border-blue-300/15 dark:bg-[#0D1D37] dark:text-slate-200"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Previous</span>
        </button>

        {isLast ? (
          <button
            type="button"
            onClick={() => {
              setActiveTourState(null, 0);
              resetNeuroSubLayers();
              resetDefaultLayers();
            }}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-emerald-700"
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>Finish &amp; Restore</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => handleGoToStop(activeTour, activeTourStopIndex + 1)}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#4F86E8] px-3 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-[#3B73D9]"
          >
            <span>Next Stop</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
