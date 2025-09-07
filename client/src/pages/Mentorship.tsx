import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import SimpleFloatingParticles from "../components/3D/SimpleFloatingParticles";
import SimpleFloatingObjects from "../components/3D/SimpleFloatingObjects";
import SimpleCard3D from "../components/3D/SimpleCard3D";
import SimpleHolographicText from "../components/3D/SimpleHolographicText";

interface Mentor {
  id: string;
  name: string;
  avatar_url?: string;
  level: number;
  xp: number;
  specialties: string[];
  rating: number;
  studentsCount: number;
  bio: string;
  languages: string[];
  experience: string;
  available: boolean;
  pricePerHour: number;
  badges: string[];
}

interface MentorshipRequest {
  id: string;
  mentorId: string;
  studentId: string;
  status: 'pending' | 'accepted' | 'rejected' | 'completed';
  subject: string;
  message: string;
  requestedAt: string;
  scheduledAt?: string;
  duration: number;
}

export default function Mentorship() {
  const [mentors, setMentors] = useState<Mentor[]>([]);
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showOnlyAvailable, setShowOnlyAvailable] = useState(true);
  const [selectedMentor, setSelectedMentor] = useState<Mentor | null>(null);

  useEffect(() => {
    // Simulation de données de mentors
    const mockMentors: Mentor[] = [
      {
        id: '1',
        name: 'Alex CodeMaster',
        level: 15,
        xp: 4500,
        specialties: ['JavaScript', 'React', 'Node.js'],
        rating: 4.9,
        studentsCount: 127,
        bio: 'Développeur senior avec 8 ans d\'expérience. Passionné par l\'enseignement et l\'aide aux développeurs débutants.',
        languages: ['Français', 'Anglais'],
        experience: '8 ans',
        available: true,
        pricePerHour: 45,
        badges: ['Senior Developer', 'React Expert', 'Mentor Pro']
      },
      {
        id: '2',
        name: 'Sarah DevPro',
        level: 12,
        xp: 3800,
        specialties: ['Python', 'Data Science', 'Machine Learning'],
        rating: 4.8,
        studentsCount: 89,
        bio: 'Data Scientist et formatrice. Spécialisée dans l\'apprentissage de Python et l\'analyse de données.',
        languages: ['Français', 'Anglais', 'Espagnol'],
        experience: '6 ans',
        available: true,
        pricePerHour: 50,
        badges: ['Data Scientist', 'Python Expert', 'AI Specialist']
      },
      {
        id: '3',
        name: 'Mike TechGuru',
        level: 18,
        xp: 6200,
        specialties: ['Full Stack', 'DevOps', 'Cloud'],
        rating: 4.9,
        studentsCount: 203,
        bio: 'Architecte logiciel et expert DevOps. Aide les développeurs à maîtriser les technologies cloud et l\'infrastructure.',
        languages: ['Français', 'Anglais'],
        experience: '12 ans',
        available: false,
        pricePerHour: 65,
        badges: ['Cloud Architect', 'DevOps Expert', 'Senior Mentor']
      }
    ];
    
    setMentors(mockMentors);
  }, []);

  const specialties = ['all', 'JavaScript', 'React', 'Node.js', 'Python', 'Data Science', 'Machine Learning', 'Full Stack', 'DevOps', 'Cloud'];

  const filteredMentors = mentors.filter(mentor => {
    const specialtyMatch = selectedSpecialty === 'all' || mentor.specialties.includes(selectedSpecialty);
    const searchMatch = mentor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       mentor.specialties.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()));
    const availableMatch = !showOnlyAvailable || mentor.available;
    return specialtyMatch && searchMatch && availableMatch;
  });

  const getRatingColor = (rating: number) => {
    if (rating >= 4.8) return 'text-green-600';
    if (rating >= 4.5) return 'text-yellow-600';
    return 'text-orange-600';
  };

  const getLevelColor = (level: number) => {
    if (level >= 15) return 'text-purple-600';
    if (level >= 10) return 'text-blue-600';
    return 'text-green-600';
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
            text="🤝 Mentorship" 
            className="mb-6"
            color="#96ceb4"
          />
          <motion.p 
            className="text-xl text-gray-600 max-w-2xl mx-auto mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Trouvez un mentor expérimenté pour accélérer votre apprentissage et développer vos compétences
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
                👨‍🏫
              </motion.div>
              <div className="text-2xl font-bold text-blue-600 mb-1">{mentors.length}</div>
              <div className="text-sm text-gray-600">Mentors disponibles</div>
            </div>
          </SimpleCard3D>

          <SimpleCard3D color="#96ceb4">
            <div className="text-center p-4">
              <motion.div 
                className="text-3xl mb-2"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                🎓
              </motion.div>
              <div className="text-2xl font-bold text-green-600 mb-1">
                {mentors.reduce((sum, m) => sum + m.studentsCount, 0)}
              </div>
              <div className="text-sm text-gray-600">Étudiants formés</div>
            </div>
          </SimpleCard3D>

          <SimpleCard3D color="#feca57">
            <div className="text-center p-4">
              <motion.div 
                className="text-3xl mb-2"
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              >
                ⭐
              </motion.div>
              <div className="text-2xl font-bold text-yellow-600 mb-1">
                {(mentors.reduce((sum, m) => sum + m.rating, 0) / mentors.length).toFixed(1)}
              </div>
              <div className="text-sm text-gray-600">Note moyenne</div>
            </div>
          </SimpleCard3D>

          <SimpleCard3D color="#ff9ff3">
            <div className="text-center p-4">
              <motion.div 
                className="text-3xl mb-2"
                animate={{ rotate: [0, 15, -15, 0] }}
                transition={{ duration: 2.5, repeat: Infinity }}
              >
                💰
              </motion.div>
              <div className="text-2xl font-bold text-pink-600 mb-1">
                {Math.round(mentors.reduce((sum, m) => sum + m.pricePerHour, 0) / mentors.length)}€
              </div>
              <div className="text-sm text-gray-600">Prix moyen/h</div>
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
              placeholder="Rechercher un mentor..."
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:outline-none transition-colors"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Filtres */}
          <div className="flex flex-wrap justify-center gap-4">
            {specialties.map((specialty) => (
              <motion.button
                key={specialty}
                className={`px-4 py-2 rounded-xl font-semibold transition-all duration-300 ${
                  selectedSpecialty === specialty
                    ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg'
                    : 'text-gray-600 hover:bg-white hover:text-green-600'
                }`}
                whileHover={{ scale: 1.05, rotateY: 5 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedSpecialty(specialty)}
              >
                {specialty === 'all' ? '🏆 Tous' : specialty}
              </motion.button>
            ))}
            
            <motion.button
              className={`px-4 py-2 rounded-xl font-semibold transition-all duration-300 ${
                showOnlyAvailable
                  ? 'bg-gradient-to-r from-blue-500 to-cyan-600 text-white shadow-lg'
                  : 'text-gray-600 hover:bg-white hover:text-blue-600'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowOnlyAvailable(!showOnlyAvailable)}
            >
              {showOnlyAvailable ? '✅ Disponibles' : '👥 Tous'}
            </motion.button>
          </div>
        </motion.div>

        {/* Grille des mentors */}
        <motion.div
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          {filteredMentors.map((mentor, index) => (
            <motion.div
              key={mentor.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.05, rotateY: 5 }}
            >
              <SimpleCard3D color="#96ceb4">
                <div className="p-6">
                  {/* Header du mentor */}
                  <div className="text-center mb-6">
                    <div className="relative inline-block">
                      <img 
                        src={mentor.avatar_url || '/default-avatar.svg'} 
                        alt={mentor.name}
                        className="w-20 h-20 rounded-full border-4 border-white shadow-lg mx-auto mb-3"
                      />
                      {mentor.available && (
                        <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white"></div>
                      )}
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-1">
                      {mentor.name}
                    </h3>
                    <div className="flex items-center justify-center gap-2 text-sm text-gray-600 mb-2">
                      <span className={`font-semibold ${getLevelColor(mentor.level)}`}>
                        Niveau {mentor.level}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        ⭐ <span className={getRatingColor(mentor.rating)}>{mentor.rating}</span>
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {mentor.bio}
                    </p>
                  </div>

                  {/* Spécialités */}
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Spécialités :</h4>
                    <div className="flex flex-wrap gap-1">
                      {mentor.specialties.map((specialty, idx) => (
                        <span 
                          key={idx}
                          className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs"
                        >
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Informations */}
                  <div className="space-y-2 mb-4 text-sm text-gray-600">
                    <div className="flex justify-between">
                      <span>🎓 Étudiants formés</span>
                      <span className="font-semibold">{mentor.studentsCount}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>⏱️ Expérience</span>
                      <span className="font-semibold">{mentor.experience}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>🌍 Langues</span>
                      <span className="font-semibold">{mentor.languages.join(', ')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>💰 Prix/heure</span>
                      <span className="font-semibold text-green-600">{mentor.pricePerHour}€</span>
                    </div>
                  </div>

                  {/* Badges */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Badges :</h4>
                    <div className="flex flex-wrap gap-1">
                      {mentor.badges.map((badge, idx) => (
                        <span 
                          key={idx}
                          className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs"
                        >
                          🏆 {badge}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="space-y-2">
                    <motion.button
                      className="w-full py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-bold hover:from-green-600 hover:to-emerald-700 transition-all duration-300"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedMentor(mentor)}
                      disabled={!mentor.available}
                    >
                      {mentor.available ? '🤝 Demander un mentorat' : '⏸️ Indisponible'}
                    </motion.button>
                    
                    <motion.button
                      className="w-full py-2 bg-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-300 transition-all duration-300"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      👁️ Voir le profil
                    </motion.button>
                  </div>
                </div>
              </SimpleCard3D>
            </motion.div>
          ))}
        </motion.div>

        {/* Modal de demande de mentorat */}
        {selectedMentor && (
          <motion.div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMentor(null)}
          >
            <motion.div
              className="bg-white rounded-2xl p-8 max-w-md w-full"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center mb-6">
                <img 
                  src={selectedMentor.avatar_url || '/default-avatar.svg'} 
                  alt={selectedMentor.name}
                  className="w-16 h-16 rounded-full border-4 border-white shadow-lg mx-auto mb-3"
                />
                <h2 className="text-2xl font-bold text-gray-800 mb-2">
                  Demander un mentorat avec {selectedMentor.name}
                </h2>
                <p className="text-gray-600">
                  {selectedMentor.pricePerHour}€/heure • Note: {selectedMentor.rating}⭐
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Sujet du mentorat
                  </label>
                  <input 
                    type="text"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:outline-none transition-colors"
                    placeholder="Ex: Apprendre React Hooks"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea 
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:outline-none transition-colors h-24 resize-none"
                    placeholder="Décrivez vos objectifs et ce que vous souhaitez apprendre..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Durée souhaitée (heures)
                  </label>
                  <select className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:outline-none transition-colors">
                    <option value="1">1 heure</option>
                    <option value="2">2 heures</option>
                    <option value="3">3 heures</option>
                    <option value="4">4 heures</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-4 mt-6">
                <motion.button
                  className="flex-1 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-bold hover:from-green-600 hover:to-emerald-700 transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    alert(`Demande de mentorat envoyée à ${selectedMentor.name} ! 🤝`);
                    setSelectedMentor(null);
                  }}
                >
                  🚀 Envoyer la demande
                </motion.button>
                
                <motion.button
                  className="px-6 py-3 bg-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-300 transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedMentor(null)}
                >
                  Annuler
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
