# 🍬 Delify Platform - Sistema Unificado

Sistema completo que integra:
- **Delify WebStore**: E-commerce moderno con Next.js 15
- **OPV**: Delify Payment Validator con IA (Gemini 2.5 Pro)
- **Dashboard Administrativo**: Panel de gestión con múltiples módulos

---

ALERT: API KEYS ARE DEPRECATED

## 🚀 Inicio Rápido

### Un solo comando para iniciar TODO:

```bash
cd C:\Users\jamor\Downloads\oceanfirstplataform
start_oceanplatform.bat
```

**Esto iniciará:**
- ✅ Backend OPV → `http://localhost:4000`
- ✅ Delify WebStore → `http://localhost:3000`
- ✅ Usuarios admin creados automáticamente

### Acceder al sistema:

1. **Abrir:** `http://localhost:3000`
2. **Click en:** "Mi Cuenta" (navbar superior)
3. **Login:**
   - Email: `juan@admin.com`
   - Password: `ocean12345`
4. **Acceder a OPV:** Click en panel "OPV" del dashboard

---

## 📁 Estructura del Proyecto

```
oceanfirstplataform/
│
├── start_oceanplatform.bat    ← SCRIPT PRINCIPAL
│
├── opv/                        ← Backend + Frontend Legacy
│   ├── backend/                  Express + PostgreSQL + JWT
│   ├── frontend/                 React + Vite (legacy, ya no usado)
│   └── start_opv.bat            Script de inicio del backend
│
└── oceanwebstore/
    └── nextjs-commerce-main/   ← FRONTEND PRINCIPAL
        ├── app/
        │   ├── account/          Sistema de login y dashboard
        │   │   ├── page.tsx      Login dual (Google + Equipo)
        │   │   └── team/
        │   │       ├── page.tsx  Dashboard con 6 módulos
        │   │       └── opv/
        │   │           └── page.tsx  Sistema OPV integrado
        │   └── api/
        │       └── opv/          API routes para Gemini
        │
        ├── lib/opv/              Servicios y tipos de OPV
        ├── components/           Componentes UI
        │
        ├── README-OPV.md         📚 Documentación completa
        └── INICIO-RAPIDO.md      ⚡ Guía rápida
```

---

## 🎯 Rutas Importantes

| URL | Descripción |
|-----|-------------|
| `http://localhost:3000` | **Inicio** - WebStore público |
| `http://localhost:3000/account` | **Login** - Acceso dual (Google/Equipo) |
| `http://localhost:3000/account/team` | **Dashboard** - 6 módulos administrativos |
| `http://localhost:3000/account/team/opv` | **OPV** - Validación de pagos con IA |
| `http://localhost:4000` | **Backend OPV** - API REST |

---

## 👥 Credenciales

| Usuario | Email | Password |
|---------|-------|----------|
| Admin Principal | `juan@admin.com` | `ocean12345` |
| Admin Ocean | `ocean@admin.com` | `oceanmayorista` |

---

## 🎨 Módulos del Dashboard

Al ingresar como **equipo** verás:

- ✅ **OPV** - Delify Payment Validator (ACTIVO)
- 🔒 **Métricas** - Analytics de ventas (En desarrollo)
- 🔒 **SEO** - Optimización y keywords (En desarrollo)
- 🔒 **Analytics** - Comportamiento de usuarios (En desarrollo)
- 🔒 **Inventario** - Gestión de productos (En desarrollo)
- 🔒 **Reportes** - Informes financieros (En desarrollo)

Los módulos bloqueados muestran "EN DESARROLLO" y no son clickeables.

---

## 🔧 Funcionalidades del Sistema

### 1. WebStore Público
- Catálogo de productos Delify
- Carrito de compras
- Búsqueda avanzada
- Integración con Shopify (opcional)

### 2. Sistema de Login Dual
- **Clientes:** OAuth con Google (próximamente)
- **Equipo:** Login con credenciales admin

### 3. OPV (Delify Payment Validator)
- ✅ Validación automática de pagos con IA
- ✅ Análisis de comprobantes, extractos y deuda
- ✅ Conciliación bancaria inteligente
- ✅ Búsqueda de operaciones
- ✅ Historial de sesiones
- ✅ Detección de fraudes y duplicados

### 4. Dashboard Administrativo
- Panel minimalista y moderno
- Navegación intuitiva
- Diseño responsive
- Dark mode support

---

## 🛠️ Tecnologías

### Frontend (Delify WebStore)
- **Next.js 15.3.0** con Turbopack
- **React 19**
- **Tailwind CSS 4.0**
- **TypeScript**
- **Framer Motion**

### Backend (OPV)
- **Node.js + Express**
- **PostgreSQL** (Aiven Cloud)
- **JWT** Authentication
- **Multer** (file upload)
- **bcryptjs** (password hashing)

### IA & Validación
- **Google Gemini 2.5 Pro** / Flash
- **Prompt engineering** avanzado
- **Schema validation** con JSON

---

## 📚 Documentación

- **[README-OPV.md](./oceanwebstore/nextjs-commerce-main/README-OPV.md)** - Documentación técnica completa
- **[INICIO-RAPIDO.md](./oceanwebstore/nextjs-commerce-main/INICIO-RAPIDO.md)** - Guía rápida de inicio

---

## ❓ Troubleshooting

### Backend no inicia
```bash
# Verificar puerto 4000
netstat -ano | findstr :4000

# Reiniciar backend manualmente
cd opv\backend
pnpm run dev
```

### Frontend no conecta con backend
1. Verificar que backend esté en puerto 4000
2. Revisar `.env.local`:
   ```env
   NEXT_PUBLIC_OPV_BACKEND_URL=http://localhost:4000
   ```

### Error de autenticación
```bash
# Recrear usuarios admin
curl -X POST http://localhost:4000/api/admin/seed
```

### Puerto 3000 ocupado
Next.js usará automáticamente el siguiente puerto disponible (3001, 3002, etc.)

---

## 🚧 Próximos Desarrollos

1. **Integración OAuth con Google** para clientes
2. **Activación de módulos bloqueados:**
   - Métricas en tiempo real
   - Panel SEO con sugerencias
   - Analytics de comportamiento
   - Gestión de inventario
   - Reportes financieros y fiscales
3. **Implementación real de Gemini** en API route
4. **Sistema de notificaciones**
5. **Exportación de reportes** (PDF, Excel)

---

## 📞 Soporte

Para problemas o consultas:
1. Revisar documentación en `README-OPV.md`
2. Verificar logs en las ventanas de terminal
3. Consultar `INICIO-RAPIDO.md` para comandos útiles

---

## 📝 Notas Importantes

- **Frontend único:** Todo está en `oceanwebstore/nextjs-commerce-main`
- **Frontend OPV legacy** (`opv/frontend`) ya NO se usa
- **Un solo puerto** para todo el frontend (3000)
- **Adaptación automática:** El UI cambia según autenticación
- **Backend compartido:** El backend de OPV sirve a todo el sistema

---

**Delify** | Sistema Unificado v2.0
**Powered by Next.js 15 + Gemini 2.5 Pro**
