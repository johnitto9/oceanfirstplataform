# OPV - Delify Payment Validator v2.0

## 🎉 Proyecto Completado

Sistema de validación de pagos con IA (Google Gemini) que migró de una arquitectura 100% frontend a Cliente-Servidor con persistencia en Postgres.

---

## 📁 Estructura del Proyecto

```
opv_-ocean-payment-validator (3)/
├── backend/                    # Servidor Express + Postgres
│   ├── src/
│   │   ├── index.js           # Servidor principal con todos los endpoints
│   │   ├── db.js              # Conexión y migraciones de Postgres
│   │   └── middleware/
│   │       └── auth.js        # Middleware de autenticación JWT
│   ├── package.json
│   └── .env                   # ✅ Configurado con PostgreSQL interno
│
├── frontend/                   # Aplicación React + Vite
│   ├── components/            # Componentes UI
│   │   ├── Login.tsx          # ✅ Actualizado para usar API
│   │   ├── Home.tsx           # ✅ Actualizado para guardar en backend
│   │   ├── Search.tsx         # ✅ Actualizado para buscar en backend
│   │   ├── FileUpload.tsx
│   │   ├── ResultDisplay.tsx
│   │   └── ...
│   ├── services/
│   │   ├── apiService.ts      # ✅ Servicio para comunicación con backend
│   │   └── geminiService.ts   # Integración con Google Gemini AI
│   ├── utils/
│   ├── package.json
│   └── .env.local             # ✅ Configurado con API_URL y Gemini Key
│
├── docs/                       # Documentación completa
│   ├── plan.md                # Plan arquitectónico original
│   ├── setup_guide.md         # Guía de instalación
│   ├── project_status_v2.md   # Estado del proyecto
│   ├── implementation_summary.md  # Resumen de implementación
│   └── FINAL_README.md        # 📄 Este archivo
│
└── start_opv.bat              # ✅ Script de inicio automático

```

---

## 🚀 Inicio Rápido

### Opción 1: Script Automático (Recomendado)

Simplemente ejecuta desde CMD en la carpeta raíz:

```cmd
start_opv.bat
```

El script automáticamente:
- ✅ Verifica Node.js
- ✅ Instala dependencias si no existen
- ✅ Inicia el backend
- ✅ Crea el usuario administrador
- ✅ Abre el frontend en una nueva ventana

### Opción 2: Manual

**Terminal 1 - Backend:**
```bash
cd backend
npm install
npm run dev
```

**Terminal 2 - Crear Admin:**
```bash
curl -X POST http://localhost:4000/api/admin/seed
```

**Terminal 3 - Frontend:**
```bash
cd frontend
npm install
npm run dev
```

---

## 🔐 Credenciales de Acceso

- **URL Frontend:** http://localhost:5173 (o http://localhost:3000 si usas `pnpm run dev` directo)
- **URL Backend:** http://localhost:4000
- **Usuario 1:** juan@admin.com / **Contraseña:** ocean12345
- **Usuario 2:** ocean@admin.com / **Contraseña:** oceanmayorista

El seed automático (`/api/admin/seed`) crea/actualiza ambos usuarios. Si necesitas regenerar contraseñas, ejecuta:

```bash
curl -X POST http://localhost:4000/api/admin/seed
```

> Las contraseñas pueden personalizarse vía variables de entorno `ADMIN_PASSWORD` y `OCEAN_ADMIN_PASSWORD`.

---

## 🔐 Sesión persistente (20 minutos)

El frontend almacena el correo autenticado en `localStorage` por 20 minutos y al montar consulta `GET /api/auth/me`. Mientras la cookie `opv_session` siga vigente, no se pedirá login nuevamente hasta que caduque o hagas logout. El botón “Salir” limpia el almacenamiento local y llama a `/api/auth/logout`.

---

## 🗄️ Base de Datos (PostgreSQL Interno)

### Configuración Actual

- **Host:** oceanplatform-oceanpostgres-iujlaj
- **Puerto:** 5432
- **Base de datos:** ocean_db
- **Usuario:** ocean_user
- **SSL:** No requerido (conexión interna)

### Tablas Creadas

1. **users** - Usuarios del sistema (admin)
2. **validation_sessions** - Sesiones de validación con código único (S00001, S00002...)
3. **operations** - Operaciones individuales validadas
4. **files** - Archivos binarios (comprobantes, extractos, reportes)

Las migraciones se ejecutan automáticamente al iniciar el backend.

---

## 🔌 API Endpoints

### Autenticación
- `POST /api/auth/login` - Iniciar sesión
- `POST /api/auth/logout` - Cerrar sesión
- `GET /api/auth/me` - Verificar sesión activa
- `POST /api/admin/seed` - Crear/actualizar usuario admin

### Sesiones
- `GET /api/sessions` - Listar últimas 50 sesiones
- `GET /api/sessions/:code` - Obtener sesión específica
- `POST /api/sessions` - Crear nueva sesión (con archivos)

### Operaciones y Archivos
- `GET /api/operations/search?q=` - Buscar operaciones
- `GET /api/files/:id` - Descargar archivo

Todos los endpoints (excepto `/auth/login` y `/admin/seed`) requieren autenticación.

---

## 🤖 Integración con Google Gemini

El sistema usa **Gemini 2.5 Pro** (con fallback a Flash) para:
- Extraer datos de comprobantes (PDF/imágenes)
- Analizar extractos bancarios
- Cruzar información con reportes de deuda
- Generar validaciones automáticas

**Modelo:** `gemini-2.5-pro`
**API Key:** Configurada en `frontend/.env.local`

---

## 📊 Flujo de Validación

1. Usuario sube archivos (comprobantes, extractos, reporte de deuda)
2. Frontend envía archivos a Gemini para análisis
3. Gemini devuelve JSON con operaciones validadas
4. Frontend envía JSON + archivos al backend
5. Backend:
   - Genera código de sesión único (S00001)
   - Guarda archivos en Postgres (bytea)
   - Almacena operaciones con metadatos
6. Usuario puede buscar y consultar historial

---

## ✨ Características Implementadas

### ✅ Completado
- [x] Backend Express con Postgres
- [x] Autenticación JWT con cookies HttpOnly
- [x] Migraciones automáticas de base de datos
- [x] Persistencia de sesiones y archivos
- [x] Búsqueda full-text de operaciones
- [x] Login con API real
- [x] Guardado de sesiones en backend
- [x] Listado de sesiones recientes
- [x] Script de inicio automático
- [x] Documentación completa

### 🔄 Funcional pero Mejorable
- [ ] Visor de extractos (actualmente muestra mensaje)
- [ ] Extracción automática de columna "Cuenta" del Excel
- [ ] Acumulación de archivos en FileUpload
- [ ] Validación de mezcla PDF/JPG

---

## 🛠️ Tecnologías Utilizadas

### Backend
- Node.js + Express
- PostgreSQL (Interno)
- JWT (jsonwebtoken)
- Bcrypt (hash de contraseñas)
- Multer (upload de archivos)
- CORS + Cookie-parser

### Frontend
- React 19
- Vite
- TypeScript
- TailwindCSS
- Google Gemini AI SDK
- SheetJS (lectura de Excel)

---

## 📝 Variables de Entorno

### Backend (`backend/.env`)
```ini
PORT=4000
DATABASE_URL=postgresql://ocean_user:Flor2020.@oceanplatform-oceanpostgres-iujlaj:5432/ocean_db
JWT_SECRET=opv_secret_key_2025_ocean_validator_secure
ADMIN_EMAIL=juan@admin.com
ADMIN_PASSWORD=ocean12345
FRONTEND_URL=http://localhost:5173
```

### Frontend (`frontend/.env.local`)
```ini
GEMINI_API_KEY=AIzaSyCPwsnu0VL5Z_CO4pnxaRuz0seSt4DB6MY
VITE_API_URL=http://localhost:4000/api
```

---

## 🐛 Solución de Problemas

### Error: "Cannot connect to database"
- Verifica que la URL de Postgres en `.env` sea correcta
- Confirma que el contenedor de PostgreSQL esté corriendo y accesible

### Error: "Login failed"
- Ejecuta `curl -X POST http://localhost:4000/api/admin/seed` para crear el usuario
- Verifica que el backend esté corriendo en puerto 4000

### Error: "CORS policy"
- Confirma que `FRONTEND_URL` en backend `.env` sea `http://localhost:5173`
- Reinicia el backend después de cambiar variables de entorno

### Warnings de TypeScript
Los errores de `vite/client` son warnings menores que no afectan la ejecución. Puedes ignorarlos.

---

## 📈 Próximos Pasos Sugeridos

1. **Implementar visor de extractos completo**
   - Mapear file IDs en operaciones
   - Usar `/api/files/:id` para mostrar PDFs/imágenes

2. **Mejorar extracción de datos**
   - Parsear columna "Cuenta" del Excel en backend
   - Inyectar en prompt de Gemini

3. **Optimizar FileUpload**
   - Permitir acumulación real de archivos
   - Validar mezcla de tipos (PDF + JPG)

4. **Deployment**
   - Configurar para producción
   - Usar variables de entorno seguras
   - Configurar HTTPS

---

## 👥 Contacto y Soporte

**Proyecto:** Delify Payment Validator (OPV)
**Versión:** 2.0
**Fecha:** 26 de Noviembre de 2025

Para consultas sobre el código o arquitectura, revisa la documentación en `/docs/`.

---

## 📄 Licencia

Proyecto privado - Todos los derechos reservados.
