# Ejercicio 1: Diseño de API RESTful

## Entidad

Users

## Campos

* id: number
* name: string
* email: string
* age: number

## Endpoints

GET /users → Obtener todos los usuarios
GET /users/:id → Obtener usuario por ID
POST /users → Crear usuario
PUT /users/:id → Actualizar usuario
DELETE /users/:id → Eliminar usuario

## Ejemplo JSON (POST)

Request:
{
"name": "Juan Perez",
"email": "[juan@gmail.com](mailto:juan@gmail.com)",
"age": 25
}

Response:
{
"id": 1,
"name": "Juan Perez",
"email": "[juan@gmail.com](mailto:juan@gmail.com)",
"age": 25
}

## Status Codes

200 → OK
201 → Created
204 → No Content
400 → Bad Request
404 → Not Found
