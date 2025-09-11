import { motion } from "framer-motion";
import SimpleFloatingParticles from "../components/3D/SimpleFloatingParticles";
import SimpleFloatingObjects from "../components/3D/SimpleFloatingObjects";
import SimpleCard3D from "../components/3D/SimpleCard3D";
import SimpleHolographicText from "../components/3D/SimpleHolographicText";

export default function MentionsLegales() {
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
            text="📋 Mentions Légales" 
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
            Informations légales et réglementaires de la plateforme MyQuiz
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
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">1. Éditeur du site</h2>
              <div className="space-y-3 text-gray-700">
                <p><strong>Nom :</strong> MyQuiz Platform</p>
                <p><strong>Forme juridique :</strong> Projet éducatif</p>
                <p><strong>Adresse :</strong> France</p>
                <p><strong>Email :</strong> contact@myquiz.fr</p>
                <p><strong>Directeur de publication :</strong> Équipe MyQuiz</p>
              </div>
            </div>
          </SimpleCard3D>

          <SimpleCard3D color="#96ceb4" className="mb-6">
            <div className="p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">2. Hébergement</h2>
              <div className="space-y-3 text-gray-700">
                <p><strong>Hébergeur :</strong> Localhost (Développement)</p>
                <p><strong>Adresse :</strong> http://localhost:5173</p>
                <p><strong>Base de données :</strong> MySQL + MongoDB</p>
                <p><strong>Serveur :</strong> Node.js + Express</p>
              </div>
            </div>
          </SimpleCard3D>

          <SimpleCard3D color="#feca57" className="mb-6">
            <div className="p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">3. Propriété intellectuelle</h2>
              <div className="space-y-3 text-gray-700">
                <p>L'ensemble de ce site relève de la législation française et internationale sur le droit d'auteur et la propriété intellectuelle.</p>
                <p>Tous les droits de reproduction sont réservés, y compris pour les documents téléchargeables et les représentations iconographiques et photographiques.</p>
                <p>La reproduction de tout ou partie de ce site sur un support électronique quel qu'il soit est formellement interdite sauf autorisation expresse du directeur de la publication.</p>
                <p>La marque "MyQuiz" et le logo associé sont des marques déposées.</p>
              </div>
            </div>
          </SimpleCard3D>

          <SimpleCard3D color="#ff9ff3" className="mb-6">
            <div className="p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">4. Responsabilité</h2>
              <div className="space-y-3 text-gray-700">
                <p>Les informations contenues sur ce site sont aussi précises que possible et le site remis à jour à différentes périodes de l'année, mais peut toutefois contenir des inexactitudes ou des omissions.</p>
                <p>Si vous constatez une lacune, erreur ou ce qui parait être un dysfonctionnement, merci de bien vouloir le signaler par email, à l'adresse contact@myquiz.fr, en décrivant le problème de la manière la plus précise possible.</p>
                <p>Tout contenu téléchargé se fait aux risques et périls de l'utilisateur et sous sa seule responsabilité.</p>
              </div>
            </div>
          </SimpleCard3D>

          <SimpleCard3D color="#54a0ff" className="mb-6">
            <div className="p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">5. Liens hypertextes</h2>
              <div className="space-y-3 text-gray-700">
                <p>Des liens hypertextes peuvent être présents sur le site. L'utilisateur est informé qu'en cliquant sur ces liens, il sortira du site myquiz.fr.</p>
                <p>Ce dernier n'a pas de contrôle sur les pages web sur lesquelles aboutissent ces liens et ne saurait, en aucun cas, être responsable de leur contenu.</p>
              </div>
            </div>
          </SimpleCard3D>

          <SimpleCard3D color="#5f27cd" className="mb-6">
            <div className="p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">6. Droit applicable</h2>
              <div className="space-y-3 text-gray-700">
                <p>Le présent site et les modalités et conditions de son utilisation sont régis par le droit français, quel que soit le lieu d'utilisation.</p>
                <p>En cas de contestation éventuelle, et après l'échec de toute tentative de recherche d'une solution amiable, les tribunaux français seront seuls compétents pour connaître de ce litige.</p>
              </div>
            </div>
          </SimpleCard3D>

          <SimpleCard3D color="#ff6b6b" className="mb-6">
            <div className="p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">7. Contact</h2>
              <div className="space-y-3 text-gray-700">
                <p>Pour toute question concernant les présentes mentions légales, vous pouvez nous contacter :</p>
                <p><strong>Email :</strong> contact@myquiz.fr</p>
                <p><strong>Adresse :</strong> France</p>
                <p><strong>Dernière mise à jour :</strong> {new Date().toLocaleDateString('fr-FR')}</p>
              </div>
            </div>
          </SimpleCard3D>
        </motion.div>
      </div>
    </div>
  );
}
