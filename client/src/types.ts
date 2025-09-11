export type AnswerOption = { id: string; text: string; isCorrect: boolean };
export type Question = { id: string; text: string; options: AnswerOption[] };
export type Difficulty = 'debutant' | 'intermediaire' | 'expert';
export type Quiz = { id: string; title: string; description: string; difficulty?: Difficulty; questions: Question[] };
export type Result = { id: string; quizId: string; score: number; total: number; date: string };
export type Role = 'user' | 'admin';
export type User = { id: string; name: string; email: string; role: Role; avatar_url?: string | null; xp?: number; level?: number };



