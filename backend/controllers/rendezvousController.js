const RendezVous = require('../models/RendezVous');

exports.getAllRendezVous = async (req, res) => {
    try {
        let query = {};
        if (req.query.date) {
            query.date = new Date(req.query.date);
        }
        const rv = await RendezVous.find(query).populate('patient').populate('medecin').sort({ date: 1, heure: 1 });
        res.status(200).json(rv);
    } catch (err) {
        res.status(500).json({ message: 'Erreur serveur', error: err.message });
    }
};

exports.getRendezVousById = async (req, res) => {
    try {
        const rv = await RendezVous.findById(req.params.id).populate('patient').populate('medecin');
        if (!rv) return res.status(404).json({ message: 'Rendez-vous non trouvé' });
        res.status(200).json(rv);
    } catch (err) {
        res.status(400).json({ message: 'ID invalide' });
    }
};

exports.createRendezVous = async (req, res) => {
    try {
        const newRV = new RendezVous(req.body);
        await newRV.save();
        const populatedRV = await RendezVous.findById(newRV._id).populate('patient').populate('medecin');
        res.status(201).json(populatedRV);
    } catch (err) {
        res.status(400).json({ message: 'Erreur de création', error: err.message });
    }
};

exports.updateRendezVous = async (req, res) => {
    try {
        const updated = await RendezVous.findByIdAndUpdate(req.params.id, req.body, { new: true })
            .populate('patient').populate('medecin');
        if (!updated) return res.status(404).json({ message: 'Rendez-vous non trouvé' });
        res.status(200).json(updated);
    } catch (err) {
        res.status(400).json({ message: 'Erreur de mise à jour' });
    }
};

exports.deleteRendezVous = async (req, res) => {
    try {
        const deleted = await RendezVous.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ message: 'Rendez-vous non trouvé' });
        res.status(200).json({ message: 'Rendez-vous supprimé' });
    } catch (err) {
        res.status(400).json({ message: 'Erreur de suppression' });
    }
};
