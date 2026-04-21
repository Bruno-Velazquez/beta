# Backend CRUD Usuarios (TypeScript + Express + SQLite)

## Requisitos
- Node.js 18+

## Levantar en desarrollo

```bash
npm install
npm run dev
```

La API queda en `http://localhost:3000`.

## Endpoints (CRUD completo)

- **Crear usuario**: `POST /api/usuarios`
  - body JSON: `{ "nombre": "Juan", "email": "juan@mail.com", "edad": 30 }`
- **Listar usuarios**: `GET /api/usuarios`
- **Obtener usuario por id**: `GET /api/usuarios/:id`
- **Actualizar usuario**: `PUT /api/usuarios/:id`
  - body JSON (parcial): `{ "nombre": "Nuevo" }` o `{ "email": "nuevo@mail.com" }` o `{ "edad": 31 }`
- **Eliminar usuario**: `DELETE /api/usuarios/:id`

## Notas
- La base se guarda en `db.sqlite` en la raíz del proyecto.
- `email` es único; si ya existe devuelve **409**.

