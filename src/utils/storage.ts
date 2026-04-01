// Utility functions for localStorage management

export interface Book {
  id: string;
  title: string;
  year: string;
  pdfUrl: string;
  coverImage?: string;
}

export interface ResearchInterest {
  id: string;
  title: string;
  description: string;
}

export interface JournalPaper {
  id: string;
  title: string;
  pdfUrl: string;
}

export interface JournalYear {
  year: number;
  papers: JournalPaper[];
}

export interface Experience {
  id: string;
  years: string;
  institute: string;
  position: string;
  courses: string;
  workDone: string;
  image?: string;
}

export interface Project {
  id: string;
  dateRange: string;
  projectName: string;
  description: string;
  techStack: string;
}

export interface HomeContent {
  heroName: string;
  heroIntro: string;
  aboutQuote: string;
  aboutParagraph1: string;
  aboutParagraph2: string;
  contactMessage: string;
}

export interface AboutContent {
  bioParagraph1: string;
  bioParagraph2: string;
  bioParagraph3: string;
  email: string;
  phone: string;
  officeAddress: string;
  linkedinUrl: string;
  githubUrl: string;
  researchInterests: string[];
  officeHours: { day: string; time: string }[];
  education: {
    id: string;
    degree: string;
    field: string;
    university: string;
    yearStart: string;
    yearEnd: string;
    details: string;
  }[];
}

export interface CTAButton {
  id: string;
  label: string;
  url: string;
  type: 'primary' | 'social';
  icon: 'Mail' | 'Linkedin' | 'Twitter' | 'Github' | 'Phone' | 'Globe';
  enabled: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  subtitle: string;
  coverImage: string;
  content: string;
  tags: string[];
  readTime: string;
  published: boolean;
  date: string;
}

export interface ResourceMaterial {
  id: string;
  title: string;
  type: 'Article' | 'PDF' | 'Tool' | 'Dataset' | 'Video';
  description: string;
  linkOrFile: string;
  thumbnail: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  date: string;
  issuer: string;
  proofLink: string;
  isHighlighted: boolean;
}

export interface CaseStudy {
  id: string;
  title: string;
  problemStatement: string;
  process: { title: string; content: string }[];
  images: string[];
  outcome: string;
  tools: string[];
  timeline: string;
}

export interface OpenQuestion {
  id: string;
  question: string;
  description: string;
  tags: string[];
  status: 'Exploring' | 'In Progress' | 'Answered';
}

export interface SectionVisibility {
  blogs: boolean;
  resources: boolean;
  achievements: boolean;
  caseStudies: boolean;
  openQuestions: boolean;
}



// Default data
const defaultBooks: Book[] = [
  {
    id: '1',
    title: '[Book/Publication Title 1]',
    year: '[Year]',
    pdfUrl: '#',
  },
  {
    id: '2',
    title: '[Book/Publication Title 2]',
    year: '[Year]',
    pdfUrl: '#',
  },
  {
    id: '3',
    title: '[Book/Publication Title 3]',
    year: '[Year]',
    pdfUrl: '#',
  },
];

const defaultResearchInterests: ResearchInterest[] = [
  {
    id: '1',
    title: '[Research Interest Topic 1]',
    description: '[Description of this research interest area and what you focus on within this domain]',
  },
  {
    id: '2',
    title: '[Research Interest Topic 2]',
    description: '[Description of this research interest area and what you focus on within this domain]',
  },
  {
    id: '3',
    title: '[Research Interest Topic 3]',
    description: '[Description of this research interest area and what you focus on within this domain]',
  },
];

const defaultJournals: JournalYear[] = [
  {
    year: 2025,
    papers: [
      { id: '1', title: '[Paper Title 1]', pdfUrl: '#' },
      { id: '2', title: '[Paper Title 2]', pdfUrl: '#' },
    ],
  },
  {
    year: 2024,
    papers: [
      { id: '3', title: '[Paper Title 3]', pdfUrl: '#' },
      { id: '4', title: '[Paper Title 4]', pdfUrl: '#' },
      { id: '5', title: '[Paper Title 5]', pdfUrl: '#' },
    ],
  },
  {
    year: 2023,
    papers: [
      { id: '6', title: '[Paper Title 6]', pdfUrl: '#' },
      { id: '7', title: '[Paper Title 7]', pdfUrl: '#' },
    ],
  },
  {
    year: 2022,
    papers: [
      { id: '8', title: '[Paper Title 8]', pdfUrl: '#' },
      { id: '9', title: '[Paper Title 9]', pdfUrl: '#' },
    ],
  },
  {
    year: 2021,
    papers: [
      { id: '10', title: '[Paper Title 10]', pdfUrl: '#' },
    ],
  },
  {
    year: 2020,
    papers: [
      { id: '11', title: '[Paper Title 11]', pdfUrl: '#' },
      { id: '12', title: '[Paper Title 12]', pdfUrl: '#' },
    ],
  },
  {
    year: 2019,
    papers: [
      { id: '13', title: '[Paper Title 13]', pdfUrl: '#' },
    ],
  },
  {
    year: 2018,
    papers: [
      { id: '14', title: '[Paper Title 14]', pdfUrl: '#' },
      { id: '15', title: '[Paper Title 15]', pdfUrl: '#' },
    ],
  },
  {
    year: 2017,
    papers: [
      { id: '16', title: '[Paper Title 16]', pdfUrl: '#' },
    ],
  },
  {
    year: 2016,
    papers: [
      { id: '17', title: '[Paper Title 17]', pdfUrl: '#' },
    ],
  },
  {
    year: 2015,
    papers: [
      { id: '18', title: '[Paper Title 18]', pdfUrl: '#' },
      { id: '19', title: '[Paper Title 19]', pdfUrl: '#' },
    ],
  },
];

const defaultExperiences: Experience[] = [
  {
    id: '1',
    years: '[Year Range]',
    institute: '[Institution Name]',
    position: '[Job Title/Position]',
    courses: '[Course 1, Course 2, Course 3]',
    workDone: '[Description of work, responsibilities, and key achievements during this period]',
  },
  {
    id: '2',
    years: '[Year Range]',
    institute: '[Institution Name]',
    position: '[Job Title/Position]',
    courses: '[Course 1, Course 2, Course 3]',
    workDone: '[Description of work, responsibilities, and key achievements during this period]',
  },
  {
    id: '3',
    years: '[Year Range]',
    institute: '[Institution Name]',
    position: '[Job Title/Position]',
    courses: '[Course 1, Course 2, Course 3]',
    workDone: '[Description of work, responsibilities, and key achievements during this period]',
  },
];

const defaultProjects: Project[] = [
  {
    id: '1',
    dateRange: '[Month - Month]\n[Year]',
    projectName: '[Project Name 1]',
    description: '[Brief description of the project, its goals, and expected outcomes]',
    techStack: '[Technology 1, Technology 2, Technology 3]',
  },
  {
    id: '2',
    dateRange: '[Month - Month]\n[Year]',
    projectName: '[Project Name 2]',
    description: '[Brief description of the project, its goals, and expected outcomes]',
    techStack: '[Technology 1, Technology 2, Technology 3]',
  },
  {
    id: '3',
    dateRange: '[Month - Month]\n[Year]',
    projectName: '[Project Name 3]',
    description: '[Brief description of the project, its goals, and expected outcomes]',
    techStack: '[Technology 1, Technology 2, Technology 3]',
  },
];

const defaultHomeContent: HomeContent = {
  heroName: '[Your Name], [Your Position]',
  heroIntro: '[Brief introduction about yourself and your work. This section provides an overview of your expertise and areas of focus.]',
  aboutQuote: '[Your favorite quote or professional motto]',
  aboutParagraph1: '[Brief introduction about yourself, your background, and your years of experience in your field. Highlight your main areas of expertise and what drives your work.]',
  aboutParagraph2: '[Additional information about your professional philosophy, approach to work, and what makes your perspective unique. Mention any key achievements or contributions to your field.]',
  contactMessage: '[Call to action message inviting collaboration or contact]',
};

const defaultAboutContent: AboutContent = {
  bioParagraph1: '[First paragraph of your biography - introduce yourself, your current position, and your main areas of expertise]',
  bioParagraph2: '[Second paragraph - discuss your research contributions, publications, and professional achievements]',
  bioParagraph3: '[Third paragraph - describe your commitment to education, mentoring, and community involvement]',
  email: '[your-email@domain.com]',
  phone: '[+1 (234) 567-890]',
  officeAddress: '[Department Name]\\n[University/Institution Name]\\n[Address Line, City, State ZIP]',
  linkedinUrl: '[LinkedIn URL]',
  githubUrl: '[GitHub URL]',
  researchInterests: [
    '[Research Interest 1]',
    '[Research Interest 2]',
    '[Research Interest 3]',
    '[Research Interest 4]',
  ],
  officeHours: [
    { day: '[Day]', time: '[Time - Time]' },
    { day: '[Day]', time: '[Time - Time]' },
  ],
  education: [
    {
      id: '1',
      degree: '[Degree]',
      field: '[Field]',
      university: '[University Name]',
      yearStart: '[Year]',
      yearEnd: '[Year]',
      details: '[Dissertation/Thesis title or other relevant details]',
    },
  ],
};

const defaultCTAButtons: CTAButton[] = [
  {
    id: '1',
    label: 'Get in Touch',
    url: 'mailto:[your-email@domain.com]',
    type: 'primary',
    icon: 'Mail',
    enabled: true,
  },
  {
    id: '2',
    label: 'Email',
    url: 'mailto:[your-email@domain.com]',
    type: 'social',
    icon: 'Mail',
    enabled: true,
  },
  {
    id: '3',
    label: 'LinkedIn',
    url: 'https://linkedin.com/in/[your-profile]',
    type: 'social',
    icon: 'Linkedin',
    enabled: true,
  },
  {
    id: '4',
    label: 'Twitter',
    url: 'https://twitter.com/[your-handle]',
    type: 'social',
    icon: 'Twitter',
    enabled: true,
  },
];

const defaultBlogs: BlogPost[] = [];
const defaultResources: ResourceMaterial[] = [];
const defaultAchievements: Achievement[] = [];
const defaultCaseStudies: CaseStudy[] = [];
const defaultOpenQuestions: OpenQuestion[] = [];

const defaultSectionVisibility: SectionVisibility = {
  blogs: false,
  resources: false,
  achievements: false,
  caseStudies: false,
  openQuestions: false,
};



// Storage functions
export const storage = {
  // Books
  getBooks(): Book[] {
    const data = localStorage.getItem('books');
    return data ? JSON.parse(data) : defaultBooks;
  },
  setBooks(books: Book[]) {
    localStorage.setItem('books', JSON.stringify(books));
  },

  // Research Interests
  getResearchInterests(): ResearchInterest[] {
    const data = localStorage.getItem('researchInterests');
    return data ? JSON.parse(data) : defaultResearchInterests;
  },
  setResearchInterests(interests: ResearchInterest[]) {
    localStorage.setItem('researchInterests', JSON.stringify(interests));
  },

  // Journals
  getJournals(): JournalYear[] {
    const data = localStorage.getItem('journals');
    return data ? JSON.parse(data) : defaultJournals;
  },
  setJournals(journals: JournalYear[]) {
    localStorage.setItem('journals', JSON.stringify(journals));
  },

  // Experiences
  getExperiences(): Experience[] {
    const data = localStorage.getItem('experiences');
    return data ? JSON.parse(data) : defaultExperiences;
  },
  setExperiences(experiences: Experience[]) {
    localStorage.setItem('experiences', JSON.stringify(experiences));
  },

  // Projects
  getProjects(): Project[] {
    const data = localStorage.getItem('projects');
    return data ? JSON.parse(data) : defaultProjects;
  },
  setProjects(projects: Project[]) {
    localStorage.setItem('projects', JSON.stringify(projects));
  },

  // Home Content
  getHomeContent(): HomeContent {
    const data = localStorage.getItem('homeContent');
    return data ? JSON.parse(data) : defaultHomeContent;
  },
  setHomeContent(content: HomeContent) {
    localStorage.setItem('homeContent', JSON.stringify(content));
  },

  // About Content
  getAboutContent(): AboutContent {
    const data = localStorage.getItem('aboutContent');
    return data ? JSON.parse(data) : defaultAboutContent;
  },
  setAboutContent(content: AboutContent) {
    localStorage.setItem('aboutContent', JSON.stringify(content));
  },

  // CTA Buttons
  getCTAButtons(): CTAButton[] {
    const data = localStorage.getItem('ctaButtons');
    return data ? JSON.parse(data) : defaultCTAButtons;
  },
  setCTAButtons(buttons: CTAButton[]) {
    localStorage.setItem('ctaButtons', JSON.stringify(buttons));
  },

  // Blogs
  getBlogs(): BlogPost[] {
    const data = localStorage.getItem('blogs');
    return data ? JSON.parse(data) : defaultBlogs;
  },
  setBlogs(blogs: BlogPost[]) {
    localStorage.setItem('blogs', JSON.stringify(blogs));
  },

  // Resources
  getResources(): ResourceMaterial[] {
    const data = localStorage.getItem('resources');
    return data ? JSON.parse(data) : defaultResources;
  },
  setResources(resources: ResourceMaterial[]) {
    localStorage.setItem('resources', JSON.stringify(resources));
  },

  // Achievements
  getAchievements(): Achievement[] {
    const data = localStorage.getItem('achievements');
    return data ? JSON.parse(data) : defaultAchievements;
  },
  setAchievements(achievements: Achievement[]) {
    localStorage.setItem('achievements', JSON.stringify(achievements));
  },

  // Case Studies
  getCaseStudies(): CaseStudy[] {
    const data = localStorage.getItem('caseStudies');
    return data ? JSON.parse(data) : defaultCaseStudies;
  },
  setCaseStudies(caseStudies: CaseStudy[]) {
    localStorage.setItem('caseStudies', JSON.stringify(caseStudies));
  },

  // Open Questions
  getOpenQuestions(): OpenQuestion[] {
    const data = localStorage.getItem('openQuestions');
    return data ? JSON.parse(data) : defaultOpenQuestions;
  },
  setOpenQuestions(questions: OpenQuestion[]) {
    localStorage.setItem('openQuestions', JSON.stringify(questions));
  },

  // Section Visibility
  getSectionVisibility(): SectionVisibility {
    const data = localStorage.getItem('sectionVisibility');
    return data ? JSON.parse(data) : defaultSectionVisibility;
  },
  setSectionVisibility(visibility: SectionVisibility) {
    localStorage.setItem('sectionVisibility', JSON.stringify(visibility));
  },

};