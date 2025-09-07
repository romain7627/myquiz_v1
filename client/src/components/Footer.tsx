import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <motion.footer 
      className="bg-gray-900 text-white py-8 sm:py-12 ml-16 sm:ml-18 md:ml-20 lg:ml-64 xl:ml-80"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="container-app px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo et description */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <motion.div
                className="text-2xl sm:text-3xl"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                🎯
              </motion.div>
              <h3 className="font-bold text-xl sm:text-2xl">MyQuiz</h3>
            </div>
            <p className="text-gray-400 text-sm sm:text-base">
              Plateforme d'apprentissage interactive avec des quiz de programmation, gamification et système de badges.
            </p>
            <div className="flex gap-4">
              <motion.a
                href="mailto:contact@myquiz.fr"
                className="text-gray-400 hover:text-white transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                📧
              </motion.a>
              <motion.a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                🐙
              </motion.a>
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Navigation</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-white transition-colors text-sm sm:text-base">
                  Accueil
                </Link>
              </li>
              <li>
                <Link to="/quizzes" className="text-gray-400 hover:text-white transition-colors text-sm sm:text-base">
                  Quiz
                </Link>
              </li>
              <li>
                <Link to="/profile" className="text-gray-400 hover:text-white transition-colors text-sm sm:text-base">
                  Profil
                </Link>
              </li>
              <li>
                <Link to="/leaderboard" className="text-gray-400 hover:text-white transition-colors text-sm sm:text-base">
                  Classement
                </Link>
              </li>
            </ul>
          </div>

          {/* Fonctionnalités */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Fonctionnalités</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/coding-games" className="text-gray-400 hover:text-white transition-colors text-sm sm:text-base">
                  Jeux de Code
                </Link>
              </li>
              <li>
                <Link to="/challenges" className="text-gray-400 hover:text-white transition-colors text-sm sm:text-base">
                  Défis
                </Link>
              </li>
              <li>
                <Link to="/friends" className="text-gray-400 hover:text-white transition-colors text-sm sm:text-base">
                  Amis
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-white transition-colors text-sm sm:text-base">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Légal */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Légal</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/mentions-legales" className="text-gray-400 hover:text-white transition-colors text-sm sm:text-base">
                  Mentions Légales
                </Link>
              </li>
              <li>
                <Link to="/confidentialite" className="text-gray-400 hover:text-white transition-colors text-sm sm:text-base">
                  Confidentialité
                </Link>
              </li>
              <li>
                <Link to="/cookies" className="text-gray-400 hover:text-white transition-colors text-sm sm:text-base">
                  Cookies
                </Link>
              </li>
              <li>
                <Link to="/cgu" className="text-gray-400 hover:text-white transition-colors text-sm sm:text-base">
                  CGU
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Séparateur */}
        <div className="border-t border-gray-700 mt-8 pt-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} MyQuiz. Tous droits réservés.
            </p>
            <div className="flex items-center gap-4 text-sm text-gray-400">
              <span>Fait avec ❤️ en France</span>
              <span>•</span>
              <span>RGPD Compliant</span>
            </div>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
