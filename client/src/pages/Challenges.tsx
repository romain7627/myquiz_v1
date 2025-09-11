import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import SimpleFloatingParticles from "../components/3D/SimpleFloatingParticles";
import SimpleFloatingObjects from "../components/3D/SimpleFloatingObjects";
import SimpleCard3D from "../components/3D/SimpleCard3D";
import SimpleHolographicText from "../components/3D/SimpleHolographicText";

interface Challenge {
  id: string;
  title: string;
  description: string;
  type: 'daily' | 'weekly' | 'special' | 'streak';
  reward: {
    xp: number;
    badge?: string;
    title?: string;
  };
  progress: number;
  maxProgress: number;
  completed: boolean;
  difficulty: 'easy' | 'medium' | 'hard';
  category: string;
  icon: string;
  deadline?: string;
}

export default function Challenges() {
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [selectedType, setSelectedType] = useState<'all' | 'daily' | 'weekly' | 'special' | 'streak'>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulation de données de défis
    const mockChallenges: Challenge[] = [
      {
        id: '1',
        title: 'Marathon du Code',
        description: 'Complétez 5 quiz en une journée',
        type: 'daily',
        reward: { xp: 500, badge: 'marathon-runner' },
        progress: 3,
        maxProgress: 5,
        completed: false,
        difficulty: 'medium',
        category: 'Endurance',
        icon: '🏃‍♂️',
        deadline: '2024-01-15'
      },
      {
        id: '2',
        title: 'Maître JavaScript',
        description: 'Obtenez 90% de bonnes réponses sur 10 quiz JavaScript',
        type: 'weekly',
        reward: { xp: 1000, badge: 'js-master', title: 'Expert JS' },
        progress: 7,
        maxProgress: 10,
        completed: false,
        difficulty: 'hard',
        category: 'JavaScript',
        icon: '🟨'
      },
      {
        id: '3',
        title: 'Série de Victoires',
        description: 'Gagnez 7 quiz consécutifs',
        type: 'streak',
        reward: { xp: 750, badge: 'streak-master' },
        progress: 5,
        maxProgress: 7,
        completed: false,
        difficulty: 'hard',
        category: 'Performance',
        icon: '🔥'
      },
      {
        id: '4',
        title: 'Débutant Motivé',
        description: 'Complétez votre premier quiz',
        type: 'special',
        reward: { xp: 100, badge: 'first-step' },
        progress: 1,
        maxProgress: 1,
        completed: true,
        difficulty: 'easy',
        category: 'Première fois',
        icon: '🎯'
      },
      {
        id: '5',
        title: 'Explorateur de Catégories',
        description: 'Jouez à au moins un quiz dans 5 catégories différentes',
        type: 'weekly',
        reward: { xp: 600, badge: 'explorer' },
        progress: 3,
        maxProgress: 5,
        completed: false,
        difficulty: 'medium',
        category: 'Diversité',
        icon: '🗺️'
      }
    ];
    
    setTimeout(() => {
      setChallenges(mockChallenges);
      setLoading(false);
    }, 1000);
  }, []);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'text-green-600 bg-green-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'hard': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'daily': return 'text-blue-600 bg-blue-100';
      case 'weekly': return 'text-purple-600 bg-purple-100';
      case 'special': return 'text-pink-600 bg-pink-100';
      case 'streak': return 'text-orange-600 bg-orange-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const filteredChallenges = challenges.filter(challenge => 
    selectedType === 'all' || challenge.type === selectedType
  );

  const completedChallenges = challenges.filter(c => c.completed).length;
  const totalChallenges = challenges.length;
  const completionRate = Math.round((completedChallenges / totalChallenges) * 100);

  return (
    <div className="relative min-h-screen overflow-hidden">
      <SimpleFloatingParticles />
      <SimpleFloatingObjects />
      
      <div className="relative z-10 container-app py-6 px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-center mb-8 sm:mb-12"
        >
          <SimpleHolographicText 
            text="🎯 Défis & Missions" 
            className="mb-4 sm:mb-6 text-responsive-2xl"
            color="#ff6b6b"
          />
          <motion.p 
            className="text-base sm:text-lg md:text-xl text-gray-600 max-w-xs sm:max-w-md md:max-w-2xl mx-auto mb-6 sm:mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Relevez des défis, gagnez des récompenses et progressez dans votre apprentissage !
          </motion.p>
        </motion.div>

        {/* Statistiques globales */}
        <motion.div 
          className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mb-6 sm:mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <SimpleCard3D color="#4ecdc4">
            <div className="text-center p-4 sm:p-6">
              <motion.div 
                className="text-3xl sm:text-4xl mb-3"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                🏆
              </motion.div>
              <div className="text-2xl sm:text-3xl font-bold text-blue-600 mb-2">{completedChallenges}</div>
              <div className="text-sm sm:text-base text-gray-600">Défis complétés</div>
            </div>
          </SimpleCard3D>

          <SimpleCard3D color="#96ceb4">
            <div className="text-center p-4 sm:p-6">
              <motion.div 
                className="text-3xl sm:text-4xl mb-3"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                📊
              </motion.div>
              <div className="text-2xl sm:text-3xl font-bold text-green-600 mb-2">{completionRate}%</div>
              <div className="text-sm sm:text-base text-gray-600">Taux de réussite</div>
            </div>
          </SimpleCard3D>

          <SimpleCard3D color="#feca57">
            <div className="text-center p-4 sm:p-6">
              <motion.div 
                className="text-3xl sm:text-4xl mb-3"
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              >
                ⚡
              </motion.div>
              <div className="text-2xl sm:text-3xl font-bold text-yellow-600 mb-2">
                {challenges.reduce((sum, c) => sum + (c.completed ? c.reward.xp : 0), 0)}
              </div>
              <div className="text-gray-600">XP gagnés</div>
            </div>
          </SimpleCard3D>
        </motion.div>

        {/* Filtres */}
        <motion.div 
          className="flex justify-center gap-4 mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          {(['all', 'daily', 'weekly', 'special', 'streak'] as const).map((type) => (
            <motion.button
              key={type}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                selectedType === type
                  ? 'bg-gradient-to-r from-red-500 to-pink-600 text-white shadow-lg'
                  : 'text-gray-600 hover:bg-white hover:text-red-600'
              }`}
              whileHover={{ scale: 1.05, rotateY: 5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedType(type)}
            >
              {type === 'all' && '🎯 Tous'}
              {type === 'daily' && '📅 Quotidien'}
              {type === 'weekly' && '📊 Hebdomadaire'}
              {type === 'special' && '⭐ Spéciaux'}
              {type === 'streak' && '🔥 Série'}
            </motion.button>
          ))}
        </motion.div>

        {/* Liste des défis */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          <SimpleCard3D color="#ff6b6b">
            <div className="p-8">
              {loading ? (
                <div className="text-center py-12">
                  <motion.div 
                    className="text-6xl mb-4"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  >
                    ⏳
                  </motion.div>
                  <p className="text-xl text-gray-600">Chargement des défis...</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {filteredChallenges.map((challenge, index) => (
                    <motion.div
                      key={challenge.id}
                      className={`p-6 rounded-2xl border-2 transition-all duration-300 ${
                        challenge.completed 
                          ? 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-200' 
                          : 'bg-white border-gray-100 hover:border-gray-200'
                      }`}
                      initial={{ opacity: 0, x: -50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1, duration: 0.6 }}
                      whileHover={{ scale: 1.02, rotateY: 2 }}
                    >
                      <div className="flex items-start gap-6">
                        {/* Icône */}
                        <div className="text-4xl">
                          {challenge.completed ? '✅' : challenge.icon}
                        </div>

                        {/* Contenu principal */}
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-xl font-bold text-gray-800">
                              {challenge.title}
                            </h3>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(challenge.type)}`}>
                              {challenge.type === 'daily' && '📅 Quotidien'}
                              {challenge.type === 'weekly' && '📊 Hebdomadaire'}
                              {challenge.type === 'special' && '⭐ Spécial'}
                              {challenge.type === 'streak' && '🔥 Série'}
                            </span>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(challenge.difficulty)}`}>
                              {challenge.difficulty === 'easy' && '🟢 Facile'}
                              {challenge.difficulty === 'medium' && '🟡 Moyen'}
                              {challenge.difficulty === 'hard' && '🔴 Difficile'}
                            </span>
                          </div>

                          <p className="text-gray-600 mb-4">{challenge.description}</p>

                          {/* Barre de progression */}
                          <div className="mb-4">
                            <div className="flex justify-between text-sm text-gray-600 mb-2">
                              <span>Progression</span>
                              <span>{challenge.progress}/{challenge.maxProgress}</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                              <motion.div 
                                className="h-3 bg-gradient-to-r from-red-500 to-pink-600 rounded-full"
                                initial={{ width: 0 }}
                                animate={{ width: `${(challenge.progress / challenge.maxProgress) * 100}%` }}
                                transition={{ delay: index * 0.1 + 0.5, duration: 0.8 }}
                              />
                            </div>
                          </div>

                          {/* Récompenses */}
                          <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <span>⚡</span>
                              <span className="font-semibold">{challenge.reward.xp} XP</span>
                            </div>
                            {challenge.reward.badge && (
                              <div className="flex items-center gap-2 text-sm text-gray-600">
                                <span>🏆</span>
                                <span className="font-semibold">Badge</span>
                              </div>
                            )}
                            {challenge.reward.title && (
                              <div className="flex items-center gap-2 text-sm text-gray-600">
                                <span>👑</span>
                                <span className="font-semibold">Titre</span>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="text-right">
                          {challenge.completed ? (
                            <motion.div 
                              className="text-green-600 font-bold"
                              animate={{ scale: [1, 1.1, 1] }}
                              transition={{ duration: 2, repeat: Infinity }}
                            >
                              ✅ Terminé
                            </motion.div>
                          ) : (
                            <motion.button
                              className="px-4 py-2 bg-gradient-to-r from-red-500 to-pink-600 text-white rounded-lg font-semibold hover:from-red-600 hover:to-pink-700 transition-all duration-300"
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                            >
                              Commencer
                            </motion.button>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </SimpleCard3D>
        </motion.div>
      </div>
    </div>
  );
}
