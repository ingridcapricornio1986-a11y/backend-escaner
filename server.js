const express = require('express');
const jwt = require('jsonwebtoken');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const SECRET_KEY = "mi_clave_secreta";
const USER_DB = { username: "admin", password: "password123" };

app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  if (username === USER_DB.username && password === USER_DB.password) {
    const token = jwt.sign({ username }, SECRET_KEY, { expiresIn: '2h' });
    return res.json({ success: true, token });
  }
  return res.status(401).json({ success: false, message: "Datos incorrectos" });
});

app.post('/api/scan', (req, res) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ message: "Sin token" });

  jwt.verify(token, SECRET_KEY, (err, decoded) => {
    if (err) return res.status(403).json({ message: "Token inválido" });
    res.json({ success: true, message: "Código recibido", data: req.body.scannedData });
  });
});

app.listen(3000, () => console.log('Servidor encendido en http://localhost:3000'));
