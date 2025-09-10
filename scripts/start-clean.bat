@echo off
echo 🚀 DÉMARRAGE MYQUIZ (SANS ADMIN)
echo.

echo 📦 Installation des dépendances...
cd server
npm install
cd ..

cd client
npm install
cd ..

echo.
echo 🗄️ Vérification de la base de données...
cd server
node -e "
const { pool } = require('./config/db_mysql');
async function checkDB() {
  try {
    await pool.query('SELECT 1');
    console.log('✅ Base de données MySQL connectée');
    
    // Vérifier les tables essentielles
    const [tables] = await pool.query('SHOW TABLES');
    const tableNames = tables.map(t => Object.values(t)[0]);
    
    const requiredTables = ['users', 'quizzes', 'results', 'badges', 'friends'];
    const missingTables = requiredTables.filter(table => !tableNames.includes(table));
    
    if (missingTables.length > 0) {
      console.log('⚠️ Tables manquantes:', missingTables.join(', '));
      console.log('   Exécutez le script de création de base de données');
    } else {
      console.log('✅ Toutes les tables essentielles sont présentes');
    }
    
    process.exit(0);
  } catch (e) {
    console.error('❌ Erreur base de données:', e.message);
    process.exit(1);
  }
}
checkDB();
"

echo.
echo 🎯 Démarrage du serveur...
start "MyQuiz Server" cmd /k "cd server && npm start"

echo.
echo 🌐 Démarrage du client...
start "MyQuiz Client" cmd /k "cd client && npm run dev"

echo.
echo 🎉 MYQUIZ DÉMARRÉ !
echo.
echo 📋 ACCÈS :
echo    - Frontend: http://localhost:5173
echo    - Backend: http://localhost:4000
echo.
echo 📝 FONCTIONNALITÉS DISPONIBLES :
echo    - Quizzes et jeux de codage
echo    - Système d'amis et classements
echo    - Profils utilisateurs et objectifs
echo    - Assistant chatbot
echo    - Défis et achievements
echo    - Mentorat et projets
echo.
echo ❌ FONCTIONNALITÉS SUPPRIMÉES :
echo    - Interface admin
echo    - Backend MongoDB
echo    - Gestion administrative
echo.
pause
