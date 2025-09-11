const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const JWT_SECRET = process.env.JWT_SECRET || 'change-me';

// Fonction pour créer un token JWT
const makeToken = (user) => {
  return jwt.sign(
    { 
      sub: user._id, 
      name: user.name, 
      email: user.email, 
      role: user.role 
    },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
};

// ===== INSCRIPTION =====
exports.register = async (req, res) => {
  try {
    const { name, email, password, captcha } = req.body;

    // Vérification CAPTCHA
    if (captcha !== 'myquiz2024') {
      return res.status(400).json({ error: 'CAPTCHA invalide' });
    }

    // Vérifier si l'utilisateur existe déjà
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(400).json({ error: 'Un utilisateur avec cet email existe déjà' });
    }

    // Créer le nouvel utilisateur
    const user = new User({
      name,
      email: email.toLowerCase(),
      password,
      role: 'user'
    });

    await user.save();

    // Générer le token
    const token = makeToken(user);

    // Retourner l'utilisateur sans le mot de passe
    const userResponse = user.toObject();
    delete userResponse.password;

    res.status(201).json({
      success: true,
      user: userResponse,
      token
    });

  } catch (error) {
    console.error('Erreur inscription:', error);
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ error: errors[0] });
    }
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// ===== CONNEXION =====
exports.login = async (req, res) => {
  try {
    const { email, password, captcha } = req.body;

    // Vérification CAPTCHA
    if (captcha !== 'myquiz2024') {
      return res.status(400).json({ error: 'CAPTCHA invalide' });
    }

    // Trouver l'utilisateur
    const user = await User.findOne({ 
      email: email.toLowerCase(),
      is_active: true 
    });

    if (!user) {
      return res.status(401).json({ error: 'Identifiants invalides' });
    }

    // Vérifier le mot de passe
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Identifiants invalides' });
    }

    // Mettre à jour la dernière connexion
    user.last_login = new Date();
    await user.save();

    // Générer le token
    const token = makeToken(user);

    // Retourner l'utilisateur sans le mot de passe
    const userResponse = user.toObject();
    delete userResponse.password;

    res.json({
      success: true,
      user: userResponse,
      token
    });

  } catch (error) {
    console.error('Erreur connexion:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// ===== VÉRIFICATION DU TOKEN =====
exports.verifyToken = async (req, res) => {
  try {
    const user = req.user; // Déjà vérifié par le middleware authRequired
    
    res.json({
      success: true,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatar_url: user.avatar_url,
        xp: user.xp,
        level: user.level
      }
    });

  } catch (error) {
    console.error('Erreur vérification token:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// ===== MISE À JOUR DU PROFIL =====
exports.updateProfile = async (req, res) => {
  try {
    const { name, email } = req.body;
    const userId = req.user._id;

    // Vérifier si l'email n'est pas déjà utilisé par un autre utilisateur
    if (email && email !== req.user.email) {
      const existingUser = await User.findOne({ 
        email: email.toLowerCase(),
        _id: { $ne: userId }
      });
      if (existingUser) {
        return res.status(400).json({ error: 'Cet email est déjà utilisé' });
      }
    }

    const updateData = {};
    if (name) updateData.name = name;
    if (email) updateData.email = email.toLowerCase();

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      updateData,
      { new: true, runValidators: true }
    ).select('-password');

    res.json({
      success: true,
      user: updatedUser
    });

  } catch (error) {
    console.error('Erreur mise à jour profil:', error);
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ error: errors[0] });
    }
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// ===== CHANGEMENT DE MOT DE PASSE =====
exports.changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const userId = req.user._id;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: 'Utilisateur non trouvé' });
    }

    // Vérifier le mot de passe actuel
    const isCurrentPasswordValid = await user.comparePassword(currentPassword);
    if (!isCurrentPasswordValid) {
      return res.status(400).json({ error: 'Mot de passe actuel incorrect' });
    }

    // Mettre à jour le mot de passe
    user.password = newPassword;
    await user.save();

    res.json({
      success: true,
      message: 'Mot de passe modifié avec succès'
    });

  } catch (error) {
    console.error('Erreur changement mot de passe:', error);
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ error: errors[0] });
    }
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// ===== SUPPRESSION DE COMPTE =====
exports.deleteAccount = async (req, res) => {
  try {
    const userId = req.user._id;

    // Soft delete - désactiver le compte
    await User.findByIdAndUpdate(userId, { is_active: false });

    res.json({
      success: true,
      message: 'Compte supprimé avec succès'
    });

  } catch (error) {
    console.error('Erreur suppression compte:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// ===== UPLOAD D'AVATAR =====
exports.uploadAvatar = async (req, res) => {
  try {
    const userId = req.user._id;

    if (!req.file) {
      return res.status(400).json({ error: 'Aucun fichier fourni' });
    }

    // Mettre à jour l'URL de l'avatar dans la base de données
    const avatarUrl = `/uploads/avatars/${req.file.filename}`;
    await User.findByIdAndUpdate(userId, { avatar_url: avatarUrl });

    res.json({
      success: true,
      avatar_url: avatarUrl,
      message: 'Avatar mis à jour avec succès'
    });

  } catch (error) {
    console.error('Erreur upload avatar:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};
