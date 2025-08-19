export type Difficulty = "Easy" | "Medium" | "Hard";

export interface Problem {
  id: string;
  title: string;
  link: string;
  timeComplexity: string;
  spaceComplexity: string;
  intuition: string;
  categories: string[];
  solutionCode: string;
  codeLanguage: string;
  favorite: boolean;
  difficulty: Difficulty;
  createdAt: string;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  categories: string[];
  createdAt: string;
  updatedAt: string;
  userId: string;
}
