import { Link } from "react-router-dom";
type QuizLite = { id: string; title: string; description: string; difficulty?: 'debutant'|'intermediaire'|'expert'; category?: string | null };


export default function QuizCard({ quiz }: { quiz: QuizLite }) {
const diffIcon = quiz.difficulty === 'expert' ? '🔴' : quiz.difficulty === 'intermediaire' ? '🟠' : '🟢';
return (
<div className="card">
<div className="flex items-start justify-between">
  <div>
    <h3 className="text-lg font-semibold">{quiz.title}</h3>
    <p className="text-gray-600 mt-1">{quiz.description}</p>
    {quiz.category && (
      <div className="mt-2 text-xs text-gray-600">Catégorie: <span className="px-2 py-0.5 bg-gray-100 rounded-full">{quiz.category}</span></div>
    )}
  </div>
  {quiz.difficulty && (
    <span className="text-xs px-2 py-1 rounded-full bg-gray-100 capitalize flex items-center gap-1">{diffIcon}<span>{quiz.difficulty}</span></span>
  )}
</div>
<div className="mt-4 flex items-center justify-between">
<span className="text-sm text-gray-500">Quiz</span>
<Link className="btn btn-primary" to={`/play/${quiz.id}`}>Commencer</Link>
</div>
</div>
);
}