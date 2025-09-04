require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const configurationRoutes = require('./routes/configurationRoutes');

const app = express();
app.use(cors({ origin: ['http://localhost:3000'], credentials: false }));
app.use(express.json());

app.use('/api', configurationRoutes);

const PORT = process.env.PORT || 8080;
const MONGODB_URI = process.env.MONGODB_URI;

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('✅ MongoDB connected');
    app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
  })
  .catch(err => {
    console.error('❌ Mongo connection error', err);
    process.exit(1);
  });
