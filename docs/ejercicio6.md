# Ejercicio 6: REST vs SOAP

## 🎯 Objetivo

Comprender las diferencias entre REST y SOAP mediante comparación y ejemplos.

---

## 📊 Cuadro comparativo

| Característica   | REST                      | SOAP                   |
| ---------------- | ------------------------- | ---------------------- |
| Formato          | JSON (principalmente)     | XML                    |
| Protocolo        | HTTP                      | HTTP, SMTP, etc.       |
| Complejidad      | Simple                    | Complejo               |
| Velocidad        | Rápido                    | Más lento              |
| Flexibilidad     | Alta                      | Baja                   |
| Uso actual       | Muy usado (APIs modernas) | Sistemas empresariales |
| Contrato         | No obligatorio            | WSDL obligatorio       |
| Seguridad        | Básica (HTTPS)            | Avanzada (WS-Security) |
| Tamaño de datos  | Ligero                    | Pesado                 |
| Facilidad de uso | Fácil                     | Difícil                |

---

## 🌐 Ejemplo REST (JSON)

### Request

GET /api/users/1

### Response

```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "Juan Perez",
    "email": "juan@gmail.com"
  }
}
```

---

## 📦 Ejemplo SOAP (XML)

```xml
<Envelope>
  <Body>
    <getUserRequest>
      <id>1</id>
    </getUserRequest>
  </Body>
</Envelope>
```

### Response SOAP

```xml
<Envelope>
  <Body>
    <getUserResponse>
      <user>
        <id>1</id>
        <name>Juan Perez</name>
        <email>juan@gmail.com</email>
      </user>
    </getUserResponse>
  </Body>
</Envelope>
```

---

## 📌 Conclusión

REST es más simple, rápido y usado en aplicaciones modernas.
SOAP es más robusto y seguro, usado en sistemas empresariales complejos.

---
