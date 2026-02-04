require('dotenv').config();

const express = require('express');
const cors = require('cors');
const studentRoutes = require('./routes/students');
const authRoutes = require('./routes/auth');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/students', studentRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'API StudManager fonctionne !' });
});

app.use((err, req, res, next) => {
  console.error(err);
  const message = process.env.NODE_ENV === 'production'
    ? 'Erreur serveur'
    : err.message || 'Erreur serveur';
  res.status(500).json({ message });
});

app.listen(PORT, () => {
  console.log(`Running on http://localhost:${PORT}`);
});
