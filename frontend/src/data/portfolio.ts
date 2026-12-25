export type EducationRecord = {
  institution: string
  degree: string
  specialization?: string
  period: string
}

export type PortfolioProject = {
  name: string
  description: string
  technologies: string[]
  github?: string
}

export const candidate = {
  name: 'Raj',
  headline: 'B.Tech CSE (AI) Student | Aspiring AI Engineer',
  summary:
    'Computer Science student specializing in Artificial Intelligence, building machine learning and LLM-powered applications. Interested in AI engineering, generative AI, and intelligent systems.',
  location: 'Vadodara, Gujarat, India',
  education: [
    {
      institution: 'Parul University',
      degree: 'B.Tech Computer Science and Engineering',
      specialization: 'Artificial Intelligence',
      period: '2024–2028',
    },
    {
      institution: 'Shree Gyan Bharti Sankul',
      degree: 'Class 12, GSEB',
      period: '2024',
    },
  ] satisfies EducationRecord[],
  skillGroups: [
    {
      label: 'Programming',
      skills: ['Python', 'Java', 'JavaScript', 'C'],
    },
    {
      label: 'AI & machine learning',
      skills: ['Machine Learning', 'Prompt Engineering'],
    },
    {
      label: 'Currently learning',
      skills: ['RAG', 'LLM application development', 'AI agents'],
    },
    {
      label: 'Frameworks',
      skills: ['FastAPI', 'Pydantic'],
    },
    {
      label: 'Tools',
      skills: ['Git', 'GitHub', 'VS Code', 'Groq'],
    },
  ],
  focus:
    'Generative AI, LLM-powered applications, and intelligent systems.',
} as const

export const projects: PortfolioProject[] = [
  {
    name: 'F1 Race Strategy and Tyre Degradation Simulator',
    description:
      'Uses 2024 OpenF1 lap data to analyze tyre degradation and compare race strategies.',
    technologies: ['Python', 'Pandas', 'Scikit-learn'],
  },
  {
    name: 'InterviewIQ',
    description:
      'Interview practice and résumé analysis application in development.',
    technologies: ['Python', 'LLM'],
  },
  {
    name: 'PersonaX',
    description:
      'AI portfolio assistant that answers recruiter questions from candidate data and analyzes job descriptions.',
    technologies: ['FastAPI', 'Groq', 'Pydantic', 'React'],
    github: 'https://github.com/bhuva364/PersonaX',
  },
]
