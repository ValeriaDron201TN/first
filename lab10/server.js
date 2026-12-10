const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Дозволяємо віддавати статичні файли з папки lab10 (якщо є картинки чи додаткові файли)
app.use(express.static(__dirname));

// Головний маршрут (можна віддавати grid як базовий або сторінку вибору)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'DronLab10-grid.htm'));
});

// Окремі роути під кожну верстку
app.get('/grid', (req, res) => {
  res.sendFile(path.join(__dirname, 'DronLab10-grid.htm'));
});

app.get('/flex', (req, res) => {
  res.sendFile(path.join(__dirname, 'DronLab10-flex.htm'));
});

app.get('/float', (req, res) => {
  res.sendFile(path.join(__dirname, 'DronLab10-float.htm'));
});

app.listen(PORT, () => {
  console.log(`Сервер запущено: http://localhost:${PORT}`);
  console.log(`Grid:  http://localhost:${PORT}/grid`);
  console.log(`Flex:  http://localhost:${PORT}/flex`);
  console.log(`Float: http://localhost:${PORT}/float`);
});