import { motion } from "framer-motion";
import SimpleFloatingParticles from "../components/3D/SimpleFloatingParticles";
import SimpleFloatingObjects from "../components/3D/SimpleFloatingObjects";
import SimpleCard3D from "../components/3D/SimpleCard3D";
import SimpleHolographicText from "../components/3D/SimpleHolographicText";

export default function Confidentialite() {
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
            text="🔒 Politique de Confidentialité" 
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
            Conformément au RGPD, découvrez comment nous protégeons vos données personnelles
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
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">1. Responsable du traitement</h2>
              <div className="space-y-3 text-gray-700">
                <p><strong>Responsable :</strong> MyQuiz Platform</p>
                <p><strong>Email :</strong> contact@myquiz.fr</p>
                <p><strong>Adresse :</strong> France</p>
                <p><strong>Délégué à la protection des données :</strong> contact@myquiz.fr</p>
              </div>
            </div>
          </SimpleCard3D>

          <SimpleCard3D color="#96ceb4" className="mb-6">
            <div className="p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">2. Données collectées</h2>
              <div className="space-y-3 text-gray-700">
                <h3 className="font-semibold text-lg">Données d'identification :</h3>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Nom et prénom</li>
                  <li>Adresse email</li>
                  <li>Mot de passe (chiffré)</li>
                  <li>Avatar (optionnel)</li>
                </ul>
                
                <h3 className="font-semibold text-lg mt-4">Données de navigation :</h3>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Adresse IP</li>
                  <li>Type de navigateur</li>
                  <li>Pages visitées</li>
                  <li>Durée de session</li>
                </ul>
                
                <h3 className="font-semibold text-lg mt-4">Données d'activité :</h3>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Résultats de quiz</li>
                  <li>Progression et niveau</li>
                  <li>Badges obtenus</li>
                  <li>Interactions avec la plateforme</li>
                </ul>
              </div>
            </div>
          </SimpleCard3D>

          <SimpleCard3D color="#feca57" className="mb-6">
            <div className="p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">3. Finalités du traitement</h2>
              <div className="space-y-3 text-gray-700">
                <h3 className="font-semibold text-lg">Finalités principales :</h3>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Fourniture du service de quiz et d'apprentissage</li>
                  <li>Gestion des comptes utilisateurs</li>
                  <li>Suivi de la progression et gamification</li>
                  <li>Communication avec les utilisateurs</li>
                </ul>
                
                <h3 className="font-semibold text-lg mt-4">Finalités secondaires :</h3>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Amélioration du service</li>
                  <li>Statistiques anonymisées</li>
                  <li>Support technique</li>
                  <li>Respect des obligations légales</li>
                </ul>
              </div>
            </div>
          </SimpleCard3D>

          <SimpleCard3D color="#ff9ff3" className="mb-6">
            <div className="p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">4. Base légale</h2>
              <div className="space-y-3 text-gray-700">
                <p><strong>Article 6.1.b du RGPD :</strong> Exécution d'un contrat (fourniture du service)</p>
                <p><strong>Article 6.1.a du RGPD :</strong> Consentement (cookies non essentiels)</p>
                <p><strong>Article 6.1.f du RGPD :</strong> Intérêt légitime (amélioration du service)</p>
                <p><strong>Article 6.1.c du RGPD :</strong> Obligation légale (conservation des données)</p>
              </div>
            </div>
          </SimpleCard3D>

          <SimpleCard3D color="#54a0ff" className="mb-6">
            <div className="p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">5. Durée de conservation</h2>
              <div className="space-y-3 text-gray-700">
                <p><strong>Données de compte :</strong> Jusqu'à suppression du compte + 1 an</p>
                <p><strong>Données d'activité :</strong> 3 ans après la dernière activité</p>
                <p><strong>Données de navigation :</strong> 13 mois maximum</p>
                <p><strong>Données de contact :</strong> 3 ans après le dernier contact</p>
                <p><strong>Données de facturation :</strong> 10 ans (obligation légale)</p>
              </div>
            </div>
          </SimpleCard3D>

          <SimpleCard3D color="#5f27cd" className="mb-6">
            <div className="p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">6. Vos droits</h2>
              <div className="space-y-3 text-gray-700">
                <h3 className="font-semibold text-lg">Droits d'accès et de rectification :</h3>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Accès à vos données personnelles</li>
                  <li>Rectification des données inexactes</li>
                  <li>Mise à jour de vos informations</li>
                </ul>
                
                <h3 className="font-semibold text-lg mt-4">Droits d'opposition et de suppression :</h3>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Opposition au traitement</li>
                  <li>Suppression de vos données</li>
                  <li>Limitation du traitement</li>
                </ul>
                
                <h3 className="font-semibold text-lg mt-4">Droits de portabilité :</h3>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Export de vos données</li>
                  <li>Transfert vers un autre service</li>
                </ul>
              </div>
            </div>
          </SimpleCard3D>

          <SimpleCard3D color="#ff6b6b" className="mb-6">
            <div className="p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">7. Sécurité des données</h2>
              <div className="space-y-3 text-gray-700">
                <p>Nous mettons en œuvre des mesures techniques et organisationnelles appropriées pour protéger vos données :</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Chiffrement des mots de passe (bcrypt)</li>
                  <li>Chiffrement des communications (HTTPS)</li>
                  <li>Accès restreint aux données</li>
                  <li>Sauvegardes sécurisées</li>
                  <li>Surveillance des accès</li>
                </ul>
              </div>
            </div>
          </SimpleCard3D>

          <SimpleCard3D color="#4ecdc4" className="mb-6">
            <div className="p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">8. Contact et réclamations</h2>
              <div className="space-y-3 text-gray-700">
                <p>Pour exercer vos droits ou pour toute question :</p>
                <p><strong>Email :</strong> contact@myquiz.fr</p>
                <p><strong>Délai de réponse :</strong> 1 mois maximum</p>
                <p><strong>Autorité de contrôle :</strong> CNIL (www.cnil.fr)</p>
                <p><strong>Dernière mise à jour :</strong> {new Date().toLocaleDateString('fr-FR')}</p>
              </div>
            </div>
          </SimpleCard3D>
        </motion.div>
      </div>
    </div>
  );
}
