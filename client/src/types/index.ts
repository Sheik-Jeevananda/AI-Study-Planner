export interface User {
  id: string;
  name: string;
  email: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface Syllabus {
  _id: string;
  title: string;
  fileName: string;
  preview?: string;
  createdAt: string;
}

export interface StudyDay {
  day: number;
  topic: string;
  tasks: string[];
  duration: string;
}

export interface StudyPlan {
  _id: string;
  title: string;
  totalDays: number;
  plan: StudyDay[];
  syllabusId: Syllabus | string;
  createdAt: string;
}