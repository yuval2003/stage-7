const express = require('express');
const app = express();
const port = 3000;

app.use(express.static('public'));
app.get('/about', (req, res) => {
  res.send('<h1>About</h1><p>This is a server I built myself with Node.js and Express.</p>');
});
app.get('/api/time', (req, res) => {
  res.json({
    time: new Date().toLocaleTimeString(),
    date: new Date().toLocaleDateString()
  });
});
app.get('/api/greeting', (req, res) => {
  const name = req.query.name || 'stranger';
  res.json({ greeting: `Hello, ${name}!` });
});
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
