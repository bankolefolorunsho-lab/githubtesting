const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
app.use(express.json());
// Config from environment (ConfigMap)
const PORT = process.env.PORT || 3000;
const APP_NAME = process.env.APP_NAME || 'default-app';
const LOG_LEVEL = process.env.LOG_LEVEL || 'info';
// Secret from environment
const API_KEY = process.env.API_KEY || 'no-key-set';
const DB_PASSWORD = process.env.DB_PASSWORD || 'no-password';
// Persistent storage path
const DATA_DIR = process.env.DATA_DIR || '/data';
const MESSAGES_FILE = path.join(DATA_DIR, 'messages.json');
// Initialize messages file if not exists
function loadMessages() {
  try {
    if (fs.existsSync(MESSAGES_FILE)) {
      return JSON.parse(fs.readFileSync(MESSAGES_FILE, 'utf8'));
    }
  } catch (err) {
    console.error('Error loading messages:', err);
  }
  return [];
}
function saveMessages(messages) {
  fs.writeFileSync(MESSAGES_FILE, JSON.stringify(messages, null, 2));
}
// Routes
app.get('/', (req, res) => {
  res.json({
    app: APP_NAME,
    logLevel: LOG_LEVEL,
    timestamp: new Date(),
    message: 'Kubernetes v2 success!'
  });
});
app.get('/health', (req, res) => {
  res.status(200).send('OK');
});
app.get('/config', (req, res) => {
  res.json({
    appName: APP_NAME,
    logLevel: LOG_LEVEL,
    port: PORT
  });
});
// Protected route - requires API key
app.get('/secure', (req, res) => {
  const providedKey = req.headers['x-api-key'];
  if (providedKey !== API_KEY) {
    return res.status(401).json({ error: 'Invalid API key' });
  }
  res.json({
    message: 'Access granted to secure endpoint',
    secretConfigured: DB_PASSWORD !== 'no-password'
  });
});
// Persistent messages - demonstrates storage
app.get('/messages', (req, res) => {
  const messages = loadMessages();
  res.json({ count: messages.length, messages });
});
app.post('/messages', (req, res) => {
  const { text } = req.body;
  if (!text) {
    return res.status(400).json({ error: 'text field required' });
  }
  const messages = loadMessages();
  const newMessage = { id: Date.now(), text, createdAt: new Date() };
  messages.push(newMessage);
  saveMessages(messages);
  res.status(201).json(newMessage);
});
app.delete('/messages', (req, res) => {
  saveMessages([]);
  res.json({ message: 'All messages deleted' });
});
app.listen(PORT, () => {
  console.log(`[${LOG_LEVEL}] ${APP_NAME} running on port ${PORT}`);
});
