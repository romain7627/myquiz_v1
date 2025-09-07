import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { request } from "../lib/api";

interface FriendProfileData {
  user: {
    id: number;
    name: string;
    email: string;
    avatar_url: string;
    xp: number;
    level: number;
    provider: string;
    created_at: string;
  };
  stats: {
    total_quizzes: number;
    total_score: number;
    total_questions: number;
    average_score: number;
    last_quiz_date: string | null;
  };
  badges: {
    badge: string;
    color: string;
    icon: string;
  };
  recentResults: Array<{
    id: number;
    score: number;
    total_questions: number;
    quiz_title: string;
    difficulty: string;
    category: string;
    created_at: string;
  }>;
}

export default function FriendProfile() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [profile, setProfile] = useState<FriendProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (id) {
      loadFriendProfile();
    }
  }, [id]);

  const loadFriendProfile = async () => {
    try {
      const data = await request(`friends/${id}/profile`);
      setProfile(data);
    } catch (e: any) {
      setError(e.message || 'Erreur lors du chargement du profil');
    } finally {
      setLoading(false);
    }
  };

  const getDifficultyIcon = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return '🟢';
      case 'intermediate': return '🟠';
      case 'expert': return '🔴';
      default: return '⚪';
    }
  };

  const getBadgeColor = (color: string) => {
    switch (color) {
      case 'gold': return 'text-yellow-600 bg-yellow-100';
      case 'silver': return 'text-gray-600 bg-gray-100';
      case 'bronze': return 'text-orange-600 bg-orange-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  if (loading) {
    return (
      <div className="container-app py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-500 mx-auto"></div>
            <p className="mt-4 text-gray-600">Chargement du profil...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container-app py-8">
        <div className="max-w-4xl mx-auto">
          <div className="card text-center">
            <div className="text-6xl mb-4">😞</div>
            <h1 className="text-2xl font-bold text-red-600 mb-4">Erreur</h1>
            <p className="text-gray-600 mb-6">{error}</p>
            <button 
              className="btn btn-primary"
              onClick={() => navigate('/friends')}
            >
              Retour aux amis
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!profile) return null;

  return (
    <div className="container-app py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <button 
            onClick={() => navigate('/friends')}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            ← Retour
          </button>
          <h1 className="text-2xl font-bold">Profil d'ami</h1>
        </div>

        {/* Profil principal */}
        <div className="card mb-8">
          <div className="flex items-center gap-6">
                         <img
               src={profile.user.avatar_url || 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTUwIiBoZWlnaHQ9IjE1MCIgdmlld0JveD0iMCAwIDE1MCAxNTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxNTAiIGhlaWdodD0iMTUwIiBmaWxsPSIjNkI3MjgwIi8+Cjx0ZXh0IHg9Ijc1IiB5PSI4MCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjQwIiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+8J+RtDwvdGV4dD4KPC9zdmc+'}
               alt={profile.user.name}
               className="w-20 h-20 rounded-full object-cover border-4 border-gray-200"
               onError={(e) => {
                 (e.target as HTMLImageElement).src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTUwIiBoZWlnaHQ9IjE1MCIgdmlld0JveD0iMCAwIDE1MCAxNTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxNTAiIGhlaWdodD0iMTUwIiBmaWxsPSIjNkI3MjgwIi8+Cjx0ZXh0IHg9Ijc1IiB5PSI4MCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjQwIiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+8J+RtDwvdGV4dD4KPC9zdmc+';
               }}
             />
            <div className="flex-1">
              <h2 className="text-2xl font-bold">{profile.user.name}</h2>
              <div className="flex items-center gap-4 mt-2">
                <span className="text-sm text-gray-600">
                  Niveau {profile.user.level} • {profile.user.xp} XP
                </span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getBadgeColor(profile.badges.color)}`}>
                  {profile.badges.badge}
                </span>
              </div>
              <div className="text-sm text-gray-500 mt-1">
                Membre depuis {new Date(profile.user.created_at).toLocaleDateString('fr-FR')}
              </div>
            </div>
          </div>
        </div>

        {/* Statistiques */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="card text-center">
            <div className="text-2xl font-bold text-brand-500">{profile.stats.total_quizzes}</div>
            <div className="text-sm text-gray-600">Quizzes complétés</div>
          </div>
          <div className="card text-center">
            <div className="text-2xl font-bold text-brand-500">
              {profile.stats.average_score ? Math.round(profile.stats.average_score) : 0}%
            </div>
            <div className="text-sm text-gray-600">Score moyen</div>
          </div>
          <div className="card text-center">
            <div className="text-2xl font-bold text-brand-500">{profile.stats.total_score}</div>
            <div className="text-sm text-gray-600">Points totaux</div>
          </div>
          <div className="card text-center">
            <div className="text-2xl font-bold text-brand-500">
              {profile.stats.last_quiz_date ? 
                new Date(profile.stats.last_quiz_date).toLocaleDateString('fr-FR') : 
                'Jamais'
              }
            </div>
            <div className="text-sm text-gray-600">Dernier quiz</div>
          </div>
        </div>

        {/* Résultats récents */}
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">📊 Derniers résultats</h3>
          {profile.recentResults.length > 0 ? (
            <div className="space-y-3">
              {profile.recentResults.map((result) => (
                <div key={result.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="text-2xl">{getDifficultyIcon(result.difficulty)}</div>
                    <div>
                      <div className="font-medium">{result.quiz_title}</div>
                      <div className="text-sm text-gray-600">
                        {result.category} • {new Date(result.created_at).toLocaleDateString('fr-FR')}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-brand-500">
                      {result.score}/{result.total_questions}
                    </div>
                    <div className="text-sm text-gray-600">
                      {Math.round((result.score / result.total_questions) * 100)}%
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <div className="text-4xl mb-2">📝</div>
              <p>Aucun quiz complété pour le moment</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
