import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";

interface SocialAuthProps {
  mode: 'login' | 'register';
}

export default function SocialAuth({ mode }: SocialAuthProps) {
  const { loginWithGoogle, loginWithFacebook } = useAuth();
  const [loading, setLoading] = useState<'google' | 'facebook' | null>(null);

  const handleGoogleAuth = async () => {
    setLoading('google');
    try {
      // Simulation de l'authentification Google
      // En production, vous utiliseriez Google OAuth 2.0
      const mockGoogleUser = {
        id: 'google_' + Date.now(),
        name: 'Utilisateur Google',
        email: 'user@gmail.com',
        avatar_url: 'https://via.placeholder.com/150/4285F4/FFFFFF?text=G',
        provider: 'google'
      };
      
      await loginWithGoogle(mockGoogleUser);
    } catch (error) {
      console.error('Erreur Google Auth:', error);
      alert('Erreur lors de la connexion avec Google');
    } finally {
      setLoading(null);
    }
  };

  const handleFacebookAuth = async () => {
    setLoading('facebook');
    try {
      // Simulation de l'authentification Facebook
      // En production, vous utiliseriez Facebook SDK
      const mockFacebookUser = {
        id: 'facebook_' + Date.now(),
        name: 'Utilisateur Facebook',
        email: 'user@facebook.com',
        avatar_url: 'https://via.placeholder.com/150/1877F2/FFFFFF?text=F',
        provider: 'facebook'
      };
      
      await loginWithFacebook(mockFacebookUser);
    } catch (error) {
      console.error('Erreur Facebook Auth:', error);
      alert('Erreur lors de la connexion avec Facebook');
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="space-y-3">
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-300" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-2 bg-white text-gray-500">
            Ou continuer avec
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={handleGoogleAuth}
          disabled={loading !== null}
          className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading === 'google' ? (
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-gray-900"></div>
          ) : (
            <>
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              <span className="ml-2">Google</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleFacebookAuth}
          disabled={loading !== null}
          className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading === 'facebook' ? (
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-gray-900"></div>
          ) : (
            <>
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="#1877F2">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              <span className="ml-2">Facebook</span>
            </>
          )}
        </button>
      </div>

      <div className="text-xs text-gray-500 text-center">
        🔒 Vos données sont protégées et ne sont pas partagées
      </div>
    </div>
  );
}
