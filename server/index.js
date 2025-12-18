const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/sandy', (req, res) => {
  res.send('Hello Sandy!');
});

app.get('/users/:userId', (req, res) => {
  res.send(`User profile for ID: ${req.params.userId}`);
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
