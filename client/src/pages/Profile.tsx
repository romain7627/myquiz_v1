import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { changePassword, deleteMe, fetchBadges, fetchMe, fetchMyResults, updateMe, fetchAllBadges, fetchResultDetails } from "../lib/api";
import { useAuth } from "../contexts/AuthContext";
import AvatarUpload from "../components/AvatarUpload";
import BadgeDisplay from "../components/BadgeDisplay";
import ResultDetails from "../components/ResultDetails";
import type { Badge, ResultDetails as ResultDetailsType } from "../components/badge-types";
import SimpleFloatingParticles from "../components/3D/SimpleFloatingParticles";
import SimpleFloatingObjects from "../components/3D/SimpleFloatingObjects";
import SimpleCard3D from "../components/3D/SimpleCard3D";
import SimpleHolographicText from "../components/3D/SimpleHolographicText";
import SimpleMorphingShape from "../components/3D/SimpleMorphingShape";


export default function Profile() {
const { user, logout } = useAuth();
const [me, setMe] = useState(user);
const [results, setResults] = useState<any[]>([]);
const [tab, setTab] = useState<'infos' | 'historique' | 'securite' | 'danger' | 'recompenses'>('infos');
const [saving, setSaving] = useState(false);
const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '' });
const [pwdForm, setPwdForm] = useState({ currentPassword: '', newPassword: '' });
const [message, setMessage] = useState<string | null>(null);

const [badges, setBadges] = useState<Badge[]>([]);
const [selectedResult, setSelectedResult] = useState<ResultDetailsType | null>(null);
const [loadingResult, setLoadingResult] = useState(false);

useEffect(() => {
(async () => {
try {
const u = await fetchMe();
setMe(u);
setForm({ name: u.name, email: u.email });
const r = await fetchMyResults();
setResults(r);
const b = await fetchAllBadges();
setBadges(b);
} catch (e: any) {
setMessage(e?.message || 'Erreur de chargement');
}
})();
}, []);

async function onSaveProfile() {
setSaving(true); setMessage(null);
try {
await updateMe(form);
const u = await fetchMe();
setMe(u);
setMessage('Profil mis à jour');
} catch (e: any) {
setMessage(e?.message || 'Erreur');
} finally { setSaving(false); }
}

const handleAvatarUpdate = async (newAvatarUrl: string) => {
try {
// Mettre à jour immédiatement l'avatar avec l'URL (relative grâce au proxy Vite)
setMe(prev => prev ? { ...prev, avatar_url: newAvatarUrl } : null);
setMessage('Avatar mis à jour');

// Récupérer les données complètes du serveur pour s'assurer de la cohérence
const u = await fetchMe();
setMe(u);
} catch (e: any) {
setMessage(e?.message || 'Erreur de mise à jour de l\'avatar');
}
};

const handleResultClick = async (resultId: string) => {
setLoadingResult(true);
try {
const resultDetails = await fetchResultDetails(resultId);
setSelectedResult(resultDetails);
} catch (e: any) {
setMessage(e?.message || 'Erreur lors du chargement des détails');
} finally {
setLoadingResult(false);
}
};

async function onChangePassword() {
setSaving(true); setMessage(null);
try {
await changePassword(pwdForm.currentPassword, pwdForm.newPassword);
setPwdForm({ currentPassword: '', newPassword: '' });
setMessage('Mot de passe modifié');
} catch (e: any) {
setMessage(e?.message || 'Erreur');
} finally { setSaving(false); }
}

async function onDeleteAccount() {
if (!confirm('Supprimer définitivement votre compte ?')) return;
setSaving(true); setMessage(null);
try {
await deleteMe();
logout();
window.location.replace('/');
} catch (e: any) {
setMessage(e?.message || 'Erreur');
} finally { setSaving(false); }
}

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
        text="👤 Mon Profil" 
        className="mb-4 sm:mb-6 text-responsive-2xl"
        color="#5f27cd"
        size={2}
      />
      <motion.p 
        className="text-base sm:text-lg md:text-xl text-gray-600 max-w-xs sm:max-w-md md:max-w-2xl mx-auto mb-6 sm:mb-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
      >
        Gérez vos informations personnelles, votre progression et vos récompenses
      </motion.p>
      
      <motion.div 
        className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-6 flex-wrap"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.8 }}
      >
        <motion.div 
          className="flex items-center gap-3 bg-indigo-50 px-6 py-3 rounded-full shadow-lg"
          whileHover={{ scale: 1.05, rotateY: 5 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <motion.span 
            className="text-3xl"
            animate={{ rotate: [0, 15, -15, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 2 }}
          >
            🏆
          </motion.span>
          <span className="font-bold text-indigo-700 text-lg">Niveau {me?.level || 1}</span>
        </motion.div>
        
        <motion.div 
          className="flex items-center gap-3 bg-purple-50 px-6 py-3 rounded-full shadow-lg"
          whileHover={{ scale: 1.05, rotateY: 5 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <motion.span 
            className="text-3xl"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            ⚡
          </motion.span>
          <span className="font-bold text-purple-700 text-lg">{me?.xp || 0} XP</span>
        </motion.div>
        
        <motion.div 
          className="flex items-center gap-3 bg-pink-50 px-6 py-3 rounded-full shadow-lg"
          whileHover={{ scale: 1.05, rotateY: 5 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <motion.span 
            className="text-3xl"
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
          >
            🎯
          </motion.span>
          <span className="font-bold text-pink-700 text-lg">{results.length} Quizzes</span>
        </motion.div>
      </motion.div>
      
      {/* Formes morphantes décoratives */}
      <div className="absolute top-0 left-0 w-24 h-24 opacity-20">
        <SimpleMorphingShape 
          colors={["#5f27cd", "#ff9ff3", "#54a0ff"]}
          morphSpeed={0.4}
        />
      </div>
      <div className="absolute top-0 right-0 w-20 h-20 opacity-15">
        <SimpleMorphingShape 
          colors={["#4ecdc4", "#feca57", "#ff6b6b"]}
          morphSpeed={0.6}
        />
      </div>
    </motion.div>

    {/* Messages avec animations 3D */}
    {message && (
      <motion.div 
        className="max-w-4xl mx-auto mb-6"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <SimpleCard3D color="#96ceb4">
          <div className="text-center py-4">
            <motion.p 
              className="text-green-700 font-bold text-lg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              {message}
            </motion.p>
          </div>
        </SimpleCard3D>
      </motion.div>
    )}

    {/* Tabs modernes avec animations 3D */}
    <div className="max-w-6xl mx-auto">
      <motion.div 
        className="flex flex-wrap justify-center gap-3 mb-8"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        <motion.button 
          className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center gap-2 ${
            tab === 'infos' 
              ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg' 
              : 'text-gray-600 hover:bg-white hover:text-indigo-600'
          }`} 
          whileHover={{ scale: 1.05, rotateY: 5 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setTab('infos')}
        >
          <motion.span
            animate={{ rotate: tab === 'infos' ? [0, 10, -10, 0] : 0 }}
            transition={{ duration: 2, repeat: tab === 'infos' ? Infinity : 0 }}
          >
            👤
          </motion.span>
          <span>Infos</span>
        </motion.button>
        
        <motion.button 
          className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center gap-2 ${
            tab === 'historique' 
              ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg' 
              : 'text-gray-600 hover:bg-white hover:text-indigo-600'
          }`} 
          whileHover={{ scale: 1.05, rotateY: 5 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setTab('historique')}
        >
          <motion.span
            animate={{ scale: tab === 'historique' ? [1, 1.1, 1] : 1 }}
            transition={{ duration: 1.5, repeat: tab === 'historique' ? Infinity : 0 }}
          >
            📊
          </motion.span>
          <span>Historique</span>
        </motion.button>
        
        <motion.button 
          className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center gap-2 ${
            tab === 'securite' 
              ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg' 
              : 'text-gray-600 hover:bg-white hover:text-indigo-600'
          }`} 
          whileHover={{ scale: 1.05, rotateY: 5 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setTab('securite')}
        >
          <motion.span
            animate={{ scale: tab === 'securite' ? [1, 1.2, 1] : 1 }}
            transition={{ duration: 1.5, repeat: tab === 'securite' ? Infinity : 0 }}
          >
            🔒
          </motion.span>
          <span>Sécurité</span>
        </motion.button>
        
        <motion.button 
          className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center gap-2 ${
            tab === 'recompenses' 
              ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg' 
              : 'text-gray-600 hover:bg-white hover:text-indigo-600'
          }`} 
          whileHover={{ scale: 1.05, rotateY: 5 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setTab('recompenses')}
        >
          <motion.span
            animate={{ rotate: tab === 'recompenses' ? [0, 15, -15, 0] : 0 }}
            transition={{ duration: 2.5, repeat: tab === 'recompenses' ? Infinity : 0 }}
          >
            🏆
          </motion.span>
          <span>Récompenses</span>
        </motion.button>
        <motion.button 
          className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center gap-2 ${
            tab === 'danger' 
              ? 'bg-gradient-to-r from-red-500 to-pink-600 text-white shadow-lg' 
              : 'text-gray-600 hover:bg-white hover:text-red-600'
          }`} 
          whileHover={{ scale: 1.05, rotateY: 5 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setTab('danger')}
        >
          <motion.span
            animate={{ rotate: tab === 'danger' ? [0, 10, -10, 0] : 0 }}
            transition={{ duration: 2, repeat: tab === 'danger' ? Infinity : 0 }}
          >
            ⚠️
          </motion.span>
          <span>Danger</span>
        </motion.button>
      </motion.div>

    {tab === 'infos' && (
      <motion.div 
        className="max-w-2xl mx-auto"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.6 }}
      >
        <SimpleCard3D color="#5f27cd">
          <div className="p-8">
            <SimpleHolographicText 
              text="👤 Informations personnelles" 
              className="mb-6 text-center"
              color="#5f27cd"
            />
            
            <div className="text-center mb-8">
              <AvatarUpload 
                currentAvatar={me?.avatar_url || undefined} 
                onAvatarUpdate={handleAvatarUpdate}
              />
            </div>
            
            <div className="space-y-6">
              <div className="relative">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  👤 Pseudo
                </label>
                <input 
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:outline-none transition-colors" 
                  value={form.name} 
                  onChange={e => setForm({...form, name: e.target.value})} 
                  placeholder="Votre pseudo"
                />
              </div>
              
              <div className="relative">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  📧 Email
                </label>
                <input 
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:outline-none transition-colors" 
                  type="email" 
                  value={form.email} 
                  onChange={e => setForm({...form, email: e.target.value})} 
                  placeholder="votre@email.com"
                />
              </div>
              
              <button 
                className="w-full py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl font-semibold hover:from-indigo-600 hover:to-purple-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2" 
                disabled={saving} 
                onClick={onSaveProfile}
              >
                {saving ? (
                  <>
                    <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full"></div>
                    Enregistrement...
                  </>
                ) : (
                  <>
                    <span>💾</span>
                    Enregistrer les modifications
                  </>
                )}
              </button>
            </div>
          </div>
        </SimpleCard3D>
      </motion.div>
    )}

    {tab === 'historique' && (
      <div className="max-w-4xl mx-auto">
        <div className="card bg-gradient-to-br from-white to-purple-50 border-0 shadow-xl">
          <div className="p-8">
            <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">📊 Historique des quiz</h2>
            
{results.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">📝</div>
                <p className="text-xl text-gray-600 mb-2">Aucun quiz complété pour le moment</p>
                <p className="text-gray-500">Commencez par faire votre premier quiz !</p>
              </div>
            ) : (
              <div className="grid gap-4">
                {results.map((r) => (
                  <div 
                    key={r.id} 
                    className="bg-white border-2 border-gray-100 rounded-xl p-6 hover:border-indigo-300 hover:shadow-lg cursor-pointer transition-all duration-200 transform hover:scale-[1.02]" 
                    onClick={() => handleResultClick(r.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-800 mb-1">
                          {r.quizTitle || r.quizId}
                        </h3>
                        <p className="text-sm text-gray-500 mb-2">
                          Cliquez pour voir le détail des réponses
                        </p>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <span>📅</span>
                            {new Date(r.date).toLocaleDateString()}
                          </span>
                          <span className="flex items-center gap-1">
                            <span>⏱️</span>
                            {new Date(r.date).toLocaleTimeString()}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-indigo-600 mb-1">
                          {r.score}/{r.total}
                        </div>
                        <div className="text-sm text-gray-500">
                          {Math.round((r.score / r.total) * 100)}%
                        </div>
                        <div className="mt-2">
                          <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div 
                              className="h-2 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full transition-all duration-300"
                              style={{ width: `${(r.score / r.total) * 100}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
            
            {loadingResult && (
              <div className="text-center py-8">
                <div className="inline-flex items-center gap-3">
                  <div className="animate-spin w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full"></div>
                  <span className="text-indigo-600 font-medium">Chargement des détails...</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    )}

    {tab === 'securite' && (
      <div className="max-w-2xl mx-auto">
        <div className="card bg-gradient-to-br from-white to-green-50 border-0 shadow-xl">
          <div className="p-8">
            <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">🔒 Sécurité du compte</h2>
            
            <div className="space-y-6">
              <div className="relative">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  🔑 Mot de passe actuel
                </label>
                <input 
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:outline-none transition-colors" 
                  type="password" 
                  value={pwdForm.currentPassword} 
                  onChange={e => setPwdForm({...pwdForm, currentPassword: e.target.value})} 
                  placeholder="Votre mot de passe actuel"
                />
              </div>
              
              <div className="relative">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  🔐 Nouveau mot de passe
                </label>
                <input 
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:outline-none transition-colors" 
                  type="password" 
                  value={pwdForm.newPassword} 
                  onChange={e => setPwdForm({...pwdForm, newPassword: e.target.value})} 
                  placeholder="Votre nouveau mot de passe"
                />
              </div>
              
              <button 
                className="w-full py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-semibold hover:from-green-600 hover:to-emerald-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2" 
                disabled={saving} 
                onClick={onChangePassword}
              >
                {saving ? (
                  <>
                    <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full"></div>
                    Modification...
                  </>
                ) : (
                  <>
                    <span>🔒</span>
                    Changer le mot de passe
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    )}

    {tab === 'recompenses' && (
      <div className="max-w-6xl mx-auto">
        <div className="card bg-gradient-to-br from-white to-yellow-50 border-0 shadow-xl">
          <div className="p-8">
            <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">🏆 Mes récompenses</h2>
            
            {badges.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🏆</div>
                <p className="text-xl text-gray-600 mb-2">Chargement des badges...</p>
                <p className="text-gray-500">Vos récompenses apparaîtront bientôt !</p>
              </div>
            ) : (
              <div className="space-y-8">
                {/* Badges gagnés */}
                <div>
                  <h3 className="text-xl font-bold mb-6 text-green-700 flex items-center gap-2">
                    <span>✅</span>
                    <span>Badges gagnés ({badges.filter(b => b.is_earned).length})</span>
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
                    {badges.filter(badge => badge.is_earned).map((badge) => (
                      <div key={badge.id} className="transform hover:scale-105 transition-all duration-200">
                        <BadgeDisplay badge={badge} size="md" />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Badges en cours */}
                <div>
                  <h3 className="text-xl font-bold mb-6 text-blue-700 flex items-center gap-2">
                    <span>🎯</span>
                    <span>Badges en cours ({badges.filter(b => !b.is_earned && b.progress && b.progress > 0).length})</span>
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
                    {badges.filter(badge => !badge.is_earned && badge.progress && badge.progress > 0).map((badge) => (
                      <div key={badge.id} className="transform hover:scale-105 transition-all duration-200">
                        <BadgeDisplay badge={badge} size="md" showProgress={true} />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tous les badges */}
                <div>
                  <h3 className="text-xl font-bold mb-6 text-gray-700 flex items-center gap-2">
                    <span>📋</span>
                    <span>Tous les badges ({badges.length})</span>
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {badges.map((badge) => (
                      <div key={badge.id} className="transform hover:scale-105 transition-all duration-200">
                        <BadgeDisplay badge={badge} size="sm" showProgress={true} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    )}

    {tab === 'danger' && (
      <div className="max-w-2xl mx-auto">
        <div className="card bg-gradient-to-br from-white to-red-50 border-0 shadow-xl">
          <div className="p-8">
            <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">⚠️ Zone de danger</h2>
            
            <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6 mb-6">
              <div className="flex items-start gap-3">
                <div className="text-2xl">🚨</div>
                <div>
                  <h3 className="font-bold text-red-800 mb-2">Attention !</h3>
                  <p className="text-red-700 mb-2">
                    Supprimer votre compte effacera définitivement toutes vos données :
                  </p>
                  <ul className="text-red-600 text-sm space-y-1 ml-4">
                    <li>• Votre profil et vos informations personnelles</li>
                    <li>• Votre historique de quiz et vos scores</li>
                    <li>• Vos badges et récompenses</li>
                    <li>• Vos amis et connexions</li>
</ul>
                  <p className="text-red-800 font-semibold mt-3">
                    Cette action est irréversible !
                  </p>
                </div>
              </div>
            </div>
            
            <button 
              className="w-full py-4 bg-gradient-to-r from-red-500 to-pink-600 text-white rounded-xl font-semibold hover:from-red-600 hover:to-pink-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2" 
              disabled={saving} 
              onClick={onDeleteAccount}
            >
              {saving ? (
                <>
                  <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full"></div>
                  Suppression...
                </>
              ) : (
                <>
                  <span>🗑️</span>
                  Supprimer définitivement mon compte
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    )}
    </div>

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