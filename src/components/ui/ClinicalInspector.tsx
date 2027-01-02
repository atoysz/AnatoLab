import { useEffect, useState } from 'react';
import {
  Activity,
  AlertCircle,
  BookOpen,
  Box,
  Check,
  ChevronRight,
  Crosshair,
  Droplets,
  EyeOff,
  GraduationCap,
  Layers,
  Link2,
  MapPin,
  Route,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import { ANATOMY_MAP } from '../../data/anatomyCatalog';
import { formatSideLabel, formatTa2Path } from '../../data/brainManifest';
import { BODY_SYSTEM_MAP } from '../../data/systemsRegistry';
import { useAnatoLabStore } from '../../store/useAnatoLabStore';
import { AnatomyTutor } from './AnatomyTutor';
import { GuidedTours } from './GuidedTours';

type InspectorTab = 'all' | 'overview' | 'supply' | 'lesions' | 'pearl';

export function ClinicalInspector() {
  const selectedId = useAnatoLabStore((s) => s.selectedId);
  const selectedBrainNodeId = useAnatoLabStore((s) => s.selectedBrainNodeId);
  const selectedSystemMesh = useAnatoLabStore((s) => s.selectedSystemMesh);
  const brainManifest = useAnatoLabStore((s) => s.brainManifest);
  const isolatedId = useAnatoLabStore((s) => s.isolatedId);
  const unmappedSelection = useAnatoLabStore((s) => s.unmappedSelection);
  const localModel = useAnatoLabStore((s) => s.localModel);
  const leftDockOpen = useAnatoLabStore((s) => s.leftDockOpen);
  const rightInspectorOpen = useAnatoLabStore((s) => s.rightInspectorOpen);
  const rightPanelTab = useAnatoLabStore((s) => s.rightPanelTab);

  const selectStructure = useAnatoLabStore((s) => s.selectStructure);
  const toggleIsolate = useAnatoLabStore((s) => s.toggleIsolate);
  const toggleLocalMeshVisibility = useAnatoLabStore((s) => s.toggleLocalMeshVisibility);
  const setRightInspectorOpen = useAnatoLabStore((s) => s.setRightInspectorOpen);
  const setRightPanelTab = useAnatoLabStore((s) => s.setRightPanelTab);

  const [activeTab, setActiveTab] = useState<InspectorTab>('overview');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const structure = selectedId ? ANATOMY_MAP[selectedId] : null;
  const selectedBrainNode =
    selectedBrainNodeId !== null
      ? brainManifest.find((n) => n.id === selectedBrainNodeId) ?? null
      : null;
  const brainTa2Path = selectedBrainNode ? formatTa2Path(selectedBrainNode.ta2) : [];
  const sys = structure ? BODY_SYSTEM_MAP[structure.system] : null;
  const isIsolated = Boolean(selectedId && isolatedId === selectedId);
  const isCopied = Boolean(structure && copiedId === structure.id);

  useEffect(() => {
    setCopiedId(null);
  }, [selectedId]);

  const handleCopyDeepLink = async () => {
    if (!structure || typeof window === 'undefined') return;
    const url = `${window.location.origin}${window.location.pathname}?structure=${encodeURIComponent(structure.id)}`;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        const input = document.createElement('input');
        input.value = url;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      setCopiedId(structure.id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === structure.id ? null : prev));
      }, 2200);
    } catch {
      // Clipboard blocked in restricted iframe/context
    }
  };

  // Collapsed top-right launcher buttons (Inspector + 3D Tour + AI Tutor)
  // Hide on < lg when leftDockOpen is true so pills never overlap the System Layers dock header on phones
  if (!rightInspectorOpen) {
    return (
      <div
        className={`pointer-events-none fixed top-[112px] right-2.5 z-20 items-center gap-1 sm:top-[76px] sm:right-4 sm:gap-1.5 ${
          leftDockOpen ? 'hidden lg:flex' : 'flex'
        }`}
      >
        <button
          type="button"
          onClick={() => setRightPanelTab('inspector')}
          className="anatolab-glass pointer-events-auto relative before:absolute before:-inset-y-1.5 before:inset-x-0 before:content-[''] inline-flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-[11px] font-semibold text-slate-700 transition hover:border-[#4F86E8]/40 hover:text-[#4F86E8] sm:gap-2 sm:px-3 sm:py-2.5 sm:text-xs dark:text-slate-100"
          aria-label="Open Clinical Inspector"
        >
          <BookOpen className="h-3.5 w-3.5 text-[#4F86E8] sm:h-4 sm:w-4" />
          <span className="max-w-[78px] truncate sm:max-w-[125px]">
            {selectedBrainNode
              ? selectedBrainNode.label
              : selectedSystemMesh
                ? selectedSystemMesh.label
                : structure
                  ? structure.name
                  : unmappedSelection
                    ? unmappedSelection.displayName
                    : 'Inspector'}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setRightPanelTab('tour')}
          className="anatolab-glass pointer-events-auto relative before:absolute before:-inset-y-1.5 before:inset-x-0 before:content-[''] inline-flex items-center gap-1 rounded-xl px-2.5 py-2 text-[11px] font-semibold text-slate-700 transition hover:border-[#4F86E8]/40 hover:text-[#4F86E8] sm:gap-1.5 sm:px-3 sm:py-2.5 sm:text-xs dark:text-slate-100"
          aria-label="Open Guided 3D Tours"
        >
          <Route className="h-3.5 w-3.5 text-[#4F86E8] sm:h-4 sm:w-4" />
          <span className="hidden sm:inline">3D Tour</span>
          <span className="sm:hidden">Tour</span>
        </button>

        <button
          type="button"
          onClick={() => setRightPanelTab('tutor')}
          className="anatolab-glass pointer-events-auto relative before:absolute before:-inset-y-1.5 before:inset-x-0 before:content-[''] inline-flex items-center gap-1 rounded-xl border-[#4F86E8]/35 px-2.5 py-2 text-[11px] font-semibold text-[#3B73D9] transition hover:bg-[#4F86E8] hover:text-white sm:gap-1.5 sm:px-3 sm:py-2.5 sm:text-xs dark:text-blue-200 dark:hover:bg-[#4F86E8] dark:hover:text-white"
          aria-label="Open AI Anatomy Tutor"
        >
          <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          <span className="hidden sm:inline">AI Tutor</span>
          <span className="sm:hidden">AI</span>
        </button>
      </div>
    );
  }

  const relatedStructures = structure
    ? structure.relatedIds
        .map((id) => ANATOMY_MAP[id])
        .filter((item): item is NonNullable<typeof item> => Boolean(item))
    : [];

  const showOverview = activeTab === 'all' || activeTab === 'overview';
  const showSupply = activeTab === 'all' || activeTab === 'supply';
  const showLesions = activeTab === 'all' || activeTab === 'lesions';
  const showPearl = activeTab === 'all' || activeTab === 'pearl';

  const focusedShortName = selectedBrainNode
    ? `${selectedBrainNode.label} (${formatSideLabel(selectedBrainNode.side)})`
    : selectedSystemMesh
      ? selectedSystemMesh.label
      : structure
        ? structure.name.replace(/\s*\(.*?\)\s*/g, '').trim()
        : unmappedSelection
          ? unmappedSelection.displayName
          : null;

  return (
    <aside
      aria-label="Clinical Inspector and AI Anatomy Tutor"
      className="pointer-events-none fixed inset-x-3 bottom-20 z-25 flex max-h-[54vh] flex-col lg:inset-x-auto lg:top-[76px] lg:right-4 lg:bottom-20 lg:max-h-none lg:w-[378px] xl:w-[404px]"
    >
      <div className="anatolab-glass pointer-events-auto flex max-h-full flex-1 flex-col overflow-hidden rounded-2xl">
        {/* Mobile bottom-sheet pull handle */}
        <div className="flex justify-center pt-2 lg:hidden">
          <span className="h-1 w-10 rounded-full bg-slate-300 dark:bg-slate-600" />
        </div>

        {/* Top Panel Switcher (Clinical Inspector | AI Tutor) + Focused Badge */}
        <div className="space-y-2 border-b border-slate-200/70 px-3.5 py-2.5 dark:border-blue-300/12">
          <div className="flex items-center justify-between gap-2">
            <div
              role="tablist"
              aria-label="Right Panel Mode"
              className="grid flex-1 grid-cols-3 gap-1 rounded-xl bg-slate-100/85 p-1 dark:bg-[#0B172B]/85"
            >
              <button
                type="button"
                role="tab"
                aria-selected={rightPanelTab === 'inspector'}
                onClick={() => setRightPanelTab('inspector')}
                className={`inline-flex items-center justify-center gap-1 rounded-lg px-2 py-1.5 text-[11px] font-semibold transition ${
                  rightPanelTab === 'inspector'
                    ? 'bg-white text-[#4F86E8] shadow-xs dark:bg-[#4F86E8] dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>Inspector</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={rightPanelTab === 'tour'}
                onClick={() => setRightPanelTab('tour')}
                className={`inline-flex items-center justify-center gap-1 rounded-lg px-2 py-1.5 text-[11px] font-semibold transition ${
                  rightPanelTab === 'tour'
                    ? 'bg-white text-[#4F86E8] shadow-xs dark:bg-[#4F86E8] dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                <Route className="h-3.5 w-3.5" />
                <span>3D Tour</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={rightPanelTab === 'tutor'}
                onClick={() => setRightPanelTab('tutor')}
                className={`inline-flex items-center justify-center gap-1 rounded-lg px-2 py-1.5 text-[11px] font-semibold transition ${
                  rightPanelTab === 'tutor'
                    ? 'bg-white text-[#4F86E8] shadow-xs dark:bg-[#4F86E8] dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>AI Tutor</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setRightInspectorOpen(false)}
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-white/8 dark:hover:text-slate-200"
              aria-label="Collapse Right Panel"
            >
              <ChevronRight className="hidden h-4 w-4 lg:block" />
              <X className="h-4 w-4 lg:hidden" />
            </button>
          </div>

          {/* Currently Focused 3D Structure Badge */}
          <div className="flex items-center justify-between gap-2">
            <div className="inline-flex min-w-0 items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/75 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700 dark:border-blue-300/18 dark:bg-[#0D1D37]/80 dark:text-slate-200">
              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{
                  backgroundColor: sys ? sys.color : focusedShortName ? '#4F86E8' : '#94A3B8',
                }}
              />
              <span className="truncate">
                {focusedShortName ? `Focused: ${focusedShortName}` : 'Focused: None selected'}
              </span>
            </div>

            {(structure || selectedBrainNode) && rightPanelTab === 'inspector' && (
              <button
                type="button"
                onClick={() => setRightPanelTab('tutor')}
                className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold text-[#4F86E8] transition hover:underline dark:text-blue-300"
              >
                <Sparkles className="h-3 w-3" />
                <span>Ask AI</span>
              </button>
            )}
          </div>
        </div>

        {/* PANEL TAB C: AI Tutor | PANEL TAB B: Guided 3D Tours | PANEL TAB A: Clinical Inspector */}
        {rightPanelTab === 'tutor' ? (
          <AnatomyTutor />
        ) : rightPanelTab === 'tour' ? (
          <GuidedTours />
        ) : (
          /* PANEL TAB A: Clinical Inspector */
          <>
            {/* Full-Body Z-Anatomy System Mesh Header (e.g. Right Humerus, Left Biceps Brachii) */}
            {selectedSystemMesh && (
              <div className="space-y-1.5 border-b border-slate-200/70 bg-[#4F86E8]/[0.04] px-4 py-3 dark:border-blue-300/12 dark:bg-[#112444]/60">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-700 dark:bg-white/10 dark:text-slate-200">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: BODY_SYSTEM_MAP[selectedSystemMesh.systemId].color }}
                    />
                    {BODY_SYSTEM_MAP[selectedSystemMesh.systemId].name}
                  </span>
                  <span className="rounded-full bg-[#4F86E8]/14 px-2 py-0.5 text-[10px] font-bold text-[#3B73D9] dark:text-blue-200">
                    Z-Anatomy Mesh
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display truncate text-base font-bold text-slate-900 dark:text-white">
                    {selectedSystemMesh.label}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setRightPanelTab('tutor')}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#4F86E8] px-2.5 py-1 text-[11px] font-semibold text-white transition hover:bg-[#3B73D9]"
                  >
                    <Sparkles className="h-3 w-3" />
                    Ask AI
                  </button>
                </div>
              </div>
            )}

            {/* Z-Anatomy TA2 Brain Mesh Header Card (when any of the 437 brain meshes is clicked/searched) */}
            {selectedBrainNode && (
              <div className="space-y-2 border-b border-slate-200/70 bg-[#4F86E8]/[0.04] px-4 py-3 dark:border-blue-300/12 dark:bg-[#112444]/60">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-bold text-amber-800 dark:text-amber-200">
                    Z-Anatomy TA2
                  </span>
                  <span className="rounded-full bg-[#4F86E8]/15 px-2 py-0.5 text-[10px] font-bold text-[#3B73D9] dark:text-blue-200">
                    {formatSideLabel(selectedBrainNode.side)}
                  </span>
                  <span className="rounded-full bg-slate-200/80 px-2 py-0.5 text-[10px] font-semibold text-slate-600 dark:bg-white/10 dark:text-slate-300">
                    {selectedBrainNode.region}
                  </span>
                </div>

                <div>
                  <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    {selectedBrainNode.label}
                  </h2>
                  {brainTa2Path.length > 0 && (
                    <p className="mt-1 text-[10px] leading-relaxed text-slate-500 dark:text-slate-400">
                      {brainTa2Path.join(' › ')}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between gap-2 pt-0.5">
                  <span className="text-[10px] text-slate-400 dark:text-slate-500">
                    Source: {selectedBrainNode.source}
                  </span>
                  <button
                    type="button"
                    onClick={() => setRightPanelTab('tutor')}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#4F86E8] px-2.5 py-1 text-[11px] font-semibold text-white transition hover:bg-[#3B73D9]"
                  >
                    <Sparkles className="h-3 w-3" />
                    Ask AI Tutor
                  </button>
                </div>
              </div>
            )}

            {/* Structure Title + Actions + Section Tabs */}
            {structure && sys ? (
              <div className="space-y-2.5 border-b border-slate-200/70 px-4 py-3 dark:border-blue-300/12">
                <div>
                  <div className="mb-1 flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-700 dark:bg-white/10 dark:text-slate-200">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: sys.color }}
                      />
                      {sys.name}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#4F86E8]/12 px-2 py-0.5 text-[10px] font-semibold text-[#3B73D9] dark:text-blue-300">
                      <MapPin className="h-2.5 w-2.5" />
                      {structure.region}
                    </span>
                  </div>
                  <h2 className="font-display truncate text-base font-bold text-slate-900 dark:text-white">
                    {structure.name}
                  </h2>
                  <p className="truncate text-xs italic text-slate-500 dark:text-slate-400">
                    {structure.latinName}
                  </p>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={toggleIsolate}
                    className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl px-2.5 py-1.5 text-[11px] font-semibold transition ${
                      isIsolated
                        ? 'bg-[#4F86E8] text-white shadow-sm shadow-[#4F86E8]/30'
                        : 'border border-slate-200/90 bg-white/80 text-slate-700 hover:border-[#4F86E8]/40 hover:text-[#4F86E8] dark:border-blue-300/15 dark:bg-[#0E1E38] dark:text-slate-200'
                    }`}
                  >
                    <Crosshair className="h-3.5 w-3.5" />
                    <span>{isIsolated ? 'Isolated' : 'Isolate'}</span>
                  </button>

                  {!localModel && (
                    <button
                      type="button"
                      onClick={() => selectStructure(structure.id)}
                      className="inline-flex items-center justify-center rounded-xl border border-slate-200/90 bg-white/80 px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 transition hover:border-[#4F86E8]/40 hover:text-[#4F86E8] dark:border-blue-300/15 dark:bg-[#0E1E38] dark:text-slate-200"
                      title="Re-center 3D camera on this structure"
                    >
                      Focus
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleCopyDeepLink}
                    className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-[11px] font-semibold transition ${
                      isCopied
                        ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                        : 'border-slate-200/90 bg-white/80 text-slate-700 hover:border-[#4F86E8]/40 hover:text-[#4F86E8] dark:border-blue-300/15 dark:bg-[#0E1E38] dark:text-slate-200'
                    }`}
                    title="Copy direct ?structure= link for MedChamp V2 flashcards"
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Link2 className="h-3.5 w-3.5" />
                        <span>Copy Deep Link</span>
                      </>
                    )}
                  </button>
                </div>

                <div
                  role="tablist"
                  aria-label="Clinical inspector sections"
                  className="grid grid-cols-5 gap-1 rounded-xl bg-slate-100/80 p-1 dark:bg-[#0B172B]/80"
                >
                  {(
                    [
                      { id: 'overview', label: 'Overview' },
                      { id: 'supply', label: 'Supply' },
                      {
                        id: 'lesions',
                        label: 'Lesions',
                        badge: structure.clinicalLesions.length,
                      },
                      { id: 'pearl', label: 'Pearl' },
                      { id: 'all', label: 'All' },
                    ] as const
                  ).map((tab) => {
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center justify-center gap-1 rounded-lg px-1.5 py-1.5 text-[11px] font-semibold transition ${
                          active
                            ? 'bg-white text-[#4F86E8] shadow-xs dark:bg-[#4F86E8] dark:text-white'
                            : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                        }`}
                      >
                        <span>{tab.label}</span>
                        {'badge' in tab && tab.badge > 0 && (
                          <span
                            className={`rounded-full px-1 text-[9px] font-bold ${
                              active
                                ? 'bg-[#4F86E8]/15 text-[#4F86E8] dark:bg-white/20 dark:text-white'
                                : 'bg-red-500/15 text-red-600 dark:text-red-300'
                            }`}
                          >
                            {tab.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : unmappedSelection ? (
              <div className="border-b border-slate-200/70 px-4 py-3 dark:border-blue-300/12">
                <div className="mb-1 flex flex-wrap items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#4F86E8]/14 px-2 py-0.5 text-[10px] font-bold text-[#3B73D9] dark:text-blue-200">
                    <Box className="h-2.5 w-2.5" />
                    {unmappedSelection.source === 'local-glb'
                      ? 'Local .glb Sub-Mesh'
                      : 'Custom System .glb Mesh'}
                  </span>
                </div>
                <h2 className="font-display truncate text-base font-bold text-slate-900 dark:text-white">
                  {unmappedSelection.displayName}
                </h2>
                <p className="truncate font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  {unmappedSelection.rawName}
                </p>
              </div>
            ) : null}

            {/* Scrollable Clinical Body */}
            <div className="anatolab-scroll flex-1 overflow-y-auto p-4">
              {structure ? (
                <div className="space-y-4">
                  {showOverview && (
                    <section className="space-y-3">
                      <div className="rounded-xl border border-slate-200/80 bg-white/70 p-3 dark:border-blue-300/12 dark:bg-[#0C1A31]/70">
                        <div className="mb-1 text-[11px] font-bold tracking-wide text-slate-700 uppercase dark:text-slate-200">
                          Overview
                        </div>
                        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                          {structure.summary}
                        </p>
                      </div>

                      <div className="rounded-xl border border-slate-200/80 bg-slate-50/75 p-3 dark:border-blue-300/12 dark:bg-[#0C1A31]/70">
                        <div className="mb-1 flex items-center gap-1.5 text-[11px] font-bold tracking-wide text-slate-700 uppercase dark:text-slate-200">
                          <Activity className="h-3.5 w-3.5 text-[#4F86E8]" />
                          Physiological Function
                        </div>
                        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                          {structure.function}
                        </p>
                      </div>

                      <div>
                        <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold tracking-wide text-slate-700 uppercase dark:text-slate-200">
                          <Layers className="h-3.5 w-3.5 text-[#4F86E8]" />
                          Key Anatomical Relations
                        </div>
                        <ul className="space-y-1.5">
                          {structure.keyRelations.map((rel, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2 rounded-lg bg-slate-100/75 px-2.5 py-2 text-xs leading-relaxed text-slate-700 dark:bg-white/[0.04] dark:text-slate-300"
                            >
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4F86E8]" />
                              <span>{rel}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </section>
                  )}

                  {showSupply && (
                    <section className="space-y-2.5">
                      <div className="rounded-xl border border-rose-500/20 bg-rose-500/[0.06] p-3.5 dark:bg-rose-500/[0.08]">
                        <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold tracking-wide text-rose-700 uppercase dark:text-rose-300">
                          <Droplets className="h-3.5 w-3.5" />
                          Blood Supply
                        </div>
                        <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                          {structure.bloodSupply}
                        </p>
                      </div>

                      <div className="rounded-xl border border-amber-500/22 bg-amber-500/[0.06] p-3.5 dark:bg-amber-500/[0.08]">
                        <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold tracking-wide text-amber-700 uppercase dark:text-amber-300">
                          <Zap className="h-3.5 w-3.5" />
                          Innervation
                        </div>
                        <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                          {structure.innervation}
                        </p>
                      </div>
                    </section>
                  )}

                  {showLesions && (
                    <section>
                      <div className="mb-2 flex items-center gap-1.5 text-[11px] font-bold tracking-wide text-red-700 uppercase dark:text-red-300">
                        <AlertCircle className="h-3.5 w-3.5" />
                        Clinical Lesions & Syndromes
                      </div>
                      <div className="space-y-2.5">
                        {structure.clinicalLesions.map((lesion, idx) => (
                          <div
                            key={idx}
                            className="rounded-xl border-l-4 border-red-500 bg-red-500/[0.06] p-3 ring-1 ring-red-500/15 dark:bg-red-500/[0.1] dark:ring-red-400/20"
                          >
                            <div className="text-xs font-bold text-slate-900 dark:text-white">
                              {lesion.title}
                            </div>
                            <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                              {lesion.presentation}
                            </p>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}

                  {showPearl && (
                    <section>
                      <div className="mb-2 flex items-center gap-1.5 text-[11px] font-bold tracking-wide text-[#3B73D9] uppercase dark:text-blue-300">
                        <GraduationCap className="h-3.5 w-3.5" />
                        MBBS High-Yield Exam Pearl
                      </div>
                      <div className="rounded-xl border border-[#4F86E8]/30 bg-gradient-to-br from-[#4F86E8]/[0.12] to-[#4F86E8]/[0.04] p-3.5 dark:from-[#4F86E8]/[0.2] dark:to-[#4F86E8]/[0.08]">
                        <div className="flex items-start gap-2.5">
                          <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#4F86E8] text-white shadow-xs">
                            <Sparkles className="h-3.5 w-3.5" />
                          </div>
                          <p className="text-xs leading-relaxed font-medium text-slate-800 dark:text-blue-50">
                            {structure.examPearl}
                          </p>
                        </div>
                      </div>
                    </section>
                  )}

                  {relatedStructures.length > 0 && !localModel && (
                    <section className="border-t border-slate-200/70 pt-3 dark:border-blue-300/12">
                      <div className="mb-2 text-[10px] font-bold tracking-wider text-slate-400 uppercase dark:text-slate-400">
                        Related Structures — Click to Fly Camera
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {relatedStructures.map((rel) => {
                          const relSys = BODY_SYSTEM_MAP[rel.system];
                          return (
                            <button
                              key={rel.id}
                              type="button"
                              onClick={() => selectStructure(rel.id)}
                              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/80 px-2.5 py-1 text-[11px] font-semibold text-slate-700 transition hover:border-[#4F86E8] hover:bg-[#4F86E8]/10 hover:text-[#3B73D9] dark:border-blue-300/18 dark:bg-[#0E1E38] dark:text-slate-200 dark:hover:border-[#4F86E8] dark:hover:text-blue-200"
                            >
                              <span
                                className="h-2 w-2 rounded-full"
                                style={{ backgroundColor: relSys.color }}
                              />
                              <span>{rel.name}</span>
                            </button>
                          );
                        })}
                      </div>
                    </section>
                  )}
                </div>
              ) : selectedBrainNode ? (
                <div className="space-y-3 py-1">
                  <div className="rounded-xl border border-slate-200/80 bg-white/75 p-3.5 dark:border-blue-300/15 dark:bg-[#0C1A31]/75">
                    <div className="text-[11px] font-bold tracking-wide text-slate-700 uppercase dark:text-slate-200">
                      TA2 Anatomical Classification
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {brainTa2Path.map((crumb, idx) => (
                        <span
                          key={idx}
                          className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-700 dark:bg-white/10 dark:text-slate-200"
                        >
                          {crumb}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="rounded-xl border border-[#4F86E8]/25 bg-[#4F86E8]/[0.07] p-3.5 dark:bg-[#4F86E8]/[0.12]">
                    <div className="text-xs font-bold text-slate-900 dark:text-white">
                      Need blood supply, lesions, or an SBAQ for {selectedBrainNode.label}?
                    </div>
                    <p className="mt-1 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                      Switch to the AI Tutor tab — this structure&apos;s exact TA2 path, side, and
                      region are already loaded as context.
                    </p>
                    <button
                      type="button"
                      onClick={() => setRightPanelTab('tutor')}
                      className="mt-2.5 inline-flex items-center gap-1.5 rounded-xl bg-[#4F86E8] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#3B73D9]"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      Open AI Tutor
                    </button>
                  </div>
                </div>
              ) : selectedSystemMesh ? (
                <div className="space-y-3 py-1">
                  <div className="rounded-xl border border-slate-200/80 bg-white/75 p-3.5 dark:border-blue-300/15 dark:bg-[#0C1A31]/75">
                    <div className="text-[11px] font-bold tracking-wide text-slate-700 uppercase dark:text-slate-200">
                      Z-Anatomy Structure Details
                    </div>
                    <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300">
                      System:{' '}
                      <strong className="text-slate-900 dark:text-white">
                        {BODY_SYSTEM_MAP[selectedSystemMesh.systemId].name}
                      </strong>{' '}
                      · Side:{' '}
                      <strong className="text-slate-900 dark:text-white">
                        {formatSideLabel(selectedSystemMesh.side)}
                      </strong>
                    </p>
                    <p className="mt-1 font-mono text-[10px] text-slate-400">
                      Mesh ID: {selectedSystemMesh.rawName}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#4F86E8]/25 bg-[#4F86E8]/[0.07] p-3.5 dark:bg-[#4F86E8]/[0.12]">
                    <div className="text-xs font-bold text-slate-900 dark:text-white">
                      Ask AI Tutor about {selectedSystemMesh.label}
                    </div>
                    <p className="mt-1 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                      Get origin, insertion, blood supply, innervation, clinical lesions, or a
                      custom MBBS SBAQ directly in the AI Tutor tab.
                    </p>
                    <button
                      type="button"
                      onClick={() => setRightPanelTab('tutor')}
                      className="mt-2.5 inline-flex items-center gap-1.5 rounded-xl bg-[#4F86E8] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#3B73D9]"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      Open AI Tutor
                    </button>
                  </div>
                </div>
              ) : unmappedSelection ? (
                <div className="space-y-3.5">
                  <div className="rounded-xl border border-[#4F86E8]/25 bg-[#4F86E8]/[0.07] p-3.5 dark:bg-[#4F86E8]/[0.12]">
                    <div className="text-xs font-bold text-slate-900 dark:text-white">
                      Unmapped 3D Anatomical Mesh
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      This sub-mesh (
                      <span className="font-mono text-[11px]">{unmappedSelection.rawName}</span>) is
                      not yet mapped to an MBBS catalog entry in{' '}
                      <span className="font-mono text-[11px]">anatomyCatalog.ts</span>. You can
                      isolate, fade, or slice it with the Cutaway Plane tool.
                    </p>
                  </div>

                  {unmappedSelection.source === 'local-glb' && unmappedSelection.meshUuid && (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={toggleIsolate}
                        className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#4F86E8] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#3B73D9]"
                      >
                        <Crosshair className="h-3.5 w-3.5" />
                        Isolate Mesh
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleLocalMeshVisibility(unmappedSelection.meshUuid!)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200/90 bg-white/80 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-red-400/50 hover:text-red-600 dark:border-blue-300/15 dark:bg-[#0E1E38] dark:text-slate-200"
                      >
                        <EyeOff className="h-3.5 w-3.5" />
                        Hide
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-4 py-2">
                  <div className="rounded-xl border border-dashed border-slate-200 p-4 text-center dark:border-blue-300/15">
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                      Click any 3D structure or floating pin to inspect
                    </p>
                    <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                      Explore tabbed MBBS clinical cards, switch to AI Tutor for SBAQ quizzing, or
                      copy deep links for MedChamp V2 flashcards.
                    </p>
                  </div>

                  <div>
                    <div className="mb-2 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                      Quick Inspect — All 7 Body Systems
                    </div>
                    <div className="space-y-1.5">
                      {(
                        [
                          'cranium',
                          'pectoralis-major',
                          'heart',
                          'right-lung-superior',
                          'liver',
                          'right-kidney',
                          'frontal-lobe',
                        ] as const
                      )
                        .map((id) => ANATOMY_MAP[id])
                        .filter((item): item is NonNullable<typeof item> => Boolean(item))
                        .map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => selectStructure(item.id)}
                            className="flex w-full items-center justify-between rounded-xl border border-slate-200/80 bg-white/70 px-3 py-2 text-left text-xs font-semibold text-slate-700 transition hover:border-[#4F86E8]/45 hover:text-[#4F86E8] dark:border-blue-300/12 dark:bg-[#0D1C35]/70 dark:text-slate-200"
                          >
                            <div className="flex min-w-0 items-center gap-2">
                              <span
                                className="h-2 w-2 shrink-0 rounded-full"
                                style={{ backgroundColor: BODY_SYSTEM_MAP[item.system].color }}
                              />
                              <span className="truncate">{item.name}</span>
                            </div>
                            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                          </button>
                        ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </aside>
  );
}
