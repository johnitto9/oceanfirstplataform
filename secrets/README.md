# 🔐 secrets/

Carpeta **local, no versionada**, para los valores reales de cada servicio antes de
pasarlos al panel de **env de dokploy** en producción.

## Reglas

- `.gitignore` versiona **solo** este `README.md` y los archivos `*.example`.
  Cualquier `*.env` real queda **fuera de git**. Verificá con `git status` antes de commitear.
- Estos archivos son la **fuente única** desde donde copiás/pegás las variables a dokploy.
  No son leídos automáticamente por las apps (las apps leen su propio `.env` / env de dokploy).
- Rotá cualquier key que haya estado en git o en un chat. Ver `/doc/SECURITY.md`.

## Archivos

| Archivo | Servicio | Destino en dokploy |
|---|---|---|
| `frontend.env.example` → `frontend.env` | `oceanwebstore/nextjs-commerce-main` | App "delify-web" → Environment |
| `backend.env.example`  → `backend.env`  | `opv/backend`                        | App "delify-opv-backend" → Environment |

## Uso

```bash
cp secrets/frontend.env.example secrets/frontend.env   # completar valores reales
cp secrets/backend.env.example  secrets/backend.env    # completar valores reales
```

Luego, en dokploy, pegá el contenido de cada archivo en la sección **Environment** de la
app correspondiente. Detalle paso a paso en `/doc/DEPLOYMENT-DOKPLOY.md`.
