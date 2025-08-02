// types.ts
export type QuestionType = 'single' | 'multiple';

export interface QuestionData {
  id: number;
  title: string;
  type: QuestionType;
  options: string[];
}

export interface SurveyProps {
  questions: QuestionData[];
}
