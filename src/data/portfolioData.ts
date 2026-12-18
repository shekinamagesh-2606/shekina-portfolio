export type ViewId =
  | 'home'
  | 'about'
  | 'education'
  | 'skills'
  | 'internship'
  | 'projects'
  | 'certifications'
  | 'resume'
  | 'contact';

export interface NavItem {
  id: ViewId;
  label: string;
}

export interface SkillItem {
  id: string;
  name: string;
  category: 'Programming' | 'Productivity & Core';
  summary: string;
}

export interface EducationEntry {
  id: string;
  period: string;
  level: string;
  institution: string;
  qualification: string;
  highlight: string;
  location: string;
  status: string;
}

export interface ProjectPlaceholderSlot {
  id: string;
  slotNumber: string;
  title: string;
  category: string;
  description: string;
  intendedStack: string;
}

export const NAV_ITEMS: NavItem[] = [
  {id: 'home', label: 'Home'},
  {id: 'about', label: 'About'},
  {id: 'education', label: 'Education'},
  {id: 'skills', label: 'Skills'},
  {id: 'internship', label: 'Internship'},
  {id: 'projects', label: 'Projects'},
  {id: 'certifications', label: 'Certifications'},
  {id: 'resume', label: 'Resume'},
  {id: 'contact', label: 'Contact'},
];

export const PROFILE_DATA = {
  name: 'SHEKINA M',
  role: 'Computer Science and Engineering Student',
  aspiration: 'Aspiring Full Stack Developer',
  degree: 'B.E. Computer Science and Engineering',
  college: 'Dr. G.U. Pope College of Engineering',
  academicPeriod: '2025–2029',
  school: 'Harbour Higher Secondary School',
  marks: {
    tenth: '79%',
    twelfth: '74%',
  },
  location: 'Tamil Nadu, India',
  linkedinUrl: 'https://www.linkedin.com/in/shekina-m-7a9178403/',
  profileImage: `${import.meta.env.BASE_URL}images/shekina-profile.png`,
  resumePdfPath: `${import.meta.env.BASE_URL}Shekina_M_Resume.pdf`,
};

export const SKILLS_DATA: SkillItem[] = [
  {
    id: 'c-programming',
    name: 'C Programming',
    category: 'Programming',
    summary: 'Structured procedural programming, pointers, control flow, and problem solving.',
  },
  {
    id: 'cpp-programming',
    name: 'C++ Programming',
    category: 'Programming',
    summary: 'Object-oriented concepts, classes, functions, and foundational data structures.',
  },
  {
    id: 'java',
    name: 'Java',
    category: 'Programming',
    summary: 'Core Java syntax, object-oriented principles, and cross-platform application logic.',
  },
  {
    id: 'typing',
    name: 'Typing',
    category: 'Productivity & Core',
    summary: 'Accurate and efficient keyboard entry for documentation and coding workflows.',
  },
  {
    id: 'libreoffice-writer',
    name: 'LibreOffice Writer',
    category: 'Productivity & Core',
    summary: 'Technical report formatting, academic documentation, and structured document layout.',
  },
  {
    id: 'libreoffice-calc',
    name: 'LibreOffice Calc',
    category: 'Productivity & Core',
    summary: 'Spreadsheet organization, tabular calculations, and structured data tracking.',
  },
  {
    id: 'libreoffice-impress',
    name: 'LibreOffice Impress',
    category: 'Productivity & Core',
    summary: 'Clean visual slide decks for academic seminars and project presentations.',
  },
  {
    id: 'basic-computer-knowledge',
    name: 'Basic Computer Knowledge',
    category: 'Productivity & Core',
    summary: 'Operating system navigation, file management, and everyday digital fluency.',
  },
];

export const EDUCATION_TIMELINE: EducationEntry[] = [
  {
    id: 'college-be',
    period: '2025–2029',
    level: 'Undergraduate Degree',
    institution: 'Dr. G.U. Pope College of Engineering',
    qualification: 'B.E. Computer Science and Engineering',
    highlight: 'Academic Batch 2025–2029',
    location: 'Tamil Nadu, India',
    status: 'Pursuing',
  },
  {
    id: 'school-12th',
    period: 'Higher Secondary (12th)',
    level: 'Senior Secondary Education',
    institution: 'Harbour Higher Secondary School',
    qualification: 'Higher Secondary Certificate (12th Grade)',
    highlight: '74% Aggregate Mark',
    location: 'Tamil Nadu, India',
    status: 'Completed',
  },
  {
    id: 'school-10th',
    period: 'Secondary (10th)',
    level: 'Secondary School Education',
    institution: 'Harbour Higher Secondary School',
    qualification: 'Secondary School Leaving Certificate (10th Grade)',
    highlight: '79% Aggregate Mark',
    location: 'Tamil Nadu, India',
    status: 'Completed',
  },
];

export const INTERNSHIP_DATA = {
  title: 'Full Stack Development Internship',
  company: 'Digisailor',
  location: 'Thoothukudi',
  summary:
    'Completed hands-on industry training in Full Stack Development at Digisailor in Thoothukudi, gaining practical exposure to building end-to-end web interfaces and structured application workflows.',
  focusAreas: [
    'Frontend interface structure and responsive page layout',
    'Understanding client-server communication and full stack workflows',
    'Translating engineering fundamentals into real-world web development practice',
    'Collaborative software development etiquette in an industry setting',
  ],
};

export const PROJECT_PLACEHOLDERS: ProjectPlaceholderSlot[] = [
  {
    id: 'project-slot-1',
    slotNumber: '01',
    title: 'Project Slot 01 — Full Stack Web Application',
    category: 'Placeholder · Ready for Update',
    description:
      'Reserved space for an upcoming full stack web project built during B.E. Computer Science and Engineering studies or internship practice.',
    intendedStack: 'Frontend UI · Backend API · Database',
  },
  {
    id: 'project-slot-2',
    slotNumber: '02',
    title: 'Project Slot 02 — Core Programming Build',
    category: 'Placeholder · Ready for Update',
    description:
      'Reserved space for an upcoming C, C++, or Java software utility or academic mini-project with source repository and documentation.',
    intendedStack: 'C / C++ / Java · Algorithms',
  },
  {
    id: 'project-slot-3',
    slotNumber: '03',
    title: 'Project Slot 03 — Academic Capstone',
    category: 'Placeholder · Ready for Update',
    description:
      'Reserved space for future coursework builds, collaborative engineering assignments, and live deployed demonstrations.',
    intendedStack: 'Web Development · Engineering Lab',
  },
];
