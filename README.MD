# API RESTful - SENATI (Integrador Final)

## 📌 Descripción

API RESTful desarrollada con Node.js y Express que permite realizar operaciones CRUD sobre usuarios. Incluye validaciones, manejo de errores y dockerización.

---

## 🚀 Tecnologías

* Node.js
* Express
* Docker

---

## 📦 Instalación (modo local)

1. Clonar repositorio:
   git clone URL_DEL_REPO

2. Entrar a la carpeta:
   cd api-rest-senati

3. Instalar dependencias:
   npm install

4. Ejecutar:
   node src/app.js

---

## 🐳 Ejecución con Docker

1. Construir imagen:
   docker build -t api-senati .

2. Ejecutar contenedor:
   docker run -p 3000:3000 api-senati

---

## 🌐 Endpoints

| Método | Endpoint       | Descripción      |
| ------ | -------------- | ---------------- |
| GET    | /api/users     | Obtener usuarios |
| GET    | /api/users/:id | Obtener usuario  |
| POST   | /api/users     | Crear usuario    |
| PUT    | /api/users/:id | Actualizar       |
| DELETE | /api/users/:id | Eliminar         |
| GET    | /health        | Estado API       |

---

## 📥 Ejemplo JSON (POST)

Request:
{
"name": "Juan Perez",
"email": "[juan@gmail.com](mailto:juan@gmail.com)",
"age": 25
}

Response:
{
"success": true,
"data": {
"id": 1,
"name": "Juan Perez",
"email": "[juan@gmail.com](mailto:juan@gmail.com)",
"age": 25
}
}

---

## ⚠️ Manejo de errores

* 400 → Datos inválidos
* 404 → Recurso no encontrado
* 500 → Error interno

---

## 📸 Evidencias

* Capturas de Postman
* Ejecución Docker
* Prueba endpoint /health

---

## 👨‍💻 Autor

Tu nombre
