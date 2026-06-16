const mongoose = require('mongoose');

const MedecinSchema = new mongoose.Schema({
    nom: { type: String, required: [true, 'Le nom est obligatoire'] },
    prenom: { type: String, required: [true, 'Le prénom est obligatoire'] },
    specialite: { type: String, required: [true, 'La spécialité est obligatoire'] },
    email: { type: String, unique: true, required: [true, "L'email est obligatoire"] },
    telephone: { type: String, required: [true, 'Le téléphone est obligatoire'] }
}, { timestamps: true });

module.exports = mongoose.model('Medecin', MedecinSchema);
