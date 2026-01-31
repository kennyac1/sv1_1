
export enum QuestionType {
  MCQ = 'MCQ',
  TRUE_FALSE = 'TRUE_FALSE',
  SHORT_ANSWER = 'SHORT_ANSWER'
}

export interface Question {
  id: string;
  type: QuestionType;
  question: string;
  answer: string;
  options?: string[];
  chapterId: string;
}

export interface Chapter {
  id: string;
  title: string;
  description: string;
  color: string;
}

export enum AppMode {
  MENU = 'MENU',
  STUDY = 'STUDY',
  QUIZ = 'QUIZ'
}
