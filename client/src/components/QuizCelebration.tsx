import { useEffect, useState } from 'react';

interface QuizCelebrationProps {
  score: number;
  total: number;
  onComplete?: () => void;
}

export default function QuizCelebration({ score, total, onComplete }: QuizCelebrationProps) {
  const [showCelebration, setShowCelebration] = useState(false);
  const [celebrationType, setCelebrationType] = useState<'perfect' | 'excellent' | 'good' | 'ok'>('ok');
  const percentage = Math.round((score / total) * 100);

  useEffect(() => {
    // Déterminer le type de célébration selon le score
    if (percentage === 100) {
      setCelebrationType('perfect');
    } else if (percentage >= 90) {
      setCelebrationType('excellent');
    } else if (percentage >= 70) {
      setCelebrationType('good');
    } else {
      setCelebrationType('ok');
    }

    // Afficher la célébration après un court délai
    const timer = setTimeout(() => {
      setShowCelebration(true);
    }, 500);

    return () => clearTimeout(timer);
  }, [percentage]);

  useEffect(() => {
    if (showCelebration) {
      // Masquer la célébration après 4 secondes
      const timer = setTimeout(() => {
        setShowCelebration(false);
        onComplete?.();
      }, 4000);

      return () => clearTimeout(timer);
    }
  }, [showCelebration, onComplete]);

  const getCelebrationData = () => {
    switch (celebrationType) {
      case 'perfect':
        return {
          emoji: '🎉',
          title: 'PARFAIT !',
          subtitle: 'Score parfait !',
          message: 'Vous êtes un génie !',
          confetti: true,
          color: 'from-yellow-400 via-red-500 to-pink-500',
          bgColor: 'from-yellow-50 to-pink-50'
        };
      case 'excellent':
        return {
          emoji: '🏆',
          title: 'EXCELLENT !',
          subtitle: 'Très bon score !',
          message: 'Vous maîtrisez parfaitement !',
          confetti: true,
          color: 'from-green-400 via-blue-500 to-purple-500',
          bgColor: 'from-green-50 to-purple-50'
        };
      case 'good':
        return {
          emoji: '👏',
          title: 'BRAVO !',
          subtitle: 'Bon score !',
          message: 'Continuez comme ça !',
          confetti: false,
          color: 'from-blue-400 to-indigo-500',
          bgColor: 'from-blue-50 to-indigo-50'
        };
      default:
        return {
          emoji: '👍',
          title: 'BIEN JOUÉ !',
          subtitle: 'Score correct !',
          message: 'Vous progressez !',
          confetti: false,
          color: 'from-gray-400 to-gray-500',
          bgColor: 'from-gray-50 to-gray-100'
        };
    }
  };

  const celebrationData = getCelebrationData();

  if (!showCelebration) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      {/* Confettis animés */}
      {celebrationData.confetti && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className={`absolute w-2 h-2 rounded-full animate-confetti`}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                backgroundColor: ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3'][Math.floor(Math.random() * 6)],
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 2}s`
              }}
            />
          ))}
        </div>
      )}

      {/* Modal de célébration */}
      <div className={`relative bg-gradient-to-br ${celebrationData.bgColor} rounded-3xl p-8 mx-4 max-w-md w-full text-center transform animate-bounce-in shadow-2xl`}>
        {/* Icône principale */}
        <div className="text-8xl mb-4 animate-bounce-slow">
          {celebrationData.emoji}
        </div>

        {/* Titre */}
        <h2 className={`text-4xl font-bold mb-2 bg-gradient-to-r ${celebrationData.color} bg-clip-text text-transparent`}>
          {celebrationData.title}
        </h2>

        {/* Sous-titre */}
        <p className="text-xl text-gray-700 mb-2 font-semibold">
          {celebrationData.subtitle}
        </p>

        {/* Score */}
        <div className="text-6xl font-bold mb-4 text-gray-800">
          {score}/{total}
        </div>

        {/* Pourcentage */}
        <div className={`text-3xl font-bold mb-4 bg-gradient-to-r ${celebrationData.color} bg-clip-text text-transparent`}>
          {percentage}%
        </div>

        {/* Message */}
        <p className="text-lg text-gray-600 mb-6">
          {celebrationData.message}
        </p>

        {/* Barre de progression animée */}
        <div className="w-full bg-gray-200 rounded-full h-4 mb-6 overflow-hidden">
          <div 
            className={`h-4 bg-gradient-to-r ${celebrationData.color} rounded-full transition-all duration-2000 ease-out`}
            style={{ width: `${percentage}%` }}
          />
        </div>

        {/* Bouton de fermeture */}
        <button
          onClick={() => {
            setShowCelebration(false);
            onComplete?.();
          }}
          className="px-6 py-3 bg-white text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors shadow-lg"
        >
          Continuer
        </button>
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

        @keyframes confetti {
          0% {
            transform: translateY(-100vh) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }

        .animate-bounce-in {
          animation: bounce-in 0.8s ease-out;
        }

        .animate-confetti {
          animation: confetti linear infinite;
        }

        .animate-bounce-slow {
          animation: bounce 2s infinite;
        }
      `}</style>
    </div>
  );
}
