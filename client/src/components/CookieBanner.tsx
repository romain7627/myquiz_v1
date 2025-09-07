import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function CookieBanner() {
  const [showBanner, setShowBanner] = useState(false);
  const [preferences, setPreferences] = useState({
    essential: true,
    performance: false,
    functionality: false
  });

  useEffect(() => {
    const cookieConsent = localStorage.getItem('cookieConsent');
    if (!cookieConsent) {
      setShowBanner(true);
    } else {
      const savedPreferences = JSON.parse(cookieConsent);
      setPreferences(savedPreferences);
    }
  }, []);

  const handleAcceptAll = () => {
    const newPreferences = {
      essential: true,
      performance: true,
      functionality: true
    };
    setPreferences(newPreferences);
    localStorage.setItem('cookieConsent', JSON.stringify(newPreferences));
    setShowBanner(false);
  };

  const handleRejectAll = () => {
    const newPreferences = {
      essential: true,
      performance: false,
      functionality: false
    };
    setPreferences(newPreferences);
    localStorage.setItem('cookieConsent', JSON.stringify(newPreferences));
    setShowBanner(false);
  };

  const handleSavePreferences = () => {
    localStorage.setItem('cookieConsent', JSON.stringify(preferences));
    setShowBanner(false);
  };

  const handlePreferenceChange = (type: keyof typeof preferences) => {
    if (type === 'essential') return; // Les cookies essentiels ne peuvent pas être désactivés
    setPreferences(prev => ({
      ...prev,
      [type]: !prev[type]
    }));
  };

  if (!showBanner) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-2xl"
      >
        <div className="container-app py-4 sm:py-6">
          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4">
            {/* Contenu */}
            <div className="flex-1">
              <h3 className="font-bold text-lg text-gray-800 mb-2">
                🍪 Nous utilisons des cookies
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                Nous utilisons des cookies pour améliorer votre expérience, analyser notre trafic et personnaliser le contenu. 
                Vous pouvez choisir quels cookies accepter.
              </p>
              
              {/* Préférences détaillées */}
              <div className="space-y-2 mb-4">
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={preferences.essential}
                    disabled
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-gray-700">
                    <strong>Cookies essentiels</strong> (obligatoires) - Connexion, sécurité
                  </span>
                </label>
                
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={preferences.performance}
                    onChange={() => handlePreferenceChange('performance')}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-gray-700">
                    <strong>Cookies de performance</strong> - Statistiques, amélioration
                  </span>
                </label>
                
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={preferences.functionality}
                    onChange={() => handlePreferenceChange('functionality')}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-gray-700">
                    <strong>Cookies de fonctionnalité</strong> - Préférences, personnalisation
                  </span>
                </label>
              </div>
            </div>

            {/* Boutons */}
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 w-full lg:w-auto">
              <motion.button
                onClick={handleRejectAll}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Refuser tout
              </motion.button>
              
              <motion.button
                onClick={handleSavePreferences}
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Enregistrer
              </motion.button>
              
              <motion.button
                onClick={handleAcceptAll}
                className="px-4 py-2 text-sm font-medium text-white bg-green-600 hover:bg-green-700 rounded-lg transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Accepter tout
              </motion.button>
            </div>
          </div>
          
          {/* Liens légaux */}
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="flex flex-wrap gap-4 text-xs text-gray-500">
              <a href="/mentions-legales" className="hover:text-gray-700 transition-colors">
                Mentions légales
              </a>
              <a href="/confidentialite" className="hover:text-gray-700 transition-colors">
                Confidentialité
              </a>
              <a href="/cookies" className="hover:text-gray-700 transition-colors">
                Politique des cookies
              </a>
              <a href="/cgu" className="hover:text-gray-700 transition-colors">
                CGU
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
