const ABOUT_CHAPTER_PHOTO_URL = '/assets/aistudio/CIS_75cd3782.jpeg';
const PRESTIGE_VOL1_PHOTO_URL = '/assets/aistudio/vol_1_59c91b1c.jpeg';
const PRESTIGE_VOL2_PHOTO_URL = '/assets/aistudio/vol_2_115ce5dd.jpeg';
const CONNECTX_PHOTO_URL = '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.51.39_d1c2b9df.jpeg';
const BOTWARS_PHOTO_URL = '/assets/aistudio/botwars-192_080a5ae2.jpg';
const MODELX_PHOTO_URL = '/assets/aistudio/Model_x_2e202e50.jpg';
const MODELX_V2_PHOTO_URL = '/assets/aistudio/127_aafac03f.jpg';

export type LensId = 'neural' | 'fuzzy' | 'evolutionary';

export type NavSectionId = 'overview' | 'about' | 'projects' | 'contact' | 'team';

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
  id: NavSectionId;
  label: string;
  isExternalView?: boolean;
}

export const TOP_NAV_ITEMS: NavItem[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
  { id: 'team', label: 'Team', isExternalView: true },
];

export interface Milestone {
  date: string;
  title: string;
  detail: string;
}

export const CHAPTER_MILESTONES: Milestone[] = [
  {
    date: '2024',
    title: 'Chapter Founded',
    detail: 'Listed founding year of the IEEE CIS Student Branch Chapter at IIT Colombo.',
  },
  {
    date: '24 Oct 2024',
    title: 'The AI Talk',
    detail: 'Publicly announced at IIT Colombo during The AI Talk.',
  },
  {
    date: '22 Jan 2025',
    title: 'Inception 2025',
    detail: 'Formally inaugurated as IEEE CIS Student Branch Chapter (CIS11).',
  },
];

export const ABOUT_CHAPTER_DATA = {
  image: ABOUT_CHAPTER_PHOTO_URL,
  imageAlt:
    'IEEE CIS Student Branch Chapter at IIT team at The Inception ceremony in Colombo',
  eyebrow: 'IEEE Region 10 · Sri Lanka Section · CIS11',
  title: 'IEEE Computational Intelligence Society Student Branch Chapter at IIT',
  paragraphs: [
    'Chartered at the Informatics Institute of Technology (IIT) in Colombo, Sri Lanka, the IEEE Computational Intelligence Society Student Branch Chapter (CIS11) operates under the IEEE Student Branch of IIT within IEEE Region 10 and the IEEE Sri Lanka Section alongside sibling technical chapters CS, RAS, WIE, and EMBS.',
    'Listed as founded in 2024, publicly announced on 24 October 2024 at "The AI Talk", and formally inaugurated on 22 January 2025 at Inception 2025, the chapter connects undergraduates across neural networks, fuzzy systems, and evolutionary computation with industry practitioners.',
  ],
  facts: [
    { label: 'Chapter Code', value: 'CIS11 · IEEE Region 10 / Sri Lanka Section' },
    { label: 'Sibling Chapters', value: 'CS · RAS · WIE · EMBS under IEEE SB IIT' },
    { label: 'Key Milestones', value: 'Founded 2024 · Announced 24 Oct 2024 · Inaugurated 22 Jan 2025' },
    { label: 'Location', value: 'IIT School of Computing, 10 Trelawney Place, Colombo 00400, Sri Lanka' },
  ],
};

export interface GalleryCardItem {
  id: string;
  programme: string;
  title: string;
  edition: string;
  caption: string;
  image: string;
  imageAlt: string;
}

export const GALLERY_ITEMS: GalleryCardItem[] = [
  {
    id: 'prestige-v1',
    programme: 'PRESTIGE',
    title: 'PRESTIGE Volume 1',
    edition: '2025 · Workshops & Meetups',
    caption: 'AI/ML technical upskilling sessions and career readiness dialogues for IIT undergraduates.',
    image: PRESTIGE_VOL1_PHOTO_URL,
    imageAlt: 'Industry panelists speaking to IIT students during the PRESTIGE Volume 1 forum',
  },
  {
    id: 'prestige-v2',
    programme: 'PRESTIGE',
    title: 'PRESTIGE Volume 2',
    edition: '2026 · AI Governance Forum',
    caption: 'Deep dives on algorithmic bias, privacy, deepfakes, prompt injection, and ISO/IEC 42001.',
    image: PRESTIGE_VOL2_PHOTO_URL,
    imageAlt: 'IIT undergraduates engaged during the PRESTIGE Volume 2 AI governance workshop',
  },
  {
    id: 'connectx',
    programme: 'ConnectX',
    title: 'ConnectX Industry Visits',
    edition: 'PickMe · TIQRI · ADA Global · Xiteb · Altria · NEXT · Nagarro',
    caption: 'On-site engineering tours bridging campus AI theory with Colombo production software teams.',
    image: CONNECTX_PHOTO_URL,
    imageAlt: 'IEEE CIS IIT students and engineering hosts during the ConnectX company visit at NEXT Technology',
  },
  {
    id: 'botwars-2026',
    programme: 'BotWars',
    title: 'BotWars 2026 Tournament',
    edition: 'All-Island AI Card-Game Bots',
    caption: '2026 Podium: 1st Team Calit (IIT), 2nd Team RootBotZ (SLIIT), 3rd Team R2D2 (IIT).',
    image: BOTWARS_PHOTO_URL,
    imageAlt: 'Organizers and participants together at the BotWars tournament hosted by IEEE CIS IIT',
  },
  {
    id: 'modelx-v1',
    programme: 'ModelX',
    title: 'ModelX Hackathon',
    edition: 'Build. Train. Deploy.',
    caption: 'Inter-university machine learning sprint taking student teams from datasets to live inference.',
    image: MODELX_PHOTO_URL,
    imageAlt: 'Organizers, speakers, and participants together at the ModelX hackathon at IIT',
  },
  {
    id: 'modelx-v2',
    programme: 'Model X 2.0',
    title: 'Model X 2.0 & ML Academy',
    edition: 'Prep Workshops & Finals',
    caption: 'Dedicated preparation bootcamps and ML Academy tracks leading into the Model X 2.0 finals.',
    image: MODELX_V2_PHOTO_URL,
    imageAlt: 'Model X 2.0 & ML Academy organizing team at Informatics Institute of Technology',
  },
];

export interface ProjectItem {
  id: string;
  title: string;
  edition: string;
  shortDescription: string;
  fullSummary: string;
  tags: string[];
  highlights: { label: string; detail: string }[];
  image: string;
  imageAlt: string;
}

export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: 'prestige',
    title: 'PRESTIGE',
    edition: '2025 Vol 1 · 2026 Vol 2',
    shortDescription:
      'AI/ML workshop, meetup & forum series covering technical upskilling, career readiness, AI governance, bias, privacy, deepfakes, prompt injection, and ISO/IEC 42001.',
    fullSummary:
      "PRESTIGE is the chapter's flagship AI workshop series introducing students to AI and ML through structured, concept-driven learning. Prestige 1.0 paired foundational AI and hands-on RAG sessions with an industry meetup and expert panel, while Volume 2 expands into a progressive six-month series building core fundamentals toward real-world AI and ML applications.",
    tags: ['Workshops', 'AI Governance', 'ISO/IEC 42001'],
    highlights: [
      { label: 'Volume 1 (2025)', detail: 'Technical ML upskilling labs and industry career readiness meetups.' },
      { label: 'Volume 2 (2026)', detail: 'Governance forum on bias, privacy, deepfakes, prompt injection & ISO/IEC 42001.' },
      { label: 'Format', detail: 'Multi-session workshops, technical panels, and hands-on engineering guides.' },
    ],
    image: PRESTIGE_VOL1_PHOTO_URL,
    imageAlt: 'PRESTIGE Volume 1 panel discussion hosted by IEEE CIS IIT',
  },
  {
    id: 'connectx',
    title: 'ConnectX',
    edition: 'Industry Company Visits',
    shortDescription:
      'On-site technology company visit series connecting IIT students with engineering teams at PickMe, TIQRI, ADA Global, Xiteb, Altria Consulting, NEXT Technology, and Nagarro.',
    fullSummary:
      'ConnectX is an industry visit series taking IIT undergraduates onto engineering floors across Sri Lanka’s tech ecosystem for firsthand exposure to production MLOps pipelines, enterprise software architecture, and AI product workflows.',
    tags: ['Company Visits', 'Industry Bridge', '7 Partners'],
    highlights: [
      { label: 'Partner Companies', detail: 'PickMe, TIQRI, ADA Global, Xiteb, Altria Consulting, NEXT Technology, and Nagarro.' },
      { label: 'Focus Areas', detail: 'Production AI systems, engineering culture tours, and practitioner Q&A.' },
      { label: 'Student Impact', detail: 'Direct mentorship bridging undergraduate coursework with Sri Lankan tech careers.' },
    ],
    image: CONNECTX_PHOTO_URL,
    imageAlt: 'ConnectX student delegation visiting NEXT Technology in Colombo',
  },
  {
    id: 'botwars',
    title: 'BotWars',
    edition: 'All-Island 2026',
    shortDescription:
      'All-island AI card-game bot tournament where university teams engineer autonomous decision agents. 2026 winners: 1st Team Calit (IIT), 2nd Team RootBotZ (SLIIT), 3rd Team R2D2 (IIT).',
    fullSummary:
      'BotWars challenges computing undergraduates across Sri Lanka to design, optimize, and pit autonomous card-game bots against one another in multi-round bracket matches testing heuristic search, game theory, and probabilistic inference.',
    tags: ['AI Tournament', 'Autonomous Bots', '2026'],
    highlights: [
      { label: '1st Place (2026)', detail: 'Team Calit — Informatics Institute of Technology (IIT)' },
      { label: '2nd Place (2026)', detail: 'Team RootBotZ — Sri Lanka Institute of Information Technology (SLIIT)' },
      { label: '3rd Place (2026)', detail: 'Team R2D2 — Informatics Institute of Technology (IIT)' },
    ],
    image: BOTWARS_PHOTO_URL,
    imageAlt: 'IEEE CIS IIT students and participants at the BotWars all-island AI tournament',
  },
  {
    id: 'modelx',
    title: 'Model X',
    edition: 'Inter-University Hackathon',
    shortDescription:
      'Inter-university AI/ML hackathon ("Build. Train. Deploy.") backed by structured preparation sessions and ML Academy hands-on workshops.',
    fullSummary:
      'ModelX is IEEE CIS of IIT’s premier all-island AI competition, bringing students together through mentorship and collaboration to turn ideas into socially impactful AI solutions while connecting academia and industry.',
    tags: ['Hackathon', 'ML Academy', 'Build · Train · Deploy'],
    highlights: [
      { label: 'Core Theme', detail: 'Build. Train. Deploy. — end-to-end applied machine learning pipelines.' },
      { label: 'ML Academy', detail: 'Structured preparation workshops equipping teams prior to hackathon day.' },
      { label: 'Scale', detail: 'Inter-university participation across Sri Lanka computing faculties.' },
    ],
    image: MODELX_PHOTO_URL,
    imageAlt: 'ModelX inter-university AI/ML hackathon organizers, judges, and participants at IIT',
  },
];

export interface CommunityComment {
  id: string;
  author: string;
  initials: string;
  body: string;
  timestamp: string;
}

export const INITIAL_COMMENTS: CommunityComment[] = [
  {
    id: 'c1',
    author: 'Kavindu Perera',
    initials: 'KP',
    body: 'PRESTIGE Vol 2 broke down prompt injection and ISO/IEC 42001 in a way we could immediately apply to our final-year AI projects.',
    timestamp: 'PRESTIGE Vol 2',
  },
  {
    id: 'c2',
    author: 'Nethmi Fernando',
    initials: 'NF',
    body: 'Visiting PickMe and Nagarro through ConnectX gave our batch a real look at how production ML systems run in Colombo.',
    timestamp: 'ConnectX',
  },
  {
    id: 'c3',
    author: 'Dineth Jayawardena',
    initials: 'DJ',
    body: 'Competing in BotWars 2026 against teams from IIT and SLIIT pushed our strategy bot architecture to a whole new level.',
    timestamp: 'BotWars 2026',
  },
  {
    id: 'c4',
    author: 'Tharushi Silva',
    initials: 'TS',
    body: 'The Model X 2.0 ML Academy workshops helped our team go from zero deployment experience to shipping a working inference API.',
    timestamp: 'Model X 2.0',
  },
  {
    id: 'c5',
    author: 'Ashan Wijesinghe',
    initials: 'AW',
    body: 'Proud to see IEEE CIS IIT grow from The AI Talk in October 2024 into an active hub for computational intelligence on campus.',
    timestamp: 'IIT CIS11',
  },
];

export type TeamGroupId = 'exco' | 'standingCommittee';

export interface BoardMember {
  id: string;
  group: TeamGroupId;
  position: string;
  name: string;
  image: string | null;
  email?: string;
  linkedin?: string;
  variant: 0 | 1 | 2 | 3 | 4 | 5;
}

export const TEAM_COMMITTEES: Record<TeamGroupId, BoardMember[]> = {
  exco: [
    {
      id: 'm1',
      group: 'exco',
      position: 'CHAIR PERSON',
      name: 'Sulakna Paulus',
      image: '/assets/aistudio/Sulakna_3a8912b9.jpeg',
      email: 'jayani.20250666@iit.ac.lk',
      linkedin:
        'https://www.linkedin.com/in/sulakna-paulus?utm_source=share_via&utm_content=profile&utm_medium=member_android',
      variant: 0,
    },
    {
      id: 'm2',
      group: 'exco',
      position: 'VICE CHAIR PERSON',
      name: 'Nethuka Gamaarachchige',
      image: '/assets/aistudio/Nethuka_905bae7c.jpeg',
      email: 'nethuka.20250148@iit.ac.lk',
      linkedin:
        'https://www.linkedin.com/in/nethuka-gamaarachchige-4543a2269?utm_source=share_via&utm_content=profile&utm_medium=member_android',
      variant: 1,
    },
    {
      id: 'm3',
      group: 'exco',
      position: 'SECRETARY',
      name: 'Lishanthini Sivakumar',
      image: '/assets/aistudio/Lishanthini_61e22d8d.jpeg',
      email: 'lishanthini.20241828@iit.ac.lk',
      linkedin:
        'https://www.linkedin.com/in/lishanthinisivakumar?utm_source=share_via&utm_content=profile&utm_medium=member_android',
      variant: 2,
    },
    {
      id: 'm4',
      group: 'exco',
      position: 'TREASURER',
      name: 'Sivananthi Anbalagan',
      image: '/assets/aistudio/Sivananthi_a3fe9169.jpeg',
      email: 'sivanthi.20241618@iit.ac.lk',
      linkedin:
        'https://www.linkedin.com/in/sivananthi-anbalagan?utm_source=share_via&utm_content=profile&utm_medium=member_android',
      variant: 4,
    },
    {
      id: 'm5',
      group: 'exco',
      position: 'WEB MASTER',
      name: 'Bosilu Jayasuriya',
      image: '/assets/aistudio/Bosilu_532e4c5a.jpeg',
      email: 'bosilu.20250204@iit.ac.lk',
      linkedin:
        'https://www.linkedin.com/in/bosilu-n-jayasuriya?utm_source=share_via&utm_content=profile&utm_medium=member_android',
      variant: 3,
    },
  ],
  standingCommittee: [
    {
      id: 'm6',
      group: 'standingCommittee',
      position: 'DELEGATE HANDLING LEAD',
      name: 'Ragavika Jeganathan',
      image: '/assets/aistudio/Ragavika_1214f38f.jpeg',
      email: 'ragavika.20251204@iit.ac.lk',
      linkedin:
        'https://www.linkedin.com/in/ragavika-jeganathan-nov1011sha?utm_source=share_via&utm_content=profile&utm_medium=member_android',
      variant: 0,
    },
    {
      id: 'm7',
      group: 'standingCommittee',
      position: 'DELEGATE HANDLING LEAD',
      name: 'Krishanika Kathiresan',
      image: '/assets/aistudio/Krishanika_a3cb53c4.jpeg',
      email: 'krishanika.20240633@iit.ac.lk',
      linkedin:
        'https://www.linkedin.com/in/krishanika-kathiresan-a87699388?utm_source=share_via&utm_content=profile&utm_medium=member_android',
      variant: 2,
    },
    {
      id: 'm8',
      group: 'standingCommittee',
      position: 'INDUSTRY OUTREACH LEAD',
      name: 'Vashika Maheswaran',
      image: '/assets/aistudio/Vashika_e550dc4e.jpeg',
      email: 'maheswaran.20250953@iit.ac.lk',
      linkedin:
        'https://www.linkedin.com/in/vashika-maheswaran-?utm_source=share_via&utm_content=profile&utm_medium=member_android',
      variant: 4,
    },
    {
      id: 'm9',
      group: 'standingCommittee',
      position: 'INDUSTRY OUTREACH LEAD',
      name: 'Nathania Sofalas',
      image: '/assets/aistudio/Nathania_67fb4602.jpeg',
      email: 'nathania.20250176@iit.ac.lk',
      linkedin:
        'https://www.linkedin.com/in/nathania-sofalas-49b367368?utm_source=share_via&utm_content=profile&utm_medium=member_android',
      variant: 0,
    },
    {
      id: 'm10',
      group: 'standingCommittee',
      position: 'PROGRAMME LEAD',
      name: 'Anajan Arulrasa',
      image: '/assets/aistudio/Anajan_e8ef6f9f.jpeg',
      email: 'anajan.20250314@iit.ac.lk',
      linkedin:
        'https://www.linkedin.com/in/anajan-arulrasa-3a3ba4365?utm_source=share_via&utm_content=profile&utm_medium=member_android',
      variant: 5,
    },
    {
      id: 'm11',
      group: 'standingCommittee',
      position: 'LOGISTICS LEAD',
      name: 'Omar Thameem',
      image: '/assets/aistudio/Omar_c023ba46.jpeg',
      email: 'omar.20250386@iit.ac.lk',
      linkedin:
        'https://www.linkedin.com/in/omar-thameem?utm_source=share_via&utm_content=profile&utm_medium=member_android',
      variant: 1,
    },
    {
      id: 'm12',
      group: 'standingCommittee',
      position: 'MEMBERSHIP DEVELOPMENT LEAD',
      name: 'Lakna Dasuni',
      image: '/assets/aistudio/Lakna_c1ebc8fb.jpg',
      email: 'lakna.20241023@iit.ac.lk',
      linkedin:
        'https://www.linkedin.com/in/lakna-dasuni-7a4751394?utm_source=share_via&utm_content=profile&utm_medium=member_android',
      variant: 2,
    },
    {
      id: 'm13',
      group: 'standingCommittee',
      position: 'DESIGN LEAD',
      name: 'Geemeth Suraweera',
      image: '/assets/aistudio/Geemeth_8b29c27e.jpeg',
      email: 'geemeth.20250325@iit.ac.lk',
      linkedin:
        'https://www.linkedin.com/in/geemeth-suraweera-b8391538b?utm_source=share_via&utm_content=profile&utm_medium=member_android',
      variant: 3,
    },
    {
      id: 'm14',
      group: 'standingCommittee',
      position: 'PUBLIC VISIBILITY LEAD',
      name: 'Karthiganesan Sakthitharan',
      image: '/assets/aistudio/Karthiganesan_bee68d52.jpeg',
      email: 'karthiganesan.20241020@iit.ac.lk',
      linkedin:
        'https://www.linkedin.com/in/karthiganesan22?utm_source=share_via&utm_content=profile&utm_medium=member_android',
      variant: 5,
    },
    {
      id: 'm15',
      group: 'standingCommittee',
      position: 'SECRETARIAL LEAD',
      name: 'Dhineli Siriwardhana',
      image: '/assets/aistudio/Dhineli_0085c6d6.jpeg',
      email: 'dhineli.20250588@iit.ac.lk',
      linkedin:
        'https://www.linkedin.com/in/dhineli-siriwardhana-a7a05629a?utm_source=share_via&utm_content=profile&utm_medium=member_android',
      variant: 4,
    },
  ],
};

export const TEAM_BOARD_MEMBERS: BoardMember[] = [
  ...TEAM_COMMITTEES.exco,
  ...TEAM_COMMITTEES.standingCommittee,
];

export const CONTACT_DETAILS = {
  chairName: 'Sulakna Paulus',
  chairRole: 'Chapter Chair · IEEE CIS IIT',
  chairEmail: 'jayani.20250666@iit.ac.lk',
  branchEmail: 'ieee@iit.ac.lk',
  inquiryEmail: 'ieeecis@iit.ac.lk',
  handle: '@ieeecisiit',
  address: 'IIT School of Computing, 10 Trelawney Place, Colombo 00400, Sri Lanka',
  channels: [
    {
      label: 'Instagram',
      sublabel: '@ieeecisiit',
      href: 'https://www.instagram.com/ieeecisiit',
    },
    {
      label: 'LinkedIn',
      sublabel: 'IEEE CIS IIT',
      href: 'https://www.linkedin.com/company/ieeecisiit',
    },
    {
      label: 'IEEE CIS',
      sublabel: 'cis.ieee.org',
      href: 'https://cis.ieee.org',
    },
    {
      label: 'IEEE Sri Lanka',
      sublabel: 'ieee.lk',
      href: 'https://ieee.lk',
    },
    {
      label: 'IIT IEEE SB',
      sublabel: 'ieee.iit.ac.lk',
      href: 'https://ieee.iit.ac.lk',
    },
  ],
};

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
        heading: 'Flagship Programmes',
        body: 'PRESTIGE Vol 1 & Vol 2, ConnectX company visits, BotWars all-island tournament, and ModelX / Model X 2.0 hackathons.',
        meta: 'IIT School of Computing, Colombo',
      },
      {
        heading: 'Founding Milestones',
        body: 'Founded 2024, publicly announced via The AI Talk on 24 Oct 2024, and formally inaugurated during Inception 2025 on 22 Jan 2025.',
        meta: '2024 — 2025',
      },
    ],
    primaryActionLabel: 'Explore Flagship Programmes',
    primaryActionTarget: 'programmes',
  },
  about: {
    eyebrow: 'About the Chapter · CIS11',
    title: 'IEEE CIS Student Branch Chapter at IIT',
    summary:
      'Operating under the IEEE Student Branch of IIT alongside sibling chapters CS, RAS, WIE, and EMBS at 10 Trelawney Place, Colombo 00400.',
    items: [
      {
        heading: 'Governance & Affiliation',
        body: 'Chartered under IEEE Region 10 and the IEEE Sri Lanka Section (Code: CIS11).',
        meta: 'CIS11',
      },
      {
        heading: 'Public Announcement & Inauguration',
        body: 'Announced 24 October 2024 at The AI Talk and formally inaugurated 22 January 2025 at Inception 2025.',
        meta: 'Founded 2024',
      },
    ],
    primaryActionLabel: 'Explore Flagship Programmes',
    primaryActionTarget: 'programmes',
  },
  projects: {
    eyebrow: 'Flagship Programmes',
    title: 'PRESTIGE, ConnectX, BotWars & ModelX',
    summary:
      'Student-driven engineering initiatives spanning workshops, industry visits, AI tournaments, and inter-university hackathons.',
    items: PROJECTS_LIST.map((project) => ({
      heading: project.title,
      body: project.shortDescription,
      meta: project.edition,
    })),
    primaryActionLabel: 'Join IEEE CIS (@ieeecisiit)',
    primaryActionTarget: 'join',
  },
  contact: {
    eyebrow: 'Chapter Channels',
    title: 'Contact IEEE CIS IIT',
    summary:
      'Reach Chapter Chair Sulakna Paulus (jayani.20250666@iit.ac.lk) or the IIT IEEE Student Branch (ieee@iit.ac.lk).',
    items: [
      {
        heading: 'Chapter Chair · Sulakna Paulus',
        body: 'Direct chapter leadership inquiries: jayani.20250666@iit.ac.lk',
        meta: 'Chair',
      },
      {
        heading: 'Student Branch & Socials',
        body: 'ieee@iit.ac.lk · @ieeecisiit across Instagram and LinkedIn.',
        meta: '@ieeecisiit',
      },
    ],
    primaryActionLabel: 'Join IEEE CIS (@ieeecisiit)',
    primaryActionTarget: 'join',
  },
  team: {
    eyebrow: 'Executive Board',
    title: 'Chapter Leadership',
    summary: 'Student executive board leading IEEE CIS IIT Colombo (CIS11).',
    items: TEAM_BOARD_MEMBERS.map((member) => ({
      heading: member.name,
      body: member.position,
    })),
  },
  programmes: {
    eyebrow: 'Flagship Programmes',
    title: 'Workshops, Visits, Tournaments & Hackathons',
    summary:
      'From AI governance forums to competitive ML engineering, our calendar builds practical depth for computing students.',
    items: [
      {
        heading: 'PRESTIGE (Vol 1 & Vol 2)',
        body: 'AI/ML workshops and governance forum covering bias, privacy, deepfakes, prompt injection, and ISO/IEC 42001.',
        meta: '2025 — 2026',
      },
      {
        heading: 'ConnectX & BotWars',
        body: 'Industry visits (PickMe, TIQRI, ADA Global, Xiteb, Altria, NEXT, Nagarro) and the all-island AI card-game tournament.',
        meta: 'Industry & Compete',
      },
      {
        heading: 'ModelX & Model X 2.0',
        body: 'Inter-university AI/ML hackathon ("Build. Train. Deploy.") supported by preparation and ML Academy workshops.',
        meta: 'Hackathon',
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
        body: 'Reach out via jayani.20250666@iit.ac.lk or ieee@iit.ac.lk to join workshops, company visits, and competition teams.',
        meta: '@ieeecisiit',
      },
      {
        heading: 'Step 3 · Build, Visit & Compete',
        body: 'Participate in PRESTIGE, ConnectX, BotWars, and Model X 2.0 at IIT School of Computing, 10 Trelawney Place.',
        meta: 'Colombo 00400',
      },
    ],
  },
};
