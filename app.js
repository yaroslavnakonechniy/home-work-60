const express = require('express');
const userRoutes = require('./routes/userRoutes');
const articleRoutes = require('./routes/articleRoutes');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send('Get root route');
});

app.use('/users', userRoutes);
app.use('/articles', articleRoutes);

app.listen(PORT, () => {
  console.log(`Сервер запущено: http://localhost:${PORT}`);
});
