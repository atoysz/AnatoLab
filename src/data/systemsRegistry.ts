export type BodySystemId =
  | 'nervous'
  | 'skeletal'
  | 'muscular'
  | 'cardiovascular'
  | 'respiratory'
  | 'digestive'
  | 'urinary';

export type ViewPresetId = 'full-body' | 'head-brain' | 'thorax' | 'abdomen';

export interface SystemModelSource {
  /** 'procedural' uses built-in starter assembly; swap to 'glb' or drop a file in public/models/ to load real Z-Anatomy / BodyParts3D / NIH 3D meshes 1-for-1 */
  type: 'procedural' | 'glb';
  glbUrl?: string;
  attribution?: string;
  /** Target normalized maximum bounding dimension in world units */
  targetSize?: number;
  /** World-space anchor center after auto-centering & normalizing scale */
  anchorOffset?: [number, number, number];
  scale?: [number, number, number];
  offset?: [number, number, number];
}

export interface SystemDefinition {
  id: BodySystemId;
  name: string;
  shortName: string;
  description: string;
  color: string;
  glowColor: string;
  defaultVisible: boolean;
  defaultOpacity: number;
  /** Optional pluggable .glb asset path in public/models/ (e.g. /models/nervous.glb) */
  glbPath?: string;
  modelSource: SystemModelSource;
}

export interface CameraPreset {
  id: ViewPresetId;
  label: string;
  shortLabel: string;
  position: [number, number, number];
  target: [number, number, number];
}

export const BODY_SYSTEMS: SystemDefinition[] = [
  {
    id: 'nervous',
    name: 'Nervous / CNS',
    shortName: 'CNS',
    description: 'High-detail 3D brain, cerebellum, brainstem, limbic/CSF core, spinal cord & plexuses',
    color: '#F59E0B',
    glowColor: '#FBBF24',
    defaultVisible: true,
    defaultOpacity: 1,
    glbPath: '/models/nervous.glb',
    modelSource: {
      type: 'glb',
      glbUrl: '/models/nervous.glb',
      targetSize: 0.19,
      anchorOffset: [0, 0.745, 0.0],
    },
  },
  {
    id: 'skeletal',
    name: 'Skeletal',
    shortName: 'Skeletal',
    description: 'Cranium, vertebral column, thoracic cage, pelvis & appendicular bones',
    color: '#E5DFD3',
    glowColor: '#F5EFE4',
    defaultVisible: false,
    defaultOpacity: 1,
    glbPath: '/models/skeletal.glb',
    modelSource: {
      type: 'procedural',
    },
  },
  {
    id: 'muscular',
    name: 'Muscular',
    shortName: 'Muscular',
    description: 'Major superficial skeletal muscle groups of thorax, abdomen & limbs',
    color: '#C85A53',
    glowColor: '#E8746D',
    defaultVisible: false,
    defaultOpacity: 0.9,
    glbPath: '/models/muscular.glb',
    modelSource: {
      type: 'procedural',
    },
  },
  {
    id: 'cardiovascular',
    name: 'Cardiovascular',
    shortName: 'Cardio',
    description: 'Four-chambered heart, thoracic/abdominal aorta & caval venous return',
    color: '#DC2626',
    glowColor: '#F87171',
    defaultVisible: false,
    defaultOpacity: 1,
    glbPath: '/models/cardiovascular.glb',
    modelSource: {
      type: 'procedural',
    },
  },
  {
    id: 'respiratory',
    name: 'Respiratory',
    shortName: 'Resp',
    description: 'Trachea, primary bronchi, right & left lungs, and thoracic diaphragm',
    color: '#EC8FA3',
    glowColor: '#F7B2C2',
    defaultVisible: false,
    defaultOpacity: 0.92,
    glbPath: '/models/respiratory.glb',
    modelSource: {
      type: 'procedural',
    },
  },
  {
    id: 'digestive',
    name: 'Digestive',
    shortName: 'GI',
    description: 'Liver, gallbladder, stomach, and small & large intestinal tract',
    color: '#B4653F',
    glowColor: '#D9855C',
    defaultVisible: false,
    defaultOpacity: 1,
    glbPath: '/models/digestive.glb',
    modelSource: {
      type: 'procedural',
    },
  },
  {
    id: 'urinary',
    name: 'Urinary',
    shortName: 'Renal',
    description: 'Retroperitoneal kidneys, ureters & pelvic urinary bladder',
    color: '#93513D',
    glowColor: '#C2745D',
    defaultVisible: false,
    defaultOpacity: 1,
    glbPath: '/models/urinary.glb',
    modelSource: {
      type: 'procedural',
    },
  },
];

export const BODY_SYSTEM_MAP: Record<BodySystemId, SystemDefinition> = BODY_SYSTEMS.reduce(
  (acc, sys) => {
    acc[sys.id] = sys;
    return acc;
  },
  {} as Record<BodySystemId, SystemDefinition>
);

export const CAMERA_PRESETS: Record<ViewPresetId, CameraPreset> = {
  'full-body': {
    id: 'full-body',
    label: 'Full Body',
    shortLabel: 'Full',
    position: [0, 0.06, 3.12],
    target: [0, 0.04, 0],
  },
  'head-brain': {
    id: 'head-brain',
    label: 'Head & Brain',
    shortLabel: 'Head',
    position: [0.34, 0.78, 0.56],
    target: [0, 0.72, 0],
  },
  thorax: {
    id: 'thorax',
    label: 'Thorax',
    shortLabel: 'Thorax',
    position: [0.22, 0.39, 0.84],
    target: [0, 0.35, 0],
  },
  abdomen: {
    id: 'abdomen',
    label: 'Abdomen',
    shortLabel: 'Abdomen',
    position: [0.22, 0.13, 0.84],
    target: [0, 0.1, 0],
  },
};

export const CAMERA_PRESET_LIST: CameraPreset[] = [
  CAMERA_PRESETS['full-body'],
  CAMERA_PRESETS['head-brain'],
  CAMERA_PRESETS['thorax'],
  CAMERA_PRESETS['abdomen'],
];
