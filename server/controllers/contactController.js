const Contact = require('../models/Contact');
const { validationResult } = require('express-validator');

// Soumettre un message de contact
exports.submitContact = async (req, res) => {
  try {
    console.log('📧 Nouveau message de contact reçu:', req.body);
    
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      console.log('❌ Erreurs de validation:', errors.array());
      return res.status(400).json({ error: errors.array()[0].msg });
    }

    const { name, email, subject, message, captcha } = req.body;

    // Vérification CAPTCHA
    if (captcha !== 'myquiz2024') {
      console.log('❌ CAPTCHA invalide:', captcha);
      return res.status(400).json({ error: 'CAPTCHA invalide' });
    }

    const newContact = new Contact({
      name,
      email,
      subject,
      message,
      ip_address: req.ip, // Capture l'adresse IP
      user_agent: req.headers['user-agent'] // Capture le user agent
    });

    await newContact.save();
    res.status(201).json({ message: 'Message envoyé avec succès', contact: newContact });
  } catch (error) {
    console.error('Erreur soumission contact:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// Récupérer tous les messages de contact (Admin seulement)
exports.getContacts = async (req, res) => {
  try {
    const { status, search, page = 1, limit = 10 } = req.query;
    const query = {};
    if (status) query.status = status;
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { subject: { $regex: search, $options: 'i' } }
      ];
    }

    const contacts = await Contact.find(query)
      .sort({ created_at: -1 })
      .skip((parseInt(page) - 1) * parseInt(limit))
      .limit(parseInt(limit));

    const total = await Contact.countDocuments(query);

    res.json({
      success: true,
      data: {
        contacts,
        pagination: {
          current: parseInt(page),
          total: Math.ceil(total / parseInt(limit)),
          count: total
        }
      }
    });
  } catch (error) {
    console.error('Erreur récupération contacts:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// Mettre à jour le statut d'un message de contact (Admin seulement)
exports.updateContactStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['new', 'read', 'replied'].includes(status)) {
      return res.status(400).json({ error: 'Statut invalide' });
    }

    const contact = await Contact.findByIdAndUpdate(id, { status, updated_at: Date.now() }, { new: true });

    if (!contact) {
      return res.status(404).json({ error: 'Message de contact non trouvé' });
    }

    res.json({ message: 'Statut du message mis à jour avec succès', contact });
  } catch (error) {
    console.error('Erreur mise à jour statut contact:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// Supprimer un message de contact (Admin seulement)
exports.deleteContact = async (req, res) => {
  try {
    const { id } = req.params;
    const contact = await Contact.findByIdAndDelete(id);

    if (!contact) {
      return res.status(404).json({ error: 'Message de contact non trouvé' });
    }

    res.json({ message: 'Message de contact supprimé avec succès' });
  } catch (error) {
    console.error('Erreur suppression contact:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};
