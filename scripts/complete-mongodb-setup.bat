@echo off
echo 🚀 CONFIGURATION COMPLÈTE MONGODB POUR MYQUIZ
echo.

echo 📦 Installation des dépendances...
cd server
npm install

echo.
echo 🧪 Test de la connexion MongoDB...
node -e "
const { connectMongoDB } = require('./config/db_mongo');
const Contact = require('./models/Contact');

async function setupMongoDB() {
  try {
    console.log('🔗 Connexion à MongoDB...');
    await connectMongoDB();
    
    console.log('📝 Création d\\'un document de test...');
    const testContact = new Contact({
      name: 'Configuration Test',
      email: 'setup@myquiz.com',
      subject: 'Test de configuration',
      message: 'Ceci est un test de configuration MongoDB pour MyQuiz',
      status: 'new'
    });
    
    const savedContact = await testContact.save();
    console.log('✅ Document de test créé:', savedContact._id);
    
    console.log('📊 Vérification de la collection...');
    const count = await Contact.countDocuments();
    console.log('✅ Nombre de documents:', count);
    
    console.log('🗑️ Suppression du document de test...');
    await Contact.findByIdAndDelete(savedContact._id);
    console.log('✅ Document de test supprimé');
    
    console.log('');
    console.log('🎉 MONGODB CONFIGURÉ AVEC SUCCÈS !');
    console.log('');
    console.log('📋 INSTRUCTIONS MONGODB COMPASS :');
    console.log('   1. Ouvrez MongoDB Compass');
    console.log('   2. Connectez-vous à: mongodb://localhost:27017');
    console.log('   3. Créez la base de données: myquiz_contact');
    console.log('   4. Créez la collection: contacts');
    console.log('   5. La structure sera automatiquement créée lors du premier message');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur:', error.message);
    console.log('');
    console.log('🔧 SOLUTIONS :');
    console.log('   1. Installez MongoDB: https://www.mongodb.com/try/download/community');
    console.log('   2. Démarrez MongoDB: mongod');
    console.log('   3. Vérifiez que le port 27017 est libre');
    process.exit(1);
  }
}
setupMongoDB();
"

echo.
echo 🚀 Démarrage du serveur...
start "MyQuiz Server" cmd /k "cd server && npm start"

echo.
echo ⏳ Attente du démarrage...
timeout /t 5 /nobreak > nul

echo.
echo 🌐 Démarrage du client...
cd ..
cd client
npm run dev

echo.
echo 🎉 MYQUIZ DÉMARRÉ AVEC MONGODB !
echo.
echo 📋 TEST DU FORMULAIRE :
echo    1. Allez sur: http://localhost:5173/contact
echo    2. Remplissez le formulaire
echo    3. Soumettez le message
echo    4. Vérifiez dans MongoDB Compass que le document apparaît
echo.
echo 📊 MONITORING :
echo    - Logs du serveur dans la fenêtre "MyQuiz Server"
echo    - Base de données: myquiz_contact
echo    - Collection: contacts
echo.
pause
