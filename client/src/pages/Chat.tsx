import { useEffect, useRef, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { request } from "../lib/api";

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: string;
}

export default function Chat() {
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Message de bienvenue
    setMessages([{
      id: '1',
      text: 'Bonjour ! Je suis votre assistant pour les questions de programmation. Posez-moi des questions sur JavaScript, React, Node.js, SQL, etc.',
      isBot: true,
      timestamp: new Date().toISOString()
    }]);
  }, []);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    
    const userMessage: Message = {
      id: Date.now().toString(),
      text: input.trim(),
      isBot: false,
      timestamp: new Date().toISOString()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setLoading(true);
    
    try {
      const response = await request('chat/ask', {
        method: 'POST',
        body: { question: userMessage.text }
      });
      
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: response.response,
        isBot: true,
        timestamp: new Date().toISOString()
      };
      
      setMessages(prev => [...prev, botMessage]);
    } catch (e) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: 'Désolé, je n\'ai pas pu traiter votre question. Essayez de reformuler.',
        isBot: true,
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-app py-6 px-4">
      {/* Header spectaculaire */}
      <div className="text-center mb-6 sm:mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
          🤖 Assistant IA
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-xs sm:max-w-md md:max-w-2xl mx-auto">
          Votre assistant personnel pour toutes vos questions de programmation
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-2 sm:gap-4">
          <div className="flex items-center gap-2 bg-blue-50 px-3 sm:px-4 py-2 rounded-full">
            <span className="text-lg sm:text-xl">💬</span>
            <span className="font-semibold text-blue-700 text-sm sm:text-base">Chat en temps réel</span>
          </div>
          <div className="flex items-center gap-2 bg-green-50 px-3 sm:px-4 py-2 rounded-full">
            <span className="text-lg sm:text-xl">🧠</span>
            <span className="font-semibold text-green-700 text-sm sm:text-base">IA intelligente</span>
          </div>
          <div className="flex items-center gap-2 bg-purple-50 px-3 sm:px-4 py-2 rounded-full">
            <span className="text-lg sm:text-xl">⚡</span>
            <span className="font-semibold text-purple-700 text-sm sm:text-base">Réponses instantanées</span>
          </div>
        </div>
      </div>

      <div className="max-w-xs sm:max-w-2xl md:max-w-4xl mx-auto">
        <div className="card bg-gradient-to-br from-white to-blue-50 border-0 shadow-xl">
          {/* Header du chat */}
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-4 sm:p-6 rounded-t-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                  <span className="text-xl sm:text-2xl">🤖</span>
                </div>
                <div>
                  <h2 className="text-xl font-bold">Assistant Programmation</h2>
                  <p className="text-blue-100">En ligne • Prêt à vous aider</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm text-blue-100">Messages</div>
                <div className="text-2xl font-bold">{messages.length}</div>
              </div>
            </div>
          </div>
          
          {/* Zone de messages */}
          <div ref={listRef} className="h-96 overflow-auto p-6 space-y-4 bg-gray-50">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}>
                <div className={`max-w-lg px-6 py-4 rounded-2xl shadow-sm ${
                  message.isBot 
                    ? 'bg-white border border-gray-200' 
                    : 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                }`}>
                  <div className="flex items-start gap-3">
                    {message.isBot && (
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white text-sm">🤖</span>
                      </div>
                    )}
                    <div className="flex-1">
                      <div className={`text-sm leading-relaxed ${
                        message.isBot ? 'text-gray-800' : 'text-white'
                      }`}>
                        {message.text}
                      </div>
                      <div className={`text-xs mt-2 ${
                        message.isBot ? 'text-gray-500' : 'text-blue-100'
                      }`}>
                        {new Date(message.timestamp).toLocaleTimeString()}
                      </div>
                    </div>
                    {!message.isBot && (
                      <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white text-sm">👤</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
            
            {loading && (
              <div className="flex justify-start">
                <div className="bg-white border border-gray-200 px-6 py-4 rounded-2xl shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm">🤖</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                        <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                      </div>
                      <span className="text-sm text-gray-600">Assistant réfléchit...</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
          
          {/* Zone de saisie */}
          <div className="p-6 bg-white border-t border-gray-200">
            <div className="flex items-center gap-3">
              <div className="flex-1 relative">
                <input 
                  className="w-full px-4 py-3 pr-12 border-2 border-gray-200 rounded-full focus:border-blue-500 focus:outline-none transition-colors" 
                  placeholder="Posez votre question sur la programmation..." 
                  value={input} 
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                  disabled={loading}
                />
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <span className="text-gray-400 text-xl">💬</span>
                </div>
              </div>
              <button 
                className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full hover:from-blue-600 hover:to-purple-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2" 
                onClick={sendMessage} 
                disabled={!user || loading || !input.trim()}
              >
                <span>Envoyer</span>
                <span className="text-lg">🚀</span>
              </button>
            </div>
            
            {/* Suggestions */}
            <div className="mt-4">
              <div className="text-sm text-gray-500 mb-2">💡 Suggestions :</div>
              <div className="flex flex-wrap gap-2">
                {[
                  "Qu'est-ce que JavaScript ?",
                  "Comment fonctionne React ?",
                  "Explique-moi SQL",
                  "Différence entre let et const"
                ].map((suggestion, index) => (
                  <button
                    key={index}
                    className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs rounded-full transition-colors"
                    onClick={() => setInput(suggestion)}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
