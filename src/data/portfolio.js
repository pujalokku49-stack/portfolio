export const profile = {
  name: 'Puja Lokku',
  role: 'AI/ML Engineer & Developer',
  email: 'pujalokku49@gmail.com', 
  location: 'Andhra Pradesh, India',
  linkedin: 'https://linkedin.com/in/puja-lokku-ai/',
  github: 'https://github.com/pujalokku49-stack/',
  resume: '_resume_.pdf', // Add your PDF to public/resume.pdf
}

export const projects = [
  {
    number: '01',
    name: 'SafeSight AI',
    category: 'Computer Vision · Road Safety',
    description: 'An AI-powered road safety system that analyzes traffic scenes, tracks movement, evaluates risk, and aims to provide early warnings before potential accidents.',
    tags: ['Python', 'FastAPI', 'React', 'Computer Vision', 'Supabase'],
    live: 'https://safesight-ai-six.vercel.app/',
    github: 'https://github.com/pujalokku49-stack/safesight_ai',
    accent: 'violet',
  },
  {
    number: '02',
    name: 'Digital Saathi',
    category: 'Social Impact · Digital Literacy',
    description: 'A digital literacy platform designed to help women and elders learn smartphone essentials, online safety, digital payments, and access helpful resources.',
    tags: ['Flask', 'SQLite', 'JavaScript', 'Text-to-Speech'],
    live: 'https://digital-saathi-mao1.onrender.com',
    github: 'https://github.com/pujalokku49-stack',
    accent: 'blue',
  },
  {
    number: '03',
    name: 'SmartHire',
    category: 'AI · Recruitment',
    description: 'An AI-assisted recruitment platform built to support resume screening and make candidate evaluation more structured.',
    tags: ['Python', 'Streamlit', 'AI/ML'],
    live: 'https://smarthireproject-9ikknpdtutd8ao3xfndcgj.streamlit.app/',
    github: 'https://github.com/pujalokku49-stack',
    accent: 'pink',
  },
  {
    number: '04',
    name: 'AI Career Copilot',
    category: 'Generative AI · Career Tools',
    description: 'A career-support application that uses Gemini to analyze resumes against roles and provide structured ATS-style feedback.',
    tags: ['Python', 'Gemini API', 'JSON', 'Streamlit'],
    live: 'https://ai-career-copilot-8kys.onrender.com',
    github: 'https://github.com/pujalokku49-stack/ai-career-copilot',
    accent: 'cyan',
  },
  {
    number: '05',
    name: 'VerityAI',
    category: 'Hackathon · AI Content Analysis',
    description: 'A hackathon project exploring AI-assisted analysis of advertising content for unsupported claims and brand-guideline violations.',
    tags: ['React', 'FastAPI', 'PostgreSQL', 'Gemini'],
    live: '',
    github: 'https://github.com/anand57577-lab/VerityAI',
    accent: 'violet',
  },
  {
    number: '06',
    name: 'Restaurant Channel Intelligence',
    category: 'Analytics · Agent Skill',
    description: 'A reusable analytics skill that turns restaurant data into channel performance, cuisine and regional insights, revenue concentration analysis, and recommendations.',
    tags: ['Python', 'Data Analytics', 'Agent Skills'],
    live: 'https://agensi.io/skills/restaurant-channel-intelligence',
    github: 'https://github.com/pujalokku49-stack/SkyCity_Auckland_Project',
    accent: 'blue',
  },
]

export const skillGroups = [
  { title: 'Programming', skills: ['Python', 'SQL', 'JavaScript', 'C'] },
  { title: 'AI & Machine Learning', skills: ['Machine Learning', 'Generative AI', 'Computer Vision', 'NLP', 'Prompt Engineering'] },
  { title: 'Development', skills: ['React', 'HTML', 'CSS', 'Flask', 'FastAPI', 'Streamlit'] },
  { title: 'Tools & Platforms', skills: ['Git', 'GitHub', 'VS Code', 'Supabase', 'SQLite', 'Vercel', 'Render'] },
]


export const experience = [
  {
    role: 'AI/ML Intern',
    company: 'AENEXZ TECH',
    detail:
      'Worked on SmartHire, an AI-assisted recruitment and resume-screening project, gaining practical experience building an applied AI product.',
    period: '2026',
  },
  {
    role: 'Virtual AI/ML Intern',
    company: 'SmartBridge',
    detail:
      'Completed project-based AI/ML internship work, including a credit card approval prediction project.',
    period: '2026',
  },
  {
    role: 'AI Intern',
    company: 'Unified Mentor Private Limited',
    detail:
      'Completed a 3-month internship focused on Artificial Intelligence, Machine Learning, and Data Analysis.',
    period: 'January 2026 – April 2026',
    highlights: [
      'Analyzed SkyCity Auckland restaurant and bar data using Python and Pandas.',
      'Built interactive Streamlit and Plotly dashboards to explore order channels, cuisine segments, regional performance, and revenue concentration risks.',
      'Worked on Amazon Diwali Campaign Performance 2025 analysis.',
      'Created campaign performance visualizations using Excel and Flourish.',
    ],
    technologies: [
      'Python',
      'Pandas',
      'Plotly',
      'Streamlit',
      'Excel',
      'Flourish',
    ],
  },
]

export const achievements = [
  { title: 'Codex Hackathon — Final Round 3', detail: 'Selected among the final 50 teams; VerityAI placed 28th in the finalist ranking shared by the team.', icon: 'trophy' },
  { title: 'KL AI Build Hackathon — Top 50', detail: 'Team selection in the Top 50 for the AI Build Hackathon.', icon: 'award' },
  { title: 'Engineer’s Day Project Expo', detail: 'Won 2nd prize for a project expo presentation.', icon: 'medal' },
  { title: 'Aparaitech CodeFeast', detail: 'Scored 95/100 in the Diwali Edition coding assessment.', icon: 'code' },
]

export const education = [
  {
    degree: 'B.Tech - Computer Science and Engineering',
    specialization: 'Artificial Intelligence & Machine Learning',
    institution: 'Vignan Institute of Technology and Science',
    period: '2024 - 2028',
    score: '8.9 CGPA',
    status: 'Currently Pursuing',
    icon: 'graduation-cap',
  },
  {
    degree: 'Intermediate (12th)',
    specialization: 'Higher Secondary Education',
    institution: 'Narayana Junior College',
    period: '2022 - 2024',
    score: '93%',
    status: 'Completed',
    icon: 'book-open',
  },
  {
    degree: 'SSC (10th)',
    specialization: 'Secondary School Education',
    institution: 'Champion English Medium High School',
    period: '2022',
    score: '97.1%',
    status: 'Completed',
    icon: 'school',
  },
]




export const certifications = [
  {
    name: 'The Joy of Computing Using Python',
    issuer: 'NPTEL - IIT Madras',
    date: 'July - October 2026',
    score: '90% - Elite',
    category: 'Python Programming',
    credentialUrl: '/certificates/python.pdf',
  },
  {
    name: 'Machine Learning',
    issuer: 'NPTEL - IIT Madras',
    date: 'January - March 2026',
    score: '50%',
    category: 'Machine Learning',
    credentialUrl: '/certificates/ml.png',
  },
  {
    name: 'Programming in Java',
    issuer: 'NPTEL - IIT Kharagpur',
    date: 'July - October 2025',
    score: '67% - Elite',
    category: 'Programming',
    credentialUrl: '/certificates/java.png',
  },
  {
    name: 'AI for Business Professionals',
    issuer: 'HP LIFE - HP Foundation',
    date: '3 May 2026',
    score: '',
    category: 'Artificial Intelligence',
    credentialUrl: '/certificates/hp.png',
  },
  {
    name: 'CodeFeast - Diwali Edition 2026',
    issuer: 'Aparaitech',
    date: '15 November 2026',
    score: '',
    category: 'Technical Competition',
    credentialUrl: '/certificates/codefeast.png',
  },
]
