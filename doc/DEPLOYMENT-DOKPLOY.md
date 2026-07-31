# 🚀 Deploy en dokploy

Dos apps + una base de datos. Los **valores reales** salen de `/secrets/*.env` (no versionado).

## 0) Base de datos (PostgreSQL)
1. En dokploy: **Create → Database → PostgreSQL**.
2. Anotá `user`, `password`, `db name` y el **service name** interno (será el `HOST` de `DATABASE_URL`).
3. `DATABASE_URL = postgresql://USER:PASSWORD@SERVICE_NAME:5432/DBNAME`.

## 1) App backend — `delify-opv-backend`
- **Source:** este repo, **Build path / root:** `opv/backend`.
- **Build:** `pnpm install` · **Start:** `pnpm start` (`node src/index.js`).
- **Port:** `4000`.
- **Environment:** pegar `/secrets/backend.env` (ver `/secrets/backend.env.example`):

| Variable | Nota |
|---|---|
| `PORT` | `4000` |
| `NODE_ENV` | `production` |
| `DATABASE_URL` | del paso 0 |
| `JWT_SECRET` | `openssl rand -hex 32` |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` / `OCEAN_ADMIN_PASSWORD` | contraseñas fuertes, **no** las de demo |
| `CORS_ORIGIN` / `FRONTEND_URL` | dominio del frontend (`https://delify.com.ar`) |

- **Post-deploy (una vez):** `curl -X POST https://opv.delify.com.ar/api/admin/seed` para crear los admins.

## 2) App frontend — `delify-web`
- **Source:** este repo, **Build path / root:** `oceanwebstore/webstore` (canónico; es el que tiene PWA + OG).
- **Build:** `pnpm install && pnpm build` · **Start:** `pnpm start`.
- **Port:** `3000`.
- **Environment:** pegar `/secrets/frontend.env` (ver `/secrets/frontend.env.example`):

| Variable | Nota |
|---|---|
| `COMPANY_NAME` / `SITE_NAME` | `Delify` |
| `NEXT_PUBLIC_SITE_URL` | `https://delify.com.ar` |
| `SHOPIFY_STORE_DOMAIN` / `SHOPIFY_STOREFRONT_ACCESS_TOKEN` / `SHOPIFY_REVALIDATION_SECRET` | catálogo |
| `OPENROUTER_API_KEY` | chat IA (server-side) |
| `NEXT_PUBLIC_GEMINI_API_KEY` | OPV (⚠️ se expone al cliente: **restringir por dominio** en Google AI Studio) |
| `NEXT_PUBLIC_OPV_BACKEND_URL` | URL pública/interna del backend |

## 3) Dominios y CORS
- Frontend → `delify.com.ar`. Backend → p.ej. `opv.delify.com.ar`.
- El `CORS_ORIGIN` del backend debe coincidir con el dominio del frontend, o el login OPV falla.

## Checklist final
- [ ] `JWT_SECRET` nuevo y aleatorio (no `replace_me`).
- [ ] Contraseñas admin fuertes; correr el seed una sola vez.
- [ ] `NEXT_PUBLIC_GEMINI_API_KEY` restringida por dominio.
- [ ] Ningún `.env` real commiteado (`git status` limpio en `/secrets`).
- [ ] Ver `SECURITY.md` completo.
