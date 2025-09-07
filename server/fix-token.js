const jwt = require('jsonwebtoken');

// Script pour générer un token valide pour un utilisateur existant
const JWT_SECRET = process.env.JWT_SECRET || 'change-me';

console.log('🔧 Script de génération de token valide');
console.log('🔐 JWT_SECRET utilisé:', JWT_SECRET);

// Générer un token pour l'utilisateur ID 2 (trani)
const userId = 2;
const userRole = 'user';

const token = jwt.sign({ sub: userId, role: userRole }, JWT_SECRET, { expiresIn: '7d' });

console.log('\n✅ Token généré pour l\'utilisateur ID 2:');
console.log(token);

console.log('\n📋 Instructions:');
console.log('1. Ouvrez la console du navigateur (F12)');
console.log('2. Exécutez cette commande:');
console.log(`localStorage.setItem('myquiz.token', '${token}');`);
console.log('3. Rechargez la page');
console.log('4. Essayez l\'upload d\'avatar');

// Vérifier que le token est valide
try {
  const decoded = jwt.verify(token, JWT_SECRET);
  console.log('\n✅ Token vérifié avec succès:', decoded);
} catch (error) {
  console.error('❌ Erreur de vérification:', error.message);
}
