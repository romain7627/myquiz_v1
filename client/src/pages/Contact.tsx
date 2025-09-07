import { useState } from "react";
import { request } from "../lib/api";
import Captcha from "../components/Captcha";

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [captcha, setCaptcha] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.subject || !form.message || !captcha) {
      alert('Veuillez remplir tous les champs et le CAPTCHA');
      return;
    }

    setLoading(true);
    try {
      await request('contact', {
        method: 'POST',
        body: { ...form, captcha }
      });
      setSuccess(true);
      setForm({ name: '', email: '', subject: '', message: '' });
      setCaptcha("");
    } catch (e: any) {
      alert(e.message || 'Erreur lors de l\'envoi du message');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="container-app py-6 px-4">
        <div className="max-w-xs sm:max-w-md md:max-w-2xl mx-auto">
          <div className="card text-center">
            <div className="text-4xl sm:text-6xl mb-4">✅</div>
            <h1 className="text-xl sm:text-2xl font-bold text-green-600 mb-4">Message envoyé !</h1>
            <p className="text-sm sm:text-base text-gray-600 mb-6">
              Merci pour votre message. Nous vous répondrons dans les plus brefs délais.
            </p>
            <button 
              className="btn btn-primary text-sm sm:text-base"
              onClick={() => setSuccess(false)}
            >
              Envoyer un autre message
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-app py-6 px-4">
      {/* Header spectaculaire */}
      <div className="text-center mb-8 sm:mb-12">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
          📧 Nous Contacter
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-xs sm:max-w-md md:max-w-2xl mx-auto">
          Une question ? Un problème ? Nous sommes là pour vous aider !
        </p>
        <div className="mt-4 sm:mt-6 flex flex-wrap justify-center gap-2 sm:gap-4">
          <div className="flex items-center gap-2 bg-blue-50 px-3 sm:px-4 py-2 rounded-full">
            <span className="text-lg sm:text-xl">⚡</span>
            <span className="font-semibold text-blue-700 text-sm sm:text-base">Réponse rapide</span>
          </div>
          <div className="flex items-center gap-2 bg-green-50 px-3 sm:px-4 py-2 rounded-full">
            <span className="text-lg sm:text-xl">🛡️</span>
            <span className="font-semibold text-green-700 text-sm sm:text-base">Support 24/7</span>
          </div>
          <div className="flex items-center gap-2 bg-purple-50 px-3 sm:px-4 py-2 rounded-full">
            <span className="text-lg sm:text-xl">💬</span>
            <span className="font-semibold text-purple-700 text-sm sm:text-base">Chat en direct</span>
          </div>
        </div>
      </div>

      <div className="max-w-xs sm:max-w-2xl md:max-w-4xl mx-auto">
        <div className="grid gap-6 sm:gap-8 lg:grid-cols-3">
          {/* Formulaire de contact */}
          <div className="lg:col-span-2">
            <div className="card bg-gradient-to-br from-white to-blue-50 border-0 shadow-xl">
              <div className="p-4 sm:p-6 md:p-8">
                <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-gray-800">💬 Envoyez-nous un message</h2>
                
                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                  <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
                    <div className="relative">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        👤 Nom complet *
                      </label>
                      <input
                        type="text"
                        className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors text-sm sm:text-base"
                        value={form.name}
                        onChange={(e) => setForm(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="Votre nom complet"
                        required
                      />
                    </div>

                    <div className="relative">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        📧 Email *
                      </label>
                      <input
                        type="email"
                        className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors text-sm sm:text-base"
                        value={form.email}
                        onChange={(e) => setForm(prev => ({ ...prev, email: e.target.value }))}
                        placeholder="votre@email.com"
                        required
                      />
                    </div>
                  </div>

                  <div className="relative">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      📝 Sujet *
                    </label>
                    <input
                      type="text"
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors text-sm sm:text-base"
                      value={form.subject}
                      onChange={(e) => setForm(prev => ({ ...prev, subject: e.target.value }))}
                      placeholder="Sujet de votre message"
                      required
                    />
                  </div>

                  <div className="relative">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      💭 Message *
                    </label>
                    <textarea
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors resize-none text-sm sm:text-base"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm(prev => ({ ...prev, message: e.target.value }))}
                      placeholder="Décrivez votre question ou problème en détail..."
                      required
                    />
                  </div>

                  <div className="bg-gray-50 p-4 rounded-xl">
                    <Captcha value={captcha} onChange={setCaptcha} />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    disabled={loading || !captcha}
                  >
                    {loading ? (
                      <>
                        <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full"></div>
                        Envoi en cours...
                      </>
                    ) : (
                      <>
                        <span>🚀</span>
                        Envoyer le message
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Informations de contact */}
          <div className="space-y-6">
            <div className="card bg-gradient-to-br from-green-50 to-emerald-50 border-0">
              <div className="p-6">
                <h3 className="text-xl font-bold text-green-800 mb-4">📞 Autres moyens de nous joindre</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-lg">📧</span>
                    </div>
                    <div>
                      <div className="font-semibold text-green-800">Email</div>
                      <div className="text-green-600 text-sm">support@myquiz.com</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-lg">💬</span>
                    </div>
                    <div>
                      <div className="font-semibold text-blue-800">Chat en direct</div>
                      <div className="text-blue-600 text-sm">Assistant IA disponible</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-lg">📱</span>
                    </div>
                    <div>
                      <div className="font-semibold text-purple-800">Réseaux sociaux</div>
                      <div className="text-purple-600 text-sm">@myquiz</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="card bg-gradient-to-br from-orange-50 to-red-50 border-0">
              <div className="p-6">
                <h3 className="text-xl font-bold text-orange-800 mb-4">⏰ Temps de réponse</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-orange-700">Email</span>
                    <span className="font-semibold text-orange-800">24h</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-orange-700">Chat</span>
                    <span className="font-semibold text-orange-800">Instantané</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-orange-700">Urgences</span>
                    <span className="font-semibold text-orange-800">2h</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="card bg-gradient-to-br from-indigo-50 to-purple-50 border-0">
              <div className="p-6">
                <h3 className="text-xl font-bold text-indigo-800 mb-4">💡 FAQ rapide</h3>
                <div className="space-y-3 text-sm">
                  <div className="text-indigo-700">
                    <strong>Q:</strong> Comment réinitialiser mon mot de passe ?
                  </div>
                  <div className="text-indigo-600">
                    <strong>R:</strong> Utilisez le lien "Mot de passe oublié" sur la page de connexion.
                  </div>
                  <div className="text-indigo-700 mt-3">
                    <strong>Q:</strong> Mes badges ne s'affichent pas ?
                  </div>
                  <div className="text-indigo-600">
                    <strong>R:</strong> Rafraîchissez la page ou contactez le support.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
