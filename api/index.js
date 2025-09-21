const { createServer } = require('http');
const express = require('express');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Serve static files
app.use(express.static(path.join(__dirname, '../dist/public')));

// API routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'DroneDefense API is running' });
});

// Fallback to index.html for client-side routing
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../dist/public/index.html'));
});

module.exports = app;

