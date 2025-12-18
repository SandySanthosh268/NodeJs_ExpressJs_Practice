import express from 'express';

const app = express();

app.use(express.json());

const users = [
  { id: 1, name: 'Sandy', age: 22 },
  { id: 2, name: 'Ravi', age: 25 },
  { id: 3, name: 'Mani', age: 23 },
];

app.get('/users', (req, res) => {
  res.json(users);
});

app.get('/users/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  const user = users.find((u) => u.id === userId);

  if (!user) {
    return res.status(404).json({ message: 'User not found!' });
  }

  res.json(user);
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));
