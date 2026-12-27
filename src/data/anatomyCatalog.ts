import type { BodySystemId } from './systemsRegistry';

export type AnatomicalRegion =
  | 'Head & Neck'
  | 'Thorax'
  | 'Abdomen'
  | 'Pelvis'
  | 'Upper Limb'
  | 'Lower Limb'
  | 'Back & Spine';

export interface ClinicalLesion {
  title: string;
  presentation: string;
}

export interface AnatomyStructure {
  id: string;
  name: string;
  latinName: string;
  system: BodySystemId;
  region: AnatomicalRegion;
  summary: string;
  function: string;
  bloodSupply: string;
  innervation: string;
  keyRelations: string[];
  clinicalLesions: ClinicalLesion[];
  examPearl: string;
  relatedIds: string[];
  /** 'primary' pins appear in full-body view; 'detail' pins emerge when zoomed in, in X-Ray/fade, or selected */
  pinTier: 'primary' | 'detail';
  /** Deep internal structures (e.g., Hippocampus, Lateral Ventricles) benefit from cortical translucency on focus */
  isDeepStructure?: boolean;
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
  pinPosition: [number, number, number];
}

export const ANATOMY_CATALOG: AnatomyStructure[] = [
  // ======================== NERVOUS / CNS (13 STRUCTURES) ========================
  {
    id: 'frontal-lobe',
    name: 'Frontal Lobe',
    latinName: 'Lobus frontalis',
    system: 'nervous',
    region: 'Head & Neck',
    summary:
      'Largest cerebral lobe occupying the anterior cranial fossa rostral to the central sulcus (of Rolando) and superior to the lateral (Sylvian) fissure.',
    function:
      'Voluntary contralateral motor execution (precentral gyrus, Brodmann 4), expressive speech production (Broca area 44/45 in dominant hemisphere), conjugate gaze (frontal eye field 8), and executive judgment/personality (prefrontal cortex).',
    bloodSupply:
      'Anterior cerebral artery (medial surface & paracentral lobule — lower limb) and Middle cerebral artery superior division (lateral convexity — face, upper limb & Broca area).',
    innervation:
      'Intrinsic CNS; overlying anterior cranial fossa dura mater innervated by anterior ethmoidal & meningeal branches of CN V1/V2.',
    keyRelations: [
      'Posterior: Separated from parietal lobe by the central sulcus (precentral vs postcentral gyrus)',
      'Inferior: Rests on orbital plate of frontal bone in anterior cranial fossa; separated from temporal lobe by Sylvian fissure',
      'Medial: Falx cerebri & pericallosal artery arching over the genu of corpus callosum',
    ],
    clinicalLesions: [
      {
        title: 'Broca (Expressive / Non-Fluent) Aphasia — Dominant Left MCA Superior Division',
        presentation:
          'Effortful, telegraphic speech with intact comprehension and impaired repetition, typically accompanied by contralateral right face and arm hemiparesis.',
      },
      {
        title: 'ACA Stroke (Medial Frontal / Paracentral Lobule)',
        presentation:
          'Contralateral lower-limb motor & sensory deficit, urinary incontinence, abulia, and frontal release reflexes (grasp, snout).',
      },
      {
        title: 'Prefrontal Cortex Syndrome (e.g., Foster Kennedy / Trauma)',
        presentation:
          'Disinhibition, apathy, impaired executive planning; frontal eye field lesion causes eyes to deviate TOWARD the side of the lesion.',
      },
    ],
    examPearl:
      'Frontal eye field (Brodmann 8) destructive lesion → eyes look TOWARD the lesion ("wrong-way eyes" away from hemiparesis), whereas irritative seizure drives eyes AWAY from the focus.',
    relatedIds: ['parietal-lobe', 'temporal-lobe', 'corpus-callosum', 'cranium'],
    pinTier: 'primary',
    cameraPosition: [0.24, 0.82, 0.34],
    cameraTarget: [0.0, 0.785, 0.05],
    pinPosition: [0.055, 0.805, 0.075],
  },
  {
    id: 'parietal-lobe',
    name: 'Parietal Lobe',
    latinName: 'Lobus parietalis',
    system: 'nervous',
    region: 'Head & Neck',
    summary:
      'Superior-posterior cerebral cortex situated caudal to the central sulcus and rostral to the parieto-occipital sulcus.',
    function:
      'Primary somatosensory discrimination (postcentral gyrus, Brodmann 3,1,2), stereognosis, visuospatial attention (non-dominant), calculation, and language integration (angular & supramarginal gyri).',
    bloodSupply:
      'Middle cerebral artery (lateral convexity, face/upper limb & inferior parietal lobule) and Anterior cerebral artery (medial paracentral lobule — lower limb).',
    innervation:
      'Intrinsic CNS; receives somatosensory thalamocortical projections from VPL (body) and VPM (face) via posterior limb of internal capsule.',
    keyRelations: [
      'Anterior: Central sulcus separating postcentral gyrus from precentral motor strip',
      'Posterior: Parieto-occipital sulcus dividing it from occipital cortex',
      'Deep: Superior optic radiation fibers (Baum loop) coursing toward superior calcarine bank',
    ],
    clinicalLesions: [
      {
        title: 'Non-Dominant (Right) Parietal Lesion — Hemispatial Neglect',
        presentation:
          'Left-sided contralateral agnosia/neglect (ignores left visual/body space, extinction on double simultaneous stimulation) and anosognosia.',
      },
      {
        title: 'Dominant (Left) Angular Gyrus — Gerstmann Syndrome',
        presentation:
          'Classic tetrad: Agraphia, Acalculia, Finger agnosia, and Left-Right disorientation.',
      },
      {
        title: 'Parietal Optic Radiation Lesion (Baum Loop)',
        presentation:
          'Contralateral homonymous INFERIOR quadrantanopia ("pie on the floor").',
      },
    ],
    examPearl:
      'Remember visual field loops: Parietal = Baum loop → inferior quadrantanopia ("pie on the floor"); Temporal = Meyer loop → superior quadrantanopia ("pie in the sky").',
    relatedIds: ['frontal-lobe', 'occipital-lobe', 'temporal-lobe', 'corpus-callosum'],
    pinTier: 'detail',
    cameraPosition: [0.28, 0.88, -0.22],
    cameraTarget: [0.0, 0.825, -0.02],
    pinPosition: [-0.062, 0.845, -0.025],
  },
  {
    id: 'temporal-lobe',
    name: 'Temporal Lobe',
    latinName: 'Lobus temporalis',
    system: 'nervous',
    region: 'Head & Neck',
    summary:
      'Inferolateral cerebral lobe nestled in the middle cranial fossa below the Sylvian fissure, housing auditory, language comprehension, and medial memory circuits.',
    function:
      'Primary auditory reception (Heschl transverse gyri 41/42), language comprehension (Wernicke area 22 in dominant superior temporal gyrus), visual object recognition, and declarative memory consolidation (medial structures).',
    bloodSupply:
      'Middle cerebral artery inferior division (lateral/superior surface & Wernicke area) and Posterior cerebral artery (inferior & medial temporal cortex).',
    innervation:
      'Intrinsic CNS; middle cranial fossa dura supplied by meningeal branches of CN V2 and V3 (foramen spinosum accompanies middle meningeal artery).',
    keyRelations: [
      'Superior: Lateral (Sylvian) fissure separating it from frontal & parietal opercula',
      'Medial: Uncus lies directly lateral to midbrain & CN III at the tentorial incisura',
      'Inferior: Petrous temporal bone & middle cranial fossa floor (otogenic abscess risk)',
    ],
    clinicalLesions: [
      {
        title: 'Wernicke (Receptive / Fluent) Aphasia — Dominant Left MCA Inferior Division',
        presentation:
          'Fluent, rapid "word salad" with paraphasias, severely impaired comprehension & repetition, and poor patient insight.',
      },
      {
        title: 'Uncal (Transtentorial) Herniation',
        presentation:
          'Medial temporal uncus compresses ipsilateral CN III ("blown" fixed dilated pupil, down-and-out eye), PCA, and cerebral peduncle (contralateral hemiparesis).',
      },
      {
        title: 'Bilateral Anterior Medial Temporal Lesion (Klüver-Bucy Syndrome)',
        presentation:
          'HSV-1 encephalitis targeting bilateral amygdala/temporal poles → hyperorality, hypersexuality, placidity, and visual agnosia.',
      },
    ],
    examPearl:
      'Wernicke area sits in the posterior superior temporal gyrus (Brodmann 22) and connects to Broca area via the arcuate fasciculus (lesion → conduction aphasia with impaired repetition).',
    relatedIds: ['hippocampus', 'frontal-lobe', 'parietal-lobe', 'midbrain'],
    pinTier: 'primary',
    cameraPosition: [0.36, 0.74, 0.14],
    cameraTarget: [0.05, 0.735, 0.01],
    pinPosition: [0.088, 0.74, 0.015],
  },
  {
    id: 'occipital-lobe',
    name: 'Occipital Lobe',
    latinName: 'Lobus occipitalis',
    system: 'nervous',
    region: 'Head & Neck',
    summary:
      'Posterior pole of the cerebral hemisphere resting atop the tentorium cerebelli, organized around the medial calcarine sulcus.',
    function:
      'Primary visual cortex (striate cortex, Brodmann 17) mapping contralateral visual hemifields retinotopically (macula vastly over-represented at occipital pole) plus visual association processing (areas 18/19).',
    bloodSupply:
      'Posterior cerebral artery (calcarine branch); occipital macular pole receives dual anastomotic collateral supply from MCA terminal branches.',
    innervation:
      'Intrinsic CNS; receives geniculocalcarine optic radiations from lateral geniculate nucleus (LGN) of thalamus.',
    keyRelations: [
      'Inferior: Tentorium cerebelli separating occipital lobe from the cerebellar hemispheres',
      'Anterior: Parieto-occipital sulcus medially and pre-occipital notch laterally',
      'Medial: Calcarine sulcus dividing superior cuneus (inferior visual field) from inferior lingual gyrus (superior visual field)',
    ],
    clinicalLesions: [
      {
        title: 'Unilateral PCA Infarct — Contralateral Homonymous Hemianopia with Macular Sparing',
        presentation:
          'Complete loss of contralateral visual hemifield in both eyes while central macular vision is preserved via MCA collateral perfusion.',
      },
      {
        title: 'Bilateral Occipital Infarction — Anton Syndrome',
        presentation:
          'Cortical blindness with intact pupillary light reflexes (midbrain pretectal pathway spared) plus confabulatory denial of blindness.',
      },
    ],
    examPearl:
      'Left PCA occlusion involving BOTH the left visual cortex AND splenium of corpus callosum produces Alexia Without Agraphia — patients can write sentences normally but cannot read what they just wrote.',
    relatedIds: ['corpus-callosum', 'parietal-lobe', 'cerebellum', 'lateral-ventricles'],
    pinTier: 'detail',
    cameraPosition: [0.24, 0.77, -0.34],
    cameraTarget: [0.0, 0.755, -0.07],
    pinPosition: [0.0, 0.765, -0.105],
  },
  {
    id: 'cerebellum',
    name: 'Cerebellum',
    latinName: 'Cerebellum',
    system: 'nervous',
    region: 'Head & Neck',
    summary:
      'Foliated hindbrain structure occupying the posterior cranial fossa, composed of midline vermis, paired hemispheres, flocculonodular lobe, and deep cerebellar nuclei.',
    function:
      'Error-correcting motor comparator coordinating ipsilateral limb precision, posture, truncal gait balance, vestibulo-ocular stability, and procedural motor learning.',
    bloodSupply:
      'Superior cerebellar artery (SCA — superior surface & dentate nucleus), Anterior inferior cerebellar artery (AICA — middle peduncle), Posterior inferior cerebellar artery (PICA — inferior surface & tonsils).',
    innervation:
      'Linked to brainstem via Superior (midbrain — main efferent output), Middle (pons — largest, pontocerebellar input), and Inferior (medulla — dorsal spinocerebellar & olivocerebellar) peduncles.',
    keyRelations: [
      'Superior: Tentorium cerebelli separating it from occipital lobes',
      'Anterior: Fourth ventricle roof, pons, and dorsal medulla oblongata',
      'Inferior: Cerebellar tonsils lie immediately superior to the foramen magnum',
    ],
    clinicalLesions: [
      {
        title: 'Lateral Cerebellar Hemisphere Lesion (Stroke / Astrocytoma)',
        presentation:
          'IPSILATERAL limb ataxia — DANISH (Dysdiadochokinesia, Ataxia, Nystagmus, Intention tremor, Slurred scanning speech, Hypotonia).',
      },
      {
        title: 'Midline Vermis Lesion (e.g., Pediatric Medulloblastoma / Alcoholic Degeneration)',
        presentation:
          'Wide-based truncal & gait ataxia with minimal limb dysmetria; mass effect obstructs the 4th ventricle causing acute hydrocephalus.',
      },
      {
        title: 'Cerebellar Tonsillar Herniation ("Coning")',
        presentation:
          'Downward herniation through foramen magnum compressing medullary cardiorespiratory centers → Cushing triad & sudden respiratory arrest.',
      },
    ],
    examPearl:
      'Cerebellar signs are IPSILATERAL due to double decussation (cerebellothalamic fibers cross in the superior cerebellar peduncle, then corticospinal fibers cross back at the medullary pyramids).',
    relatedIds: ['pons', 'medulla', 'occipital-lobe', 'lateral-ventricles'],
    pinTier: 'primary',
    cameraPosition: [0.28, 0.68, -0.34],
    cameraTarget: [0, 0.68, -0.048],
    pinPosition: [-0.058, 0.678, -0.088],
  },
  {
    id: 'midbrain',
    name: 'Midbrain (Mesencephalon)',
    latinName: 'Mesencephalon',
    system: 'nervous',
    region: 'Head & Neck',
    summary:
      'Rostral-most brainstem segment bridging diencephalon and pons; organized into ventral crus cerebri, substantia nigra, tegmentum (red nucleus), cerebral aqueduct, and dorsal tectum (superior & inferior colliculi).',
    function:
      'Visual (superior colliculus) & auditory (inferior colliculus) orienting reflexes, vertical gaze control, dopaminergic nigrostriatal motor modulation, and CN III & CN IV motor outflow.',
    bloodSupply:
      'Paramedian & circumferential perforators of Posterior Cerebral Artery (PCA), Superior Cerebellar Artery (SCA), and basilar tip.',
    innervation:
      'Houses nuclei of CN III (Oculomotor — Edinger-Westphal parasympathetic) and CN IV (Trochlear — ONLY cranial nerve exiting dorsally and decussating completely).',
    keyRelations: [
      'Lateral: Temporal uncus across the tentorial notch (vulnerable in transtentorial herniation)',
      'Central: Cerebral aqueduct of Sylvius connecting 3rd and 4th ventricles',
      'Posterior: Pineal gland resting directly above the superior colliculi (tectal plate)',
    ],
    clinicalLesions: [
      {
        title: 'Weber Syndrome (Ventral Midbrain / PCA Paramedian Branch)',
        presentation:
          'Ipsilateral CN III palsy ("down and out" eye, ptosis, mydriasis) + contralateral UMN hemiparesis (corticospinal tract in crus cerebri).',
      },
      {
        title: 'Parinaud (Dorsal Midbrain) Syndrome — Pinealoma / Hydrocephalus',
        presentation:
          'Vertical upward gaze palsy, light-near pupillary dissociation, and convergence-retraction nystagmus.',
      },
      {
        title: 'Substantia Nigra Pars Compacta Degeneration',
        presentation:
          'Parkinson disease: resting "pill-rolling" tremor, cogwheel rigidity, bradykinesia, and postural instability.',
      },
    ],
    examPearl:
      'CN IV (trochlear) is the ONLY cranial nerve that exits the DORSAL brainstem and innervates the CONTRALATERAL superior oblique muscle (head tilts away from affected eye).',
    relatedIds: ['pons', 'temporal-lobe', 'lateral-ventricles', 'cerebellum'],
    pinTier: 'detail',
    cameraPosition: [0.24, 0.72, 0.28],
    cameraTarget: [0, 0.71, -0.012],
    pinPosition: [0.036, 0.712, 0.008],
  },
  {
    id: 'pons',
    name: 'Pons',
    latinName: 'Pons',
    system: 'nervous',
    region: 'Head & Neck',
    summary:
      'Prominent ventral brainstem bridge housing pontine nuclei relaying cortex-to-cerebellum fibers via massive middle cerebellar peduncles, plus CN V–VIII nuclei.',
    function:
      'Horizontal conjugate gaze center (PPRF), pontine pneumotaxic/apneustic respiratory modulation, facial expression & sensation, auditory/vestibular relay, and REM sleep generation.',
    bloodSupply:
      'Paramedian, short circumferential, and long circumferential (AICA & SCA) branches of the basilar artery resting in the anterior basilar sulcus.',
    innervation:
      'Origin of CN V (Trigeminal — mid-lateral pons) and pontomedullary junction nerves CN VI (Abducens), CN VII (Facial), and CN VIII (Vestibulocochlear).',
    keyRelations: [
      'Anterior: Clivus of occipital bone and basilar artery in midline basilar groove',
      'Posterior: Superior half of the floor of the 4th ventricle (facial colliculus)',
      'Lateral: Cerebellopontine angle (CPA) containing CN VII, CN VIII, and AICA',
    ],
    clinicalLesions: [
      {
        title: 'Locked-In Syndrome (Ventral Basilar Artery Infarct / Osmotic Demyelination)',
        presentation:
          'Quadriplegia and loss of horizontal eye movement/speech with preserved consciousness, vertical gaze, and blinking (midbrain & reticular formation spared).',
      },
      {
        title: 'Lateral Pontine (Marie-Foix) Syndrome — AICA Occlusion',
        presentation:
          'Ipsilateral facial paralysis (CN VII — differentiates from Wallenberg!), ipsilateral sensorineural deafness/vertigo (CN VIII), Horner, ipsilateral facial & contralateral body pain/temp loss.',
      },
      {
        title: 'Millard-Gubler Syndrome (Ventral Paramedian Pons)',
        presentation:
          'Ipsilateral CN VI palsy + ipsilateral LMN CN VII palsy + contralateral hemiparesis.',
      },
    ],
    examPearl:
      'Differentiating AICA (lateral pons) from PICA (lateral medulla): "Facial droop means AICA\'s in the loop" (CN VII & VIII = AICA; dysphagia/hoarseness from nucleus ambiguus = PICA).',
    relatedIds: ['midbrain', 'medulla', 'cerebellum'],
    pinTier: 'primary',
    cameraPosition: [0.24, 0.68, 0.28],
    cameraTarget: [0, 0.682, -0.01],
    pinPosition: [0.042, 0.682, 0.018],
  },
  {
    id: 'medulla',
    name: 'Medulla Oblongata',
    latinName: 'Medulla oblongata',
    system: 'nervous',
    region: 'Head & Neck',
    summary:
      'Caudal-most brainstem segment continuous with the spinal cord at the foramen magnum; features anterior pyramids (corticospinal decussation), olives, and vital autonomic nuclei.',
    function:
      'Autonomic control of breathing rhythm, heart rate & blood pressure (nucleus tractus solitarius & RVLM), gag/swallowing/cough reflexes, and pyramidal motor decussation.',
    bloodSupply:
      'Anterior spinal artery (medial medulla: pyramids, medial lemniscus, CN XII) and Posterior inferior cerebellar artery / vertebral artery (lateral medulla).',
    innervation:
      'Houses nuclei of CN IX (Glossopharyngeal), CN X (Vagus — nucleus ambiguus, dorsal motor nucleus), CN XI (spinal accessory cranial root), and CN XII (Hypoglossal).',
    keyRelations: [
      'Anterior: Lower clivus, vertebral arteries uniting at pontomedullary junction to form basilar artery',
      'Posterior: Inferior floor of 4th ventricle (area postrema — vomiting center) & cerebellar tonsils',
      'Inferior: Continuous with C1 spinal cord directly below foramen magnum',
    ],
    clinicalLesions: [
      {
        title: 'Lateral Medullary (Wallenberg) Syndrome — PICA / Vertebral Occlusion',
        presentation:
          'Dysphagia, hoarseness & absent gag (nucleus ambiguus CN IX/X), ipsilateral Horner syndrome, ipsilateral facial & contralateral body pain/temp loss, vertigo/nystagmus, ipsilateral ataxia.',
      },
      {
        title: 'Medial Medullary (Dejerine) Syndrome — Anterior Spinal Artery',
        presentation:
          'Contralateral spastic hemiparesis (pyramid), contralateral vibration/proprioception loss (medial lemniscus), and IPSILATERAL tongue deviation on protrusion (CN XII).',
      },
    ],
    examPearl:
      'Rule of 4s in the Medulla: Medial = 4 M\'s (Motor tract, Medial lemniscus, MLF, CN XII Motor) via ASA; Lateral = 4 S\'s (Spinocerebellar, Spinothalamic, Sensory V, Sympathetics) + Nucleus Ambiguus via PICA.',
    relatedIds: ['pons', 'spinal-cord', 'cerebellum'],
    pinTier: 'detail',
    cameraPosition: [0.24, 0.635, 0.28],
    cameraTarget: [0, 0.642, -0.02],
    pinPosition: [0.036, 0.642, 0.005],
  },
  {
    id: 'corpus-callosum',
    name: 'Corpus Callosum',
    latinName: 'Corpus callosum',
    system: 'nervous',
    region: 'Head & Neck',
    summary:
      'Massive C-shaped interhemispheric commissure (~200 million myelinated axons) arching across the midline roof of the lateral ventricles: Rostrum, Genu, Body, and Splenium.',
    function:
      'Integrates sensorimotor, visual, and language processing across left and right cerebral hemispheres.',
    bloodSupply:
      'Pericallosal artery (branch of Anterior Cerebral Artery) supplies rostrum, genu, and body (anterior 4/5); Posterior Cerebral Artery supplies the splenium (posterior 1/5).',
    innervation: 'Intrinsic CNS commissural white matter tract.',
    keyRelations: [
      'Superior: Cingulate gyrus, cingulate sulcus, and pericallosal arteries',
      'Inferior: Septum pellucidum, fornix, and roof of bilateral lateral ventricles',
      'Anterior/Posterior: Forceps minor (frontal poles) and Forceps major (occipital poles)',
    ],
    clinicalLesions: [
      {
        title: 'Splenium + Left Occipital Infarct (Left PCA) — Alexia Without Agraphia',
        presentation:
          'Right visual cortex receives text but cannot relay it across the damaged splenium to the left language hemisphere — patient writes fluently but cannot read.',
      },
      {
        title: 'Split-Brain / Anterior Callosal Disconnection (ACA)',
        presentation:
          'Left-hand apraxia, tactile anomia of left hand, and "alien hand" syndrome.',
      },
      {
        title: 'Butterfly Glioma (Glioblastoma Multiforme)',
        presentation:
          'Classic high-grade astrocytoma crossing midline through the corpus callosum on MRI.',
      },
    ],
    examPearl:
      'Parts anterior → posterior: Rostrum, Genu, Body, Splenium. The anterior 4/5 is perfused by ACA (pericallosal), while ONLY the splenium is supplied by PCA.',
    relatedIds: ['frontal-lobe', 'occipital-lobe', 'lateral-ventricles', 'hippocampus'],
    pinTier: 'detail',
    isDeepStructure: true,
    cameraPosition: [0.24, 0.785, 0.26],
    cameraTarget: [0, 0.768, 0.0],
    pinPosition: [0, 0.785, 0.015],
  },
  {
    id: 'hippocampus',
    name: 'Hippocampus & Limbic Core',
    latinName: 'Hippocampus et Fornix',
    system: 'nervous',
    region: 'Head & Neck',
    summary:
      'Seahorse-shaped archicortex tucked inside the medial temporal lobe floor of the inferior horn of the lateral ventricle, projecting via the C-shaped fornix to the mammillary bodies.',
    function:
      'Consolidates short-term working experiences into long-term episodic/declarative memory and builds spatial cognitive maps via the Papez circuit.',
    bloodSupply:
      'Posterior cerebral artery (hippocampal branches) and Anterior choroidal artery (from ICA); CA1 pyramidal neurons ("Sommer sector") are exquisitely vulnerable to global hypoxia/ischemia.',
    innervation:
      'Intrinsic CNS limbic circuit (Hippocampus → Fornix → Mammillary bodies → Anterior Thalamus → Cingulate gyrus → Entorhinal cortex).',
    keyRelations: [
      'Lateral/Superior: Floor of the temporal (inferior) horn of the lateral ventricle',
      'Anterior: Amygdala (fear/emotional salience) directly rostral in the temporal pole',
      'Superior-Medial: Arches over the thalamus via fimbria & crura/body of the fornix',
    ],
    clinicalLesions: [
      {
        title: 'Bilateral Hippocampal Damage (Alzheimer Disease / HSV-1 Encephalitis / Hypoxia)',
        presentation:
          'Profound anterograde amnesia (inability to form new declarative memories) with preserved procedural/motor memory and intact remote childhood recall.',
      },
      {
        title: 'Wernicke-Korsakoff Syndrome (Thiamine / B1 Deficiency)',
        presentation:
          'Hemorrhagic necrosis of mammillary bodies & dorsomedial thalamus disrupting the Papez circuit → confusion, ophthalmoplegia, ataxia, and confabulation.',
      },
    ],
    examPearl:
      'CA1 pyramidal neurons of the hippocampus ("Sommer sector") are the most sensitive cortical neurons to global hypoxic-ischemic injury (e.g. post-cardiac arrest).',
    relatedIds: ['temporal-lobe', 'lateral-ventricles', 'corpus-callosum'],
    pinTier: 'detail',
    isDeepStructure: true,
    cameraPosition: [0.26, 0.745, 0.25],
    cameraTarget: [0.022, 0.735, -0.005],
    pinPosition: [0.032, 0.732, -0.01],
  },
  {
    id: 'lateral-ventricles',
    name: 'Lateral Ventricles & CSF System',
    latinName: 'Ventriculi laterales cerebri',
    system: 'nervous',
    region: 'Head & Neck',
    summary:
      'Paired C-shaped ependyma-lined cavities (frontal, occipital, and temporal horns + central body) housing CSF-producing choroid plexus and draining via the interventricular foramina of Monro into the 3rd ventricle.',
    function:
      'Synthesizes (~500 mL/day) and circulates cerebrospinal fluid (total volume ~150 mL) for buoyant mechanical cushioning, intracranial pressure buffering, and glymphatic waste clearance.',
    bloodSupply:
      'Choroid plexus supplied by Anterior choroidal artery (ICA) and Posterior choroidal arteries (PCA).',
    innervation: 'Intrinsic CNS ependymal cavities; choroid plexus regulated by sympathetic & peptidergic fibers.',
    keyRelations: [
      'Roof: Undersurface of the corpus callosum; Medial wall: Septum pellucidum',
      'Lateral wall (frontal horn): Head of caudate nucleus (atrophies in Huntington disease → "boxcar" ventricles)',
      'Outflow path: Lateral ventricles → Foramina of Monro → 3rd ventricle → Aqueduct of Sylvius → 4th ventricle → Foramina of Luschka (lateral) & Magendie (median) → Subarachnoid space → Arachnoid granulations',
    ],
    clinicalLesions: [
      {
        title: 'Non-Communicating (Obstructive) Hydrocephalus',
        presentation:
          'Blockage at aqueduct of Sylvius or foramen of Monro (colloid cyst) → acute ventricular dilation upstream, papilledema, headache, downward "sunsetting" eyes.',
      },
      {
        title: 'Normal Pressure Hydrocephalus (Communicating)',
        presentation:
          'Elderly classic triad ("Wet, Wobbly, Wacky"): Urinary incontinence, magnetic broad-based gait ataxia, and reversible dementia with ventriculomegaly.',
      },
    ],
    examPearl:
      'CSF drainage mnemonics: Luschka = Lateral (2), Magendie = Midline (1). A colloid cyst at the Foramen of Monro causes positional headache and sudden obstructive hydrocephalus.',
    relatedIds: ['corpus-callosum', 'hippocampus', 'midbrain', 'cerebellum'],
    pinTier: 'detail',
    isDeepStructure: true,
    cameraPosition: [-0.26, 0.785, 0.25],
    cameraTarget: [-0.018, 0.758, 0.0],
    pinPosition: [-0.032, 0.765, 0.008],
  },
  {
    id: 'spinal-cord',
    name: 'Spinal Cord & Cauda Equina',
    latinName: 'Medulla spinalis et Cauda equina',
    system: 'nervous',
    region: 'Back & Spine',
    summary:
      'Cylindrical CNS extension from foramen magnum to conus medullaris (L1–L2 in adults), continuing distally as the lumbosacral nerve roots of the cauda equina inside the lumbar cistern.',
    function:
      'Bidirectional conduction via dorsal columns (vibration/proprioception), spinothalamic (pain/temp), and lateral corticospinal (UMN motor) tracts plus segmental reflex arcs.',
    bloodSupply:
      'Single Anterior Spinal Artery (anterior 2/3) + paired Posterior Spinal Arteries (dorsal columns), reinforced by radicular feeders including the Artery of Adamkiewicz (T8–L2, left side).',
    innervation: '31 pairs of mixed spinal nerves (8C, 12T, 5L, 5S, 1Co).',
    keyRelations: [
      'Enveloped by pia, arachnoid (subarachnoid CSF sac terminates at S2), and dura mater',
      'Anterior: Vertebral bodies, intervertebral discs, posterior longitudinal ligament',
      'Posterior: Vertebral laminae and yellow ligamentum flavum',
    ],
    clinicalLesions: [
      {
        title: 'Brown-Séquard Syndrome (Spinal Hemisection)',
        presentation:
          'Ipsilateral UMN weakness + ipsilateral vibration/proprioception loss below lesion + contralateral pain/temperature loss starting 1–2 levels below.',
      },
      {
        title: 'Anterior Spinal Artery Syndrome',
        presentation:
          'Bilateral motor paralysis & bilateral pain/temperature loss below level with PRESERVED dorsal column vibration & proprioception.',
      },
      {
        title: 'Cauda Equina Syndrome (Surgical Emergency)',
        presentation:
          'Saddle anesthesia (S2–S5), acute urinary retention/overflow incontinence, bilateral sciatica, and diminished anal sphincter tone.',
      },
    ],
    examPearl:
      'Conus medullaris ends at L1–L2 in adults (L3 in neonates) while the dural sac ends at S2 — making L3–L4 / L4–L5 (supracristal plane) the safe lumbar puncture window.',
    relatedIds: ['medulla', 'vertebral-column', 'brachial-plexus'],
    pinTier: 'primary',
    cameraPosition: [0.36, 0.32, -0.58],
    cameraTarget: [0, 0.28, -0.055],
    pinPosition: [0, 0.34, -0.088],
  },
  {
    id: 'brachial-plexus',
    name: 'Peripheral Nerve Plexuses',
    latinName: 'Plexus brachialis et Nervus ischiadicus',
    system: 'nervous',
    region: 'Upper Limb',
    summary:
      'Major somatic limb plexuses: Brachial Plexus (C5–T1) serving the upper extremity and Lumbosacral/Sciatic outflow (L4–S3) serving the lower extremity.',
    function:
      'Redistributes anterior rami into named peripheral nerves (musculocutaneous, axillary, radial, median, ulnar, femoral, sciatic) carrying motor, sensory, and sympathetic fibers.',
    bloodSupply: 'Vasa nervorum from subclavian/axillary (brachial) and internal iliac/gluteal branches (sciatic).',
    innervation: 'Somatic efferent/afferent & postganglionic sympathetic fibers to upper and lower limbs.',
    keyRelations: [
      'Brachial roots emerge between anterior and middle scalene muscles alongside the subclavian artery',
      'Cords embrace the 2nd part of the axillary artery (Lateral, Medial, Posterior)',
      'Sciatic nerve exits greater sciatic foramen directly inferior to the piriformis muscle',
    ],
    clinicalLesions: [
      {
        title: 'Erb-Duchenne Palsy (Upper Trunk C5–C6 Traction)',
        presentation:
          '"Waiter\'s tip" posture: adducted, internally rotated shoulder, extended elbow, and pronated forearm (loss of axillary, suprascapular & musculocutaneous).',
      },
      {
        title: 'Klumpke Palsy (Lower Trunk C8–T1 Upward Traction)',
        presentation:
          'Total claw hand (intrinsic hand paralysis) ± ipsilateral Horner syndrome if T1 sympathetic chain fibers are avulsed.',
      },
    ],
    examPearl:
      'Brachial plexus divisions: "Randy Travis Drinks Cold Beer" (Roots → Trunks → Divisions → Cords → Branches). Safe gluteal IM injection is strictly the superolateral quadrant to avoid the sciatic nerve.',
    relatedIds: ['spinal-cord', 'upper-limb-bones', 'deltoid-arm-muscles', 'lower-limb-bones'],
    pinTier: 'primary',
    cameraPosition: [0.42, 0.44, 0.56],
    cameraTarget: [0.14, 0.43, -0.01],
    pinPosition: [0.175, 0.48, 0.01],
  },

  // ======================== SKELETAL (6 STRUCTURES) ========================
  {
    id: 'cranium',
    name: 'Skull (Cranium & Mandible)',
    latinName: 'Cranium et Mandibula',
    system: 'skeletal',
    region: 'Head & Neck',
    summary:
      'Rigid osseous vault (neurocranium) enclosing the encephalon and viscerocranium forming orbits, nasal cavity, and temporomandibular apparatus.',
    function:
      'Protects brain and special sense organs, anchors masticatory/cervical musculature, and transmits cranial nerves & vessels via basal foramina.',
    bloodSupply: 'Middle meningeal artery (endocranial periosteum), superficial temporal & occipital arteries (scalp/outer table).',
    innervation: 'CN V (V1, V2, V3) and C2–C3 cervical nerves for overlying periosteum and scalp.',
    keyRelations: [
      'Deep to pterion: Anterior division of the middle meningeal artery',
      'Skull base partitioned into anterior, middle, and posterior cranial fossae',
      'Occipital condyles articulate with C1 (atlas) at atlanto-occipital joints ("yes" nod)',
    ],
    clinicalLesions: [
      {
        title: 'Pterion Fracture → Epidural Hematoma',
        presentation:
          'Rupture of middle meningeal artery causing classic lucid interval then rapid herniation; biconvex (lentiform) hyperdensity on CT that does NOT cross suture lines.',
      },
      {
        title: 'Basilar Skull Fracture',
        presentation:
          'Periorbital ecchymosis (raccoon eyes), mastoid bruising (Battle sign), hemotympanum, and CSF rhinorrhea/otorrhea.',
      },
    ],
    examPearl:
      'Pterion is the thinnest H-shaped junction of 4 bones: Frontal, Parietal, Temporal (squamous), and Sphenoid (greater wing). Foramen ovale transmits MALE (Mandibular V3, Accessory meningeal, Lesser petrosal, Emissary vein).',
    relatedIds: ['frontal-lobe', 'temporal-lobe', 'vertebral-column'],
    pinTier: 'primary',
    cameraPosition: [-0.36, 0.78, 0.48],
    cameraTarget: [0, 0.73, 0],
    pinPosition: [-0.105, 0.755, 0.045],
  },
  {
    id: 'vertebral-column',
    name: 'Spine (Vertebral Column)',
    latinName: 'Columna vertebralis',
    system: 'skeletal',
    region: 'Back & Spine',
    summary:
      '33 articulated vertebrae (7 cervical, 12 thoracic, 5 lumbar, 5 fused sacral, 4 coccygeal) cushioned by fibrocartilaginous intervertebral discs.',
    function:
      'Transmits axial weight to the pelvic girdle, shields the spinal cord, and allows multi-planar trunk motion.',
    bloodSupply: 'Segmental spinal branches of vertebral, posterior intercostal, lumbar, and lateral sacral arteries.',
    innervation: 'Sinuvertebral (recurrent meningeal) nerves and medial branches of posterior rami (facet joints).',
    keyRelations: [
      'Vertebral canal houses spinal cord, meninges, and epidural venous plexus (Batson plexus)',
      'Anteriorly related to pharynx, esophagus, descending aorta, and IVC',
      'Intervertebral foramina transmit exiting spinal nerve roots',
    ],
    clinicalLesions: [
      {
        title: 'Posterolateral Disc Herniation (L4–L5 or L5–S1)',
        presentation:
          'Herniates lateral to PLL and compresses the TRAVERSING lower root (L4–L5 disc → L5 root: foot drop & weak great toe dorsiflexion; L5–S1 → S1 root: absent ankle jerk).',
      },
    ],
    examPearl:
      'Supracristal plane (line joining highest points of iliac crests) crosses the L4 spinous process — the bedside landmark for lumbar puncture.',
    relatedIds: ['spinal-cord', 'thoracic-cage', 'pelvic-girdle', 'cranium'],
    pinTier: 'primary',
    cameraPosition: [-0.46, 0.28, -0.62],
    cameraTarget: [0, 0.25, -0.055],
    pinPosition: [0, 0.22, -0.098],
  },
  {
    id: 'thoracic-cage',
    name: 'Ribcage (Sternum & Ribs)',
    latinName: 'Cavea thoracis',
    system: 'skeletal',
    region: 'Thorax',
    summary:
      'Osteocartilaginous cage formed by the sternum (manubrium, body, xiphoid), 12 pairs of ribs, and T1–T12 thoracic vertebrae.',
    function:
      'Shields heart, great vessels, lungs, and upper abdominal organs while generating negative intrathoracic pressure via pump-handle & bucket-handle expansion.',
    bloodSupply: 'Internal thoracic (anterior intercostals) and descending thoracic aorta (posterior intercostals).',
    innervation: 'Intercostal nerves (anterior rami T1–T11) and subcostal nerve (T12).',
    keyRelations: [
      'Costal groove on inferior rib border houses VAN (Vein, Artery, Nerve) superior → inferior',
      'Sternal angle (Angle of Louis) marks 2nd costal cartilage, T4/T5 disc, tracheal carina, and aortic arch',
    ],
    clinicalLesions: [
      {
        title: 'Flail Chest',
        presentation:
          '≥2 adjacent ribs fractured in ≥2 sites → detached flail segment moves paradoxically INWARD during inspiration, impairing ventilation.',
      },
    ],
    examPearl:
      'Always insert thoracentesis needles and chest tubes directly ABOVE the superior border of a rib (5th ICS midaxillary "safe triangle") to spare the VAN neurovascular bundle in the costal groove.',
    relatedIds: ['right-lung', 'left-lung', 'heart', 'vertebral-column'],
    pinTier: 'primary',
    cameraPosition: [0.32, 0.4, 0.78],
    cameraTarget: [0, 0.37, 0.02],
    pinPosition: [0.0, 0.415, 0.125],
  },
  {
    id: 'pelvic-girdle',
    name: 'Pelvis (Pelvic Girdle & Sacrum)',
    latinName: 'Cingulum pelvicum',
    system: 'skeletal',
    region: 'Pelvis',
    summary:
      'Osseous basin uniting paired hip bones (ilium, ischium, pubis fused at the acetabulum) with the sacrum posteriorly and pubic symphysis anteriorly.',
    function:
      'Transfers axial trunk load to bilateral femora, protects pelvic viscera, and forms the obstetric birth canal.',
    bloodSupply: 'Branches of internal iliac (gluteal, obturator, iliolumbar) and external iliac arteries.',
    innervation: 'Lumbosacral plexus branches (L4–S4).',
    keyRelations: [
      'Pelvic brim (linea terminalis) separates false (greater) from true (lesser) pelvis',
      'Pudendal nerve courses around the ischial spine into Alcock (pudendal) canal',
    ],
    clinicalLesions: [
      {
        title: 'Open-Book Pelvic Ring Fracture',
        presentation:
          'Disruption of pelvic venous plexus and internal iliac branches → catastrophic retroperitoneal hemorrhage and urethral injury.',
      },
    ],
    examPearl:
      'The ischial spine is the transvaginal palpable landmark for pudendal nerve block (S2–S4) during labor.',
    relatedIds: ['ureters-bladder', 'lower-limb-bones', 'vertebral-column'],
    pinTier: 'primary',
    cameraPosition: [0.28, -0.02, 0.72],
    cameraTarget: [0, -0.05, 0],
    pinPosition: [-0.125, -0.02, 0.06],
  },
  {
    id: 'upper-limb-bones',
    name: 'Upper Limb Skeleton',
    latinName: 'Ossa membri superioris',
    system: 'skeletal',
    region: 'Upper Limb',
    summary:
      'Pectoral girdle (clavicle, scapula), humerus, lateral radius, medial ulna, and carpal/metacarpal/phalangeal hand skeleton.',
    function: 'Maximizes prehensile reach, forearm pronation/supination, and load transmission via the clavicle.',
    bloodSupply: 'Nutrient arteries from brachial, profunda brachii, radial, and ulnar arteries.',
    innervation: 'Brachial plexus periosteal branches (C5–T1).',
    keyRelations: [
      'Surgical neck of humerus: Axillary nerve & posterior circumflex humeral artery',
      'Radial (spiral) groove of midshaft humerus: Radial nerve & profunda brachii artery',
      'Medial epicondyle: Ulnar nerve ("funny bone")',
    ],
    clinicalLesions: [
      {
        title: 'Midshaft Humeral Fracture (Radial Nerve)',
        presentation:
          'Wrist drop (loss of wrist & MCP extension) and sensory deficit over the 1st dorsal web space; triceps typically spared (branches arise proximally).',
      },
    ],
    examPearl:
      'Humeral fracture nerve map proximal → distal: Surgical neck = Axillary; Midshaft = Radial; Supracondylar = Median (AIN) & Brachial artery; Medial epicondyle = Ulnar.',
    relatedIds: ['deltoid-arm-muscles', 'brachial-plexus', 'thoracic-cage'],
    pinTier: 'primary',
    cameraPosition: [0.56, 0.34, 0.68],
    cameraTarget: [0.22, 0.25, 0],
    pinPosition: [0.255, 0.33, 0.025],
  },
  {
    id: 'lower-limb-bones',
    name: 'Lower Limb Skeleton',
    latinName: 'Ossa membri inferioris',
    system: 'skeletal',
    region: 'Lower Limb',
    summary:
      'Femur, patella, medial weight-bearing tibia, slender lateral fibula, and tarsal/metatarsal/phalangeal foot arches.',
    function: 'Bipedal load-bearing locomotion, mechanical leverage, and shock absorption across knee and ankle.',
    bloodSupply: 'Medial & lateral femoral circumflex arteries (femoral head/neck), profunda femoris, and tibial nutrient arteries.',
    innervation: 'Femoral, obturator, and sciatic (tibial & common fibular) nerves.',
    keyRelations: [
      'Intracapsular femoral neck receives retinacular branches from medial femoral circumflex artery',
      'Fibular neck is wrapped superficially by the common fibular (peroneal) nerve',
    ],
    clinicalLesions: [
      {
        title: 'Intracapsular Femoral Neck Fracture',
        presentation:
          'Shortened, externally rotated leg; tears medial femoral circumflex retinacular arteries → high risk of femoral head avascular necrosis (AVN).',
      },
      {
        title: 'Fibular Neck Fracture (Common Fibular Nerve)',
        presentation:
          'Foot drop with high-stepping gait, loss of ankle dorsiflexion & eversion, and numbness over dorsum of foot.',
      },
    ],
    examPearl:
      'Medial femoral circumflex artery supplies the vast majority of blood to the adult femoral head (artery of ligamentum teres is negligible in adults).',
    relatedIds: ['quadriceps-femoris', 'pelvic-girdle', 'brachial-plexus'],
    pinTier: 'primary',
    cameraPosition: [0.42, -0.34, 0.92],
    cameraTarget: [0.09, -0.4, 0],
    pinPosition: [0.125, -0.28, 0.035],
  },

  // ======================== MUSCULAR (4 STRUCTURES) ========================
  {
    id: 'pectoralis-major',
    name: 'Pectoralis Major',
    latinName: 'Musculus pectoralis major',
    system: 'muscular',
    region: 'Thorax',
    summary:
      'Broad fan-shaped anterior chest muscle with clavicular and sternocostal heads converging onto the lateral lip of the humeral intertubercular sulcus.',
    function: 'Adducts and medially rotates the arm; clavicular head flexes shoulder; serves as an accessory muscle of forced inspiration.',
    bloodSupply: 'Pectoral branch of thoracoacromial trunk (axillary artery) and internal thoracic perforators.',
    innervation: 'Lateral pectoral nerve (C5–C7) and Medial pectoral nerve (C8–T1).',
    keyRelations: [
      'Forms anterior axillary fold; separated from deltoid by deltopectoral groove carrying the cephalic vein',
      'Deep: Pectoralis minor and clavipectoral fascia',
    ],
    clinicalLesions: [
      {
        title: 'Poland Syndrome',
        presentation:
          'Congenital unilateral absence of the sternocostal head of pectoralis major associated with ipsilateral symbrachydactyly.',
      },
    ],
    examPearl:
      'Intertubercular sulcus attachments ("A Lady Between Two Majors"): Pectoralis Major (lateral lip), Latissimus Dorsi (floor), Teres Major (medial lip).',
    relatedIds: ['deltoid-arm-muscles', 'thoracic-cage', 'rectus-abdominis'],
    pinTier: 'primary',
    cameraPosition: [-0.26, 0.44, 0.68],
    cameraTarget: [-0.06, 0.41, 0.05],
    pinPosition: [-0.095, 0.425, 0.115],
  },
  {
    id: 'deltoid-arm-muscles',
    name: 'Deltoid & Upper Limb Muscles',
    latinName: 'Musculus deltoideus et brachii',
    system: 'muscular',
    region: 'Upper Limb',
    summary:
      'Multipennate shoulder cap (deltoid) plus anterior flexor (biceps brachii, brachialis) and posterior extensor (triceps brachii) compartments of the arm.',
    function: 'Deltoid abducts shoulder 15°–90° (supraspinatus initiates 0°–15°); biceps supinates & flexes forearm; triceps extends elbow.',
    bloodSupply: 'Posterior circumflex humeral artery (deltoid), brachial & profunda brachii arteries.',
    innervation: 'Axillary nerve C5–C6 (deltoid), Musculocutaneous nerve (anterior arm), Radial nerve (posterior arm).',
    keyRelations: [
      'Axillary nerve & posterior circumflex humeral artery exit the quadrangular space',
      'Subacromial bursa lies directly deep to deltoid over the supraspinatus tendon',
    ],
    clinicalLesions: [
      {
        title: 'Anterior Shoulder Dislocation (Axillary Nerve Injury)',
        presentation:
          'Loss of rounded shoulder contour (deltoid atrophy), weak abduction >15°, and anesthesia over the lateral "regimental badge" area.',
      },
    ],
    examPearl:
      'Biceps brachii is the strongest SUPINATOR of the flexed forearm. Rotator cuff = SITS (Supraspinatus, Infraspinatus, Teres minor, Subscapularis).',
    relatedIds: ['upper-limb-bones', 'brachial-plexus', 'pectoralis-major'],
    pinTier: 'primary',
    cameraPosition: [-0.54, 0.42, 0.62],
    cameraTarget: [-0.22, 0.36, 0],
    pinPosition: [-0.245, 0.465, 0.03],
  },
  {
    id: 'rectus-abdominis',
    name: 'Rectus Abdominis & Abdominal Wall',
    latinName: 'Musculus rectus abdominis',
    system: 'muscular',
    region: 'Abdomen',
    summary:
      'Paired strap muscles encased in the aponeurotic rectus sheath, separated medially by the linea alba and segmented by tendinous intersections.',
    function: 'Flexes lumbar spine, stabilizes pelvic tilt, and elevates intra-abdominal pressure during Valsalva/cough.',
    bloodSupply: 'Superior epigastric artery (internal thoracic) anastomosing with Inferior epigastric artery (external iliac).',
    innervation: 'Thoracoabdominal nerves (T7–T11) and subcostal nerve (T12).',
    keyRelations: [
      'Above arcuate line: Posterior rectus sheath present',
      'Below arcuate line: All 3 lateral aponeuroses pass anteriorly; only transversalis fascia lies posterior',
    ],
    clinicalLesions: [
      {
        title: 'Rectus Sheath Hematoma',
        presentation:
          'Rupture of inferior epigastric artery below arcuate line → painful mass that does NOT cross midline and stays palpable on abdominal tensing (positive Carnett sign).',
      },
    ],
    examPearl:
      'Inferior epigastric vessels form the lateral boundary of Hesselbach triangle: Direct inguinal hernias protrude MEDIAL to them; Indirect hernias protrude LATERAL through the deep ring.',
    relatedIds: ['pectoralis-major', 'liver', 'intestines'],
    pinTier: 'primary',
    cameraPosition: [0.24, 0.16, 0.68],
    cameraTarget: [0, 0.12, 0.06],
    pinPosition: [0.045, 0.145, 0.125],
  },
  {
    id: 'quadriceps-femoris',
    name: 'Quadriceps Femoris & Thigh Muscles',
    latinName: 'Musculus quadriceps femoris',
    system: 'muscular',
    region: 'Lower Limb',
    summary:
      'Four-headed anterior thigh extensor complex (rectus femoris, vastus lateralis, vastus medialis, vastus intermedius) inserting via patellar tendon onto tibial tuberosity.',
    function: 'Primary extensor of the knee joint; rectus femoris also assists hip flexion.',
    bloodSupply: 'Lateral femoral circumflex artery and perforating branches of profunda femoris.',
    innervation: 'Femoral nerve (L2–L4).',
    keyRelations: [
      'Femoral triangle superomedially contains NAVEL (Nerve, Artery, Vein, Empty space/Lymphatics lateral → medial)',
      'Vastus lateralis is the preferred anterolateral intramuscular injection site in infants',
    ],
    clinicalLesions: [
      {
        title: 'Femoral Nerve Palsy (L2–L4)',
        presentation:
          'Knee buckling while climbing stairs, absent patellar tendon reflex (L3–L4), and medial leg anesthesia (saphenous nerve).',
      },
    ],
    examPearl:
      'Patellar tendon reflex tests L3–L4 (predominantly L4) via the femoral nerve, whereas the Achilles ankle jerk tests S1–S2 via the tibial nerve.',
    relatedIds: ['lower-limb-bones', 'pelvic-girdle', 'brachial-plexus'],
    pinTier: 'primary',
    cameraPosition: [-0.42, -0.22, 0.78],
    cameraTarget: [-0.095, -0.26, 0.02],
    pinPosition: [-0.125, -0.25, 0.08],
  },

  // ======================== CARDIOVASCULAR (3 STRUCTURES) ========================
  {
    id: 'heart',
    name: 'Heart',
    latinName: 'Cor',
    system: 'cardiovascular',
    region: 'Thorax',
    summary:
      'Four-chambered muscular pump in the middle mediastinum enclosed within fibrous/serous pericardium; apex lies at the left 5th intercostal space, midclavicular line.',
    function:
      'Drives pulmonary (RV) and systemic (LV) circulation via rhythmic SA → AV → His-Purkinje excitation-contraction coupling.',
    bloodSupply: 'Left Coronary Artery (LAD + LCx) and Right Coronary Artery arising from left & right aortic sinuses.',
    innervation: 'Cardiac plexus: sympathetic T1–T4 (↑HR/contractility) & parasympathetic vagus CN X (↓HR).',
    keyRelations: [
      'Anterior sternocostal surface: Right ventricle (most frequently injured in anterior stab wounds)',
      'Posterior base: Left atrium lies directly anterior to esophagus (LA enlargement → dysphagia)',
      'Lateral: Phrenic nerves descend bilaterally along the fibrous pericardium',
    ],
    clinicalLesions: [
      {
        title: 'LAD Occlusion ("Widow-Maker" Anterior STEMI)',
        presentation:
          'Infarction of anterior LV wall and anterior 2/3 interventricular septum; ST elevation in precordial leads V1–V4.',
      },
      {
        title: 'Cardiac Tamponade',
        presentation:
          'Beck triad: hypotension, distended neck veins (↑JVP), muffled heart sounds + pulsus paradoxus (>10 mmHg inspiratory SBP drop).',
      },
    ],
    examPearl:
      'Auscultation ("APTM"): Aortic R 2nd ICS, Pulmonic L 2nd ICS, Tricuspid L 4th/5th LSB, Mitral L 5th ICS MCL. Coronary dominance (~85% right) is set by the origin of the PDA.',
    relatedIds: ['aorta', 'vena-cava', 'left-lung', 'thoracic-cage'],
    pinTier: 'primary',
    cameraPosition: [0.22, 0.36, 0.56],
    cameraTarget: [0.022, 0.33, 0.035],
    pinPosition: [0.052, 0.335, 0.095],
  },
  {
    id: 'aorta',
    name: 'Aorta & Major Arterial Tree',
    latinName: 'Aorta',
    system: 'cardiovascular',
    region: 'Thorax',
    summary:
      'Primary elastic conduit artery emerging from the LV outflow tract: ascending aorta, aortic arch (T4), descending thoracic aorta, and abdominal aorta bifurcating at L4.',
    function:
      'Delivers pressurized oxygenated blood systemically; Windkessel elastic recoil maintains diastolic coronary & end-organ perfusion.',
    bloodSupply: 'Vasa vasorum nourishing outer tunica media and adventitia.',
    innervation: 'Aortic arch baroreceptors & chemoreceptors via vagus nerve (CN X).',
    keyRelations: [
      'Arch branches (R → L): Brachiocephalic trunk, Left common carotid, Left subclavian',
      'Left recurrent laryngeal nerve hooks UNDER the aortic arch at the ligamentum arteriosum',
      'Traverses diaphragmatic aortic hiatus at T12 with thoracic duct & azygos vein',
    ],
    clinicalLesions: [
      {
        title: 'Stanford Type A Aortic Dissection',
        presentation:
          'Abrupt "tearing" substernal chest pain radiating to interscapular back, asymmetric arm blood pressures, widened mediastinum; emergent surgery.',
      },
      {
        title: 'Infrarenal Abdominal Aortic Aneurysm (AAA)',
        presentation:
          'Pulsatile mid-abdominal mass; rupture triggers sudden flank/back pain, hypotension, and retroperitoneal hematoma.',
      },
    ],
    examPearl:
      'Unpaired anterior abdominal aortic visceral branches: Celiac trunk (T12), SMA (L1), IMA (L3); aortic bifurcation occurs at L4 (umbilicus level).',
    relatedIds: ['heart', 'vena-cava', 'trachea-bronchi', 'diaphragm'],
    pinTier: 'primary',
    cameraPosition: [0.26, 0.44, 0.62],
    cameraTarget: [0.015, 0.39, -0.01],
    pinPosition: [0.028, 0.455, 0.028],
  },
  {
    id: 'vena-cava',
    name: 'Superior & Inferior Vena Cava',
    latinName: 'Vena cava superior et inferior',
    system: 'cardiovascular',
    region: 'Thorax',
    summary:
      'Great systemic veins returning deoxygenated venous blood from supradiaphragmatic (SVC) and infradiaphragmatic (IVC) territories to the right atrium.',
    function: 'High-capacitance venous return governing cardiac preload and central venous pressure.',
    bloodSupply: 'Vasa vasorum of tunica adventitia.',
    innervation: 'Right atrial & caval stretch mechanoreceptors via vagus CN X (Bainbridge reflex).',
    keyRelations: [
      'SVC receives the azygos vein arching over the right lung root before entering RA',
      'IVC ascends right of the abdominal aorta and pierces the central tendon of diaphragm at T8',
    ],
    clinicalLesions: [
      {
        title: 'SVC Obstruction Syndrome (e.g., Bronchogenic Carcinoma / Lymphoma)',
        presentation:
          'Facial & upper-limb plethora/edema, non-pulsatile distended jugular veins, and dilated superficial chest collaterals.',
      },
    ],
    examPearl:
      'Diaphragmatic hiatus levels ("I Ate 10 Eggs At 12"): IVC at T8 (central tendon), Esophagus at T10 (right crus), Aorta at T12 (behind median arcuate ligament).',
    relatedIds: ['heart', 'aorta', 'liver', 'diaphragm'],
    pinTier: 'primary',
    cameraPosition: [-0.28, 0.36, 0.64],
    cameraTarget: [-0.025, 0.34, -0.01],
    pinPosition: [-0.048, 0.415, 0.028],
  },

  // ======================== RESPIRATORY (4 STRUCTURES) ========================
  {
    id: 'trachea-bronchi',
    name: 'Trachea & Primary Bronchi',
    latinName: 'Trachea et Bronchi principales',
    system: 'respiratory',
    region: 'Thorax',
    summary:
      'Conducting airway stabilized by 16–20 C-shaped hyaline cartilage rings extending from the cricoid cartilage (C6) to the tracheal carina (T4/T5).',
    function: 'Warms, humidifies, and conducts inspired air via pseudostratified ciliated columnar mucociliary clearance.',
    bloodSupply: 'Inferior thyroid arteries (cervical trachea) and bronchial arteries (thoracic trachea/bronchi).',
    innervation: 'Vagus (CN X, recurrent laryngeal) & sympathetic β2 bronchodilator fibers.',
    keyRelations: [
      'Posterior: Trachealis muscle apposed directly to the esophagus',
      'Anterior: Thyroid isthmus (tracheal rings 2–4) and brachiocephalic trunk',
      'Carina aligns with the sternal angle (T4/T5)',
    ],
    clinicalLesions: [
      {
        title: 'Foreign Body Aspiration',
        presentation:
          'Aspirated objects lodge preferentially in the RIGHT main bronchus because it is wider, shorter, and more vertical than the left.',
      },
    ],
    examPearl:
      'Right main bronchus = 2.5 cm, wider & vertical; Left main bronchus = 5 cm, narrower & passes beneath the aortic arch. Carina is the most sensitive cough reflex zone.',
    relatedIds: ['right-lung', 'left-lung', 'aorta'],
    pinTier: 'primary',
    cameraPosition: [0.16, 0.5, 0.58],
    cameraTarget: [0, 0.46, 0.0],
    pinPosition: [0, 0.5, 0.038],
  },
  {
    id: 'right-lung',
    name: 'Right Lung',
    latinName: 'Pulmo dexter',
    system: 'respiratory',
    region: 'Thorax',
    summary:
      'Larger, shorter, broader three-lobed lung (superior, middle, inferior) separated by oblique and horizontal fissures.',
    function: 'Alveolar-capillary gas exchange and endothelial ACE conversion of Angiotensin I → II.',
    bloodSupply: 'Right pulmonary artery (gas exchange) and single right bronchial artery (from 3rd posterior intercostal) for parenchyma.',
    innervation: 'Pulmonary plexus (parasympathetic bronchoconstriction via CN X; sympathetic bronchodilation).',
    keyRelations: [
      'Inferior: Right dome of diaphragm & right hepatic lobe (explains shorter vertical span)',
      'Medial hilum: Eparterial bronchus superior to pulmonary artery; azygos vein arches over root',
    ],
    clinicalLesions: [
      {
        title: 'Pancoast (Superior Sulcus) Tumor',
        presentation:
          'Apical lung carcinoma invading C8–T1 brachial plexus (hand muscle atrophy), cervical sympathetic chain (Horner syndrome), and subclavian vessels.',
      },
    ],
    examPearl:
      'Pulmonary hilum rule "RALS": on the Right, pulmonary artery is Anterior to bronchus; on the Left, pulmonary artery is Superior to bronchus.',
    relatedIds: ['trachea-bronchi', 'left-lung', 'diaphragm', 'liver'],
    pinTier: 'primary',
    cameraPosition: [-0.32, 0.4, 0.62],
    cameraTarget: [-0.075, 0.37, 0.0],
    pinPosition: [-0.125, 0.385, 0.06],
  },
  {
    id: 'left-lung',
    name: 'Left Lung',
    latinName: 'Pulmo sinister',
    system: 'respiratory',
    region: 'Thorax',
    summary:
      'Two-lobed lung (superior & inferior) divided by an oblique fissure, sculpted anteriorly by the cardiac notch and inferiorly projecting lingula.',
    function: 'Pulmonary oxygen uptake and CO₂ elimination while accommodating the leftward cardiac apex.',
    bloodSupply: 'Left pulmonary artery (deoxygenated) and two left bronchial arteries directly from thoracic aorta.',
    innervation: 'Pulmonary autonomic plexus; parietal pleura is sharply pain-sensitive (intercostal/phrenic) whereas visceral pleura is pain-insensitive.',
    keyRelations: [
      'Medial: Cardiac impression, aortic arch superior to hilum, descending aorta posteriorly',
      'Inferior: Left hemidiaphragm overlying gastric fundus and spleen',
    ],
    clinicalLesions: [
      {
        title: 'Tension Pneumothorax',
        presentation:
          'One-way pleural air valve → tracheal deviation AWAY from affected lung, absent breath sounds, hyperresonance, obstructive shock; emergent needle decompression.',
      },
    ],
    examPearl:
      'The lingula of the left upper lobe is the developmental homologue of the right middle lobe. Pleural reflection descends to ribs 8 (MCL), 10 (midaxillary), and 12 (paravertebral).',
    relatedIds: ['trachea-bronchi', 'right-lung', 'heart', 'diaphragm'],
    pinTier: 'primary',
    cameraPosition: [0.34, 0.4, 0.62],
    cameraTarget: [0.078, 0.37, 0.0],
    pinPosition: [0.125, 0.385, 0.06],
  },
  {
    id: 'diaphragm',
    name: 'Thoracic Diaphragm',
    latinName: 'Diaphragma',
    system: 'respiratory',
    region: 'Thorax',
    summary:
      'Dome-shaped musculotendinous septum dividing thoracic and abdominal cavities, anchored by right/left crura and converging on the trefoil central tendon.',
    function: 'Primary inspiratory muscle (~75% of quiet tidal volume); descent expands thoracic cavity and generates negative intrapleural pressure.',
    bloodSupply: 'Pericardiacophrenic, musculophrenic, superior & inferior phrenic arteries.',
    innervation: 'Phrenic nerve (C3, C4, C5) for motor & central tendon sensory; lower intercostals for peripheral sensory.',
    keyRelations: [
      'Right dome rises higher (~5th rib) over liver; left dome lies slightly lower (~5th ICS)',
      'Major hiatuses: Caval (T8), Esophageal (T10, right crus sling), Aortic (T12)',
    ],
    clinicalLesions: [
      {
        title: 'Phrenic Nerve Palsy',
        presentation:
          'Elevated hemidiaphragm on chest X-ray with paradoxical upward motion during fluoroscopic sniff test.',
      },
    ],
    examPearl:
      '"C3, 4, 5 keeps the diaphragm alive." Irritation of diaphragmatic peritoneum (subphrenic abscess, splenic rupture) refers pain to the C4 shoulder tip (Kehr sign).',
    relatedIds: ['right-lung', 'left-lung', 'liver', 'vena-cava'],
    pinTier: 'primary',
    cameraPosition: [0.24, 0.27, 0.66],
    cameraTarget: [0, 0.24, 0],
    pinPosition: [-0.095, 0.252, 0.085],
  },

  // ======================== DIGESTIVE (3 STRUCTURES) ========================
  {
    id: 'liver',
    name: 'Liver & Gallbladder',
    latinName: 'Hepar et Vesica biliaris',
    system: 'digestive',
    region: 'Abdomen',
    summary:
      'Largest internal metabolic gland occupying RUQ & epigastrium, partitioned functionally into 8 Couinaud segments with the gallbladder nestled in its inferior fossa.',
    function:
      'Bile synthesis, glycogen/glucose/urea homeostasis, albumin & coagulation factor synthesis, and first-pass xenobiotic metabolism.',
    bloodSupply: 'Dual inflow: ~75% nutrient-rich Portal Vein + ~25% oxygen-rich Hepatic Artery Proper; venous outflow via 3 Hepatic Veins → IVC.',
    innervation: 'Hepatic plexus (celiac sympathetics + vagal parasympathetics); Glisson capsule stretch causes RUQ pain.',
    keyRelations: [
      'Superior: Diaphragm & bare area (direct diaphragmatic contact without peritoneum)',
      'Inferior: Gallbladder, right kidney (Morison hepatorenal pouch), hepatic flexure, duodenum, stomach',
      'Portal triad in hepatoduodenal ligament: Portal vein (posterior), Hepatic artery (left), Common bile duct (right)',
    ],
    clinicalLesions: [
      {
        title: 'Portal Hypertension (Cirrhosis)',
        presentation:
          'Portosystemic varices: esophageal varices (left gastric–azygos), caput medusae (paraumbilical), anorectal hemorrhoids, splenomegaly, and ascites.',
      },
    ],
    examPearl:
      'Pringle maneuver clamps the hepatoduodenal ligament (portal triad) to arrest hepatic hemorrhage; persistent bleeding indicates IVC or hepatic vein trauma.',
    relatedIds: ['stomach', 'diaphragm', 'right-kidney', 'vena-cava'],
    pinTier: 'primary',
    cameraPosition: [-0.32, 0.22, 0.64],
    cameraTarget: [-0.055, 0.185, 0.02],
    pinPosition: [-0.105, 0.2, 0.09],
  },
  {
    id: 'stomach',
    name: 'Stomach',
    latinName: 'Gaster',
    system: 'digestive',
    region: 'Abdomen',
    summary:
      'J-shaped intraperitoneal foregut reservoir in the LUQ/epigastrium comprising cardia, fundus, body, pyloric antrum, and pyloric sphincter.',
    function: 'Mechanical churning, acid & intrinsic factor secretion (parietal cells), pepsinogen release (chief cells), and controlled chyme emptying.',
    bloodSupply:
      'Celiac trunk arcades: Left & Right gastric arteries (lesser curvature), Left & Right gastroepiploic arteries (greater curvature), short gastrics (fundus).',
    innervation: 'Anterior (left) & Posterior (right) vagal trunks + celiac plexus sympathetics (T6–T9).',
    keyRelations: [
      'Posterior ("stomach bed"): Lesser sac, pancreas, spleen, left kidney/adrenal, transverse mesocolon',
      'Anterior: Left hepatic lobe, diaphragm, anterior abdominal wall',
    ],
    clinicalLesions: [
      {
        title: 'Peptic Ulcer Arterial Erosion',
        presentation:
          'Posterior duodenal bulb ulcer erodes the Gastroduodenal Artery (catastrophic upper GI bleed); lesser curvature gastric ulcer erodes the Left Gastric Artery.',
      },
    ],
    examPearl:
      'The lesser sac (omental bursa) lies directly behind the stomach and communicates with the greater sac exclusively via the Epiploic Foramen of Winslow.',
    relatedIds: ['liver', 'intestines', 'left-kidney', 'diaphragm'],
    pinTier: 'primary',
    cameraPosition: [0.3, 0.2, 0.62],
    cameraTarget: [0.052, 0.16, 0.02],
    pinPosition: [0.095, 0.168, 0.082],
  },
  {
    id: 'intestines',
    name: 'Small & Large Intestine',
    latinName: 'Intestinum tenue et crassum',
    system: 'digestive',
    region: 'Abdomen',
    summary:
      'Coiled jejunum and ileum framed peripherally by the cecum, appendix, ascending, transverse, descending, and sigmoid colon ending at the rectum.',
    function: 'Enzymatic digestion and villous nutrient absorption (small bowel) followed by fluid/electrolyte reabsorption (colon).',
    bloodSupply: 'Superior Mesenteric Artery (midgut: distal duodenum → proximal 2/3 transverse colon) & Inferior Mesenteric Artery (hindgut: distal 1/3 → upper rectum).',
    innervation: 'Intrinsic enteric nervous system (Meissner & Auerbach plexuses), modulated by vagus (midgut) & pelvic splanchnics S2–S4 (hindgut).',
    keyRelations: [
      'Ascending & descending colon are secondarily retroperitoneal; transverse & sigmoid colon have mesenteries',
      'Marginal artery of Drummond links SMA and IMA collaterals along the mesenteric colonic border',
    ],
    clinicalLesions: [
      {
        title: 'Ischemic Colitis at Watershed Zones',
        presentation:
          'Griffith point (splenic flexure — SMA/IMA junction) and Sudeck point (rectosigmoid) are most vulnerable during systemic hypotension.',
      },
    ],
    examPearl:
      'Jejunum = thicker wall, tall plicae circulares, fewer arcades & LONG vasa recta; Ileum = Peyer patches, more arcades & short vasa recta. McBurney point = 1/3 from right ASIS to umbilicus.',
    relatedIds: ['stomach', 'liver', 'rectus-abdominis'],
    pinTier: 'primary',
    cameraPosition: [0.18, 0.08, 0.72],
    cameraTarget: [0, 0.05, 0.02],
    pinPosition: [0.0, 0.055, 0.115],
  },

  // ======================== URINARY (3 STRUCTURES) ========================
  {
    id: 'right-kidney',
    name: 'Right Kidney',
    latinName: 'Ren dexter',
    system: 'urinary',
    region: 'Abdomen',
    summary:
      'Bean-shaped retroperitoneal organ spanning L1–L3, situated 1–2 cm lower than the left kidney due to the overlying right lobe of the liver.',
    function: 'Glomerular ultrafiltration (~180 L/day), fluid-electrolyte & acid-base balance, renin-angiotensin BP control, EPO and active vitamin D synthesis.',
    bloodSupply: 'Longer right renal artery passing POSTERIOR to IVC; shorter right renal vein draining directly into IVC.',
    innervation: 'Renal autonomic plexus (T10–L1 sympathetics; visceral afferents refer colic from loin to groin).',
    keyRelations: [
      'Anterior: Liver (hepatorenal recess), 2nd part of duodenum medially, hepatic flexure',
      'Posterior: 12th rib, diaphragm, psoas major, quadratus lumborum',
      'Hilum order anterior → posterior: Vein, Artery, Pelvis/Ureter ("V-A-P")',
    ],
    clinicalLesions: [
      {
        title: 'Retroperitoneal Renal Trauma / Perinephric Abscess',
        presentation:
          'Hemorrhage or pus tamponaded inside Gerota (renal) fascia; psoas irritation elicits flank pain on hip extension.',
      },
    ],
    examPearl:
      'Renal hilum structures anterior → posterior: Vein – Artery – Pelvis ("VAP"). The right kidney lies lower than the left because of the liver.',
    relatedIds: ['left-kidney', 'ureters-bladder', 'liver', 'vena-cava'],
    pinTier: 'primary',
    cameraPosition: [-0.34, 0.14, -0.58],
    cameraTarget: [-0.055, 0.105, -0.042],
    pinPosition: [-0.095, 0.11, -0.075],
  },
  {
    id: 'left-kidney',
    name: 'Left Kidney',
    latinName: 'Ren sinister',
    system: 'urinary',
    region: 'Abdomen',
    summary:
      'Retroperitoneal kidney spanning T11–L2, related anteriorly to spleen, pancreatic tail, stomach, and splenic flexure.',
    function: 'Glomerular filtration, tubular homeostasis, systemic BP regulation, and erythropoietin production.',
    bloodSupply: 'Shorter left renal artery; LONGER left renal vein crossing ANTERIOR to abdominal aorta directly beneath the SMA.',
    innervation: 'Renal autonomic plexus (aorticorenal ganglion, T10–L1).',
    keyRelations: [
      'Left renal vein travels through the vascular fork between SMA (anterior) and abdominal aorta (posterior)',
      'Posterior: 11th and 12th ribs, diaphragm, psoas major, quadratus lumborum',
    ],
    clinicalLesions: [
      {
        title: 'Nutcracker Syndrome',
        presentation:
          'Compression of left renal vein between SMA and abdominal aorta → hematuria, left flank pain, and left-sided varicocele.',
      },
    ],
    examPearl:
      'Left kidney is preferred for living-donor renal transplantation because its renal vein is longer; left gonadal vein drains perpendicularly into it (RCC → acute left varicocele).',
    relatedIds: ['right-kidney', 'ureters-bladder', 'stomach', 'aorta'],
    pinTier: 'primary',
    cameraPosition: [0.34, 0.15, -0.58],
    cameraTarget: [0.055, 0.12, -0.042],
    pinPosition: [0.095, 0.125, -0.075],
  },
  {
    id: 'ureters-bladder',
    name: 'Ureters & Urinary Bladder',
    latinName: 'Ureter et Vesica urinaria',
    system: 'urinary',
    region: 'Pelvis',
    summary:
      'Muscular retroperitoneal conduits propelling urine by peristalsis into the extraperitoneal detrusor reservoir resting behind the pubic symphysis.',
    function: 'Unidirectional urine transport (oblique intramural flap prevents reflux) and voluntary storage/micturition.',
    bloodSupply: 'Segmental ureteric vessels (renal, gonadal, iliac, vesical); bladder supplied by superior & inferior vesical arteries (internal iliac).',
    innervation: 'Parasympathetic pelvic splanchnics S2–S4 (detrusor contraction); sympathetic T11–L2 (internal sphincter tone); pudendal S2–S4 (external sphincter).',
    keyRelations: [
      'Ureters cross anterior to common iliac bifurcation ("Water under the bridge": ureter runs beneath uterine artery / vas deferens)',
      'Bladder trigone is smooth and mesoderm-derived between ureteric orifices and internal urethral meatus',
    ],
    clinicalLesions: [
      {
        title: 'Ureteric Calculus (Nephrolithiasis)',
        presentation:
          'Severe colicky loin-to-groin pain lodging at 3 physiological constrictions: (1) Ureteropelvic junction, (2) Pelvic brim / iliac crossing, (3) Ureterovesical junction.',
      },
    ],
    examPearl:
      '"Water under the bridge" — during hysterectomy, the ureter is endangered directly inferior to the uterine artery. A distended bladder rises above the symphysis for extraperitoneal suprapubic catheterization.',
    relatedIds: ['right-kidney', 'left-kidney', 'pelvic-girdle'],
    pinTier: 'primary',
    cameraPosition: [0.22, -0.02, 0.64],
    cameraTarget: [0, -0.05, 0.02],
    pinPosition: [0, -0.068, 0.095],
  },
];

export const ANATOMY_MAP: Record<string, AnatomyStructure> = ANATOMY_CATALOG.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<string, AnatomyStructure>
);
