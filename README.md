# Perfumerie — E-commerce de Perfumería Premium

Monorepo con frontend (React + Vite + TS) y backend (Node + Express + Prisma + PostgreSQL) para una perfumería de lujo, con checkout vía WhatsApp (sin pasarela de pago) y panel de administración propio.

## Estructura

```
/backend    API REST (Express + Prisma + PostgreSQL)
/frontend   SPA (React + Vite + Tailwind v4 + Zustand)
docker-compose.yml   Postgres local para desarrollo
```

## Requisitos

- Node.js 20+
- Docker Desktop (para levantar PostgreSQL local)

## Puesta en marcha (desarrollo)

### 1. Base de datos

```bash
docker compose up -d
```

Levanta Postgres en `localhost:5433` (usuario/clave/db: `perfumerie`).

### 2. Backend

```bash
cd backend
cp .env.example .env
npm install
npx prisma migrate dev --name init
npm run seed
npm run dev
```

El servidor queda en `http://localhost:4000`. El seed crea:

- Admin de prueba: `admin@perfumerie.com` / `Admin123!`
- 8 marcas, 3 categorías y 18 perfumes de ejemplo.

### 3. Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

La app queda en `http://localhost:5173`.

## Configuración clave

- **Número de WhatsApp**: editar `VITE_WHATSAPP_NUMBER` en `frontend/.env` (código de país + número, sin `+` ni espacios). Se usa en `frontend/src/config/constants.ts`.
- **URL de la API**: `VITE_API_BASE_URL` en `frontend/.env`.
- **JWT del admin**: `JWT_SECRET` en `backend/.env` (cambiar en producción).
- **Imágenes**: se guardan en `backend/uploads` y se sirven como estáticos en `/uploads`.

## Scripts útiles (backend)

- `npm run dev` — servidor con recarga automática
- `npm run build` / `npm start` — build de producción
- `npm run prisma:studio` — explorador visual de la base de datos
- `npm run seed` — vuelve a correr el seed (es idempotente vía `upsert`)

## Scripts útiles (frontend)

- `npm run dev` — servidor de desarrollo
- `npm run build` — build de producción (type-check + Vite build)
- `npm run preview` — sirve el build de producción localmente

## Deploy

- **Frontend (Vercel)**: importar el repo, root directory `frontend`, framework Vite. Configurar `VITE_API_BASE_URL` y `VITE_WHATSAPP_NUMBER` como variables de entorno apuntando al backend desplegado.
- **Backend (Railway o Render)**: root directory `backend`. Variables de entorno: `DATABASE_URL` (Postgres gestionado por el proveedor), `JWT_SECRET`, `CORS_ORIGIN` (URL del frontend en Vercel), `PORT`. Build command: `npm install && npx prisma generate && npm run build`. Start command: `npx prisma migrate deploy && npm start`.
- El volumen `backend/uploads` debe ser persistente en el proveedor elegido (Railway/Render permiten discos persistentes); si no, migrar a un servicio externo de imágenes en el futuro.

## Panel de administración

Disponible en `/admin/login` (no enlazado desde la navegación pública). Permite gestionar perfumes (con imágenes, tamaños, notas olfativas, precios, stock, destacados), marcas y categorías.
