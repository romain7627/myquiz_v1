import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import SimpleFloatingParticles from "../components/3D/SimpleFloatingParticles";
import SimpleFloatingObjects from "../components/3D/SimpleFloatingObjects";
import SimpleCard3D from "../components/3D/SimpleCard3D";
import SimpleHolographicText from "../components/3D/SimpleHolographicText";

interface LeaderboardEntry {
  id: string;
  name: string;
  avatar_url?: string;
  xp: number;
  level: number;
  totalQuizzes: number;
  averageScore: number;
  streak: number;
  rank: number;
}

export default function Leaderboard() {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [timeframe, setTimeframe] = useState<'daily' | 'weekly' | 'monthly' | 'all'>('weekly');

  useEffect(() => {
    // Simulation de données de leaderboard
    const mockData: LeaderboardEntry[] = [
      {
        id: '1',
        name: 'Alex CodeMaster',
        xp: 2450,
        level: 12,
        totalQuizzes: 45,
        averageScore: 87,
        streak: 7,
        rank: 1
      },
      {
        id: '2',
        name: 'Sarah DevPro',
        xp: 2380,
        level: 11,
        totalQuizzes: 42,
        averageScore: 85,
        streak: 5,
        rank: 2
      },
      {
        id: '3',
        name: 'Mike TechGuru',
        xp: 2200,
        level: 10,
        totalQuizzes: 38,
        averageScore: 82,
        streak: 3,
        rank: 3
      }
    ];
    
    setTimeout(() => {
      setLeaderboard(mockData);
      setLoading(false);
    }, 1000);
  }, [timeframe]);

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return '🥇';
      case 2: return '🥈';
      case 3: return '🥉';
      default: return `#${rank}`;
    }
  };

  const getLevelColor = (level: number) => {
    if (level >= 10) return 'text-purple-600';
    if (level >= 5) return 'text-blue-600';
    return 'text-green-600';
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      <SimpleFloatingParticles />
      <SimpleFloatingObjects />
      
      <div className="relative z-10 container-app py-6 px-4">
        {/* Header spectaculaire */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-center mb-8"
        >
          <SimpleHolographicText 
            text="🏆 Classement Global" 
            className="mb-4 text-responsive-2xl"
            color="#feca57"
          />
          <motion.p 
            className="text-base sm:text-lg md:text-xl text-gray-600 max-w-xs sm:max-w-md md:max-w-2xl mx-auto mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Découvrez les meilleurs codeurs et défiez-vous entre amis !
          </motion.p>
        </motion.div>

        {/* Filtres de temps */}
        <motion.div 
          className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-6 sm:mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          {(['daily', 'weekly', 'monthly', 'all'] as const).map((period) => (
            <motion.button
              key={period}
              className={`px-3 sm:px-4 md:px-6 py-2 sm:py-3 rounded-xl font-semibold transition-all duration-300 text-sm sm:text-base ${
                timeframe === period
                  ? 'bg-gradient-to-r from-yellow-500 to-orange-600 text-white shadow-lg'
                  : 'text-gray-600 hover:bg-white hover:text-yellow-600'
              }`}
              whileHover={{ scale: 1.05, rotateY: 5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setTimeframe(period)}
            >
              {period === 'daily' && '📅 Quotidien'}
              {period === 'weekly' && '📊 Hebdomadaire'}
              {period === 'monthly' && '📈 Mensuel'}
              {period === 'all' && '🏆 Tous temps'}
            </motion.button>
          ))}
        </motion.div>

        {/* Tableau de classement */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <SimpleCard3D color="#feca57">
            <div className="p-4 sm:p-6 lg:p-8">
              {loading ? (
                <div className="text-center py-8 sm:py-12">
                  <motion.div 
                    className="text-4xl sm:text-6xl mb-4"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  >
                    ⏳
                  </motion.div>
                  <p className="text-lg sm:text-xl text-gray-600">Chargement du classement...</p>
                </div>
              ) : (
                <div className="space-y-3 sm:space-y-4">
                  {leaderboard.map((entry, index) => (
                    <motion.div
                      key={entry.id}
                      className={`flex flex-col sm:flex-row items-center gap-3 sm:gap-4 lg:gap-6 p-4 sm:p-6 rounded-2xl transition-all duration-300 ${
                        entry.rank <= 3 
                          ? 'bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-200' 
                          : 'bg-white border-2 border-gray-100 hover:border-gray-200'
                      }`}
                      initial={{ opacity: 0, x: -50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1, duration: 0.6 }}
                      whileHover={{ scale: 1.02, rotateY: 2 }}
                    >
                      {/* Rang */}
                      <div className="text-2xl sm:text-3xl font-bold text-center w-12 sm:w-16">
                        {getRankIcon(entry.rank)}
                      </div>

                      {/* Avatar */}
                      <div className="relative">
                        <img 
                          src={entry.avatar_url || '/default-avatar.svg'} 
                          alt={entry.name}
                          className="w-12 h-12 sm:w-16 sm:h-16 rounded-full border-4 border-white shadow-lg"
                        />
                        {entry.rank <= 3 && (
                          <div className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 w-5 h-5 sm:w-6 sm:h-6 bg-yellow-400 rounded-full flex items-center justify-center text-xs font-bold">
                            {entry.rank}
                          </div>
                        )}
                      </div>

                      {/* Informations utilisateur */}
                      <div className="flex-1 text-center sm:text-left">
                        <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-1">
                          {entry.name}
                        </h3>
                        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 sm:gap-4 text-xs sm:text-sm text-gray-600">
                          <span className={`font-semibold ${getLevelColor(entry.level)}`}>
                            Niveau {entry.level}
                          </span>
                          <span className="flex items-center gap-1">
                            ⚡ {entry.xp} XP
                          </span>
                          <span className="flex items-center gap-1">
                            🎯 {entry.totalQuizzes} quiz
                          </span>
                          <span className="flex items-center gap-1">
                            🔥 {entry.streak} jours
                          </span>
                        </div>
                      </div>

                      {/* Score moyen */}
                      <div className="text-center sm:text-right">
                        <div className="text-xl sm:text-2xl font-bold text-indigo-600 mb-1">
                          {entry.averageScore}%
                        </div>
                        <div className="text-xs sm:text-sm text-gray-500">Score moyen</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </SimpleCard3D>
        </motion.div>

        {/* Statistiques globales */}
        <motion.div 
          className="grid gap-6 md:grid-cols-3 mt-8"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
        >
          <SimpleCard3D color="#4ecdc4">
            <div className="text-center p-6">
              <motion.div 
                className="text-4xl mb-3"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                👥
              </motion.div>
              <div className="text-3xl font-bold text-blue-600 mb-2">1,247</div>
              <div className="text-gray-600">Joueurs actifs</div>
            </div>
          </SimpleCard3D>

          <SimpleCard3D color="#96ceb4">
            <div className="text-center p-6">
              <motion.div 
                className="text-4xl mb-3"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                🎯
              </motion.div>
              <div className="text-3xl font-bold text-green-600 mb-2">15,892</div>
              <div className="text-gray-600">Quiz complétés</div>
            </div>
          </SimpleCard3D>

          <SimpleCard3D color="#ff9ff3">
            <div className="text-center p-6">
              <motion.div 
                className="text-4xl mb-3"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                ⚡
              </motion.div>
              <div className="text-3xl font-bold text-pink-600 mb-2">2.3M</div>
              <div className="text-gray-600">XP distribués</div>
            </div>
          </SimpleCard3D>
        </motion.div>
      </div>
    </div>
  );
}
