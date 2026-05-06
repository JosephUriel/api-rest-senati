# Ejercicio 4: Validación y manejo de errores

## Validaciones

Se validan campos obligatorios en POST y PUT.

## Middleware de error

Se implementó un middleware global para manejar errores 500.

## Formato de respuesta

Todas las respuestas siguen la estructura:

Éxito:
{
"success": true,
"data": {}
}

Error:
{
"success": false,
"message": ""
}

## Evidencias

### Error 400 (validación)

(imagen)

### Error 500 (servidor)

(imagen)
