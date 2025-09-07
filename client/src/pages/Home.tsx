import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { fetchMe, fetchMyResults, fetchResultDetails } from "../lib/api";
import { useAuth } from "../contexts/AuthContext";
import type { ResultDetails as ResultDetailsType } from "../components/badge-types";
import ResultDetails from "../components/ResultDetails";
import SimpleFloatingParticles from "../components/3D/SimpleFloatingParticles";
import SimpleFloatingObjects from "../components/3D/SimpleFloatingObjects";
import SimpleCard3D from "../components/3D/SimpleCard3D";
import SimpleHolographicText from "../components/3D/SimpleHolographicText";
import SimpleMorphingShape from "../components/3D/SimpleMorphingShape";


export default function Home() {
const { user } = useAuth();
const [recent, setRecent] = useState<any[]>([]);
const [me, setMe] = useState<any>(user);
const [selectedResult, setSelectedResult] = useState<ResultDetailsType | null>(null);
const [loadingResult, setLoadingResult] = useState(false);
const [stats, setStats] = useState({
  totalQuizzes: 0,
  averageScore: 0,
  bestScore: 0,
  totalTime: 0,
  categories: {} as Record<string, number>
});

useEffect(() => {
  (async () => {
    if (!user) { setRecent([]); return; }
    try {
      const u = await fetchMe();
      setMe(u);
      const r = await fetchMyResults();
      setRecent(r.slice(0,5));
      
      // Calculer les statistiques
      const totalQuizzes = r.length;
      const averageScore = totalQuizzes > 0 ? Math.round(r.reduce((sum, result) => sum + (result.score / result.total * 100), 0) / totalQuizzes) : 0;
      const bestScore = totalQuizzes > 0 ? Math.max(...r.map(result => Math.round(result.score / result.total * 100))) : 0;
      const totalTime = r.reduce((sum, result) => sum + ((result as any).time_taken || 0), 0);
      
      // Compter les catégories
      const categories: Record<string, number> = {};
      r.forEach(result => {
        const category = result.quizTitle || 'Général';
        categories[category] = (categories[category] || 0) + 1;
      });
      
      setStats({ totalQuizzes, averageScore, bestScore, totalTime, categories });
    } catch {
      setRecent([]);
    }
  })();
}, [user]);

const handleResultClick = async (resultId: string) => {
  setLoadingResult(true);
  try {
    const resultDetails = await fetchResultDetails(resultId);
    setSelectedResult(resultDetails);
  } catch (e: any) {
    console.error('Erreur lors du chargement des détails:', e);
  } finally {
    setLoadingResult(false);
  }
};
return (
<div className="relative min-h-screen overflow-hidden">
  {/* Backgrounds 3D */}
  <SimpleFloatingParticles />
  <SimpleFloatingObjects />
  
  <div className="relative z-10 container-app py-6 px-4">
    {/* Header spectaculaire avec animations 3D */}
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      className="relative"
    >
      <SimpleCard3D className="mb-6 sm:mb-8" color="#4ecdc4">
        <div className="text-center px-4">
          <SimpleHolographicText 
            text="MyQuiz Hub" 
            className="mb-3 sm:mb-4 text-responsive-2xl"
            color="#4ecdc4"
          />
          <motion.p 
            className="text-base sm:text-lg md:text-xl text-gray-600 mb-4 sm:mb-6 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Des quizzes de codage par niveau: Débutant, Intermédiaire, Expert
          </motion.p>
          <motion.div 
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <Link to="/quizzes" className="btn btn-primary btn-responsive transform hover:scale-110 transition-all duration-300">
              🚀 Commencer
            </Link>
            <Link to={user ? "/profile" : "/login"} className="btn btn-responsive transform hover:scale-110 transition-all duration-300">
              👤 {user ? "Mon profil" : "Se connecter"}
            </Link>
          </motion.div>
        </div>
      </SimpleCard3D>
      
      {/* Forme morphante décorative - cachée sur mobile */}
      <div className="hidden sm:block absolute top-0 right-0 w-24 h-24 sm:w-32 sm:h-32 opacity-20">
        <SimpleMorphingShape 
          colors={["#ff6b6b", "#4ecdc4", "#45b7d1"]}
          morphSpeed={0.3}
        />
      </div>
    </motion.div>

    {/* Progression utilisateur avec animations 3D */}
    {user && me && (
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="relative"
      >
        <SimpleCard3D className="mt-4 sm:mt-6" color="#96ceb4">
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <img 
                src={me.avatar_url || '/default-avatar.svg'} 
                alt="avatar" 
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-4 border-white shadow-2xl" 
              />
            </motion.div>
            <div className="grow text-center sm:text-left">
              <motion.div 
                className="font-bold text-lg sm:text-xl text-gray-800"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                Progression
              </motion.div>
              <motion.div 
                className="text-sm sm:text-base text-gray-600 mb-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
              >
                Niveau {me.level || 1} • XP {me.xp || 0}/100
              </motion.div>
              <motion.div 
                className="h-4 bg-gray-200 rounded-full overflow-hidden shadow-inner"
                initial={{ opacity: 0, scaleX: 0 }}
                animate={{ opacity: 1, scaleX: 1 }}
                transition={{ delay: 0.9, duration: 1 }}
              >
                <motion.div 
                  className="h-4 bg-gradient-to-r from-green-500 via-blue-500 to-purple-500 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(100, ((me.xp || 0)%100))}%` }}
                  transition={{ delay: 1.2, duration: 1.5, ease: "easeOut" }}
                />
              </motion.div>
            </div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link to="/objectives" className="btn btn-primary">
                🎯 Voir mes objectifs
              </Link>
            </motion.div>
          </div>
        </SimpleCard3D>
      </motion.div>
    )}

    {/* Statistiques visuelles avec animations 3D */}
    {user && stats.totalQuizzes > 0 && (
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="mt-8"
      >
        <SimpleHolographicText 
          text="📊 Vos statistiques" 
          className="mb-8 text-center"
          color="#feca57"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {/* Total quizzes */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            whileHover={{ scale: 1.05, rotateY: 5 }}
            className="relative"
          >
            <SimpleCard3D color="#4ecdc4">
              <div className="text-center">
                <motion.div 
                  className="text-2xl sm:text-3xl md:text-4xl font-bold text-blue-600"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1, type: "spring", stiffness: 200 }}
                >
                  {stats.totalQuizzes}
                </motion.div>
                <div className="text-xs sm:text-sm text-gray-600 font-semibold">Quiz complétés</div>
                <motion.div 
                  className="text-3xl mt-2"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                >
                  🎯
                </motion.div>
              </div>
            </SimpleCard3D>
          </motion.div>

          {/* Score moyen */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
            whileHover={{ scale: 1.05, rotateY: 5 }}
            className="relative"
          >
            <SimpleCard3D color="#96ceb4">
              <div className="text-center">
                <motion.div 
                  className="text-4xl font-bold text-green-600"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1.2, type: "spring", stiffness: 200 }}
                >
                  {stats.averageScore}%
                </motion.div>
                <div className="text-gray-600 font-semibold">Score moyen</div>
                <motion.div 
                  className="text-3xl mt-2"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  📈
                </motion.div>
              </div>
            </SimpleCard3D>
          </motion.div>

          {/* Meilleur score */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            whileHover={{ scale: 1.05, rotateY: 5 }}
            className="relative"
          >
            <SimpleCard3D color="#feca57">
              <div className="text-center">
                <motion.div 
                  className="text-4xl font-bold text-yellow-600"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1.4, type: "spring", stiffness: 200 }}
                >
                  {stats.bestScore}%
                </motion.div>
                <div className="text-gray-600 font-semibold">Meilleur score</div>
                <motion.div 
                  className="text-3xl mt-2"
                  animate={{ rotate: [0, 15, -15, 0] }}
                  transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 2 }}
                >
                  🏆
                </motion.div>
              </div>
            </SimpleCard3D>
          </motion.div>

          {/* Temps total */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.4, duration: 0.6 }}
            whileHover={{ scale: 1.05, rotateY: 5 }}
            className="relative"
          >
            <SimpleCard3D color="#ff9ff3">
              <div className="text-center">
                <motion.div 
                  className="text-4xl font-bold text-purple-600"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1.6, type: "spring", stiffness: 200 }}
                >
                  {Math.round(stats.totalTime / 60)}m
                </motion.div>
                <div className="text-gray-600 font-semibold">Temps total</div>
                <motion.div 
                  className="text-3xl mt-2"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  ⏱️
                </motion.div>
              </div>
            </SimpleCard3D>
          </motion.div>
        </div>
      </motion.div>
    )}

    {/* Top catégories avec animations 3D */}
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.8 }}
      className="mt-8"
    >
      <SimpleHolographicText 
        text="🔥 Top catégories" 
        className="mb-8 text-center"
        color="#ff6b6b"
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {['JavaScript','TypeScript','React','Node.js','SQL','CSS'].map((cat, index) => {
          const count = stats.categories[cat] || 0;
          const percentage = stats.totalQuizzes > 0 ? (count / stats.totalQuizzes) * 100 : 0;
          const cardColors = ['#4ecdc4', '#96ceb4', '#feca57', '#ff9ff3', '#54a0ff', '#5f27cd'];
          
          return (
            <motion.div
              key={cat}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1 + index * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.05, rotateY: 5 }}
              className="relative"
            >
              <Link to={`/quizzes?category=${encodeURIComponent(cat)}`}>
                <SimpleCard3D color={cardColors[index]}>
                  <div className="flex items-center justify-between">
                    <div>
                      <motion.div 
                        className="font-bold text-lg text-gray-800"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.2 + index * 0.1 }}
                      >
                        {cat}
                      </motion.div>
                      <motion.div 
                        className="text-sm text-gray-600 mb-3"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.4 + index * 0.1 }}
                      >
                        {count} quiz{count > 1 ? 's' : ''}
                      </motion.div>
                      <motion.div 
                        className="w-24 h-3 bg-gray-200 rounded-full overflow-hidden shadow-inner"
                        initial={{ opacity: 0, scaleX: 0 }}
                        animate={{ opacity: 1, scaleX: 1 }}
                        transition={{ delay: 1.6 + index * 0.1, duration: 0.8 }}
                      >
                        <motion.div 
                          className="h-3 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${percentage}%` }}
                          transition={{ delay: 1.8 + index * 0.1, duration: 1.2, ease: "easeOut" }}
                        />
                      </motion.div>
                    </div>
                    <motion.div 
                      className="text-4xl"
                      animate={{ 
                        rotate: [0, 10, -10, 0],
                        scale: [1, 1.1, 1]
                      }}
                      transition={{ 
                        duration: 2, 
                        repeat: Infinity, 
                        repeatDelay: 3 + index * 0.5 
                      }}
                    >
                      {['🟦', '🟩', '🟪', '🟧', '🟥', '🟫'][index]}
                    </motion.div>
                  </div>
                </SimpleCard3D>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </motion.div>

    {/* Derniers résultats avec animations 3D */}
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1, duration: 0.8 }}
      className="mt-8"
    >
      <SimpleHolographicText 
        text="📋 Derniers résultats" 
        className="mb-8 text-center"
        color="#45b7d1"
      />
      {recent.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="relative"
        >
          <SimpleCard3D color="#feca57">
            <div className="text-center py-8">
              <motion.div 
                className="text-8xl mb-6"
                animate={{ 
                  rotate: [0, 10, -10, 0],
                  scale: [1, 1.1, 1]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                🎯
              </motion.div>
              <motion.p 
                className="text-gray-600 text-xl mb-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.4 }}
              >
                Aucun résultat pour le moment.
              </motion.p>
              <motion.p 
                className="text-gray-500 mb-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.6 }}
              >
                Lancez votre premier quiz !
              </motion.p>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link to="/quizzes" className="btn btn-primary">
                  🚀 Commencer
                </Link>
              </motion.div>
            </div>
          </SimpleCard3D>
        </motion.div>
      ) : (
        <div className="grid gap-6">
          {recent.map((r, index) => {
            const percentage = Math.round((r.score / r.total) * 100);
            const cardColors = percentage >= 80 ? '#96ceb4' : 
                             percentage >= 60 ? '#feca57' : '#ff6b6b';
            
            return (
              <motion.div
                key={r.id}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2 + index * 0.1, duration: 0.6 }}
                whileHover={{ scale: 1.02, rotateY: 2 }}
                className="relative cursor-pointer"
                onClick={() => handleResultClick(r.id)}
              >
                <SimpleCard3D color={cardColors}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-6">
                      <motion.div 
                        className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl shadow-2xl"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        {percentage}%
                      </motion.div>
                      <div>
                        <motion.div 
                          className="font-bold text-xl text-gray-800"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 1.4 + index * 0.1 }}
                        >
                          {r.quizTitle || r.quizId}
                        </motion.div>
                        <motion.div 
                          className="text-sm text-gray-600 mb-2"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 1.6 + index * 0.1 }}
                        >
                          {r.score}/{r.total} • {new Date(r.date).toLocaleDateString()}
                        </motion.div>
                        <motion.div 
                          className="text-xs text-blue-600 font-semibold"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 1.8 + index * 0.1 }}
                        >
                          👆 Cliquez pour voir le détail
                        </motion.div>
                      </div>
                    </div>
                    <motion.div 
                      className="text-right"
                      whileHover={{ scale: 1.1 }}
                    >
                      <motion.div 
                        className="text-4xl"
                        animate={{ 
                          rotate: [0, 5, -5, 0],
                          scale: [1, 1.05, 1]
                        }}
                        transition={{ duration: 2, repeat: Infinity, repeatDelay: 2 }}
                      >
                        📊
                      </motion.div>
                      <div className="text-xs text-gray-500 font-semibold">Détails</div>
                    </motion.div>
                  </div>
                </SimpleCard3D>
              </motion.div>
            );
          })}
        </div>
      )}
      
      {loadingResult && (
        <motion.div 
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.div 
            className="bg-white rounded-2xl p-8 text-center shadow-2xl"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <motion.div 
              className="loading loading-spinner loading-lg text-primary mb-4"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
            <p className="text-gray-600 font-semibold">Chargement des détails...</p>
          </motion.div>
        </motion.div>
      )}
    </motion.div>

    {/* Modal des détails de résultat */}
    {selectedResult && (
      <ResultDetails 
        resultDetails={selectedResult} 
        onClose={() => setSelectedResult(null)} 
      />
    )}
  </div>
</div>
);
}