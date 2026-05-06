# Ejercicio 2: API mínima + /health

## Código

```javascript
const express = require('express');
const app = express();

const PORT = 3000;

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    message: 'API funcionando correctamente'
  });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
```

## Evidencias

### Terminal

(imagen aquí)

### Postman (/health)

(imagen aquí)
