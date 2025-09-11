import { useEffect, useState } from 'react';
import Confetti from './Confetti';

interface QuizResultProps {
  score: number;
  total: number;
  onContinue: () => void;
  onRetry?: () => void;
}

export default function QuizResult({ score, total, onContinue, onRetry }: QuizResultProps) {
  const [showResult, setShowResult] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const percentage = Math.round((score / total) * 100);

  useEffect(() => {
    // Afficher le résultat après un court délai
    const timer = setTimeout(() => {
      setShowResult(true);
      // Afficher les confettis pour les bons scores
      if (percentage >= 80) {
        setShowConfetti(true);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [percentage]);

  const getResultData = () => {
    if (percentage === 100) {
      return {
        emoji: '🎉',
        title: 'PARFAIT !',
        message: 'Score parfait ! Vous êtes un génie !',
        color: 'from-yellow-400 via-red-500 to-pink-500',
        bgColor: 'from-yellow-50 to-pink-50',
        showConfetti: true
      };
    } else if (percentage >= 90) {
      return {
        emoji: '🏆',
        title: 'EXCELLENT !',
        message: 'Très bon score ! Vous maîtrisez parfaitement !',
        color: 'from-green-400 via-blue-500 to-purple-500',
        bgColor: 'from-green-50 to-purple-50',
        showConfetti: true
      };
    } else if (percentage >= 80) {
      return {
        emoji: '👏',
        title: 'BRAVO !',
        message: 'Bon score ! Continuez comme ça !',
        color: 'from-blue-400 to-indigo-500',
        bgColor: 'from-blue-50 to-indigo-50',
        showConfetti: true
      };
    } else if (percentage >= 60) {
      return {
        emoji: '👍',
        title: 'BIEN JOUÉ !',
        message: 'Score correct ! Vous progressez !',
        color: 'from-indigo-400 to-purple-500',
        bgColor: 'from-indigo-50 to-purple-50',
        showConfetti: false
      };
    } else {
      return {
        emoji: '💪',
        title: 'CONTINUEZ !',
        message: 'Pas mal ! Continuez à vous entraîner !',
        color: 'from-gray-400 to-gray-500',
        bgColor: 'from-gray-50 to-gray-100',
        showConfetti: false
      };
    }
  };

  const resultData = getResultData();

  if (!showResult) return null;

  return (
    <>
      {/* Confettis */}
      <Confetti active={showConfetti && resultData.showConfetti} duration={4000} />

      {/* Overlay */}
      <div className="fixed inset-0 z-40 flex items-center justify-center bg-black bg-opacity-50">
        {/* Modal de résultat */}
        <div className={`relative bg-gradient-to-br ${resultData.bgColor} rounded-3xl p-8 mx-4 max-w-md w-full text-center transform animate-bounce-in shadow-2xl border-4 border-white`}>
          {/* Icône principale */}
          <div className="text-8xl mb-4 animate-bounce-slow">
            {resultData.emoji}
          </div>

          {/* Titre */}
          <h2 className={`text-4xl font-bold mb-2 bg-gradient-to-r ${resultData.color} bg-clip-text text-transparent`}>
            {resultData.title}
          </h2>

          {/* Score */}
          <div className="text-6xl font-bold mb-4 text-gray-800">
            {score}/{total}
          </div>

          {/* Pourcentage */}
          <div className={`text-3xl font-bold mb-4 bg-gradient-to-r ${resultData.color} bg-clip-text text-transparent`}>
            {percentage}%
          </div>

          {/* Message */}
          <p className="text-lg text-gray-600 mb-6">
            {resultData.message}
          </p>

          {/* Barre de progression animée */}
          <div className="w-full bg-gray-200 rounded-full h-4 mb-6 overflow-hidden">
            <div 
              className={`h-4 bg-gradient-to-r ${resultData.color} rounded-full transition-all duration-2000 ease-out`}
              style={{ width: `${percentage}%` }}
            />
          </div>

          {/* Boutons d'action */}
          <div className="flex gap-4 justify-center">
            {onRetry && percentage < 80 && (
              <button
                onClick={onRetry}
                className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-colors shadow-lg"
              >
                🔄 Réessayer
              </button>
            )}
            <button
              onClick={onContinue}
              className="px-6 py-3 bg-white text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors shadow-lg"
            >
              ✅ Continuer
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes bounce-in {
          0% {
            transform: scale(0.3) rotate(-10deg);
            opacity: 0;
          }
          50% {
            transform: scale(1.05) rotate(5deg);
            opacity: 0.8;
          }
          70% {
            transform: scale(0.95) rotate(-2deg);
            opacity: 0.9;
          }
          100% {
            transform: scale(1) rotate(0deg);
            opacity: 1;
          }
        }

        .animate-bounce-in {
          animation: bounce-in 0.8s ease-out;
        }

        .animate-bounce-slow {
          animation: bounce 2s infinite;
        }
      `}</style>
    </>
  );
}
