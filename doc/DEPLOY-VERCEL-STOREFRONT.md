# 🚀 Deploy en Vercel — Storefront solo (sin "Mi Cuenta" / OPV)

Guía para publicar **únicamente la tienda pública** de Delify en Vercel, con el
asistente **DeliBot (NVIDIA NIM / GLM 5.2)** funcionando. **No** se despliega el
panel de equipo ni el OPV (eso necesita backend Express + PostgreSQL, ver
`DEPLOYMENT-DOKPLOY.md`).

> App a desplegar: `oceanwebstore/webstore` (Next.js 16, el canónico).

---

## 1) Crear el proyecto en Vercel

1. **vercel.com → Add New → Project** e importá el repo de GitHub.
2. **Root Directory:** `oceanwebstore/webstore`  ← importante (el repo es un monorepo).
3. **Framework Preset:** Next.js (autodetectado).
4. Build/Install: por defecto (`next build`, `pnpm install`). Vercel detecta pnpm por el lockfile.

## 2) Variables de entorno (Environment Variables)

Sólo estas. Cargar en **Production** (y Preview si querés).

| Variable | Valor | Nota |
|---|---|---|
| `AI_API_KEY` | `nvapi-…` | **tu key de NVIDIA NIM** (server-side, nunca se expone) |
| `AI_API_BASE_URL` | `https://integrate.api.nvidia.com/v1` | endpoint NIM |
| `AI_MODEL` | `z-ai/glm-5.2` | modelo de DeliBot |
| `SITE_NAME` | `Delify` | branding |
| `COMPANY_NAME` | `Delify` | branding / footer |
| `NEXT_PUBLIC_SITE_URL` | `https://delify.com.ar` | tu dominio final |

**Opcional (catálogo Shopify real):**
| `SHOPIFY_STORE_DOMAIN` | `xxxx.myshopify.com` |
| `SHOPIFY_STOREFRONT_ACCESS_TOKEN` | token storefront |
| `SHOPIFY_REVALIDATION_SECRET` | secreto de revalidación |

> El valor real de `AI_API_KEY` está en `/secrets/frontend.env` (no versionado). Copialo de ahí.

**NO hace falta** (son del panel/OPV que no desplegamos): `NEXT_PUBLIC_OPV_BACKEND_URL`,
`NEXT_PUBLIC_GEMINI_API_KEY`, `DATABASE_URL`, `JWT_SECRET`, `ADMIN_*`, `OCEAN_ADMIN_PASSWORD`.

## 3) Apagar "Mi Cuenta" / OPV en este deploy

Las rutas `/account`, `/account/team` y `/account/team/opv` dependen del backend OPV
(que acá no existe). Para un storefront limpio, ocultá el acceso y bloqueá las rutas:

### a) Sacar los links del navbar
En `components/layout/navbar/index.tsx`, borrá el link **"Mi Cuenta"**:
```tsx
<Link href="/account" className="hover:underline">Mi Cuenta</Link>   // ← borrar
```
(El link "Registro"/"Mayoristas" va a `/register`, una página pública; podés dejarlo o sacarlo.)

### b) Redirigir /account* a la home (bloqueo real)
Creá `oceanwebstore/webstore/middleware.ts`:
```ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(req: NextRequest) {
  // Storefront-only: el panel/OPV no está desplegado.
  return NextResponse.redirect(new URL('/', req.url));
}

export const config = {
  matcher: ['/account/:path*', '/account']
};
```
Así, cualquiera que entre a `/account…` vuelve a la home. Nada de login/panel expuesto.

> Alternativa sin middleware: agregar `redirects()` en `next.config.ts` con
> `{ source: '/account/:path*', destination: '/', permanent: false }`.

## 4) Deploy y dominio

1. **Deploy**. La primera build tarda ~1-2 min.
2. Probá la URL `*.vercel.app`:
   - Home, productos, carrito ✅
   - **DeliBot** (botón rosa abajo a la derecha) → debe responder (usa `/api/oceanboy` → NVIDIA NIM).
3. **Dominio:** Project → Settings → Domains → agregá `delify.com.ar` y seguí las instrucciones de DNS. Actualizá `NEXT_PUBLIC_SITE_URL` al dominio final y redeploy.

## 5) Checklist

- [ ] Root Directory = `oceanwebstore/webstore`.
- [ ] `AI_API_KEY`, `AI_API_BASE_URL`, `AI_MODEL` cargadas → DeliBot responde.
- [ ] `middleware.ts` bloquea `/account*` (o redirects en next.config).
- [ ] Link "Mi Cuenta" quitado del navbar.
- [ ] `NEXT_PUBLIC_SITE_URL` = dominio real.
- [ ] La key **no** está commiteada (vive en `/secrets` y en env de Vercel).

## Notas
- **Seguridad:** `AI_API_KEY` es server-side (sin prefijo `NEXT_PUBLIC_`); las llamadas
  a GLM 5.2 pasan por `/api/oceanboy`, la key nunca llega al browser. En NVIDIA NIM podés
  además limitar la key por uso.
- **OPV / panel de equipo:** si más adelante querés el panel, hay que desplegar el backend
  (`opv/backend`) + PostgreSQL (Vercel no corre ese Express con estado). Ver
  `DEPLOYMENT-DOKPLOY.md`, y setear `NEXT_PUBLIC_OPV_BACKEND_URL` a esa URL.
