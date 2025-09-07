const mongoose = require('mongoose');

const connectMongoDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/myquiz_contact';
    
    await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log('✅ MongoDB connecté pour les contacts');
    return mongoose.connection;
  } catch (error) {
    console.error('❌ Erreur connexion MongoDB:', error);
    throw error;
  }
};

module.exports = { connectMongoDB };
