import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

export interface User {
  id: string;
  name: string;
  avatar: string;
  isVerified: boolean;
  role: 'Brand' | 'Creative';
  skills?: string[];
  about?: string;
  portfolio?: { id: string; title: string; image: string; imageHint: string }[];
}

export interface Project {
  id: string;
  title: string;
  brandName: string;
  budget: number;
  timeline: string;
  goals: string;
  category: string;
}

export interface Task {
  id: string;
  title: string;
  status:
    | 'Backlog'
    | 'First Changes'
    | 'Second Round'
    | 'Review'
    | 'Final Round'
    | 'Finished';
  project: string;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
}

export interface Pitch {
  id: string;
  brandName: string;
  challengeTitle: string;
  challengeDescription: string;
  category: string;
  endDate: string;
  budget: number;
}

export const users: User[] = [
  {
    id: 'user-1',
    name: 'Ava Sinclair',
    avatar: PlaceHolderImages.find((i) => i.id === 'user-1')?.imageUrl || '',
    isVerified: true,
    role: 'Creative',
    skills: ['UI/UX Design', 'Web Development', 'Figma', 'React'],
    about: 'A passionate UI/UX designer with over 8 years of experience in creating beautiful and intuitive digital experiences. I specialize in user-centric design and building scalable front-end systems.',
    portfolio: [
      { id: 'portfolio-1', title: 'Fintech App Concept', image: PlaceHolderImages.find((i) => i.id === 'portfolio-1')?.imageUrl || '', imageHint: 'graphic design' },
      { id: 'portfolio-2', title: 'SaaS Dashboard', image: PlaceHolderImages.find((i) => i.id === 'portfolio-2')?.imageUrl || '', imageHint: 'web development' },
      { id: 'portfolio-3', title: 'Branding for a Startup', image: PlaceHolderImages.find((i) => i.id === 'portfolio-3')?.imageUrl || '', imageHint: 'logo branding' },
    ],
  },
  {
    id: 'user-2',
    name: 'LUME Creative',
    avatar: PlaceHolderImages.find((i) => i.id === 'user-2')?.imageUrl || '',
    isVerified: true,
    role: 'Brand',
  },
  {
    id: 'user-3',
    name: 'Marco Bianchi',
    avatar: PlaceHolderImages.find((i) => i.id === 'user-3')?.imageUrl || '',
    isVerified: false,
    role: 'Creative',
  },
   {
    id: 'user-4',
    name: 'Nova Digital',
    avatar: PlaceHolderImages.find((i) => i.id === 'user-4')?.imageUrl || '',
    isVerified: true,
    role: 'Brand',
  },
   {
    id: 'user-5',
    name: 'Aroma Coffee Co.',
    avatar: PlaceHolderImages.find((i) => i.id === 'user-5')?.imageUrl || '',
    isVerified: false,
    role: 'Brand',
  },
  {
    id: 'user-6',
    name: 'EcoWear',
    avatar: PlaceHolderImages.find((i) => i.id === 'user-6')?.imageUrl || '',
    isVerified: true,
    role: 'Brand',
  }
];

export const projects: Project[] = [
  {
    id: 'project-1',
    title: 'E-commerce Website Redesign',
    brandName: 'Stellar Goods',
    budget: 15000,
    timeline: '3 months',
    goals: 'Increase conversion rate by 20% and improve mobile user experience.',
    category: 'Web Design',
  },
  {
    id: 'project-2',
    title: 'Mobile App UI/UX for a Fitness Brand',
    brandName: 'FitLife',
    budget: 25000,
    timeline: '4 months',
    goals: 'Design an engaging and user-friendly mobile app for iOS and Android.',
    category: 'Mobile Design',
  },
  {
    id: 'project-3',
    title: 'Brand Identity & Logo Design',
    brandName: 'Quantum Innovations',
    budget: 8000,
    timeline: '6 weeks',
    goals: 'Create a strong and memorable brand identity that reflects our innovative technology.',
    category: 'Branding',
  },
  {
    id: 'project-4',
    title: 'Social Media Campaign for a Fashion Launch',
    brandName: 'Vogue Threads',
    budget: 12000,
    timeline: '2 months',
    goals: 'Generate buzz and drive pre-orders for our new clothing line.',
    category: 'Marketing',
  },
  {
    id: 'project-5',
    title: 'Product Photography for a new Snack Brand',
    brandName: 'Crunchies',
    budget: 5000,
    timeline: '3 weeks',
    goals: 'High-quality, vibrant product shots for website and marketing materials.',
    category: 'Photography',
  },
  {
    id: 'project-6',
    title: 'Animated Explainer Video',
    brandName: 'TechSolutions Inc.',
    budget: 18000,
    timeline: '5 weeks',
    goals: 'Create a 90-second animated video explaining our complex software.',
    category: 'Animation',
  },
];

export const tasks: Task[] = [
  { id: 'task-1', title: 'Draft initial wireframes', status: 'Second Round', project: 'E-commerce Website Redesign' },
  { id: 'task-2', title: 'Develop user personas', status: 'First Changes', project: 'Mobile App UI/UX' },
  { id: 'task-3', title: 'Create high-fidelity mockups', status: 'First Changes', project: 'E-commerce Website Redesign' },
  { id: 'task-4', title: 'Build interactive prototype', status: 'Backlog', project: 'Mobile App UI/UX' },
  { id: 'task-5', title: 'Plan user testing sessions', status: 'Backlog', project: 'Mobile App UI/UX' },
  { id: 'task-6', title: 'Finalize color palette and typography', status: 'Backlog', project: 'Brand Identity & Logo Design' },
];

export const messages: Message[] = [
    {id: 'msg-1', senderId: 'user-4', text: 'Hi Ava, love your portfolio. We have a new project and I think you would be a great fit.', timestamp: '10:00 AM'},
    {id: 'msg-2', senderId: 'user-1', text: 'Hi Nova Digital! Thanks for reaching out. I\'d love to hear more about it.', timestamp: '10:01 AM'},
    {id: 'msg-3', senderId: 'user-4', text: 'We\'re looking to redesign our main landing page. It needs to be modern, fast, and highly converting. I can send over the brief.', timestamp: '10:02 AM'},
    {id: 'msg-4', senderId: 'user-1', text: 'Sounds exciting! Yes, please send it over. What\'s your budget and timeline for this?', timestamp: '10:03 AM'},
]

export const pitches: Pitch[] = [
  {
    id: 'pitch-1',
    brandName: 'Aroma Coffee Co.',
    challengeTitle: '2-Week Social Media Push for New Coffee Brand',
    challengeDescription: 'We are launching a new line of single-origin coffee beans and need a creative and engaging social media campaign to generate buzz and drive initial sales. The target audience is young professionals who appreciate quality and ethical sourcing.',
    category: 'Social Media',
    endDate: '2024-11-15',
    budget: 2500
  },
  {
    id: 'pitch-2',
    brandName: 'EcoWear',
    challengeTitle: 'T-Shirt Design for Sustainability Campaign',
    challengeDescription: 'Design a powerful and visually appealing t-shirt graphic that communicates our commitment to sustainability. The winning design will be featured in our upcoming "Wear the Change" collection.',
    category: 'Graphic Design',
    endDate: '2024-11-20',
    budget: 1000
  }
];
