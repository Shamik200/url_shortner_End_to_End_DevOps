const express = require('express');
const cors = require('cors');
const { Sequelize, DataTypes } = require('sequelize');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3002;

app.use(cors());
app.use(express.json());

// Health probe
app.get('/health', (req, res) => res.sendStatus(200));

// Setup database: prefer DATABASE_URL (Postgres) in production, fallback to sqlite for local dev
let sequelize;
if (process.env.DATABASE_URL) {
  sequelize = new Sequelize(process.env.DATABASE_URL, {
    dialect: 'postgres',
    protocol: 'postgres',
    logging: false,
    dialectOptions: {
      ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false
    }
  });
} else {
  const sqliteStorage = process.env.SQLITE_STORAGE || '/data/urls.sqlite';
  sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: sqliteStorage,
    logging: false
  });
}

// Define URL model
const URL = sequelize.define('URL', {
  originalUrl: {
    type: DataTypes.STRING,
    allowNull: false
  },
  shortCode: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  }
});


async function start() {
  await sequelize.sync();
  app.listen(port, () => {
    console.log(`Redirect service running on port ${port}`);
  });
}

start().catch(err => {
  console.error('Failed to start redirect service:', err);
  process.exit(1);
});

// Redirect to original URL
app.get('/:shortCode', async (req, res) => {
  try {
    const { shortCode } = req.params;
    const url = await URL.findOne({
      where: { shortCode }
    });

    if (!url) {
      return res.status(404).json({ error: 'URL not found' });
    }

    res.redirect(url.originalUrl);
  } catch (error) {
    console.error('Error redirecting:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

