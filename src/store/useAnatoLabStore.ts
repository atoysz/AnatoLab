import { create } from 'zustand';
import {
  BODY_SYSTEMS,
  BODY_SYSTEM_MAP,
  CAMERA_PRESETS,
  type BodySystemId,
  type ViewPresetId,
} from '../data/systemsRegistry';
import { ANATOMY_MAP } from '../data/anatomyCatalog';
import {
  generateOspeQuestions,
  type OspeDrillMode,
  type OspeQuestion,
  type OspeSystemFilter,
} from '../data/ospeGenerator';
import type { SlicerMode } from '../components/canvas/clippingPlane';

export type AppMode = 'explore' | 'ospe';
export type ThemeMode = 'light' | 'dark';
export type RightPanelTab = 'inspector' | 'tutor';
export type OspePhase = 'setup' | 'active' | 'summary';

export interface OspeAnswerRecord {
  questionId: string;
  structureId: string;
  correct: boolean;
  chosenId: string;
  prompt: string;
  rationale: string;
}

export interface OspeSessionState {
  phase: OspePhase;
  drillMode: OspeDrillMode;
  systemFilter: OspeSystemFilter;
  timerEnabled: boolean;
  timerDurationSec: number;
  startedAtMs: number | null;
  endedAtMs: number | null;
  questions: OspeQuestion[];
  currentIndex: number;
  answers: OspeAnswerRecord[];
  /** Non-null after current question is answered until user taps Next */
  currentFeedback: {
    correct: boolean;
    targetId: string;
    chosenId: string;
  } | null;
}

export interface SystemLayerState {
  visible: boolean;
  opacity: number;
}

export interface CameraGoal {
  position: [number, number, number];
  target: [number, number, number];
  nonce: number;
}

export interface LocalModelInfo {
  url: string;
  fileName: string;
  fileSize: number;
}

export interface LocalMeshNode {
  uuid: string;
  rawName: string;
  displayName: string;
  matchedStructureId: string | null;
  visible: boolean;
}

export interface UnmappedMeshSelection {
  rawName: string;
  displayName: string;
  source: 'system-glb' | 'local-glb';
  meshUuid?: string;
  systemId?: BodySystemId;
}

interface AnatoLabState {
  activeSystems: Record<BodySystemId, SystemLayerState>;
  availableGlbSystems: Partial<Record<BodySystemId, string>>;
  showMannequin: boolean;
  mannequinOpacity: number;
  selectedId: string | null;
  hoveredId: string | null;
  isolatedId: string | null;
  xrayMode: boolean;
  showPins: boolean;
  viewPreset: ViewPresetId;
  cameraGoal: CameraGoal | null;
  mode: AppMode;
  theme: ThemeMode;
  leftDockOpen: boolean;
  rightInspectorOpen: boolean;
  rightPanelTab: RightPanelTab;

  // Phase 3: Real-time MRI/CT Cross-Section Slicer
  slicerMode: SlicerMode;
  /** Normalized slice position in [-1, 1] along active axis */
  slicerPosition: number;
  slicerFlipped: boolean;
  slicerDragging: boolean;

  // Phase 3: Local .glb Previewer & Unmapped GLB Mesh fallback
  localModel: LocalModelInfo | null;
  localModelOpacity: number;
  localMeshes: LocalMeshNode[];
  selectedMeshUuid: string | null;
  hoveredMeshUuid: string | null;
  hoveredMeshLabel: string | null;
  unmappedSelection: UnmappedMeshSelection | null;

  // Phase 5: 3D OSPE Spotter Station
  ospe: OspeSessionState;

  // Actions
  setAvailableGlbSystems: (map: Partial<Record<BodySystemId, string>>) => void;
  toggleSystem: (id: BodySystemId) => void;
  setSystemOpacity: (id: BodySystemId, opacity: number) => void;
  showAllSystems: () => void;
  focusCnsPreset: () => void;
  toggleMannequin: () => void;
  setMannequinOpacity: (opacity: number) => void;
  selectStructure: (id: string | null) => void;
  setHoveredId: (id: string | null) => void;
  toggleIsolate: () => void;
  toggleXray: () => void;
  togglePins: () => void;
  setViewPreset: (preset: ViewPresetId) => void;
  flyCameraTo: (position: [number, number, number], target: [number, number, number]) => void;
  resetView: () => void;
  clearCameraGoal: () => void;
  applyDeepLink: (params: { structureId?: string | null; systemParam?: string | null }) => void;
  setMode: (mode: AppMode) => void;
  toggleTheme: () => void;
  setLeftDockOpen: (open: boolean) => void;
  setRightInspectorOpen: (open: boolean) => void;
  setRightPanelTab: (tab: RightPanelTab) => void;
  focusStructureFromTutor: (id: string) => void;

  // Phase 3: Slicer actions
  setSlicerMode: (mode: SlicerMode) => void;
  setSlicerPosition: (pos: number) => void;
  toggleSlicerFlipped: () => void;
  setSlicerDragging: (dragging: boolean) => void;

  // Phase 3: Local .glb & GLB Mesh actions
  loadLocalModel: (file: File) => void;
  exitLocalModel: () => void;
  setLocalMeshes: (meshes: LocalMeshNode[]) => void;
  toggleLocalMeshVisibility: (uuid: string) => void;
  setAllLocalMeshesVisibility: (visible: boolean) => void;
  setLocalModelOpacity: (opacity: number) => void;
  selectGlbMesh: (payload: {
    uuid: string;
    rawName: string;
    displayName: string;
    matchedStructureId: string | null;
    source: 'system-glb' | 'local-glb';
    systemId?: BodySystemId;
    focusPosition?: [number, number, number];
    focusTarget?: [number, number, number];
  }) => void;
  setHoveredMesh: (uuid: string | null, label?: string | null) => void;

  // Phase 5: OSPE Spotter actions
  setOspeConfig: (patch: Partial<Pick<OspeSessionState, 'drillMode' | 'systemFilter' | 'timerEnabled'>>) => void;
  startOspeStation: (questionCount?: number) => void;
  submitOspeFindClick: (clickedStructureId: string) => void;
  submitOspeSbaqOption: (optionId: string) => void;
  nextOspeQuestion: () => void;
  finishOspeStation: () => void;
  resetOspeToSetup: () => void;
  inspectMissedStructure: (structureId: string) => void;
}

function buildInitialSystems(): Record<BodySystemId, SystemLayerState> {
  const initial = {} as Record<BodySystemId, SystemLayerState>;
  for (const sys of BODY_SYSTEMS) {
    initial[sys.id] = {
      visible: sys.defaultVisible,
      opacity: sys.defaultOpacity,
    };
  }
  return initial;
}

function getInitialTheme(): ThemeMode {
  if (typeof document !== 'undefined') {
    const t = document.documentElement.dataset.theme;
    if (t === 'dark' || t === 'light') return t;
  }
  return 'light';
}

function isDesktopViewport(): boolean {
  if (typeof window === 'undefined') return true;
  return window.innerWidth >= 1024;
}

let cameraNonce = 1;

export const useAnatoLabStore = create<AnatoLabState>((set, get) => ({
  activeSystems: buildInitialSystems(),
  availableGlbSystems: {},
  showMannequin: true,
  mannequinOpacity: 1,
  selectedId: null,
  hoveredId: null,
  isolatedId: null,
  xrayMode: false,
  showPins: true,
  viewPreset: 'full-body',
  cameraGoal: null,
  mode: 'explore',
  theme: getInitialTheme(),
  leftDockOpen: isDesktopViewport(),
  rightInspectorOpen: false,
  rightPanelTab: 'inspector',

  slicerMode: 'off',
  slicerPosition: 0.15,
  slicerFlipped: false,
  slicerDragging: false,

  localModel: null,
  localModelOpacity: 1,
  localMeshes: [],
  selectedMeshUuid: null,
  hoveredMeshUuid: null,
  hoveredMeshLabel: null,
  unmappedSelection: null,

  ospe: {
    phase: 'setup',
    drillMode: 'find-3d',
    systemFilter: 'cns',
    timerEnabled: true,
    timerDurationSec: 180,
    startedAtMs: null,
    endedAtMs: null,
    questions: [],
    currentIndex: 0,
    answers: [],
    currentFeedback: null,
  },

  setAvailableGlbSystems: (map) => set({ availableGlbSystems: map }),

  toggleSystem: (id) =>
    set((state) => {
      const nextVisible = !state.activeSystems[id].visible;
      const selected = state.selectedId ? ANATOMY_MAP[state.selectedId] : null;
      const clearSelected = !nextVisible && selected?.system === id;
      return {
        activeSystems: {
          ...state.activeSystems,
          [id]: {
            ...state.activeSystems[id],
            visible: nextVisible,
            opacity:
              nextVisible && state.activeSystems[id].opacity <= 0.02
                ? BODY_SYSTEM_MAP[id].defaultOpacity
                : state.activeSystems[id].opacity,
          },
        },
        selectedId: clearSelected ? null : state.selectedId,
        isolatedId: clearSelected ? null : state.isolatedId,
      };
    }),

  setSystemOpacity: (id, opacity) =>
    set((state) => ({
      activeSystems: {
        ...state.activeSystems,
        [id]: {
          ...state.activeSystems[id],
          opacity: Math.max(0, Math.min(1, opacity)),
        },
      },
    })),

  showAllSystems: () =>
    set((state) => {
      const next = { ...state.activeSystems };
      for (const sys of BODY_SYSTEMS) {
        next[sys.id] = {
          visible: true,
          opacity: sys.id === 'muscular' ? 0.45 : sys.defaultOpacity,
        };
      }
      return { activeSystems: next, isolatedId: null };
    }),

  focusCnsPreset: () =>
    set(() => ({
      activeSystems: buildInitialSystems(),
      showMannequin: true,
      mannequinOpacity: 1,
      isolatedId: null,
      xrayMode: false,
      unmappedSelection: null,
      selectedMeshUuid: null,
      viewPreset: 'head-brain',
      cameraGoal: {
        position: CAMERA_PRESETS['head-brain'].position,
        target: CAMERA_PRESETS['head-brain'].target,
        nonce: ++cameraNonce,
      },
    })),

  toggleMannequin: () => set((state) => ({ showMannequin: !state.showMannequin })),

  setMannequinOpacity: (opacity) =>
    set({ mannequinOpacity: Math.max(0, Math.min(1, opacity)) }),

  selectStructure: (id) => {
    if (!id) {
      set({
        selectedId: null,
        isolatedId: null,
        selectedMeshUuid: null,
        unmappedSelection: null,
        rightInspectorOpen: false,
      });
      return;
    }
    const item = ANATOMY_MAP[id];
    if (!item) return;

    set((state) => {
      const sysState = state.activeSystems[item.system];
      const needsSystemUpdate = !sysState.visible || sysState.opacity < 0.15;
      const nextSystems = needsSystemUpdate
        ? {
            ...state.activeSystems,
            [item.system]: {
              visible: true,
              opacity:
                sysState.opacity < 0.15
                  ? BODY_SYSTEM_MAP[item.system].defaultOpacity
                  : sysState.opacity,
            },
          }
        : state.activeSystems;

      return {
        activeSystems: nextSystems,
        selectedId: id,
        unmappedSelection: null,
        isolatedId: state.isolatedId && state.isolatedId !== id ? id : state.isolatedId,
        rightInspectorOpen: true,
        viewPreset: item.region === 'Head & Neck' ? 'head-brain' : state.viewPreset,
        cameraGoal: state.localModel
          ? state.cameraGoal
          : {
              position: item.cameraPosition,
              target: item.cameraTarget,
              nonce: ++cameraNonce,
            },
      };
    });
  },

  setHoveredId: (id) => set({ hoveredId: id }),

  toggleIsolate: () =>
    set((state) => {
      if (state.localModel && state.selectedMeshUuid) {
        const allOthersHidden = state.localMeshes.every(
          (m) => m.uuid === state.selectedMeshUuid || !m.visible
        );
        return {
          localMeshes: state.localMeshes.map((m) => ({
            ...m,
            visible: allOthersHidden ? true : m.uuid === state.selectedMeshUuid,
          })),
        };
      }
      if (!state.selectedId) return state;
      return {
        isolatedId: state.isolatedId === state.selectedId ? null : state.selectedId,
      };
    }),

  toggleXray: () => set((state) => ({ xrayMode: !state.xrayMode })),

  togglePins: () => set((state) => ({ showPins: !state.showPins })),

  setViewPreset: (preset) => {
    const cfg = CAMERA_PRESETS[preset];
    set({
      viewPreset: preset,
      cameraGoal: {
        position: cfg.position,
        target: cfg.target,
        nonce: ++cameraNonce,
      },
    });
  },

  flyCameraTo: (position, target) =>
    set({
      cameraGoal: {
        position,
        target,
        nonce: ++cameraNonce,
      },
    }),

  resetView: () => {
    const state = get();
    if (state.localModel) {
      set({
        selectedId: null,
        selectedMeshUuid: null,
        unmappedSelection: null,
        xrayMode: false,
        slicerMode: 'off',
        localMeshes: state.localMeshes.map((m) => ({ ...m, visible: true })),
        cameraGoal: {
          position: [0, 0.25, 2.25],
          target: [0, 0, 0],
          nonce: ++cameraNonce,
        },
      });
      return;
    }

    const cfg = CAMERA_PRESETS['full-body'];
    set({
      selectedId: null,
      isolatedId: null,
      selectedMeshUuid: null,
      unmappedSelection: null,
      xrayMode: false,
      slicerMode: 'off',
      viewPreset: 'full-body',
      cameraGoal: {
        position: cfg.position,
        target: cfg.target,
        nonce: ++cameraNonce,
      },
    });
  },

  clearCameraGoal: () => set({ cameraGoal: null }),

  applyDeepLink: ({ structureId, systemParam }) => {
    set((state) => {
      const nextSystems = { ...state.activeSystems };
      let systemApplied: BodySystemId | null = null;

      if (systemParam) {
        const requestedSystems = systemParam
          .split(',')
          .map((s) => s.trim().toLowerCase())
          .filter((s): s is BodySystemId => s in BODY_SYSTEM_MAP);

        if (requestedSystems.length > 0) {
          for (const sysId of requestedSystems) {
            nextSystems[sysId] = {
              visible: true,
              opacity:
                nextSystems[sysId].opacity < 0.15
                  ? BODY_SYSTEM_MAP[sysId].defaultOpacity
                  : nextSystems[sysId].opacity,
            };
          }
          systemApplied = requestedSystems[0];
        }
      }

      const cleanStructureId = structureId?.trim().toLowerCase() ?? '';
      const structure = cleanStructureId ? ANATOMY_MAP[cleanStructureId] : null;

      if (structure) {
        nextSystems[structure.system] = {
          visible: true,
          opacity:
            nextSystems[structure.system].opacity < 0.15
              ? BODY_SYSTEM_MAP[structure.system].defaultOpacity
              : nextSystems[structure.system].opacity,
        };

        return {
          activeSystems: nextSystems,
          selectedId: structure.id,
          unmappedSelection: null,
          isolatedId: null,
          rightInspectorOpen: true,
          viewPreset:
            structure.region === 'Head & Neck'
              ? 'head-brain'
              : structure.region === 'Thorax'
                ? 'thorax'
                : structure.region === 'Abdomen'
                  ? 'abdomen'
                  : 'full-body',
          cameraGoal: {
            position: structure.cameraPosition,
            target: structure.cameraTarget,
            nonce: ++cameraNonce,
          },
        };
      }

      if (systemApplied) {
        const presetBySystem: Record<BodySystemId, ViewPresetId> = {
          nervous: 'head-brain',
          skeletal: 'full-body',
          muscular: 'full-body',
          cardiovascular: 'thorax',
          respiratory: 'thorax',
          digestive: 'abdomen',
          urinary: 'abdomen',
        };
        const targetPreset = presetBySystem[systemApplied];
        const cfg = CAMERA_PRESETS[targetPreset];
        return {
          activeSystems: nextSystems,
          viewPreset: targetPreset,
          cameraGoal: {
            position: cfg.position,
            target: cfg.target,
            nonce: ++cameraNonce,
          },
        };
      }

      return state;
    });
  },

  setMode: (mode) =>
    set((state) => {
      if (mode === 'ospe') {
        const prevLocal = state.localModel;
        if (prevLocal?.url) {
          URL.revokeObjectURL(prevLocal.url);
        }
        return {
          mode: 'ospe',
          localModel: null,
          localMeshes: [],
          rightInspectorOpen: false,
          selectedId: null,
          isolatedId: null,
          hoveredId: null,
          unmappedSelection: null,
          leftDockOpen: isDesktopViewport() ? state.leftDockOpen : false,
        };
      }
      return {
        mode: 'explore',
        ospe: {
          ...state.ospe,
          phase: state.ospe.phase === 'active' ? 'setup' : state.ospe.phase,
          currentFeedback: null,
        },
      };
    }),

  toggleTheme: () => {
    const next: ThemeMode = get().theme === 'dark' ? 'light' : 'dark';
    if (typeof document !== 'undefined') {
      const root = document.documentElement;
      root.dataset.theme = next;
      if (next === 'dark') {
        root.classList.add('dark');
        root.style.backgroundColor = '#091323';
        root.style.colorScheme = 'dark';
      } else {
        root.classList.remove('dark');
        root.style.backgroundColor = '#F9FAFD';
        root.style.colorScheme = 'light';
      }
      try {
        localStorage.setItem('anatolab-theme', next);
      } catch {
        // Ignore storage restrictions
      }
    }
    set({ theme: next });
  },

  setLeftDockOpen: (open) => set({ leftDockOpen: open }),
  setRightInspectorOpen: (open) => set({ rightInspectorOpen: open }),
  setRightPanelTab: (tab) => set({ rightPanelTab: tab, rightInspectorOpen: true }),

  focusStructureFromTutor: (id) => {
    const item = ANATOMY_MAP[id];
    if (!item) return;

    const prevLocal = get().localModel;
    if (prevLocal?.url) {
      URL.revokeObjectURL(prevLocal.url);
    }

    set((state) => {
      const sysState = state.activeSystems[item.system];
      const needsSystemUpdate = !sysState.visible || sysState.opacity < 0.15;
      const nextSystems = needsSystemUpdate
        ? {
            ...state.activeSystems,
            [item.system]: {
              visible: true,
              opacity:
                sysState.opacity < 0.15
                  ? BODY_SYSTEM_MAP[item.system].defaultOpacity
                  : sysState.opacity,
            },
          }
        : state.activeSystems;

      return {
        localModel: null,
        localMeshes: [],
        activeSystems: nextSystems,
        selectedId: id,
        selectedMeshUuid: null,
        unmappedSelection: null,
        isolatedId: state.isolatedId && state.isolatedId !== id ? id : state.isolatedId,
        xrayMode: item.isDeepStructure ? true : state.xrayMode,
        rightInspectorOpen: true,
        viewPreset:
          item.region === 'Head & Neck'
            ? 'head-brain'
            : item.region === 'Thorax'
              ? 'thorax'
              : item.region === 'Abdomen'
                ? 'abdomen'
                : state.viewPreset,
        cameraGoal: {
          position: item.cameraPosition,
          target: item.cameraTarget,
          nonce: ++cameraNonce,
        },
      };
    });
  },

  // Phase 3: Cross-Section Slicer
  setSlicerMode: (mode) =>
    set((state) => ({
      slicerMode: mode,
      // Center slice smoothly when switching into a new plane from 'off'
      slicerPosition:
        mode !== 'off' && state.slicerMode === 'off'
          ? mode === 'axial'
            ? 0.25
            : 0
          : state.slicerPosition,
    })),

  setSlicerPosition: (pos) =>
    set({ slicerPosition: Math.max(-1, Math.min(1, pos)) }),

  toggleSlicerFlipped: () =>
    set((state) => ({ slicerFlipped: !state.slicerFlipped })),

  setSlicerDragging: (dragging) => set({ slicerDragging: dragging }),

  // Phase 3: Local .glb Previewer
  loadLocalModel: (file) => {
    const prev = get().localModel;
    if (prev?.url) {
      URL.revokeObjectURL(prev.url);
    }
    const url = URL.createObjectURL(file);
    set({
      mode: 'explore',
      localModel: {
        url,
        fileName: file.name,
        fileSize: file.size,
      },
      localModelOpacity: 1,
      localMeshes: [],
      selectedId: null,
      isolatedId: null,
      selectedMeshUuid: null,
      hoveredMeshUuid: null,
      hoveredMeshLabel: null,
      unmappedSelection: null,
      rightInspectorOpen: false,
      leftDockOpen: isDesktopViewport(),
    });
  },

  exitLocalModel: () => {
    const prev = get().localModel;
    if (prev?.url) {
      URL.revokeObjectURL(prev.url);
    }
    const cfg = CAMERA_PRESETS['full-body'];
    set({
      localModel: null,
      localModelOpacity: 1,
      localMeshes: [],
      selectedId: null,
      isolatedId: null,
      selectedMeshUuid: null,
      hoveredMeshUuid: null,
      hoveredMeshLabel: null,
      unmappedSelection: null,
      rightInspectorOpen: false,
      slicerMode: 'off',
      viewPreset: 'full-body',
      cameraGoal: {
        position: cfg.position,
        target: cfg.target,
        nonce: ++cameraNonce,
      },
    });
  },

  setLocalMeshes: (meshes) => set({ localMeshes: meshes }),

  toggleLocalMeshVisibility: (uuid) =>
    set((state) => ({
      localMeshes: state.localMeshes.map((m) =>
        m.uuid === uuid ? { ...m, visible: !m.visible } : m
      ),
    })),

  setAllLocalMeshesVisibility: (visible) =>
    set((state) => ({
      localMeshes: state.localMeshes.map((m) => ({ ...m, visible })),
    })),

  setLocalModelOpacity: (opacity) =>
    set({ localModelOpacity: Math.max(0, Math.min(1, opacity)) }),

  selectGlbMesh: ({
    uuid,
    rawName,
    displayName,
    matchedStructureId,
    source,
    systemId,
    focusPosition,
    focusTarget,
  }) => {
    set((state) => {
      const nextGoal =
        focusPosition && focusTarget
          ? { position: focusPosition, target: focusTarget, nonce: ++cameraNonce }
          : state.cameraGoal;

      if (matchedStructureId && ANATOMY_MAP[matchedStructureId]) {
        return {
          selectedId: matchedStructureId,
          selectedMeshUuid: uuid,
          unmappedSelection: null,
          rightInspectorOpen: true,
          cameraGoal: nextGoal,
        };
      }

      return {
        selectedId: null,
        selectedMeshUuid: uuid,
        unmappedSelection: {
          rawName,
          displayName,
          source,
          meshUuid: uuid,
          systemId,
        },
        rightInspectorOpen: true,
        cameraGoal: nextGoal,
      };
    });
  },

  setHoveredMesh: (uuid, label = null) =>
    set({ hoveredMeshUuid: uuid, hoveredMeshLabel: label }),

  // Phase 5: OSPE Spotter Actions
  setOspeConfig: (patch) =>
    set((state) => ({
      ospe: { ...state.ospe, ...patch },
    })),

  startOspeStation: (questionCount = 6) => {
    const state = get();
    const { drillMode, systemFilter } = state.ospe;
    const questions = generateOspeQuestions(drillMode, systemFilter, questionCount);
    if (questions.length === 0) return;

    const first = questions[0];
    const firstStructure = ANATOMY_MAP[first.structureId];

    // Configure visible body systems for the chosen filter
    const nextSystems = buildInitialSystems();
    if (systemFilter === 'all') {
      for (const sys of BODY_SYSTEMS) {
        nextSystems[sys.id] = {
          visible: true,
          opacity: sys.id === 'muscular' ? 0.35 : sys.defaultOpacity,
        };
      }
    } else {
      nextSystems.nervous = { visible: true, opacity: 1 };
    }

    // Ensure first question's system is visible
    if (firstStructure) {
      nextSystems[firstStructure.system] = {
        visible: true,
        opacity:
          firstStructure.system === 'muscular' && systemFilter === 'all'
            ? 0.6
            : BODY_SYSTEM_MAP[firstStructure.system].defaultOpacity,
      };
    }

    const isPinned = drillMode === 'pinned-sbaq';
    const shouldXray = Boolean(isPinned && firstStructure?.isDeepStructure);
    const defaultPreset = systemFilter === 'cns' ? 'head-brain' : 'full-body';
    const presetCfg = CAMERA_PRESETS[defaultPreset];

    set({
      mode: 'ospe',
      activeSystems: nextSystems,
      showMannequin: true,
      selectedId: null,
      hoveredId: null,
      isolatedId: null,
      xrayMode: shouldXray,
      rightInspectorOpen: false,
      leftDockOpen: isDesktopViewport() ? state.leftDockOpen : false,
      viewPreset: isPinned && firstStructure?.region === 'Head & Neck' ? 'head-brain' : defaultPreset,
      cameraGoal:
        isPinned && firstStructure
          ? {
              position: firstStructure.cameraPosition,
              target: firstStructure.cameraTarget,
              nonce: ++cameraNonce,
            }
          : {
              position: presetCfg.position,
              target: presetCfg.target,
              nonce: ++cameraNonce,
            },
      ospe: {
        ...state.ospe,
        phase: 'active',
        startedAtMs: Date.now(),
        endedAtMs: null,
        questions,
        currentIndex: 0,
        answers: [],
        currentFeedback: null,
      },
    });
  },

  submitOspeFindClick: (clickedStructureId) => {
    const state = get();
    if (state.mode !== 'ospe' || state.ospe.phase !== 'active') return;
    if (state.ospe.drillMode !== 'find-3d' || state.ospe.currentFeedback) return;

    const currentQ = state.ospe.questions[state.ospe.currentIndex];
    if (!currentQ) return;

    const target = ANATOMY_MAP[currentQ.structureId];
    const isCorrect = clickedStructureId === currentQ.structureId;

    const record: OspeAnswerRecord = {
      questionId: currentQ.id,
      structureId: currentQ.structureId,
      correct: isCorrect,
      chosenId: clickedStructureId,
      prompt: currentQ.prompt,
      rationale: currentQ.rationale,
    };

    set({
      xrayMode: !isCorrect && target?.isDeepStructure ? true : state.xrayMode,
      cameraGoal: target
        ? {
            position: target.cameraPosition,
            target: target.cameraTarget,
            nonce: ++cameraNonce,
          }
        : state.cameraGoal,
      ospe: {
        ...state.ospe,
        answers: [...state.ospe.answers, record],
        currentFeedback: {
          correct: isCorrect,
          targetId: currentQ.structureId,
          chosenId: clickedStructureId,
        },
      },
    });
  },

  submitOspeSbaqOption: (optionId) => {
    const state = get();
    if (state.mode !== 'ospe' || state.ospe.phase !== 'active') return;
    if (state.ospe.drillMode !== 'pinned-sbaq' || state.ospe.currentFeedback) return;

    const currentQ = state.ospe.questions[state.ospe.currentIndex];
    if (!currentQ) return;

    const isCorrect = optionId === currentQ.structureId;
    const record: OspeAnswerRecord = {
      questionId: currentQ.id,
      structureId: currentQ.structureId,
      correct: isCorrect,
      chosenId: optionId,
      prompt: currentQ.prompt,
      rationale: currentQ.rationale,
    };

    set({
      ospe: {
        ...state.ospe,
        answers: [...state.ospe.answers, record],
        currentFeedback: {
          correct: isCorrect,
          targetId: currentQ.structureId,
          chosenId: optionId,
        },
      },
    });
  },

  nextOspeQuestion: () => {
    const state = get();
    const { ospe } = state;
    if (ospe.phase !== 'active') return;

    const nextIdx = ospe.currentIndex + 1;
    if (nextIdx >= ospe.questions.length) {
      set({
        ospe: {
          ...ospe,
          phase: 'summary',
          endedAtMs: Date.now(),
          currentFeedback: null,
        },
      });
      return;
    }

    const nextQ = ospe.questions[nextIdx];
    const nextStructure = ANATOMY_MAP[nextQ.structureId];
    const isPinned = ospe.drillMode === 'pinned-sbaq';
    const defaultPreset = ospe.systemFilter === 'cns' ? 'head-brain' : 'full-body';
    const presetCfg = CAMERA_PRESETS[defaultPreset];

    const nextSystems = { ...state.activeSystems };
    if (nextStructure && !nextSystems[nextStructure.system].visible) {
      nextSystems[nextStructure.system] = {
        visible: true,
        opacity: BODY_SYSTEM_MAP[nextStructure.system].defaultOpacity,
      };
    }

    set({
      activeSystems: nextSystems,
      xrayMode: isPinned ? Boolean(nextStructure?.isDeepStructure) : false,
      cameraGoal:
        isPinned && nextStructure
          ? {
              position: nextStructure.cameraPosition,
              target: nextStructure.cameraTarget,
              nonce: ++cameraNonce,
            }
          : {
              position: presetCfg.position,
              target: presetCfg.target,
              nonce: ++cameraNonce,
            },
      ospe: {
        ...ospe,
        currentIndex: nextIdx,
        currentFeedback: null,
      },
    });
  },

  finishOspeStation: () =>
    set((state) => {
      if (state.ospe.phase !== 'active') return state;
      return {
        ospe: {
          ...state.ospe,
          phase: 'summary',
          endedAtMs: Date.now(),
          currentFeedback: null,
        },
      };
    }),

  resetOspeToSetup: () =>
    set((state) => ({
      xrayMode: false,
      ospe: {
        ...state.ospe,
        phase: 'setup',
        startedAtMs: null,
        endedAtMs: null,
        questions: [],
        currentIndex: 0,
        answers: [],
        currentFeedback: null,
      },
    })),

  inspectMissedStructure: (structureId) => {
    const item = ANATOMY_MAP[structureId];
    if (!item) return;

    set((state) => {
      const nextSystems = {
        ...state.activeSystems,
        [item.system]: {
          visible: true,
          opacity: BODY_SYSTEM_MAP[item.system].defaultOpacity,
        },
      };

      return {
        mode: 'explore',
        activeSystems: nextSystems,
        selectedId: item.id,
        isolatedId: null,
        xrayMode: Boolean(item.isDeepStructure),
        rightPanelTab: 'inspector',
        rightInspectorOpen: true,
        viewPreset:
          item.region === 'Head & Neck'
            ? 'head-brain'
            : item.region === 'Thorax'
              ? 'thorax'
              : item.region === 'Abdomen'
                ? 'abdomen'
                : 'full-body',
        cameraGoal: {
          position: item.cameraPosition,
          target: item.cameraTarget,
          nonce: ++cameraNonce,
        },
      };
    });
  },
}));
