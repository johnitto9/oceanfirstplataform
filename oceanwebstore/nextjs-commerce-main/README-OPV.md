# Delify WebStore + OPV Integration

Sistema unificado que combina el frontend moderno de Delify WebStore con el sistema de validación de pagos OPV (Delify Payment Validator).

## 🏗️ Arquitectura

### Proyectos Integrados

1. **Delify WebStore** (`/oceanwebstore/nextjs-commerce-main/`)
   - Next.js 15.3.0 con Turbopack
   - React 19
   - Tailwind CSS 4.0
   - Frontend moderno para e-commerce

2. **OPV Backend** (`/opv/backend/`)
   - Express + Node.js
   - PostgreSQL (Aiven)
   - JWT Authentication
   - API REST para gestión de sesiones y archivos

3. **OPV Integrado** (dentro de Delify WebStore)
   - Sistema OPV accesible desde `/account/team/opv`
   - Usa Gemini 2.5 Pro para validación de pagos
   - Interfaz moderna con branding Ocean

## 🚀 Configuración e Inicio

### ⚡ Inicio Rápido (RECOMENDADO)

**Ejecutar el script unificado:**

```bash
cd C:\Users\jamor\Downloads\oceanfirstplataform
start_oceanplatform.bat
```

Este script:
- ✅ Instala todas las dependencias necesarias
- ✅ Inicia el backend OPV (puerto 4000)
- ✅ Inicia el frontend Delify WebStore (puerto 3000)
- ✅ Crea usuarios administradores automáticamente
- ✅ Muestra todas las rutas e instrucciones importantes

---

### 🔧 Configuración Manual

### Paso 1: Configurar Variables de Entorno

#### Delify WebStore
Crear/editar `.env.local` en `/oceanwebstore/nextjs-commerce-main/`:

```env
# Sitio
SITE_NAME="Ocean Mayoristas"

# OPV Backend
NEXT_PUBLIC_OPV_BACKEND_URL=http://localhost:4000

# Google Gemini API (para OPV)
NEXT_PUBLIC_GEMINI_API_KEY=tu_api_key_de_gemini
```

#### OPV Backend
Verificar `.env` en `/opv/backend/`:

```env
PORT=4000
DATABASE_URL=postgres://avnadmin:password@pg-xxxxx.aivencloud.com:24466/defaultdb?sslmode=require
JWT_SECRET=tu_secret_jwt
ADMIN_EMAIL=juan@admin.com
ADMIN_PASSWORD=ocean12345
OCEAN_ADMIN_PASSWORD=oceanmayorista
FRONTEND_URL=http://localhost:5173,http://localhost:3000,http://localhost:3001
```

### Paso 2: Iniciar OPV Backend

```bash
cd /mnt/c/Users/jamor/Downloads/oceanfirstplataform/opv
# Usar el script de inicio automático:
./start_opv.bat

# O manualmente:
cd backend && pnpm install && pnpm run dev
```

El backend estará en `http://localhost:4000`

### Paso 3: Iniciar Delify WebStore

```bash
cd /mnt/c/Users/jamor/Downloads/oceanfirstplataform/oceanwebstore/nextjs-commerce-main
pnpm install
pnpm run dev
```

El frontend estará en `http://localhost:3000` (o puerto disponible)

## 📱 Uso del Sistema

### Acceso a la Plataforma

1. **Ir a "Mi Cuenta"**
   - Navegar a `http://localhost:3000/account`
   - Verás dos opciones de ingreso:

2. **Opción 1: Ingreso con Google** (Clientes)
   - Para clientes finales
   - Acceso a historial de pedidos y cuenta
   - 🚧 Próximamente disponible

3. **Opción 2: Acceso al Equipo** (Administrativo)
   - Para equipo interno de Ocean
   - Credenciales:
     - Email: `juan@admin.com` o `ocean@admin.com`
     - Password: `ocean12345` o `oceanmayorista`

### Dashboard del Equipo

Al ingresar como equipo, verás un dashboard con módulos:

- ✅ **OPV** (Activo) - Sistema de validación de pagos
- 🔒 **Métricas** (En desarrollo)
- 🔒 **SEO** (En desarrollo)
- 🔒 **Analytics** (En desarrollo)
- 🔒 **Inventario** (En desarrollo)
- 🔒 **Reportes** (En desarrollo)

### Usar OPV (Delify Payment Validator)

1. **Acceder a OPV**
   - Click en el panel "OPV" del dashboard
   - Ruta: `/account/team/opv`

2. **Validar Pagos**
   - Tab "Validar"
   - Subir archivos:
     1. **Comprobantes** (IMG/PDF): Comprobantes de pago de clientes
     2. **Extractos** (PDF/IMG): Extractos bancarios oficiales
     3. **Deuda** (CSV/XLSX/TXT): Reporte de deuda de clientes
   - Click en "Iniciar Validación"
   - El sistema usará Gemini 2.5 Pro para analizar y validar

3. **Buscar Operaciones**
   - Tab "Buscar"
   - Buscar por: ID, sesión, cliente, archivo, monto
   - Ver sesiones recientes

## 🔧 Estructura del Proyecto

```
oceanwebstore/nextjs-commerce-main/
├── app/
│   ├── account/
│   │   ├── layout.tsx          # Layout con AuthProvider
│   │   ├── page.tsx             # Página de login dual
│   │   └── team/
│   │       ├── page.tsx         # Dashboard del equipo
│   │       └── opv/
│   │           └── page.tsx     # Sistema OPV
│   ├── api/
│   │   └── opv/
│   │       └── validate/
│   │           └── route.ts     # API route para Gemini
│   └── layout.tsx               # Layout raíz
├── lib/
│   └── opv/
│       ├── api.ts               # Cliente API para backend OPV
│       ├── auth-context.tsx     # Context de autenticación
│       ├── types.ts             # Tipos TypeScript de OPV
│       └── gemini-service.ts    # Servicio Gemini
├── components/
│   ├── layout/
│   │   └── navbar/
│   │       └── index.tsx        # Navbar con link "Mi Cuenta"
│   └── opv/                     # Componentes OPV (opcional)
└── .env.local                   # Variables de entorno
```

## 🎨 Branding

El sistema OPV ha sido actualizado con el branding de Ocean:
- Color primario: `#0099d8` (Ocean Blue)
- Diseño minimalista y moderno
- Tipografía consistente con webstore
- Componentes con Tailwind CSS

## 🔐 Seguridad

- Autenticación JWT con cookies HTTP-only
- Sesiones de 20 minutos
- CORS configurado para orígenes permitidos
- Credenciales nunca en el frontend

## 📊 Base de Datos

OPV usa PostgreSQL (Aiven) con las siguientes tablas:
- `users`: Usuarios del sistema
- `validation_sessions`: Sesiones de validación
- `operations`: Operaciones individuales
- `files`: Archivos adjuntos (bytea)

## 🚀 Próximos Pasos

1. **Implementar integración real con Gemini**
   - Actualmente usa datos mock
   - Descomentar código en `/app/api/opv/validate/route.ts`
   - Instalar `@google/genai`

2. **Activar módulos bloqueados**
   - Métricas, SEO, Analytics, etc.
   - Implementar funcionalidad específica

3. **Implementar OAuth con Google**
   - Para clientes finales
   - Usar NextAuth.js

## 🐛 Troubleshooting

### Backend OPV no conecta
- Verificar que el backend esté corriendo en puerto 4000
- Revisar CORS en `opv/backend/src/index.js`
- Verificar `NEXT_PUBLIC_OPV_BACKEND_URL` en `.env.local`

### Error de autenticación
- Verificar credenciales en la base de datos
- Ejecutar seed: `curl -X POST http://localhost:4000/api/admin/seed`
- Revisar cookies en DevTools

### Archivos no se cargan
- Verificar límites de tamaño en el backend
- Revisar configuración de multer
- Verificar permisos de archivos

## 📝 Credenciales de Desarrollo

**Usuarios del sistema:**
- Email: `juan@admin.com` | Password: `ocean12345`
- Email: `ocean@admin.com` | Password: `oceanmayorista`

## 🤝 Contribuir

Este es un sistema interno de Ocean Mayoristas. Para cambios o mejoras, contactar al equipo de desarrollo.

---

**Ocean Mayoristas** | Sistema OPV v2.0 | Integrado con Next.js 15
