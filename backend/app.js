const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Import routes
const patientRoutes = require('./routes/patientRoutes');
const rendezvousRoutes = require('./routes/rendezvousRoutes');
const medecinRoutes = require('./routes/medecinRoutes');
const authRoutes = require('./routes/authRoutes');

dotenv.config();

// Connect to Database
connectDB();

const app = express();

// Middlewares
app.use(cors());
app.use(bodyParser.json());

// Routes
app.use('/api/patients', patientRoutes);
app.use('/api/rendezvous', rendezvousRoutes);
app.use('/api/medecins', medecinRoutes);
app.use('/api/auth', authRoutes);

// Base route
app.get('/', (req, res) => {
    res.send('API MedFlow is running...');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
});
