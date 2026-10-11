export type QuestionCategory = "classique" | "technique" | "comportemental";
export type QuestionType = "générale" | "technique" | "star";

export interface InterviewQuestion {
  id: number;
  category: QuestionCategory;
  question: string;
  type: QuestionType;
  conseils: string;
  exemple: string;
  keywords?: string[];
}

export interface UserAnswerNote {
  questionId: number;
  notes: string;
}
