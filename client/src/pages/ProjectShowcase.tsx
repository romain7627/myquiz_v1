import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import SimpleFloatingParticles from "../components/3D/SimpleFloatingParticles";
import SimpleFloatingObjects from "../components/3D/SimpleFloatingObjects";
import SimpleCard3D from "../components/3D/SimpleCard3D";
import SimpleHolographicText from "../components/3D/SimpleHolographicText";

interface Project {
  id: string;
  title: string;
  description: string;
  author: {
    name: string;
    avatar_url?: string;
    level: number;
  };
  category: 'web' | 'mobile' | 'desktop' | 'game' | 'ai' | 'data';
  technologies: string[];
  image_url?: string;
  demo_url?: string;
  github_url?: string;
  likes: number;
  views: number;
  createdAt: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  featured: boolean;
  tags: string[];
}

export default function ProjectShowcase() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showOnlyFeatured, setShowOnlyFeatured] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    // Simulation de données de projets
    const mockProjects: Project[] = [
      {
        id: '1',
        title: 'E-Commerce React App',
        description: 'Application e-commerce complète avec panier, paiement et gestion des commandes. Interface moderne et responsive.',
        author: {
          name: 'Alex CodeMaster',
          level: 15
        },
        category: 'web',
        technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
        image_url: '/project-placeholder.jpg',
        demo_url: 'https://demo.example.com',
        github_url: 'https://github.com/example/ecommerce',
        likes: 127,
        views: 2340,
        createdAt: '2024-01-15',
        difficulty: 'intermediate',
        featured: true,
        tags: ['E-commerce', 'React', 'Full-stack']
      },
      {
        id: '2',
        title: 'AI Chatbot Assistant',
        description: 'Chatbot intelligent utilisant l\'IA pour répondre aux questions des utilisateurs. Interface conversationnelle moderne.',
        author: {
          name: 'Sarah DevPro',
          level: 12
        },
        category: 'ai',
        technologies: ['Python', 'OpenAI', 'FastAPI', 'React'],
        image_url: '/project-placeholder.jpg',
        demo_url: 'https://chatbot-demo.example.com',
        github_url: 'https://github.com/example/ai-chatbot',
        likes: 89,
        views: 1567,
        createdAt: '2024-01-10',
        difficulty: 'advanced',
        featured: true,
        tags: ['IA', 'Chatbot', 'Python']
      },
      {
        id: '3',
        title: 'Mobile Weather App',
        description: 'Application météo mobile avec géolocalisation et prévisions détaillées. Design élégant et fonctionnalités avancées.',
        author: {
          name: 'Mike TechGuru',
          level: 18
        },
        category: 'mobile',
        technologies: ['React Native', 'Expo', 'Weather API'],
        image_url: '/project-placeholder.jpg',
        demo_url: 'https://weather-app.example.com',
        github_url: 'https://github.com/example/weather-app',
        likes: 156,
        views: 2890,
        createdAt: '2024-01-08',
        difficulty: 'intermediate',
        featured: false,
        tags: ['Mobile', 'Météo', 'React Native']
      },
      {
        id: '4',
        title: 'Data Visualization Dashboard',
        description: 'Tableau de bord interactif pour visualiser des données complexes. Graphiques dynamiques et filtres avancés.',
        author: {
          name: 'Emma DataViz',
          level: 14
        },
        category: 'data',
        technologies: ['D3.js', 'Python', 'Flask', 'PostgreSQL'],
        image_url: '/project-placeholder.jpg',
        demo_url: 'https://dashboard.example.com',
        github_url: 'https://github.com/example/data-dashboard',
        likes: 203,
        views: 3456,
        createdAt: '2024-01-05',
        difficulty: 'advanced',
        featured: true,
        tags: ['Data Viz', 'Dashboard', 'D3.js']
      },
      {
        id: '5',
        title: '2D Platformer Game',
        description: 'Jeu de plateforme 2D avec mécaniques de jeu innovantes. Graphismes pixel art et gameplay fluide.',
        author: {
          name: 'Lucas GameDev',
          level: 10
        },
        category: 'game',
        technologies: ['JavaScript', 'HTML5 Canvas', 'Web Audio API'],
        image_url: '/project-placeholder.jpg',
        demo_url: 'https://platformer-game.example.com',
        github_url: 'https://github.com/example/platformer-game',
        likes: 78,
        views: 1234,
        createdAt: '2024-01-03',
        difficulty: 'intermediate',
        featured: false,
        tags: ['Jeu', '2D', 'JavaScript']
      }
    ];
    
    setProjects(mockProjects);
  }, []);

  const categories = ['all', 'web', 'mobile', 'desktop', 'game', 'ai', 'data'];
  const difficulties = ['all', 'beginner', 'intermediate', 'advanced'];

  const filteredProjects = projects.filter(project => {
    const categoryMatch = selectedCategory === 'all' || project.category === selectedCategory;
    const difficultyMatch = selectedDifficulty === 'all' || project.difficulty === selectedDifficulty;
    const searchMatch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       project.technologies.some(tech => tech.toLowerCase().includes(searchTerm.toLowerCase()));
    const featuredMatch = !showOnlyFeatured || project.featured;
    return categoryMatch && difficultyMatch && searchMatch && featuredMatch;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'text-green-600 bg-green-100';
      case 'intermediate': return 'text-yellow-600 bg-yellow-100';
      case 'advanced': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'web': return '🌐';
      case 'mobile': return '📱';
      case 'desktop': return '💻';
      case 'game': return '🎮';
      case 'ai': return '🤖';
      case 'data': return '📊';
      default: return '🚀';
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
            text="🎨 Galerie de Projets" 
            className="mb-6"
            color="#ff6b6b"
          />
          <motion.p 
            className="text-xl text-gray-600 max-w-2xl mx-auto mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Découvrez les projets créés par notre communauté et inspirez-vous pour vos propres créations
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
                🚀
              </motion.div>
              <div className="text-2xl font-bold text-blue-600 mb-1">{projects.length}</div>
              <div className="text-sm text-gray-600">Projets partagés</div>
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
              <div className="text-2xl font-bold text-green-600 mb-1">
                {new Set(projects.map(p => p.author.name)).size}
              </div>
              <div className="text-sm text-gray-600">Créateurs actifs</div>
            </div>
          </SimpleCard3D>

          <SimpleCard3D color="#feca57">
            <div className="text-center p-4">
              <motion.div 
                className="text-3xl mb-2"
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              >
                ❤️
              </motion.div>
              <div className="text-2xl font-bold text-yellow-600 mb-1">
                {projects.reduce((sum, p) => sum + p.likes, 0)}
              </div>
              <div className="text-sm text-gray-600">Likes totaux</div>
            </div>
          </SimpleCard3D>

          <SimpleCard3D color="#ff9ff3">
            <div className="text-center p-4">
              <motion.div 
                className="text-3xl mb-2"
                animate={{ rotate: [0, 15, -15, 0] }}
                transition={{ duration: 2.5, repeat: Infinity }}
              >
                👁️
              </motion.div>
              <div className="text-2xl font-bold text-pink-600 mb-1">
                {projects.reduce((sum, p) => sum + p.views, 0).toLocaleString()}
              </div>
              <div className="text-sm text-gray-600">Vues totales</div>
            </div>
          </SimpleCard3D>
        </motion.div>

        {/* Filtres et recherche */}
        <motion.div 
          className="mb-8 space-y-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          {/* Barre de recherche */}
          <div className="max-w-md mx-auto">
            <input 
              type="text"
              placeholder="Rechercher un projet..."
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-red-500 focus:outline-none transition-colors"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Filtres */}
          <div className="flex flex-wrap justify-center gap-4">
            {/* Catégories */}
            {categories.map((category) => (
              <motion.button
                key={category}
                className={`px-4 py-2 rounded-xl font-semibold transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-red-500 to-pink-600 text-white shadow-lg'
                    : 'text-gray-600 hover:bg-white hover:text-red-600'
                }`}
                whileHover={{ scale: 1.05, rotateY: 5 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category)}
              >
                {category === 'all' ? '🏆 Tous' : `${getCategoryIcon(category)} ${category}`}
              </motion.button>
            ))}
            
            {/* Difficultés */}
            {difficulties.map((difficulty) => (
              <motion.button
                key={difficulty}
                className={`px-4 py-2 rounded-xl font-semibold transition-all duration-300 ${
                  selectedDifficulty === difficulty
                    ? 'bg-gradient-to-r from-blue-500 to-cyan-600 text-white shadow-lg'
                    : 'text-gray-600 hover:bg-white hover:text-blue-600'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedDifficulty(difficulty)}
              >
                {difficulty === 'all' ? '📊 Tous' : difficulty}
              </motion.button>
            ))}
            
            <motion.button
              className={`px-4 py-2 rounded-xl font-semibold transition-all duration-300 ${
                showOnlyFeatured
                  ? 'bg-gradient-to-r from-yellow-500 to-orange-600 text-white shadow-lg'
                  : 'text-gray-600 hover:bg-white hover:text-yellow-600'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowOnlyFeatured(!showOnlyFeatured)}
            >
              {showOnlyFeatured ? '⭐ En vedette' : '🌟 Tous'}
            </motion.button>
          </div>
        </motion.div>

        {/* Grille des projets */}
        <motion.div
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.05, rotateY: 5 }}
            >
              <SimpleCard3D color="#ff6b6b">
                <div className="p-6">
                  {/* Image du projet */}
                  <div className="relative mb-4">
                    <div className="w-full h-48 bg-gradient-to-br from-gray-200 to-gray-300 rounded-xl flex items-center justify-center">
                      <span className="text-4xl text-gray-500">🖼️</span>
                    </div>
                    {project.featured && (
                      <div className="absolute top-2 right-2 bg-yellow-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                        ⭐ En vedette
                      </div>
                    )}
                    <div className="absolute bottom-2 left-2 flex gap-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(project.difficulty)}`}>
                        {project.difficulty}
                      </span>
                      <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                        {getCategoryIcon(project.category)} {project.category}
                      </span>
                    </div>
                  </div>

                  {/* Informations du projet */}
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-1">
                      {project.title}
                    </h3>
                    <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                      {project.description}
                    </p>
                    
                    {/* Auteur */}
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                        {project.author.name.charAt(0)}
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-gray-800">
                          {project.author.name}
                        </div>
                        <div className="text-xs text-gray-500">
                          Niveau {project.author.level}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Technologies */}
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Technologies :</h4>
                    <div className="flex flex-wrap gap-1">
                      {project.technologies.slice(0, 4).map((tech, idx) => (
                        <span 
                          key={idx}
                          className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs">
                          +{project.technologies.length - 4}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Statistiques */}
                  <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                    <div className="flex items-center gap-1">
                      <span>❤️</span>
                      <span>{project.likes}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span>👁️</span>
                      <span>{project.views}</span>
                    </div>
                    <div className="text-xs text-gray-500">
                      {new Date(project.createdAt).toLocaleDateString()}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="space-y-2">
                    <motion.button
                      className="w-full py-3 bg-gradient-to-r from-red-500 to-pink-600 text-white rounded-xl font-bold hover:from-red-600 hover:to-pink-700 transition-all duration-300"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedProject(project)}
                    >
                      👁️ Voir le projet
                    </motion.button>
                    
                    <div className="flex gap-2">
                      <motion.button
                        className="flex-1 py-2 bg-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-300 transition-all duration-300"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        ❤️ {project.likes}
                      </motion.button>
                      <motion.button
                        className="flex-1 py-2 bg-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-300 transition-all duration-300"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        🔗 Partager
                      </motion.button>
                    </div>
                  </div>
                </div>
              </SimpleCard3D>
            </motion.div>
          ))}
        </motion.div>

        {/* Modal de détail du projet */}
        {selectedProject && (
          <motion.div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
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
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white text-xl font-bold">
                    {selectedProject.author.name.charAt(0)}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800">
                      {selectedProject.title}
                    </h2>
                    <p className="text-gray-600">
                      par {selectedProject.author.name} • Niveau {selectedProject.author.level}
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-4 mb-6">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(selectedProject.difficulty)}`}>
                    {selectedProject.difficulty}
                  </span>
                  <span className="px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-700">
                    {getCategoryIcon(selectedProject.category)} {selectedProject.category}
                  </span>
                  {selectedProject.featured && (
                    <span className="px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-700">
                      ⭐ En vedette
                    </span>
                  )}
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">Description</h3>
                  <p className="text-gray-600">{selectedProject.description}</p>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">Technologies utilisées</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech, idx) => (
                      <span 
                        key={idx}
                        className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">Statistiques</h3>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center p-3 bg-gray-50 rounded-xl">
                      <div className="text-2xl font-bold text-red-600">{selectedProject.likes}</div>
                      <div className="text-sm text-gray-600">Likes</div>
                    </div>
                    <div className="text-center p-3 bg-gray-50 rounded-xl">
                      <div className="text-2xl font-bold text-blue-600">{selectedProject.views}</div>
                      <div className="text-sm text-gray-600">Vues</div>
                    </div>
                    <div className="text-center p-3 bg-gray-50 rounded-xl">
                      <div className="text-2xl font-bold text-green-600">
                        {new Date(selectedProject.createdAt).toLocaleDateString()}
                      </div>
                      <div className="text-sm text-gray-600">Créé le</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 mt-6">
                {selectedProject.demo_url && (
                  <motion.a
                    href={selectedProject.demo_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-bold hover:from-green-600 hover:to-emerald-700 transition-all duration-300 text-center"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    🚀 Voir la démo
                  </motion.a>
                )}
                
                {selectedProject.github_url && (
                  <motion.a
                    href={selectedProject.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3 bg-gradient-to-r from-gray-700 to-gray-900 text-white rounded-xl font-bold hover:from-gray-800 hover:to-black transition-all duration-300 text-center"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    📁 Code source
                  </motion.a>
                )}
                
                <motion.button
                  className="px-6 py-3 bg-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-300 transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedProject(null)}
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
