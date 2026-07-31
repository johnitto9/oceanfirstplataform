# 🚀 Inicio Rápido - Delify WebStore + OPV

## ⚡ FORMA RÁPIDA: 1 Solo Comando

### 🎯 Ejecutar Script Unificado (RECOMENDADO)

```bash
cd C:\Users\jamor\Downloads\oceanfirstplataform
start_oceanplatform.bat
```

Esto iniciará **TODO AUTOMÁTICAMENTE**:
- ✅ Backend OPV en `http://localhost:4000`
- ✅ Delify WebStore en `http://localhost:3000`
- ✅ Usuarios admin creados
- ✅ Dependencias verificadas e instaladas

---

## 🔧 FORMA MANUAL: Paso a Paso

Si prefieres iniciar manualmente:

### 1️⃣ Iniciar Backend OPV

```bash
cd C:\Users\jamor\Downloads\oceanfirstplataform\opv
start_opv.bat
```

Backend en `http://localhost:4000`

### 2️⃣ Iniciar Delify WebStore

```bash
cd C:\Users\jamor\Downloads\oceanfirstplataform\oceanwebstore\nextjs-commerce-main
pnpm install  # Solo la primera vez
pnpm run dev
```

WebStore en `http://localhost:3000` (o siguiente puerto disponible)

### 3️⃣ Probar el Sistema

1. **Ir a:** `http://localhost:3000/account`

2. **Login con:**
   - Email: `juan@admin.com`
   - Password: `ocean12345`

3. **Acceder a OPV:**
   - Click en el panel "OPV" del dashboard
   - Validar pagos o buscar operaciones

## 🎯 Rutas Importantes

| Ruta | Descripción |
|------|-------------|
| `/` | Página principal de Delify WebStore |
| `/account` | Página de login (dual: Google + Equipo) |
| `/account/team` | Dashboard administrativo con módulos |
| `/account/team/opv` | Sistema OPV integrado |

## 🔧 Configuración Necesaria

### Archivos de Configuración

1. **`.env.local`** (Delify WebStore) ✅ Ya creado
   ```env
   NEXT_PUBLIC_OPV_BACKEND_URL=http://localhost:4000
   NEXT_PUBLIC_GEMINI_API_KEY=tu_api_key_aqui
   ```

2. **`.env`** (OPV Backend) - Verificar que exista en `/opv/backend/.env`

## ❓ Troubleshooting Rápido

**¿Backend no conecta?**
```bash
# Verificar que esté corriendo:
curl http://localhost:4000/api/auth/me
```

**¿Error de autenticación?**
```bash
# Crear/actualizar usuarios admin:
curl -X POST http://localhost:4000/api/admin/seed
```

**¿Puerto 3000 ocupado?**
Next.js usará automáticamente el siguiente puerto disponible (3001, 3002, etc.)

## 📝 Credenciales

| Usuario | Email | Password |
|---------|-------|----------|
| Admin Principal | `juan@admin.com` | `ocean12345` |
| Admin Ocean | `ocean@admin.com` | `oceanmayorista` |

## 🎨 Características Integradas

✅ Sistema de autenticación JWT
✅ Dashboard minimalista con 6 módulos
✅ OPV funcional con validación de pagos
✅ Búsqueda de operaciones
✅ Historial de sesiones
✅ Branding Ocean completo
✅ Diseño responsive
✅ Dark mode support

## 🚧 Módulos en Desarrollo

Los siguientes módulos están visibles pero bloqueados:
- 🔒 Métricas
- 🔒 SEO
- 🔒 Analytics
- 🔒 Inventario
- 🔒 Reportes

Para activarlos, edita `/app/account/team/page.tsx` y cambia `isActive` a `true`.

## 📱 Flujo de Usuario

```
Delify WebStore (/)
    ↓
Mi Cuenta (/account)
    ↓
    ├─→ [Cliente] Login con Google → Dashboard Cliente
    │                                 (próximamente)
    │
    └─→ [Equipo] Login con credenciales → Dashboard Equipo
                                             ↓
                                        Seleccionar módulo
                                             ↓
                                        ✅ OPV (activo)
                                            ↓
                                        Validar / Buscar
```

## 🔥 Comandos Útiles

```bash
# Reiniciar todo desde cero
cd opv && start_opv.bat
cd ../oceanwebstore/nextjs-commerce-main && pnpm run dev

# Ver logs del backend
# (se abrirán ventanas separadas con los logs)

# Verificar estado de la DB
curl http://localhost:4000/api/debug/db-status

# Limpiar y reinstalar dependencias
rm -rf node_modules .next
pnpm install
```

## 💡 Próximos Pasos

1. **Configurar Gemini:**
   - Obtener API key de Google AI Studio
   - Actualizar `NEXT_PUBLIC_GEMINI_API_KEY` en `.env.local`
   - Descomentar código real en `/app/api/opv/validate/route.ts`

2. **Activar Google OAuth:**
   - Configurar proyecto en Google Cloud Console
   - Implementar NextAuth.js
   - Habilitar botón "Continuar con Google"

3. **Desarrollar módulos bloqueados:**
   - Métricas: Integrar analytics
   - SEO: Herramientas de optimización
   - Etc.

---

**¿Necesitas ayuda?** Revisa `README-OPV.md` para documentación completa.
