const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/portfolio', { useNewUrlParser: true, useUnifiedTopology: true });

// Example schema for contact form
const Message = mongoose.model('Message', {
  name: String,
  email: String,
  message: String,
});

// API endpoint to receive contact form data
app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body;
  try {
    await Message.create({ name, email, message });
    res.status(200).json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.listen(5000, () => console.log('Server running on http://localhost:5000'));