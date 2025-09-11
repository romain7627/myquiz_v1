import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import QuizCard from "../components/QuizCard";
import { fetchQuizzes, searchQuizzes } from "../lib/api";
import { Link } from "react-router-dom";
import SimpleFloatingParticles from "../components/3D/SimpleFloatingParticles";
import SimpleFloatingObjects from "../components/3D/SimpleFloatingObjects";
import SimpleCard3D from "../components/3D/SimpleCard3D";
import SimpleHolographicText from "../components/3D/SimpleHolographicText";
import SimpleMorphingShape from "../components/3D/SimpleMorphingShape";


export default function Quizzes() {
const [quizzes, setQuizzes] = useState<Array<{ id: string; title: string; description: string; difficulty?: string; category?: string }>>([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState<string | null>(null);
const [q, setQ] = useState('');
const [difficulty, setDifficulty] = useState('');
const [category, setCategory] = useState('');

useEffect(() => {
(async () => {
try {
const params = new URLSearchParams(location.search);
const q0 = params.get('q') || '';
const d0 = params.get('difficulty') || '';
const c0 = params.get('category') || '';
setQ(q0); setDifficulty(d0); setCategory(c0);
const data = (q0 || d0 || c0) ? await searchQuizzes({ q: q0, difficulty: d0, category: c0 }) : await fetchQuizzes();
setQuizzes(data as any);
} catch (e: any) {
setError(e?.message || 'Erreur de chargement');
} finally {
setLoading(false);
}
})();
}, []);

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
      className="text-center mb-8 sm:mb-12 relative px-4"
    >
      <SimpleHolographicText 
        text="🎯 Quiz Center" 
        className="mb-4 sm:mb-6 text-responsive-2xl"
        color="#4ecdc4"
        size={2}
      />
      <motion.p 
        className="text-base sm:text-lg md:text-xl text-gray-600 max-w-xs sm:max-w-md md:max-w-2xl mx-auto mb-6 sm:mb-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
      >
        Découvrez notre collection de quizzes de programmation par niveau et par technologie
      </motion.p>
      
      <motion.div 
        className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-6 flex-wrap"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.8 }}
      >
        <motion.div 
          className="flex items-center gap-2 sm:gap-3 bg-blue-50 px-4 sm:px-6 py-2 sm:py-3 rounded-full shadow-lg w-full sm:w-auto justify-center"
          whileHover={{ scale: 1.05, rotateY: 5 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <motion.span 
            className="text-2xl sm:text-3xl"
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
          >
            🚀
          </motion.span>
          <span className="font-bold text-blue-700 text-sm sm:text-base md:text-lg">{quizzes.length} Quiz disponibles</span>
        </motion.div>
        
        <motion.div 
          className="flex items-center gap-2 sm:gap-3 bg-green-50 px-4 sm:px-6 py-2 sm:py-3 rounded-full shadow-lg w-full sm:w-auto justify-center"
          whileHover={{ scale: 1.05, rotateY: 5 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <motion.span 
            className="text-2xl sm:text-3xl"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            ⚡
          </motion.span>
          <span className="font-bold text-green-700 text-lg">3 Niveaux</span>
        </motion.div>
        
        <motion.div 
          className="flex items-center gap-3 bg-purple-50 px-6 py-3 rounded-full shadow-lg"
          whileHover={{ scale: 1.05, rotateY: 5 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <motion.span 
            className="text-3xl"
            animate={{ rotate: [0, 15, -15, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 2 }}
          >
            🎨
          </motion.span>
          <span className="font-bold text-purple-700 text-lg">6+ Technologies</span>
        </motion.div>
      </motion.div>
      
      {/* Formes morphantes décoratives */}
      <div className="absolute top-0 left-0 w-24 h-24 opacity-20">
        <SimpleMorphingShape 
          colors={["#ff6b6b", "#4ecdc4", "#45b7d1"]}
          morphSpeed={0.4}
        />
      </div>
      <div className="absolute top-0 right-0 w-20 h-20 opacity-15">
        <SimpleMorphingShape 
          colors={["#feca57", "#ff9ff3", "#54a0ff"]}
          morphSpeed={0.6}
        />
      </div>
    </motion.div>

    {/* Filtres modernes avec animations 3D */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.8 }}
      className="relative mb-8"
    >
      <SimpleCard3D color="#96ceb4">
        <div className="grid gap-6 md:grid-cols-4">
          <motion.div 
            className="relative"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <motion.span 
                className="text-gray-400 text-xl"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 4 }}
              >
                🔍
              </motion.span>
            </div>
            <input 
              className="input pl-12 bg-white/80 backdrop-blur-sm border-2 border-gray-200 focus:border-blue-500 transition-all duration-300 rounded-xl shadow-lg" 
              placeholder="Rechercher un quiz..." 
              value={q} 
              onChange={e=>setQ(e.target.value)} 
            />
          </motion.div>
          
          <motion.div 
            className="relative"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <motion.span 
                className="text-gray-400 text-xl"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                📊
              </motion.span>
            </div>
            <select 
              className="input pl-12 bg-white/80 backdrop-blur-sm border-2 border-gray-200 focus:border-blue-500 transition-all duration-300 appearance-none rounded-xl shadow-lg" 
              value={difficulty} 
              onChange={e=>setDifficulty(e.target.value)}
            >
              <option value="">Tous les niveaux</option>
              <option value="debutant">🟢 Débutant</option>
              <option value="intermediaire">🟡 Intermédiaire</option>
              <option value="expert">🔴 Expert</option>
            </select>
          </motion.div>
          
          <motion.div 
            className="relative"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <motion.span 
                className="text-gray-400 text-xl"
                animate={{ rotate: [0, 15, -15, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 3 }}
              >
                🏷️
              </motion.span>
            </div>
            <input 
              className="input pl-12 bg-white/80 backdrop-blur-sm border-2 border-gray-200 focus:border-blue-500 transition-all duration-300 rounded-xl shadow-lg" 
              placeholder="Catégorie (React, Node, SQL...)" 
              value={category} 
              onChange={e=>setCategory(e.target.value)} 
            />
          </motion.div>
          
          <div className="flex gap-3">
            <motion.button 
              className="btn btn-primary flex-1 rounded-xl shadow-lg"
              whileHover={{ scale: 1.05, rotateY: 5 }}
              whileTap={{ scale: 0.95 }}
              onClick={async ()=>{ 
                setLoading(true); 
                try{ 
                  const data = await searchQuizzes({ q, difficulty, category }); 
                  setQuizzes(data);
                }catch(e:any){ 
                  setError(e?.message||'Erreur'); 
                } finally{ 
                  setLoading(false);
                } 
              }}
            >
              🔍 Filtrer
            </motion.button>
            <motion.button 
              className="btn rounded-xl shadow-lg"
              whileHover={{ scale: 1.05, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              onClick={async ()=>{ 
                setQ(''); 
                setDifficulty(''); 
                setCategory(''); 
                setLoading(true); 
                try{ 
                  const data = await fetchQuizzes(); 
                  setQuizzes(data as any);
                } finally{ 
                  setLoading(false);
                } 
              }}
            >
              🔄
            </motion.button>
          </div>
        </div>
      </SimpleCard3D>
    </motion.div>

    {/* États de chargement et erreur avec animations 3D */}
    {loading && (
      <motion.div 
        className="text-center py-16"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <SimpleCard3D color="#feca57">
          <div className="py-8">
            <motion.div 
              className="loading loading-spinner loading-lg text-primary mb-6"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
            <motion.p 
              className="text-gray-600 text-xl font-semibold"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Chargement des quizzes...
            </motion.p>
          </div>
        </SimpleCard3D>
      </motion.div>
    )}
    
    {error && (
      <motion.div 
        className="relative"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <SimpleCard3D color="#ff6b6b">
          <div className="text-center py-6">
            <motion.div 
              className="text-6xl mb-4"
              animate={{ 
                rotate: [0, 10, -10, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              ⚠️
            </motion.div>
            <p className="font-bold text-red-700 text-lg">{error}</p>
          </div>
        </SimpleCard3D>
      </motion.div>
    )}

    {/* Grille de quizzes avec animations 3D */}
    {!loading && !error && (
      <motion.div 
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
      >
        {quizzes.map((quiz, index) => (
          <motion.div
            key={quiz.id}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 + index * 0.1, duration: 0.6 }}
            whileHover={{ scale: 1.05, rotateY: 5 }}
            className="relative"
          >
            <QuizCard quiz={quiz as any} />
          </motion.div>
        ))}
      </motion.div>
    )}

    {/* Message si aucun quiz avec animations 3D */}
    {!loading && !error && quizzes.length === 0 && (
      <motion.div 
        className="text-center py-16"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
      >
        <SimpleCard3D color="#54a0ff">
          <div className="py-12">
            <motion.div 
              className="text-9xl mb-8"
              animate={{ 
                rotate: [0, 15, -15, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
            >
              🔍
            </motion.div>
            <motion.h3 
              className="text-3xl font-bold text-gray-700 mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              Aucun quiz trouvé
            </motion.h3>
            <motion.p 
              className="text-gray-600 mb-8 text-lg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              Essayez de modifier vos critères de recherche
            </motion.p>
            <motion.button 
              className="btn btn-primary rounded-xl shadow-lg"
              whileHover={{ scale: 1.05, rotateY: 5 }}
              whileTap={{ scale: 0.95 }}
              onClick={async ()=>{ 
                setQ(''); 
                setDifficulty(''); 
                setCategory(''); 
                setLoading(true); 
                try{ 
                  const data = await fetchQuizzes(); 
                  setQuizzes(data as any);
                } finally{ 
                  setLoading(false);
                } 
              }}
            >
              🎯 Voir tous les quizzes
            </motion.button>
          </div>
        </SimpleCard3D>
      </motion.div>
    )}

    {/* Section d'encouragement avec animations 3D */}
    {!loading && !error && quizzes.length > 0 && (
      <motion.div 
        className="mt-16 text-center"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.8 }}
      >
        <SimpleCard3D color="#96ceb4">
          <div className="py-8">
            <motion.div 
              className="text-6xl mb-6"
              animate={{ 
                rotate: [0, 15, -15, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
            >
              🏆
            </motion.div>
            <motion.h3 
              className="text-3xl font-bold text-gray-800 mb-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              Prêt à relever le défi ?
            </motion.h3>
            <motion.p 
              className="text-gray-600 mb-8 text-lg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              Choisissez un quiz et testez vos connaissances en programmation !
            </motion.p>
            <motion.div
              whileHover={{ scale: 1.05, rotateY: 5 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link to="/" className="btn btn-primary rounded-xl shadow-lg">
                🏠 Retour à l'accueil
              </Link>
            </motion.div>
          </div>
        </SimpleCard3D>
      </motion.div>
    )}
  </div>
</div>
);
}