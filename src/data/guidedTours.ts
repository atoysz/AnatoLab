import type { BodySystemId } from './systemsRegistry';
import type { HemisphereFilter, NeuroSubLayerId } from './brainManifest';

export type TourCategoryGroup = 'cns' | 'thorax' | 'abdomen' | 'msk';

export interface GuidedTourStop {
  id: string;
  title: string;
  subtitle: string;
  /** Optional query to match a real Z-Anatomy mesh in brainManifest (e.g. "Anterior communicating artery") */
  brainQuery?: string;
  /** Optional query to match a discovered full-body Z-Anatomy GLB bone/muscle/vessel mesh */
  systemMeshQuery?: string;
  /** Fallback or primary MBBS catalog structure ID */
  catalogId?: string;
  /** Clinical narrative shown during the stop */
  narration: string;
  /** High-yield MBBS pearl callout for this stop */
  pearl: string;
  /** Optional camera override when catalogId doesn't supply one */
  cameraPosition?: [number, number, number];
  cameraTarget?: [number, number, number];
}

export interface GuidedTour {
  id: string;
  title: string;
  badge: string;
  category: string;
  categoryGroup: TourCategoryGroup;
  description: string;
  accentColor: string;
  /** Systems & opacities configured automatically when launching this tour */
  systemsConfig: Partial<Record<BodySystemId, { visible: boolean; opacity: number }>>;
  /** Optional neuroanatomy sub-layer configuration for brain tours */
  neuroConfig?: {
    cortexOpacity: number;
    hemisphere: HemisphereFilter;
    subLayers: Partial<Record<NeuroSubLayerId, boolean>>;
  };
  stops: GuidedTourStop[];
}

/**
 * 14 Curated Guided MBBS 3D Tours spanning CNS/Neuro, Thorax/CVS & Respi,
 * Abdomen/GIT & Renal, and MSK/Limbs — aligned with Z-Anatomy meshes and UiTM lectures.
 */
export const GUIDED_TOURS: GuidedTour[] = [
  // ==================== CNS & NEURO (5 TOURS) ====================
  {
    id: 'head-neck-cns',
    title: 'Circle of Willis & Cranial Nerve Exits',
    badge: 'CNS / Vascular',
    category: 'Head & Neck / CNS',
    categoryGroup: 'cns',
    description:
      'Peel away the cortex to trace the anterior & posterior cerebral circulation and localize classic brainstem cranial nerve syndromes.',
    accentColor: '#F59E0B',
    systemsConfig: {
      nervous: { visible: true, opacity: 1 },
    },
    neuroConfig: {
      cortexOpacity: 0.12,
      hemisphere: 'both',
      subLayers: {
        cortex: true,
        arteries: true,
        brainstem_cerebellum: true,
        cranial_nerves: true,
        tracts: false,
        deep_nuclei: false,
        ventricles: false,
        veins_sinuses: false,
        meninges_dura: false,
      },
    },
    stops: [
      {
        id: 'hn-acom',
        title: 'Anterior Communicating Artery (ACom)',
        subtitle: 'Most common site of saccular (berry) aneurysms',
        brainQuery: 'Anterior communicating artery',
        catalogId: 'frontal-lobe',
        narration:
          'Bridges the left and right anterior cerebral arteries directly superior to the optic chiasm. Aneurysmal expansion compresses decussating nasal retinal fibers before rupture causes thunderclap subarachnoid haemorrhage.',
        pearl:
          'ACom aneurysm → bitemporal hemianopia (optic chiasm compression); PCom aneurysm → painful CN III palsy ("down and out" eye + fixed dilated pupil).',
      },
      {
        id: 'hn-mca',
        title: 'Middle Cerebral Artery (MCA)',
        subtitle: 'Lateral convexity, internal capsule & language hubs',
        brainQuery: 'Middle cerebral artery',
        catalogId: 'temporal-lobe',
        narration:
          'Largest terminal branch of the ICA; runs in the Sylvian fissure supplying lateral face/upper-limb motor-sensory cortex, Broca (superior division), Wernicke (inferior division), and lenticulostriate perforators.',
        pearl:
          'Dominant (left) MCA superior division → Broca aphasia; inferior division → Wernicke aphasia; non-dominant (right) parietal MCA → left hemispatial neglect.',
      },
      {
        id: 'hn-pca',
        title: 'Posterior Cerebral Artery (PCA)',
        subtitle: 'Visual cortex, midbrain & thalamic perforators',
        brainQuery: 'Posterior cerebral artery',
        catalogId: 'occipital-lobe',
        narration:
          'Terminal branch of the basilar artery winding posteriorly around the cerebral peduncle to supply the occipital visual cortex, inferior temporal lobe, thalamus, and midbrain.',
        pearl:
          'PCA stroke causes contralateral homonymous hemianopia with macular sparing (dual MCA/PCA perfusion at the occipital pole).',
      },
      {
        id: 'hn-cn3',
        title: 'Midbrain & Oculomotor Nerve (CN III)',
        subtitle: 'Interpeduncular fossa exit',
        brainQuery: 'Oculomotor nerve (III)',
        catalogId: 'midbrain',
        narration:
          'Emerges anteriorly between the cerebral peduncles of the midbrain, passing between PCA and SCA alongside the posterior communicating artery.',
        pearl:
          'Weber syndrome (ventral midbrain): ipsilateral CN III palsy ("down & out", ptosis, mydriasis) + contralateral UMN hemiparesis.',
      },
      {
        id: 'hn-cn10',
        title: 'Medulla & Vagus Nerve (CN X)',
        subtitle: 'Postolivary sulcus & thoracoabdominal autonomic outflow',
        brainQuery: 'Vagus nerve (X)',
        catalogId: 'medulla',
        narration:
          'Exits the lateral medulla behind the olive (with CN IX and XI) through the jugular foramen, descending through the carotid sheath into thorax and abdomen.',
        pearl:
          'Lateral Medullary (Wallenberg / PICA) syndrome hits nucleus ambiguus (CN IX/X) → dysphagia, hoarseness, absent gag + ipsilateral Horner + crossed pain/temp loss.',
      },
    ],
  },
  {
    id: 'cortical-functional-areas',
    title: 'Cortical Functional Areas & Language Hubs',
    badge: 'CNS / Cortex',
    category: 'Head & Neck / CNS',
    categoryGroup: 'cns',
    description:
      'Tour the intact cerebral hemispheres to localize primary motor, somatosensory, Broca, Wernicke, frontal eye field, and visual cortices.',
    accentColor: '#E6A993',
    systemsConfig: {
      nervous: { visible: true, opacity: 1 },
    },
    neuroConfig: {
      cortexOpacity: 1,
      hemisphere: 'left',
      subLayers: {
        cortex: true,
        arteries: false,
        brainstem_cerebellum: true,
        cranial_nerves: false,
        tracts: false,
        deep_nuclei: false,
        ventricles: false,
        veins_sinuses: false,
        meninges_dura: false,
      },
    },
    stops: [
      {
        id: 'ctx-precentral',
        title: 'Precentral Gyrus (Brodmann 4)',
        subtitle: 'Primary motor cortex & Betz cells',
        brainQuery: 'Precentral gyrus',
        catalogId: 'frontal-lobe',
        narration:
          'Posterior-most gyrus of the frontal lobe immediately anterior to the central sulcus. Giant pyramidal Betz cells in layer V drive voluntary contralateral movement via the corticospinal tract.',
        pearl:
          'Motor homunculus: head & upper limb sit inferolaterally (MCA); lower limb & perineum sit superomedially in the paracentral lobule (ACA).',
      },
      {
        id: 'ctx-postcentral',
        title: 'Postcentral Gyrus (Brodmann 3, 1, 2)',
        subtitle: 'Primary somatosensory cortex',
        brainQuery: 'Postcentral gyrus',
        catalogId: 'parietal-lobe',
        narration:
          'Anterior-most gyrus of the parietal lobe receiving conscious general sensation relayed from VPL (body) and VPM (face) nuclei of the thalamus.',
        pearl:
          'The lower end of the postcentral gyrus (Brodmann area 43) mediates taste; lesion here causes contralateral sensory disturbance.',
      },
      {
        id: 'ctx-broca',
        title: "Broca's Area (Inferior Frontal Gyrus)",
        subtitle: 'Motor speech articulation (Brodmann 44 & 45)',
        brainQuery: 'Opercular part of inferior frontal gyrus',
        catalogId: 'frontal-lobe',
        narration:
          'Located in the dominant inferior frontal gyrus superior to the lateral (Sylvian) sulcus and anterior to the lower precentral gyrus.',
        pearl:
          "Broca's = Broken speech: expressive, non-fluent aphasia with intact comprehension (dominant left MCA superior division).",
      },
      {
        id: 'ctx-fef',
        title: 'Frontal Eye Field (Middle Frontal Gyrus)',
        subtitle: 'Voluntary conjugate saccades (Brodmann 6, 8, 9)',
        brainQuery: 'Middle frontal gyrus',
        catalogId: 'frontal-lobe',
        narration:
          'Occupies the posterior middle frontal gyrus anterior to premotor cortex, directing voluntary horizontal gaze to the contralateral visual field.',
        pearl:
          'In a destructive unilateral frontal eye field lesion, the eyes deviate TOWARD the side of the lesion.',
      },
      {
        id: 'ctx-wernicke',
        title: "Wernicke's Area (Superior Temporal Gyrus)",
        subtitle: 'Language comprehension (Brodmann 22)',
        brainQuery: 'Superior temporal gyrus (Lateral part)',
        catalogId: 'temporal-lobe',
        narration:
          "Sits in the posterior superior temporal gyrus of the dominant hemisphere and links forward to Broca's area via the arcuate fasciculus.",
        pearl:
          "Wernicke's = Word salad: fluent, nonsensical speech with impaired comprehension (dominant left MCA inferior division).",
      },
      {
        id: 'ctx-calcarine',
        title: 'Calcarine Sulcus (Primary Visual Cortex)',
        subtitle: 'Brodmann area 17 — occipital pole',
        brainQuery: 'Calcarine sulcus',
        catalogId: 'occipital-lobe',
        narration:
          'Deep horizontal sulcus on the medial occipital surface surrounded by the striate visual cortex (upper bank = inferior visual field; lower bank = superior visual field).',
        pearl:
          'Baum loop (parietal) → inferior quadrantanopia ("pie on the floor"); Meyer loop (temporal) → superior quadrantanopia ("pie in the sky").',
      },
    ],
  },
  {
    id: 'basal-ganglia-pyramidal',
    title: 'Basal Ganglia, White Matter & Motor Pathway',
    badge: 'CNS / Deep Nuclei',
    category: 'Head & Neck / CNS',
    categoryGroup: 'cns',
    description:
      'Make the cortex translucent to inspect the corpus callosum, descending corticospinal tract, corpus striatum, and thalamic relay nuclei.',
    accentColor: '#D97757',
    systemsConfig: {
      nervous: { visible: true, opacity: 1 },
    },
    neuroConfig: {
      cortexOpacity: 0.12,
      hemisphere: 'both',
      subLayers: {
        cortex: true,
        tracts: true,
        deep_nuclei: true,
        ventricles: false,
        brainstem_cerebellum: true,
        arteries: false,
        veins_sinuses: false,
        cranial_nerves: false,
        meninges_dura: false,
      },
    },
    stops: [
      {
        id: 'bg-callosum',
        title: 'Corpus Callosum',
        subtitle: 'Largest interhemispheric commissural tract',
        brainQuery: 'Corpus callosum',
        catalogId: 'corpus-callosum',
        narration:
          'Arching white-matter bridge connecting matched cortical regions across hemispheres: rostrum, genu (forceps minor), trunk, and splenium (forceps major).',
        pearl:
          'Forms the roof of the lateral ventricles superior to the septum pellucidum and fornix.',
      },
      {
        id: 'bg-cst',
        title: 'Corticospinal (Pyramidal) Tract',
        subtitle: 'Precentral gyrus → internal capsule → medullary pyramids',
        brainQuery: 'Corticospinal tract',
        catalogId: 'frontal-lobe',
        narration:
          'Descends through the corona radiata, posterior limb of internal capsule, middle 3/5ths of cerebral peduncle, ventral pons, and medullary pyramids.',
        pearl:
          '~85% decussate in the lower medulla (lateral CST); 15% descend in the anterior CST and cross at spinal segment level.',
      },
      {
        id: 'bg-caudate',
        title: 'Caudate Nucleus',
        subtitle: 'C-shaped striatal input nucleus',
        brainQuery: 'Caudate nucleus',
        catalogId: 'lateral-ventricles',
        narration:
          'Sweeps alongside the lateral ventricle wall from frontal horn to temporal horn. Together with the putamen, it forms the neostriatum receiving most cortical afferents.',
        pearl:
          'Atrophy of the caudate head causes loss of the normal bulge in the lateral wall of the anterior horn (Huntington disease).',
      },
      {
        id: 'bg-gp',
        title: 'Globus Pallidus & Putamen',
        subtitle: 'Lentiform nucleus (paleostriatum + neostriatum)',
        brainQuery: 'Globus pallidus external',
        narration:
          'Lateral to the internal capsule sits the wedge-shaped lentiform nucleus: outer putamen (input) and inner globus pallidus (principal basal ganglia efferent output).',
        pearl:
          'Input vs output rule: Caudate + Putamen = MOST afferents; Globus Pallidus = MOST efferents.',
      },
      {
        id: 'bg-thalamus',
        title: 'Thalamic Nuclei',
        subtitle: 'Central diencephalic relay station',
        brainQuery: 'Anterior nuclei of thalamus',
        narration:
          'Paired egg-shaped grey matter masses flanking the third ventricle medial to the posterior limb of the internal capsule, relaying sensory, motor, and limbic circuits to cortex.',
        pearl:
          'VPL relays body sensation; VPM relays face sensation; LGN relays vision; MGN relays hearing.',
      },
    ],
  },
  {
    id: 'ventricles-venous-sinuses',
    title: 'CSF Ventricular Flow & Dural Venous Sinuses',
    badge: 'CNS / CSF & Veins',
    category: 'Head & Neck / CNS',
    categoryGroup: 'cns',
    description:
      'Follow cerebrospinal fluid from choroid plexus to subarachnoid space alongside the valveless dural venous sinuses that drain the brain.',
    accentColor: '#38BDF8',
    systemsConfig: {
      nervous: { visible: true, opacity: 1 },
    },
    neuroConfig: {
      cortexOpacity: 0.12,
      hemisphere: 'both',
      subLayers: {
        cortex: true,
        ventricles: true,
        veins_sinuses: true,
        brainstem_cerebellum: true,
        tracts: false,
        deep_nuclei: false,
        arteries: false,
        cranial_nerves: false,
        meninges_dura: false,
      },
    },
    stops: [
      {
        id: 'vv-latvent',
        title: 'Lateral Ventricles',
        subtitle: 'C-shaped CSF chambers with frontal, body, occipital & temporal horns',
        brainQuery: 'Lateral ventricle',
        catalogId: 'lateral-ventricles',
        narration:
          'Major site of CSF production by the choroid plexus; drains medially through the paired interventricular foramina of Monro into the third ventricle.',
        pearl:
          'Roof = corpus callosum; medial wall = septum pellucidum; floor of temporal horn = hippocampus.',
      },
      {
        id: 'vv-3rd',
        title: 'Third Ventricle',
        subtitle: 'Midline diencephalic slit between thalami',
        brainQuery: 'Third ventricle',
        catalogId: 'lateral-ventricles',
        narration:
          'Narrow midline cavity bounded laterally by the thalami and hypothalami, communicating inferiorly with the cerebral aqueduct.',
        pearl:
          'A colloid cyst at the foramen of Monro causes acute non-communicating hydrocephalus of both lateral ventricles.',
      },
      {
        id: 'vv-aqueduct',
        title: 'Cerebral Aqueduct (of Sylvius)',
        subtitle: 'Midbrain CSF conduit',
        brainQuery: 'Aqueduct of midbrain',
        catalogId: 'midbrain',
        narration:
          'Slender channel traversing the midbrain surrounded by periaqueductal grey matter, connecting the third and fourth ventricles.',
        pearl:
          'Aqueductal stenosis is the most common congenital cause of obstructive (triventricular) hydrocephalus.',
      },
      {
        id: 'vv-4th',
        title: 'Fourth Ventricle',
        subtitle: 'Tent-shaped hindbrain ventricle between pons/medulla & cerebellum',
        brainQuery: 'Fourth ventricle',
        catalogId: 'pons',
        narration:
          'Empties into the subarachnoid space via the single median aperture (foramen of Magendie) and two lateral apertures (foramina of Luschka).',
        pearl:
          'CSF exits to the subarachnoid space and is reabsorbed by arachnoid granulations into the superior sagittal sinus.',
      },
      {
        id: 'vv-sss',
        title: 'Superior Sagittal Sinus',
        subtitle: 'Midline upper falx cerebri venous channel',
        brainQuery: 'Superior sagittal sinus',
        catalogId: 'frontal-lobe',
        narration:
          'Runs posteriorly along the attached superior border of the falx cerebri receiving bridging cortical veins and draining into the confluence of sinuses (and usually right transverse sinus).',
        pearl:
          'Tearing of bridging veins entering the superior sagittal sinus causes a crescent-shaped subdural haematoma.',
      },
      {
        id: 'vv-cavernous',
        title: 'Cavernous Sinus',
        subtitle: 'Paired venous sinus flanking the sella turcica',
        brainQuery: 'Cavernous sinus',
        narration:
          'Unique dural venous sinus traversed internally by the ICA and CN VI, with CN III, IV, V1, and V2 embedded in its lateral wall.',
        pearl:
          'First nerve affected in cavernous sinus thrombosis/compression is typically CN VI (abducens — lateral rectus palsy).',
      },
    ],
  },
  {
    id: 'cranial-nerves-brainstem',
    title: 'Brainstem Syndromes & Cranial Nerves (II–XII)',
    badge: 'CNS / Cranial Nerves',
    category: 'Head & Neck / CNS',
    categoryGroup: 'cns',
    description:
      'Inspect the ventral brainstem and cranial nerve exits with cortex peeled away to tie foramina, extraocular muscles, and palsy signs together.',
    accentColor: '#FBBF24',
    systemsConfig: {
      nervous: { visible: true, opacity: 1 },
    },
    neuroConfig: {
      cortexOpacity: 0.1,
      hemisphere: 'both',
      subLayers: {
        cortex: true,
        brainstem_cerebellum: true,
        cranial_nerves: true,
        arteries: true,
        tracts: false,
        deep_nuclei: false,
        ventricles: false,
        veins_sinuses: false,
        meninges_dura: false,
      },
    },
    stops: [
      {
        id: 'cn-2',
        title: 'Optic Nerve (CN II)',
        subtitle: 'Afferent limb of pupillary light reflex',
        brainQuery: 'Optic nerve (II)',
        narration:
          'Central CNS tract wrapped in all three meninges and CSF, entering the cranial cavity through the optic canal to decussate nasal retinal fibres at the optic chiasm.',
        pearl:
          'Optic nerve lesion → monocular blindness + relative afferent pupillary defect (Marcus Gunn pupil).',
      },
      {
        id: 'cn-4',
        title: 'Trochlear Nerve (CN IV)',
        subtitle: 'Only dorsal brainstem exit — superior oblique',
        brainQuery: 'Trochlear nerve (IV)',
        catalogId: 'midbrain',
        narration:
          'Arises below the inferior colliculus, exits the dorsal midbrain, decussates, and passes through the superior orbital fissure OUTSIDE the common tendinous ring.',
        pearl:
          'CN IV palsy causes vertical diplopia when looking down and in (classic difficulty walking downstairs).',
      },
      {
        id: 'cn-5',
        title: 'Trigeminal Nerve (CN V)',
        subtitle: 'Lateral pons — facial sensation & mastication',
        brainQuery: 'Motor root of trigeminal nerve',
        catalogId: 'pons',
        narration:
          'Emerges from the mid-lateral pons with a large sensory root (V1, V2, V3) and smaller motor root running strictly within V3 to muscles of mastication.',
        pearl:
          'Angle of the mandible and parotid skin are spared in isolated CN V lesions (supplied by Great Auricular Nerve, C2–C3).',
      },
      {
        id: 'cn-7',
        title: 'Facial Nerve (CN VII)',
        subtitle: 'Pontomedullary junction — facial expression & taste',
        brainQuery: 'Facial nerve (VII)',
        catalogId: 'pons',
        narration:
          'Exits the cerebellopontine angle into the internal acoustic meatus, giving off chorda tympani (anterior 2/3 tongue taste) before emerging via the stylomastoid foramen.',
        pearl:
          'LMN lesion (Bell palsy) paralyzes the entire ipsilateral face (cannot wrinkle forehead); UMN lesion spares the forehead due to bilateral innervation.',
      },
      {
        id: 'cn-12',
        title: 'Hypoglossal Nerve (CN XII)',
        subtitle: 'Preolivary sulcus — intrinsic & extrinsic tongue',
        brainQuery: 'Hypoglossal nerve (XII)',
        catalogId: 'medulla',
        narration:
          'Exits anteriorly between pyramid and olive, passes through the hypoglossal canal, and loops lateral to the carotid arteries into the tongue.',
        pearl:
          'CN XII lesion causes the protruded tongue to deviate TOWARD the side of the lesion ("licks the lesion").',
      },
      {
        id: 'cn-cb',
        title: 'Cerebellum & Peduncles',
        subtitle: 'Ipsilateral motor coordination & posture',
        catalogId: 'cerebellum',
        narration:
          'Occupies the posterior cranial fossa attached to midbrain (superior), pons (middle), and medulla (inferior peduncles) behind the fourth ventricle.',
        pearl:
          'Cerebellar signs are IPSILATERAL: VANISH / DANISH (Dysdiadochokinesia, Ataxia, Nystagmus, Intention tremor, Slurred speech, Hypotonia).',
      },
    ],
  },

  // ==================== THORAX & CVS (3 TOURS) ====================
  {
    id: 'heart-mediastinum',
    title: 'Heart, Great Vessels & Mediastinum',
    badge: 'Thorax / CVS & Respi',
    category: 'Thorax',
    categoryGroup: 'thorax',
    description:
      'Step through the middle and superior mediastinum with translucent lungs to master coronary dominance, aortic arch relations, and diaphragmatic hiatuses.',
    accentColor: '#DC2626',
    systemsConfig: {
      cardiovascular: { visible: true, opacity: 1 },
      respiratory: { visible: true, opacity: 0.55 },
      skeletal: { visible: true, opacity: 0.25 },
    },
    stops: [
      {
        id: 'thm-heart',
        title: 'Heart & Anterior Sternocostal Surface',
        subtitle: 'Middle mediastinum — apex at L 5th ICS MCL',
        catalogId: 'heart',
        narration:
          'The right ventricle forms most of the anterior sternocostal surface, while the left atrium forms the posterior base directly anterior to the esophagus.',
        pearl:
          'LAD ("widow-maker") supplies anterior LV wall & anterior 2/3 interventricular septum; auscultate Mitral at L 5th ICS midclavicular line.',
      },
      {
        id: 'thm-aorta',
        title: 'Aortic Arch & Superior Mediastinum',
        subtitle: 'T4/T5 sternal angle plane (Angle of Louis)',
        catalogId: 'aorta',
        narration:
          'Gives off 3 branches right-to-left: Brachiocephalic trunk, Left common carotid, and Left subclavian artery. The left recurrent laryngeal nerve hooks directly beneath the arch.',
        pearl:
          'Aortic arch aneurysm compresses the left recurrent laryngeal nerve → hoarseness (Ortner syndrome).',
      },
      {
        id: 'thm-trachea',
        title: 'Trachea, Carina & Primary Bronchi',
        subtitle: 'Bifurcation at T4/T5 sternal angle',
        catalogId: 'trachea-bronchi',
        narration:
          'Reinforced by 16–20 C-shaped hyaline cartilage rings; divides at the carina into the shorter, wider, more vertical right main bronchus and longer left main bronchus.',
        pearl:
          'Aspirated foreign bodies lodge preferentially in the RIGHT main bronchus (and right lower lobe superior segment when supine).',
      },
      {
        id: 'thm-diaphragm',
        title: 'Thoracic Diaphragm & Hiatus Levels',
        subtitle: 'Primary inspiratory dome (C3, C4, C5)',
        catalogId: 'diaphragm',
        narration:
          'Musculotendinous partition whose right dome sits slightly higher due to the liver; transmits major thoracoabdominal structures through 3 classic vertebral openings.',
        pearl:
          '"I Ate 10 Eggs At 12": IVC at T8 (central tendon), Esophagus + vagi at T10 (right crus), Aorta + thoracic duct + azygos at T12.',
      },
    ],
  },
  {
    id: 'respiratory-lobes-airways',
    title: 'Bronchial Tree, 5 Lung Lobes & Pleura',
    badge: 'Thorax / Respiratory',
    category: 'Thorax',
    categoryGroup: 'thorax',
    description:
      'Trace airflow from larynx and carina into each distinct pulmonary lobe, mastering fissures, hilum arrangement, and pleural recesses.',
    accentColor: '#EC8FA3',
    systemsConfig: {
      respiratory: { visible: true, opacity: 1 },
      skeletal: { visible: true, opacity: 0.25 },
      cardiovascular: { visible: true, opacity: 0.35 },
    },
    stops: [
      {
        id: 'rsp-trachea',
        title: 'Larynx, Trachea & Carina',
        subtitle: 'C4–T4/T5 conducting airway',
        catalogId: 'trachea-bronchi',
        narration:
          'Continues inferiorly from the cricoid cartilage (C6) anterior to the oesophagus, splitting at the carina (T4/T5 sternal angle) into right and left primary bronchi.',
        pearl:
          'Look for C-shaped hyaline cartilage rings anteriorly and smooth trachealis muscle posteriorly.',
      },
      {
        id: 'rsp-rul',
        title: 'Right Lung — Superior Lobe',
        subtitle: 'Apical, posterior & anterior segments',
        catalogId: 'right-lung-superior',
        narration:
          'Projects 1 inch above the medial third of the clavicle into the root of the neck, bounded below by the horizontal fissure (4th costal cartilage).',
        pearl:
          'Apical (Pancoast) tumours invade C8–T1 brachial plexus + sympathetic chain → ulnar clawing & ipsilateral Horner syndrome.',
      },
      {
        id: 'rsp-rml',
        title: 'Right Lung — Middle Lobe',
        subtitle: 'Unique to right lung — lateral & medial segments',
        catalogId: 'right-lung-middle',
        narration:
          'Wedge-shaped anterior lobe nestled strictly between the horizontal fissure superiorly and oblique fissure inferoposteriorly, abutting the right heart border.',
        pearl:
          'Right middle lobe consolidation obscures the RIGHT heart border on a PA chest X-ray (silhouette sign).',
      },
      {
        id: 'rsp-rll',
        title: 'Right Lung — Inferior Lobe',
        subtitle: 'Posterior & basal chest auscultation zone',
        catalogId: 'right-lung-inferior',
        narration:
          'Large posterior-basal lobe separated by the oblique fissure (6th rib anteriorly to T3/T4 spinous process posteriorly).',
        pearl:
          'Superior segment of the right lower lobe is the classic aspiration pneumonia site in supine patients.',
      },
      {
        id: 'rsp-lul',
        title: 'Left Lung — Superior Lobe & Lingula',
        subtitle: 'Cardiac notch & left heart border',
        catalogId: 'left-lung-superior',
        narration:
          'The left lung has only 2 lobes (oblique fissure only). The lingula projects below the cardiac notch as the left-sided homologue of the right middle lobe.',
        pearl:
          'Lingular consolidation obscures the LEFT heart border on a PA chest X-ray.',
      },
      {
        id: 'rsp-diaphragm',
        title: 'Diaphragm & Costodiaphragmatic Recess',
        subtitle: 'Primary inspiratory muscle & pleural reserve',
        catalogId: 'diaphragm',
        narration:
          'Supplied by phrenic nerves (C3–C5); during deep inspiration the lower lung borders descend into the costodiaphragmatic recesses.',
        pearl:
          'Surface outline (visceral pleura): midclavicular 6th rib, midaxillary 8th rib, scapular 10th rib (parietal pleura sits 2 ribs lower).',
      },
    ],
  },
  {
    id: 'coronary-systemic-circulation',
    title: 'Cardiac Chambers, Coronary & Caval Vessels',
    badge: 'Thorax / CVS Detail',
    category: 'Thorax',
    categoryGroup: 'thorax',
    description:
      'Zoom into the real Z-Anatomy cardiovascular tree to inspect the left ventricle, coronary arteries, aortic arch, great veins, and upper-limb arterial outflow.',
    accentColor: '#EF4444',
    systemsConfig: {
      cardiovascular: { visible: true, opacity: 1 },
      skeletal: { visible: true, opacity: 0.2 },
    },
    stops: [
      {
        id: 'cvs-lv',
        title: 'Left Ventricle & Cardiac Apex',
        subtitle: 'Thick-walled systemic pump (5th L ICS MCL)',
        systemMeshQuery: 'left ventricle',
        catalogId: 'heart',
        narration:
          'Oval in cross-section with markedly thicker myocardium than the right ventricle, housing only two papillary muscles (anterior and posterior — no septal papillary muscle).',
        pearl:
          'The cardiac apex is formed exclusively by the left ventricle and lies at the left 5th intercostal space, midclavicular line.',
      },
      {
        id: 'cvs-coronary',
        title: 'Coronary Arteries',
        subtitle: 'Origin from ascending aortic sinuses',
        systemMeshQuery: 'coronary artery',
        catalogId: 'heart',
        narration:
          'Arise directly above the aortic valve cusps and perfuse the myocardium predominantly during ventricular diastole; venous blood returns via the coronary sinus.',
        pearl:
          'Coronary dominance (~85% right) is determined strictly by which artery supplies the posterior descending artery (PDA).',
      },
      {
        id: 'cvs-aorta',
        title: 'Aorta & Major Branches',
        subtitle: 'Elastic conduit artery (ascending → arch → descending)',
        catalogId: 'aorta',
        narration:
          'Distributes pressurized oxygenated blood throughout the systemic circulation; Windkessel elastic recoil maintains diastolic coronary perfusion.',
        pearl:
          'Unpaired abdominal aortic visceral branches: Coeliac trunk (T12), SMA (L1), IMA (L3); bifurcation at L4.',
      },
      {
        id: 'cvs-vc',
        title: 'Superior & Inferior Vena Cava',
        subtitle: 'High-capacitance systemic venous return',
        catalogId: 'vena-cava',
        narration:
          'Return deoxygenated blood from supradiaphragmatic (SVC) and infradiaphragmatic (IVC) compartments directly into the right atrium.',
        pearl:
          'IVC pierces the central tendon of the diaphragm at T8 accompanied by the right phrenic nerve.',
      },
      {
        id: 'cvs-brachial',
        title: 'Brachial Artery',
        subtitle: 'Primary arterial trunk of the arm & cubital fossa',
        systemMeshQuery: 'brachial artery',
        catalogId: 'aorta',
        narration:
          'Continuation of the axillary artery descending medial to biceps brachii and bifurcating into radial and ulnar arteries at the neck of the radius.',
        pearl:
          'In the cubital fossa ("My Bottom Turn Red" medial → lateral): Median nerve, Brachial artery, Tendon of biceps, Radial nerve.',
      },
    ],
  },

  // ==================== ABDOMEN & RENAL (3 TOURS) ====================
  {
    id: 'abdomen-git-urs',
    title: 'Hepatobiliary, GI Tract & Renal System',
    badge: 'Abdomen / GIT & URS',
    category: 'Abdomen & Pelvis',
    categoryGroup: 'abdomen',
    description:
      'Explore intraperitoneal foregut/midgut/hindgut organs and retroperitoneal renal anatomy with classic portal hypertension and ureteric stone landmarks.',
    accentColor: '#B4653F',
    systemsConfig: {
      digestive: { visible: true, opacity: 1 },
      urinary: { visible: true, opacity: 1 },
      cardiovascular: { visible: true, opacity: 0.45 },
      skeletal: { visible: true, opacity: 0.2 },
    },
    stops: [
      {
        id: 'abd-liver',
        title: 'Liver, Gallbladder & Portal Triad',
        subtitle: 'Right upper quadrant & Calot triangle',
        catalogId: 'gallbladder-biliary',
        narration:
          'The liver receives dual inflow (~75% portal vein, ~25% hepatic artery proper), while the emerald gallbladder stores bile beneath the right lobe and drains via the cystic duct into the Common Bile Duct.',
        pearl:
          'Positive Murphy sign tests acute cholecystitis at the right 9th costal cartilage; Calot triangle houses the cystic artery.',
      },
      {
        id: 'abd-pancreas',
        title: 'Pancreas, Duodenal C-Loop & Stomach',
        subtitle: 'Foregut–midgut junction across transpyloric plane (L1)',
        catalogId: 'pancreas-duodenum',
        narration:
          'The retroperitoneal pancreatic head nests snugly inside the C-loop of the duodenum while its tail reaches the splenic hilum; the common bile duct pierces posteromedial D2 at the ampulla of Vater.',
        pearl:
          'Pancreatic head malignancy causes painless progressive obstructive jaundice + palpable gallbladder (Courvoisier law); posterior D1 ulcer erodes the Gastroduodenal Artery.',
      },
      {
        id: 'abd-intestines',
        title: 'Large Intestine, Appendix & Small Bowel',
        subtitle: 'SMA (midgut) & IMA (hindgut) territories',
        catalogId: 'large-intestine',
        narration:
          'Coiled jejunum and ileum are framed peripherally by the haustrated colon — starting at the caecum & vermiform appendix in the RIF and ending in the pelvic rectum.',
        pearl:
          'Ischaemic colitis targets watershed zones: Griffith point (splenic flexure — SMA/IMA) and Sudeck point (rectosigmoid); acute appendicitis localizes to McBurney point.',
      },
      {
        id: 'abd-kidneys',
        title: 'Kidneys, Ureters & Urinary Bladder',
        subtitle: 'Retroperitoneal T11–L3 & 3 ureteric constrictions',
        catalogId: 'ureters',
        narration:
          'The right kidney lies 1–2 cm lower due to the liver; bilateral ureters descend anterior to psoas, cross the common iliac bifurcation at the pelvic brim, and enter the bladder trigone obliquely.',
        pearl:
          'Renal hilum anterior → posterior: Vein – Artery – Pelvis ("VAP"). Renal colic stones lodge at UPJ, pelvic brim, and UVJ.',
      },
    ],
  },
  {
    id: 'foregut-midgut-hindgut',
    title: 'Foregut, Midgut & Hindgut — Complete GIT',
    badge: 'Abdomen / GIT',
    category: 'Abdomen & Pelvis',
    categoryGroup: 'abdomen',
    description:
      'Follow the full alimentary tract from oesophagus to colon, mapping embryonic divisions directly to their unpaired aortic blood supply.',
    accentColor: '#D9855C',
    systemsConfig: {
      digestive: { visible: true, opacity: 1 },
      cardiovascular: { visible: true, opacity: 0.4 },
      skeletal: { visible: true, opacity: 0.18 },
    },
    stops: [
      {
        id: 'git-oesophagus',
        title: 'Oesophagus',
        subtitle: 'Foregut muscular conduit (C6 → T10 hiatus)',
        catalogId: 'oesophagus',
        narration:
          'Begins at the inferior border of the cricoid cartilage (C6), descends behind the trachea, and pierces the right crus of the diaphragm at T10.',
        pearl:
          'Histology muscularis externa: upper 1/3 skeletal, middle 1/3 mixed, lower 1/3 smooth muscle.',
      },
      {
        id: 'git-stomach',
        title: 'Stomach',
        subtitle: 'Cardia, fundus, body & pylorus (coeliac supply)',
        catalogId: 'stomach',
        narration:
          'Rests posteriorly on the stomach bed and features a unique 3-layered muscularis externa (inner oblique, middle circular, outer longitudinal).',
        pearl:
          'Short gastric arteries (~6 branches from splenic artery) travel in the gastrosplenic ligament to supply the fundus.',
      },
      {
        id: 'git-liver',
        title: 'Liver & Porta Hepatis',
        subtitle: 'Largest intraperitoneal gland & bare area',
        catalogId: 'liver',
        narration:
          'Suspended beneath the diaphragm by falciform, coronary, and triangular ligaments. The porta hepatis sits between the caudate (posterosuperior) and quadrate (anteroinferior) lobes.',
        pearl:
          'Ligamentum teres = left umbilical vein remnant; Ligamentum venosum = ductus venosus remnant.',
      },
      {
        id: 'git-duod',
        title: 'Pancreas & Duodenum',
        subtitle: 'Foregut–midgut transition at ampulla of Vater (D2)',
        catalogId: 'pancreas-duodenum',
        narration:
          'Supra-ampullary duodenum is foregut (superior pancreaticoduodenal a.); infra-ampullary duodenum is midgut (inferior pancreaticoduodenal a.).',
        pearl:
          'Ligament of Treitz marks the duodenojejunal flexure — separating upper from lower GI bleeding.',
      },
      {
        id: 'git-spleen',
        title: 'Spleen',
        subtitle: 'Left hypochondrium beneath ribs 9–11',
        catalogId: 'spleen',
        narration:
          'Intraperitoneal lymphoid organ lying along the long axis of the left 10th rib, connected to stomach (gastrosplenic ligament) and left kidney (splenorenal ligament).',
        pearl:
          'Histology red pulp: Cords of Billroth (reticular CT) + venous sinusoids lined by elongated stave cells.',
      },
      {
        id: 'git-colon',
        title: 'Large Intestine (Midgut & Hindgut)',
        subtitle: 'SMA (proximal 2/3 transverse) → IMA (distal)',
        catalogId: 'large-intestine',
        narration:
          'Extends from caecum and appendix (midgut) through ascending, transverse, descending, and sigmoid colon to the rectum and anal canal (hindgut).',
        pearl:
          'Sigmoid colon hangs on an inverted V-shaped mesocolon and transitions to the rectum at the S3 vertebral level.',
      },
    ],
  },
  {
    id: 'retroperitoneum-urinary',
    title: 'Retroperitoneal Urinary Tract & Renal Anatomy',
    badge: 'Abdomen / Renal',
    category: 'Abdomen & Pelvis',
    categoryGroup: 'abdomen',
    description:
      'Isolate the kidneys, ureters, and urinary bladder alongside the aorta and IVC to nail hilum asymmetry, nutcracker syndrome, and stone impaction sites.',
    accentColor: '#93513D',
    systemsConfig: {
      urinary: { visible: true, opacity: 1 },
      cardiovascular: { visible: true, opacity: 0.65 },
      skeletal: { visible: true, opacity: 0.22 },
    },
    stops: [
      {
        id: 'urs-rkid',
        title: 'Right Kidney',
        subtitle: 'Slightly lower beneath the liver (12th rib)',
        catalogId: 'right-kidney',
        narration:
          'Enclosed in fibrous renal capsule, perirenal fat, and Gerota fascia. Relates medially to the IVC, right suprarenal gland, and 2nd part of duodenum.',
        pearl:
          'Right renal artery is LONGER (passes behind IVC); right renal hilum lies BELOW the transpyloric plane (L1).',
      },
      {
        id: 'urs-lkid',
        title: 'Left Kidney',
        subtitle: 'Higher position (11th & 12th ribs)',
        catalogId: 'left-kidney',
        narration:
          'Relates anteriorly to left suprarenal gland, pancreatic tail, splenic flexure/vessels, and descending colon.',
        pearl:
          'Left renal vein is LONGER (passes between SMA and abdominal aorta — compression causes nutcracker syndrome).',
      },
      {
        id: 'urs-ureters',
        title: 'Bilateral Ureters',
        subtitle: 'Retroperitoneal course over psoas major',
        catalogId: 'ureters',
        narration:
          'Descend on psoas major, cross the common iliac bifurcation at the pelvic brim, and run obliquely through the bladder wall to prevent vesicoureteric reflux.',
        pearl:
          'Three narrowings where renal stones lodge: pelviureteric junction (UPJ), pelvic brim, and vesicoureteric junction (UVJ).',
      },
      {
        id: 'urs-bladder',
        title: 'Urinary Bladder & Trigone',
        subtitle: 'Distensible pelvic reservoir lined by urothelium',
        catalogId: 'urinary-bladder',
        narration:
          'Lies behind the pubic symphysis in the anterior pelvis. Its epithelial lining is endodermal EXCEPT the posterior trigone, which is mesodermal.',
        pearl:
          'Urothelium thickness: Ureter = 3–5 layers, Urinary bladder = up to 6 layers, Urethra = 4–5 layers.',
      },
    ],
  },

  // ==================== MSK & LIMBS (3 TOURS) ====================
  {
    id: 'limb-msk',
    title: 'Upper & Lower Limb MSK Landmarks',
    badge: 'MSK / Limbs',
    category: 'Musculoskeletal',
    categoryGroup: 'msk',
    description:
      'Master humeral and lower-limb fracture nerve injuries, rotator cuff abduction, and neurovascular triangles across both limbs.',
    accentColor: '#4F86E8',
    systemsConfig: {
      skeletal: { visible: true, opacity: 1 },
      muscular: { visible: true, opacity: 0.45 },
      nervous: { visible: true, opacity: 0.8 },
    },
    stops: [
      {
        id: 'msk-upper-bones',
        title: 'Humerus, Clavicle & Forearm Skeleton',
        subtitle: 'Classic upper-limb fracture–nerve map',
        catalogId: 'upper-limb-bones',
        narration:
          'Three humeral fracture zones endanger three distinct nerves in direct bony contact: surgical neck (axillary), midshaft radial groove (radial), and medial epicondyle (ulnar).',
        pearl:
          'Midshaft humeral fracture injures the radial nerve in the spiral groove → wrist drop + 1st dorsal web space sensory loss (triceps usually spared).',
      },
      {
        id: 'msk-deltoid',
        title: 'Deltoid, Rotator Cuff & Arm Compartments',
        subtitle: 'Quadrangular space & shoulder abduction',
        catalogId: 'deltoid-arm-muscles',
        narration:
          'Supraspinatus initiates abduction (0°–15°) before deltoid (axillary nerve C5–C6) takes over from 15°–90°; biceps brachii is the chief supinator of the flexed forearm.',
        pearl:
          'Anterior shoulder dislocation injures the axillary nerve → flattened deltoid contour + "regimental badge" lateral shoulder anesthesia.',
      },
      {
        id: 'msk-lower-bones',
        title: 'Femur, Hip & Lower Limb Skeleton',
        subtitle: 'AVN risk & fibular neck common peroneal nerve',
        catalogId: 'lower-limb-bones',
        narration:
          'Intracapsular femoral neck fractures threaten retinacular vessels from the medial femoral circumflex artery; distally, the common fibular nerve wraps superficially around the fibular neck.',
        pearl:
          'Fibular neck fracture → common fibular nerve palsy: foot drop, steppage gait, loss of ankle dorsiflexion and eversion.',
      },
      {
        id: 'msk-quads',
        title: 'Quadriceps Femoris & Femoral Triangle',
        subtitle: 'Anterior thigh extensors (femoral nerve L2–L4)',
        catalogId: 'quadriceps-femoris',
        narration:
          'Primary extensor of the knee joint inserting via the patellar tendon onto the tibial tuberosity. Superomedially lies the femoral triangle (NAVEL lateral → medial).',
        pearl:
          'Patellar tendon reflex tests L3–L4 (predominantly L4) via the femoral nerve; Achilles ankle jerk tests S1–S2 via the tibial nerve.',
      },
    ],
  },
  {
    id: 'axial-skeleton-spine-skull',
    title: 'Skull, Cervical Spine & Thoracic Cage',
    badge: 'MSK / Axial',
    category: 'Musculoskeletal',
    categoryGroup: 'msk',
    description:
      'Tour the axial skeleton from cranial base foramina and mandible to cervical vertebrae, sternal angle landmarks, and the bony pelvis.',
    accentColor: '#94A3B8',
    systemsConfig: {
      skeletal: { visible: true, opacity: 1 },
      nervous: { visible: true, opacity: 0.35 },
    },
    stops: [
      {
        id: 'ax-cranium',
        title: 'Cranium & Skull Base',
        subtitle: 'Anterior, middle & posterior cranial fossae',
        catalogId: 'cranium',
        narration:
          'Houses the brain and transmits cranial nerves and great vessels. The sphenoid bone forms the central wedge of the middle cranial fossa with the sella turcica cradling the pituitary gland.',
        pearl:
          'Middle cranial fossa openings: foramen rotundum (V2), foramen ovale (V3), foramen spinosum (MMA), carotid canal (ICA).',
      },
      {
        id: 'ax-mandible',
        title: 'Mandible & Mental Foramen',
        subtitle: 'Lower jaw & inferior alveolar/mental landmark',
        systemMeshQuery: 'mandible',
        catalogId: 'cranium',
        narration:
          'Movable U-shaped facial bone whose body bounds the submandibular triangle inferiorly and transmits the mental nerve and vessels anterolaterally.',
        pearl:
          'Classic exam trap: the mandible does NOT form any part of the hard palate (formed by maxilla + palatine horizontal plate).',
      },
      {
        id: 'ax-spine',
        title: 'Vertebral Column & Cervical Vertebrae',
        subtitle: '33 vertebrae across 5 regions',
        catalogId: 'vertebral-column',
        narration:
          'Protects the spinal cord and transmits spinal nerves via intervertebral foramina. Typical cervical vertebrae (C3–C6) carry the vertebral artery in the foramen transversarium.',
        pearl:
          'Atlas (C1) has NO body and NO spinous process; Axis (C2) dens forms the pivot atlanto-axial joint for head rotation.',
      },
      {
        id: 'ax-sternum',
        title: 'Sternum & Thoracic Cage',
        subtitle: 'Sternal angle (Angle of Louis) at T4/T5',
        systemMeshQuery: 'sternum',
        catalogId: 'thoracic-cage',
        narration:
          'Midline anterior plate articulating with clavicles and costal cartilages 1–7. True ribs = 1–7, false ribs = 8–10, floating ribs = 11–12.',
        pearl:
          'The 2nd costal cartilage meets the sternal angle (T4/T5) — the starting point for counting ribs clinically.',
      },
      {
        id: 'ax-pelvis',
        title: 'Pelvic Girdle & Sciatic Foramina',
        subtitle: 'Weight transmission & gluteal neurovascular gateways',
        catalogId: 'pelvic-girdle',
        narration:
          'Formed by paired hip bones (ilium, ischium, pubis) and sacrum, defining the greater and lesser sciatic foramina posteriorly.',
        pearl:
          'Pudendal nerve & internal pudendal vessels exit via the GREATER sciatic foramen and re-enter the perineum via the LESSER sciatic foramen.',
      },
    ],
  },
  {
    id: 'upper-lower-limb-dissection',
    title: 'Upper & Lower Limb Osteology & Nerve Injuries',
    badge: 'MSK / Bones & Nerves',
    category: 'Musculoskeletal',
    categoryGroup: 'msk',
    description:
      'Jump bone-by-bone across the real Z-Anatomy skeleton and superficial muscles to lock in spotter landmarks, tuberosities, and fracture-nerve pairs.',
    accentColor: '#60A5FA',
    systemsConfig: {
      skeletal: { visible: true, opacity: 1 },
      muscular: { visible: true, opacity: 0.35 },
      nervous: { visible: true, opacity: 0.55 },
    },
    stops: [
      {
        id: 'uld-scapula',
        title: 'Scapula',
        subtitle: 'Acromion (AC joint) & glenoid cavity',
        systemMeshQuery: 'scapula',
        catalogId: 'upper-limb-bones',
        narration:
          'Flat triangular bone of the pectoral girdle anchoring the rotator cuff muscles and linking the clavicle laterally to the humeral head.',
        pearl:
          'Scapular fractures usually indicate severe high-energy trauma because the bone is heavily padded by muscle.',
      },
      {
        id: 'uld-humerus',
        title: 'Humerus',
        subtitle: 'Surgical neck, spiral groove & medial epicondyle',
        systemMeshQuery: 'humerus',
        catalogId: 'upper-limb-bones',
        narration:
          'Articulates proximally at the glenohumeral joint and distally with the radius (capitulum) and ulna (trochlea).',
        pearl:
          'Surgical neck = Axillary n. + circumflex humeral a.; Radial groove = Radial n. + profunda brachii a.; Medial epicondyle = Ulnar n.',
      },
      {
        id: 'uld-radius',
        title: 'Radius & Ulna',
        subtitle: 'Pronation-supination pivot & forearm tuberosities',
        systemMeshQuery: 'radius',
        catalogId: 'upper-limb-bones',
        narration:
          'The disc-shaped radial head rotates inside the annular ligament against the radial notch of the ulna, while the ulna stabilizes the hinge elbow joint via its trochlear notch.',
        pearl:
          'Ulna HEAD is distal; Radius HEAD is proximal. Radial tuberosity = Biceps brachii; Ulnar tuberosity = Brachialis.',
      },
      {
        id: 'uld-biceps',
        title: 'Biceps Brachii & Cubital Fossa',
        subtitle: 'Anterior arm flexor & strongest supinator',
        systemMeshQuery: 'biceps brachii',
        catalogId: 'deltoid-arm-muscles',
        narration:
          'Long head arises from supraglenoid tubercle; short head from coracoid process. Inserts onto radial tuberosity and bicipital aponeurosis.',
        pearl:
          'The bicipital aponeurosis roofs the cubital fossa, shielding the brachial artery and median nerve during venepuncture.',
      },
      {
        id: 'uld-femur',
        title: 'Femur',
        subtitle: 'Head, neck, trochanters & linea aspera',
        systemMeshQuery: 'femur',
        catalogId: 'lower-limb-bones',
        narration:
          'Largest and strongest bone in the body, transferring pelvic load from the acetabulum down to the tibial plateau at the knee.',
        pearl:
          'Intertrochanteric LINE is anterior; intertrochanteric CREST is posterior. Intracapsular neck fracture threatens medial femoral circumflex AVN.',
      },
      {
        id: 'uld-tibia',
        title: 'Tibia & Fibular Neck',
        subtitle: 'Weight-bearing medial leg bone & medial malleolus',
        systemMeshQuery: 'tibia',
        catalogId: 'lower-limb-bones',
        narration:
          'Flat tibial plateau receives femoral condyles; tibial tuberosity anchors the patellar tendon; distal end forms the medial malleolus.',
        pearl:
          'Orient tibia with 3 cues: 2 condyles superiorly, tibial tuberosity anteriorly, medial malleolus inferiorly and medially.',
      },
    ],
  },
];
