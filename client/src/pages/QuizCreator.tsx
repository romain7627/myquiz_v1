import { useState } from "react";
import { motion } from "framer-motion";
import SimpleFloatingParticles from "../components/3D/SimpleFloatingParticles";
import SimpleFloatingObjects from "../components/3D/SimpleFloatingObjects";
import SimpleCard3D from "../components/3D/SimpleCard3D";
import SimpleHolographicText from "../components/3D/SimpleHolographicText";

interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: 'beginner' | 'intermediate' | 'expert';
}

export default function QuizCreator() {
  const [quizTitle, setQuizTitle] = useState('');
  const [quizDescription, setQuizDescription] = useState('');
  const [category, setCategory] = useState('');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState<Question>({
    id: '1',
    text: '',
    options: ['', '', '', ''],
    correctAnswer: 0,
    explanation: '',
    difficulty: 'beginner'
  });

  const addQuestion = () => {
    if (currentQuestion.text && currentQuestion.options.every(opt => opt.trim())) {
      setQuestions([...questions, { ...currentQuestion }]);
      setCurrentQuestion({
        id: (questions.length + 2).toString(),
        text: '',
        options: ['', '', '', ''],
        correctAnswer: 0,
        explanation: '',
        difficulty: 'beginner'
      });
    }
  };

  const updateOption = (index: number, value: string) => {
    const newOptions = [...currentQuestion.options];
    newOptions[index] = value;
    setCurrentQuestion({ ...currentQuestion, options: newOptions });
  };

  const publishQuiz = () => {
    if (quizTitle && quizDescription && questions.length > 0) {
      // Logique de publication
      alert('Quiz publié avec succès ! 🎉');
    }
  };

  const categories = [
    { id: 'javascript', name: 'JavaScript', icon: '🟨' },
    { id: 'react', name: 'React', icon: '⚛️' },
    { id: 'python', name: 'Python', icon: '🐍' },
    { id: 'css', name: 'CSS', icon: '🎨' },
    { id: 'html', name: 'HTML', icon: '🌐' },
    { id: 'nodejs', name: 'Node.js', icon: '🟢' },
    { id: 'database', name: 'Base de données', icon: '🗄️' },
    { id: 'algorithms', name: 'Algorithmes', icon: '🧮' }
  ];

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
            text="🎨 Créateur de Quiz" 
            className="mb-6"
            color="#ff6b6b"
          />
          <motion.p 
            className="text-xl text-gray-600 max-w-2xl mx-auto mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Créez vos propres quiz et partagez-les avec la communauté !
          </motion.p>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-8">
          {/* Informations du quiz */}
          <SimpleCard3D color="#ff6b6b">
            <div className="p-8">
              <h2 className="text-2xl font-bold mb-6 text-center">📝 Informations du Quiz</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    🎯 Titre du Quiz
                  </label>
                  <input 
                    type="text"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-red-500 focus:outline-none transition-colors"
                    value={quizTitle}
                    onChange={(e) => setQuizTitle(e.target.value)}
                    placeholder="Ex: Maîtrise de JavaScript ES6"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    📄 Description
                  </label>
                  <textarea 
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-red-500 focus:outline-none transition-colors h-24 resize-none"
                    value={quizDescription}
                    onChange={(e) => setQuizDescription(e.target.value)}
                    placeholder="Décrivez votre quiz..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    🏷️ Catégorie
                  </label>
                  <div className="grid grid-cols-4 gap-3">
                    {categories.map((cat) => (
                      <motion.button
                        key={cat.id}
                        className={`p-3 rounded-xl border-2 transition-all duration-300 ${
                          category === cat.id
                            ? 'border-red-500 bg-red-50 text-red-700'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setCategory(cat.id)}
                      >
                        <div className="text-2xl mb-1">{cat.icon}</div>
                        <div className="text-sm font-medium">{cat.name}</div>
                      </motion.button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </SimpleCard3D>

          {/* Création de questions */}
          <SimpleCard3D color="#4ecdc4">
            <div className="p-8">
              <h2 className="text-2xl font-bold mb-6 text-center">❓ Question {questions.length + 1}</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    📝 Texte de la question
                  </label>
                  <textarea 
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-cyan-500 focus:outline-none transition-colors h-20 resize-none"
                    value={currentQuestion.text}
                    onChange={(e) => setCurrentQuestion({ ...currentQuestion, text: e.target.value })}
                    placeholder="Posez votre question..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    🎯 Options de réponse
                  </label>
                  <div className="space-y-3">
                    {currentQuestion.options.map((option, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <motion.button
                          className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${
                            currentQuestion.correctAnswer === index
                              ? 'border-green-500 bg-green-100 text-green-700'
                              : 'border-gray-300 hover:border-gray-400'
                          }`}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => setCurrentQuestion({ ...currentQuestion, correctAnswer: index })}
                        >
                          {currentQuestion.correctAnswer === index ? '✓' : String.fromCharCode(65 + index)}
                        </motion.button>
                        <input 
                          type="text"
                          className="flex-1 px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-cyan-500 focus:outline-none transition-colors"
                          value={option}
                          onChange={(e) => updateOption(index, e.target.value)}
                          placeholder={`Option ${String.fromCharCode(65 + index)}`}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    💡 Explication
                  </label>
                  <textarea 
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-cyan-500 focus:outline-none transition-colors h-20 resize-none"
                    value={currentQuestion.explanation}
                    onChange={(e) => setCurrentQuestion({ ...currentQuestion, explanation: e.target.value })}
                    placeholder="Expliquez pourquoi cette réponse est correcte..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    🎚️ Difficulté
                  </label>
                  <div className="flex gap-3">
                    {(['beginner', 'intermediate', 'expert'] as const).map((diff) => (
                      <motion.button
                        key={diff}
                        className={`px-4 py-2 rounded-lg border-2 transition-all duration-300 ${
                          currentQuestion.difficulty === diff
                            ? 'border-cyan-500 bg-cyan-50 text-cyan-700'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setCurrentQuestion({ ...currentQuestion, difficulty: diff })}
                      >
                        {diff === 'beginner' && '🟢 Débutant'}
                        {diff === 'intermediate' && '🟡 Intermédiaire'}
                        {diff === 'expert' && '🔴 Expert'}
                      </motion.button>
                    ))}
                  </div>
                </div>

                <motion.button
                  className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-bold hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={addQuestion}
                >
                  ➕ Ajouter cette question
                </motion.button>
              </div>
            </div>
          </SimpleCard3D>

          {/* Questions ajoutées */}
          {questions.length > 0 && (
            <SimpleCard3D color="#96ceb4">
              <div className="p-8">
                <h2 className="text-2xl font-bold mb-6 text-center">📋 Questions ({questions.length})</h2>
                
                <div className="space-y-4">
                  {questions.map((question, index) => (
                    <motion.div
                      key={question.id}
                      className="bg-white border-2 border-gray-100 rounded-xl p-4"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-gray-800">Question {index + 1}</h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          question.difficulty === 'beginner' ? 'bg-green-100 text-green-700' :
                          question.difficulty === 'intermediate' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {question.difficulty === 'beginner' && '🟢 Débutant'}
                          {question.difficulty === 'intermediate' && '🟡 Intermédiaire'}
                          {question.difficulty === 'expert' && '🔴 Expert'}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm">{question.text}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </SimpleCard3D>
          )}

          {/* Publication */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <SimpleCard3D color="#feca57">
              <div className="p-8 text-center">
                <h2 className="text-2xl font-bold mb-6">🚀 Publier votre Quiz</h2>
                <p className="text-gray-600 mb-6">
                  Votre quiz contient {questions.length} question(s) et sera visible par tous les utilisateurs.
                </p>
                <motion.button
                  className="px-8 py-4 bg-gradient-to-r from-yellow-500 to-orange-600 text-white rounded-xl font-bold hover:from-yellow-600 hover:to-orange-700 transition-all duration-300 flex items-center justify-center gap-2 mx-auto"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={publishQuiz}
                  disabled={!quizTitle || !quizDescription || questions.length === 0}
                >
                  🎉 Publier le Quiz
                </motion.button>
              </div>
            </SimpleCard3D>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
