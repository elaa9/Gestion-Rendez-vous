const mongoose = require('mongoose');

const PatientSchema = new mongoose.Schema({
    nom: { type: String, required: [true, 'Le nom est obligatoire'] },
    prenom: { type: String, required: [true, 'Le prénom est obligatoire'] },
    telephone: { type: String, required: [true, 'Le téléphone est obligatoire'] },
    email: { type: String, unique: true, required: [true, "L'email est obligatoire"] },
    dateNaissance: { type: Date, required: [true, 'La date de naissance est obligatoire'] },
    adresse: { type: String },
    photo: { type: String } // Stockage Base64
}, { timestamps: true });

module.exports = mongoose.model('Patient', PatientSchema);
