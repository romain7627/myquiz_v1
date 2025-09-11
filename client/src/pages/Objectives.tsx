import { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { request } from "../lib/api";

interface Objective {
  id: string;
  title: string;
  description: string;
  progress: number;
  completed: boolean;
  reward: string;
}

interface Stats {
  total_quizzes: number;
  total_score: number;
  total_questions: number;
  average_score: number;
}

interface User {
  xp: number;
  level: number;
}

export default function Objectives() {
  const { user } = useAuth();
  const [objectives, setObjectives] = useState<Objective[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [userData, setUserData] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadObjectives();
  }, []);

  const loadObjectives = async () => {
    try {
      const data = await request('objectives');
      setObjectives(data.objectives || []);
      setStats(data.stats);
      setUserData(data.user);
    } catch (e) {
      console.error('Error loading objectives:', e);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container-app py-6 px-4">
        <p className="text-gray-600">Chargement...</p>
      </div>
    );
  }

  return (
    <div className="container-app py-6 px-4">
      {/* Header spectaculaire */}
      <div className="text-center mb-8 sm:mb-12">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 bg-clip-text text-transparent mb-4">
          🎯 Mes Objectifs
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-xs sm:max-w-md md:max-w-2xl mx-auto">
          Suivez votre progression et atteignez vos objectifs de programmation
        </p>
        <div className="mt-4 sm:mt-6 flex flex-wrap justify-center gap-2 sm:gap-4">
          <div className="flex items-center gap-2 bg-orange-50 px-3 sm:px-4 py-2 rounded-full">
            <span className="text-lg sm:text-2xl">🏆</span>
            <span className="font-semibold text-orange-700 text-sm sm:text-base">Niveau {userData?.level || 1}</span>
          </div>
          <div className="flex items-center gap-2 bg-blue-50 px-3 sm:px-4 py-2 rounded-full">
            <span className="text-lg sm:text-2xl">⚡</span>
            <span className="font-semibold text-blue-700 text-sm sm:text-base">{userData?.xp || 0} XP</span>
          </div>
          <div className="flex items-center gap-2 bg-green-50 px-3 sm:px-4 py-2 rounded-full">
            <span className="text-lg sm:text-2xl">🎯</span>
            <span className="font-semibold text-green-700 text-sm sm:text-base">{objectives.length} Objectifs</span>
          </div>
        </div>
      </div>

      <div className="max-w-xs sm:max-w-2xl md:max-w-6xl mx-auto">
        {/* Statistiques générales avec design moderne */}
        {stats && userData && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-12">
            <div className="card bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0 text-center transform hover:scale-105 transition-all duration-300">
              <div className="text-4xl font-bold mb-2">{userData.level}</div>
              <div className="text-blue-100">Niveau actuel</div>
              <div className="text-2xl mt-2">🏆</div>
            </div>
            <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white border-0 text-center transform hover:scale-105 transition-all duration-300">
              <div className="text-4xl font-bold mb-2">{userData.xp}</div>
              <div className="text-green-100">Points d'expérience</div>
              <div className="text-2xl mt-2">⚡</div>
            </div>
            <div className="card bg-gradient-to-br from-purple-500 to-purple-600 text-white border-0 text-center transform hover:scale-105 transition-all duration-300">
              <div className="text-4xl font-bold mb-2">{stats.total_quizzes}</div>
              <div className="text-purple-100">Quizzes complétés</div>
              <div className="text-2xl mt-2">📚</div>
            </div>
            <div className="card bg-gradient-to-br from-orange-500 to-orange-600 text-white border-0 text-center transform hover:scale-105 transition-all duration-300">
              <div className="text-4xl font-bold mb-2">{Math.round(stats.average_score)}%</div>
              <div className="text-orange-100">Score moyen</div>
              <div className="text-2xl mt-2">📊</div>
            </div>
          </div>
        )}

        {/* Progression générale avec design moderne */}
        {userData && (
          <div className="card bg-gradient-to-r from-indigo-50 to-purple-50 border-0 mb-12">
            <div className="p-8">
              <h2 className="text-2xl font-bold mb-6 text-center">📈 Progression vers le niveau suivant</h2>
              <div className="space-y-4">
                <div className="flex justify-between text-lg font-semibold">
                  <span className="text-gray-700">Niveau {userData.level} → {userData.level + 1}</span>
                  <span className="text-indigo-600">{userData.xp % 100}/100 XP</span>
                </div>
                <div className="relative">
                  <div className="w-full bg-gray-200 rounded-full h-6 overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-indigo-500 to-purple-600 h-6 rounded-full transition-all duration-1000 ease-out flex items-center justify-end pr-2" 
                      style={{ width: `${(userData.xp % 100)}%` }}
                    >
                      <span className="text-white text-sm font-bold">
                        {Math.round((userData.xp % 100))}%
                      </span>
                    </div>
                  </div>
                  <div className="text-center mt-4">
                    <span className="text-gray-600">
                      {100 - (userData.xp % 100)} XP restants pour le niveau suivant
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Objectifs */}
        <div className="space-y-4">
          {objectives.map((objective) => (
            <div key={objective.id} className={`card ${objective.completed ? 'bg-green-50 border-green-200' : ''}`}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${
                    objective.completed ? 'bg-green-500' : 'bg-gray-400'
                  }`}>
                    {objective.completed ? '✓' : '○'}
                  </div>
                  <div>
                    <h3 className="font-semibold">{objective.title}</h3>
                    <p className="text-sm text-gray-600">{objective.description}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-brand-500">{objective.reward}</div>
                  <div className="text-xs text-gray-500">Récompense</div>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Progression</span>
                  <span>{Math.round(objective.progress)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-300 ${
                      objective.completed ? 'bg-green-500' : 'bg-brand-500'
                    }`}
                    style={{ width: `${Math.min(objective.progress, 100)}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Conseils */}
        <div className="card mt-8 bg-blue-50 border-blue-200">
          <h3 className="font-semibold text-blue-800 mb-2">💡 Conseils pour progresser</h3>
          <ul className="text-sm text-blue-700 space-y-1">
            <li>• Complétez des quizzes régulièrement pour gagner de l'XP</li>
            <li>• Les quizzes difficiles donnent plus de points</li>
            <li>• Maintenez une bonne précision pour débloquer des badges</li>
            <li>• Explorez différentes catégories pour diversifier vos compétences</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
