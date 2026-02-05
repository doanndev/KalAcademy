
export enum PageType {
  LANDING = 'LANDING',
  DASHBOARD = 'DASHBOARD',
  LEARNING = 'LEARNING',
  LOGIN = 'LOGIN',
  SIGNUP = 'SIGNUP'
}

export interface Course {
  id: string;
  title: string;
  description: string;
  price: number;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  image: string;
  tags: string[];
}

export interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
  isLocked?: boolean;
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  completed: boolean;
  isActive?: boolean;
}
