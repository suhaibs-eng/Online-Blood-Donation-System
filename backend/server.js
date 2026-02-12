const express = require('express');
const cors = require('cors');
const bodyParser = require('express').json;
require('dotenv').config();

const { sequelize } = require('./models');
const authRoutes = require('./routes/auth');
const donorRoutes = require('./routes/donors');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(bodyParser());

app.use('/api/auth', authRoutes);
app.use('/api/donors', donorRoutes);

app.get('/', (req, res) => res.json({ message: 'Blood donation API' }));

(async () => {
  try {
    await sequelize.authenticate();
    console.log('DB connection OK');
    await sequelize.sync({ alter: true });
    console.log('DB synced');

    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (err) {
    console.error('Unable to start server', err);
  }
})();
