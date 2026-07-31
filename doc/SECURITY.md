# 🔐 Seguridad — hallazgos y checklist pre-prod

## Buenas noticias
- **No hay API keys hardcodeadas** en el código. Todo se lee de `process.env`
  (`OPENROUTER_API_KEY`, `NEXT_PUBLIC_GEMINI_API_KEY`, `JWT_SECRET`, `DATABASE_URL`).
- Ningún `.env` real está trackeado en git (`.gitignore` correcto).

## Hallazgos a corregir antes de prod

| # | Severidad | Hallazgo | Acción |
|---|---|---|---|
| 1 | 🔴 Alta | Contraseñas admin de demo en claro (`ocean12345`, `oceanmayorista`) en README, `.bat` y docs. | Usar contraseñas fuertes vía env en prod. No sembrar las de demo. |
| 2 | 🔴 Alta | `JWT_SECRET=replace_me` como default. | Generar `openssl rand -hex 32`. Sin esto, los tokens son falsificables. |
| 3 | 🟠 Media | `opv/backend/.env.example` traía un host/usuario de DB reales (`ocean_user@oceanplatform-...`). | Sanitizado a placeholders. Rotar credenciales si ese host existe. |
| 4 | 🟠 Media | `NEXT_PUBLIC_GEMINI_API_KEY` se expone al cliente (prefijo `NEXT_PUBLIC_`). | Restringir la key por dominio/referrer en Google AI Studio. Es inevitable que sea pública; limitá su alcance. |
| 5 | 🟡 Baja | `POST /api/admin/seed` sin protección: recrea admins. | Deshabilitar o proteger tras el primer uso en prod. |

## Rotación de secretos
Si alguna key estuvo en git, en un chat o en un `.env.example`, **rotala**:
- OpenRouter → regenerar en el panel de OpenRouter.
- Gemini → regenerar en Google AI Studio y restringir por dominio.
- Postgres → cambiar password del rol.
- `JWT_SECRET` → regenerar (invalida sesiones existentes).

## Checklist
- [ ] `JWT_SECRET` fuerte y único por entorno.
- [ ] Contraseñas admin fuertes; seed corrido una sola vez y endpoint protegido/deshabilitado.
- [ ] Gemini key restringida por dominio.
- [ ] `CORS_ORIGIN` = dominio real del frontend.
- [ ] `/secrets/*.env` fuera de git (verificado con `git status`).
- [ ] Credenciales del host de DB viejo rotadas (hallazgo #3).
