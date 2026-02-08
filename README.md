# Demo CRUD API — Node.js + Express + Prisma + SQLite

REST API CRUD desarrollada con Node.js y Express, usando Prisma ORM y SQLite como base de datos. Implementa arquitectura por capas, validación de datos y manejo de errores global. Diseñada como backend desacoplado listo para integración con clientes frontend.

## Tech Stack

* Node.js
* Express
* Prisma ORM
* SQLite
* Zod (validación)
* CORS
* Nodemon

## Arquitectura

El proyecto sigue separación de responsabilidades:

src/

* routes → definición de endpoints
* controllers → manejo de request/response
* services → lógica de negocio y acceso a datos
* validators → validación de payloads
* prismaClient → instancia de Prisma

Esto facilita mantenimiento, testing y escalabilidad.

## Instalación

Clonar repositorio:

git clone <TU-URL-REPO>
cd demo-crud-api

Instalar dependencias:

npm install

Configurar variables de entorno:

Crear archivo `.env`:

DATABASE_URL="file:./dev.db"

## Base de datos

Ejecutar migraciones y generar cliente Prisma:

npx prisma migrate dev
npx prisma generate

## Ejecutar servidor

Modo desarrollo:

npm run dev

Servidor por defecto:

[http://localhost:3000](http://localhost:3000)

## Endpoints

Base path:

/api/tasks

Operaciones disponibles:

GET /api/tasks
Lista todas las tareas

GET /api/tasks/:id
Obtiene tarea por id

POST /api/tasks
Crea tarea

Body JSON:
{
"title": "string",
"description": "string",
"completed": false
}

PUT /api/tasks/:id
Actualiza tarea

DELETE /api/tasks/:id
Elimina tarea

## Validaciones

Se implementa validación de payload con Zod:

* title requerido, mínimo 3 caracteres
* description requerido
* completed boolean opcional

Respuestas inválidas retornan HTTP 400.

## Manejo de errores

Middleware global de errores devuelve:

HTTP 500 — Internal server error

## CORS

Configurado para permitir clientes frontend locales.

## Scripts

npm run dev → servidor con nodemon

## Posibles mejoras

* Autenticación
* Paginación
* Filtros de búsqueda
* Tests automatizados
* Documentación OpenAPI/Swagger
