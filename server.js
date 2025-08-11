const express = require('express');
const fs = require('fs');
const app = express();
const PORT = 3001;

app.use(express.json());

// GET profile data
app.get('/api/profile', (req, res) => {
  const data = fs.readFileSync('database.json', 'utf8');
  res.json(JSON.parse(data));
});

// POST profile data
app.post('/api/profile', (req, res) => {
  fs.writeFileSync('database.json', JSON.stringify(req.body, null, 2));
  res.json({ message: 'Profile saved successfully!' });
});

// Home route
app.get('/', (req, res) => {
  res.send('Hello from the Career Hub Backend!');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
