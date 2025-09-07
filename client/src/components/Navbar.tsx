import { NavLink } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const { user } = useAuth();
  const [isExpanded, setIsExpanded] = useState(false);

  const navItems = [
    { to: '/', icon: '🏠', label: 'Accueil', public: true },
    { to: '/quizzes', icon: '🎯', label: 'Quizzes', public: true },
    { to: '/coding-games', icon: '🎮', label: 'Jeux', public: true },
    { to: '/learning-path', icon: '📚', label: 'Apprentissage', public: true },
    { to: '/leaderboard', icon: '🏆', label: 'Classement', public: true },
    { to: '/projects', icon: '🎨', label: 'Projets', public: true },
    { to: '/mentorship', icon: '🤝', label: 'Mentorat', public: true },
    { to: '/contact', icon: '📧', label: 'Contact', public: true },
    { to: '/challenges', icon: '🎯', label: 'Défis', public: false },
    { to: '/achievements', icon: '🏆', label: 'Achievements', public: false },
    { to: '/create-quiz', icon: '🎨', label: 'Créer', public: false },
    { to: '/chat', icon: '🤖', label: 'Assistant', public: false },
    { to: '/friends', icon: '👥', label: 'Amis', public: false },
    { to: '/objectives', icon: '🎯', label: 'Objectifs', public: false },
    { to: '/profile', icon: '👤', label: 'Profil', public: false },
    // Admin supprimé
  ];

  const filteredNavItems = navItems.filter(item => {
    if (!item.public && !user) return false;
    return true;
  });

  return (
    <>
      {/* Sidebar */}
      <motion.aside
        className={`fixed left-0 top-0 h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 shadow-2xl z-50 transition-all duration-300 flex flex-col ${
          isExpanded ? 'w-64 sm:w-72 md:w-80' : 'w-16 sm:w-18 md:w-20'
        }`}
        initial={{ x: -64 }}
        animate={{ x: 0 }}
        transition={{ duration: 0.3 }}
      >
        {/* Logo */}
        <div className="flex items-center justify-center h-16 border-b border-gray-700 px-2">
          <div className="flex items-center gap-3 text-white">
            <motion.div
              className="text-2xl"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🎯
            </motion.div>
            <AnimatePresence>
              {isExpanded && (
                <motion.span
                  className="font-bold text-lg"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                >
                  Navigation
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Toggle Button */}
        <motion.button
          className="absolute -right-3 top-8 w-6 h-6 bg-gray-700 hover:bg-gray-600 rounded-full flex items-center justify-center text-white text-xs transition-colors shadow-lg z-10"
          onClick={() => setIsExpanded(!isExpanded)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          {isExpanded ? '◀' : '▶'}
        </motion.button>

        {/* Navigation avec scroll */}
        <nav className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-gray-800 hover:scrollbar-thumb-gray-500 min-h-0 force-scroll relative">
          <div className={`py-4 space-y-1 ${isExpanded ? 'px-4' : 'px-2'}`}>
            {filteredNavItems.map((item, index) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `
                  flex items-center gap-3 py-3 rounded-xl transition-all duration-200 group relative
                  ${isExpanded ? 'px-4 mx-2' : 'px-3 mx-1 justify-center'}
                  ${isActive 
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg' 
                    : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  }
                `}
              >
                <motion.div
                  className="text-xl flex-shrink-0"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                >
                  {item.icon}
                </motion.div>
                
                <AnimatePresence>
                  {isExpanded && (
                    <motion.span
                      className="font-medium"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.2 }}
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>

                {/* Tooltip when collapsed */}
                {!isExpanded && (
                  <motion.div
                    className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50"
                    initial={{ opacity: 0, x: -10 }}
                    whileHover={{ opacity: 1, x: 0 }}
                  >
                    {item.label}
                  </motion.div>
                )}
              </NavLink>
            ))}
          </div>
          
          {/* Gradient de fin pour masquer le scroll */}
          <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-gray-900 to-transparent pointer-events-none"></div>
        </nav>

        {/* Footer de la navbar */}
        <div className="border-t border-gray-700 p-3 sm:p-4">
          <div className="text-center">
            <AnimatePresence>
              {isExpanded && (
                <motion.div
                  className="text-xs text-gray-400"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="font-semibold">🎯 myquiz</div>
                  <div className="text-xs">Plateforme d'apprentissage</div>
                </motion.div>
              )}
            </AnimatePresence>
            
            {!isExpanded && (
              <div className="text-xs text-gray-400">
                🎯
              </div>
            )}
          </div>
        </div>
      </motion.aside>

      {/* Main Content Spacer */}
      <div className={`transition-all duration-300 ${isExpanded ? 'ml-64' : 'ml-16'}`} />
    </>
  );
}