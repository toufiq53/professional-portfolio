import { Project, TechItem } from '@/types';

export const portfolioProjects: Project[] = [

{
  id: 'housing-roommate-management',
  title: 'Housing & Roommate Management Platform',
  category: 'Full Stack',
  categoryTag: '02 / HOUSING EXPERIENCE',
  badge: 'Live',
  tagColor: 'purple',

  description:
    'A full-stack platform for finding properties, managing rooms, booking rentals, and connecting with potential roommates.',

  fullDescription:
    'A full-stack housing and roommate management platform built to simplify property management and room discovery. Users can browse properties and available rooms, request bookings, manage their profiles, and find potential roommates. Property owners can create and manage properties and rooms, review booking requests, and manage rental availability through role-based access control.',

  image: '/housing.jpg',

  liveUrl: 'https://nestoray.vercel.app/',
  githubUrl: 'https://github.com/toufiq53/housingAndRoommateManagementPlatform',

  techStack: [
    'React',
    'FastAPI',
    'Python',
    'PostgreSQL',
    'SQLAlchemy',
    'JWT',
    'Tailwind CSS'
  ],

  highlights: [
    'JWT-based authentication with user, owner, and admin roles',
    'Property and room management with availability tracking',
    'Room booking and rental request management',
    'Roommate profile creation, search, and request system'
  ]
},
    {
    id: 'library-management-system',
    title: 'Library Management System',
    category: 'Full Stack',
    categoryTag: '04 / LIBRARY MANAGEMENT SYSTEM',
    badge: 'Full Stack',
    tagColor: 'cyan',
    description: 'A robust API for managing library resources and operations.',
    fullDescription: 'A comprehensive backend API for library management system, featuring secure user authentication, detailed book and borrower management, transaction tracking, and administrative controls to streamline library operations.',
    image: 'https://images.unsplash.com/photo-1526285759904-71d1170ed2ac?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    liveUrl: 'https://library-management-backend-ih5s.onrender.com/docs',
    githubUrl: 'https://github.com/toufiq53/library-management-backend',
    techStack: ['FastAPI', 'SQLite', 'SQLAlchemy', 'JWT'],
    highlights: [
      'JWT-based authentication with user role management',
      'Comprehensive book and borrower management system',
      'Book issuing, returning, and overdue tracking with notifications'
    ]
  },
  {
    id: 'expense-tracker',
    title: 'Expense Tracker',
    category: 'Backend',
    categoryTag: '03 / INERFACE SYSTEM',
    badge: 'Backend',
    tagColor: 'pink',
    description: 'A robust API for comprehensive expense tracking and financial management.',
    fullDescription: 'A comprehensive backend API for expense tracking, featuring secure user authentication, detailed transaction management, insightful analytics, and role-based access control to streamline personal finance management.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDmo_-ZD9dLdz29hod6DO7J6zDBv65CyuVg2ldPKVJwANobBC8hYUyaLkHqIAAqfaJsHg95IcSdTI8LnMdnOkoiLOxe6q71jeCyKl54QG0fPhFnfzZx89p7GpUv5sAO_zj85LlX02Ea-lWJ2KclphOd0NOuJMDzcxq3D9aWMzqftioJeQdUUeeZ7Hq3mLkY71I03_x60AqwaktOYqq0TsLiJg0I-7OPTvEI748r8QvA4eEhnu7KmPPEmg',
    liveUrl: 'https://expensetracker-api-so5o.onrender.com/docs',
    githubUrl: 'https://github.com/toufiq53/ExpenseTracker-API',
    techStack: ['FastAPI', 'PostgreSQL', 'SQLAlchemy', 'JWT'],
    highlights: [
      'JWT-based authentication',
      'RESTful API design',
      'transaction categorization and management with CRUD operations'
    ]
  },

  
];

export const frontendTech: TechItem[] = [
  {
    name: 'HTML5',
    category: 'Frontend',
    iconName: 'html5',
    colorClass: 'text-orange-400',
    bgGlow: 'hover:border-orange-500/50 hover:shadow-[0_0_25px_-3px_rgba(249,115,22,0.35)]',
    level: 'Expert',
    experienceYears: '5+ yrs'
  },
  {
    name: 'CSS3',
    category: 'Frontend',
    iconName: 'css3',
    colorClass: 'text-cyan-400',
    bgGlow: 'hover:border-cyan-400/50 hover:shadow-[0_0_25px_-3px_rgba(6,182,212,0.35)]',
    level: 'Expert',
    experienceYears: '5+ yrs'
  },
  {
    name: 'JavaScript',
    category: 'Frontend',
    iconName: 'javascript',
    colorClass: 'text-yellow-300',
    bgGlow: 'hover:border-yellow-400/50 hover:shadow-[0_0_25px_-3px_rgba(250,204,21,0.35)]',
    level: 'Advanced',
    experienceYears: '5+ yrs'
  },
  {
    name: 'React.js',
    category: 'Frontend',
    iconName: 'react',
    colorClass: 'text-cyan-300',
    bgGlow: 'hover:border-cyan-300/50 hover:shadow-[0_0_25px_-3px_rgba(103,232,249,0.35)]',
    level: 'Advanced',
    experienceYears: '4+ yrs'
  },
  {
    name: 'Tailwind CSS',
    category: 'Frontend',
    iconName: 'tailwind',
    colorClass: 'text-teal-300',
    bgGlow: 'hover:border-teal-400/50 hover:shadow-[0_0_25px_-3px_rgba(45,212,191,0.35)]',
    level: 'Expert',
    experienceYears: '4+ yrs'
  }
];

export const backendTech: TechItem[] = [
  {
    name: 'FastAPI',
    category: 'Backend',
    iconName: 'fastapi',
    colorClass: 'text-emerald-400',
    bgGlow: 'hover:border-emerald-400/50 hover:shadow-[0_0_25px_-3px_rgba(52,211,153,0.35)]',
    level: 'Advanced',
    experienceYears: '3+ yrs'
  },
  {
    name: 'MySQL',
    category: 'Backend',
    iconName: 'sql',
    colorClass: 'text-blue-400',
    bgGlow: 'hover:border-blue-400/50 hover:shadow-[0_0_25px_-3px_rgba(96,165,250,0.35)]',
    level: 'Advanced',
    experienceYears: '4+ yrs'
  },
    {
    name: 'PostgreSQL',
    category: 'Backend',
    iconName: 'sql',
    colorClass: 'text-blue-400',
    bgGlow: 'hover:border-blue-400/50 hover:shadow-[0_0_25px_-3px_rgba(96,165,250,0.35)]',
    level: 'Advanced',
    experienceYears: '4+ yrs'
  },
  {
    name: 'Docker',
    category: 'Backend',
    iconName: 'docker',
    colorClass: 'text-sky-400',
    bgGlow: 'hover:border-sky-400/50 hover:shadow-[0_0_25px_-3px_rgba(56,189,248,0.35)]',
    level: 'Intermediate',
    experienceYears: '3+ yrs'
  },
  {
    name: 'RESTful APIs',
    category: 'Backend',
    iconName: 'api',
    colorClass: 'text-purple-400',
    bgGlow: 'hover:border-purple-400/50 hover:shadow-[0_0_25px_-3px_rgba(192,132,252,0.35)]',
    level: 'Expert',
    experienceYears: '5+ yrs'
  }
];
