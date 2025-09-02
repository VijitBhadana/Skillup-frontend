export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'instructor' | 'admin';
  avatar?: string;
  isEmailVerified: boolean;
  createdAt: string;
  lastLogin?: string;
  preferences?: {
    learningStyle: string;
    interests: string[];
    notifications: boolean;
  };
  stats?: {
    coursesCompleted: number;
    studyHours: number;
    currentStreak: number;
    certificates: number;
  };
}

export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  price: number;
  originalPrice?: number;
  rating: number;
  students: number;
  duration: string;
  lessons: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  category: string;
  tags: string[];
  instructor: {
    id: string;
    name: string;
    title: string;
    avatar: string;
  };
  curriculum: LessonSection[];
  features: string[];
  requirements: string[];
  whatYouWillLearn: string[];
  isPurchased?: boolean;
  progress?: number;
  lastAccessed?: string;
}

export interface LessonSection {
  id: string;
  title: string;
  lessons: Lesson[];
  duration: string;
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  type: 'video' | 'text' | 'quiz';
  videoUrl?: string;
  content?: string;
  isCompleted?: boolean;
  isLocked?: boolean;
  dppQuestions?: DPPQuestion[];
}

export interface DPPQuestion {
  id: string;
  type: 'mcq' | 'short-answer' | 'true-false';
  question: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
}

export interface ChatMessage {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
  context?: any;
}