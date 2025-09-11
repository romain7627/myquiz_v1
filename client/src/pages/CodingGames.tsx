import { useState } from "react";
import { motion } from "framer-motion";
import SimpleFloatingParticles from "../components/3D/SimpleFloatingParticles";
import SimpleFloatingObjects from "../components/3D/SimpleFloatingObjects";
import SimpleCard3D from "../components/3D/SimpleCard3D";
import SimpleHolographicText from "../components/3D/SimpleHolographicText";

interface Game {
  id: string;
  title: string;
  description: string;
  type: 'puzzle' | 'race' | 'battle' | 'creative';
  difficulty: 'beginner' | 'intermediate' | 'expert';
  duration: string;
  players: number;
  reward: {
    xp: number;
    badge?: string;
  };
  icon: string;
  color: string;
  features: string[];
}

export default function CodingGames() {
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [selectedType, setSelectedType] = useState<'all' | 'puzzle' | 'race' | 'battle' | 'creative'>('all');

  const games: Game[] = [
    {
      id: '1',
      title: 'Code Puzzle Master',
      description: 'Résolvez des énigmes de code en assemblant des blocs logiques',
      type: 'puzzle',
      difficulty: 'beginner',
      duration: '5-15 min',
      players: 1,
      reward: { xp: 300, badge: 'puzzle-solver' },
      icon: '🧩',
      color: '#4ecdc4',
      features: ['Logique', 'Algorithmes', 'Débogage']
    },
    {
      id: '2',
      title: 'Speed Coding Race',
      description: 'Codez le plus rapidement possible contre d\'autres joueurs',
      type: 'race',
      difficulty: 'intermediate',
      duration: '10-20 min',
      players: 4,
      reward: { xp: 500, badge: 'speed-coder' },
      icon: '🏃‍♂️',
      color: '#ff6b6b',
      features: ['Vitesse', 'Compétition', 'Réactivité']
    },
    {
      id: '3',
      title: 'Code Battle Arena',
      description: 'Affrontez d\'autres codeurs dans des duels de programmation',
      type: 'battle',
      difficulty: 'expert',
      duration: '15-30 min',
      players: 2,
      reward: { xp: 800, badge: 'battle-master' },
      icon: '⚔️',
      color: '#feca57',
      features: ['Stratégie', 'PvP', 'Techniques avancées']
    },
    {
      id: '4',
      title: 'Creative Builder',
      description: 'Créez des projets interactifs avec des outils visuels',
      type: 'creative',
      difficulty: 'beginner',
      duration: '20-45 min',
      players: 1,
      reward: { xp: 600, badge: 'creative-mind' },
      icon: '🎨',
      color: '#96ceb4',
      features: ['Créativité', 'Design', 'Innovation']
    },
    {
      id: '5',
      title: 'Algorithm Challenge',
      description: 'Optimisez des algorithmes pour résoudre des problèmes complexes',
      type: 'puzzle',
      difficulty: 'expert',
      duration: '30-60 min',
      players: 1,
      reward: { xp: 1000, badge: 'algorithm-guru' },
      icon: '🧮',
      color: '#ff9ff3',
      features: ['Optimisation', 'Performance', 'Mathématiques']
    },
    {
      id: '6',
      title: 'Team Coding Quest',
      description: 'Collaborez avec d\'autres joueurs pour résoudre des défis',
      type: 'battle',
      difficulty: 'intermediate',
      duration: '25-40 min',
      players: 4,
      reward: { xp: 700, badge: 'team-player' },
      icon: '👥',
      color: '#54a0ff',
      features: ['Collaboration', 'Communication', 'Leadership']
    }
  ];

  const filteredGames = games.filter(game => 
    selectedType === 'all' || game.type === selectedType
  );

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'text-green-600 bg-green-100';
      case 'intermediate': return 'text-yellow-600 bg-yellow-100';
      case 'expert': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'puzzle': return '🧩';
      case 'race': return '🏃‍♂️';
      case 'battle': return '⚔️';
      case 'creative': return '🎨';
      default: return '🎮';
    }
  };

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
            text="🎮 Coding Games" 
            className="mb-6"
            color="#4ecdc4"
          />
          <motion.p 
            className="text-xl text-gray-600 max-w-2xl mx-auto mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Apprenez à coder en jouant ! Des jeux interactifs pour maîtriser la programmation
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
                🎮
              </motion.div>
              <div className="text-2xl font-bold text-blue-600 mb-1">{games.length}</div>
              <div className="text-sm text-gray-600">Jeux disponibles</div>
            </div>
          </SimpleCard3D>

          <SimpleCard3D color="#96ceb4">
            <div className="text-center p-4">
              <motion.div 
                className="text-3xl mb-2"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                👥
              </motion.div>
              <div className="text-2xl font-bold text-green-600 mb-1">247</div>
              <div className="text-sm text-gray-600">Joueurs actifs</div>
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
              <div className="text-2xl font-bold text-yellow-600 mb-1">1.2K</div>
              <div className="text-sm text-gray-600">Parties jouées</div>
            </div>
          </SimpleCard3D>

          <SimpleCard3D color="#ff9ff3">
            <div className="text-center p-4">
              <motion.div 
                className="text-3xl mb-2"
                animate={{ rotate: [0, 15, -15, 0] }}
                transition={{ duration: 2.5, repeat: Infinity }}
              >
                🏆
              </motion.div>
              <div className="text-2xl font-bold text-pink-600 mb-1">89</div>
              <div className="text-sm text-gray-600">Champions</div>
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
          {(['all', 'puzzle', 'race', 'battle', 'creative'] as const).map((type) => (
            <motion.button
              key={type}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                selectedType === type
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg'
                  : 'text-gray-600 hover:bg-white hover:text-cyan-600'
              }`}
              whileHover={{ scale: 1.05, rotateY: 5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedType(type)}
            >
              {type === 'all' && '🎮 Tous'}
              {type === 'puzzle' && '🧩 Puzzles'}
              {type === 'race' && '🏃‍♂️ Courses'}
              {type === 'battle' && '⚔️ Batailles'}
              {type === 'creative' && '🎨 Créatif'}
            </motion.button>
          ))}
        </motion.div>

        {/* Grille des jeux */}
        <motion.div
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          {filteredGames.map((game, index) => (
            <motion.div
              key={game.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.05, rotateY: 5 }}
              whileTap={{ scale: 0.95 }}
            >
              <SimpleCard3D color={game.color}>
                <div className="p-6">
                  {/* Header du jeu */}
                  <div className="text-center mb-6">
                    <motion.div 
                      className="text-5xl mb-3"
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      {game.icon}
                    </motion.div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">
                      {game.title}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {game.description}
                    </p>
                  </div>

                  {/* Badges */}
                  <div className="flex justify-center gap-2 mb-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(game.difficulty)}`}>
                      {game.difficulty === 'beginner' && '🟢 Débutant'}
                      {game.difficulty === 'intermediate' && '🟡 Intermédiaire'}
                      {game.difficulty === 'expert' && '🔴 Expert'}
                    </span>
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                      {getTypeIcon(game.type)} {game.type}
                    </span>
                  </div>

                  {/* Informations */}
                  <div className="space-y-2 mb-6">
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>⏱️ Durée</span>
                      <span className="font-semibold">{game.duration}</span>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>👥 Joueurs</span>
                      <span className="font-semibold">{game.players}</span>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>⚡ Récompense</span>
                      <span className="font-semibold">{game.reward.xp} XP</span>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Compétences développées :</h4>
                    <div className="flex flex-wrap gap-1">
                      {game.features.map((feature, idx) => (
                        <span 
                          key={idx}
                          className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Bouton de jeu */}
                  <motion.button
                    className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-bold hover:from-cyan-600 hover:to-blue-700 transition-all duration-300"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedGame(game)}
                  >
                    🎮 Jouer maintenant
                  </motion.button>
                </div>
              </SimpleCard3D>
            </motion.div>
          ))}
        </motion.div>

        {/* Modal de jeu sélectionné */}
        {selectedGame && (
          <motion.div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedGame(null)}
          >
            <motion.div
              className="bg-white rounded-2xl p-8 max-w-md w-full"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center">
                <motion.div 
                  className="text-6xl mb-4"
                  animate={{ rotate: [0, 15, -15, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {selectedGame.icon}
                </motion.div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">
                  {selectedGame.title}
                </h2>
                <p className="text-gray-600 mb-6">
                  {selectedGame.description}
                </p>
                
                <div className="space-y-4">
                  <motion.button
                    className="w-full py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-bold hover:from-green-600 hover:to-emerald-700 transition-all duration-300"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      alert(`Lancement de ${selectedGame.title} ! 🎮`);
                      setSelectedGame(null);
                    }}
                  >
                    🚀 Lancer le jeu
                  </motion.button>
                  
                  <motion.button
                    className="w-full py-2 bg-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-300 transition-all duration-300"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedGame(null)}
                  >
                    Annuler
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
