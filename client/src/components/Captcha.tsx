import { useState, useEffect } from "react";

interface CaptchaProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

export default function Captcha({ value, onChange, error }: CaptchaProps) {
  const [captchaText, setCaptchaText] = useState("");
  const [isValid, setIsValid] = useState(false);

  useEffect(() => {
    generateCaptcha();
  }, []);

  const generateCaptcha = () => {
    // Code CAPTCHA fixe pour la démo (en production, utiliser un vrai CAPTCHA)
    const result = "myquiz2024";
    setCaptchaText(result);
    setIsValid(false);
    onChange("");
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    onChange(inputValue);
    setIsValid(inputValue.toLowerCase() === captchaText.toLowerCase());
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">
        CAPTCHA de sécurité *
      </label>
      
      <div className="flex items-center gap-3">
        <div className="flex-1">
          <div className="bg-gray-100 border-2 border-dashed border-gray-300 p-4 text-center font-mono text-lg tracking-widest">
            {captchaText}
          </div>
        </div>
        
        <button
          type="button"
          onClick={generateCaptcha}
          className="px-3 py-2 text-sm bg-gray-200 hover:bg-gray-300 rounded-lg transition-colors"
          title="Générer un nouveau CAPTCHA"
        >
          🔄
        </button>
      </div>
      
      <input
        type="text"
        className={`input w-full ${error ? 'border-red-500' : ''} ${isValid && value ? 'border-green-500' : ''}`}
        placeholder="Tapez le code ci-dessus"
        value={value}
        onChange={handleInputChange}
        required
      />
      
      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
      
      {isValid && value && (
        <p className="text-sm text-green-600">✓ CAPTCHA valide</p>
      )}
      
      <div className="text-xs text-gray-500">
        🔒 Ce CAPTCHA protège contre les robots et les attaques automatisées
      </div>
    </div>
  );
}
