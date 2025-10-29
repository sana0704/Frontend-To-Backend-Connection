import express from 'express';
import cors from 'cors';
import users from './user.js';
const app = express();
app.use(cors());

app.get('/', (req, res) => {
  res.send("Express started");
});

app.get('/api/user', (req, res) => {
  res.json(users);
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
