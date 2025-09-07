import { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { fetchFriends, fetchPendingFriends, addFriend, acceptFriend, searchUsers } from "../lib/api";
import { useNavigate } from "react-router-dom";

interface Friend {
  id: string;
  friendId: string;
  name: string;
  email: string;
  avatarUrl?: string;
  xp: number;
  level: number;
  date: string;
}

interface PendingFriend {
  id: string;
  friendId: string;
  name: string;
  email: string;
  avatarUrl?: string;
  date: string;
}

export default function Friends() {
  const { user } = useAuth();
  const [friends, setFriends] = useState<Friend[]>([]);
  const [pending, setPending] = useState<PendingFriend[]>([]);
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'friends' | 'pending' | 'search'>('friends');
  const navigate = useNavigate();

  useEffect(() => {
    loadFriendsData();
    loadPendingData();
  }, []);

  const loadFriendsData = async () => {
    try {
      const friendsData = await fetchFriends();
      setFriends(friendsData || []);
    } catch (e) {
      console.error('Error loading friends:', e);
    }
  };

  const loadPendingData = async () => {
    try {
      const pendingData = await fetchPendingFriends();
      setPending(pendingData || []);
    } catch (e) {
      console.error('Error loading pending:', e);
    } finally {
      setLoading(false);
    }
  };

  const searchUsersData = async (query: string) => {
    if (query.length < 2) {
      setSearchResults([]);
      return;
    }
    try {
      const usersData = await searchUsers(query);
      setSearchResults(usersData || []);
    } catch (e) {
      console.error('Error searching users:', e);
    }
  };

  const addFriendData = async (email: string) => {
    try {
      await addFriend(email);
      alert('Demande d\'ami envoyée !');
      setSearchQuery("");
      setSearchResults([]);
    } catch (e: any) {
      alert(e.message || 'Erreur lors de l\'ajout');
    }
  };

  const acceptFriendData = async (id: string) => {
    try {
      await acceptFriend(id);
      loadPendingData();
      loadFriendsData();
    } catch (e) {
      console.error('Error accepting friend:', e);
    }
  };

  if (loading) {
    return (
      <div className="container-app py-8">
        <p className="text-gray-600">Chargement...</p>
      </div>
    );
  }

  return (
    <div className="container-app py-6 px-4">
      {/* Header spectaculaire */}
      <div className="text-center mb-8 sm:mb-12">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
          👥 Mes Amis
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-xs sm:max-w-md md:max-w-2xl mx-auto">
          Connectez-vous avec d'autres développeurs et partagez vos progrès
        </p>
        <div className="mt-4 sm:mt-6 flex flex-wrap justify-center gap-2 sm:gap-4">
          <div className="flex items-center gap-2 bg-green-50 px-3 sm:px-4 py-2 rounded-full">
            <span className="text-lg sm:text-2xl">👥</span>
            <span className="font-semibold text-green-700 text-sm sm:text-base">{friends.length} Amis</span>
          </div>
          <div className="flex items-center gap-2 bg-orange-50 px-3 sm:px-4 py-2 rounded-full">
            <span className="text-lg sm:text-2xl">⏳</span>
            <span className="font-semibold text-orange-700 text-sm sm:text-base">{pending.length} En attente</span>
          </div>
          <div className="flex items-center gap-2 bg-blue-50 px-3 sm:px-4 py-2 rounded-full">
            <span className="text-lg sm:text-2xl">🔍</span>
            <span className="font-semibold text-blue-700 text-sm sm:text-base">Recherche active</span>
          </div>
        </div>
      </div>

      <div className="max-w-xs sm:max-w-2xl md:max-w-6xl mx-auto">
        {/* Tabs modernes */}
        <div className="flex gap-1 sm:gap-2 mb-6 sm:mb-8 bg-gray-100 p-1 sm:p-2 rounded-2xl">
          <button
            className={`flex-1 py-2 sm:py-3 px-3 sm:px-6 rounded-xl font-semibold transition-all duration-200 text-sm sm:text-base ${
              activeTab === 'friends' 
                ? 'bg-white text-blue-600 shadow-md' 
                : 'text-gray-600 hover:text-gray-800'
            }`}
            onClick={() => setActiveTab('friends')}
          >
            <div className="flex items-center justify-center gap-1 sm:gap-2">
              <span className="text-lg sm:text-xl">👥</span>
              <span className="hidden sm:inline">Amis ({friends.length})</span>
              <span className="sm:hidden">({friends.length})</span>
            </div>
          </button>
          <button
            className={`flex-1 py-2 sm:py-3 px-3 sm:px-6 rounded-xl font-semibold transition-all duration-200 text-sm sm:text-base ${
              activeTab === 'pending' 
                ? 'bg-white text-orange-600 shadow-md' 
                : 'text-gray-600 hover:text-gray-800'
            }`}
            onClick={() => setActiveTab('pending')}
          >
            <div className="flex items-center justify-center gap-2">
              <span className="text-xl">⏳</span>
              <span>En attente ({pending.length})</span>
            </div>
          </button>
          <button
            className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all duration-200 ${
              activeTab === 'search' 
                ? 'bg-white text-green-600 shadow-md' 
                : 'text-gray-600 hover:text-gray-800'
            }`}
            onClick={() => setActiveTab('search')}
          >
            <div className="flex items-center justify-center gap-2">
              <span className="text-xl">🔍</span>
              <span>Ajouter un ami</span>
            </div>
          </button>
        </div>

        {/* Search Tab */}
        {activeTab === 'search' && (
          <div className="card">
            <h2 className="text-xl font-semibold mb-4">Rechercher des utilisateurs</h2>
            <div className="flex gap-2 mb-4">
              <input
                className="input flex-1"
                placeholder="Nom ou email..."
                value={searchQuery}
                                 onChange={(e) => {
                   setSearchQuery(e.target.value);
                   searchUsersData(e.target.value);
                 }}
              />
            </div>
            
            {searchResults.length > 0 && (
              <div className="space-y-2">
                {searchResults.map((user) => (
                  <div key={user.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-brand-500 rounded-full flex items-center justify-center text-white font-bold">
                        {user.avatarUrl ? (
                          <img src={user.avatarUrl} alt={user.name} className="w-10 h-10 rounded-full" />
                        ) : (
                          user.name.charAt(0).toUpperCase()
                        )}
                      </div>
                      <div>
                        <div className="font-medium">{user.name}</div>
                        <div className="text-sm text-gray-600">{user.email}</div>
                        <div className="text-xs text-gray-500">Niveau {user.level} • {user.xp} XP</div>
                      </div>
                    </div>
                                         <button
                       className="btn btn-primary"
                       onClick={() => addFriendData(user.email)}
                     >
                       Ajouter
                     </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Pending Tab */}
        {activeTab === 'pending' && (
          <div className="card">
            <h2 className="text-xl font-semibold mb-4">Demandes en attente</h2>
            {pending.length === 0 ? (
              <p className="text-gray-600">Aucune demande en attente</p>
            ) : (
              <div className="space-y-3">
                {pending.map((friend) => (
                  <div key={friend.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-brand-500 rounded-full flex items-center justify-center text-white font-bold">
                        {friend.avatarUrl ? (
                          <img src={friend.avatarUrl} alt={friend.name} className="w-10 h-10 rounded-full" />
                        ) : (
                          friend.name.charAt(0).toUpperCase()
                        )}
                      </div>
                      <div>
                        <div className="font-medium">{friend.name}</div>
                        <div className="text-sm text-gray-600">{friend.email}</div>
                        <div className="text-xs text-gray-500">
                          {new Date(friend.date).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                                         <button
                       className="btn btn-primary"
                       onClick={() => acceptFriendData(friend.id)}
                     >
                       Accepter
                     </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Friends Tab */}
        {activeTab === 'friends' && (
          <div className="card">
            <h2 className="text-xl font-semibold mb-4">Mes amis</h2>
            {friends.length === 0 ? (
              <p className="text-gray-600">Vous n'avez pas encore d'amis. Ajoutez-en depuis l'onglet "Ajouter un ami" !</p>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {friends.map((friend) => (
                  <div key={friend.id} className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 bg-brand-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                        {friend.avatarUrl ? (
                          <img src={friend.avatarUrl} alt={friend.name} className="w-12 h-12 rounded-full" />
                        ) : (
                          friend.name.charAt(0).toUpperCase()
                        )}
                      </div>
                      <div>
                        <div className="font-medium text-lg">{friend.name}</div>
                        <div className="text-sm text-gray-600">{friend.email}</div>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Niveau:</span>
                        <span className="font-medium">{friend.level}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>XP:</span>
                        <span className="font-medium">{friend.xp}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-brand-500 h-2 rounded-full" 
                          style={{ width: `${(friend.xp % 100)}%` }}
                        ></div>
                      </div>
                      <div className="text-xs text-gray-500">
                        Ami depuis {new Date(friend.date).toLocaleDateString()}
                      </div>
                      <button
                        className="w-full mt-3 px-3 py-2 text-sm bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
                        onClick={() => navigate(`/friends/${friend.friendId}/profile`)}
                      >
                        👁️ Voir le profil détaillé
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
