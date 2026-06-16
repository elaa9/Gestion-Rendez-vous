const Patient = require('../models/Patient');

exports.getAllPatients = async (req, res) => {
    try {
        const patients = await Patient.find().sort({ createdAt: -1 });
        res.status(200).json(patients);
    } catch (err) {
        res.status(500).json({ message: 'Erreur serveur', error: err.message });
    }
};

exports.getPatientById = async (req, res) => {
    try {
        const patient = await Patient.findById(req.params.id);
        if (!patient) return res.status(404).json({ message: 'Patient non trouvé' });
        res.status(200).json(patient);
    } catch (err) {
        res.status(400).json({ message: 'ID invalide' });
    }
};

exports.createPatient = async (req, res) => {
    try {
        const newPatient = new Patient(req.body);
        await newPatient.save();
        res.status(201).json(newPatient);
    } catch (err) {
        res.status(400).json({ message: 'Erreur lors de la création', error: err.message });
    }
};

exports.updatePatient = async (req, res) => {
    try {
        const updated = await Patient.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!updated) return res.status(404).json({ message: 'Patient non trouvé' });
        res.status(200).json(updated);
    } catch (err) {
        res.status(400).json({ message: 'Erreur lors de la mise à jour', error: err.message });
    }
};

exports.deletePatient = async (req, res) => {
    try {
        const deleted = await Patient.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ message: 'Patient non trouvé' });
        res.status(200).json({ message: 'Patient supprimé avec succès' });
    } catch (err) {
        res.status(400).json({ message: 'Erreur lors de la suppression' });
    }
};
