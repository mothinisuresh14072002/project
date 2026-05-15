import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors()); // Allow frontend to connect
app.use(express.json()); // Support JSON-encoded bodies

// Basic Route (The "Hello World")
app.get('/', (req, res) => {
  res.json({ message: 'VisionOps API is running smoothly 🚀', status: 'healthy' });
});

// A dummy route for future alerts
app.get('/api/alerts', (req, res) => {
  const dummyAlerts = [
    { id: 1, type: 'Motion', location: 'Front Gate', time: '2 mins ago', severity: 'warning' },
    { id: 2, type: 'System', location: 'Main Controller', time: '1 hour ago', severity: 'info' }
  ];
  res.json(dummyAlerts);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
