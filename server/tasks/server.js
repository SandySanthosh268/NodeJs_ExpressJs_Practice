const express = require('express');
const app = express();

app.use(express.json());

let users = [
  { id: '1', name: 'Arun', age: 23, city: 'Chennai' },
  { id: '2', name: 'Kavin', age: 21, city: 'Coimbatore' },
  { id: '3', name: 'Raghu', age: 24, city: 'Erode' },
  { id: '4', name: 'Vikram', age: 25, city: 'Madurai' },
];

app.post('/users', (req, res) => {
  const { id, name, age, city } = req.body;

  if (!id || !name || !age || !city) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  users.push({ id, name, age, city });

  return res.json({
    message: 'User added successfully',
    user: { id, name, age, city },
  });
});

app.get('/users/filter', (req, res) => {
  const { city } = req.query;

  if (!city) return res.status(400).json({ error: 'City is required' });

  const result = users.filter((u) => u.city.toLowerCase() === city.toLowerCase());

  return res.json(result);
});

app.get('/users/:id', (req, res) => {
  const { id } = req.params;

  const user = users.find((u) => u.id === id);

  if (!user) return res.status(404).json({ error: 'User not found' });

  return res.json(user);
});

app.patch('/users/:id/update-city', (req, res) => {
  const { id } = req.params;
  const { city } = req.body;

  if (!city) return res.status(400).json({ error: 'City field required' });

  const user = users.find((u) => u.id === id);
  if (!user) return res.status(404).json({ error: 'User not found' });

  user.city = city;

  return res.json({
    message: 'City updated successfully',
    updatedUser: user,
  });
});

app.put('/users/:id', (req, res) => {
  const { id } = req.params;
  const { name, age, city } = req.body;

  if (!id || !name || !age || !city) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  const index = users.findIndex((u) => u.id === id);
  if (index === -1) return res.status(404).json({ error: 'User not found' });

  users[index] = { id, name, age, city };

  return res.json({
    message: 'User replaced successfully',
    user: users[index],
  });
});

app.delete('/users/delete-by-age', (req, res) => {
  const { below } = req.query;

  const limit = Number(below);
  if (!limit) return res.status(400).json({ error: "Query 'below' required" });

  const beforeCount = users.length;

  users = users.filter((u) => u.age >= limit);

  const deleted = beforeCount - users.length;

  return res.json({
    message: `${deleted} users deleted`,
    deletedCount: deleted,
  });
});

app.post('/users/bulk', (req, res) => {
  const newUsers = req.body;

  if (!Array.isArray(newUsers)) {
    return res.status(400).json({ error: 'Body must be an array' });
  }

  for (const user of newUsers) {
    if (!user.id || !user.name || !user.age || !user.city) {
      return res.status(400).json({ error: 'Each user must have all fields' });
    }
  }

  users.push(...newUsers);

  return res.json({
    message: 'Bulk insert successful',
    added: newUsers.length,
  });
});

app.get('/users/age', (req, res) => {
  const { min, max } = req.query;

  const minAge = Number(min);
  const maxAge = Number(max);

  if (!minAge || !maxAge) {
    return res.status(400).json({ error: 'min and max query required' });
  }

  const result = users.filter((u) => u.age >= minAge && u.age <= maxAge);

  return res.json({
    count: result.length,
    users: result,
  });
});

app.listen(3000, () => console.log('Server running on port 3000'));
