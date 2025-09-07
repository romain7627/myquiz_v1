import type { ResultDetails as ResultDetailsType } from './badge-types';

interface ResultDetailsProps {
  resultDetails: ResultDetailsType;
  onClose: () => void;
}

export default function ResultDetails({ resultDetails, onClose }: ResultDetailsProps) {
  const { result, questions } = resultDetails;

  const formatTime = (seconds: number) => {
    if (seconds < 60) return `${seconds}s`;
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}m ${remainingSeconds}s`;
  };

  const getScoreColor = (percentage: number) => {
    if (percentage >= 90) return 'text-green-600';
    if (percentage >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b p-6">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{result.quiz_title}</h2>
              <p className="text-gray-600 mt-1">{result.quiz_description}</p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 text-2xl"
            >
              ×
            </button>
          </div>
          
          {/* Score Summary */}
          <div className="mt-4 grid grid-cols-3 gap-4">
            <div className="text-center">
              <p className="text-sm text-gray-500">Score</p>
              <p className={`text-2xl font-bold ${getScoreColor(result.percentage)}`}>
                {result.score}/{result.total_questions}
              </p>
              <p className={`text-sm ${getScoreColor(result.percentage)}`}>
                {result.percentage}%
              </p>
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-500">Temps</p>
              <p className="text-2xl font-bold text-gray-900">
                {formatTime(result.time_taken)}
              </p>
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-500">Date</p>
              <p className="text-sm text-gray-900">
                {new Date(result.created_at).toLocaleDateString('fr-FR')}
              </p>
            </div>
          </div>
        </div>

        {/* Questions */}
        <div className="p-6 space-y-6">
          {questions.map((question, index) => (
            <div key={question.id} className="border rounded-lg p-4">
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-medium text-gray-900">
                  Question {index + 1}
                </h3>
                <div className="flex items-center space-x-2">
                  {question.is_correct ? (
                    <span className="text-green-600 text-sm font-medium">✓ Correct</span>
                  ) : (
                    <span className="text-red-600 text-sm font-medium">✗ Incorrect</span>
                  )}
                  {question.time_spent > 0 && (
                    <span className="text-xs text-gray-500">
                      {formatTime(question.time_spent)}
                    </span>
                  )}
                </div>
              </div>

              <p className="text-gray-800 mb-4">{question.question}</p>

              {/* Options */}
              <div className="space-y-2 mb-4">
                {question.options.map((option, optionIndex) => {
                  const isCorrect = option === question.correct_answer;
                  const isUserAnswer = option === question.user_answer;
                  
                  let optionClass = 'p-3 rounded border text-sm';
                  
                  if (isCorrect) {
                    optionClass += ' bg-green-50 border-green-200 text-green-800';
                  } else if (isUserAnswer && !isCorrect) {
                    optionClass += ' bg-red-50 border-red-200 text-red-800';
                  } else {
                    optionClass += ' bg-gray-50 border-gray-200 text-gray-700';
                  }

                  return (
                    <div key={optionIndex} className={optionClass}>
                      <div className="flex items-center space-x-2">
                        {isCorrect && <span className="text-green-600">✓</span>}
                        {isUserAnswer && !isCorrect && <span className="text-red-600">✗</span>}
                        <span>{option}</span>
                        {isCorrect && <span className="text-xs text-green-600 ml-auto">Bonne réponse</span>}
                        {isUserAnswer && !isCorrect && <span className="text-xs text-red-600 ml-auto">Votre réponse</span>}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Explanation */}
              {question.explanation && (
                <div className="bg-blue-50 border border-blue-200 rounded p-3">
                  <h4 className="font-medium text-blue-900 mb-2">💡 Explication</h4>
                  <p className="text-blue-800 text-sm">{question.explanation}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-gray-50 border-t p-4">
          <div className="flex justify-end">
            <button
              onClick={onClose}
              className="btn btn-primary"
            >
              Fermer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
