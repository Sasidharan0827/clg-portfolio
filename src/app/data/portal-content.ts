export type NavItem = {
  label: string;
  route: string;
};

export type StatItem = {
  value: string;
  label: string;
  detail: string;
};

export type ProgramItem = {
  category: string;
  title: string;
  description: string;
  meta: string;
  highlights: string[];
  tone: string;
};

export type StoryItem = {
  type: string;
  title: string;
  description: string;
  impact: string;
};

export type FacultyItem = {
  name: string;
  role: string;
  area: string;
  division: string;
};

export type TimelineItem = {
  step: string;
  title: string;
  description: string;
};

export type CommunityItem = {
  title: string;
  description: string;
  metric: string;
  highlights: string[];
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', route: '/' },
  { label: 'Programs', route: '/programs' },
  { label: 'Research', route: '/research' },
  { label: 'Faculty', route: '/faculty' },
  { label: 'Admissions', route: '/admissions' },
  { label: 'Community', route: '/community' }
];

export const STATS: StatItem[] = [
  { value: '#08', label: 'Global Research Ranking', detail: 'Recognized for interdisciplinary scholarship and innovation labs.' },
  { value: '12K+', label: 'Students Across 85 Disciplines', detail: 'A curated academic ecosystem with strong mentorship density.' },
  { value: '4:1', label: 'Student Faculty Ratio', detail: 'Studio-scale instruction with personal advisory access.' },
  { value: '94%', label: 'Placement Rate', detail: 'Graduates move into labs, startups, policy, and doctoral study.' }
];

export const PROGRAMS: ProgramItem[] = [
  {
    category: 'Engineering // Advanced',
    title: 'M.S. in Neuro-Robotics & AI',
    description: 'A flagship program spanning cognition, intelligent systems, robotics architecture, and applied ethics.',
    meta: '2 years // research intensive',
    highlights: ['Systems lab immersion', 'Human-AI interface studio', 'Funded thesis pathway'],
    tone: 'circuit'
  },
  {
    category: 'Arts // Digital',
    title: 'B.A. Computational Media',
    description: 'Storytelling, immersive environments, visual systems, and algorithmic design in one studio-driven path.',
    meta: '4 years // full time',
    highlights: ['XR narrative practice', 'Motion and sound culture', 'Creative coding core'],
    tone: 'studio'
  },
  {
    category: 'Policy // Ethics',
    title: 'M.A. Strategic Governance',
    description: 'Designed for leaders navigating institutional policy, civic systems, and global decision frameworks.',
    meta: '2 years // hybrid',
    highlights: ['Urban systems clinic', 'Policy writing lab', 'International residency'],
    tone: 'civic'
  }
];

export const STORIES: StoryItem[] = [
  {
    type: 'Research Brief',
    title: 'Quantum systems lab secures a new cross-industry innovation grant.',
    description: 'A new funding round accelerates distributed compute research and student-led commercialization.',
    impact: '$18M collaborative funding'
  },
  {
    type: 'Campus Lecture',
    title: 'Ethics in AI and the future role of academic curators.',
    description: 'A public lecture series joins faculty, alumni founders, and global policy voices.',
    impact: '42 visiting speakers'
  },
  {
    type: 'Admissions Update',
    title: 'Spring intake review opens with a portfolio-first process.',
    description: 'Applicants can now surface project work, writing samples, and interdisciplinary experience earlier.',
    impact: 'Portfolio review in 10 days'
  }
];

export const FACULTY: FacultyItem[] = [
  { name: 'Dr. Elena Vance', role: 'Dean of Research Architecture', area: 'Human-centered AI systems', division: 'Intelligent Systems School' },
  { name: 'Prof. Marcus Ilyas', role: 'Chair, Computational Design', area: 'Robotics and responsive environments', division: 'Design and Fabrication Unit' },
  { name: 'Dr. Sofia Laurent', role: 'Director, Civic Futures Lab', area: 'Policy design and urban governance', division: 'Civic Futures Institute' }
];

export const TIMELINE: TimelineItem[] = [
  {
    step: '01',
    title: 'Intent & Exploration',
    description: 'Submit your academic profile, portfolio, and a short narrative that defines the work you want to pursue.'
  },
  {
    step: '02',
    title: 'Curated Dialogue',
    description: 'Meet with faculty to align your research interests, academic fit, and studio or lab trajectory.'
  },
  {
    step: '03',
    title: 'Final Synthesis',
    description: 'The admissions committee reviews your portfolio, interview, and potential contribution to the institute.'
  }
];

export const COMMUNITY_HIGHLIGHTS: CommunityItem[] = [
  {
    title: 'Alumni Network',
    description: 'Global founders, researchers, and civic leaders remain active through advisory circles and placements.',
    metric: '38 countries',
    highlights: ['Founder office hours', 'Global chapter gatherings', 'Placement referrals']
  },
  {
    title: 'Student Life',
    description: 'Residencies, labs, design studios, and cultural programs keep the campus active well beyond class hours.',
    metric: '120+ clubs',
    highlights: ['Late-night maker spaces', 'Residency commons', 'Inter-school festivals']
  },
  {
    title: 'Innovation Studio',
    description: 'Students prototype with faculty and industry mentors through venture clinics and build weeks.',
    metric: '26 active ventures',
    highlights: ['Prototype grants', 'Mentor sprints', 'Demo week showcases']
  }
];
