// API simple con Express: maneja un array de destinos en memoria
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// CORS: permite que Angular (localhost:4200) llame a esta API
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }
  next();
});

// Colección en memoria (se reinicia al detener el servidor)
const destinos = [
  { id: 1, nombre: 'Mérida', url: 'https://es.wikipedia.org/wiki/Mérida_(Yucatán)', votes: 0 },
  { id: 2, nombre: 'Tulum', url: 'https://es.wikipedia.org/wiki/Tulum', votes: 0 }
];
let siguienteId = destinos.length + 1;

// GET: devuelve el array de destinos
app.get('/destinos', (req, res) => {
  res.json(destinos);
});

// POST: agrega un destino recibiendo JSON { nombre, url }
app.post('/destinos', (req, res) => {
  const { nombre, url } = req.body || {};

  if (typeof nombre !== 'string' || nombre.trim() === '' ||
      typeof url !== 'string' || url.trim() === '') {
    return res.status(400).json({ error: 'Se requieren los campos nombre y url' });
  }

  const destino = { id: siguienteId++, nombre: nombre.trim(), url: url.trim(), votes: 0 };
  destinos.push(destino);
  res.status(201).json(destino);
});

app.listen(PORT, () => {
  console.log('API escuchando en http://localhost:' + PORT);
});
