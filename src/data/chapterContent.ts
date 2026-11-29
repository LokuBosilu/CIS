export type LensId = 'neural' | 'fuzzy' | 'evolutionary';

export type DrawerSectionId =
  | 'overview'
  | 'artifact'
  | 'pillars'
  | 'chapters'
  | 'connect'
  | 'programmes'
  | 'join';

export interface SignalLens {
  id: LensId;
  label: string;
  shortLabel: string;
  descriptor: string;
  shaderMode: number;
  primaryHex: string;
  accentHex: string;
  frequencyHz: string;
}

export const SIGNAL_LENSES: Record<LensId, SignalLens> = {
  neural: {
    id: 'neural',
    label: 'Neural Networks',
    shortLabel: 'Neural',
    descriptor: 'Synaptic layer propagation across cortical clusters',
    shaderMode: 0,
    primaryHex: '#009FE3',
    accentHex: '#7DD3FC',
    frequencyHz: '14.2 Hz',
  },
  fuzzy: {
    id: 'fuzzy',
    label: 'Fuzzy Logic',
    shortLabel: 'Fuzzy',
    descriptor: 'Continuous membership fields and adaptive inference',
    shaderMode: 1,
    primaryHex: '#0277BD',
    accentHex: '#38BDF8',
    frequencyHz: '8.6 Hz',
  },
  evolutionary: {
    id: 'evolutionary',
    label: 'Evolutionary Computation',
    shortLabel: 'Evolutionary',
    descriptor: 'Swarm convergence and multi-objective optimization',
    shaderMode: 2,
    primaryHex: '#03395E',
    accentHex: '#00A3E0',
    frequencyHz: '21.4 Hz',
  },
};

export interface NavItem {
  id: DrawerSectionId;
  label: string;
}

export const TOP_NAV_ITEMS: NavItem[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'artifact', label: 'Artifact' },
  { id: 'pillars', label: 'CIS Pillars' },
  { id: 'chapters', label: 'Chapters' },
  { id: 'connect', label: 'Connect' },
];

export interface Milestone {
  date: string;
  title: string;
  detail: string;
}

export const CHAPTER_MILESTONES: Milestone[] = [
  {
    date: '24 Oct 2024',
    title: 'The AI Talk',
    detail: 'Initial chapter announcement & technical AI dialogue at IIT Colombo.',
  },
  {
    date: '22 Jan 2025',
    title: 'Inception 2025',
    detail: 'Official inauguration of the IEEE CIS Student Branch Chapter (CIS11).',
  },
];

export interface DrawerContent {
  eyebrow: string;
  title: string;
  summary: string;
  items: { heading: string; body: string; meta?: string }[];
  primaryActionLabel?: string;
  primaryActionTarget?: DrawerSectionId;
}

export const DRAWER_CONTENT: Record<DrawerSectionId, DrawerContent> = {
  overview: {
    eyebrow: 'IEEE CIS Student Branch Chapter · CIS11',
    title: 'Computational Intelligence at IIT Colombo',
    summary:
      'Anchored at the Informatics Institute of Technology School of Computing in Colombo under IEEE Region 10 and the IEEE Sri Lanka Section, the chapter connects undergraduates with research, applied machine learning, and global technical leadership.',
    items: [
      {
        heading: 'Chapter Mandate',
        body: 'Bridge theory and practice across artificial intelligence, machine learning, and computational intelligence through peer-led engineering.',
        meta: 'IEEE Region 10 · Sri Lanka Section',
      },
      {
        heading: 'Hands-On Ecosystem',
        body: 'Technical workshops, industry company visits, research reading circles, and inter-university algorithmic competitions.',
        meta: 'IIT School of Computing, Colombo',
      },
      {
        heading: 'Founding Milestones',
        body: 'Introduced via The AI Talk on 24 Oct 2024 and formally inaugurated during Inception 2025 on 22 Jan 2025.',
        meta: '2024 — 2025 Cohort',
      },
    ],
    primaryActionLabel: 'Explore Flagship Programmes',
    primaryActionTarget: 'programmes',
  },
  artifact: {
    eyebrow: 'Interactive 3D Visualization',
    title: 'Volumetric Neural Point-Cloud Artifact',
    summary:
      'Constructed in real time from luminous IEEE CIS blue light nodes arranged across cortical hemispheres, subcortical pathways, cerebellum, and orbital signal filaments.',
    items: [
      {
        heading: 'Drag to Orbit & Inspect',
        body: 'Click and drag anywhere across the focal canvas to tilt and rotate the volumetric structure with smooth physical damping.',
      },
      {
        heading: 'Hover & Pulse Propagation',
        body: 'Move your pointer near the structure to excite local nodes, or click to emit a radial luminous blue signal wave.',
      },
      {
        heading: 'Replay Assembly & Signal Lenses',
        body: 'Switch between Neural, Fuzzy, and Evolutionary lenses or replay the inward edge-to-cortex assembly sequence anytime.',
      },
    ],
    primaryActionLabel: 'Join IEEE CIS (@ieeecisiit)',
    primaryActionTarget: 'join',
  },
  pillars: {
    eyebrow: 'IEEE Computational Intelligence Society',
    title: 'Three Core Technical Pillars',
    summary:
      'Aligned with the global IEEE Computational Intelligence Society taxonomy, chapter tracks focus on nature-inspired computing paradigms.',
    items: [
      {
        heading: '01. Neural Networks & Deep Learning',
        body: 'Representation learning, computer vision, transformers, and neuromorphic architectures explored through build labs.',
        meta: 'Neural Lens · 14.2 Hz',
      },
      {
        heading: '02. Fuzzy Systems & Approximate Reasoning',
        body: 'Interpretable control systems, uncertainty modeling, and hybrid neuro-fuzzy inference pipelines.',
        meta: 'Fuzzy Lens · 8.6 Hz',
      },
      {
        heading: '03. Evolutionary & Swarm Computation',
        body: 'Genetic algorithms, multi-objective optimization, and swarm intelligence for complex real-world search spaces.',
        meta: 'Evolutionary Lens · 21.4 Hz',
      },
    ],
    primaryActionLabel: 'Explore Flagship Programmes',
    primaryActionTarget: 'programmes',
  },
  chapters: {
    eyebrow: 'Chapter Directory & Milestones',
    title: 'IIT Student Branch Chapter (CIS11)',
    summary:
      'Operating within the Informatics Institute of Technology Student Branch, collaborating across IEEE Sri Lanka Section technical societies.',
    items: [
      {
        heading: '24 Oct 2024 · The AI Talk',
        body: 'First public chapter announcement session introducing computational intelligence pathways to IIT computing students.',
        meta: 'Announcement Milestone',
      },
      {
        heading: '22 Jan 2025 · Inception 2025',
        body: 'Inaugural assembly establishing chapter leadership, student membership onboarding, and the annual technical calendar.',
        meta: 'Chapter Inauguration',
      },
      {
        heading: 'Colombo Industry & Research Links',
        body: 'Curated company visits and technical mentorship bridging Sri Lankan AI engineering teams with undergraduate researchers.',
        meta: 'IEEE Region 10 · CIS11',
      },
    ],
    primaryActionLabel: 'Connect with @ieeecisiit',
    primaryActionTarget: 'connect',
  },
  programmes: {
    eyebrow: 'Flagship Programmes',
    title: 'Workshops, Visits & Competitions',
    summary:
      'From foundational AI literacy to competitive ML engineering, our chapter calendar builds practical depth for every year of study.',
    items: [
      {
        heading: 'The AI Talk Series',
        body: 'Practitioner-led technical dialogues unpacking modern neural architectures, applied ML systems, and research careers.',
        meta: 'Launched 24 Oct 2024',
      },
      {
        heading: 'Inception 2025 & Build Workshops',
        body: 'Hands-on PyTorch, model evaluation, and computational intelligence labs following our January 2025 inauguration.',
        meta: 'Inaugurated 22 Jan 2025',
      },
      {
        heading: 'Company Visits & Datathons',
        body: 'Guided engineering site visits in Colombo alongside competitive machine learning sprints and IEEE Region 10 challenges.',
        meta: 'Annual Chapter Track',
      },
    ],
    primaryActionLabel: 'Join IEEE CIS (@ieeecisiit)',
    primaryActionTarget: 'join',
  },
  connect: {
    eyebrow: 'Chapter Channels',
    title: 'Connect with IEEE CIS IIT',
    summary:
      'Stay updated on upcoming workshops, research spotlights, company visits, and competition teams at IIT Colombo.',
    items: [
      {
        heading: 'Official Chapter Handle',
        body: 'Follow chapter announcements, event recaps, and technical spotlights via @ieeecisiit across IEEE IIT student channels.',
        meta: '@ieeecisiit',
      },
      {
        heading: 'Campus Presence',
        body: 'Informatics Institute of Technology (IIT), School of Computing, Colombo, Sri Lanka.',
        meta: 'CIS11 · Sri Lanka Section',
      },
      {
        heading: 'IEEE Region 10 Affiliation',
        body: 'Part of the IEEE Computational Intelligence Society Student Branch network in Asia-Pacific Region 10.',
        meta: 'IEEE CIS Global Network',
      },
    ],
    primaryActionLabel: 'Join IEEE CIS (@ieeecisiit)',
    primaryActionTarget: 'join',
  },
  join: {
    eyebrow: 'Membership & Involvement',
    title: 'Join IEEE CIS at IIT Colombo',
    summary:
      'Open to IIT undergraduates passionate about neural networks, fuzzy systems, evolutionary algorithms, and applied AI engineering.',
    items: [
      {
        heading: 'Step 1 · IEEE Student & CIS Membership',
        body: 'Activate your IEEE Student Membership and add the Computational Intelligence Society (CIS) society affiliation (Code: CIS11).',
        meta: 'IEEE Member Portal',
      },
      {
        heading: 'Step 2 · Engage with @ieeecisiit',
        body: 'Join chapter onboarding drives at IIT Colombo to participate in technical committees, workshops, and competition squads.',
        meta: '@ieeecisiit',
      },
      {
        heading: 'Step 3 · Build, Visit & Compete',
        body: 'Contribute to chapter research groups, attend Colombo AI company visits, and represent IIT in IEEE Region 10 hackathons.',
        meta: 'IIT School of Computing',
      },
    ],
  },
};
