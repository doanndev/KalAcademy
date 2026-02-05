
import { Course, Module } from './types';

export const FEATURED_COURSES: Course[] = [
  {
    id: '1',
    title: 'Full-Stack Development',
    description: 'Master the MERN stack and learn how to deploy production-scale applications on AWS.',
    price: 499,
    duration: '12 Weeks',
    level: 'Intermediate',
    image: 'https://picsum.photos/seed/fullstack/800/450',
    tags: ['MERN', 'AWS', 'Docker']
  },
  {
    id: '2',
    title: 'Python for AI',
    description: 'Build LLM applications and integrate OpenAI models into your Python scripts.',
    price: 349,
    duration: '8 Weeks',
    level: 'Beginner',
    image: 'https://picsum.photos/seed/pythonai/800/450',
    tags: ['Python', 'AI', 'LLM']
  },
  {
    id: '3',
    title: 'Advanced Data Structures',
    description: 'The ultimate preparation for FAANG coding interviews. Optimize for performance.',
    price: 299,
    duration: '6 Weeks',
    level: 'Advanced',
    image: 'https://picsum.photos/seed/algo/800/450',
    tags: ['Algos', 'Big O', 'Interviews']
  }
];

export const COURSE_MODULES: Module[] = [
  {
    id: 'm1',
    title: 'System Design Fundamentals',
    lessons: [
      { id: 'l1', title: 'Scalability Principles', duration: '12:30', completed: true },
      { id: 'l2', title: 'Load Balancer Types', duration: '18:45', completed: true }
    ]
  },
  {
    id: 'm2',
    title: 'Database Optimization',
    lessons: [
      { id: 'l3', title: 'Query Indexing Strategies', duration: '24:12', completed: true },
      { id: 'l4', title: 'Distributed Locking with Redis', duration: '22:45', completed: false, isActive: true },
      { id: 'l5', title: 'Partitioning & Sharding', duration: '31:10', completed: false }
    ]
  },
  {
    id: 'm3',
    title: 'Microservices Infra',
    isLocked: true,
    lessons: [
      { id: 'l6', title: 'Docker Containerization', duration: '20:15', completed: false },
      { id: 'l7', title: 'Kubernetes Orchestration', duration: '45:00', completed: false }
    ]
  }
];
