import { motion } from "framer-motion";
import SimpleFloatingParticles from "../components/3D/SimpleFloatingParticles";
import SimpleFloatingObjects from "../components/3D/SimpleFloatingObjects";
import SimpleCard3D from "../components/3D/SimpleCard3D";
import SimpleHolographicText from "../components/3D/SimpleHolographicText";

export default function Cookies() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Backgrounds 3D */}
      <SimpleFloatingParticles />
      <SimpleFloatingObjects />
      
      <div className="relative z-10 container-app py-6 px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-center mb-8 sm:mb-12 relative px-4"
        >
          <SimpleHolographicText 
            text="🍪 Politique des Cookies" 
            className="mb-4 sm:mb-6 text-responsive-2xl"
            color="#4f46e5"
            size={2}
          />
          <motion.p 
            className="text-base sm:text-lg md:text-xl text-gray-600 max-w-xs sm:max-w-md md:max-w-2xl mx-auto mb-6 sm:mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Découvrez comment nous utilisons les cookies pour améliorer votre expérience
          </motion.p>
        </motion.div>

        {/* Contenu */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <SimpleCard3D color="#4ecdc4" className="mb-6">
            <div className="p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">1. Qu'est-ce qu'un cookie ?</h2>
              <div className="space-y-3 text-gray-700">
                <p>Un cookie est un petit fichier texte déposé sur votre ordinateur, tablette ou smartphone lorsque vous visitez un site web.</p>
                <p>Les cookies permettent au site de reconnaître votre appareil et de mémoriser des informations sur votre visite, comme vos préférences de langue et d'autres paramètres.</p>
                <p>Ils rendent votre prochaine visite plus facile et le site plus utile pour vous.</p>
              </div>
            </div>
          </SimpleCard3D>

          <SimpleCard3D color="#96ceb4" className="mb-6">
            <div className="p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">2. Types de cookies utilisés</h2>
              <div className="space-y-4 text-gray-700">
                <div>
                  <h3 className="font-semibold text-lg text-green-600">Cookies essentiels (obligatoires)</h3>
                  <ul className="list-disc list-inside space-y-2 ml-4 mt-2">
                    <li><strong>Cookies de session :</strong> Maintiennent votre connexion</li>
                    <li><strong>Cookies de sécurité :</strong> Protection contre les attaques</li>
                    <li><strong>Cookies de préférences :</strong> Langue et paramètres de base</li>
                  </ul>
                  <p className="text-sm text-gray-600 mt-2">Ces cookies sont nécessaires au fonctionnement du site et ne peuvent pas être désactivés.</p>
                </div>

                <div>
                  <h3 className="font-semibold text-lg text-blue-600">Cookies de performance (optionnels)</h3>
                  <ul className="list-disc list-inside space-y-2 ml-4 mt-2">
                    <li><strong>Cookies d'analytique :</strong> Mesure de l'audience</li>
                    <li><strong>Cookies de performance :</strong> Optimisation du site</li>
                    <li><strong>Cookies de statistiques :</strong> Compréhension de l'usage</li>
                  </ul>
                  <p className="text-sm text-gray-600 mt-2">Ces cookies nous aident à améliorer le site mais ne sont pas essentiels.</p>
                </div>

                <div>
                  <h3 className="font-semibold text-lg text-purple-600">Cookies de fonctionnalité (optionnels)</h3>
                  <ul className="list-disc list-inside space-y-2 ml-4 mt-2">
                    <li><strong>Cookies de préférences :</strong> Thème, taille de police</li>
                    <li><strong>Cookies de personnalisation :</strong> Contenu adapté</li>
                    <li><strong>Cookies de géolocalisation :</strong> Contenu localisé</li>
                  </ul>
                  <p className="text-sm text-gray-600 mt-2">Ces cookies améliorent votre expérience utilisateur.</p>
                </div>
              </div>
            </div>
          </SimpleCard3D>

          <SimpleCard3D color="#feca57" className="mb-6">
            <div className="p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">3. Cookies spécifiques à MyQuiz</h2>
              <div className="space-y-4 text-gray-700">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse border border-gray-300">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="border border-gray-300 px-4 py-2 text-left">Nom du cookie</th>
                        <th className="border border-gray-300 px-4 py-2 text-left">Finalité</th>
                        <th className="border border-gray-300 px-4 py-2 text-left">Durée</th>
                        <th className="border border-gray-300 px-4 py-2 text-left">Type</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border border-gray-300 px-4 py-2 font-mono">auth_token</td>
                        <td className="border border-gray-300 px-4 py-2">Authentification utilisateur</td>
                        <td className="border border-gray-300 px-4 py-2">24h</td>
                        <td className="border border-gray-300 px-4 py-2 text-green-600">Essentiel</td>
                      </tr>
                      <tr>
                        <td className="border border-gray-300 px-4 py-2 font-mono">user_preferences</td>
                        <td className="border border-gray-300 px-4 py-2">Préférences utilisateur</td>
                        <td className="border border-gray-300 px-4 py-2">30 jours</td>
                        <td className="border border-gray-300 px-4 py-2 text-blue-600">Fonctionnalité</td>
                      </tr>
                      <tr>
                        <td className="border border-gray-300 px-4 py-2 font-mono">quiz_progress</td>
                        <td className="border border-gray-300 px-4 py-2">Progression des quiz</td>
                        <td className="border border-gray-300 px-4 py-2">7 jours</td>
                        <td className="border border-gray-300 px-4 py-2 text-green-600">Essentiel</td>
                      </tr>
                      <tr>
                        <td className="border border-gray-300 px-4 py-2 font-mono">analytics_data</td>
                        <td className="border border-gray-300 px-4 py-2">Statistiques d'usage</td>
                        <td className="border border-gray-300 px-4 py-2">13 mois</td>
                        <td className="border border-gray-300 px-4 py-2 text-purple-600">Performance</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </SimpleCard3D>

          <SimpleCard3D color="#ff9ff3" className="mb-6">
            <div className="p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">4. Gestion de vos cookies</h2>
              <div className="space-y-4 text-gray-700">
                <h3 className="font-semibold text-lg">Paramètres du navigateur :</h3>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li><strong>Chrome :</strong> Paramètres &gt; Confidentialité et sécurité &gt; Cookies</li>
                  <li><strong>Firefox :</strong> Options &gt; Vie privée et sécurité &gt; Cookies</li>
                  <li><strong>Safari :</strong> Préférences &gt; Confidentialité &gt; Cookies</li>
                  <li><strong>Edge :</strong> Paramètres &gt; Cookies et autorisations de site</li>
                </ul>

                <h3 className="font-semibold text-lg mt-4">Bannière de cookies :</h3>
                <p>Lors de votre première visite, une bannière vous permet de :</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Accepter tous les cookies</li>
                  <li>Refuser les cookies non essentiels</li>
                  <li>Personnaliser vos préférences</li>
                  <li>Modifier vos choix à tout moment</li>
                </ul>
              </div>
            </div>
          </SimpleCard3D>

          <SimpleCard3D color="#54a0ff" className="mb-6">
            <div className="p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">5. Cookies tiers</h2>
              <div className="space-y-3 text-gray-700">
                <p>Nous n'utilisons actuellement aucun cookie tiers sur MyQuiz.</p>
                <p>Si nous devions intégrer des services tiers (Google Analytics, réseaux sociaux, etc.), nous vous en informerions et vous pourriez les gérer via nos paramètres de cookies.</p>
                <p>Les cookies tiers sont soumis aux politiques de confidentialité de leurs éditeurs respectifs.</p>
              </div>
            </div>
          </SimpleCard3D>

          <SimpleCard3D color="#5f27cd" className="mb-6">
            <div className="p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">6. Conséquences du refus</h2>
              <div className="space-y-3 text-gray-700">
                <h3 className="font-semibold text-lg">Si vous refusez les cookies essentiels :</h3>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Impossibilité de vous connecter</li>
                  <li>Perte de votre progression</li>
                  <li>Fonctionnalités limitées</li>
                </ul>

                <h3 className="font-semibold text-lg mt-4">Si vous refusez les cookies optionnels :</h3>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Expérience moins personnalisée</li>
                  <li>Pas de statistiques d'usage</li>
                  <li>Fonctionnalités avancées limitées</li>
                </ul>
              </div>
            </div>
          </SimpleCard3D>

          <SimpleCard3D color="#ff6b6b" className="mb-6">
            <div className="p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">7. Contact et modifications</h2>
              <div className="space-y-3 text-gray-700">
                <p>Pour toute question concernant notre utilisation des cookies :</p>
                <p><strong>Email :</strong> contact@myquiz.fr</p>
                <p><strong>Délai de réponse :</strong> 48h maximum</p>
                <p><strong>Modifications :</strong> Cette politique peut être mise à jour. Nous vous informerons de tout changement significatif.</p>
                <p><strong>Dernière mise à jour :</strong> {new Date().toLocaleDateString('fr-FR')}</p>
              </div>
            </div>
          </SimpleCard3D>
        </motion.div>
      </div>
    </div>
  );
}
