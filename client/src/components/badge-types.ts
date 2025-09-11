// Types pour les badges et résultats détaillés
export interface Badge {
  id: number;
  name: string;
  description: string;
  icon: string;
  color: string;
  criteria_type: string;
  criteria_value: number;
  criteria_extra?: any;
  is_earned?: boolean;
  progress?: number;
  earned_at?: string;
}

export interface ResultDetails {
  result: {
    id: number;
    quiz_id: number;
    quiz_title: string;
    quiz_description: string;
    score: number;
    total_questions: number;
    percentage: number;
    time_taken: number;
    created_at: string;
  };
  questions: Array<{
    id: number;
    question: string;
    options: string[];
    correct_answer: string;
    user_answer: string;
    is_correct: boolean;
    time_spent: number;
    explanation: string;
  }>;
}
