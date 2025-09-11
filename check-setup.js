const fs = require('fs');
const path = require('path');

console.log('🔍 Vérification de la configuration MyQuiz...\n');

// Vérifier les fichiers essentiels
const essentialFiles = [
  'server/server.js',
  'client/package.json',
  'client/src/components/badge-types.ts',
  'client/src/components/BadgeDisplay.tsx',
  'client/src/components/ResultDetails.tsx',
  'client/src/pages/Profile.tsx'
];

let allFilesExist = true;

essentialFiles.forEach(file => {
  const fullPath = path.join(__dirname, file);
  if (fs.existsSync(fullPath)) {
    console.log(`✅ ${file}`);
  } else {
    console.log(`❌ ${file} - MANQUANT`);
    allFilesExist = false;
  }
});

console.log('\n📊 Vérification des types TypeScript...');

// Vérifier le contenu du fichier badge-types.ts
const typesPath = path.join(__dirname, 'client/src/components/badge-types.ts');
if (fs.existsSync(typesPath)) {
  const content = fs.readFileSync(typesPath, 'utf8');
  
  if (content.includes('export interface Badge')) {
    console.log('✅ Interface Badge exportée');
  } else {
    console.log('❌ Interface Badge manquante');
    allFilesExist = false;
  }
  
  if (content.includes('export interface ResultDetails')) {
    console.log('✅ Interface ResultDetails exportée');
  } else {
    console.log('❌ Interface ResultDetails manquante');
    allFilesExist = false;
  }
}

console.log('\n🏆 Vérification des scripts SQL...');

const sqlFiles = [
  'server/scripts/create-badges.sql',
  'server/scripts/enhance-results.sql'
];

sqlFiles.forEach(file => {
  const fullPath = path.join(__dirname, file);
  if (fs.existsSync(fullPath)) {
    console.log(`✅ ${file}`);
  } else {
    console.log(`❌ ${file} - MANQUANT`);
    allFilesExist = false;
  }
});

console.log('\n' + '='.repeat(50));

if (allFilesExist) {
  console.log('🎉 Configuration complète ! MyQuiz est prêt à être utilisé.');
  console.log('\n📋 Instructions de démarrage :');
  console.log('1. Double-cliquez sur start-all.bat pour démarrer tout');
  console.log('2. Ou utilisez start-server.bat puis start-client.bat');
  console.log('3. Connectez-vous avec test@gmail.com / test123');
  console.log('4. Allez sur votre profil pour voir les badges !');
} else {
  console.log('⚠️  Certains fichiers sont manquants. Vérifiez la configuration.');
}

console.log('\n🌐 URLs :');
console.log('- Client: http://localhost:5173');
console.log('- Serveur: http://localhost:4000');
