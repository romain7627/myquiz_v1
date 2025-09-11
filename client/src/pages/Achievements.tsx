import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import SimpleFloatingParticles from "../components/3D/SimpleFloatingParticles";
import SimpleFloatingObjects from "../components/3D/SimpleFloatingObjects";
import SimpleCard3D from "../components/3D/SimpleCard3D";
import SimpleHolographicText from "../components/3D/SimpleHolographicText";

interface Achievement {
  id: string;
  title: string;
  description: string;
  category: 'quiz' | 'streak' | 'social' | 'learning' | 'special';
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  icon: string;
  color: string;
  unlocked: boolean;
  progress: number;
  maxProgress: number;
  reward: {
    xp: number;
    badge?: string;
    title?: string;
  };
  unlockedAt?: string;
  requirements: string[];
}

export default function Achievements() {
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'quiz' | 'streak' | 'social' | 'learning' | 'special'>('all');
  const [showOnlyUnlocked, setShowOnlyUnlocked] = useState(false);

  useEffect(() => {
    // Simulation de données d'achievements
    const mockAchievements: Achievement[] = [
      {
        id: '1',
        title: 'Premier Pas',
        description: 'Complétez votre premier quiz',
        category: 'quiz',
        rarity: 'common',
        icon: '🎯',
        color: '#4ecdc4',
        unlocked: true,
        progress: 1,
        maxProgress: 1,
        reward: { xp: 100, badge: 'first-step' },
        unlockedAt: '2024-01-10',
        requirements: ['Compléter 1 quiz']
      },
      {
        id: '2',
        title: 'Maître JavaScript',
        description: 'Obtenez 100% sur 10 quiz JavaScript consécutifs',
        category: 'quiz',
        rarity: 'legendary',
        icon: '👑',
        color: '#feca57',
        unlocked: false,
        progress: 3,
        maxProgress: 10,
        reward: { xp: 2000, badge: 'js-master', title: 'Maître JS' },
        requirements: ['100% sur 10 quiz JS consécutifs']
      },
      {
        id: '3',
        title: 'Série de Feu',
        description: 'Jouez 30 jours consécutifs',
        category: 'streak',
        rarity: 'epic',
        icon: '🔥',
        color: '#ff6b6b',
        unlocked: false,
        progress: 15,
        maxProgress: 30,
        reward: { xp: 1500, badge: 'fire-streak' },
        requirements: ['30 jours consécutifs']
      },
      {
        id: '4',
        title: 'Mentor Communautaire',
        description: 'Aidez 50 utilisateurs dans le chat',
        category: 'social',
        rarity: 'rare',
        icon: '🤝',
        color: '#96ceb4',
        unlocked: false,
        progress: 12,
        maxProgress: 50,
        reward: { xp: 800, badge: 'mentor' },
        requirements: ['Aider 50 utilisateurs']
      },
      {
        id: '5',
        title: 'Explorateur de Connaissances',
        description: 'Complétez 5 parcours d\'apprentissage différents',
        category: 'learning',
        rarity: 'epic',
        icon: '🗺️',
        color: '#ff9ff3',
        unlocked: false,
        progress: 2,
        maxProgress: 5,
        reward: { xp: 1200, badge: 'explorer' },
        requirements: ['5 parcours différents']
      },
      {
        id: '6',
        title: 'Créateur de Contenu',
        description: 'Créez 20 quiz qui obtiennent une note moyenne de 4+ étoiles',
        category: 'special',
        rarity: 'legendary',
        icon: '⭐',
        color: '#54a0ff',
        unlocked: false,
        progress: 0,
        maxProgress: 20,
        reward: { xp: 3000, badge: 'content-creator', title: 'Créateur Pro' },
        requirements: ['20 quiz avec 4+ étoiles']
      }
    ];
    
    setAchievements(mockAchievements);
  }, []);

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'text-gray-600 bg-gray-100';
      case 'rare': return 'text-blue-600 bg-blue-100';
      case 'epic': return 'text-purple-600 bg-purple-100';
      case 'legendary': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'quiz': return '🎯';
      case 'streak': return '🔥';
      case 'social': return '👥';
      case 'learning': return '📚';
      case 'special': return '⭐';
      default: return '🏆';
    }
  };

  const filteredAchievements = achievements.filter(achievement => {
    const categoryMatch = selectedCategory === 'all' || achievement.category === selectedCategory;
    const unlockedMatch = !showOnlyUnlocked || achievement.unlocked;
    return categoryMatch && unlockedMatch;
  });

  const unlockedCount = achievements.filter(a => a.unlocked).length;
  const totalCount = achievements.length;
  const completionRate = Math.round((unlockedCount / totalCount) * 100);

  return (
    <div className="relative min-h-screen overflow-hidden">
      <SimpleFloatingParticles />
      <SimpleFloatingObjects />
      
      <div className="relative z-10 container-app py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-center mb-12"
        >
          <SimpleHolographicText 
            text="🏆 Achievements" 
            className="mb-6"
            color="#feca57"
          />
          <motion.p 
            className="text-xl text-gray-600 max-w-2xl mx-auto mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Débloquez des achievements, gagnez des récompenses et montrez vos compétences !
          </motion.p>
        </motion.div>

        {/* Statistiques */}
        <motion.div 
          className="grid gap-6 md:grid-cols-4 mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <SimpleCard3D color="#4ecdc4">
            <div className="text-center p-4">
              <motion.div 
                className="text-3xl mb-2"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                🏆
              </motion.div>
              <div className="text-2xl font-bold text-blue-600 mb-1">{unlockedCount}</div>
              <div className="text-sm text-gray-600">Achievements débloqués</div>
            </div>
          </SimpleCard3D>

          <SimpleCard3D color="#96ceb4">
            <div className="text-center p-4">
              <motion.div 
                className="text-3xl mb-2"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                📊
              </motion.div>
              <div className="text-2xl font-bold text-green-600 mb-1">{completionRate}%</div>
              <div className="text-sm text-gray-600">Taux de completion</div>
            </div>
          </SimpleCard3D>

          <SimpleCard3D color="#feca57">
            <div className="text-center p-4">
              <motion.div 
                className="text-3xl mb-2"
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              >
                ⚡
              </motion.div>
              <div className="text-2xl font-bold text-yellow-600 mb-1">
                {achievements.reduce((sum, a) => sum + (a.unlocked ? a.reward.xp : 0), 0)}
              </div>
              <div className="text-sm text-gray-600">XP gagnés</div>
            </div>
          </SimpleCard3D>

          <SimpleCard3D color="#ff9ff3">
            <div className="text-center p-4">
              <motion.div 
                className="text-3xl mb-2"
                animate={{ rotate: [0, 15, -15, 0] }}
                transition={{ duration: 2.5, repeat: Infinity }}
              >
                👑
              </motion.div>
              <div className="text-2xl font-bold text-pink-600 mb-1">
                {achievements.filter(a => a.unlocked && a.rarity === 'legendary').length}
              </div>
              <div className="text-sm text-gray-600">Légendaires</div>
            </div>
          </SimpleCard3D>
        </motion.div>

        {/* Filtres */}
        <motion.div 
          className="flex flex-wrap justify-center gap-4 mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          {(['all', 'quiz', 'streak', 'social', 'learning', 'special'] as const).map((category) => (
            <motion.button
              key={category}
              className={`px-4 py-2 rounded-xl font-semibold transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-yellow-500 to-orange-600 text-white shadow-lg'
                  : 'text-gray-600 hover:bg-white hover:text-yellow-600'
              }`}
              whileHover={{ scale: 1.05, rotateY: 5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category)}
            >
              {category === 'all' && '🏆 Tous'}
              {category === 'quiz' && '🎯 Quiz'}
              {category === 'streak' && '🔥 Série'}
              {category === 'social' && '👥 Social'}
              {category === 'learning' && '📚 Apprentissage'}
              {category === 'special' && '⭐ Spéciaux'}
            </motion.button>
          ))}
          
          <motion.button
            className={`px-4 py-2 rounded-xl font-semibold transition-all duration-300 ${
              showOnlyUnlocked
                ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg'
                : 'text-gray-600 hover:bg-white hover:text-green-600'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowOnlyUnlocked(!showOnlyUnlocked)}
          >
            {showOnlyUnlocked ? '✅ Débloqués' : '🔓 Tous'}
          </motion.button>
        </motion.div>

        {/* Grille des achievements */}
        <motion.div
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          {filteredAchievements.map((achievement, index) => (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.05, rotateY: 5 }}
            >
              <SimpleCard3D color={achievement.color}>
                <div className="p-6">
                  {/* Header de l'achievement */}
                  <div className="text-center mb-6">
                    <motion.div 
                      className="text-5xl mb-3 relative"
                      animate={{ 
                        rotate: achievement.unlocked ? [0, 10, -10, 0] : 0,
                        scale: achievement.unlocked ? [1, 1.1, 1] : 1
                      }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      {achievement.unlocked ? achievement.icon : '🔒'}
                      {achievement.rarity === 'legendary' && (
                        <div className="absolute -top-2 -right-2 text-lg animate-pulse">
                          ✨
                        </div>
                      )}
                    </motion.div>
                    <h3 className={`text-xl font-bold mb-2 ${
                      achievement.unlocked ? 'text-gray-800' : 'text-gray-400'
                    }`}>
                      {achievement.title}
                    </h3>
                    <p className={`text-sm ${
                      achievement.unlocked ? 'text-gray-600' : 'text-gray-400'
                    }`}>
                      {achievement.description}
                    </p>
                  </div>

                  {/* Badges */}
                  <div className="flex justify-center gap-2 mb-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRarityColor(achievement.rarity)}`}>
                      {achievement.rarity === 'common' && '⚪ Commun'}
                      {achievement.rarity === 'rare' && '🔵 Rare'}
                      {achievement.rarity === 'epic' && '🟣 Épique'}
                      {achievement.rarity === 'legendary' && '🟡 Légendaire'}
                    </span>
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                      {getCategoryIcon(achievement.category)} {achievement.category}
                    </span>
                  </div>

                  {/* Progression */}
                  {!achievement.unlocked && (
                    <div className="mb-4">
                      <div className="flex justify-between text-sm text-gray-600 mb-2">
                        <span>Progression</span>
                        <span>{achievement.progress}/{achievement.maxProgress}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                        <motion.div 
                          className="h-3 bg-gradient-to-r from-yellow-500 to-orange-600 rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${(achievement.progress / achievement.maxProgress) * 100}%` }}
                          transition={{ delay: index * 0.1 + 0.5, duration: 0.8 }}
                        />
                      </div>
                    </div>
                  )}

                  {/* Récompenses */}
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Récompenses :</h4>
                    <div className="flex items-center justify-center gap-4 text-sm">
                      <div className="flex items-center gap-1 text-gray-600">
                        <span>⚡</span>
                        <span className="font-semibold">{achievement.reward.xp} XP</span>
                      </div>
                      {achievement.reward.badge && (
                        <div className="flex items-center gap-1 text-gray-600">
                          <span>🏆</span>
                          <span className="font-semibold">Badge</span>
                        </div>
                      )}
                      {achievement.reward.title && (
                        <div className="flex items-center gap-1 text-gray-600">
                          <span>👑</span>
                          <span className="font-semibold">Titre</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Requirements */}
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Exigences :</h4>
                    <ul className="text-xs text-gray-600 space-y-1">
                      {achievement.requirements.map((req, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <span>•</span>
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Status */}
                  <div className="text-center">
                    {achievement.unlocked ? (
                      <motion.div 
                        className="text-green-600 font-bold flex items-center justify-center gap-2"
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        ✅ Débloqué
                        {achievement.unlockedAt && (
                          <span className="text-xs text-gray-500">
                            ({new Date(achievement.unlockedAt).toLocaleDateString()})
                          </span>
                        )}
                      </motion.div>
                    ) : (
                      <div className="text-gray-400 font-semibold">
                        🔒 Verrouillé
                      </div>
                    )}
                  </div>
                </div>
              </SimpleCard3D>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
