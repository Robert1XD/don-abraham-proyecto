# Don Abraham - Proyecto organizado

## Estructura correcta

/backend: API Node + Express + Sequelize
/frontend: HTML, CSS y JavaScript Vanilla
/database: SQL de PostgreSQL

## Instalación rápida

1. Crea la base en PostgreSQL:
CREATE DATABASE don_abraham;

2. Ejecuta database/schema.sql y luego database/seeds.sql.

3. Backend:
cd backend
npm install
copy .env.example .env
npm run dev

4. Frontend:
Abre frontend/html/index.html con Live Server.

## Admin
Email: admin@donabraham.mx
Password: Admin123!

Nota: si el login del admin no entra, genera un hash nuevo con bcrypt y actualiza el seed.
