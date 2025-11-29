export enum ClassType {
  FULL = '全程班',
  HALF = '半程班',
  QA = '答题班',
  SPECIAL = '专题班',
  PREDICTION = '押题班',
  MOCK = '模拟考',
}

export enum GradingContentType {
  SHORT_ANSWER = '简答',
  NOUN_EXP = '名词解释',
  ESSAY = '论述',
  PRACTICAL = '实务',
  FULL_PAPER = '套卷',
}

export interface StudentRegistration {
  id: string;
  studentId: string;
  name: string;
  classType: ClassType;
  targetSchool: string;
  amount: number;
  registrationDate: string;
}

export interface GradingTask {
  id: string;
  graderId: string;
  studentId: string;
  contentType: GradingContentType;
  isCompleted: boolean;
  score?: number;
  comments?: string;
  createdAt: string;
}

export type ViewState = 'dashboard' | 'registration' | 'grading';
