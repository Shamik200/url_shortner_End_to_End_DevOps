const express = require('express');
const cors = require('cors');
const { nanoid } = require('nanoid');
const { Sequelize, DataTypes } = require('sequelize');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Setup SQLite database
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './urls.sqlite',
  logging: false
});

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

// Initialize database
sequelize.sync();

// Create short URL
app.post('/api/shorten', async (req, res) => {
  try {
    const { url } = req.body;
    if (!url) {
      return res.status(400).json({ error: 'URL is required' });
    }

    const shortCode = nanoid(8);
    const newUrl = new URL({
      originalUrl: url,
      shortCode,
    });

    await newUrl.save();
    res.json({
      originalUrl: url,
      // point generated short URLs to the redirect service so clicks redirect properly
      shortUrl: `${process.env.BASE_URL || 'http://localhost:3002'}/${shortCode}`,
      shortCode,
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get all URLs
app.get('/api/urls', async (req, res) => {
  try {
    const urls = await URL.findAll({ order: [['createdAt', 'DESC']] });
    res.json(urls);
  } catch (error) {
    console.error('Error fetching URLs:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

app.listen(port, () => {
  console.log(`Shortener service running on port ${port}`);
});