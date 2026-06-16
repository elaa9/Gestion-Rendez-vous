const Medecin = require('../models/Medecin');

exports.getAllMedecins = async (req, res) => {
    try {
        const medecins = await Medecin.find().sort({ nom: 1 });
        res.status(200).json(medecins);
    } catch (err) {
        res.status(500).json({ message: 'Erreur serveur', error: err.message });
    }
};

exports.getMedecinById = async (req, res) => {
    try {
        const medecin = await Medecin.findById(req.params.id);
        if (!medecin) return res.status(404).json({ message: 'Médecin non trouvé' });
        res.status(200).json(medecin);
    } catch (err) {
        res.status(400).json({ message: 'ID invalide' });
    }
};

exports.createMedecin = async (req, res) => {
    try {
        const newMedecin = new Medecin(req.body);
        await newMedecin.save();
        res.status(201).json(newMedecin);
    } catch (err) {
        res.status(400).json({ message: 'Erreur de création', error: err.message });
    }
};

exports.updateMedecin = async (req, res) => {
    try {
        const updated = await Medecin.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updated) return res.status(404).json({ message: 'Médecin non trouvé' });
        res.status(200).json(updated);
    } catch (err) {
        res.status(400).json({ message: 'Erreur de mise à jour' });
    }
};

exports.deleteMedecin = async (req, res) => {
    try {
        const deleted = await Medecin.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ message: 'Médecin non trouvé' });
        res.status(200).json({ message: 'Médecin supprimé' });
    } catch (err) {
        res.status(400).json({ message: 'Erreur de suppression' });
    }
};
