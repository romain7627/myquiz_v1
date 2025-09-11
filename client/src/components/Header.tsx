import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { motion } from "framer-motion";

export default function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <motion.header 
      className="bg-white border-b border-gray-200 shadow-sm z-40 ml-16 sm:ml-18 md:ml-20 lg:ml-64 xl:ml-80"
      initial={{ y: -50 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container-app flex items-center justify-between py-3 px-4">
        {/* Logo et titre */}
        <Link to="/" className="flex items-center gap-3">
          <motion.div
            className="text-2xl"
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            🚀
          </motion.div>
          <div>
            <h1 className="font-bold text-xl text-gray-800">myquiz</h1>
            <p className="text-sm text-gray-500 hidden sm:block">Plateforme d'apprentissage</p>
          </div>
        </Link>

        {/* Section utilisateur */}
        <div className="flex items-center gap-3">
          {!user ? (
            <div className="flex items-center gap-3">
              <Link
                to="/login"
                className="px-4 py-2 text-gray-600 hover:text-blue-600 font-medium transition-colors"
              >
                Connexion
              </Link>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/register"
                  className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-lg font-medium transition-all shadow-md hover:shadow-lg"
                >
                  Créer un compte
                </Link>
              </motion.div>
            </div>
          ) : (
            <div className="flex items-center gap-2 sm:gap-4">
              {/* Informations utilisateur */}
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white text-sm sm:text-base font-bold">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div className="text-xs sm:text-sm hidden sm:block">
                  <div className="font-medium text-gray-800">Bonjour, {user.name}</div>
                  <div className="text-gray-500">Niveau {user.level || 1}</div>
                </div>
                <div className="text-xs sm:hidden">
                  <div className="font-medium text-gray-800">{user.name}</div>
                  <div className="text-gray-500">Niv. {user.level || 1}</div>
                </div>
              </div>

              {/* Bouton déconnexion */}
              <motion.button
                className="px-3 sm:px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition-colors text-sm sm:text-base"
                onClick={() => { logout(); navigate('/', { replace: true }); }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="hidden sm:inline">Déconnexion</span>
                <span className="sm:hidden">🚪</span>
              </motion.button>
            </div>
          )}
        </div>
      </div>
    </motion.header>
  );
}
