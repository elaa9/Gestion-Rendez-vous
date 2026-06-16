const mongoose = require('mongoose');

const RendezVousSchema = new mongoose.Schema({
    patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: [true, 'Le patient est obligatoire'] },
    medecin: { type: mongoose.Schema.Types.ObjectId, ref: 'Medecin', required: [true, 'Le médecin est obligatoire'] },
    date: { type: Date, required: [true, 'La date du rendez-vous est obligatoire'] },
    heure: { type: String, required: [true, "L'heure du rendez-vous est obligatoire"] },
    motif: { type: String, required: [true, 'Le motif est obligatoire'] },
    statut: { type: String, enum: ['Confirmé', 'En attente', 'Annulé'], default: 'En attente' }
}, { timestamps: true });

module.exports = mongoose.model('RendezVous', RendezVousSchema);
