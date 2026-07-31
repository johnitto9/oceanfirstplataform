# 🏗️ Arquitectura Delify — apps, rutas reales y ramas secas

## Componentes que SÍ se usan (canónicos)

### 1. `oceanwebstore/webstore` — Frontend principal ✅
- **Next.js 16** (Turbopack). Es el frontend a desplegar y el que arranca el launcher.
- Es la versión más nueva: incluye **PWA** (`/manifest.webmanifest`), rutas de Open Graph
  (`/opengraph-image`, `/opengraph-image.jpg`), iconos SEO en `public/seo/`, y la dep
  `jspdf-autotable` (export PDF del OPV). Build verificado: `next build` → 18/18 páginas, RC 0.
- Storefront público + login de equipo + dashboard admin + módulo OPV integrado.
- Puerto local: **3000**.
- > Nota: la carpeta se llama `webstore` y el path de assets es `public/ocean/`
>   por decisión de **no renombrar identificadores internos**. El branding visible ya es Delify.

### 2. `opv/backend` — Backend OPV ✅
- **Express + PostgreSQL (pg) + JWT**. Corre migraciones `CREATE TABLE IF NOT EXISTS` al arrancar.
- Puerto local: **4000**. Requiere un Postgres accesible vía `DATABASE_URL`.
- Usuarios admin se siembran con `POST /api/admin/seed`.

## Rutas reales

### Frontend (Next.js) — páginas
| Ruta | Descripción |
|---|---|
| `/` | Home storefront (público) |
| `/[page]` | Páginas de contenido dinámicas |
| `/product/[handle]` · `/producto/[id]` | Detalle de producto |
| `/search` · `/search/[collection]` | Búsqueda / colección |
| `/carrito` · `/checkout` | Carrito y checkout |
| `/account` | Login (Google + equipo) |
| `/account/team` | Dashboard admin (6 módulos, solo OPV activo) |
| `/account/team/opv` | Sistema OPV (validador de pagos con IA) |

### Frontend — API routes (server-side)
| Ruta | Uso | Env que consume |
|---|---|---|
| `POST /api/oceanboy` | Chat IA "oceanboy" (OpenRouter) | `OPENROUTER_API_KEY`, `NEXT_PUBLIC_SITE_URL`, `SITE_NAME` |
| `POST /api/opv/validate` | Validación OPV | (proxy a Gemini / backend) |
| `POST /api/revalidate` | Revalidación ISR de Shopify | `SHOPIFY_REVALIDATION_SECRET` |

> `oceanboy` y `opv` en las rutas son **identificadores internos** que se mantienen a propósito.

### Backend OPV (Express) — endpoints
| Ruta | Uso |
|---|---|
| `POST /api/admin/seed` | Siembra usuarios admin (idempotente) |
| `POST /api/auth/login` · `logout` · `GET /api/auth/me` | Auth JWT |
| `GET/POST /api/sessions` · `GET /api/sessions/:code` | Sesiones de validación |
| `GET /api/operations/search?q=` | Búsqueda de operaciones |
| `GET /api/debug/db-status` | Estado de la DB |

## Ramas secas / duplicados (NO desplegar) 🥀

| Carpeta | Estado | Recomendación |
|---|---|---|
| `oceanwebstore/nextjs-commerce-main` | Versión **anterior** de `webstore` (sin PWA ni rutas OG modernas). Fue la que apuntaba el launcher viejo. | Borrar una vez confirmado que `webstore` es el de prod. |
| `oceanwebstore/oceanstorewebsimple` | Solo "Initial commit", nunca actualizado. | Borrar. |
| `opv/frontend` | Frontend React/Vite legacy. El README lo marca "ya NO se usa". | Borrar. |
| `oceanwebstore/oceanbrandingkit` | Kit de marca viejo (assets Ocean). | Reemplazar por assets Delify o borrar. |

Todas fueron rebrandeadas a Delify por consistencia, pero **el deploy usa solo `webstore` + `opv/backend`**.
