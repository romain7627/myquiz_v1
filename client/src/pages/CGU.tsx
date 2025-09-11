import { motion } from "framer-motion";
import SimpleFloatingParticles from "../components/3D/SimpleFloatingParticles";
import SimpleFloatingObjects from "../components/3D/SimpleFloatingObjects";
import SimpleCard3D from "../components/3D/SimpleCard3D";
import SimpleHolographicText from "../components/3D/SimpleHolographicText";

export default function CGU() {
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
            text="📋 Conditions Générales d'Utilisation" 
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
            Règles et conditions d'utilisation de la plateforme MyQuiz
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
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">1. Objet et acceptation</h2>
              <div className="space-y-3 text-gray-700">
                <p>Les présentes conditions générales d'utilisation (CGU) régissent l'utilisation de la plateforme MyQuiz accessible à l'adresse http://localhost:5173.</p>
                <p>L'utilisation de la plateforme implique l'acceptation pleine et entière des présentes CGU.</p>
                <p>Si vous n'acceptez pas ces conditions, veuillez ne pas utiliser la plateforme.</p>
                <p>Nous nous réservons le droit de modifier ces CGU à tout moment. Les modifications prendront effet dès leur publication sur la plateforme.</p>
              </div>
            </div>
          </SimpleCard3D>

          <SimpleCard3D color="#96ceb4" className="mb-6">
            <div className="p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">2. Description du service</h2>
              <div className="space-y-3 text-gray-700">
                <p>MyQuiz est une plateforme d'apprentissage interactive proposant :</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Des quiz de programmation par niveau (Débutant, Intermédiaire, Expert)</li>
                  <li>Un système de gamification avec points d'expérience et niveaux</li>
                  <li>Un système de badges et récompenses</li>
                  <li>Un suivi de progression personnalisé</li>
                  <li>Un système d'amis et de classements</li>
                  <li>Des défis et challenges</li>
                  <li>Un système de contact et support</li>
                </ul>
                <p>Le service est gratuit et accessible 24h/24, 7j/7, sous réserve de maintenance.</p>
              </div>
            </div>
          </SimpleCard3D>

          <SimpleCard3D color="#feca57" className="mb-6">
            <div className="p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">3. Inscription et compte utilisateur</h2>
              <div className="space-y-3 text-gray-700">
                <h3 className="font-semibold text-lg">Création de compte :</h3>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>L'inscription est gratuite et facultative</li>
                  <li>Vous devez fournir des informations exactes et à jour</li>
                  <li>Vous êtes responsable de la confidentialité de votre mot de passe</li>
                  <li>Un seul compte par personne est autorisé</li>
                </ul>

                <h3 className="font-semibold text-lg mt-4">Obligations de l'utilisateur :</h3>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Maintenir la confidentialité de ses identifiants</li>
                  <li>Notifier immédiatement toute utilisation non autorisée</li>
                  <li>Respecter les règles de la plateforme</li>
                  <li>Ne pas partager son compte avec d'autres personnes</li>
                </ul>
              </div>
            </div>
          </SimpleCard3D>

          <SimpleCard3D color="#ff9ff3" className="mb-6">
            <div className="p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">4. Utilisation de la plateforme</h2>
              <div className="space-y-3 text-gray-700">
                <h3 className="font-semibold text-lg">Utilisation autorisée :</h3>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Apprentissage et formation personnelle</li>
                  <li>Participation aux quiz et défis</li>
                  <li>Interaction respectueuse avec la communauté</li>
                  <li>Utilisation conforme à l'objectif éducatif</li>
                </ul>

                <h3 className="font-semibold text-lg mt-4">Utilisation interdite :</h3>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Utilisation à des fins commerciales sans autorisation</li>
                  <li>Tentative de piratage ou de contournement des sécurités</li>
                  <li>Publication de contenu illégal ou inapproprié</li>
                  <li>Harcèlement ou comportement abusif</li>
                  <li>Utilisation de robots ou scripts automatisés</li>
                </ul>
              </div>
            </div>
          </SimpleCard3D>

          <SimpleCard3D color="#54a0ff" className="mb-6">
            <div className="p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">5. Propriété intellectuelle</h2>
              <div className="space-y-3 text-gray-700">
                <p>La plateforme MyQuiz et tous ses contenus (textes, images, vidéos, code, design) sont protégés par le droit d'auteur.</p>
                <p>Vous ne pouvez pas :</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Copier, modifier ou distribuer le contenu</li>
                  <li>Utiliser le contenu à des fins commerciales</li>
                  <li>Supprimer les mentions de propriété intellectuelle</li>
                  <li>Réaliser des travaux dérivés sans autorisation</li>
                </ul>
                <p>Vous conservez la propriété de vos contributions (réponses, commentaires) mais accordez une licence d'utilisation à MyQuiz.</p>
              </div>
            </div>
          </SimpleCard3D>

          <SimpleCard3D color="#5f27cd" className="mb-6">
            <div className="p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">6. Responsabilité et garanties</h2>
              <div className="space-y-3 text-gray-700">
                <h3 className="font-semibold text-lg">Limitation de responsabilité :</h3>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>MyQuiz est fourni "en l'état" sans garantie</li>
                  <li>Nous ne garantissons pas la disponibilité continue du service</li>
                  <li>Nous ne sommes pas responsables des dommages indirects</li>
                  <li>Notre responsabilité est limitée au montant des frais d'abonnement (0€)</li>
                </ul>

                <h3 className="font-semibold text-lg mt-4">Responsabilité de l'utilisateur :</h3>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Vous utilisez la plateforme à vos propres risques</li>
                  <li>Vous êtes responsable de vos actions et contributions</li>
                  <li>Vous devez respecter les lois applicables</li>
                  <li>Vous devez protéger vos données personnelles</li>
                </ul>
              </div>
            </div>
          </SimpleCard3D>

          <SimpleCard3D color="#ff6b6b" className="mb-6">
            <div className="p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">7. Suspension et résiliation</h2>
              <div className="space-y-3 text-gray-700">
                <h3 className="font-semibold text-lg">Suspension de compte :</h3>
                <p>Nous nous réservons le droit de suspendre ou supprimer votre compte en cas de :</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Violation des présentes CGU</li>
                  <li>Comportement inapproprié</li>
                  <li>Utilisation frauduleuse</li>
                  <li>Demande de l'utilisateur</li>
                </ul>

                <h3 className="font-semibold text-lg mt-4">Conséquences :</h3>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Perte d'accès à votre compte</li>
                  <li>Suppression de vos données personnelles</li>
                  <li>Perte de votre progression et badges</li>
                  <li>Impossibilité de récupération</li>
                </ul>
              </div>
            </div>
          </SimpleCard3D>

          <SimpleCard3D color="#4ecdc4" className="mb-6">
            <div className="p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">8. Droit applicable et juridiction</h2>
              <div className="space-y-3 text-gray-700">
                <p>Les présentes CGU sont régies par le droit français.</p>
                <p>En cas de litige, les parties s'efforceront de trouver une solution amiable.</p>
                <p>À défaut d'accord, les tribunaux français seront seuls compétents.</p>
                <p>La nullité d'une clause n'entraîne pas la nullité de l'ensemble des CGU.</p>
              </div>
            </div>
          </SimpleCard3D>

          <SimpleCard3D color="#96ceb4" className="mb-6">
            <div className="p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">9. Contact et modifications</h2>
              <div className="space-y-3 text-gray-700">
                <p>Pour toute question concernant ces CGU :</p>
                <p><strong>Email :</strong> contact@myquiz.fr</p>
                <p><strong>Délai de réponse :</strong> 48h maximum</p>
                <p><strong>Modifications :</strong> Nous nous réservons le droit de modifier ces CGU. Les modifications seront notifiées aux utilisateurs.</p>
                <p><strong>Dernière mise à jour :</strong> {new Date().toLocaleDateString('fr-FR')}</p>
              </div>
            </div>
          </SimpleCard3D>
        </motion.div>
      </div>
    </div>
  );
}
