import { useState, useRef } from "react";
import { request } from "../lib/api";

interface AvatarUploadProps {
  currentAvatar?: string;
  onAvatarUpdate: (newAvatarUrl: string) => void;
}

export default function AvatarUpload({ currentAvatar, onAvatarUpdate }: AvatarUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Vérifier le type de fichier
    if (!file.type.match(/^image\/(jpeg|jpg|png|gif|webp)$/)) {
      alert('Seuls les fichiers JPEG, PNG, GIF et WebP sont autorisés');
      return;
    }

    // Vérifier la taille (5MB max)
    if (file.size > 5 * 1024 * 1024) {
      alert('Le fichier ne doit pas dépasser 5MB');
      return;
    }

    // Créer un aperçu
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

    const handleUpload = async () => {
    const file = fileInputRef.current?.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('avatar', file);

      // Utiliser l'API existante avec fetch pour l'upload de fichiers
      const token = localStorage.getItem('myquiz.token');
      
      if (!token) {
        throw new Error('Vous devez être connecté pour uploader un avatar');
      }
      
      console.log('🔐 Token présent:', token ? 'Oui' : 'Non');
      console.log('🔐 Token (premiers caractères):', token.substring(0, 50) + '...');
      
      const response = await fetch('http://localhost:4000/api/upload/avatar-test', {
        method: 'POST',
        body: formData
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Erreur lors de l\'upload');
      }

      const data = await response.json();
      onAvatarUpdate(data.avatar_url);
      setPreview(null);
      
      // Réinitialiser l'input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }

      alert('Avatar mis à jour avec succès !');
    } catch (error) {
      console.error('Upload error:', error);
      alert('Erreur lors de l\'upload de l\'avatar');
    } finally {
      setUploading(false);
    }
  };

  const handleCancel = () => {
    setPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-4">
      <div className="text-center">
        <div className="relative inline-block">
                                <img
                        src={preview || currentAvatar || '/default-avatar.svg'}
                        alt="Avatar"
                        className="w-24 h-24 rounded-full object-cover border-4 border-gray-200"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTUwIiBoZWlnaHQ9IjE1MCIgdmlld0JveD0iMCAwIDE1MCAxNTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxNTAiIGhlaWdodD0iMTUwIiBmaWxsPSIjNkI3MjgwIi8+Cjx0ZXh0IHg9Ijc1IiB5PSI4MCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjQwIiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+8J+RtDwvdGV4dD4KPC9zdmc+';
                        }}
                      />
          {uploading && (
            <div className="absolute inset-0 bg-black bg-opacity-50 rounded-full flex items-center justify-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
            </div>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/jpg,image/png,image/gif,image/webp"
          onChange={handleFileSelect}
          className="hidden"
        />
        
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="w-full px-4 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          disabled={uploading}
        >
          📁 Choisir un fichier
        </button>

        {preview && (
          <div className="space-y-2">
            <div className="text-sm text-gray-600 text-center">
              Aperçu de votre nouvel avatar
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleUpload}
                disabled={uploading}
                className="flex-1 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors disabled:opacity-50"
              >
                {uploading ? '⏳ Upload...' : '✅ Confirmer'}
              </button>
              <button
                type="button"
                onClick={handleCancel}
                disabled={uploading}
                className="flex-1 px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg transition-colors disabled:opacity-50"
              >
                ❌ Annuler
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="text-xs text-gray-500 text-center">
        📏 Taille max: 5MB • Formats: JPEG, PNG, GIF, WebP
        <br />
        🖼️ L'image sera redimensionnée à 200x200px
      </div>
    </div>
  );
}
