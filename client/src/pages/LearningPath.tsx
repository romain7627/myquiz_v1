import { useState } from "react";
import { motion } from "framer-motion";
import SimpleFloatingParticles from "../components/3D/SimpleFloatingParticles";
import SimpleFloatingObjects from "../components/3D/SimpleFloatingObjects";
import SimpleCard3D from "../components/3D/SimpleCard3D";
import SimpleHolographicText from "../components/3D/SimpleHolographicText";

interface LearningStep {
  id: string;
  title: string;
  description: string;
  type: 'video' | 'article' | 'quiz' | 'project' | 'exercise';
  duration: string;
  difficulty: 'beginner' | 'intermediate' | 'expert';
  completed: boolean;
  locked: boolean;
  progress: number;
  resources: {
    videos?: number;
    articles?: number;
    exercises?: number;
  };
  prerequisites?: string[];
}

interface LearningPath {
  id: string;
  title: string;
  description: string;
  category: string;
  icon: string;
  color: string;
  totalSteps: number;
  completedSteps: number;
  estimatedTime: string;
  difficulty: 'beginner' | 'intermediate' | 'expert';
  steps: LearningStep[];
}

export default function LearningPath() {
  const [selectedPath, setSelectedPath] = useState<LearningPath | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'frontend' | 'backend' | 'mobile' | 'data'>('all');

  const learningPaths: LearningPath[] = [
    {
      id: '1',
      title: 'Développeur Frontend',
      description: 'Maîtrisez HTML, CSS, JavaScript et React pour créer des interfaces utilisateur modernes',
      category: 'frontend',
      icon: '🎨',
      color: '#4ecdc4',
      totalSteps: 12,
      completedSteps: 3,
      estimatedTime: '3-4 mois',
      difficulty: 'beginner',
      steps: [
        {
          id: '1-1',
          title: 'Introduction au HTML',
          description: 'Apprenez les bases du HTML et structurez vos pages web',
          type: 'video',
          duration: '2h',
          difficulty: 'beginner',
          completed: true,
          locked: false,
          progress: 100,
          resources: { videos: 3, articles: 2, exercises: 5 }
        },
        {
          id: '1-2',
          title: 'CSS et Styling',
          description: 'Maîtrisez CSS pour styliser vos pages web',
          type: 'article',
          duration: '3h',
          difficulty: 'beginner',
          completed: true,
          locked: false,
          progress: 100,
          resources: { videos: 4, articles: 3, exercises: 8 }
        },
        {
          id: '1-3',
          title: 'JavaScript Fondamentaux',
          description: 'Découvrez les concepts de base de JavaScript',
          type: 'quiz',
          duration: '4h',
          difficulty: 'beginner',
          completed: true,
          locked: false,
          progress: 100,
          resources: { videos: 5, articles: 4, exercises: 12 }
        },
        {
          id: '1-4',
          title: 'DOM et Manipulation',
          description: 'Interagissez avec le DOM pour créer des pages dynamiques',
          type: 'exercise',
          duration: '3h',
          difficulty: 'intermediate',
          completed: false,
          locked: false,
          progress: 60,
          resources: { videos: 3, articles: 2, exercises: 6 }
        }
      ]
    },
    {
      id: '2',
      title: 'Développeur Backend',
      description: 'Apprenez Node.js, Express et les bases de données pour créer des APIs robustes',
      category: 'backend',
      icon: '⚙️',
      color: '#ff6b6b',
      totalSteps: 15,
      completedSteps: 0,
      estimatedTime: '4-5 mois',
      difficulty: 'intermediate',
      steps: [
        {
          id: '2-1',
          title: 'Introduction à Node.js',
          description: 'Découvrez l\'environnement d\'exécution JavaScript côté serveur',
          type: 'video',
          duration: '2h',
          difficulty: 'beginner',
          completed: false,
          locked: false,
          progress: 0,
          resources: { videos: 4, articles: 3, exercises: 5 }
        }
      ]
    },
    {
      id: '3',
      title: 'Développeur Mobile',
      description: 'Créez des applications mobiles avec React Native',
      category: 'mobile',
      icon: '📱',
      color: '#feca57',
      totalSteps: 10,
      completedSteps: 0,
      estimatedTime: '2-3 mois',
      difficulty: 'intermediate',
      steps: [
        {
          id: '3-1',
          title: 'React Native Basics',
          description: 'Introduction à React Native et configuration de l\'environnement',
          type: 'video',
          duration: '3h',
          difficulty: 'intermediate',
          completed: false,
          locked: true,
          progress: 0,
          resources: { videos: 5, articles: 4, exercises: 7 }
        }
      ]
    },
    {
      id: '4',
      title: 'Data Science',
      description: 'Explorez l\'analyse de données avec Python et ses bibliothèques',
      category: 'data',
      icon: '📊',
      color: '#96ceb4',
      totalSteps: 18,
      completedSteps: 0,
      estimatedTime: '5-6 mois',
      difficulty: 'expert',
      steps: [
        {
          id: '4-1',
          title: 'Python pour Data Science',
          description: 'Maîtrisez Python et ses bibliothèques pour l\'analyse de données',
          type: 'project',
          duration: '6h',
          difficulty: 'expert',
          completed: false,
          locked: true,
          progress: 0,
          resources: { videos: 8, articles: 6, exercises: 15 }
        }
      ]
    }
  ];

  const filteredPaths = learningPaths.filter(path => 
    selectedCategory === 'all' || path.category === selectedCategory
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
      case 'video': return '🎥';
      case 'article': return '📄';
      case 'quiz': return '❓';
      case 'project': return '🚀';
      case 'exercise': return '💻';
      default: return '📚';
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
            text="📚 Parcours d'Apprentissage" 
            className="mb-6"
            color="#96ceb4"
          />
          <motion.p 
            className="text-xl text-gray-600 max-w-2xl mx-auto mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Suivez des parcours structurés pour maîtriser le développement web étape par étape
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
                📚
              </motion.div>
              <div className="text-2xl font-bold text-blue-600 mb-1">{learningPaths.length}</div>
              <div className="text-sm text-gray-600">Parcours disponibles</div>
            </div>
          </SimpleCard3D>

          <SimpleCard3D color="#96ceb4">
            <div className="text-center p-4">
              <motion.div 
                className="text-3xl mb-2"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                ✅
              </motion.div>
              <div className="text-2xl font-bold text-green-600 mb-1">
                {learningPaths.reduce((sum, path) => sum + path.completedSteps, 0)}
              </div>
              <div className="text-sm text-gray-600">Étapes complétées</div>
            </div>
          </SimpleCard3D>

          <SimpleCard3D color="#feca57">
            <div className="text-center p-4">
              <motion.div 
                className="text-3xl mb-2"
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              >
                ⏱️
              </motion.div>
              <div className="text-2xl font-bold text-yellow-600 mb-1">47h</div>
              <div className="text-sm text-gray-600">Contenu total</div>
            </div>
          </SimpleCard3D>

          <SimpleCard3D color="#ff9ff3">
            <div className="text-center p-4">
              <motion.div 
                className="text-3xl mb-2"
                animate={{ rotate: [0, 15, -15, 0] }}
                transition={{ duration: 2.5, repeat: Infinity }}
              >
                🎯
              </motion.div>
              <div className="text-2xl font-bold text-pink-600 mb-1">85%</div>
              <div className="text-sm text-gray-600">Taux de réussite</div>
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
          {(['all', 'frontend', 'backend', 'mobile', 'data'] as const).map((category) => (
            <motion.button
              key={category}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg'
                  : 'text-gray-600 hover:bg-white hover:text-green-600'
              }`}
              whileHover={{ scale: 1.05, rotateY: 5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category)}
            >
              {category === 'all' && '📚 Tous'}
              {category === 'frontend' && '🎨 Frontend'}
              {category === 'backend' && '⚙️ Backend'}
              {category === 'mobile' && '📱 Mobile'}
              {category === 'data' && '📊 Data'}
            </motion.button>
          ))}
        </motion.div>

        {/* Grille des parcours */}
        <motion.div
          className="grid gap-6 md:grid-cols-2"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          {filteredPaths.map((path, index) => (
            <motion.div
              key={path.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.02, rotateY: 2 }}
            >
              <SimpleCard3D color={path.color}>
                <div className="p-6">
                  {/* Header du parcours */}
                  <div className="flex items-start gap-4 mb-6">
                    <motion.div 
                      className="text-4xl"
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      {path.icon}
                    </motion.div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-800 mb-2">
                        {path.title}
                      </h3>
                      <p className="text-gray-600 text-sm mb-3">
                        {path.description}
                      </p>
                      <div className="flex gap-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(path.difficulty)}`}>
                          {path.difficulty === 'beginner' && '🟢 Débutant'}
                          {path.difficulty === 'intermediate' && '🟡 Intermédiaire'}
                          {path.difficulty === 'expert' && '🔴 Expert'}
                        </span>
                        <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                          ⏱️ {path.estimatedTime}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Progression */}
                  <div className="mb-6">
                    <div className="flex justify-between text-sm text-gray-600 mb-2">
                      <span>Progression</span>
                      <span>{path.completedSteps}/{path.totalSteps} étapes</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <motion.div 
                        className="h-3 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${(path.completedSteps / path.totalSteps) * 100}%` }}
                        transition={{ delay: index * 0.1 + 0.5, duration: 0.8 }}
                      />
                    </div>
                  </div>

                  {/* Étapes récentes */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-700 mb-3">Étapes récentes :</h4>
                    <div className="space-y-2">
                      {path.steps.slice(0, 3).map((step, stepIndex) => (
                        <div key={step.id} className="flex items-center gap-3 text-sm">
                          <div className="text-lg">
                            {step.completed ? '✅' : step.locked ? '🔒' : getTypeIcon(step.type)}
                          </div>
                          <div className="flex-1">
                            <div className={`font-medium ${step.completed ? 'text-green-700' : step.locked ? 'text-gray-400' : 'text-gray-700'}`}>
                              {step.title}
                            </div>
                            <div className="text-xs text-gray-500">{step.duration}</div>
                          </div>
                          {!step.locked && !step.completed && (
                            <div className="w-8 h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div 
                                className="h-2 bg-blue-500 rounded-full"
                                style={{ width: `${step.progress}%` }}
                              />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bouton d'action */}
                  <motion.button
                    className="w-full py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-bold hover:from-green-600 hover:to-emerald-700 transition-all duration-300"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedPath(path)}
                  >
                    {path.completedSteps > 0 ? '📚 Continuer' : '🚀 Commencer'}
                  </motion.button>
                </div>
              </SimpleCard3D>
            </motion.div>
          ))}
        </motion.div>

        {/* Modal de parcours détaillé */}
        {selectedPath && (
          <motion.div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPath(null)}
          >
            <motion.div
              className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-6">
                <div className="flex items-center gap-4 mb-4">
                  <motion.div 
                    className="text-4xl"
                    animate={{ rotate: [0, 15, -15, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    {selectedPath.icon}
                  </motion.div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800">
                      {selectedPath.title}
                    </h2>
                    <p className="text-gray-600">
                      {selectedPath.description}
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-4 mb-6">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(selectedPath.difficulty)}`}>
                    {selectedPath.difficulty === 'beginner' && '🟢 Débutant'}
                    {selectedPath.difficulty === 'intermediate' && '🟡 Intermédiaire'}
                    {selectedPath.difficulty === 'expert' && '🔴 Expert'}
                  </span>
                  <span className="px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-700">
                    ⏱️ {selectedPath.estimatedTime}
                  </span>
                  <span className="px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-700">
                    📚 {selectedPath.totalSteps} étapes
                  </span>
                </div>
              </div>

              {/* Liste des étapes */}
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Étapes du parcours :</h3>
                {selectedPath.steps.map((step, index) => (
                  <motion.div
                    key={step.id}
                    className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                      step.completed 
                        ? 'bg-green-50 border-green-200' 
                        : step.locked 
                        ? 'bg-gray-50 border-gray-200' 
                        : 'bg-white border-gray-100 hover:border-gray-200'
                    }`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="flex items-center gap-4">
                      <div className="text-2xl">
                        {step.completed ? '✅' : step.locked ? '🔒' : getTypeIcon(step.type)}
                      </div>
                      <div className="flex-1">
                        <h4 className={`font-semibold ${step.completed ? 'text-green-700' : step.locked ? 'text-gray-400' : 'text-gray-700'}`}>
                          {step.title}
                        </h4>
                        <p className={`text-sm ${step.locked ? 'text-gray-400' : 'text-gray-600'}`}>
                          {step.description}
                        </p>
                        <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                          <span>⏱️ {step.duration}</span>
                          {step.resources.videos && <span>🎥 {step.resources.videos} vidéos</span>}
                          {step.resources.articles && <span>📄 {step.resources.articles} articles</span>}
                          {step.resources.exercises && <span>💻 {step.resources.exercises} exercices</span>}
                        </div>
                      </div>
                      {!step.locked && !step.completed && (
                        <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className="h-2 bg-blue-500 rounded-full"
                            style={{ width: `${step.progress}%` }}
                          />
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="flex gap-4 mt-6">
                <motion.button
                  className="flex-1 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-bold hover:from-green-600 hover:to-emerald-700 transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    alert(`Lancement du parcours ${selectedPath.title} ! 📚`);
                    setSelectedPath(null);
                  }}
                >
                  🚀 Commencer le parcours
                </motion.button>
                
                <motion.button
                  className="px-6 py-3 bg-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-300 transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedPath(null)}
                >
                  Fermer
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
