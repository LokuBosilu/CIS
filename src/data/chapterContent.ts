export type LensId = 'neural' | 'fuzzy' | 'evolutionary';

export type DrawerSectionId =
  | 'overview'
  | 'about'
  | 'projects'
  | 'contact'
  | 'team'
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
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
  { id: 'team', label: 'Team' },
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
  about: {
    eyebrow: 'About the Chapter · CIS11',
    title: 'IEEE CIS Student Branch Chapter at IIT',
    summary:
      'A student-run technical chapter at the Informatics Institute of Technology focused on artificial intelligence, machine learning, and computational intelligence under IEEE Region 10 and the Sri Lanka Section.',
    items: [
      {
        heading: 'Neural Networks & Deep Learning',
        body: 'Applied representation learning, computer vision, and transformer engineering explored through student build workshops.',
        meta: 'CIS Pillar 01',
      },
      {
        heading: 'Fuzzy Systems & Evolutionary Computation',
        body: 'Approximate reasoning, swarm optimization, and nature-inspired algorithms for complex engineering problems.',
        meta: 'CIS Pillars 02 & 03',
      },
      {
        heading: '24 Oct 2024 & 22 Jan 2025 Milestones',
        body: 'First introduced via The AI Talk and formally inaugurated during Inception 2025 at IIT Colombo.',
        meta: 'IIT Student Branch',
      },
    ],
    primaryActionLabel: 'Explore Flagship Programmes',
    primaryActionTarget: 'programmes',
  },
  projects: {
    eyebrow: 'Chapter Initiatives & Projects',
    title: 'Workshops, Technical Tracks & Competitions',
    summary:
      'Student-driven engineering initiatives spanning hands-on AI/ML build sessions, Colombo industry company visits, and inter-university competitions.',
    items: [
      {
        heading: 'The AI Talk & Inception 2025',
        body: 'Practitioner dialogues and inaugural technical sessions introducing undergraduates to modern computational intelligence workflows.',
        meta: 'Flagship Series',
      },
      {
        heading: 'Hands-On AI & ML Build Labs',
        body: 'Peer-led coding workshops covering model training, neural architectures, and applied data engineering.',
        meta: 'Technical Track',
      },
      {
        heading: 'Company Visits & Inter-University Challenges',
        body: 'Industry engineering visits in Colombo alongside competitive datathons and IEEE Region 10 problem-solving sprints.',
        meta: 'Industry & Compete',
      },
    ],
    primaryActionLabel: 'Join IEEE CIS (@ieeecisiit)',
    primaryActionTarget: 'join',
  },
  contact: {
    eyebrow: 'Chapter Channels',
    title: 'Contact IEEE CIS IIT',
    summary:
      'Connect with our student leadership for workshop updates, industry partnerships, company visit collaborations, and chapter membership inquiries.',
    items: [
      {
        heading: 'Official Chapter Handle',
        body: 'Reach out and follow announcements, event recaps, and technical spotlights via @ieeecisiit across IEEE IIT student channels.',
        meta: '@ieeecisiit',
      },
      {
        heading: 'Campus Location',
        body: 'Informatics Institute of Technology (IIT), School of Computing, Colombo, Sri Lanka.',
        meta: 'CIS11 · Sri Lanka Section',
      },
      {
        heading: 'IEEE Region 10 Affiliation',
        body: 'Part of the IEEE Computational Intelligence Society Student Branch network in Asia-Pacific Region 10.',
        meta: 'IEEE CIS Network',
      },
    ],
    primaryActionLabel: 'Join IEEE CIS (@ieeecisiit)',
    primaryActionTarget: 'join',
  },
  team: {
    eyebrow: 'Student Leadership · IIT Colombo',
    title: 'Chapter Executive & Technical Team',
    summary:
      'Organized and led by Informatics Institute of Technology undergraduates passionate about advancing computational intelligence across campus.',
    items: [
      {
        heading: 'Chapter Executive Committee',
        body: 'Coordinates IEEE CIS Student Branch governance, IEEE Sri Lanka Section alignment, and annual chapter strategy.',
        meta: 'CIS11 Governance',
      },
      {
        heading: 'Technical & Research Leads',
        body: 'Designs workshop curricula, mentors competition squads, and curates peer-led AI and machine learning tracks.',
        meta: 'AI / ML Tracks',
      },
      {
        heading: 'Industry & Programme Coordinators',
        body: 'Connects IIT students with Sri Lankan AI practitioners through guest talks, company visits, and inter-university events.',
        meta: '@ieeecisiit',
      },
    ],
    primaryActionLabel: 'Join IEEE CIS (@ieeecisiit)',
    primaryActionTarget: 'join',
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
