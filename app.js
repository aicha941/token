// Importer Express
const express = require('express');

// Importer Mongoose pour MongoDB
const mongoose = require('mongoose');

// Charger les variables d'environnement
require('dotenv').config();

// Importer les routes d'authentification
const authRoutes = require('./routes/authRoutes');

// Créer l'application Express
const app = express();

// Middleware pour lire le JSON envoyé par Postman
app.use(express.json());

// Connexion à MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connecté "))
  .catch(err => console.log(err));

// Utiliser les routes /api
app.use('/api', authRoutes);

// Lancer le serveur
app.listen(process.env.PORT, () => {
  console.log(`🚀 Serveur démarré sur le port ${process.env.PORT}`);
});



// Token = badge

// Tu te connectes → on te donne un badge

// Pour entrer → le garde (middleware) vérifie le badge



// npm init -y
// npm install express mongoose jsonwebtoken bcryptjs dotenv
// npm install --save-dev nodemon