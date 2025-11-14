/* client.js */
const express = require('express');
const fetch = require('node-fetch'); // nếu Node >=18, có thể dùng global fetch

const PORT = parseInt(process.env.PORT || '8081');
const TARGET_URL = 'http://localhost:8080/rolldice';

const app = express();

// Route test gọi server /rolldice
app.get('/call-dice', async (req, res) => {
  try {
    const response = await fetch(TARGET_URL);
    const value = await response.text();
    res.send(`Dice value from server: ${value}`);
  } catch (err) {
    res.status(500).send(`Error calling server: ${err.message}`);
  }
});

app.listen(PORT, () => {
  console.log(`Client server listening on http://localhost:${PORT}`);
});
