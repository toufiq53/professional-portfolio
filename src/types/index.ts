export interface Project {
    id: string;
    title: string;
    category: string;
    categoryTag: string;
    badge: string;
    tagColor: 'cyan' | 'purple' | 'pink' | 'emerald';
    description: string;
    fullDescription: string;
    image: string;
    liveUrl: string;
    githubUrl: string;
    techStack: string[];
    highlights: string[];
}
export interface TechItem {
    name: string;
    category: 'Frontend' | 'Backend' | 'DevOps & Tools';
    iconName: string;
    colorClass: string;
    bgGlow: string;
    level: string;
    experienceYears: string;
}
export interface ContactFormData {
    name: string;
    email: string;
    message: string;
}