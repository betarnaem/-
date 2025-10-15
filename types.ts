export enum GameMode {
  Quiz = 'quiz',
  Adventure = 'adventure',
  Teams = 'teams'
}

export enum QuestionType {
  MCQ = 'mcq',
  Open = 'open'
}

export enum Difficulty {
  Easy = 'easy',
  Medium = 'medium',
  Hard = 'hard',
}

export interface Question {
  category: string;
  type: QuestionType;
  q: string;
  options: string[];
  ans: number | string;
  difficulty: Difficulty;
}

export interface Team {
  name: string;
  score: number;
}
