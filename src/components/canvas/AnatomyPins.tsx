import { Html } from '@react-three/drei';
import { ANATOMY_CATALOG, ANATOMY_MAP } from '../../data/anatomyCatalog';
import { BODY_SYSTEM_MAP } from '../../data/systemsRegistry';
import { useAnatoLabStore } from '../../store/useAnatoLabStore';

/**
 * Renders crisp clickable 3D pill labels for visible systems using @react-three/drei's <Html>
 * with smart clutter control. During active OSPE Spotter exam rounds, automatically hides
 * all answer-leaking labels & hover tooltips and shows ONLY an anonymous numbered pin
 * (PIN #N) for Pinned Spotter (SBAQ) questions.
 */
export function AnatomyPins() {
  const mode = useAnatoLabStore((s) => s.mode);
  const ospe = useAnatoLabStore((s) => s.ospe);
  const activeSystems = useAnatoLabStore((s) => s.activeSystems);
  const showPins = useAnatoLabStore((s) => s.showPins);
  const selectedId = useAnatoLabStore((s) => s.selectedId);
  const hoveredId = useAnatoLabStore((s) => s.hoveredId);
  const isolatedId = useAnatoLabStore((s) => s.isolatedId);
  const hiddenMeshKeys = useAnatoLabStore((s) => s.hiddenMeshKeys);
  const xrayMode = useAnatoLabStore((s) => s.xrayMode);
  const viewPreset = useAnatoLabStore((s) => s.viewPreset);
  const selectStructure = useAnatoLabStore((s) => s.selectStructure);
  const setHoveredId = useAnatoLabStore((s) => s.setHoveredId);

  const isOspeActive = mode === 'ospe' && ospe.phase === 'active';

  // Active OSPE Exam Mode: hide all normal labels/tooltips; render anonymous PIN #N for Pinned Spotter
  if (isOspeActive) {
    const currentQ = ospe.questions[ospe.currentIndex];
    const target = currentQ ? ANATOMY_MAP[currentQ.structureId] : null;
    const showAnonymousPin =
      target && (ospe.drillMode === 'pinned-sbaq' || Boolean(ospe.currentFeedback));

    if (!showAnonymousPin || !target) return null;

    const feedback = ospe.currentFeedback;
    const pinStyle = feedback
      ? feedback.correct
        ? 'border-emerald-200 bg-emerald-600 text-white shadow-emerald-600/40'
        : 'border-emerald-200 bg-emerald-600 text-white shadow-emerald-600/40'
      : 'border-white/90 bg-[#4F86E8] text-white shadow-[#4F86E8]/45';

    return (
      <group name="ospe-active-pin">
        <Html position={target.pinPosition} center zIndexRange={[45, 30]}>
          <div
            className={`pointer-events-none flex items-center gap-1.5 rounded-full border-2 px-3 py-1 text-[11px] font-bold tracking-wide shadow-xl ${pinStyle}`}
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
            <span className="whitespace-nowrap">
              {feedback ? target.name : `PIN #${ospe.currentIndex + 1}`}
            </span>
          </div>
        </Html>
      </group>
    );
  }

  const selectedItem = selectedId ? ANATOMY_MAP[selectedId] : null;
  const showBrainDetailPins =
    viewPreset === 'head-brain' ||
    xrayMode ||
    (activeSystems.nervous?.opacity ?? 1) < 0.85 ||
    selectedItem?.region === 'Head & Neck';
  const showThoraxDetailPins =
    viewPreset === 'thorax' || xrayMode || selectedItem?.region === 'Thorax';
  const showAbdomenDetailPins =
    viewPreset === 'abdomen' ||
    xrayMode ||
    selectedItem?.region === 'Abdomen' ||
    selectedItem?.region === 'Pelvis';

  const visiblePins = showPins
    ? ANATOMY_CATALOG.filter((item) => {
        const layer = activeSystems[item.system];
        if (!layer?.visible || layer.opacity <= 0.01) return false;
        if (hiddenMeshKeys.includes(`catalog:${item.id}`)) return false;
        if (isolatedId && isolatedId !== item.id) return false;
        if (
          item.pinTier === 'detail' &&
          selectedId !== item.id &&
          hoveredId !== item.id
        ) {
          if (item.region === 'Head & Neck' && !showBrainDetailPins) return false;
          if (item.region === 'Thorax' && !showThoraxDetailPins) return false;
          if (
            (item.region === 'Abdomen' || item.region === 'Pelvis') &&
            !showAbdomenDetailPins
          ) {
            return false;
          }
          if (
            item.region !== 'Head & Neck' &&
            item.region !== 'Thorax' &&
            item.region !== 'Abdomen' &&
            item.region !== 'Pelvis' &&
            !xrayMode
          ) {
            return false;
          }
        }
        return true;
      })
    : [];

  const hoveredItem = hoveredId ? ANATOMY_MAP[hoveredId] : null;
  const showStandaloneTooltip =
    hoveredItem && (!showPins || !visiblePins.some((p) => p.id === hoveredItem.id));

  return (
    <group name="anatomy-pins">
      {visiblePins.map((item) => {
        const isSelected = selectedId === item.id;
        const isHovered = hoveredId === item.id;
        const sys = BODY_SYSTEM_MAP[item.system];

        return (
          <Html
            key={item.id}
            position={item.pinPosition}
            center
            zIndexRange={isSelected || isHovered ? [40, 25] : [18, 0]}
          >
            <div className="pointer-events-auto relative flex items-center justify-center">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  selectStructure(item.id);
                }}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => {
                  if (useAnatoLabStore.getState().hoveredId === item.id) {
                    setHoveredId(null);
                  }
                }}
                aria-label={`Inspect ${item.name}`}
                className={`group flex items-center gap-1.5 rounded-full border backdrop-blur-md transition-all duration-150 ${
                  isSelected
                    ? 'scale-110 border-white/80 bg-[#4F86E8] px-2.5 py-1 text-white shadow-lg shadow-[#4F86E8]/35 dark:border-blue-200/70'
                    : isHovered
                      ? 'scale-105 border-[#4F86E8] bg-white/95 px-2.5 py-1 text-slate-900 shadow-lg dark:bg-[#10203A]/95 dark:text-white'
                      : 'border-slate-200/80 bg-white/85 px-2 py-0.5 text-slate-800 shadow-sm hover:scale-105 hover:border-[#4F86E8]/60 hover:bg-white dark:border-blue-300/20 dark:bg-[#10203A]/85 dark:text-slate-100 dark:hover:bg-[#15294A]'
                }`}
              >
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: isSelected ? '#FFFFFF' : sys.color }}
                />
                <span className="max-w-[138px] truncate whitespace-nowrap text-[10px] font-semibold tracking-tight">
                  {item.name}
                </span>
              </button>
            </div>
          </Html>
        );
      })}

      {/* Crisp hover tooltip when 3D pins are hidden or filtered */}
      {showStandaloneTooltip && hoveredItem && (
        <Html
          position={hoveredItem.pinPosition}
          center
          zIndexRange={[45, 25]}
          style={{ pointerEvents: 'none' }}
        >
          <div className="pointer-events-none flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white/95 px-3 py-1.5 shadow-xl backdrop-blur-md dark:border-blue-300/20 dark:bg-[#10203A]/95">
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-full"
              style={{ backgroundColor: BODY_SYSTEM_MAP[hoveredItem.system].color }}
            />
            <div className="whitespace-nowrap">
              <div className="text-xs font-semibold text-slate-900 dark:text-slate-50">
                {hoveredItem.name}
              </div>
              <div className="text-[10px] font-medium text-slate-500 dark:text-slate-300">
                {BODY_SYSTEM_MAP[hoveredItem.system].name} · Click to inspect
              </div>
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}
