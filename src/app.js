const express = require('express');
const app = express();

app.use(express.json());

const PORT = 3000;

// importar rutas
const userRoutes = require('./routes/userRoutes');

// usar rutas
app.use('/api', userRoutes);

// health
app.get('/health', (req, res) => {
  res.json({ status: "OK" });
});

// error 500
app.get('/error', (req, res) => {
  throw new Error("Error forzado");
});

// middleware error
app.use((err, req, res, next) => {
  res.status(500).json({
    success: false,
    message: "Error interno del servidor"
  });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});